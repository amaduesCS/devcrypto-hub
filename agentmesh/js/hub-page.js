// Stateful controller and DOM renderer for AgentMesh Studio.
// Both the manual UI controls and site-actions.js call the exact same methods on HubPage.

import { CatalogData } from "./catalog-data.js";

export class HubPage {
  constructor() {
    this.bundle = [];
    this.version = 0;
    this.commitSeq = 0;
    this.latestCommit = null;
    this.activeFilter = {
      category: "",
      trustTier: "",
      offlineOnly: false,
    };
    this.lastAudit = null;
    this.traceEntries = [];
    this.activeNodes = new Set(["orchestrator"]);
    this.activeEdges = new Set();
    this.peerSnapshot = null;
  }

  catalogIds() {
    return CatalogData.catalogIds();
  }

  /**
   * Initialize the DOM bindings and perform the initial render.
   */
  mount() {
    this.bindManualEvents();
    this.renderAll();
  }

  /**
   * Read-only snapshot of the hub catalog, active bundle, version, security summary,
   * latest committed manifest, and partner registry metadata.
   */
  getState() {
    const partnerLink = this.readPartnerLink();
    const totalUsd = this.bundle.reduce((sum, item) => sum + item.priceUsd, 0);
    const avgTrust = this.bundle.length
      ? Math.round(this.bundle.reduce((sum, item) => sum + item.trustScore, 0) / this.bundle.length)
      : null;
    return {
      hub: {
        name: "AgentMesh Studio",
        profile: "Open Agentic Web MVP Profile 0.3",
        currency: "USD",
        cannotDo: [
          "charge credit cards or process live billing",
          "deploy smart contracts to mainnet with user private keys",
          "sign macOS notarization certificates",
          "modify third-party peer catalogs",
        ],
        partnerRegistry: {
          ...CatalogData.PARTNER_REGISTRY,
          pageUrl: partnerLink || CatalogData.PARTNER_REGISTRY.pageUrl,
        },
      },
      catalog: CatalogData.TOOLS.map((tool) => ({
        id: tool.id,
        name: tool.name,
        category: tool.category,
        version: tool.version,
        trustTier: tool.trustTier,
        trustScore: tool.trustScore,
        priceUsd: tool.priceUsd,
        pricingModel: tool.pricingModel,
        license: tool.license,
        offlineCapable: tool.offlineCapable,
        corsReady: tool.corsReady,
        runtimeTarget: tool.runtimeTarget,
        summary: tool.summary,
      })),
      bundle: {
        version: this.version,
        count: this.bundle.length,
        totalPriceUsd: totalUsd,
        averageTrustScore: avgTrust,
        items: this.bundle.map((entry) => ({
          id: entry.id,
          name: entry.name,
          category: entry.category,
          profile: entry.profile,
          version: entry.version,
          license: entry.license,
          priceUsd: entry.priceUsd,
          trustScore: entry.trustScore,
        })),
      },
      latestCommit: this.latestCommit ? { ...this.latestCommit } : null,
    };
  }

  readPartnerLink() {
    const link = document.getElementById("partner-registry-link");
    if (!link) {
      return CatalogData.PARTNER_REGISTRY.pageUrl;
    }
    return link.getAttribute("href") || link.href || CatalogData.PARTNER_REGISTRY.pageUrl;
  }

  /**
   * Filter the catalog by category, trust tier, price ceiling, or offline capability.
   * Updates visible filter UI state without stealing focus.
   */
  filterCatalog(criteria = {}) {
    if (criteria.category && !CatalogData.CATEGORIES.includes(criteria.category)) {
      return {
        ok: false,
        field: "category",
        reason: `Unknown category "${criteria.category}". Valid categories: ${CatalogData.CATEGORIES.join(", ")}.`,
      };
    }
    if (criteria.trustTier && !CatalogData.TRUST_TIERS.includes(criteria.trustTier)) {
      return {
        ok: false,
        field: "trustTier",
        reason: `Unknown trustTier "${criteria.trustTier}". Valid tiers: ${CatalogData.TRUST_TIERS.join(", ")}.`,
      };
    }
    const matches = CatalogData.filterTools(criteria);
    this.activeFilter = {
      category: criteria.category || "",
      trustTier: criteria.trustTier || "",
      offlineOnly: criteria.offlineCapable === true,
    };
    this.renderCatalog();
    return {
      ok: true,
      criteria: {
        category: criteria.category || null,
        trustTier: criteria.trustTier || null,
        maxPriceUsd: typeof criteria.maxPriceUsd === "number" ? criteria.maxPriceUsd : null,
        offlineCapable: typeof criteria.offlineCapable === "boolean" ? criteria.offlineCapable : null,
      },
      matchCount: matches.length,
      matches: matches.map((tool) => ({
        id: tool.id,
        name: tool.name,
        category: tool.category,
        trustTier: tool.trustTier,
        trustScore: tool.trustScore,
        priceUsd: tool.priceUsd,
        license: tool.license,
        offlineCapable: tool.offlineCapable,
        summary: tool.summary,
      })),
    };
  }

