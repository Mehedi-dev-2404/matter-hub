/* Matter overview card — injected into #mainPane when activeStep === "matter" */
(function () {
  const STYLE_ID = "matterOverviewStyles";
  const CARD_ID = "matterOverviewCard";

  const MONTHS = {
    jan: 0, january: 0,
    feb: 1, february: 1,
    mar: 2, march: 2,
    apr: 3, april: 3,
    may: 4,
    jun: 5, june: 5,
    jul: 6, july: 6,
    aug: 7, august: 7,
    sep: 8, sept: 8, september: 8,
    oct: 9, october: 9,
    nov: 10, november: 10,
    dec: 11, december: 11
  };

  function ensureStyles() {
    if (document.getElementById(STYLE_ID)) return;
    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = `
      #${CARD_ID} {
        background: #ffffff;
        border: 1px solid #e8eaee;
        border-radius: 14px;
        padding: 20px 22px;
        margin-bottom: 18px;
        color: #111827;
        box-shadow: 0 2px 12px rgba(17, 24, 39, 0.05);
      }
      #${CARD_ID} .mo-head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 12px;
        flex-wrap: wrap;
        padding-bottom: 12px;
        margin-bottom: 14px;
        border-bottom: 1px solid #e8eaee;
      }
      #${CARD_ID} .mo-eyebrow {
        font-size: 11px;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #8a909c;
        margin-bottom: 2px;
      }
      #${CARD_ID} .mo-title {
        margin: 0;
        font-family: 'EB Garamond', Georgia, serif;
        font-size: 24px;
        font-weight: 500;
        line-height: 1.2;
        color: #111827;
        letter-spacing: -0.01em;
      }
      #${CARD_ID} .mo-sub {
        font-size: 12px;
        color: #6b7280;
        margin-top: 3px;
      }
      #${CARD_ID} .mo-pills {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 14px;
        padding-top: 14px;
        border-top: 1px solid #e8eaee;
      }
      #${CARD_ID} .mo-pill {
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 6px 13px;
        border-radius: 999px;
        border: 1px solid #d6d9e0;
        background: #f9fafb;
        color: #111827;
        text-decoration: none;
        font-size: 12.5px;
        font-weight: 500;
        transition: border-color 0.12s, background 0.12s;
      }
      #${CARD_ID} .mo-pill:hover {
        border-color: #161b29;
        background: #ffffff;
      }
      #${CARD_ID} .mo-pill-note {
        font-size: 11px;
        font-weight: 400;
        color: #6b7280;
      }
      #${CARD_ID} .mo-highlights {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 10px;
        margin-bottom: 16px;
      }
      #${CARD_ID} .mo-stat {
        width: 100%;
        text-align: left;
        background: #f6f7f9;
        border: 1px solid #e8eaee;
        border-radius: 10px;
        padding: 11px 13px;
        color: #111827;
        transition: border-color 0.12s, background 0.12s;
      }
      #${CARD_ID} button.mo-stat {
        cursor: pointer;
      }
      #${CARD_ID} button.mo-stat:hover {
        border-color: #161b29;
        background: #ffffff;
      }
      #${CARD_ID} .mo-stat-label {
        font-size: 10.5px;
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: #6b7280;
        display: flex;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }
      #${CARD_ID} .mo-stat-val {
        font-size: 13.5px;
        font-weight: 600;
        color: #111827;
      }
      #${CARD_ID} .mo-stat-meta {
        font-size: 11.5px;
        color: #6b7280;
        margin-top: 3px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      #${CARD_ID} .mo-grid {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 14px;
        margin-bottom: 14px;
      }
      #${CARD_ID} .mo-section {
        min-width: 0;
      }
      #${CARD_ID} .mo-section-head {
        display: flex;
        justify-content: space-between;
        align-items: baseline;
        gap: 8px;
        margin: 0 0 8px;
      }
      #${CARD_ID} .mo-section-title {
        margin: 0;
        font-family: 'EB Garamond', Georgia, serif;
        font-size: 17px;
        font-weight: 500;
        color: #111827;
      }
      #${CARD_ID} .mo-section-count {
        font-size: 11.5px;
        color: #8a909c;
      }
      #${CARD_ID} .mo-list {
        display: flex;
        flex-direction: column;
        gap: 6px;
      }
      #${CARD_ID} .mo-item {
        width: 100%;
        text-align: left;
        background: #f9fafb;
        border: 1px solid #e8eaee;
        border-radius: 10px;
        padding: 8px 11px;
        cursor: pointer;
        color: #111827;
        transition: border-color 0.12s, background 0.12s;
      }
      #${CARD_ID} .mo-item:hover {
        border-color: #161b29;
        background: #ffffff;
      }
      #${CARD_ID} .mo-item-top {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        margin-bottom: 2px;
      }
      #${CARD_ID} .mo-badge {
        display: inline-flex;
        align-items: center;
        padding: 1px 7px;
        border-radius: 999px;
        border: 1px solid #d6d9e0;
        font-size: 10.5px;
        color: #4b5563;
        background: #ffffff;
        white-space: nowrap;
      }
      #${CARD_ID} .mo-badge-hold {
        background: #161b29;
        color: #ffffff;
        border-color: #161b29;
        font-weight: 600;
      }
      #${CARD_ID} .mo-badge-unv {
        border-style: dashed;
        color: #8a909c;
      }
      #${CARD_ID} .mo-item-val {
        font-size: 12.5px;
        color: #111827;
        line-height: 1.4;
      }
      #${CARD_ID} .mo-item-quote {
        font-size: 11px;
        color: #6b7280;
        font-style: italic;
        margin-top: 2px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      #${CARD_ID} .mo-item-file {
        font-size: 11px;
        color: #8a909c;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        max-width: 150px;
      }
      #${CARD_ID} .mo-people {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
      }
      #${CARD_ID} .mo-person {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 5px 10px;
        border-radius: 999px;
        border: 1px solid #e8eaee;
        background: #f6f7f9;
        color: #111827;
        font-size: 12px;
        cursor: pointer;
        transition: border-color 0.12s, background 0.12s;
      }
      #${CARD_ID} .mo-person:hover {
        border-color: #161b29;
        background: #ffffff;
      }
      #${CARD_ID} .mo-person-count {
        font-size: 10.5px;
        color: #6b7280;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
      }
      #${CARD_ID} .mo-empty {
        font-size: 12px;
        color: #8a909c;
        padding: 8px 2px;
      }
      @media (max-width: 880px) {
        #${CARD_ID} .mo-highlights,
        #${CARD_ID} .mo-grid {
          grid-template-columns: 1fr;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function parseDateTimestamp(text) {
    const str = String(text || "");
    if (!str) return null;

    // 1. ISO: YYYY-MM-DD
    let m = str.match(/\b(20\d{2}|19\d{2})-(\d{1,2})-(\d{1,2})\b/);
    if (m) {
      const ts = Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
      if (!Number.isNaN(ts)) return ts;
    }

    // 2. DD Month YYYY (optional ordinal)
    m = str.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\.?\s*,?\s*(20\d{2}|19\d{2})\b/);
    if (m) {
      const mo = MONTHS[m[2].toLowerCase()];
      if (mo !== undefined) {
        return Date.UTC(Number(m[3]), mo, Number(m[1]));
      }
    }

    // 3. Month DD, YYYY (optional ordinal)
    m = str.match(/\b([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?\s*,?\s*(20\d{2}|19\d{2})\b/);
    if (m) {
      const mo = MONTHS[m[1].toLowerCase()];
      if (mo !== undefined) {
        return Date.UTC(Number(m[3]), mo, Number(m[2]));
      }
    }

    // 4. DD/MM/YYYY or MM/DD/YYYY (prefer UK DD/MM when ambiguous)
    m = str.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2}|19\d{2})\b/);
    if (m) {
      const a = Number(m[1]);
      const b = Number(m[2]);
      const y = Number(m[3]);
      if (a > 12 && b <= 12) return Date.UTC(y, b - 1, a);
      if (b > 12 && a <= 12) return Date.UTC(y, a - 1, b);
      if (a <= 31 && b <= 12) return Date.UTC(y, b - 1, a);
    }

    // 5. DD Month or Month DD without year -> current year
    const curYear = new Date().getFullYear();
    m = str.match(/\b(\d{1,2})(?:st|nd|rd|th)?\s+([A-Za-z]{3,9})\b/);
    if (m && MONTHS[m[2].toLowerCase()] !== undefined) {
      return Date.UTC(curYear, MONTHS[m[2].toLowerCase()], Number(m[1]));
    }
    m = str.match(/\b([A-Za-z]{3,9})\s+(\d{1,2})(?:st|nd|rd|th)?\b/);
    if (m && MONTHS[m[1].toLowerCase()] !== undefined) {
      return Date.UTC(curYear, MONTHS[m[1].toLowerCase()], Number(m[2]));
    }

    return null;
  }

  function normalizePersonKey(val) {
    return String(val || "")
      .replace(/\s*\([^)]*\)\s*/g, " ")
      .replace(/\s+/g, " ")
      .trim()
      .toLowerCase();
  }

  function collectMatterData(matterName, matterFiles) {
    const peopleMap = new Map();
    const deadlines = [];
    const holds = [];
    const openGaps = [];

    for (const f of matterFiles) {
      const c = f && f.classification;
      if (!c) continue;

      if (Array.isArray(c.people)) {
        for (const p of c.people) {
          if (!p || !p.value || p.value === "Not found") continue;
          const key = normalizePersonKey(p.value) || p.value.toLowerCase();
          if (!peopleMap.has(key)) {
            peopleMap.set(key, {
              value: p.value,
              quote: p.quote || "",
              verified: p.verified !== false,
              fileId: f.id,
              fileName: f.name,
              count: 0,
              fileIds: new Set()
            });
          }
          const rec = peopleMap.get(key);
          rec.count += 1;
          rec.fileIds.add(f.id);
          if (p.value.length > rec.value.length) rec.value = p.value;
          if (!rec.quote && p.quote) {
            rec.quote = p.quote;
            rec.verified = p.verified !== false;
            rec.fileId = f.id;
            rec.fileName = f.name;
          }
        }
      }

      if (Array.isArray(c.deadlines)) {
        for (const d of c.deadlines) {
          if (!d || !d.value || d.value === "Not found") continue;
          const ts = parseDateTimestamp(d.value) ?? parseDateTimestamp(d.quote);
          deadlines.push({
            kind: "Deadline",
            value: d.value,
            quote: d.quote || "",
            verified: d.verified !== false,
            fileId: f.id,
            fileName: f.name,
            ts,
            order: deadlines.length
          });
        }
      }

      if (Array.isArray(c.holds)) {
        for (const h of c.holds) {
          if (!h || !h.value || h.value === "Not found") continue;
          holds.push({
            kind: "Hold",
            value: h.value,
            quote: h.quote || "",
            verified: h.verified !== false,
            fileId: f.id,
            fileName: f.name
          });
        }
      }

      if (Array.isArray(c.gaps)) {
        for (const g of c.gaps) {
          if (!g) continue;
          if (typeof g === "string") {
            const val = g.trim();
            if (!val) continue;
            openGaps.push({
              value: val,
              quote: "",
              verified: false,
              fileId: f.id,
              fileName: f.name
            });
          } else if (typeof g === "object") {
            const val = String(g.value || g.detail || "").trim();
            if (!val) continue;
            openGaps.push({
              value: val,
              quote: g.quote || "",
              verified: g.verified !== false,
              fileId: f.id,
              fileName: f.name
            });
          }
        }
      }
    }

    const people = Array.from(peopleMap.values()).sort((a, b) => {
      if (b.count !== a.count) return b.count - a.count;
      if (b.fileIds.size !== a.fileIds.size) return b.fileIds.size - a.fileIds.size;
      return a.value.localeCompare(b.value);
    });

    deadlines.sort((a, b) => {
      if (a.ts !== null && b.ts !== null) return a.ts - b.ts || a.order - b.order;
      if (a.ts !== null) return -1;
      if (b.ts !== null) return 1;
      return a.order - b.order;
    });

    return {
      matterName,
      fileCount: matterFiles.length,
      owner: people[0] || null,
      nextAction: deadlines[0] || null,
      deadlines,
      holds,
      openGaps,
      people
    };
  }

  function makeClickableItem(item, labelPrefix, badgeText, badgeClass) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mo-item";

    const top = document.createElement("div");
    top.className = "mo-item-top";

    const badges = document.createElement("div");
    badges.style.display = "flex";
    badges.style.gap = "5px";
    badges.style.alignItems = "center";

    if (badgeText) {
      const b = document.createElement("span");
      b.className = "mo-badge" + (badgeClass ? " " + badgeClass : "");
      b.textContent = badgeText;
      badges.appendChild(b);
    }

    if (item.quote) {
      const v = document.createElement("span");
      v.className = "mo-badge" + (item.verified ? "" : " mo-badge-unv");
      v.textContent = item.verified ? "Verified" : "Unverified";
      badges.appendChild(v);
    }

    const fileEl = document.createElement("span");
    fileEl.className = "mo-item-file";
    fileEl.textContent = item.fileName || "";

    top.appendChild(badges);
    top.appendChild(fileEl);
    btn.appendChild(top);

    const valEl = document.createElement("div");
    valEl.className = "mo-item-val";
    valEl.textContent = item.value;
    btn.appendChild(valEl);

    if (item.quote) {
      const qEl = document.createElement("div");
      qEl.className = "mo-item-quote";
      qEl.textContent = "\u201C" + item.quote + "\u201D";
      btn.appendChild(qEl);
    }

    btn.addEventListener("click", function () {
      openSourceItem(item.fileId, item.quote || "", item.verified !== false, labelPrefix + ": " + item.value);
    });
    return btn;
  }

  function makeStatBox(label, item, subtext, labelPrefix, emptyText) {
    const el = document.createElement(item ? "button" : "div");
    if (item) el.type = "button";
    el.className = "mo-stat";

    const lbl = document.createElement("div");
    lbl.className = "mo-stat-label";
    lbl.innerHTML = "<span>" + esc(label) + "</span>" +
      (item && item.fileName ? "<span>" + esc(item.fileName) + "</span>" : "");
    el.appendChild(lbl);

    const val = document.createElement("div");
    val.className = "mo-stat-val";
    val.textContent = item ? item.value : emptyText;
    if (!item) val.style.color = "#8a909c";
    el.appendChild(val);

    if (subtext) {
      const meta = document.createElement("div");
      meta.className = "mo-stat-meta";
      meta.textContent = subtext;
      el.appendChild(meta);
    }

    if (item) {
      el.addEventListener("click", function () {
        openSourceItem(item.fileId, item.quote || "", item.verified !== false, labelPrefix + ": " + item.value);
      });
    }
    return el;
  }

  function addOverview() {
    const mainPane = document.getElementById("mainPane");
    if (!mainPane) return;

    const existing = document.getElementById(CARD_ID);
    if (existing) existing.remove();

    if (typeof activeStep === "undefined" || activeStep !== "matter") return;
    if (!Array.isArray(files) || !files.length) return;

    const m = Array.isArray(matters)
      ? (matters.find(x => x.name === activeMatterName) || matters[0])
      : null;
    const matterName = (m && m.name) || activeMatterName;
    if (!matterName) return;

    const matterFiles = (m && Array.isArray(m.files))
      ? m.files
      : files.filter(f => getEffectiveMatter(f) === matterName);

    ensureStyles();

    const data = collectMatterData(matterName, matterFiles);

    const card = document.createElement("section");
    card.id = CARD_ID;
    card.setAttribute("aria-label", "Matter overview");

    // Header
    const head = document.createElement("div");
    head.className = "mo-head";
    head.innerHTML =
      "<div>" +
        "<div class=\"mo-eyebrow\">Matter overview</div>" +
        "<h2 class=\"mo-title\">" + esc(data.matterName) + "</h2>" +
        "<div class=\"mo-sub\">" +
          esc(data.fileCount + " files \u00B7 " + data.deadlines.length + " deadlines \u00B7 " +
            data.holds.length + " holds \u00B7 " + data.openGaps.length + " open gaps \u00B7 " +
            data.people.length + " people") +
        "</div>" +
      "</div>";
    card.appendChild(head);

    // Owner & Next action highlights
    const highlights = document.createElement("div");
    highlights.className = "mo-highlights";

    const ownerSub = data.owner
      ? (data.owner.count + " mention" + (data.owner.count === 1 ? "" : "s") +
          (data.owner.quote ? " \u00B7 \u201C" + data.owner.quote + "\u201D" : ""))
      : "";
    highlights.appendChild(
      makeStatBox("Owner", data.owner, ownerSub, "Owner", "No owner identified")
    );

    const nextSub = data.nextAction && data.nextAction.quote
      ? "\u201C" + data.nextAction.quote + "\u201D"
      : "";
    highlights.appendChild(
      makeStatBox("Next action", data.nextAction, nextSub, "Next action", "No deadlines flagged")
    );
    card.appendChild(highlights);

    // Top 5 deadlines & holds + Open gaps
    const grid = document.createElement("div");
    grid.className = "mo-grid";

    // Left column: Top 5 Deadlines and Holds
    const dhSection = document.createElement("div");
    dhSection.className = "mo-section";
    const topDeadlines = data.deadlines.slice(0, 5);
    const topHolds = data.holds.slice(0, 5);
    const totalDH = data.deadlines.length + data.holds.length;

    const dhHead = document.createElement("div");
    dhHead.className = "mo-section-head";
    dhHead.innerHTML =
      "<h3 class=\"mo-section-title\">Deadlines &amp; holds</h3>" +
      "<span class=\"mo-section-count\">" +
        esc(totalDH ? ("Top " + (topDeadlines.length + topHolds.length) + " of " + totalDH) : "0") +
      "</span>";
    dhSection.appendChild(dhHead);

    const dhList = document.createElement("div");
    dhList.className = "mo-list";
    if (topDeadlines.length || topHolds.length) {
      for (const d of topDeadlines) {
        dhList.appendChild(makeClickableItem(d, "Deadline", "Deadline", ""));
      }
      for (const h of topHolds) {
        dhList.appendChild(makeClickableItem(h, "Hold", "Hold", "mo-badge-hold"));
      }
    } else {
      const empty = document.createElement("div");
      empty.className = "mo-empty";
      empty.textContent = "No deadlines or holds flagged.";
      dhList.appendChild(empty);
    }
    dhSection.appendChild(dhList);
    grid.appendChild(dhSection);

    // Right column: Open gaps
    const gapSection = document.createElement("div");
    gapSection.className = "mo-section";
    const gapHead = document.createElement("div");
    gapHead.className = "mo-section-head";
    gapHead.innerHTML =
      "<h3 class=\"mo-section-title\">Open gaps</h3>" +
      "<span class=\"mo-section-count\">" + esc(String(data.openGaps.length)) + "</span>";
    gapSection.appendChild(gapHead);

    const gapList = document.createElement("div");
    gapList.className = "mo-list";
    if (data.openGaps.length) {
      for (const g of data.openGaps) {
        gapList.appendChild(makeClickableItem(g, "Open gap", "Gap", ""));
      }
    } else {
      const empty = document.createElement("div");
      empty.className = "mo-empty";
      empty.textContent = "No open gaps flagged.";
      gapList.appendChild(empty);
    }
    gapSection.appendChild(gapList);
    grid.appendChild(gapSection);

    card.appendChild(grid);

    // People
    const pplSection = document.createElement("div");
    pplSection.className = "mo-section";
    const pplHead = document.createElement("div");
    pplHead.className = "mo-section-head";
    pplHead.innerHTML =
      "<h3 class=\"mo-section-title\">People</h3>" +
      "<span class=\"mo-section-count\">" + esc(String(data.people.length)) + "</span>";
    pplSection.appendChild(pplHead);

    if (data.people.length) {
      const pplWrap = document.createElement("div");
      pplWrap.className = "mo-people";
      for (const p of data.people) {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "mo-person";
        chip.innerHTML =
          "<span>" + esc(p.value) + "</span>" +
          (p.count > 1 ? "<span class=\"mo-person-count\">" + esc(p.count + "x") + "</span>" : "");
        chip.addEventListener("click", function () {
          openSourceItem(p.fileId, p.quote || "", p.verified !== false, "Person: " + p.value);
        });
        pplWrap.appendChild(chip);
      }
      pplSection.appendChild(pplWrap);
    } else {
      const empty = document.createElement("div");
      empty.className = "mo-empty";
      empty.textContent = "No people extracted.";
      pplSection.appendChild(empty);
    }
    card.appendChild(pplSection);

    // Microsoft Graph concept pill buttons
    const pills = document.createElement("div");
    pills.className = "mo-pills";
    const graphLinks = [
      "Open in Teams",
      "SharePoint library",
      "Filed emails (Outlook)"
    ];
    for (const label of graphLinks) {
      const a = document.createElement("a");
      a.href = "#";
      a.className = "mo-pill";
      a.innerHTML =
        "<span>" + esc(label) + "</span>" +
        "<span class=\"mo-pill-note\">concept - via Microsoft Graph</span>";
      a.addEventListener("click", function (e) {
        e.preventDefault();
      });
      pills.appendChild(a);
    }
    card.appendChild(pills);

    mainPane.insertBefore(card, mainPane.firstChild);
  }

  window.addOverview = addOverview;

  const _r = render;
  render = function () {
    _r();
    addOverview();
  };

  if (typeof activeStep !== "undefined" && activeStep === "matter") {
    addOverview();
  }
})();
