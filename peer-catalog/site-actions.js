// Local site actions for AgentMesh Partner Catalog.
import { PeerApp } from "./js/app.js";
import { PeerCatalogData } from "./js/peer-data.js";

class PeerSiteActions {
  static registerActions(actions) {
    actions.register({
      name: "get_peer_catalog",
      description: "Read the live AgentMesh Partner Catalog of verified MCP endpoints, indie asset packs, and OAW conformance test datasets. Optionally filter by category.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: {
            type: "string",
            enum: ["mcp-endpoint", "asset-pack", "audit-dataset"],
            description: "Optional category filter.",
          },
        },
      },
      execute: (args) => PeerApp.page.getCatalog(args?.category),
    });

    actions.register({
      name: "verify_partner_pack",
      description: "Verify the trust score, CORS status, and license attestation for a specific partner pack ID from website_get_peer_catalog.",
      effect: "read",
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
            description: "Partner pack ID to verify.",
          },
        },
      },
      execute: (args) => PeerApp.page.verifyPack(args.id),
    });
  }
}

export const registerActions = PeerSiteActions.registerActions;
