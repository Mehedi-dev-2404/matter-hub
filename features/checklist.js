(function () {
  const CHECKLISTS = {
    "Contracts": [
      {
        field: "Parties",
        keywords: [
          "parties", "between", "counterparty", "counterparties", "client",
          "supplier", "vendor", "licensor", "licensee", "sponsor", "partner",
          "limited", "ltd", "inc", "plc", "llp", "entered into"
        ]
      },
      {
        field: "Business owner",
        keywords: [
          "business owner", "commercial owner", "stakeholder", "account owner",
          "deal owner", "commercial lead", "project lead", "owner",
          "approved by", "budget holder", "head of", "director", "vp"
        ]
      },
      {
        field: "Contract type",
        keywords: [
          "agreement", "msa", "master services", "sow", "statement of work",
          "nda", "non-disclosure", "licence", "license", "sponsorship",
          "endorsement", "collaboration", "partnership", "distribution",
          "supply", "service contract", "amendment", "addendum", "order form",
          "term sheet", "mou"
        ]
      },
      {
        field: "Term and renewal dates",
        keywords: [
          "term", "renewal", "auto-renew", "auto-renewal", "expiry",
          "expiration", "expires", "effective date", "commencement",
          "start date", "end date", "notice period", "initial term",
          "extension", "duration", "valid until", "termination date"
        ]
      },
      {
        field: "Governing law",
        keywords: [
          "governing law", "jurisdiction", "laws of", "england and wales",
          "english law", "new york law", "delaware", "california",
          "courts of", "arbitration", "dispute resolution", "applicable law",
          "venue"
        ]
      },
      {
        field: "Key clauses",
        keywords: [
          "indemnity", "indemnification", "liability", "limitation of liability",
          "cap", "intellectual property", "exclusivity", "exclusive",
          "confidentiality", "termination", "warranty", "warranties",
          "force majeure", "payment", "royalty", "fee", "morals clause",
          "image rights", "usage rights", "clause", "section"
        ]
      },
      {
        field: "Obligations",
        keywords: [
          "obligation", "obligations", "shall", "must", "deliverable",
          "deliverables", "milestone", "sla", "service level", "commitment",
          "undertakes", "required to", "responsible for", "covenant",
          "compliance"
        ]
      },
      {
        field: "Playbook deviations",
        keywords: [
          "playbook", "deviation", "deviations", "fallback", "exception",
          "non-standard", "redline", "markup", "mark-up", "carve-out",
          "carveout", "departure", "override", "waiver", "off-market",
          "outside policy", "escalation"
        ]
      },
      {
        field: "Risk notes",
        keywords: [
          "risk", "risks", "exposure", "concern", "flag", "blocker", "hold",
          "warning", "caution", "issue", "liability cap", "uncapped",
          "high risk", "medium risk", "red flag", "mitigation", "reputational"
        ]
      },
      {
        field: "Linked advice",
        keywords: [
          "advice", "legal advice", "counsel", "external counsel",
          "outside counsel", "memo", "memorandum", "opinion", "legal team",
          "privileged", "privilege", "recommended", "recommendation",
          "sign-off", "sign off", "legal review"
        ]
      }
    ],
    "Competition": [
      {
        field: "Markets and products",
        keywords: [
          "market", "markets", "market share", "relevant market", "product",
          "products", "segment", "territory", "geographic", "category",
          "sector", "industry", "pricing", "price", "retail", "wholesale",
          "distribution"
        ]
      },
      {
        field: "Competitors",
        keywords: [
          "competitor", "competitors", "rival", "rivals", "competing",
          "competition", "peer", "peers", "trade association", "cartel",
          "horizontal", "vertical", "benchmarking", "other brands"
        ]
      },
      {
        field: "Evidence and correspondence",
        keywords: [
          "email", "correspondence", "minutes", "meeting", "call", "chat",
          "message", "attachment", "document", "evidence", "record",
          "transcript", "notes", "whatsapp", "slack", "exchange", "from:",
          "subject:"
        ]
      },
      {
        field: "Internal advice",
        keywords: [
          "internal advice", "legal advice", "privileged", "privilege",
          "in-house", "general counsel", "legal team", "counsel",
          "competition team", "antitrust", "compliance advice", "guidance",
          "do not share", "legal review"
        ]
      },
      {
        field: "Regulator contact",
        keywords: [
          "regulator", "regulatory", "cma", "competition and markets authority",
          "european commission", "ftc", "doj", "authority", "investigation",
          "inquiry", "dawn raid", "rfi", "request for information", "notice",
          "filing", "notification", "submission", "enforcement"
        ]
      },
      {
        field: "Information barriers",
        keywords: [
          "information barrier", "information barriers", "clean team",
          "chinese wall", "ethical wall", "ring-fence", "ringfence",
          "restricted access", "need to know", "confidential",
          "do not forward", "firewall", "access control", "segregated"
        ]
      },
      {
        field: "Key decisions and dates",
        keywords: [
          "decision", "decided", "approved", "rejected", "deadline", "date",
          "timeline", "milestone", "meeting date", "response due", "due by",
          "respond by", "action", "next steps", "signed off", "escalation"
        ]
      }
    ],
    "Data subject request": [
      {
        field: "Request type",
        keywords: [
          "access request", "dsar", "sar", "erasure", "right to be forgotten",
          "deletion", "delete", "rectification", "correction", "portability",
          "restriction", "objection", "opt-out", "subject access", "gdpr",
          "uk gdpr", "ccpa", "data subject"
        ]
      },
      {
        field: "Date received",
        keywords: [
          "received", "date received", "submitted", "request date", "logged",
          "receipt", "came in", "sent on", "date:"
        ]
      },
      {
        field: "Identity checks",
        keywords: [
          "identity", "id check", "id verification", "verified",
          "verification", "passport", "driving licence", "driver's license",
          "proof of identity", "proof of address", "authenticate",
          "authentication", "confirm identity", "kyc"
        ]
      },
      {
        field: "Owner",
        keywords: [
          "owner", "assigned", "assigned to", "case handler", "handler",
          "dpo", "data protection officer", "privacy team", "privacy lead",
          "responsible", "lead", "contact"
        ]
      },
      {
        field: "Deadline",
        keywords: [
          "deadline", "due", "due date", "one month", "1 month", "30 days",
          "statutory", "extension", "overdue", "due by", "respond by",
          "target date", "sla", "calendar days"
        ]
      },
      {
        field: "Systems and custodians searched",
        keywords: [
          "system", "systems", "custodian", "custodians", "database", "crm",
          "inbox", "mailbox", "email", "slack", "sharepoint", "drive",
          "hris", "erp", "searched", "search", "export", "records",
          "archive", "backup", "repository"
        ]
      },
      {
        field: "Review and redaction status",
        keywords: [
          "redaction", "redacted", "redact", "review", "reviewed",
          "third-party", "third party", "screening", "qa", "quality check",
          "status", "in progress", "complete", "pending review", "bundle",
          "disclosure"
        ]
      },
      {
        field: "Exemptions considered",
        keywords: [
          "exemption", "exemptions", "exempt", "privilege", "privileged",
          "legal professional privilege", "manifestly unfounded", "excessive",
          "confidential", "third party rights", "trade secret", "schedule 2",
          "article 15", "withheld", "withhold", "refusal"
        ]
      },
      {
        field: "Response record",
        keywords: [
          "response", "replied", "reply", "sent", "disclosed", "disclosure",
          "provided", "closed", "closure", "acknowledgement",
          "acknowledgment", "letter", "cover letter", "outcome", "delivered",
          "log"
        ]
      }
    ]
  };

  function buildKeywordRegex(kw) {
    const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const prefix = /^[a-z0-9]/i.test(kw) ? "\\b" : "";
    const suffix = /[a-z0-9]$/i.test(kw) ? "\\b" : "";
    return new RegExp(prefix + escaped + suffix, "i");
  }

  const COMPILED = {};
  Object.keys(CHECKLISTS).forEach(function (area) {
    COMPILED[area] = CHECKLISTS[area].map(function (item) {
      return {
        field: item.field,
        regexes: item.keywords.map(buildKeywordRegex)
      };
    });
  });

  function ensureStyles() {
    if (document.getElementById("matter-checklist-styles")) return;
    const style = document.createElement("style");
    style.id = "matter-checklist-styles";
    style.textContent =
      "#matterChecklistCard{" +
        "background:#ffffff;border:1px solid #e8eaee;border-radius:14px;" +
        "padding:18px 20px;margin-bottom:12px;" +
        "box-shadow:0 2px 12px rgba(17,24,39,0.05);color:#111827;" +
      "}" +
      "#matterChecklistCard .cl-head{" +
        "display:flex;justify-content:space-between;align-items:center;" +
        "gap:10px;flex-wrap:wrap;margin-bottom:12px;" +
        "padding-bottom:10px;border-bottom:1px solid #e8eaee;" +
      "}" +
      "#matterChecklistCard .cl-title{" +
        "margin:0;font-family:'EB Garamond',Garamond,'Iowan Old Style',Georgia,serif;" +
        "font-size:21px;font-weight:500;letter-spacing:-0.01em;color:#111827;" +
      "}" +
      "#matterChecklistCard .cl-badges{display:flex;align-items:center;gap:6px;flex-wrap:wrap;}" +
      "#matterChecklistCard .cl-pill{" +
        "display:inline-flex;align-items:center;padding:2px 9px;border-radius:999px;" +
        "border:1px solid #d6d9e0;font-size:11.5px;color:#4b5563;background:#ffffff;" +
      "}" +
      "#matterChecklistCard .cl-pill-count{" +
        "background:#161b29;color:#ffffff;border-color:#161b29;font-weight:600;" +
      "}" +
      "#matterChecklistCard .cl-list{display:flex;flex-direction:column;gap:8px;}" +
      "#matterChecklistCard .cl-row{" +
        "border:1px solid #e8eaee;border-radius:10px;padding:10px 12px;" +
        "background:#f6f7f9;display:flex;flex-direction:column;gap:4px;" +
        "transition:border-color 0.12s,background 0.12s;" +
      "}" +
      "#matterChecklistCard .cl-row.cl-found{cursor:pointer;background:#ffffff;}" +
      "#matterChecklistCard .cl-row.cl-found:hover{border-color:#161b29;background:#f9fafb;}" +
      "#matterChecklistCard .cl-row.cl-missing{color:#8a909c;}" +
      "#matterChecklistCard .cl-row-top{" +
        "display:flex;justify-content:space-between;align-items:center;gap:8px;" +
      "}" +
      "#matterChecklistCard .cl-field{" +
        "font-family:'EB Garamond',Garamond,'Iowan Old Style',Georgia,serif;" +
        "font-size:16px;font-weight:500;color:#111827;" +
      "}" +
      "#matterChecklistCard .cl-row.cl-missing .cl-field{color:#8a909c;}" +
      "#matterChecklistCard .cl-status{" +
        "font-size:11px;padding:1px 8px;border-radius:999px;font-weight:600;white-space:nowrap;" +
      "}" +
      "#matterChecklistCard .cl-status-found{" +
        "background:#ecfdf5;color:#065f46;border:1px solid #a7f3d0;" +
      "}" +
      "#matterChecklistCard .cl-status-missing{" +
        "background:#eef0f4;color:#8a909c;border:1px solid #e8eaee;" +
      "}" +
      "#matterChecklistCard .cl-quote{" +
        "font-size:12.5px;color:#4b5563;line-height:1.45;" +
        "overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" +
      "}" +
      "#matterChecklistCard .cl-file{" +
        "font-size:11px;color:#8a909c;" +
      "}";
    document.head.appendChild(style);
  }

  function getMostCommonLegalArea(matterFiles) {
    const counts = {};
    for (let i = 0; i < matterFiles.length; i++) {
      const f = matterFiles[i];
      const area =
        f &&
        f.classification &&
        f.classification.legalArea &&
        f.classification.legalArea.value;
      if (!area) continue;
      counts[area] = (counts[area] || 0) + 1;
    }
    let bestArea = "Contracts";
    let bestCount = -1;
    const keys = Object.keys(counts);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      const c = counts[k];
      if (c > bestCount || (c === bestCount && bestArea === "Other" && k !== "Other")) {
        bestArea = k;
        bestCount = c;
      }
    }
    return COMPILED[bestArea] ? bestArea : "Contracts";
  }

  function findFirstMatch(matterFiles, regexes) {
    for (let i = 0; i < matterFiles.length; i++) {
      const f = matterFiles[i];
      if (!f || !f.text) continue;
      const lines = String(f.text).split(/\r?\n/);
      for (let j = 0; j < lines.length; j++) {
        const trimmed = lines[j].trim();
        if (!trimmed) continue;
        for (let k = 0; k < regexes.length; k++) {
          if (regexes[k].test(trimmed)) {
            return { fileId: f.id, fileName: f.name, line: trimmed };
          }
        }
      }
    }
    return null;
  }

  function addChecklist() {
    if (typeof activeStep === "undefined" || activeStep !== "matter") return;
    const main = document.getElementById("mainPane");
    if (!main) return;

    const existing = document.getElementById("matterChecklistCard");
    if (existing) existing.remove();

    if (typeof files === "undefined" || !files.length) return;

    let matterName = typeof activeMatterName !== "undefined" ? activeMatterName : null;
    if (!matterName && typeof matters !== "undefined" && matters.length) {
      matterName = matters[0].name;
    }
    if (!matterName) matterName = getEffectiveMatter(files[0]);

    const matterFiles = files.filter(function (f) {
      return getEffectiveMatter(f) === matterName;
    });
    if (!matterFiles.length) return;

    ensureStyles();

    const area = getMostCommonLegalArea(matterFiles);
    const items = COMPILED[area];
    const results = items.map(function (item) {
      return {
        field: item.field,
        match: findFirstMatch(matterFiles, item.regexes)
      };
    });

    const foundCount = results.filter(function (r) { return Boolean(r.match); }).length;
    const totalCount = results.length;

    const card = document.createElement("section");
    card.id = "matterChecklistCard";
    card.className = "card";
    card.innerHTML =
      '<div class="cl-head">' +
        '<h3 class="cl-title">What a lawyer needs</h3>' +
        '<div class="cl-badges">' +
          '<span class="cl-pill">' + esc(area) + '</span>' +
          '<span class="cl-pill cl-pill-count">' + foundCount + ' of ' + totalCount + ' found</span>' +
        '</div>' +
      '</div>' +
      '<div class="cl-list"></div>';

    const listEl = card.querySelector(".cl-list");
    results.forEach(function (res) {
      const row = document.createElement("div");
      if (res.match) {
        row.className = "cl-row cl-found";
        row.setAttribute("role", "button");
        row.setAttribute("tabindex", "0");
        row.innerHTML =
          '<div class="cl-row-top">' +
            '<span class="cl-field">' + esc(res.field) + '</span>' +
            '<span class="cl-status cl-status-found">Found</span>' +
          '</div>' +
          '<div class="cl-quote">' + esc(res.match.line) + '</div>' +
          '<div class="cl-file">' + esc(res.match.fileName) + '</div>';
        const open = function () {
          openSourceItem(res.match.fileId, res.match.line, true, res.field + " · " + res.match.fileName);
        };
        row.addEventListener("click", open);
        row.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            open();
          }
        });
      } else {
        row.className = "cl-row cl-missing";
        row.innerHTML =
          '<div class="cl-row-top">' +
            '<span class="cl-field">' + esc(res.field) + '</span>' +
            '<span class="cl-status cl-status-missing">Missing</span>' +
          '</div>';
      }
      listEl.appendChild(row);
    });

    const firstCard = main.querySelector(".card");
    if (firstCard) {
      firstCard.insertAdjacentElement("afterend", card);
    } else {
      main.appendChild(card);
    }
  }

  const _r = render;
  render = function () {
    _r();
    addChecklist();
  };

  if (typeof activeStep !== "undefined" && activeStep === "matter") {
    addChecklist();
  }
})();
