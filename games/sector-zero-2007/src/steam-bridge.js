/* ==================== SECTOR ZERO 2007 - STEAMWORKS & SAVE BRIDGE ==================== */
window.SteamBridge = (function () {
  const STORE_KEY = 'sector_zero_2007_director_store_v2';
  const LEGACY_SAVE_KEY = 'sector_zero_2007_save_v1';

  const ACHIEVEMENT_IDS = [
    'ACH_FIRST_CLUE',
    'ACH_DARKROOM_EXPOSE',
    'ACH_CIPHER_0319',
    'ACH_SECTOR_0714',
    'ACH_DEADBOLT_LOCK',
    'ACH_END_BAD',
    'ACH_END_STANDARD',
    'ACH_END_TRUE'
  ];

  const ENDING_IDS = ['ENDING_01', 'ENDING_02', 'ENDING_03', 'ENDING_04'];
  const SLOT_KEYS = ['auto', 'slot1', 'slot2', 'slot3'];

  let env = {
    isElectron: false,
    steamConnected: false,
    cloudEnabled: false,
    platform: 'web',
    isSteamDeck: false
  };

  let store = createEmptyStore();
  let onAchievementUnlockCb = null;
  let onStoreChangeCb = null;

  function createEmptyStore() {
    return {
      version: 2,
      achievements: {},
      endings: {},
      slots: {
        auto: null,
        slot1: null,
        slot2: null,
        slot3: null
      }
    };
  }

  function normalizeStore(raw) {
    const base = createEmptyStore();
    if (!raw || typeof raw !== 'object') return base;
    if (raw.achievements && typeof raw.achievements === 'object') {
      ACHIEVEMENT_IDS.forEach(function (id) {
        if (raw.achievements[id]) base.achievements[id] = raw.achievements[id];
      });
    }
    if (raw.endings && typeof raw.endings === 'object') {
      ENDING_IDS.forEach(function (id) {
        if (raw.endings[id]) base.endings[id] = raw.endings[id];
      });
    }
    if (raw.slots && typeof raw.slots === 'object') {
      SLOT_KEYS.forEach(function (k) {
        if (raw.slots[k] && typeof raw.slots[k] === 'object' && raw.slots[k].state) {
          base.slots[k] = raw.slots[k];
        }
      });
    }
    return base;
  }

  function readLocalStore() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return normalizeStore(JSON.parse(raw));
    } catch (_) {}

    // Migrate legacy v1 autosave cleanly if present
    const migrated = createEmptyStore();
    try {
      const legacyRaw = localStorage.getItem(LEGACY_SAVE_KEY);
      if (legacyRaw) {
        const legacyState = JSON.parse(legacyRaw);
        if (legacyState && typeof legacyState === 'object') {
          migrated.slots.auto = buildSlotRecord(legacyState);
        }
      }
    } catch (_) {}
    return migrated;
  }

  function writeLocalStore() {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
      if (store.slots.auto && store.slots.auto.state) {
        localStorage.setItem(LEGACY_SAVE_KEY, JSON.stringify(store.slots.auto.state));
      } else {
        localStorage.removeItem(LEGACY_SAVE_KEY);
      }
    } catch (_) {}
  }

  function persistStore() {
    writeLocalStore();
    if (window.electronSteam && typeof window.electronSteam.saveStore === 'function') {
      try {
        window.electronSteam.saveStore(store).catch(function () {});
      } catch (_) {}
    }
    if (onStoreChangeCb) {
      try { onStoreChangeCb(store); } catch (_) {}
    }
  }

  function buildSlotRecord(statePayload) {
    const clueCount = statePayload && statePayload.clues
      ? Object.keys(statePayload.clues).filter(function (k) { return !!statePayload.clues[k]; }).length
      : 0;
    return {
      savedAt: new Date().toISOString(),
      act: statePayload.act || 1,
      clock: statePayload.clock || '23:10',
      clueCount: clueCount,
      decryptedLedger: !!statePayload.decryptedLedger,
      recovered0714: !!statePayload.recovered0714,
      darkroomRevealed: !!(statePayload.revealedOrder04 || statePayload.revealedReceipt),
      shutterLocked: !!statePayload.shutterLocked,
      state: JSON.parse(JSON.stringify(statePayload))
    };
  }

  function mergeStores(localS, remoteS) {
    if (!remoteS) return localS;
    const merged = createEmptyStore();
    ACHIEVEMENT_IDS.forEach(function (id) {
      merged.achievements[id] = remoteS.achievements[id] || localS.achievements[id] || null;
      if (!merged.achievements[id]) delete merged.achievements[id];
    });
    ENDING_IDS.forEach(function (id) {
      merged.endings[id] = remoteS.endings[id] || localS.endings[id] || null;
      if (!merged.endings[id]) delete merged.endings[id];
    });
    SLOT_KEYS.forEach(function (k) {
      const a = localS.slots[k];
      const b = remoteS.slots[k];
      if (a && b) {
        merged.slots[k] = (String(b.savedAt || '') >= String(a.savedAt || '')) ? b : a;
      } else {
        merged.slots[k] = b || a || null;
      }
    });
    return merged;
  }

  // Synchronous initial load from localStorage so UI is ready immediately on boot
  store = readLocalStore();

  function init() {
    if (!window.electronSteam) {
      return Promise.resolve(env);
    }
    env.isElectron = true;
    return Promise.all([
      window.electronSteam.getEnv().catch(function () { return env; }),
      window.electronSteam.loadStore().catch(function () { return null; })
    ]).then(function (res) {
      if (res[0] && typeof res[0] === 'object') {
        env = Object.assign({}, env, res[0]);
      }
      if (res[1]) {
        store = mergeStores(store, normalizeStore(res[1]));
        writeLocalStore();
      }
      if (onStoreChangeCb) {
        try { onStoreChangeCb(store); } catch (_) {}
      }
      return env;
    });
  }

  function getEnv() {
    return Object.assign({}, env);
  }

  function unlockAchievement(id) {
    if (ACHIEVEMENT_IDS.indexOf(id) === -1) return false;
    const isNew = !store.achievements[id];
    if (isNew) {
      store.achievements[id] = { unlockedAt: new Date().toISOString() };
      persistStore();
    }
    if (window.electronSteam && typeof window.electronSteam.unlockAchievement === 'function') {
      try {
        window.electronSteam.unlockAchievement(id).catch(function () {});
      } catch (_) {}
    }
    if (isNew && onAchievementUnlockCb) {
      try { onAchievementUnlockCb(id); } catch (_) {}
    }
    return isNew;
  }

  function isAchievementUnlocked(id) {
    return !!store.achievements[id];
  }

  function getAchievements() {
    return Object.assign({}, store.achievements);
  }

  function getUnlockedCount() {
    return ACHIEVEMENT_IDS.filter(function (id) { return !!store.achievements[id]; }).length;
  }

  function recordEnding(endingId) {
    if (ENDING_IDS.indexOf(endingId) === -1) return false;
    const isNew = !store.endings[endingId];
    if (isNew) {
      store.endings[endingId] = { unlockedAt: new Date().toISOString() };
      persistStore();
    }
    if (endingId === 'ENDING_01' || endingId === 'ENDING_02') {
      unlockAchievement('ACH_END_BAD');
    } else if (endingId === 'ENDING_03') {
      unlockAchievement('ACH_END_STANDARD');
    } else if (endingId === 'ENDING_04') {
      unlockAchievement('ACH_END_TRUE');
    }
    return isNew;
  }

  function getDiscoveredEndings() {
    return Object.assign({}, store.endings);
  }

  function saveSlot(slotKey, statePayload) {
    if (SLOT_KEYS.indexOf(slotKey) === -1) return false;
    store.slots[slotKey] = buildSlotRecord(statePayload);
    persistStore();
    return true;
  }

  function loadSlot(slotKey) {
    if (SLOT_KEYS.indexOf(slotKey) === -1) return null;
    const rec = store.slots[slotKey];
    return rec && rec.state ? JSON.parse(JSON.stringify(rec.state)) : null;
  }

  function deleteSlot(slotKey) {
    if (SLOT_KEYS.indexOf(slotKey) === -1) return false;
    store.slots[slotKey] = null;
    persistStore();
    return true;
  }

  function listSlots() {
    return SLOT_KEYS.map(function (k) {
      return { key: k, record: store.slots[k] || null };
    });
  }

  function hasAnySave() {
    return SLOT_KEYS.some(function (k) { return !!(store.slots[k] && store.slots[k].state); });
  }

  function getMostRecentSlotKey() {
    let bestKey = null;
    let bestTime = '';
    SLOT_KEYS.forEach(function (k) {
      const rec = store.slots[k];
      if (rec && rec.state && String(rec.savedAt || '') >= bestTime) {
        bestTime = String(rec.savedAt || '');
        bestKey = k;
      }
    });
    return bestKey;
  }

  function exportJson() {
    return JSON.stringify(store, null, 2);
  }

  function importJson(rawText) {
    try {
      const parsed = JSON.parse(rawText);
      if (!parsed || typeof parsed !== 'object' || (!parsed.slots && !parsed.achievements)) {
        return false;
      }
      store = mergeStores(store, normalizeStore(parsed));
      persistStore();
      return true;
    } catch (_) {
      return false;
    }
  }

  function toggleFullscreen() {
    if (window.electronSteam && typeof window.electronSteam.toggleFullscreen === 'function') {
      return window.electronSteam.toggleFullscreen();
    }
    try {
      if (!document.fullscreenElement) {
        if (document.documentElement.requestFullscreen) {
          return document.documentElement.requestFullscreen().catch(function () {});
        }
      } else if (document.exitFullscreen) {
        return document.exitFullscreen().catch(function () {});
      }
    } catch (_) {}
    return Promise.resolve();
  }

  function onAchievementUnlock(cb) {
    onAchievementUnlockCb = cb;
  }

  function onStoreChange(cb) {
    onStoreChangeCb = cb;
  }

  return {
    ACHIEVEMENT_IDS,
    ENDING_IDS,
    SLOT_KEYS,
    init,
    getEnv,
    unlockAchievement,
    isAchievementUnlocked,
    getAchievements,
    getUnlockedCount,
    recordEnding,
    getDiscoveredEndings,
    saveSlot,
    loadSlot,
    deleteSlot,
    listSlots,
    hasAnySave,
    getMostRecentSlotKey,
    exportJson,
    importJson,
    toggleFullscreen,
    onAchievementUnlock,
    onStoreChange
  };
})();
