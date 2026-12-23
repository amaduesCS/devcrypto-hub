// Boots the official Open Agentic Web browser runtime on the federated Partner Catalog site.
import { boot } from "./runtime/index.js";

export class PeerAssistantMount {
  static GREETING = "Welcome to the AgentMesh Partner Catalog. I can list our verified MCP endpoints, CC0 indie audio stems, and OAW conformance test corpora, and verify licenses and trust scores.";

  static async start() {
    const status = document.querySelector("#assistant-status");
    const siteBase = new URL("./", import.meta.url).href;
    try {
      const booted = await boot("#agent-app", {
        originUrl: siteBase,
        sandboxWorkerUrl: new URL("runtime/sandbox-worker.js", siteBase).href,
      });
      const needsKey = !booted.engine.mockLLM
        && !booted.engine.publisherFundedLLM
        && (!booted.engine.byokKey || booted.engine.byokKey === "demo");
      if (status) {
        status.textContent = needsKey
          ? "Partner assistant ready (BYOK). Add an API key below, or call this peer from AgentMesh Studio."
          : "Partner assistant connected (2 agents active).";
      }
      if (!needsKey) {
        const first = document.querySelector("#ns-msgs .ns-msg.bot");
        if (first) first.textContent = PeerAssistantMount.GREETING;
      }
      return booted.engine;
    } catch (error) {
      if (status) {
        status.textContent = "Partner assistant could not load. Public partner packs remain visible above.";
      }
      console.error("Partner assistant startup failed", error);
      return null;
    }
  }
}

if (typeof window !== "undefined") {
  await PeerAssistantMount.start();
}
