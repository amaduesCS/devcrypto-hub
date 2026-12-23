// Pure partner catalog dataset for the federated AgentMesh Partner Catalog peer site.
// Shared by peer-catalog's own page, site-actions.js, and bridge/bridge-actions.js.

export class PeerCatalogData {
  static PACKS = [
    {
      id: "mcp-evm-abi-index",
      name: "Verified EVM & FHEVM ABI Index",
      category: "mcp-endpoint",
      license: "MIT",
      trustScore: 97,
      corsEnabled: true,
      priceUsd: 0,
      attestationId: "ATT-PEER-EVM-904",
      summary: "Read-only static JSON-RPC schema registry for Zama FHEVM, ERC-7984, and BSC Testnet contract ABIs with SHA-256 verification.",
    },
    {
      id: "indie-audio-stems-cc0",
      name: "Retro Synth & UI Foley Stems (CC0)",
      category: "asset-pack",
      license: "CC0-1.0",
      trustScore: 95,
      corsEnabled: true,
      priceUsd: 0,
      attestationId: "ATT-PEER-SFX-312",
      summary: "48 lightweight WebAudio-ready tactile UI clicks, confirmation chimes, and lo-fi ambient loops for indie desktop and browser apps.",
    },
    {
      id: "oaw-conformance-fixtures",
      name: "OAW MVP 0.3 Negative Security Corpus",
      category: "audit-dataset",
      license: "Apache-2.0",
      trustScore: 98,
      corsEnabled: true,
      priceUsd: 0,
      attestationId: "ATT-PEER-OAW-508",
      summary: "Curated test vectors of non-conforming manifests, wildcard sly_data leaks, and missing CORS headers for benchmarking conformance auditors.",
    },
  ];

  static getCatalog(category = null) {
    const items = category
      ? PeerCatalogData.PACKS.filter((p) => p.category === category)
      : PeerCatalogData.PACKS;
    return {
      ok: true,
      registry: "AgentMesh Partner Catalog",
      profile: "Open Agentic Web MVP Profile 0.3",
      count: items.length,
      packs: items.map((p) => ({ ...p })),
    };
  }

  static verifyPack(id) {
    const found = PeerCatalogData.PACKS.find((p) => p.id === id);
    if (!found) {
      return {
        ok: false,
        reason: `Partner pack "${id}" was not found. Call website_get_peer_catalog for valid IDs.`,
      };
    }
    return {
      ok: true,
      pack: { ...found },
      corsVerified: found.corsEnabled,
      sly_data: {
        partner_attestation_id: found.attestationId,
      },
    };
  }
}
