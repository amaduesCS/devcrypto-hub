// Pure catalog data and deterministic security/compatibility rules for AgentMesh Studio.
// Shared by the page UI, site-actions.js, and bridge/bridge-actions.js (no DOM access here).

export class CatalogData {
  static PARTNER_REGISTRY = {
    name: "AgentMesh Partner Catalog",
    pageUrl: "https://shah-limon.github.io/devcrypto-hub/peer-catalog/",
    networkUrl: "https://shah-limon.github.io/devcrypto-hub/peer-catalog/peer_catalog",
    description: "Federated peer site publishing verified third-party MCP endpoints, Web3 audit datasets, and indie creator asset packs.",
  };

  static CATEGORIES = [
    "indie-app",
    "smart-contract",
    "mcp-endpoint",
    "dev-tool",
    "asset-pack",
  ];

  static TRUST_TIERS = ["verified", "audited", "experimental"];

  static PROFILES = ["dev", "staging", "production"];

  static ENVIRONMENTS = ["local-dev", "testnet", "production"];

  static TOOLS = [
    {
      id: "snappdf-macos",
      name: "SnapPDF Core (macOS)",
      category: "indie-app",
      version: "1.4.2",
      trustTier: "verified",
      trustScore: 98,
      priceUsd: 9,
      pricingModel: "one-time indie license",
      license: "Proprietary-Indie",
      offlineCapable: true,
      corsReady: false,
      runtimeTarget: "macOS 14+ (SwiftUI / PDFKit)",
      summary: "Adaptive DPI + JPEG binary-search PDF compressor that hits exact byte ceilings (500 KB, 1 MB, 2 MB, 5 MB) 100% offline.",
      capabilities: [
        "Lossless Quartz passthrough when already under ceiling",
        "200 DPI to 72 DPI adaptive binary search for max sharpness",
        "Zero network entitlements (Mac App Store sandbox-clean)",
      ],
      security: {
        sandboxed: true,
        networkEgress: "none (100% offline on-device)",
        auditNotes: "Entitlements verified: com.apple.security.app-sandbox only; no outbound sockets, no telemetry.",
        riskFlags: [],
      },
    },
    {
      id: "shadowpay-fhe-escrow",
      name: "ShadowPay FHE Escrow",
      category: "smart-contract",
      version: "0.14.9",
      trustTier: "audited",
      trustScore: 96,
      priceUsd: 0,
      pricingModel: "open-source (MIT)",
      license: "MIT",
      offlineCapable: false,
      corsReady: true,
      runtimeTarget: "BNB Smart Chain (Zama FHEVM + ERC-7984 cUSDC)",
      summary: "Confidential sealed-bid AI agent escrow preventing budget anchoring and mempool bid sniping via O(1) homomorphic min-bid selection.",
      capabilities: [
        "Encrypted euint64 employer budgets and agent treasuries",
        "Single-round sealed bidding with Zama KMS signature verification",
        "EIP-1153 transient reentrancy guard and branchless overdraft protection",
      ],
      security: {
        sandboxed: true,
        networkEgress: "BSC RPC + Zama KMS verifier",
        auditNotes: "Foundry FHE test suite verified; losing bids and clearing price stay permanently encrypted on-chain.",
        riskFlags: ["Requires Zama FHEVM coprocessor availability on target EVM chain"],
      },
    },
    {
      id: "address-shield-shopify",
      name: "AddressShield Order Hygiene",
      category: "indie-app",
      version: "1.1.0",
      trustTier: "verified",
      trustScore: 94,
      priceUsd: 29,
      pricingModel: "monthly SaaS (Free up to 50 orders)",
      license: "Commercial-SaaS",
      offlineCapable: false,
      corsReady: true,
      runtimeTarget: "Shopify Admin + Node.js Webhook Service",
      summary: "Detects risky shipping addresses across 7 upstream carrier rules before fulfillment to stop $15-$35 Return-To-Sender parcel fees.",
      capabilities: [
        "7 carrier validation checks (PO Box, Apt/Suite, postal regex, thermal truncation)",
        "Timing-safe X-Shopify-Hmac-Sha256 webhook verification",
        "Built-in GDPR customer redaction hooks",
      ],
      security: {
        sandboxed: true,
        networkEgress: "Shopify Admin API webhooks",
        auditNotes: "Constant-time HMAC verification prevents forged webhook injection; PII never written to agent prompts.",
        riskFlags: ["Handles merchant shipping addresses; keep behind authenticated same-origin proxy"],
      },
    },
    {
      id: "oaw-audit-cli",
      name: "oaw-audit MVP 0.3 Verifier",
      category: "dev-tool",
      version: "1.0.0",
      trustTier: "verified",
      trustScore: 99,
      priceUsd: 0,
      pricingModel: "open-source (MIT)",
      license: "MIT",
      offlineCapable: true,
      corsReady: true,
      runtimeTarget: "Node.js 22+ CLI (zero dependencies)",
      summary: "12-check conformance and trust-boundary auditor for Open Agentic Web MVP Profile 0.3 sites, manifests, CORS headers, and HOCON graphs.",
      capabilities: [
        "Audits live URLs and local build directories with ANSI + HTML/JSON scorecards",
        "Detects unresolved HOCON substitutions, code injection, sly_data wildcards, and secret leaks",
        "Verifies unmodified runtime SHA-256 hashes and human-confirmation guards",
      ],
      security: {
        sandboxed: true,
        networkEgress: "read-only HTTP GET/OPTIONS during URL audits (none in local mode)",
        auditNotes: "Zero third-party npm dependencies; never sends credentials or executes remote scripts.",
        riskFlags: [],
      },
    },
    {
      id: "webmcp-cors-gateway",
      name: "WebMCP Static Schema Kit",
      category: "mcp-endpoint",
      version: "0.3.2",
      trustTier: "audited",
      trustScore: 91,
      priceUsd: 0,
      pricingModel: "open-source (Apache-2.0)",
      license: "Apache-2.0",
      offlineCapable: true,
      corsReady: true,
      runtimeTarget: "Browser ESM + CORS Static Host",
      summary: "Declarative JSON-Schema tool descriptors and CORS-hardened discovery manifests for wiring static sites into browser agent runtimes.",
      capabilities: [
        "Strict JSON Schema draft-07 input validation templates",
        "Pre-configured Netlify _headers and Apache .htaccess CORS rules",
        "Origin-checked iframe bridge harness for cross-site read federation",
      ],
      security: {
        sandboxed: true,
        networkEgress: "browser-originated CORS fetches to allowlisted peers only",
        auditNotes: "Enforces deny-by-default peer policy and strict sandbox-worker CSP header.",
        riskFlags: ["Cross-origin writes require explicit origin allowlist, never wildcard '*'"],
      },
    },
    {
      id: "indie-shader-audio-pack",
      name: "Procedural Shader & Audio Pack",
      category: "asset-pack",
      version: "2.0.1",
      trustTier: "verified",
      trustScore: 95,
      priceUsd: 15,
      pricingModel: "one-time royalty-free pack",
      license: "CC0-1.0",
      offlineCapable: true,
      corsReady: true,
      runtimeTarget: "WebGL2 / WebAudio / Godot / Unity",
      summary: "Deterministic GLSL post-processing shaders and synthesized UI/ambient WebAudio presets shipped with SHA-256 asset digests.",
      capabilities: [
        "18 lightweight GLSL fragment shaders (CRT, dithering, bloom, film grain)",
        "24 procedural WebAudio patches (zero binary MP3 bloat)",
        "Subresource integrity manifest for reproducible indie builds",
      ],
      security: {
        sandboxed: true,
        networkEgress: "none (static local assets)",
        auditNotes: "Pure GLSL/JSON data assets with verifiable checksums; no executable JS payloads.",
        riskFlags: [],
      },
    },
  ];

