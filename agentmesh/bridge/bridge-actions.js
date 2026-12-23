// Public read-only actions shared with cross-origin peer agent sites through bridge/action-bridge.html.
// Runs in a hidden frame on this site's origin with no access to a visitor's local bundle or personal data.
import { CatalogData } from "../js/catalog-data.js";

class BridgeActions {
  // These reads return only public catalog metadata and deterministic audit rules already visible on index.html.
  static EVERY_SITE = ["*"];

  static registerActions(actions) {
    actions.register(BridgeActions.getHubStateAction());
    actions.register(BridgeActions.filterCatalogAction());
    actions.register(BridgeActions.auditToolSecurityAction());
  }

  static getHubStateAction() {
    return {
      name: "get_hub_state",
      description: "Read the public AgentMesh Studio catalog, licensing, pricing, and security trust scores. Changes nothing.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: BridgeActions.getHubState,
    };
  }

  static getHubState() {
    return {
      hub: {
        name: "AgentMesh Studio",
        profile: "Open Agentic Web MVP Profile 0.3",
        currency: "USD",
        partnerRegistry: CatalogData.PARTNER_REGISTRY,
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
        summary: tool.summary,
      })),
    };
  }

  static filterCatalogAction() {
    return {
      name: "filter_catalog",
      description: "Filter the public AgentMesh Studio catalog by category, trustTier, maxPriceUsd, or offlineCapable.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: { type: "string", enum: CatalogData.CATEGORIES },
          trustTier: { type: "string", enum: CatalogData.TRUST_TIERS },
          maxPriceUsd: { type: "number", minimum: 0, maximum: 500 },
          offlineCapable: { type: "boolean" },
        },
      },
      execute: (args) => {
        const matches = CatalogData.filterTools(args || {});
        return {
          ok: true,
          matchCount: matches.length,
          matches: matches.map((t) => ({
            id: t.id,
            name: t.name,
            category: t.category,
            trustTier: t.trustTier,
            trustScore: t.trustScore,
            priceUsd: t.priceUsd,
            license: t.license,
            offlineCapable: t.offlineCapable,
          })),
        };
      },
    };
  }

  static auditToolSecurityAction() {
    return {
      name: "audit_tool_security",
      description: "Run deterministic security, egress, and license compatibility checks on public AgentMesh Studio catalog tool IDs.",
      effect: "read",
      availability: "bridge",
      callerOrigins: BridgeActions.EVERY_SITE,
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["ids"],
        properties: {
          ids: {
            type: "array",
            minItems: 1,
            maxItems: 6,
            items: { type: "string", enum: CatalogData.catalogIds() },
          },
        },
      },
      execute: (args) => CatalogData.auditTools(args.ids),
    };
  }
}

export const registerActions = BridgeActions.registerActions;
