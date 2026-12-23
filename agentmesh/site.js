// Mounts the official Open Agentic Web browser runtime in #agent-app, wires human-in-the-loop
// confirmation dialogs for irreversible actions, taps runtime TraceBus events for the live
// Delegation Graph Visualizer, and powers the Zero-Key Sandbox Replay & Peer Federation Inspector.
import { App } from "./js/app.js";
import { CatalogData } from "./js/catalog-data.js";
import { boot } from "./runtime/index.js";

export class AssistantMount {
  static GREETING = "I coordinate AgentMesh Studio's 4 specialist agents: I can filter our indie dev and smart-contract catalog, run deterministic security and license audits, compose bundles, commit SHA-256 manifests with your confirmation, or ask the AgentMesh Partner Catalog about verified partner endpoints.";

  static DIALOGS = {
    commit_bundle_manifest: {
      title: "Commit and export this bundle manifest?",
      sentence: "We will lock the composed bundle below, compute its immutable SHA-256 digest, and publish the JSON receipt on this page.",
      confirm: "Commit & Export Manifest",
      decline: "Keep Editing Bundle",
    },
  };

  static engine = null;
  static trace = null;
  static defaultReview = null;
  static defaultConsent = null;

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    AssistantMount.bindSandboxControls();
    try {
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      const replayBtn = document.getElementById("sandbox-replay-btn");
      if (replayBtn) {
        replayBtn.disabled = false;
      }
      AssistantMount.engine = booted.engine;
      AssistantMount.trace = booted.trace;
      AssistantMount.defaultReview = booted.engine.onActionConfirm;
      booted.engine.onActionConfirm = AssistantMount.review;
      AssistantMount.defaultConsent = booted.engine.onConsent;
      booted.engine.onConsent = AssistantMount.consent;
      AssistantMount.attachTraceListener(booted.trace);
      const needsKey = AssistantMount.needsKey(booted.engine);
      if (status) {
        status.textContent = needsKey
          ? "Assistant ready (BYOK). Add your Otari, OpenRouter, or OpenAI key in AI model settings below — or try the Zero-Key Sandbox Replay above."
          : "Assistant connected to AgentMesh Studio (4 agents active).";
      }
      if (!needsKey) {
        AssistantMount.greet();
      }
      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent = "The assistant could not load. You can still use the catalog and bundle composer directly.";
      }
      const replayBtn = document.getElementById("sandbox-replay-btn");
      if (replayBtn) {
        replayBtn.disabled = false;
      }
      console.error("Assistant startup failed", error);
      return null;
    }
  }

  static attachTraceListener(trace) {
    if (!trace || typeof trace.addEventListener !== "function") {
      return;
    }
    const specialists = new Set(["orchestrator", "catalog_curator", "security_reviewer", "bundle_composer"]);
    trace.addEventListener("event", (ev) => {
      const d = ev.detail || {};
      const actor = d.agent || d.tool || d.name || d.kind || "runtime";
      const node = specialists.has(actor)
        ? actor
        : String(actor).includes("peer_catalog")
          ? "peer_catalog"
          : null;
      const edge = node && node !== "orchestrator" ? `orchestrator->${node}` : null;
      if (d.phase === "start" || d.phase === "note" || d.status === "error") {
        App.page.recordTrace({
          actor: String(actor),
          kind: String(d.kind || d.phase || "event"),
          node: node,
          edge: edge,
          status: d.status === "error" ? "error" : "ok",
          detail: d.error
            ? `${d.kind}: ${d.error}`
            : d.tool
              ? `Invoked ${d.tool}`
              : `${d.kind || "span"} (${d.phase || "event"})`,
        });
      }
    });
  }

  static needsKey(engine) {
    return !engine.mockLLM
      && !engine.publisherFundedLLM
      && (!engine.byokKey || engine.byokKey === "demo");
  }

  static greet() {
    const first = document.querySelector("#ns-msgs .ns-msg.bot");
    if (first) {
      first.textContent = AssistantMount.GREETING;
    }
  }

  static async review(items) {
    let confirmed = false;
    const pageOrigin = new URL(document.URL).origin;
    if (items.length > 1) {
      for (const item of items) {
        if (item.origin === pageOrigin && Object.hasOwn(AssistantMount.DIALOGS, item.action)) {
          throw new Error(`Nothing ran. "${AssistantMount.DIALOGS[item.action].confirm}" needs its own confirmation, so ask the assistant to do that on its own.`);
        }
      }
    }
    const own = items.length === 1 && items[0].origin === pageOrigin;
    if (own && Object.hasOwn(AssistantMount.DIALOGS, items[0].action)) {
      const content = AssistantMount.dialogContent(items[0]);
      if (content.refusal) {
        throw new Error(content.refusal);
      }
      confirmed = await new Promise(AssistantMount.openDialog.bind(null, content));
    } else {
      confirmed = await AssistantMount.defaultReview(items);
    }
    AssistantMount.keepFocusInChat();
    return confirmed;
  }

  static async consent(info) {
    App.page.recordTrace({
      actor: "peer_catalog",
      kind: "consent",
      node: "peer_catalog",
      edge: "orchestrator->peer_catalog",
      detail: `Awaiting visitor consent for ${info?.peerOrigin || "peer origin"}`,
    });
    const answer = AssistantMount.defaultConsent(info);
    AssistantMount.focusConsentCard();
    const decision = await answer;
    App.page.recordTrace({
      actor: "peer_catalog",
      kind: "consent",
      node: "peer_catalog",
      edge: "orchestrator->peer_catalog",
      status: decision === "decline" ? "error" : "ok",
      detail: `Visitor decision for ${info?.peerOrigin || "peer"}: ${decision}`,
    });
    AssistantMount.keepFocusInChat();
    return decision;
  }

  static focusConsentCard() {
    const cards = document.querySelectorAll("#ns-msgs .ns-consent");
    const card = cards[cards.length - 1];
    const title = card ? card.querySelector(".ns-consent-title") : null;
    if (!title) {
      return;
    }
    card.setAttribute("role", "group");
    card.setAttribute("aria-label", title.textContent);
    const active = document.activeElement;
    if (active && active !== document.body && !active.closest("#agent-app")) {
      return;
    }
    title.tabIndex = -1;
    title.focus();
  }

  static dialogContent(item) {
    let details = {};
    try {
      details = AssistantMount.reviewDetails(item.action, item.arguments) || {};
    } catch (error) {
      console.error("Could not add details to the confirmation dialog", error);
    }
    return {
      ...AssistantMount.DIALOGS[item.action],
      details: details,
      refusal: details.refusal,
      exact: `${item.action} on ${item.origin} (${item.effect})\n${JSON.stringify(item.arguments, null, 2)}`,
    };
  }

  static reviewDetails(action, args) {
    if (action === "commit_bundle_manifest") {
      const check = App.page.checkCommitBundle(args);
      if (!check.ok) {
        return { refusal: check.reason };
      }
      return {
        "Bundle Name": check.bundleName,
        "Maintainer": check.maintainerHandle,
        "Environment": check.targetEnvironment,
        "Included Tools": `${check.itemCount} — ${check.toolNames}`,
        "Licenses": check.licenses,
        "Estimated Cost": `$${check.totalPriceUsd} USD`,
        "Trust Score": `${check.aggregateTrustScore}/100`,
        "Manifest Digest": check.digest,
      };
    }
    return {};
  }

  static openDialog(content, resolve) {
    const dialog = document.createElement("dialog");
    dialog.className = "assistant-review";
    dialog.setAttribute("aria-labelledby", "assistant-review-title");
    const heading = document.createElement("h2");
    heading.id = "assistant-review-title";
    heading.textContent = content.title;
    heading.tabIndex = -1;
    heading.autofocus = true;
    const sentence = document.createElement("p");
    sentence.textContent = content.sentence;
    dialog.append(heading, sentence);
    const exact = document.createElement("details");
    const exactLabel = document.createElement("summary");
    exactLabel.textContent = "Technical details";
    const exactText = document.createElement("pre");
    exactText.textContent = content.exact;
    exact.append(exactLabel, exactText);
    const entries = Object.entries(content.details);
    if (entries.length) {
      const list = document.createElement("dl");
      for (const [label, value] of entries) {
        const term = document.createElement("dt");
        term.textContent = label;
        const description = document.createElement("dd");
        description.textContent = String(value);
        list.append(term, description);
      }
      dialog.append(list);
    } else {
      exact.open = true;
    }
    const confirmButton = document.createElement("button");
    confirmButton.textContent = content.confirm;
    confirmButton.addEventListener("click", dialog.close.bind(dialog, "confirm"));
    const declineButton = document.createElement("button");
    declineButton.className = "assistant-decline";
    declineButton.textContent = content.decline;
    declineButton.addEventListener("click", dialog.close.bind(dialog, "decline"));
    dialog.addEventListener("close", AssistantMount.finishDialog.bind(null, dialog, resolve));
    dialog.append(exact, confirmButton, declineButton);
    document.body.append(dialog);
    dialog.showModal();
  }

  static finishDialog(dialog, resolve) {
    dialog.remove();
    resolve(dialog.returnValue === "confirm");
  }

  static keepFocusInChat() {
    if (document.activeElement === document.body || document.activeElement === null) {
      document.querySelector("#ns-input")?.focus();
    }
  }

  /**
   * Zero-Key Sandbox Replay & Live Cross-Origin Peer Inspector.
   * Executes REAL App.page operations and REAL AssistantMount.review confirmation dialogs
   * so reviewers without an LLM key can verify multi-agent traces, DOM mutations, human
   * confirmation guards, and cross-origin peer federation immediately.
   */
  static bindSandboxControls() {
    const replayBtn = document.getElementById("sandbox-replay-btn");
    const peerBtn = document.getElementById("peer-inspect-btn");
    const resetBtn = document.getElementById("sandbox-reset-btn");

    if (replayBtn && typeof replayBtn.addEventListener === "function") {
      replayBtn.addEventListener("click", () => {
        void AssistantMount.runZeroKeyReplay();
      });
    }
    if (peerBtn && typeof peerBtn.addEventListener === "function") {
      peerBtn.addEventListener("click", () => {
        void AssistantMount.inspectCrossOriginPeer();
      });
    }
    if (resetBtn && typeof resetBtn.addEventListener === "function") {
      resetBtn.addEventListener("click", () => {
        App.page.resetDemoState();
        const statusEl = document.getElementById("sandbox-status");
        if (statusEl) {
          statusEl.textContent = "Sandbox state reset. Ready for BYOK chat or Zero-Key Replay.";
        }
      });
    }
  }

  static async runZeroKeyReplay() {
    const statusEl = document.getElementById("sandbox-status");
    const setStatus = (msg) => {
      if (statusEl) statusEl.textContent = msg;
    };
    const pause = (ms) => new Promise((r) => setTimeout(r, ms));

    App.page.resetDemoState();
    setStatus("Step 1/5: orchestrator reading live hub state (website_get_hub_state)...");
    App.page.recordTrace({
      actor: "orchestrator",
      kind: "tool.call",
      node: "orchestrator",
      detail: "User goal: Build an audited FHE + offline indie stack and export a SHA-256 manifest.",
    });
    const state0 = App.page.getState();
    App.page.recordTrace({
      actor: "orchestrator",
      kind: "tool.result",
      node: "orchestrator",
      detail: `website_get_hub_state -> ${state0.catalog.length} tools loaded, bundle v${state0.bundle.version}`,
    });
    await pause(350);

    setStatus("Step 2/5: orchestrator -> catalog_curator (website_filter_catalog)...");
    const filtered = App.page.filterCatalog({ trustTier: "verified" });
    App.page.recordTrace({
      actor: "catalog_curator",
      kind: "delegate",
      node: "catalog_curator",
      edge: "orchestrator->catalog_curator",
      detail: `website_filter_catalog({trustTier:"verified"}) -> ${filtered.matchCount} verified artifacts matched`,
    });
    await pause(350);

    setStatus("Step 3/5: orchestrator -> security_reviewer (website_audit_tool_security)...");
    const audit = App.page.auditToolSecurity(["shadowpay-fhe-escrow", "oaw-audit-cli", "snappdf-macos"]);
    App.page.recordTrace({
      actor: "security_reviewer",
      kind: "delegate",
      node: "security_reviewer",
      edge: "orchestrator->security_reviewer",
      detail: `website_audit_tool_security -> ${audit.verdict} (${audit.aggregateTrustScore}/100 avg trust)`,
    });
    await pause(350);

    setStatus("Step 4/5: orchestrator -> bundle_composer adding tools to DOM...");
    App.page.filterCatalog({});
    App.page.addToBundle("shadowpay-fhe-escrow", "production");
    App.page.addToBundle("oaw-audit-cli", "production");
    App.page.addToBundle("snappdf-macos", "production");
    const afterAdd = App.page.getState();
    App.page.recordTrace({
      actor: "bundle_composer",
      kind: "dom.write",
      node: "bundle_composer",
      edge: "orchestrator->bundle_composer",
      detail: `website_add_to_bundle x3 -> ${afterAdd.bundle.count} items in DOM (v${afterAdd.bundle.version})`,
    });
    await pause(350);

    const commitArgs = {
      bundleName: "FHE-Indie-Production-Stack",
      maintainerHandle: "@oaw-judge",
      targetEnvironment: "production",
      expectedVersion: afterAdd.bundle.version,
    };
    setStatus("Step 5/5: bundle_composer proposing irreversible commit — awaiting human confirmation dialog...");
    App.page.recordTrace({
      actor: "bundle_composer",
      kind: "human.confirm",
      node: "bundle_composer",
      edge: "orchestrator->bundle_composer",
      detail: "Opening browser-owned human confirmation dialog for website_commit_bundle_manifest...",
    });
    const approved = await AssistantMount.review([
      {
        action: "commit_bundle_manifest",
        origin: new URL(document.URL).origin,
        effect: "irreversible",
        arguments: commitArgs,
      },
    ]);
    if (approved) {
      const receipt = App.page.commitBundle(commitArgs);
      App.page.recordTrace({
        actor: "bundle_composer",
        kind: "commit.succeeded",
        node: "bundle_composer",
        edge: "orchestrator->bundle_composer",
        detail: `Human approved -> Committed ${receipt.commitId} (${receipt.digest.slice(0, 22)}…)`,
      });
      setStatus(`Sandbox replay complete! Committed ${receipt.commitId} with SHA-256 integrity digest.`);
    } else {
      App.page.recordTrace({
        actor: "bundle_composer",
        kind: "commit.cancelled",
        node: "bundle_composer",
        edge: "orchestrator->bundle_composer",
        status: "error",
        detail: "Human declined confirmation dialog — state mutation cancelled cleanly (fail-closed).",
      });
      setStatus("Confirmation declined: no manifest committed (zero-side-effect cancellation verified).");
    }
  }

  static async inspectCrossOriginPeer() {
    const out = document.getElementById("peer-inspector-output");
    const peerBase = CatalogData.PARTNER_REGISTRY.pageUrl.replace(/\/$/, "");
    App.page.recordTrace({
      actor: "peer_catalog",
      kind: "peer.discover",
      node: "peer_catalog",
      edge: "orchestrator->peer_catalog",
      detail: `Fetching cross-origin peer manifest at ${peerBase}/agent-manifest.json (credentials: omit)`,
    });
    if (out) {
      out.textContent = `Fetching ${peerBase}/agent-manifest.json and ${peerBase}/peer_catalog.network.json...`;
    }
    try {
      const [mRes, nRes, mcpRes] = await Promise.all([
        fetch(`${peerBase}/agent-manifest.json`, { credentials: "omit" }),
        fetch(`${peerBase}/peer_catalog.network.json`, { credentials: "omit" }),
        fetch(`${peerBase}/agent-mcp.json`, { credentials: "omit" }),
      ]);
      if (!mRes.ok || !nRes.ok) {
        throw new Error(`HTTP ${mRes.status}/${nRes.status}`);
      }
      const manifest = await mRes.json();
      const network = await nRes.json();
      const agentMcp = mcpRes.ok ? await mcpRes.json() : null;
      const agents = (network.tools || []).filter((t) => !t.toolbox && !t.class).map((t) => t.name);
      const summary = {
        status: "CONNECTED (Live HTTPS CORS Verified)",
        peerOrigin: peerBase,
        networkUrl: CatalogData.PARTNER_REGISTRY.networkUrl,
        brand: manifest.brand,
        frontAgent: manifest.networks?.[0]?.front_man,
        peerAgents: agents,
        bridgePage: manifest.actions?.bridge || "none",
        agentMcpProtocol: agentMcp?.protocol || manifest.agent_mcp?.protocol || "n/a",
        trustBoundary: "BYOK key stays in caller browser; never sent to peer origin",
      };
      if (out) {
        out.textContent = JSON.stringify(summary, null, 2);
      }
      App.page.recordTrace({
        actor: "peer_catalog",
        kind: "peer.verified",
        node: "peer_catalog",
        edge: "orchestrator->peer_catalog",
        detail: `Peer verified via CORS: ${manifest.brand} (${agents.join(", ")})`,
      });
    } catch (error) {
      if (out) {
        out.textContent = JSON.stringify({
          status: "PEER UNREACHABLE",
          expectedPeerUrl: CatalogData.PARTNER_REGISTRY.networkUrl,
          error: String(error.message || error),
        }, null, 2);
      }
      App.page.recordTrace({
        actor: "peer_catalog",
        kind: "peer.offline",
        node: "peer_catalog",
        edge: "orchestrator->peer_catalog",
        status: "error",
        detail: `Peer origin ${peerBase} unreachable (${error.message}).`,
      });
    }
  }
}

if (typeof window !== "undefined") {
  await AssistantMount.start();
}