  static catalogIds() {
    return CatalogData.TOOLS.map((tool) => tool.id);
  }

  static findTool(id) {
    return CatalogData.TOOLS.find((tool) => tool.id === id) || null;
  }

  static filterTools(criteria = {}) {
    return CatalogData.TOOLS.filter((tool) => {
      if (criteria.category && tool.category !== criteria.category) {
        return false;
      }
      if (criteria.trustTier && tool.trustTier !== criteria.trustTier) {
        return false;
      }
      if (typeof criteria.maxPriceUsd === "number" && tool.priceUsd > criteria.maxPriceUsd) {
        return false;
      }
      if (typeof criteria.offlineCapable === "boolean" && tool.offlineCapable !== criteria.offlineCapable) {
        return false;
      }
      return true;
    });
  }

  static auditTools(ids) {
    const requested = Array.isArray(ids) ? ids : [];
    if (!requested.length) {
      return {
        ok: false,
        reason: "Provide at least one valid catalog tool id to audit.",
      };
    }
    const reports = [];
    const missing = [];
    for (const id of requested) {
      const tool = CatalogData.findTool(id);
      if (!tool) {
        missing.push(id);
        continue;
      }
      const riskLevel = tool.security.riskFlags.length === 0
        ? "low"
        : tool.trustScore >= 93
          ? "low-moderate"
          : "moderate";
      reports.push({
        id: tool.id,
        name: tool.name,
        version: tool.version,
        trustTier: tool.trustTier,
        trustScore: tool.trustScore,
        license: tool.license,
        offlineCapable: tool.offlineCapable,
        corsReady: tool.corsReady,
        riskLevel: riskLevel,
        sandboxed: tool.security.sandboxed,
        networkEgress: tool.security.networkEgress,
        auditNotes: tool.security.auditNotes,
        riskFlags: [...tool.security.riskFlags],
      });
    }
    if (missing.length) {
      return {
        ok: false,
        reason: `Unknown tool id(s): ${missing.join(", ")}. Read website_get_hub_state for valid ids.`,
      };
    }
    const avgScore = Math.round(
      reports.reduce((sum, item) => sum + item.trustScore, 0) / reports.length
    );
    const licenses = [...new Set(reports.map((item) => item.license))];
    const hasProprietary = licenses.some((lic) => /Proprietary|Commercial/i.test(lic));
    const hasOpenSource = licenses.some((lic) => /^(MIT|Apache-2\.0|CC0-1\.0)$/.test(lic));
    const licenseVerdict = hasProprietary && hasOpenSource
      ? "Mixed commercial + permissive open-source licenses: keep commercial binaries isolated from MIT/Apache redistributions."
      : hasProprietary
        ? "Commercial license terms apply; check seat and deployment scope before publishing."
        : "All selected items use permissive open-source or CC0 licenses suitable for open redistribution.";
    const flags = reports.flatMap((item) => item.riskFlags.map((f) => `${item.name}: ${f}`));
    return {
      ok: true,
      auditedCount: reports.length,
      aggregateTrustScore: avgScore,
      verdict: avgScore >= 95 && flags.length <= 1 ? "PASS — Production Ready" : "PASS WITH NOTES — Review Risk Flags",
      licenses: licenses,
      licenseVerdict: licenseVerdict,
      riskFlags: flags,
      reports: reports,
    };
  }

