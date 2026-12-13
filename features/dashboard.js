(function(){
  const MON={jan:0,feb:1,mar:2,apr:3,may:4,jun:5,jul:6,aug:7,sep:8,oct:9,nov:10,dec:11};
  function parseDate(s){ const m=String(s).match(/(\d{1,2})\s+(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?(?:\s+(\d{4}))?/i); if(!m) return null; return new Date(+(m[3]||2027), MON[m[2].toLowerCase()], +m[1]).getTime(); }
  const css=`#dashStrip{margin:0 0 18px}#dashStrip .tiles{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:10px;margin-bottom:12px}
  #dashStrip .tile{background:#fff;border:1px solid #e8eaee;border-radius:14px;padding:14px 16px;box-shadow:0 2px 10px rgba(17,24,39,.04)}
  #dashStrip .num{font-family:"EB Garamond",Georgia,serif;font-size:38px;line-height:1;color:#111827}#dashStrip .lbl{font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#8a909c;margin-top:6px}
  #dashStrip .mcards{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:12px}
  #dashStrip .mc{background:#fff;border:1px solid #e8eaee;border-radius:14px;padding:12px 14px;cursor:pointer}#dashStrip .mc:hover,#dashStrip .mc.on{border-color:#161b29}
  #dashStrip .mc b{font-family:"EB Garamond",Georgia,serif;font-size:18px;font-weight:500}#dashStrip .bar{display:flex;height:8px;border-radius:99px;overflow:hidden;background:#eef0f4;margin:8px 0 4px}
  #dashStrip .bar i{display:block}#dashStrip .lg{font-size:11px;color:#8a909c}
  #dashStrip .tl{background:#fff;border:1px solid #e8eaee;border-radius:14px;padding:14px 18px 34px;position:relative}
  #dashStrip .line{position:relative;height:2px;background:#d6d9e0;margin:26px 6px 0}#dashStrip .dot{position:absolute;top:-6px;width:14px;height:14px;border-radius:50%;border:2px solid #fff;cursor:pointer;transform:translateX(-7px);box-shadow:0 0 0 1px #d6d9e0}
  #dashStrip .dot:hover{transform:translateX(-7px) scale(1.4)}#dashStrip .tk{position:absolute;top:14px;font-size:11px;color:#8a909c;transform:translateX(-50%);white-space:nowrap}`;
  const C={d:"#2563eb",h:"#dc2626",g:"#d97706"};
  function add(){
    try{
      if(!files.some(f=>f.classification)) return;
      const pane=document.getElementById("mainPane"); if(!pane||pane.querySelector("#dashStrip")) return;
      if(!document.getElementById("dashCss")){const st=document.createElement("style");st.id="dashCss";st.textContent=css;document.head.appendChild(st);}
      const scope=activeStep==="matter"&&activeMatterName?files.filter(f=>f.classification&&getEffectiveMatter(f)===activeMatterName):files.filter(f=>f.classification);
      const all=k=>scope.flatMap(f=>(f.classification[k]||[]).map(x=>({f,x})));
      const dl=all("deadlines"),hd=all("holds"),dt=all("dates"),gp=scope.reduce((n,f)=>n+(f.classification.gaps||[]).length,0);
      const facts=scope.flatMap(f=>{const c=f.classification;return [c.matter,c.legalArea,...c.people,...c.dates,...c.deadlines,...c.holds].filter(Boolean)});
      const ver=facts.length?Math.round(100*facts.filter(x=>x.verified).length/facts.length):0;
      const tile=(n,l)=>`<div class="tile"><div class="num">${n}</div><div class="lbl">${l}</div></div>`;
      let h=`<div class="tiles">${tile(scope.length,"Files")}${activeStep==="matter"?"":tile(matters.length,"Matters")}${tile(dl.length,"Deadlines")}${tile(hd.length,"Holds")}${tile(gp,"Open gaps")}${tile(ver+"%","Quotes verified")}</div>`;
      h+=`<div class="mcards">`+matters.map((m,i)=>{
        const fs=m.files||files.filter(f=>getEffectiveMatter(f)===m.name);
        const a=fs.reduce((n,f)=>n+(f.classification?.deadlines?.length||0),0),b=fs.reduce((n,f)=>n+(f.classification?.holds?.length||0),0),g=fs.reduce((n,f)=>n+(f.classification?.gaps?.length||0),0),t=Math.max(1,a+b+g);
        return `<div class="mc ${m.name===activeMatterName&&activeStep==="matter"?"on":""}" data-m="${i}"><b>${esc(m.name)}</b><div class="bar"><i style="width:${100*a/t}%;background:${C.d}"></i><i style="width:${100*b/t}%;background:${C.h}"></i><i style="width:${100*g/t}%;background:${C.g}"></i></div><div class="lg">${fs.length} files · ${a} deadlines · ${b} holds · ${g} gaps</div></div>`;}).join("")+`</div>`;
      const pts=[...dl.map(o=>({...o,c:C.d})),...hd.map(o=>({...o,c:C.h})),...dt.map(o=>({...o,c:"#6b7280"}))].map(o=>({...o,t:parseDate(o.x.value)||parseDate(o.x.quote)})).filter(o=>o.t);
      if(pts.length){
        const lo=Math.min(...pts.map(p=>p.t)),hi=Math.max(...pts.map(p=>p.t)),sp=Math.max(1,hi-lo),pos=t=>4+92*(t-lo)/sp;
        const days=[...new Set(pts.map(p=>p.t))].sort((a,b)=>a-b);const ticks=days.filter((d,i)=>i===0||i===days.length-1||days.length<7);
        h+=`<div class="tl"><div class="lg"><b style="color:#111827;font-family:'EB Garamond',Georgia,serif;font-size:18px;font-weight:500">Timeline</b> &nbsp; <span style="color:${C.d}">● deadline</span> &nbsp;<span style="color:${C.h}">● hold</span> &nbsp;<span style="color:#6b7280">● date</span> — click a dot for its source</div><div class="line">`+
          pts.map((p,i)=>`<span class="dot" data-p="${i}" title="${esc(p.x.value)}" style="left:${pos(p.t)}%;background:${p.c}"></span>`).join("")+
          ticks.map(d=>`<span class="tk" style="left:${pos(d)}%">${new Date(d).toLocaleDateString("en-GB",{day:"numeric",month:"short"})}</span>`).join("")+`</div></div>`;
      }
      const box=document.createElement("div");box.id="dashStrip";box.innerHTML=h;
      const dz=document.getElementById("dropZone");
      if(dz&&dz.parentNode===pane) dz.insertAdjacentElement("afterend",box); else pane.prepend(box);
      box.querySelectorAll(".mc").forEach(el=>el.onclick=()=>{activeStep="matter";activeMatterName=matters[+el.dataset.m].name;render();});
      box.querySelectorAll(".dot").forEach(el=>el.onclick=()=>{const p=pts[+el.dataset.p];openSourceItem(p.f.id,p.x.quote,p.x.verified,p.x.value);});
    }catch(e){console.warn("dashboard",e)}
  }
  const _r=render; render=function(){_r.apply(this,arguments); add();};
  try{add();}catch(e){}
})();
