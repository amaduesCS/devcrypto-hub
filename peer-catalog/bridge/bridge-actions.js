// Public cross-origin read actions shared by AgentMesh Partner Catalog via bridge/action-bridge.html.
import { PeerCatalogData } from "../js/peer-data.js";

class PeerBridgeActions {
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register({
      name: "get_peer_catalog",
      description: "Read the public AgentMesh Partner Catalog of verified MCP endpoints, indie asset packs, and audit datasets. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: PeerBridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: {
            type: "string",
            enum: ["mcp-endpoint", "asset-pack", "audit-dataset"],
          },
        },
      },
      execute: (args) => PeerCatalogData.getCatalog(args?.category || null),
    });

    actions.register({
      name: "verify_partner_pack",
      description: "Verify trust score, CORS readiness, and attestation metadata for a public partner pack ID.",
      effect: "read",
      availability: "bridge",
      callerOrigins: PeerBridgeActions.EVERY_SITE,
      slyData: {
        reads: [],
        writes: ["partner_attestation_id"],
      },
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: PeerCatalogData.PACKS.map((p) => p.id),
          },
        },
      },
      execute: (args) => PeerCatalogData.verifyPack(args.id),
    });
  }
}

export const registerActions = PeerBridgeActions.registerActions;
