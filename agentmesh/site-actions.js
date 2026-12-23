// Registers AgentMesh Studio's local website actions with the Open Agentic Web browser runtime.
// Loaded via agent-manifest.json ("actions.module"). Each action listed in actions.agentTools
// becomes a website_<name> tool for the agents whose "tools" list names it.
import { App } from "./js/app.js";
import { CatalogData } from "./js/catalog-data.js";

class SiteActions {
  static registerActions(actions) {
    actions.register(SiteActions.getHubStateAction());
    actions.register(SiteActions.filterCatalogAction());
    actions.register(SiteActions.auditToolSecurityAction());
    actions.register(SiteActions.addToBundleAction());
    actions.register(SiteActions.unstageBundleItemAction());
    actions.register(SiteActions.commitBundleManifestAction());
  }

  static getHubStateAction() {
    return {
      name: "get_hub_state",
      description: "Read the live AgentMesh Studio catalog, current composed bundle with its version integer, latest committed manifest receipt, unsupported features, and the Partner Catalog link. Call before answering about tools or bundle state, and again in each turn that needs fresh state.",
      effect: "read",
      inputSchema: {
        type: "object",
        properties: {},
        additionalProperties: false,
      },
      execute: SiteActions.getHubState,
    };
  }

  static getHubState() {
    return App.page.getState();
  }

  static filterCatalogAction() {
    return {
      name: "filter_catalog",
      description: "Filter the catalog by optional category, trustTier, maxPriceUsd, or offlineCapable boolean and highlight matching tools on the page. Changes no bundle state.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        properties: {
          category: {
            type: "string",
            enum: CatalogData.CATEGORIES,
            description: "Catalog category to filter by.",
          },
          trustTier: {
            type: "string",
            enum: CatalogData.TRUST_TIERS,
            description: "Verification tier to filter by.",
          },
          maxPriceUsd: {
            type: "number",
            minimum: 0,
            maximum: 500,
            description: "Maximum tool price in USD (0 returns open-source/free tools).",
          },
          offlineCapable: {
            type: "boolean",
            description: "Set true to list only 100% offline-capable tools.",
          },
        },
      },
      execute: SiteActions.filterCatalog,
    };
  }

  static filterCatalog(args) {
    return App.page.filterCatalog(args || {});
  }

  static auditToolSecurityAction() {
    return {
      name: "audit_tool_security",
      description: "Run deterministic security, sandbox entitlement, network egress, CORS readiness, and license compatibility checks on one or more tool IDs from website_get_hub_state.",
      effect: "read",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["ids"],
        properties: {
          ids: {
            type: "array",
            minItems: 1,
            maxItems: 6,
            items: {
              type: "string",
              enum: CatalogData.catalogIds(),
            },
            description: "List of catalog tool IDs to audit.",
          },
        },
      },
      execute: SiteActions.auditToolSecurity,
    };
  }

  static auditToolSecurity(args) {
    return App.page.auditToolSecurity(args.ids);
  }

  static addToBundleAction() {
    return {
      name: "add_to_bundle",
      description: "Call it only when the visitor asks, with a tool id from website_get_hub_state. Adds one tool to the visible Bundle Composer (or updates its profile) and returns the updated bundle with its new version. Does not commit or publish a manifest.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: CatalogData.catalogIds(),
            description: "Catalog tool ID from website_get_hub_state.",
          },
          profile: {
            type: "string",
            enum: CatalogData.PROFILES,
            description: "Target deployment profile (dev, staging, or production). Defaults to production.",
          },
        },
      },
      execute: SiteActions.addToBundle,
    };
  }

  static addToBundle(args) {
    return App.page.addToBundle(args.id, args.profile || "production");
  }

  static unstageBundleItemAction() {
    return {
      name: "unstage_bundle_item",
      description: "Call it only when the visitor asks, with a tool id currently in the bundle from website_get_hub_state. Unstages that tool from the draft Bundle Composer (reversible; can be added back anytime) and returns the updated bundle version.",
      effect: "write",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["id"],
        properties: {
          id: {
            type: "string",
            enum: CatalogData.catalogIds(),
            description: "Catalog tool ID to unstage from the draft bundle.",
          },
        },
      },
      execute: SiteActions.unstageBundleItem,
    };
  }

  static unstageBundleItem(args) {
    return App.page.removeFromBundle(args.id);
  }

  static commitBundleManifestAction() {
    return {
      name: "commit_bundle_manifest",
      description: "Commit and export a SHA-256 signed JSON manifest for the current composed bundle. First ask for bundleName, maintainerHandle, and targetEnvironment. In the turn you call it, first call website_get_hub_state and wait for its result so you pass the latest expectedVersion. The browser asks the visitor to confirm before executing.",
      effect: "irreversible",
      inputSchema: {
        type: "object",
        additionalProperties: false,
        required: ["bundleName", "maintainerHandle", "targetEnvironment", "expectedVersion"],
        properties: {
          bundleName: {
            type: "string",
            minLength: 3,
            maxLength: 64,
            description: "Readable name for the committed bundle manifest.",
          },
          maintainerHandle: {
            type: "string",
            minLength: 2,
            maxLength: 64,
            description: "Maintainer handle or display name (e.g. @alex-dev).",
          },
          targetEnvironment: {
            type: "string",
            enum: CatalogData.ENVIRONMENTS,
            description: "Target deployment environment (local-dev, testnet, or production).",
          },
          expectedVersion: {
            type: "integer",
            minimum: 0,
            description: "Latest bundle version integer from website_get_hub_state or from a bundle edit made in this same turn.",
          },
        },
      },
      execute: SiteActions.commitBundleManifest,
    };
  }

  static commitBundleManifest(args) {
    return App.page.commitBundle(args);
  }
}

export const registerActions = SiteActions.registerActions;