  /**
   * Deterministic synchronous SHA-256 (FIPS 180-4) in pure JS so both browser UI and Node tests
   * compute identical manifest digests without async drift or external dependencies.
   */
  static sha256Hex(input) {
    const bytes = new TextEncoder().encode(String(input));
    const K = new Uint32Array([
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ]);
    const H = new Uint32Array([
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ]);
    const bitLen = bytes.length * 8;
    const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
    const padded = new Uint8Array(paddedLen);
    padded.set(bytes);
    padded[bytes.length] = 0x80;
    const view = new DataView(padded.buffer);
    view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
    view.setUint32(paddedLen - 4, bitLen >>> 0, false);
    const W = new Uint32Array(64);
    const rotr = (x, n) => (x >>> n) | (x << (32 - n));
    for (let offset = 0; offset < paddedLen; offset += 64) {
      for (let i = 0; i < 16; i += 1) {
        W[i] = view.getUint32(offset + i * 4, false);
      }
      for (let i = 16; i < 64; i += 1) {
        const s0 = rotr(W[i - 15], 7) ^ rotr(W[i - 15], 18) ^ (W[i - 15] >>> 3);
        const s1 = rotr(W[i - 2], 17) ^ rotr(W[i - 2], 19) ^ (W[i - 2] >>> 10);
        W[i] = (W[i - 16] + s0 + W[i - 7] + s1) >>> 0;
      }
      let [a, b, c, d, e, f, g, h] = H;
      for (let i = 0; i < 64; i += 1) {
        const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + K[i] + W[i]) >>> 0;
        const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) >>> 0;
        h = g;
        g = f;
        f = e;
        e = (d + temp1) >>> 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) >>> 0;
      }
      H[0] = (H[0] + a) >>> 0;
      H[1] = (H[1] + b) >>> 0;
      H[2] = (H[2] + c) >>> 0;
      H[3] = (H[3] + d) >>> 0;
      H[4] = (H[4] + e) >>> 0;
      H[5] = (H[5] + f) >>> 0;
      H[6] = (H[6] + g) >>> 0;
      H[7] = (H[7] + h) >>> 0;
    }
    return Array.from(H, (word) => word.toString(16).padStart(8, "0")).join("");
  }
}
