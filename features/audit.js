(function () {
  "use strict";

  if (window.__auditTrailInitialized) return;
  window.__auditTrailInitialized = true;

  window.AUDIT = Array.isArray(window.AUDIT) ? window.AUDIT : [];

  function getFilesList() {
    try {
      if (typeof files !== "undefined" && Array.isArray(files)) return files;
    } catch (_) {}
    return Array.isArray(window.files) ? window.files : [];
  }

  function getFileById(fileId) {
    const list = getFilesList();
    for (let i = 0; i < list.length; i++) {
      if (list[i] && list[i].id === fileId) return list[i];
    }
    return null;
  }

  function safeEsc(s) {
    if (typeof esc === "function") return esc(s);
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDisplayTime(iso) {
    try {
      const d = new Date(iso);
      if (isNaN(d.getTime())) return iso;
      return d.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
      });
    } catch (_) {
      return iso;
    }
  }

  let isDrawerOpen = false;
  let pillBtn = null;
  let backdropEl = null;
  let drawerEl = null;
  let listEl = null;
  let countEl = null;

  function updateAuditUI() {
    const n = window.AUDIT.length;
    if (pillBtn) {
      pillBtn.textContent = "Audit trail (" + n + ")";
    }
    if (countEl) {
      countEl.textContent = String(n);
    }
    if (isDrawerOpen && listEl) {
      renderAuditList();
    }
  }

  function recordAudit(action, fileName, detail) {
    const entry = {
      time: new Date().toISOString(),
      action: String(action || ""),
      file: String(fileName || ""),
      detail: String(detail || "")
    };
    window.AUDIT.push(entry);
    updateAuditUI();
    return entry;
  }

  function exportAuditJson() {
    const json = JSON.stringify(window.AUDIT, null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "audit.json";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function renderAuditList() {
    if (!listEl) return;
    if (!window.AUDIT.length) {
      listEl.innerHTML =
        '<div class="audit-empty">No actions recorded yet. Confirm files, change matters, inspect sources, or run classification to populate the audit trail.</div>';
      return;
    }

    const newestFirst = window.AUDIT.slice().reverse();
    listEl.innerHTML = newestFirst
      .map(function (entry) {
        return (
          '<div class="audit-entry">' +
            '<div class="audit-entry-top">' +
              '<span class="audit-action-pill">' + safeEsc(entry.action) + "</span>" +
              '<span class="audit-time" title="' + safeEsc(entry.time) + '">' + safeEsc(formatDisplayTime(entry.time)) + "</span>" +
            "</div>" +
            (entry.file ? '<div class="audit-file">' + safeEsc(entry.file) + "</div>" : "") +
            (entry.detail ? '<div class="audit-detail">' + safeEsc(entry.detail) + "</div>" : "") +
          "</div>"
        );
      })
      .join("");
  }

  function openDrawer() {
    isDrawerOpen = true;
    if (backdropEl) backdropEl.classList.add("open");
    if (drawerEl) {
      drawerEl.classList.add("open");
      drawerEl.setAttribute("aria-hidden", "false");
    }
    renderAuditList();
  }

  function closeDrawer() {
    isDrawerOpen = false;
    if (backdropEl) backdropEl.classList.remove("open");
    if (drawerEl) {
      drawerEl.classList.remove("open");
      drawerEl.setAttribute("aria-hidden", "true");
    }
  }

  function injectStyles() {
    if (document.getElementById("audit-trail-styles")) return;
    const style = document.createElement("style");
    style.id = "audit-trail-styles";
    style.textContent = [
      ".audit-pill-btn {",
      "  position: fixed;",
      "  right: 20px;",
      "  bottom: 20px;",
      "  z-index: 9990;",
      "  background: #ffffff;",
      "  color: #111827;",
      "  border: 1px solid #e8eaee;",
      "  border-radius: 999px;",
      "  padding: 9px 16px;",
      "  font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;",
      "  font-size: 13px;",
      "  font-weight: 500;",
      "  cursor: pointer;",
      "  box-shadow: 0 4px 16px rgba(17, 24, 39, 0.10);",
      "  transition: border-color 0.15s, box-shadow 0.15s, transform 0.15s;",
      "}",
      ".audit-pill-btn:hover {",
      "  border-color: #aab0bb;",
      "  box-shadow: 0 6px 20px rgba(17, 24, 39, 0.14);",
      "  transform: translateY(-1px);",
      "}",
      ".audit-backdrop {",
      "  position: fixed;",
      "  inset: 0;",
      "  z-index: 9995;",
      "  background: rgba(17, 24, 39, 0.18);",
      "  opacity: 0;",
      "  pointer-events: none;",
      "  transition: opacity 0.18s ease;",
      "}",
      ".audit-backdrop.open {",
      "  opacity: 1;",
      "  pointer-events: auto;",
      "}",
      ".audit-drawer {",
      "  position: fixed;",
      "  top: 0;",
      "  right: 0;",
      "  bottom: 0;",
      "  width: min(420px, 100vw);",
      "  z-index: 9999;",
      "  background: #ffffff;",
      "  color: #111827;",
      "  border-left: 1px solid #e8eaee;",
      "  box-shadow: -8px 0 30px rgba(17, 24, 39, 0.10);",
      "  display: flex;",
      "  flex-direction: column;",
      "  transform: translateX(100%);",
      "  transition: transform 0.2s ease;",
      "  font-family: -apple-system, BlinkMacSystemFont, 'Inter', 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;",
      "}",
      ".audit-drawer.open {",
      "  transform: translateX(0);",
      "}",
      ".audit-drawer-head {",
      "  padding: 16px 18px;",
      "  border-bottom: 1px solid #e8eaee;",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 10px;",
      "  background: #ffffff;",
      "}",
      ".audit-drawer-title-wrap {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  min-width: 0;",
      "}",
      ".audit-drawer-title {",
      "  margin: 0;",
      "  font-family: 'EB Garamond', Garamond, 'Iowan Old Style', Georgia, serif;",
      "  font-size: 22px;",
      "  font-weight: 500;",
      "  color: #111827;",
      "  letter-spacing: -0.01em;",
      "}",
      ".audit-count-badge {",
      "  font-size: 11px;",
      "  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;",
      "  padding: 2px 8px;",
      "  border-radius: 999px;",
      "  border: 1px solid #e8eaee;",
      "  background: #f6f7f9;",
      "  color: #4b5563;",
      "}",
      ".audit-drawer-actions {",
      "  display: flex;",
      "  align-items: center;",
      "  gap: 8px;",
      "  flex-shrink: 0;",
      "}",
      ".audit-btn {",
      "  border-radius: 999px;",
      "  padding: 6px 13px;",
      "  font-size: 12.5px;",
      "  font-weight: 500;",
      "  cursor: pointer;",
      "  border: 1px solid #e8eaee;",
      "  background: #ffffff;",
      "  color: #111827;",
      "  white-space: nowrap;",
      "  transition: background 0.12s, border-color 0.12s;",
      "}",
      ".audit-btn:hover {",
      "  background: #f6f7f9;",
      "  border-color: #d6d9e0;",
      "}",
      ".audit-btn-primary {",
      "  background: #161b29;",
      "  color: #ffffff;",
      "  border-color: #161b29;",
      "  font-weight: 600;",
      "}",
      ".audit-btn-primary:hover {",
      "  background: #232a3e;",
      "  border-color: #232a3e;",
      "}",
      ".audit-drawer-body {",
      "  flex: 1;",
      "  min-height: 0;",
      "  overflow-y: auto;",
      "  padding: 14px 18px 24px;",
      "  background: #f9fafb;",
      "}",
      ".audit-empty {",
      "  background: #ffffff;",
      "  border: 1px dashed #e8eaee;",
      "  border-radius: 14px;",
      "  padding: 24px 18px;",
      "  text-align: center;",
      "  color: #8a909c;",
      "  font-size: 13px;",
      "  line-height: 1.5;",
      "}",
      ".audit-entry {",
      "  background: #ffffff;",
      "  border: 1px solid #e8eaee;",
      "  border-radius: 12px;",
      "  padding: 12px 14px;",
      "  margin-bottom: 10px;",
      "}",
      ".audit-entry-top {",
      "  display: flex;",
      "  align-items: center;",
      "  justify-content: space-between;",
      "  gap: 8px;",
      "  margin-bottom: 6px;",
      "}",
      ".audit-action-pill {",
      "  display: inline-flex;",
      "  align-items: center;",
      "  padding: 2px 9px;",
      "  border-radius: 999px;",
      "  border: 1px solid #e8eaee;",
      "  background: #f6f7f9;",
      "  color: #161b29;",
      "  font-size: 11.5px;",
      "  font-weight: 600;",
      "}",
      ".audit-time {",
      "  font-size: 11px;",
      "  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;",
      "  color: #8a909c;",
      "  white-space: nowrap;",
      "}",
      ".audit-file {",
      "  font-size: 13px;",
      "  font-weight: 600;",
      "  color: #111827;",
      "  word-break: break-word;",
      "  margin-bottom: 3px;",
      "}",
      ".audit-detail {",
      "  font-size: 12.5px;",
      "  color: #4b5563;",
      "  word-break: break-word;",
      "  line-height: 1.45;",
      "}"
    ].join("\n");
    document.head.appendChild(style);
  }

  function mountUI() {
    if (document.getElementById("auditTrailPillBtn")) return;
    injectStyles();

    pillBtn = document.createElement("button");
    pillBtn.id = "auditTrailPillBtn";
    pillBtn.type = "button";
    pillBtn.className = "audit-pill-btn";
    pillBtn.textContent = "Audit trail (" + window.AUDIT.length + ")";
    pillBtn.addEventListener("click", function () {
      if (isDrawerOpen) closeDrawer();
      else openDrawer();
    });

    backdropEl = document.createElement("div");
    backdropEl.id = "auditTrailBackdrop";
    backdropEl.className = "audit-backdrop";
    backdropEl.addEventListener("click", closeDrawer);

    drawerEl = document.createElement("aside");
    drawerEl.id = "auditTrailDrawer";
    drawerEl.className = "audit-drawer";
    drawerEl.setAttribute("aria-label", "Audit trail");
    drawerEl.setAttribute("aria-hidden", "true");

    drawerEl.innerHTML =
      '<div class="audit-drawer-head">' +
        '<div class="audit-drawer-title-wrap">' +
          '<h2 class="audit-drawer-title">Audit trail</h2>' +
          '<span class="audit-count-badge" id="auditTrailCount">' + window.AUDIT.length + "</span>" +
        "</div>" +
        '<div class="audit-drawer-actions">' +
          '<button type="button" class="audit-btn audit-btn-primary" id="auditExportBtn">Export JSON</button>' +
          '<button type="button" class="audit-btn" id="auditCloseBtn" aria-label="Close audit trail">Close</button>' +
        "</div>" +
      "</div>" +
      '<div class="audit-drawer-body" id="auditTrailList"></div>';

    document.body.appendChild(pillBtn);
    document.body.appendChild(backdropEl);
    document.body.appendChild(drawerEl);

    listEl = document.getElementById("auditTrailList");
    countEl = document.getElementById("auditTrailCount");

    const exportBtn = document.getElementById("auditExportBtn");
    const closeBtn = document.getElementById("auditCloseBtn");
    if (exportBtn) exportBtn.addEventListener("click", exportAuditJson);
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && isDrawerOpen) closeDrawer();
    });

    updateAuditUI();
  }

  function wrapGlobals() {
    if (typeof window.toggleConfirmFile === "function") {
      const origToggleConfirmFile = window.toggleConfirmFile;
      window.toggleConfirmFile = function (fileId) {
        const f = getFileById(fileId);
        const fileName = f ? f.name : String(fileId || "");
        const nextConfirmed = f ? !f.confirmed : true;
        recordAudit(
          nextConfirmed ? "Confirm file" : "Unconfirm file",
          fileName,
          nextConfirmed ? "Marked file as confirmed" : "Marked file as unconfirmed"
        );
        return origToggleConfirmFile.apply(this, arguments);
      };
    }

    if (typeof window.changeFileMatter === "function") {
      const origChangeFileMatter = window.changeFileMatter;
      window.changeFileMatter = function (fileId, newMatter) {
        const f = getFileById(fileId);
        const fileName = f ? f.name : String(fileId || "");
        const prevMatter = f
          ? (typeof getEffectiveMatter === "function"
              ? getEffectiveMatter(f)
              : (f.matterOverride || "Unclassified"))
          : "";
        const targetLabel = newMatter === "__NEW__" ? "New matter" : String(newMatter || "");
        const entry = recordAudit(
          "Change matter",
          fileName,
          prevMatter ? (prevMatter + " -> " + targetLabel) : ("Assigned to " + targetLabel)
        );
        const result = origChangeFileMatter.apply(this, arguments);
        if (newMatter === "__NEW__" && f) {
          if (f.matterOverride && f.matterOverride !== prevMatter) {
            entry.detail = prevMatter
              ? (prevMatter + " -> " + f.matterOverride)
              : ("Assigned to " + f.matterOverride);
          } else {
            entry.detail = "Cancelled new matter prompt";
          }
          updateAuditUI();
        }
        return result;
      };
    }

    if (typeof window.openSourceItem === "function") {
      const origOpenSourceItem = window.openSourceItem;
      window.openSourceItem = function (fileId, quote, verified, label) {
        const f = getFileById(fileId);
        const fileName = f ? f.name : String(fileId || "");
        const parts = [];
        if (label) parts.push(String(label));
        if (quote) {
          const cleanQuote = String(quote).replace(/\s+/g, " ").trim();
          const snippet = cleanQuote.length > 90 ? cleanQuote.slice(0, 87) + "..." : cleanQuote;
          parts.push((verified === false ? "[unverified] " : "[verified] ") + '"' + snippet + '"');
        }
        recordAudit(
          "Inspect source",
          fileName,
          parts.length ? parts.join(" — ") : "Opened source document"
        );
        return origOpenSourceItem.apply(this, arguments);
      };
    }

    if (typeof window.runPipelineFromClassify === "function") {
      const origRunPipelineFromClassify = window.runPipelineFromClassify;
      window.runPipelineFromClassify = function () {
        const list = getFilesList();
        const count = list.length;
        recordAudit(
          "Run AI pipeline",
          count ? (count + " file" + (count === 1 ? "" : "s")) : "Workspace",
          count
            ? ("Started classification pipeline on " + count + " file" + (count === 1 ? "" : "s"))
            : "Triggered classification pipeline with no files"
        );
        return origRunPipelineFromClassify.apply(this, arguments);
      };
    }
  }

  wrapGlobals();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountUI);
  } else {
    mountUI();
  }
})();
