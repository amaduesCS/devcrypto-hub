import { PeerCatalogData } from "./peer-data.js";

export class PeerApp {
  static page = {
    getCatalog(category) {
      return PeerCatalogData.getCatalog(category || null);
    },
    verifyPack(id) {
      return PeerCatalogData.verifyPack(id);
    },
    mount() {
      const container = document.getElementById("peer-pack-list");
      if (!container) return;
      container.textContent = "";
      for (const pack of PeerCatalogData.PACKS) {
        const card = document.createElement("article");
        card.className = "pack-card";
        const h3 = document.createElement("h3");
        h3.textContent = pack.name;
        const meta = document.createElement("p");
        meta.className = "pack-meta";
        meta.textContent = `${pack.category} · ${pack.license} · Trust ${pack.trustScore}/100 · Attestation ${pack.attestationId}`;
        const desc = document.createElement("p");
        desc.textContent = pack.summary;
        card.append(h3, meta, desc);
        container.append(card);
      }
    },
  };
}

PeerApp.page.mount();