  /**
   * Run deterministic security & license compatibility audit on one or more tool IDs.
   */
  auditToolSecurity(ids) {
    const result = CatalogData.auditTools(ids);
    if (result.ok) {
      this.lastAudit = result;
      this.renderSecurityInspector();
    }
    return result;
  }

  /**
   * Reversible write: add a catalog tool to the visible Bundle Composer.
   */
  addToBundle(id, profile = "production") {
    const tool = CatalogData.findTool(id);
    if (!tool) {
      return {
        ok: false,
        field: "id",
        reason: `Tool "${id}" does not exist in the AgentMesh catalog.`,
      };
    }
    const normalizedProfile = CatalogData.PROFILES.includes(profile) ? profile : null;
    if (!normalizedProfile) {
      return {
        ok: false,
        field: "profile",
        reason: `Profile "${profile}" is not valid. Choose dev, staging, or production.`,
      };
    }
    const existing = this.bundle.find((entry) => entry.id === tool.id);
    if (existing) {
      if (existing.profile === normalizedProfile) {
        return {
          ok: false,
          field: "id",
          reason: `${tool.name} is already in your bundle under the "${normalizedProfile}" profile.`,
        };
      }
      existing.profile = normalizedProfile;
      this.version += 1;
      this.renderBundle();
      this.renderCatalog();
      return {
        ok: true,
        action: "updated_profile",
        item: { id: tool.id, name: tool.name, profile: normalizedProfile },
        bundle: this.getState().bundle,
      };
    }
    this.bundle.push({
      id: tool.id,
      name: tool.name,
      category: tool.category,
      version: tool.version,
      license: tool.license,
      priceUsd: tool.priceUsd,
      trustScore: tool.trustScore,
      profile: normalizedProfile,
    });
    this.version += 1;
    this.renderBundle();
    this.renderCatalog();
    return {
      ok: true,
      action: "added",
      item: { id: tool.id, name: tool.name, profile: normalizedProfile },
      bundle: this.getState().bundle,
    };
  }

  /**
   * Reversible write: remove a tool from the Bundle Composer.
   */
  removeFromBundle(id) {
    const index = this.bundle.findIndex((entry) => entry.id === id);
    if (index === -1) {
      return {
        ok: false,
        field: "id",
        reason: `Tool "${id}" is not currently in the bundle.`,
      };
    }
    const [removed] = this.bundle.splice(index, 1);
    this.version += 1;
    this.renderBundle();
    this.renderCatalog();
    return {
      ok: true,
      removed: { id: removed.id, name: removed.name },
      bundle: this.getState().bundle,
    };
  }

