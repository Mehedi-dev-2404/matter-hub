(function () {
  if (!window.__askMatterState) {
    window.__askMatterState = {};
  }

  function ensureStyles() {
    if (document.getElementById("askMatterStyles")) return;
    const style = document.createElement("style");
    style.id = "askMatterStyles";
    style.textContent = `
      .ask-box {
        background: var(--surface, #ffffff);
        border: 1px solid var(--border, #e8eaee);
        border-radius: var(--radius, 14px);
        box-shadow: 0 2px 12px rgba(17, 24, 39, 0.05);
        padding: 16px 18px;
        margin-bottom: 16px;
        color: var(--text, #111827);
      }
      .ask-head {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        gap: 10px;
        margin-bottom: 10px;
        flex-wrap: wrap;
      }
      .ask-title {
        margin: 0;
        font-family: var(--serif, "EB Garamond", Georgia, serif);
        font-size: 20px;
        font-weight: 500;
        color: var(--text, #111827);
      }
      .ask-sub {
        font-size: 12px;
        color: var(--text-muted, #8a909c);
      }
      .ask-form {
        display: flex;
        gap: 8px;
        align-items: center;
      }
      .ask-input {
        flex: 1;
        min-width: 0;
        background: var(--bg, #f9fafb);
        border: 1px solid var(--border-strong, #d6d9e0);
        border-radius: 999px;
        padding: 8px 15px;
        font-size: 13.5px;
        color: var(--text, #111827);
        outline: none;
        transition: border-color 0.12s, background 0.12s;
      }
      .ask-input:focus {
        border-color: var(--invert-bg, #161b29);
        background: var(--surface, #ffffff);
      }
      .ask-input::placeholder {
        color: var(--text-muted, #8a909c);
      }
      .ask-btn {
        border-radius: 999px;
        background: var(--invert-bg, #161b29);
        color: var(--invert-text, #ffffff);
        border: 1px solid var(--invert-bg, #161b29);
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        white-space: nowrap;
        display: inline-flex;
        align-items: center;
        gap: 6px;
      }
      .ask-btn:hover:not(:disabled) {
        opacity: 0.9;
      }
      .ask-btn:disabled {
        opacity: 0.6;
        cursor: default;
      }
      .ask-error {
        margin-top: 10px;
        padding: 10px 12px;
        border-radius: 10px;
        background: #fef2f2;
        border: 1px solid #fecaca;
        color: #991b1b;
        font-size: 12.5px;
      }
      .ask-answer {
        margin-top: 12px;
        padding-top: 12px;
        border-top: 1px solid var(--border, #e8eaee);
      }
      .ask-answer-text {
        font-size: 13.5px;
        line-height: 1.6;
        color: var(--text, #111827);
        white-space: pre-wrap;
        word-break: break-word;
      }
      .ask-citations {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-top: 10px;
      }
      .ask-chip {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        max-width: 100%;
        padding: 5px 12px;
        border-radius: 999px;
        background: var(--surface-2, #f6f7f9);
        border: 1px solid var(--border-strong, #d6d9e0);
        color: var(--text, #111827);
        font-size: 12px;
        cursor: pointer;
        text-align: left;
        transition: border-color 0.12s, background 0.12s;
      }
      .ask-chip:hover {
        border-color: var(--invert-bg, #161b29);
        background: var(--surface, #ffffff);
      }
      .ask-chip-file {
        font-weight: 600;
        white-space: nowrap;
      }
      .ask-chip-quote {
        color: var(--text-dim, #4b5563);
        font-style: italic;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        max-width: 240px;
      }
      .ask-badge {
        font-size: 10.5px;
        font-weight: 600;
        padding: 1px 7px;
        border-radius: 999px;
        white-space: nowrap;
      }
      .ask-badge-ok {
        background: #ecfdf5;
        color: #065f46;
        border: 1px solid #a7f3d0;
      }
      .ask-badge-miss {
        background: #fef2f2;
        color: #991b1b;
        border: 1px dashed #fca5a5;
      }
    `;
    document.head.appendChild(style);
  }

  function normWS(s) {
    return String(s || "").replace(/\s+/g, " ").trim();
  }

  function quoteInText(quote, text) {
    const q = normWS(quote);
    if (!q || !text) return false;
    if (text.includes(quote)) return true;
    return normWS(text).toLowerCase().includes(q.toLowerCase());
  }

  function getActiveMatterName() {
    if (typeof activeMatterName !== "undefined" && activeMatterName) {
      return activeMatterName;
    }
    if (typeof matters !== "undefined" && Array.isArray(matters) && matters.length) {
      return matters[0].name;
    }
    return null;
  }

  function getMatterFiles(matterName) {
    if (typeof files === "undefined" || !Array.isArray(files)) return [];
    return files.filter(function (f) {
      return getEffectiveMatter(f) === matterName;
    });
  }

  function getState(matterName) {
    if (!window.__askMatterState[matterName]) {
      window.__askMatterState[matterName] = {
        question: "",
        answer: null,
        error: "",
        loading: false
      };
    }
    return window.__askMatterState[matterName];
  }

  function parseModelJson(raw) {
    const text = String(raw || "").trim();
    if (!text) throw new Error("Model returned an empty response.");
    try {
      return JSON.parse(text);
    } catch (_) {
      const fenced = text.match(/```(?:json)?\s*([\s\S]*?)```/i);
      if (fenced) {
        try {
          return JSON.parse(fenced[1].trim());
        } catch (__) {}
      }
      const match = text.match(/\{[\s\S]*\}/);
      if (!match) throw new Error("Model did not return valid JSON.");
      return JSON.parse(match[0]);
    }
  }

  async function runAsk(matterName) {
    const state = getState(matterName);
    const question = (state.question || "").trim();
    state.error = "";

    if (!question) {
      state.error = "Enter a question about this matter.";
      addAsk();
      return;
    }
    if (typeof apiKeyInMemory === "undefined" || !apiKeyInMemory) {
      state.error = "Enter your OpenRouter API key in the top bar first.";
      addAsk();
      return;
    }

    const matterFiles = getMatterFiles(matterName);
    if (!matterFiles.length) {
      state.error = "No files found in this matter.";
      addAsk();
      return;
    }

    state.loading = true;
    window.__askLastQuestion = question;
    addAsk();

    const systemPrompt = [
      "You are a legal matter assistant. Answer the user's question ONLY from the provided files.",
      "Do not use outside knowledge or invent facts. If the answer is not in the files, say so clearly and return an empty citations array.",
      "Return ONLY valid JSON (no markdown fences, no extra text) in this exact format:",
      '{"answer":"string","citations":[{"file":"exact file name","quote":"exact verbatim substring"}]}',
      'Each citation "file" must be the exact file name from the provided files, and each "quote" must be an exact verbatim substring from that file.'
    ].join("\n");

    const fileBundle = matterFiles
      .map(function (f) {
        return "=== FILE: " + f.name + " ===\n" + String(f.text || "").slice(0, 20000);
      })
      .join("\n\n");

    const userPrompt =
      "Matter: " + matterName + "\n\n" +
      "Question: " + question + "\n\n" +
      "--- MATTER FILES ---\n" + fileBundle;

    try {
      const resp = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + apiKeyInMemory
        },
        body: JSON.stringify({
          model: "anthropic/claude-sonnet-5.5",
          max_tokens: 2000,
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ]
        })
      });

      if (!resp.ok) {
        const errText = await resp.text();
        throw new Error("OpenRouter API " + resp.status + ": " + errText.slice(0, 240));
      }

      const data = await resp.json();
      const content = data && data.choices && data.choices[0] && data.choices[0].message
        ? data.choices[0].message.content
        : "";
      const parsed = parseModelJson(content);

      const answerText = typeof parsed.answer === "string"
        ? parsed.answer
        : String(parsed.answer || "");
      const rawCitations = Array.isArray(parsed.citations) ? parsed.citations : [];

      const citations = rawCitations.map(function (c) {
        const fileName = c && c.file ? String(c.file) : "";
        const quote = c && c.quote ? String(c.quote) : "";
        const matchedFile =
          matterFiles.find(function (f) { return f.name === fileName; }) ||
          matterFiles.find(function (f) {
            return f.name.trim().toLowerCase() === fileName.trim().toLowerCase();
          }) ||
          null;
        const verified = matchedFile ? quoteInText(quote, matchedFile.text) : false;
        return {
          file: fileName,
          fileId: matchedFile ? matchedFile.id : null,
          quote: quote,
          verified: verified
        };
      });

      state.answer = {
        question: question,
        answer: answerText,
        citations: citations
      };
      window.__askLastAnswer = state.answer;
    } catch (err) {
      state.error = err && err.message ? err.message : String(err);
    } finally {
      state.loading = false;
      addAsk();
    }
  }

  function addAsk() {
    const mainPane = document.getElementById("mainPane");
    if (!mainPane) return;

    const existing = document.getElementById("askMatterBox");
    if (existing) existing.remove();

    if (typeof activeStep === "undefined" || activeStep !== "matter") return;
    const matterName = getActiveMatterName();
    if (!matterName) return;

    ensureStyles();

    const matterFiles = getMatterFiles(matterName);
    const state = getState(matterName);

    const box = document.createElement("section");
    box.id = "askMatterBox";
    box.className = "ask-box";

    const head = document.createElement("div");
    head.className = "ask-head";
    head.innerHTML =
      '<h3 class="ask-title">Ask this matter</h3>' +
      '<span class="ask-sub">' + esc(matterName) + " · " + matterFiles.length + " file" + (matterFiles.length === 1 ? "" : "s") + "</span>";
    box.appendChild(head);

    const form = document.createElement("form");
    form.className = "ask-form";

    const input = document.createElement("input");
    input.type = "text";
    input.className = "ask-input";
    input.placeholder = "Ask a question answered by this matter's files...";
    input.value = state.question || "";
    input.disabled = state.loading;
    input.addEventListener("input", function (e) {
      state.question = e.target.value;
      window.__askLastQuestion = state.question;
    });

    const btn = document.createElement("button");
    btn.type = "submit";
    btn.className = "ask-btn";
    btn.disabled = state.loading;
    btn.innerHTML = state.loading
      ? '<span class="spinner"></span>Asking…'
      : "Ask";

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!state.loading) runAsk(matterName);
    });

    form.appendChild(input);
    form.appendChild(btn);
    box.appendChild(form);

    if (state.error) {
      const errDiv = document.createElement("div");
      errDiv.className = "ask-error";
      errDiv.textContent = state.error;
      box.appendChild(errDiv);
    }

    if (state.answer) {
      const ansWrap = document.createElement("div");
      ansWrap.className = "ask-answer";

      const ansText = document.createElement("div");
      ansText.className = "ask-answer-text";
      ansText.textContent = state.answer.answer || "";
      ansWrap.appendChild(ansText);

      if (state.answer.citations && state.answer.citations.length) {
        const chips = document.createElement("div");
        chips.className = "ask-citations";

        state.answer.citations.forEach(function (cit) {
          const chip = document.createElement("button");
          chip.type = "button";
          chip.className = "ask-chip";
          chip.title = (cit.file || "Unknown file") + (cit.quote ? ': "' + cit.quote + '"' : "");

          const fileSpan = document.createElement("span");
          fileSpan.className = "ask-chip-file";
          fileSpan.textContent = cit.file || "Unknown file";
          chip.appendChild(fileSpan);

          if (cit.quote) {
            const quoteSpan = document.createElement("span");
            quoteSpan.className = "ask-chip-quote";
            quoteSpan.textContent = "“" + cit.quote + "”";
            chip.appendChild(quoteSpan);
          }

          const badge = document.createElement("span");
          badge.className = "ask-badge " + (cit.verified ? "ask-badge-ok" : "ask-badge-miss");
          badge.textContent = cit.verified ? "Verified" : "Not found";
          chip.appendChild(badge);

          chip.addEventListener("click", function () {
            if (!cit.fileId) return;
            openSourceItem(
              cit.fileId,
              cit.quote,
              cit.verified,
              "Ask citation · " + (cit.file || "")
            );
          });

          chips.appendChild(chip);
        });

        ansWrap.appendChild(chips);
      }

      box.appendChild(ansWrap);
    }

    mainPane.insertBefore(box, mainPane.firstChild);
  }

  window.addAsk = addAsk;

  const _r = render;
  render = function () {
    _r();
    addAsk();
  };
})();