  /**
   * Read-only preflight check for committing & exporting a bundle manifest.
   * Called BOTH by site.js reviewDetails() before opening the confirmation dialog
   * and by commitBundle() before mutating state.
   */
  checkCommitBundle(args = {}) {
    if (!this.bundle.length) {
      return {
        ok: false,
        field: "bundle",
        reason: "Your bundle is empty. Add at least one tool before committing a manifest.",
      };
    }
    const bundleName = typeof args.bundleName === "string" ? args.bundleName.trim() : "";
    if (bundleName.length < 3 || bundleName.length > 64) {
      return {
        ok: false,
        field: "bundleName",
        reason: "Bundle name must be between 3 and 64 characters.",
      };
    }
    const maintainer = typeof args.maintainerHandle === "string" ? args.maintainerHandle.trim() : "";
    if (maintainer.length < 2 || maintainer.length > 64) {
      return {
        ok: false,
        field: "maintainerHandle",
        reason: "Maintainer handle or name must be between 2 and 64 characters.",
      };
    }
    const env = typeof args.targetEnvironment === "string" ? args.targetEnvironment.trim() : "";
    if (!CatalogData.ENVIRONMENTS.includes(env)) {
      return {
        ok: false,
        field: "targetEnvironment",
        reason: `Target environment must be one of: ${CatalogData.ENVIRONMENTS.join(", ")}.`,
      };
    }
    if (typeof args.expectedVersion !== "number" || !Number.isInteger(args.expectedVersion)) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: "expectedVersion must be the current integer bundle version from website_get_hub_state.",
      };
    }
    if (args.expectedVersion !== this.version) {
      return {
        ok: false,
        field: "expectedVersion",
        reason: `Bundle changed since you last read it (expected version ${args.expectedVersion}, current version is ${this.version}). Read website_get_hub_state again and confirm with the updated bundle.`,
      };
    }
    const ids = this.bundle.map((entry) => entry.id);
    const audit = CatalogData.auditTools(ids);
    const totalPriceUsd = this.bundle.reduce((sum, entry) => sum + entry.priceUsd, 0);
    const manifestPayload = {
      schema: "agentmesh-bundle/v1",
      bundleName: bundleName,
      maintainerHandle: maintainer,
      targetEnvironment: env,
      bundleVersion: this.version,
      aggregateTrustScore: audit.aggregateTrustScore,
      totalPriceUsd: totalPriceUsd,
      licenses: audit.licenses,
      tools: this.bundle.map((entry) => ({
        id: entry.id,
        name: entry.name,
        version: entry.version,
        profile: entry.profile,
        license: entry.license,
      })),
    };
    const digest = `sha256:${CatalogData.sha256Hex(JSON.stringify(manifestPayload))}`;
    return {
      ok: true,
      bundleName: bundleName,
      maintainerHandle: maintainer,
      targetEnvironment: env,
      itemCount: this.bundle.length,
      toolNames: this.bundle.map((entry) => `${entry.name} (${entry.profile})`).join(", "),
      licenses: audit.licenses.join(", "),
      totalPriceUsd: totalPriceUsd,
      aggregateTrustScore: audit.aggregateTrustScore,
      digest: digest,
      manifestPayload: manifestPayload,
    };
  }

  /**
   * Irreversible operation: lock and commit the current bundle manifest with its SHA-256 digest.
   */
  commitBundle(args = {}) {
    const check = this.checkCommitBundle(args);
    if (!check.ok) {
      return check;
    }
    this.commitSeq += 1;
    const commitId = `AM-${String(this.commitSeq).padStart(4, "0")}-${check.digest.slice(7, 13).toUpperCase()}`;
    const committedAt = new Date().toISOString();
    const receipt = {
      ok: true,
      commitId: commitId,
      committedAt: committedAt,
      bundleName: check.bundleName,
      maintainerHandle: check.maintainerHandle,
      targetEnvironment: check.targetEnvironment,
      itemCount: check.itemCount,
      totalPriceUsd: check.totalPriceUsd,
      aggregateTrustScore: check.aggregateTrustScore,
      licenses: check.licenses,
      digest: check.digest,
      manifest: {
        ...check.manifestPayload,
        commitId: commitId,
        committedAt: committedAt,
        integrity: check.digest,
      },
    };
    this.latestCommit = receipt;
    this.version += 1;
    this.renderCommitReceipt();
    this.renderBundle();
    return receipt;
  }

  /**
   * Record a trace event in the live Delegation Graph & Trace Inspector.
   */
  recordTrace(entry) {
    const stamp = new Date().toLocaleTimeString("en-US", { hour12: false });
    this.traceEntries.unshift({
      time: stamp,
      actor: entry.actor || "runtime",
      kind: entry.kind || "info",
      detail: entry.detail || "",
      status: entry.status || "ok",
    });
    if (this.traceEntries.length > 24) {
      this.traceEntries.length = 24;
    }
    if (entry.node) {
      this.activeNodes.add(entry.node);
    }
    if (entry.edge) {
      this.activeEdges.add(entry.edge);
    }
    this.renderTrace();
  }

  resetTrace() {
    this.traceEntries = [];
    this.activeNodes = new Set(["orchestrator"]);
    this.activeEdges = new Set();
    this.renderTrace();
  }

  resetDemoState() {
    this.bundle = [];
    this.version = 0;
    this.latestCommit = null;
    this.lastAudit = null;
    this.activeFilter = { category: "", trustTier: "", offlineOnly: false };
    this.resetTrace();
    this.renderAll();
  }

  /**
   * Bind manual page controls (catalog buttons, filters, bundle form, replay controls, peer check).
   */
  bindManualEvents() {
    const categoryBar = document.getElementById("category-filters");
    if (categoryBar && typeof categoryBar.addEventListener === "function") {
      categoryBar.addEventListener("click", (event) => {
        const btn = event.target?.closest?.("button[data-category]");
        if (!btn) return;
        this.filterCatalog({
          category: btn.dataset.category || undefined,
          trustTier: this.activeFilter.trustTier || undefined,
          offlineCapable: this.activeFilter.offlineOnly ? true : undefined,
        });
      });
    }

    const tierSelect = document.getElementById("tier-filter");
    if (tierSelect && typeof tierSelect.addEventListener === "function") {
      tierSelect.addEventListener("change", () => {
        this.filterCatalog({
          category: this.activeFilter.category || undefined,
          trustTier: tierSelect.value || undefined,
          offlineCapable: this.activeFilter.offlineOnly ? true : undefined,
        });
      });
    }

    const offlineCheck = document.getElementById("offline-filter");
    if (offlineCheck && typeof offlineCheck.addEventListener === "function") {
      offlineCheck.addEventListener("change", () => {
        this.filterCatalog({
          category: this.activeFilter.category || undefined,
          trustTier: this.activeFilter.trustTier || undefined,
          offlineCapable: offlineCheck.checked ? true : undefined,
        });
      });
    }

    const grid = document.getElementById("catalog-grid");
    if (grid && typeof grid.addEventListener === "function") {
      grid.addEventListener("click", (event) => {
        const addBtn = event.target?.closest?.("button[data-add-id]");
        if (addBtn) {
          const result = this.addToBundle(addBtn.dataset.addId, "production");
          this.setFormNotice(result.ok ? `Added ${result.item.name} to bundle (v${this.version}).` : result.reason, !result.ok);
          return;
        }
        const auditBtn = event.target?.closest?.("button[data-audit-id]");
        if (auditBtn) {
          this.auditToolSecurity([auditBtn.dataset.auditId]);
          this.recordTrace({
            actor: "security_reviewer",
            kind: "audit",
            node: "security_reviewer",
            edge: "orchestrator->security_reviewer",
            detail: `Ran deterministic security audit on ${auditBtn.dataset.auditId}`,
          });
        }
      });
    }

    const bundleList = document.getElementById("bundle-items");
    if (bundleList && typeof bundleList.addEventListener === "function") {
      bundleList.addEventListener("click", (event) => {
        const removeBtn = event.target?.closest?.("button[data-remove-id]");
        if (removeBtn) {
          const result = this.removeFromBundle(removeBtn.dataset.removeId);
          this.setFormNotice(result.ok ? `Removed ${result.removed.name} (v${this.version}).` : result.reason, !result.ok);
        }
      });
    }

    const commitForm = document.getElementById("bundle-commit-form");
    if (commitForm && typeof commitForm.addEventListener === "function") {
      commitForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const nameInput = document.getElementById("bundle-name");
        const handleInput = document.getElementById("maintainer-handle");
        const envSelect = document.getElementById("target-env");
        const result = this.commitBundle({
          bundleName: nameInput?.value || "",
          maintainerHandle: handleInput?.value || "",
          targetEnvironment: envSelect?.value || "production",
          expectedVersion: this.version,
        });
        if (!result.ok) {
          this.setFormNotice(result.reason, true);
        } else {
          this.setFormNotice(`Committed ${result.commitId} (${result.digest.slice(0, 22)}…).`, false);
        }
      });
    }

    const downloadBtn = document.getElementById("download-manifest-btn");
    if (downloadBtn && typeof downloadBtn.addEventListener === "function") {
      downloadBtn.addEventListener("click", () => {
        if (!this.latestCommit) return;
        const json = `${JSON.stringify(this.latestCommit.manifest, null, 2)}\n`;
        if (typeof Blob !== "undefined" && typeof URL !== "undefined" && URL.createObjectURL) {
          const blob = new Blob([json], { type: "application/json" });
          const href = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = href;
          a.download = `${this.latestCommit.commitId.toLowerCase()}.bundle.json`;
          document.body.append(a);
          a.click();
          a.remove();
          URL.revokeObjectURL(href);
        }
      });
    }
  }

  setFormNotice(text, isError) {
    const notice = document.getElementById("bundle-form-notice");
    if (!notice) return;
    notice.textContent = text;
    notice.dataset.state = isError ? "error" : "ok";
  }

  renderAll() {
    this.renderCatalog();
    this.renderSecurityInspector();
    this.renderBundle();
    this.renderCommitReceipt();
    this.renderTrace();
  }

  renderCatalog() {
    const grid = document.getElementById("catalog-grid");
    const countEl = document.getElementById("catalog-count");
    const matches = CatalogData.filterTools({
      category: this.activeFilter.category || undefined,
      trustTier: this.activeFilter.trustTier || undefined,
      offlineCapable: this.activeFilter.offlineOnly ? true : undefined,
    });
    if (countEl) {
      countEl.textContent = `${matches.length} of ${CatalogData.TOOLS.length} tools`;
    }
    const filterButtons = document.querySelectorAll?.("#category-filters button[data-category]") || [];
    for (const btn of filterButtons) {
      btn.setAttribute("aria-pressed", String((btn.dataset?.category || "") === this.activeFilter.category));
    }
    if (!grid) return;
    grid.textContent = "";
    if (!matches.length) {
      const empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No tools match the active filter. Clear filters to view all 6 catalog artifacts.";
      grid.append(empty);
      return;
    }
    const inBundle = new Set(this.bundle.map((entry) => entry.id));
    for (const tool of matches) {
      const card = document.createElement("article");
      card.className = "tool-card";
      card.dataset.toolId = tool.id;

      const top = document.createElement("div");
      top.className = "tool-card-top";
      const catBadge = document.createElement("span");
      catBadge.className = "badge badge-cat";
      catBadge.textContent = tool.category;
      const trustBadge = document.createElement("span");
      trustBadge.className = `badge badge-trust badge-${tool.trustTier}`;
      trustBadge.textContent = `${tool.trustTier} · ${tool.trustScore}/100`;
      top.append(catBadge, trustBadge);

      const title = document.createElement("h3");
      title.textContent = tool.name;
      const ver = document.createElement("span");
      ver.className = "tool-version";
      ver.textContent = `v${tool.version}`;
      title.append(" ", ver);

      const summary = document.createElement("p");
      summary.className = "tool-summary";
      summary.textContent = tool.summary;

      const meta = document.createElement("div");
      meta.className = "tool-meta";
      const priceText = tool.priceUsd === 0 ? "Free / Open Source" : `$${tool.priceUsd} USD`;
      const metaItems = [
        tool.license,
        priceText,
        tool.offlineCapable ? "100% Offline" : "Networked",
      ];
      for (const label of metaItems) {
        const chip = document.createElement("span");
        chip.className = "meta-chip";
        chip.textContent = label;
        meta.append(chip);
      }

      const actions = document.createElement("div");
      actions.className = "tool-actions";
      const addBtn = document.createElement("button");
      addBtn.type = "button";
      addBtn.className = inBundle.has(tool.id) ? "btn btn-subtle" : "btn btn-primary";
      addBtn.dataset.addId = tool.id;
      addBtn.textContent = inBundle.has(tool.id) ? "In Bundle" : "+ Add to Bundle";

      const auditBtn = document.createElement("button");
      auditBtn.type = "button";
      auditBtn.className = "btn btn-ghost";
      auditBtn.dataset.auditId = tool.id;
      auditBtn.textContent = "Inspect Security";

      actions.append(addBtn, auditBtn);
      card.append(top, title, summary, meta, actions);
      grid.append(card);
    }
  }

  renderSecurityInspector() {
    const panel = document.getElementById("security-inspector-body");
    if (!panel) return;
    panel.textContent = "";
    if (!this.lastAudit) {
      const hint = document.createElement("p");
      hint.className = "muted-copy";
      hint.textContent = "Click \"Inspect Security\" on any tool — or ask the assistant's security_reviewer agent — to compute a deterministic trust, sandbox, egress, and license report.";
      panel.append(hint);
      return;
    }
    const header = document.createElement("div");
    header.className = "audit-summary-row";
    const verdict = document.createElement("span");
    verdict.className = "badge badge-trust badge-verified";
    verdict.textContent = this.lastAudit.verdict;
    const score = document.createElement("strong");
    score.textContent = `Aggregate Trust Score: ${this.lastAudit.aggregateTrustScore}/100`;
    header.append(verdict, score);

    const lic = document.createElement("p");
    lic.className = "audit-license";
    lic.textContent = `Licenses (${this.lastAudit.licenses.join(", ")}): ${this.lastAudit.licenseVerdict}`;

    const list = document.createElement("ul");
    list.className = "audit-detail-list";
    for (const r of this.lastAudit.reports) {
      const li = document.createElement("li");
      li.textContent = `${r.name} — Score ${r.trustScore}/100 | Egress: ${r.networkEgress} | ${r.auditNotes}`;
      list.append(li);
    }
    panel.append(header, lic, list);
  }

  renderBundle() {
    const list = document.getElementById("bundle-items");
    const countBadge = document.getElementById("bundle-count-badge");
    const verBadge = document.getElementById("bundle-version-badge");
    const statsEl = document.getElementById("bundle-stats");
    if (countBadge) {
      countBadge.textContent = `${this.bundle.length} item${this.bundle.length === 1 ? "" : "s"}`;
    }
    if (verBadge) {
      verBadge.textContent = `v${this.version}`;
    }
    if (statsEl) {
      const total = this.bundle.reduce((sum, item) => sum + item.priceUsd, 0);
      const avg = this.bundle.length
        ? Math.round(this.bundle.reduce((sum, item) => sum + item.trustScore, 0) / this.bundle.length)
        : 0;
      statsEl.textContent = this.bundle.length
        ? `Total: $${total} USD · Avg Trust: ${avg}/100`
        : "Add tools manually or ask bundle_composer";
    }
    if (!list) return;
    list.textContent = "";
    if (!this.bundle.length) {
      const li = document.createElement("li");
      li.className = "bundle-empty";
      li.textContent = "Bundle is empty. Select tools on the left or run the Zero-Key Sandbox Replay.";
      list.append(li);
      return;
    }
    for (const item of this.bundle) {
      const li = document.createElement("li");
      li.className = "bundle-row";
      const info = document.createElement("div");
      const name = document.createElement("strong");
      name.textContent = item.name;
      const sub = document.createElement("span");
      sub.className = "bundle-sub";
      sub.textContent = `${item.profile} · ${item.license} · $${item.priceUsd}`;
      info.append(name, sub);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "btn-remove";
      removeBtn.dataset.removeId = item.id;
      removeBtn.setAttribute("aria-label", `Remove ${item.name}`);
      removeBtn.textContent = "Remove";
      li.append(info, removeBtn);
      list.append(li);
    }
  }

  renderCommitReceipt() {
    const box = document.getElementById("commit-receipt-box");
    const meta = document.getElementById("commit-receipt-meta");
    const pre = document.getElementById("commit-receipt-json");
    if (!box || !meta || !pre) return;
    if (!this.latestCommit) {
      box.hidden = true;
      return;
    }
    box.hidden = false;
    meta.textContent = `Commit ${this.latestCommit.commitId} · ${this.latestCommit.bundleName} (${this.latestCommit.targetEnvironment}) · ${this.latestCommit.digest.slice(0, 26)}…`;
    pre.textContent = JSON.stringify(this.latestCommit.manifest, null, 2);
  }

  renderTrace() {
    const svgNodes = document.querySelectorAll?.("[data-graph-node]") || [];
    for (const node of svgNodes) {
      const name = node.getAttribute("data-graph-node");
      node.setAttribute("data-active", this.activeNodes.has(name) ? "true" : "false");
    }
    const svgEdges = document.querySelectorAll?.("[data-graph-edge]") || [];
    for (const edge of svgEdges) {
      const name = edge.getAttribute("data-graph-edge");
      edge.setAttribute("data-active", this.activeEdges.has(name) ? "true" : "false");
    }
    const log = document.getElementById("trace-log");
    if (!log) return;
    log.textContent = "";
    if (!this.traceEntries.length) {
      const li = document.createElement("li");
      li.className = "trace-empty";
      li.textContent = "Waiting for agent activity. Connect a BYOK key in the assistant below or launch the Zero-Key Sandbox Replay.";
      log.append(li);
      return;
    }
    for (const item of this.traceEntries) {
      const li = document.createElement("li");
      li.className = `trace-item trace-${item.status}`;
      const time = document.createElement("code");
      time.className = "trace-time";
      time.textContent = item.time;
      const actor = document.createElement("span");
      actor.className = "trace-actor";
      actor.textContent = item.actor;
      const detail = document.createElement("span");
      detail.className = "trace-detail";
      detail.textContent = item.detail;
      li.append(time, actor, detail);
      log.append(li);
    }
  }
}
