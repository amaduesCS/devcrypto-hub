/* ==================== SECTOR ZERO 2007 - BILINGUAL WINDOWS XP LUNA OS RUNTIME ==================== */
(function () {
  const state = {
    started: false,
    act: 1,
    clock: '23:10',
    decryptedLedger: false,
    recovered0714: false,
    scanbadDone: false,
    shutterLocked: false,
    climaxTriggered: false,
    act2Triggered: false,
    revealedOrder04: false,
    revealedReceipt: false,
    revealedShutter: false,
    inspectedFushoutangSource: false,
    restoredRecycle: [],
    clues: {},
    unreadQQ: { dianzhang: 1, laochen: 1, baoan_li: 1, guming: 0 },
    qqLogs: {},
    qqUsedReplies: {},
    activeQQContact: 'dianzhang',
    ieUrl: 'http://www.jinjiang-so.cn/',
    ieBackStack: [],
    ieFwdStack: [],
    ieHistory: ['http://www.jinjiang-so.cn/'],
    expPath: 'ROOT',
    expBackStack: [],
    expFwdStack: [],
    expListMode: false,
    expSelected: null,
    viewerPhotoId: 'portrait01',
    viewerZoom: 1,
    viewerRot: 0,
    viewerExp: 100,
    viewerCont: 100,
    playerTrackId: 'radio',
    playerCurSec: 0,
    playerEnded: false,
    notepadMode: null, // { type: 'doc', docId } | { type: 'source', pageUrl }
    shutterLogs: [],
    climaxReasonKey: 'reasonLedger',
    activeEndingId: null,
    cmdHistory: [],
    cmdHistIdx: -1,
    cmdBusy: false,
    zTop: 100,
    activeWinId: 'winQQMain',
    openWins: new Set(['winQQMain'])
  };

  const $ = function (id) { return document.getElementById(id); };
  function I() { return window.SZI18n.dict(); }
  function t(path, fb) { return window.SZI18n.t(path, fb); }

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* -------------------- Initial Bilingual Logs -------------------- */
  function initQQLogs() {
    const contacts = window.SZStory.getQQContacts();
    Object.keys(contacts).forEach(function (cid) {
      const c = contacts[cid];
      state.qqLogs[cid] = c.initialMsgs.map(function (m, idx) {
        return {
          kind: 'init',
          cid: cid,
          idx: idx,
          from: m.from,
          time: m.time,
          linkAction: m.link ? m.link.action : null,
          linkTarget: m.link ? m.link.target : null
        };
      });
    });
  }

  function initShutterLogs() {
    state.shutterLogs = [{ kind: 'i18n', key: 'SHUTTER_CLUES_END.logInit' }];
  }

  /* -------------------- Snapshot / Save / Load via SteamBridge -------------------- */
  function buildStateSnapshot() {
    return {
      act: state.act,
      clock: state.clock,
      decryptedLedger: state.decryptedLedger,
      recovered0714: state.recovered0714,
      scanbadDone: state.scanbadDone,
      shutterLocked: state.shutterLocked,
      climaxTriggered: state.climaxTriggered,
      act2Triggered: state.act2Triggered,
      revealedOrder04: state.revealedOrder04,
      revealedReceipt: state.revealedReceipt,
      revealedShutter: state.revealedShutter,
      inspectedFushoutangSource: state.inspectedFushoutangSource,
      restoredRecycle: state.restoredRecycle.slice(),
      clues: Object.assign({}, state.clues),
      qqUsedReplies: Object.assign({}, state.qqUsedReplies)
    };
  }

  function saveProgress() {
    window.SteamBridge.saveSlot('auto', buildStateSnapshot());
    renderSavesWindow();
    updateTitleSaveButtons();
  }

  function applyStateSnapshot(p) {
    if (!p || typeof p !== 'object') return false;
    state.act = p.act || 1;
    state.clock = p.clock || '23:10';
    state.decryptedLedger = !!p.decryptedLedger;
    state.recovered0714 = !!p.recovered0714;
    state.scanbadDone = !!p.scanbadDone;
    state.shutterLocked = !!p.shutterLocked;
    state.climaxTriggered = !!p.climaxTriggered;
    state.act2Triggered = !!p.act2Triggered;
    state.revealedOrder04 = !!p.revealedOrder04;
    state.revealedReceipt = !!p.revealedReceipt;
    state.revealedShutter = !!p.revealedShutter;
    state.inspectedFushoutangSource = !!p.inspectedFushoutangSource;
    state.restoredRecycle = Array.isArray(p.restoredRecycle) ? p.restoredRecycle.slice() : [];
    state.clues = p.clues && typeof p.clues === 'object' ? Object.assign({}, p.clues) : {};
    state.qqUsedReplies = p.qqUsedReplies && typeof p.qqUsedReplies === 'object' ? Object.assign({}, p.qqUsedReplies) : {};

    // Rebuild dynamic logs & UI states consistently
    initQQLogs();
    initShutterLogs();
    window.SZStory.setRecoveredUnlocked(state.recovered0714);

    if (state.act2Triggered) {
      state.qqLogs.baoan_li.push({ kind: 'act2', from: 'other', time: '23:24', urgent: true });
    }
    if (state.climaxTriggered) {
      state.qqLogs.baoan_li.push({ kind: 'act3', from: 'other', time: '23:44', urgent: true });
      state.shutterLogs.push({ kind: 'alert1', reasonKey: state.climaxReasonKey || 'reasonLedger' });
      state.shutterLogs.push({ kind: 'i18n', key: 'SHUTTER_CLUES_END.logAlert2' });
    }
    if (state.shutterLocked) {
      state.shutterLogs.push({ kind: 'locked', clock: state.clock });
    }

    $('xpDesktop').classList.toggle('act3-storm', state.act >= 3);
    setClock(state.clock);
    if (state.scanbadDone || state.recovered0714) {
      ensureRecoverChipVisible();
    }
    syncShutterUI();
    renderQQBuddyList();
    if (!$('winQQ').classList.contains('hidden')) {
      renderQQMessages();
      renderQQQuickReplies();
    }
    renderViewerTabs();
    renderPlaylist();
    renderCluesWindow();
    renderAchievementsWindow();
    renderSavesWindow();
    navigateExplorer(state.expPath, true);
    navigateIE(state.ieUrl, true);
    return true;
  }

  function updateTitleSaveButtons() {
    const btnCont = $('btnContinueSave');
    if (btnCont) {
      btnCont.classList.toggle('hidden', !window.SteamBridge.hasAnySave());
    }
  }

  /* -------------------- Achievements Helper -------------------- */
  function unlockAchievement(id) {
    window.SteamBridge.unlockAchievement(id);
  }

  window.SteamBridge.onAchievementUnlock(function (achId) {
    renderAchievementsWindow();
    const meta = I().ACHIEVEMENTS.list[achId];
    if (!meta) return;
    window.SZAudio.playSuccess();
    showToast(
      I().ACHIEVEMENTS.toastTitle + ': ' + meta.title,
      meta.desc,
      false,
      'assets/icons/achievements.svg',
      true
    );
  });

  /* -------------------- Toast & Clock -------------------- */
  let toastTimer = null;
  function showToast(title, msg, isWarn, customIcon, isAch) {
    $('toastTitle').textContent = title;
    $('toastMsg').textContent = msg;
    $('toastIcon').src = customIcon || (isWarn ? 'assets/icons/warn-xp.svg' : 'assets/icons/info-xp.svg');
    const toast = $('xpToast');
    toast.classList.toggle('ach-toast', !!isAch);
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.add('hidden');
    }, 5200);
  }

  function setClock(hhmm) {
    state.clock = hhmm;
    $('trayClock').textContent = hhmm;
    $('shutterCamTime').textContent = '2007-07-14 ' + hhmm;
  }

  /* -------------------- Clue & Act Progression -------------------- */
  function discoverClue(clueId, silent) {
    if (!clueId || state.clues[clueId]) return;
    state.clues[clueId] = true;
    renderCluesWindow();
    saveProgress();

    const def = window.SZStory.getClueDefs().find(function (c) { return c.id === clueId; });
    if (def && !silent) {
      showToast(I().SHUTTER_CLUES_END.clueUpdatedTitle, I().SHUTTER_CLUES_END.clueNewPrefix + def.title);
    }

    unlockAchievement('ACH_FIRST_CLUE');

    const count = Object.keys(state.clues).length;
    if (count >= 2 && !state.act2Triggered) {
      triggerAct2();
    }
  }

  function triggerAct2() {
    state.act2Triggered = true;
    if (state.act < 2) state.act = 2;
    setClock('23:24');

    pushQQMessage('baoan_li', {
      kind: 'act2',
      from: 'other',
      time: '23:24',
      urgent: true
    });
    renderCluesWindow();
    saveProgress();
  }

  function triggerAct3Climax(reasonKey) {
    if (state.climaxTriggered) return;
    state.climaxTriggered = true;
    state.climaxReasonKey = reasonKey || 'reasonLedger';
    state.act = 3;
    setClock('23:44');

    $('xpDesktop').classList.add('act3-storm');
    $('xpDesktop').classList.add('screen-shake');
    setTimeout(function () { $('xpDesktop').classList.remove('screen-shake'); }, 600);

    window.SZAudio.playThunder();
    setTimeout(function () { window.SZAudio.playShutterBang(); }, 550);

    pushQQMessage('baoan_li', {
      kind: 'act3',
      from: 'other',
      time: '23:44',
      urgent: true
    });

    state.shutterLogs.push({ kind: 'alert1', reasonKey: state.climaxReasonKey });
    state.shutterLogs.push({ kind: 'i18n', key: 'SHUTTER_CLUES_END.logAlert2' });
    setClock('23:45');

    syncShutterUI();
    openWindow('winShutter');
    showToast(I().SHUTTER_CLUES_END.climaxToastTitle, I().SHUTTER_CLUES_END.climaxToastMsg, true);

    if (state.ieUrl === 'http://192.168.0.14/workorder/') {
      navigateIE('http://192.168.0.14/workorder/', true);
    }
    renderCluesWindow();
    saveProgress();
  }

  function syncShutterUI() {
    const S = I().SHUTTER_CLUES_END;
    const isClimax = state.climaxTriggered;
    const isLocked = state.shutterLocked;

    $('deskIconShutter').classList.toggle('alert-pulse', isClimax && !isLocked);
    $('shutterTitleIcon').src = isClimax ? 'assets/icons/warn-xp.svg' : 'assets/icons/adsl.svg';
    $('shutterTitleText').textContent = isClimax ? S.shutterAlertTitle : S.shutterTitle;
    $('shutterCamBox').classList.toggle('climax-flicker', isClimax);
    $('shutterCamLabel').textContent = isClimax ? S.camAlert : S.camNormal;
    $('shutterCamTime').textContent = '2007-07-14 ' + state.clock;

    $('shutterDoorState').textContent = isLocked ? S.doorClosed : S.doorHalf;
    $('shutterDoorState').className = isLocked ? 'safe' : '';
    $('shutterBoltState').textContent = isLocked ? S.boltLocked : S.boltOpen;
    $('shutterBoltState').className = isLocked ? 'safe' : '';
    $('shutterPowerState').textContent = isClimax ? S.powerCut : S.powerOk;
    $('shutterPowerState').className = isClimax ? 'danger' : '';

    $('btnLockShutter').textContent = isLocked ? S.btnLocked : S.btnLock;
    $('btnDestroyDrive').textContent = S.btnDestroy;
    $('btnOpenShutter').textContent = S.btnOpen;
    $('btnDestroyDrive').classList.toggle('hidden', !isClimax);
    $('btnOpenShutter').classList.toggle('hidden', !isClimax);

    const voiceBox = $('shutterVoiceBox');
    if (isClimax) {
      voiceBox.innerHTML = '<div><strong>' + escapeHtml(S.intruderHead) + '</strong></div>' +
        '<div>' + escapeHtml(S.intruderLine) + '</div>';
      voiceBox.classList.remove('hidden');
    } else {
      voiceBox.classList.add('hidden');
    }

    renderShutterLogs();
    renderTaskbar();
  }

  function renderShutterLogs() {
    const S = I().SHUTTER_CLUES_END;
    const box = $('shutterLog');
    box.innerHTML = '';
    state.shutterLogs.forEach(function (entry) {
      const div = document.createElement('div');
      if (entry.kind === 'i18n') {
        div.textContent = t(entry.key);
      } else if (entry.kind === 'alert1') {
        div.textContent = S.logAlert1 + ' ' + (S[entry.reasonKey] || '');
      } else if (entry.kind === 'locked') {
        div.textContent = '[' + (entry.clock || state.clock) + '] ' + S.logLocked;
      } else {
        div.textContent = entry.text || '';
      }
      box.appendChild(div);
    });
    box.scrollTop = box.scrollHeight;
  }

  /* -------------------- XP Window Manager -------------------- */
  function focusWindow(winId) {
    const win = $(winId);
    if (!win || win.classList.contains('hidden')) return;
    document.querySelectorAll('.xp-win').forEach(function (w) {
      w.classList.add('inactive');
    });
    state.zTop += 1;
    win.style.zIndex = state.zTop;
    win.classList.remove('inactive');
    state.activeWinId = winId;
    renderTaskbar();
  }

  function openWindow(winId) {
    const win = $(winId);
    if (!win) return;
    win.classList.remove('hidden');
    state.openWins.add(winId);
    focusWindow(winId);
    renderTaskbar();
  }

  function minimizeWindow(winId) {
    const win = $(winId);
    if (!win) return;
    win.classList.add('hidden');
    if (state.activeWinId === winId) state.activeWinId = null;
    renderTaskbar();
  }

  function closeWindow(winId) {
    const win = $(winId);
    if (!win) return;
    win.classList.add('hidden');
    win.classList.remove('maximized');
    state.openWins.delete(winId);
    if (state.activeWinId === winId) state.activeWinId = null;
    renderTaskbar();
  }

  function toggleMaxWindow(winId) {
    const win = $(winId);
    if (!win) return;
    win.classList.toggle('maximized');
    focusWindow(winId);
  }

  function renderTaskbar() {
    const container = $('taskbarTabs');
    container.innerHTML = '';
    state.openWins.forEach(function (winId) {
      const win = $(winId);
      if (!win) return;
      const btn = document.createElement('button');
      const isVisible = !win.classList.contains('hidden');
      const isActive = isVisible && state.activeWinId === winId;
      const hasQQAlert = (winId === 'winQQMain' || winId === 'winQQ') && getTotalUnreadQQ() > 0 && !isActive;

      btn.className = 'tb-tab' + (isActive ? ' active' : '') + (hasQQAlert ? ' flashing' : '');
      const iconSrc = win.getAttribute('data-icon') || 'assets/icons/info-xp.svg';
      const titleText = win.querySelector('.tb-text') ? win.querySelector('.tb-text').textContent : win.getAttribute('data-title');

      btn.innerHTML = '<img src="' + iconSrc + '" alt=""><span>' + escapeHtml(titleText) + '</span>';
      btn.addEventListener('click', function () {
        window.SZAudio.playClick();
        if (isActive) {
          minimizeWindow(winId);
        } else {
          openWindow(winId);
        }
      });
      container.appendChild(btn);
    });

    const totalUnread = getTotalUnreadQQ();
    $('trayQQDot').classList.toggle('hidden', totalUnread === 0);
  }

  /* Window Dragging */
  function setupWindowDragging() {
    let dragWin = null;
    let offsetX = 0;
    let offsetY = 0;

    document.querySelectorAll('.xp-titlebar[data-drag]').forEach(function (bar) {
      bar.addEventListener('mousedown', function (e) {
        if (e.target.closest('.win-btn')) return;
        const winId = bar.getAttribute('data-drag');
        const win = $(winId);
        if (!win) return;
        focusWindow(winId);
        if (win.classList.contains('maximized')) return;
        const rect = win.getBoundingClientRect();
        win.style.right = 'auto';
        win.style.left = rect.left + 'px';
        win.style.top = rect.top + 'px';
        dragWin = win;
        offsetX = e.clientX - rect.left;
        offsetY = e.clientY - rect.top;
      });
    });

    window.addEventListener('mousemove', function (e) {
      if (!dragWin) return;
      const maxX = Math.max(40, window.innerWidth - 120);
      const maxY = Math.max(40, window.innerHeight - 66);
      const nx = Math.max(-40, Math.min(maxX, e.clientX - offsetX));
      const ny = Math.max(0, Math.min(maxY, e.clientY - offsetY));
      dragWin.style.left = nx + 'px';
      dragWin.style.top = ny + 'px';
    });

    window.addEventListener('mouseup', function () {
      dragWin = null;
    });
  }

  /* -------------------- XP Modal Dialog Helper -------------------- */
  function showXpModal(opts) {
    $('dlgIcon').src = opts.icon || 'assets/icons/info-xp.svg';
    $('dlgTitle').textContent = opts.title || I().UI_COMMON.sysPrompt;
    $('dlgBody').innerHTML = opts.bodyHtml || '';
    const footer = $('dlgFooter');
    footer.innerHTML = '';

    (opts.buttons || [{ label: I().UI_COMMON.ok, onClick: closeXpModal }]).forEach(function (b) {
      const btn = document.createElement('button');
      btn.className = 'xp-btn';
      btn.textContent = b.label;
      btn.addEventListener('click', function () {
        if (b.onClick) b.onClick();
      });
      footer.appendChild(btn);
    });

    $('xpModalLayer').classList.remove('hidden');
  }

  function closeXpModal() {
    $('xpModalLayer').classList.add('hidden');
  }

  /* -------------------- 1. QQ 2007 SYSTEM -------------------- */
  function getTotalUnreadQQ() {
    return Object.values(state.unreadQQ).reduce(function (a, b) { return a + (b || 0); }, 0);
  }

  function resolveQQMessage(m) {
    const contacts = window.SZStory.getQQContacts();
    const Q = I().QQ_UI;

    if (m.kind === 'init') {
      const c = contacts[m.cid];
      const orig = c && c.initialMsgs[m.idx];
      return {
        from: m.from,
        time: m.time,
        text: orig ? orig.text : '',
        link: orig && orig.link ? orig.link : null
      };
    }
    if (m.kind === 'reply_self') {
      const c = contacts[m.cid];
      const rep = c && c.replies.find(function (r) { return r.id === m.replyId; });
      return { from: 'self', time: m.time, text: rep ? rep.text : '' };
    }
    if (m.kind === 'reply_other') {
      const c = contacts[m.cid];
      const rep = c && c.replies.find(function (r) { return r.id === m.replyId; });
      return { from: 'other', time: m.time, text: rep ? rep.response : '', link: rep ? rep.link : null };
    }
    if (m.kind === 'act2') {
      return {
        from: 'other',
        time: m.time,
        urgent: true,
        text: Q.act2Baoan,
        link: { label: Q.act2Link, action: 'shutter', target: '' }
      };
    }
    if (m.kind === 'act3') {
      return {
        from: 'other',
        time: m.time,
        urgent: true,
        text: Q.act3Baoan,
        link: { label: Q.act3Link, action: 'ie', target: 'http://jubao.jinjiang-ga.gov.cn/' }
      };
    }
    if (m.kind === 'i18n_sys') {
      return { from: 'sys', time: m.time, text: t(m.key) };
    }
    if (m.kind === 'i18n_other') {
      return { from: 'other', time: m.time, text: t(m.key) };
    }
    if (m.kind === 'shared') {
      const c = contacts[m.cid];
      return {
        from: 'sys',
        time: m.time,
        text: Q.sharedPrefix,
        link: c ? c.sharedFile : null
      };
    }
    return { from: m.from, time: m.time, text: m.text || '', urgent: m.urgent, link: m.link || null };
  }

  function renderQQBuddyList() {
    const filter = ($('qqBuddyFilter').value || '').trim().toLowerCase();
    const list = $('qqBuddyList');
    list.innerHTML = '';

    const contacts = window.SZStory.getQQContacts();
    const groupKeys = ['colleagues', 'archive'];

    groupKeys.forEach(function (gKey) {
      const members = Object.values(contacts).filter(function (c) {
        if (c.groupKey !== gKey) return false;
        if (!filter) return true;
        return c.name.toLowerCase().includes(filter) || c.sig.toLowerCase().includes(filter);
      });
      if (!members.length) return;

      const onlineCount = members.filter(function (m) { return m.online; }).length;
      const gHead = document.createElement('div');
      gHead.className = 'qq-group-head';
      gHead.textContent = members[0].group + ' (' + onlineCount + '/' + members.length + ')';
      list.appendChild(gHead);

      members.forEach(function (c) {
        const unread = state.unreadQQ[c.id] || 0;
        const btn = document.createElement('button');
        btn.className = 'qq-buddy-item' + (c.online ? '' : ' offline') + (unread > 0 ? ' has-unread' : '');
        btn.setAttribute('data-qq-id', c.id);
        btn.innerHTML = '<img src="' + c.avatar + '" alt="" class="qq-buddy-av">' +
          '<div class="qq-buddy-meta">' +
          '  <div class="qq-buddy-top"><span class="qq-buddy-name">' + escapeHtml(c.name) + '</span>' +
          (unread > 0 ? '<span class="qq-unread-badge">' + unread + '</span>' : '') +
          '  </div>' +
          '  <div class="qq-buddy-sig">' + escapeHtml(c.sig) + '</div>' +
          '</div>';
        btn.addEventListener('click', function () {
          window.SZAudio.playClick();
          openQQChat(c.id);
        });
        list.appendChild(btn);
      });
    });
    renderTaskbar();
  }

  function syncQQChatHeader() {
    const contacts = window.SZStory.getQQContacts();
    const c = contacts[state.activeQQContact];
    if (!c) return;
    const Q = I().QQ_UI;

    $('qqChatTitle').textContent = Q.chatTitlePrefix + c.name + Q.chatTitleSuffix;
    $('qqChatAvatar').src = c.avatar;
    $('qqChatName').textContent = c.name;
    $('qqChatUid').textContent = '(' + c.uid + ')';
    $('qqChatState').textContent = c.online ? Q.stateOnline : Q.stateOffline;
    $('qqChatState').className = 'qq-state-pill ' + (c.online ? 'online' : 'offline');
    $('qqChatSig').textContent = c.sig;
  }

  function openQQChat(contactId) {
    const contacts = window.SZStory.getQQContacts();
    if (!contacts[contactId]) return;
    state.activeQQContact = contactId;
    state.unreadQQ[contactId] = 0;

    syncQQChatHeader();
    renderQQMessages();
    renderQQQuickReplies();
    renderQQHistory(contactId);
    renderQQBuddyList();
    openWindow('winQQ');
  }

  function pushQQMessage(contactId, msgObj) {
    if (!state.qqLogs[contactId]) state.qqLogs[contactId] = [];
    state.qqLogs[contactId].push(msgObj);

    const chatVisible = !$('winQQ').classList.contains('hidden') && state.activeQQContact === contactId;
    if (chatVisible) {
      renderQQMessages();
    } else if (msgObj.from !== 'self') {
      state.unreadQQ[contactId] = (state.unreadQQ[contactId] || 0) + 1;
    }

    if (msgObj.from !== 'self') {
      window.SZAudio.playQqMsg();
      const resolved = resolveQQMessage(msgObj);
      const c = window.SZStory.getQQContacts()[contactId];
      if (resolved.urgent && c) {
        showToast(I().QQ_UI.urgentToastPrefix + c.name, resolved.text.slice(0, 64) + '...', true);
      }
    }
    renderQQBuddyList();
  }

  function renderQQMessages() {
    const cid = state.activeQQContact;
    const c = window.SZStory.getQQContacts()[cid];
    if (!c) return;
    const Q = I().QQ_UI;
    const msgs = state.qqLogs[cid] || [];
    const box = $('qqMessages');
    box.innerHTML = '';

    msgs.forEach(function (rawMsg) {
      const m = resolveQQMessage(rawMsg);
      const wrap = document.createElement('div');
      const cls = m.from === 'self' ? 'from-self' : (m.from === 'sys' ? 'from-sys' : 'from-other');
      wrap.className = 'qq-msg ' + cls + (m.urgent ? ' qq-msg-urgent' : '');

      const senderLabel = m.from === 'self' ? Q.selfName : (m.from === 'sys' ? Q.sysSender : c.name);
      const meta = document.createElement('div');
      meta.className = 'qq-msg-meta';
      meta.textContent = senderLabel + '  ' + (m.time || state.clock);
      wrap.appendChild(meta);

      const textEl = document.createElement('div');
      textEl.className = 'qq-msg-text';
      textEl.textContent = m.text;
      if (m.link) {
        const br = document.createElement('br');
        const linkBtn = document.createElement('button');
        linkBtn.className = 'qq-inline-link';
        linkBtn.textContent = '[' + m.link.label + ']';
        linkBtn.addEventListener('click', function () {
          handleAppAction(m.link.action, m.link.target);
        });
        textEl.appendChild(br);
        textEl.appendChild(linkBtn);
      }
      wrap.appendChild(textEl);
      box.appendChild(wrap);
    });
    box.scrollTop = box.scrollHeight;
  }

  function renderQQQuickReplies() {
    const cid = state.activeQQContact;
    const c = window.SZStory.getQQContacts()[cid];
    if (!c) return;
    const Q = I().QQ_UI;
    const bar = $('qqQuickReplies');
    bar.innerHTML = '';

    if (!c.online) {
      const note = document.createElement('span');
      note.style.fontSize = '11px';
      note.style.color = '#666';
      note.textContent = Q.offlineNote;
      bar.appendChild(note);
      return;
    }

    const available = c.replies.filter(function (r) { return !state.qqUsedReplies[r.id]; });
    if (!available.length) {
      const note = document.createElement('span');
      note.style.fontSize = '11px';
      note.style.color = '#556';
      note.textContent = Q.freeTextNote;
      bar.appendChild(note);
      return;
    }

    available.forEach(function (r) {
      const btn = document.createElement('button');
      btn.className = 'qq-reply-chip';
      btn.textContent = r.text;
      btn.addEventListener('click', function () {
        state.qqUsedReplies[r.id] = true;
        pushQQMessage(cid, { kind: 'reply_self', cid: cid, replyId: r.id, from: 'self', time: state.clock });
        setTimeout(function () {
          pushQQMessage(cid, { kind: 'reply_other', cid: cid, replyId: r.id, from: 'other', time: state.clock });
          if (r.clueId) discoverClue(r.clueId);
        }, 380);
        renderQQQuickReplies();
      });
      bar.appendChild(btn);
    });
  }

  function renderQQHistory(contactId) {
    const c = window.SZStory.getQQContacts()[contactId];
    if (!c) return;
    const body = $('qqHistoryBody');
    body.innerHTML = '';
    c.history.forEach(function (h) {
      const div = document.createElement('div');
      div.className = 'qq-hist-entry';
      div.innerHTML = '<div style="color:#1b5299;font-weight:700;">' + escapeHtml(h.who) + '</div>' +
        '<div style="color:#778;font-size:10px;margin-bottom:2px;">' + escapeHtml(h.date) + '</div>' +
        '<div>' + escapeHtml(h.text) + '</div>';
      body.appendChild(div);
    });
  }

  function sendFreeTextQQ() {
    const inp = $('qqInput');
    const txt = inp.value.trim();
    if (!txt) return;
    inp.value = '';
    const cid = state.activeQQContact;
    const c = window.SZStory.getQQContacts()[cid];
    if (!c) return;

    pushQQMessage(cid, { kind: 'raw', from: 'self', time: state.clock, text: txt });

    if (!c.online) {
      setTimeout(function () {
        pushQQMessage(cid, { kind: 'i18n_sys', from: 'sys', time: state.clock, key: 'QQ_UI.offlineFail' });
      }, 260);
      return;
    }

    const low = txt.toLowerCase();
    let replyKey = 'QQ_UI.freeFallback';
    if (cid === 'laochen') {
      if (txt.includes('坏道') || txt.includes('0714') || txt.includes('命令') || low.includes('bad') || low.includes('sector') || low.includes('cmd') || low.includes('recover')) {
        replyKey = 'QQ_UI.laochenBad';
      } else if (txt.includes('密码') || txt.includes('0319') || low.includes('pass') || low.includes('code') || low.includes('cipher')) {
        replyKey = 'QQ_UI.laochenPwd';
      } else {
        replyKey = 'QQ_UI.laochenOther';
      }
    } else if (cid === 'baoan_li') {
      if (txt.includes('报警') || txt.includes('公安') || txt.includes('救') || low.includes('police') || low.includes('psb') || low.includes('help') || low.includes('110')) {
        replyKey = 'QQ_UI.baoanPolice';
      } else {
        replyKey = 'QQ_UI.baoanOther';
      }
    } else if (cid === 'dianzhang') {
      replyKey = 'QQ_UI.dianzhangOther';
    }

    setTimeout(function () {
      pushQQMessage(cid, { kind: 'i18n_other', from: 'other', time: state.clock, key: replyKey });
    }, 420);
  }

  /* -------------------- 2. WINDOWS EXPLORER & VIRTUAL FS -------------------- */
  function getFolderEntries(path) {
    const docs = window.SZStory.getDocuments();
    const E = I().EXPLORER.items;
    const photos = window.SZStory.getPhotos();
    const audios = window.SZStory.getAudioTracks();
    const isEn = window.SZI18n.isEn();

    switch (path) {
      case 'ROOT':
        return [
          { id: 'C', name: E.C_name, sub: E.C_sub, icon: 'assets/icons/drive-hdd.svg', type: 'dir', target: 'C', detail: E.C_det },
          { id: 'D', name: E.D_name, sub: E.D_sub, icon: 'assets/icons/drive-hdd.svg', type: 'dir', target: 'D', detail: E.D_det },
          { id: 'F', name: E.F_name, sub: E.F_sub, subClass: 'bad-sub', icon: 'assets/icons/hdd-bad.svg', type: 'dir', target: 'F', detail: E.F_det },
          { id: 'RECYCLE', name: I().DESKTOP.recycleBin, sub: (2 - state.restoredRecycle.length) + ' ' + E.REC_sub_suffix, icon: 'assets/icons/recycle-bin.svg', type: 'dir', target: 'RECYCLE', detail: E.REC_det }
        ];

      case 'C': {
        const items = [
          { id: 'C_SOP', name: docs.C_SOP.name, sub: isEn ? 'Text Document · 2 KB' : '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'C_SOP', detail: isEn ? 'Old Chen\'s guide to CMD bad-sector scanning and recover.' : '老陈整理的 CMD 坏道扫描与 recover 工具说明。' },
          { id: 'C_ORDER', name: docs.C_ORDER.name, sub: isEn ? 'Text Document · 2 KB' : '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'C_ORDER', detail: isEn ? '2007-07-14 night-shift intake log including the 23:08 cash order.' : '2007-07-14 夜班接单流水，含 23:08 神秘现金单。' }
        ];
        state.restoredRecycle.forEach(function (rid) {
          const d = docs[rid];
          if (d) {
            items.push({ id: rid, name: E.restoredTag + d.name, sub: E.restoredSub, icon: 'assets/icons/file-txt.svg', type: 'doc', target: rid, detail: E.restoredDet });
          }
        });
        return items;
      }

      case 'D':
        return [
          { id: 'D_ARCHIVE', name: docs.D_ARCHIVE.name, sub: isEn ? 'Text Document · 2 KB' : '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'D_ARCHIVE', detail: isEn ? 'Records Gu Ming\'s rushed 2005-03-18 drive purchase and bad-sector inquiry.' : '记录顾明 2005-03-18 紧急购盘与询问坏道隐藏术的经过。' },
          { id: 'D_SHUTTER', name: docs.D_SHUTTER.name, sub: isEn ? 'Text Document · 1 KB' : '文本文档 · 1 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'D_SHUTTER', detail: isEn ? 'Xinghuo Hall B night-shift roller shutter and emergency lockdown rules.' : '星火电脑城 B 区夜间卷帘门反锁与应急处置说明。' }
        ];

      case 'F': {
        const fItems = [
          { id: 'F_PORTRAITS', name: E.F_PORTRAITS_name, sub: E.F_PORTRAITS_sub, icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_PORTRAITS', detail: E.F_PORTRAITS_det },
          { id: 'F_RAW', name: E.F_RAW_name, sub: E.F_RAW_sub, icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_RAW', detail: E.F_RAW_det },
          { id: 'F_AUDIO', name: E.F_AUDIO_name, sub: E.F_AUDIO_sub, icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_AUDIO', detail: E.F_AUDIO_det },
          { id: 'F_ENC', name: E.F_ENC_name, sub: state.decryptedLedger ? E.F_ENC_sub_open : E.F_ENC_sub_lock, icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_ENC', detail: E.F_ENC_det }
        ];
        if (state.recovered0714) {
          fItems.push({
            id: 'F_RECOVERED',
            name: E.F_REC_name,
            sub: E.F_REC_sub,
            subClass: 'bad-sub',
            icon: 'assets/icons/hdd-bad.svg',
            type: 'dir',
            target: 'F_RECOVERED',
            detail: E.F_REC_det
          });
        }
        return fItems;
      }

      case 'F_PORTRAITS':
        return [
          { id: 'p01', name: 'studio-portrait-01.jpg', sub: photos[0].label, icon: 'assets/icons/file-img.svg', type: 'photo', target: 'portrait01', detail: photos[0].exif },
          { id: 'F_SUMMARY', name: docs.F_SUMMARY.name, sub: isEn ? 'Text Document · 2 KB' : '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'F_SUMMARY', detail: isEn ? 'Gu Ming\'s notes on the eerie 7-day pattern behind Fushoutang\'s rush portraits.' : '顾明记录四单福寿堂加急遗照的七日死亡规律。' }
        ];

      case 'F_RAW':
        return [
          { id: 'p04', name: 'studio-order04-raw.jpg', sub: photos[1].label, icon: 'assets/icons/photo-neg.svg', type: 'photo', target: 'order04', detail: photos[1].exif },
          { id: 'prc', name: 'fushoutang-receipt-scan.jpg', sub: photos[2].label, icon: 'assets/icons/file-img.svg', type: 'photo', target: 'receipt0047', detail: photos[2].exif },
          { id: 'pdk', name: 'guming-desk-2005.jpg', sub: photos[3].label, icon: 'assets/icons/file-img.svg', type: 'photo', target: 'desk2005', detail: photos[3].exif }
        ];

      case 'F_AUDIO':
        return [
          { id: 'aud1', name: audios[1].title, sub: isEn ? 'MP3 Audio · 00:28' : 'MP3 音频 · 00:28', icon: 'assets/icons/file-audio.svg', type: 'audio', target: 'memo01', detail: isEn ? 'Opens in TTPlayer to play Gu Ming\'s 2005-03-12 Chinese voice memo with synced subtitles.' : '点击将在千千静听中播放顾明 2005-03-12 真实中文语音备忘。' }
        ];

      case 'F_ENC': {
        const list = [
          {
            id: 'enc_vol',
            name: E.enc_name,
            sub: state.decryptedLedger ? E.enc_sub_open : E.enc_sub_lock,
            icon: 'assets/icons/file-lock.svg',
            type: 'enc',
            target: 'F_LEDGER',
            detail: state.decryptedLedger ? E.enc_det_open : E.enc_det_lock
          }
        ];
        if (state.decryptedLedger) {
          list.push({
            id: 'F_LEDGER',
            name: docs.F_LEDGER.name,
            sub: isEn ? 'Decrypted Evidence · 3 KB' : '已解密证据文本 · 3 KB',
            subClass: 'bad-sub',
            icon: 'assets/icons/file-txt.svg',
            type: 'doc',
            target: 'F_LEDGER',
            detail: isEn ? 'Core Fushoutang fraud ledger with case code JJ-2005-0319-FS and Sector 0714 alert.' : '福寿堂骗保害命核心台账，含证据编号 JJ-2005-0319-FS 及坏道 0714 提示！'
          });
        }
        return list;
      }

      case 'F_RECOVERED':
        return [
          { id: 'aud2', name: audios[2].title, sub: isEn ? 'MP3 Audio · 00:33 [Salvaged]' : 'MP3 音频 · 00:33 [坏道抢救]', subClass: 'bad-sub', icon: 'assets/icons/file-audio.svg', type: 'audio', target: 'memolast', detail: isEn ? 'Gu Ming\'s desperate final recording from 2005-03-19 before they pried his shutter.' : '顾明 2005-03-19 凌晨遇险前录制的最后紧急语音遗言！' },
          { id: 'pshut', name: 'shop-shutter-0714.jpg', sub: 'JPEG · 2007/07/14 23:04 [!]', subClass: 'bad-sub', icon: 'assets/icons/photo-neg.svg', type: 'photo', target: 'shutter0714', detail: photos[4].exif }
        ];

      case 'RECYCLE': {
        const recItems = [];
        if (!state.restoredRecycle.includes('R_WARN')) {
          recItems.push({ id: 'R_WARN', name: docs.R_WARN.name, sub: (isEn ? 'Deleted · ' : '已删除 · ') + '2007-06-28', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'R_WARN', detail: isEn ? 'Handover warning left by previous technician Xiao Zhao.' : '上任技术员小赵留下的离职警示草稿。' });
        }
        if (!state.restoredRecycle.includes('R_FLYER')) {
          recItems.push({ id: 'R_FLYER', name: docs.R_FLYER.name, sub: (isEn ? 'Deleted · ' : '已删除 · ') + '2007-07-13', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'R_FLYER', detail: isEn ? 'Fushoutang flyer swept up in the Hall B corridor with Yellow Pages URL.' : '走廊扫到的福寿堂传单，附带 2007 黄页网址。' });
        }
        return recItems;
      }

      default:
        return [];
    }
  }

  const PATH_PARENTS = {
    C: 'ROOT', D: 'ROOT', F: 'ROOT', RECYCLE: 'ROOT',
    F_PORTRAITS: 'F', F_RAW: 'F', F_AUDIO: 'F', F_ENC: 'F', F_RECOVERED: 'F'
  };

  function navigateExplorer(path, skipHistory) {
    if (!skipHistory && state.expPath !== path) {
      state.expBackStack.push(state.expPath);
      state.expFwdStack = [];
    }
    state.expPath = path;
    state.expSelected = null;

    const E = I().EXPLORER;
    const label = E.paths[path] || path;
    $('expAddressInput').value = label;
    $('expTitleText').textContent = label;
    $('expTitleIcon').src = path === 'RECYCLE'
      ? 'assets/icons/recycle-bin.svg'
      : (path.startsWith('F') ? 'assets/icons/hdd-bad.svg' : 'assets/icons/my-computer.svg');

    $('expBack').disabled = state.expBackStack.length === 0;
    $('expFwd').disabled = state.expFwdStack.length === 0;
    $('expUp').disabled = !PATH_PARENTS[path];
    $('expDetailBox').textContent = E.sideDetailEmpty;

    const banner = $('expBanner');
    if (path === 'F') {
      banner.classList.remove('hidden');
      banner.innerHTML = state.recovered0714
        ? '<span>' + escapeHtml(E.bannerFRecovered) + '</span>'
        : '<span>' + escapeHtml(E.bannerFNormal) + '</span><button class="xp-btn xp-btn-xs" id="expBannerCmdBtn">' + escapeHtml(E.bannerOpenCmd) + '</button>';
      const bBtn = $('expBannerCmdBtn');
      if (bBtn) bBtn.addEventListener('click', function () { openWindow('winCmd'); });
    } else if (path === 'RECYCLE') {
      banner.classList.remove('hidden');
      const rem = 2 - state.restoredRecycle.length;
      banner.innerHTML = rem > 0
        ? '<span>' + escapeHtml(E.bannerRecHas) + '</span><button class="xp-btn xp-btn-xs" id="expRestoreAllBtn">' + escapeHtml(E.bannerRestoreAll) + '</button>'
        : '<span>' + escapeHtml(E.bannerRecEmpty) + '</span>';
      const rBtn = $('expRestoreAllBtn');
      if (rBtn) {
        rBtn.addEventListener('click', function () {
          ['R_WARN', 'R_FLYER'].forEach(function (rid) {
            if (!state.restoredRecycle.includes(rid)) state.restoredRecycle.push(rid);
          });
          window.SZAudio.playSuccess();
          showToast(E.restoredAllToastTitle, E.restoredAllToastMsg);
          navigateExplorer('RECYCLE', true);
          saveProgress();
        });
      }
    } else {
      banner.classList.add('hidden');
    }

    const items = getFolderEntries(path);
    const grid = $('expGrid');
    grid.className = 'exp-grid' + (state.expListMode ? ' list-mode' : '');
    grid.innerHTML = '';

    if (!items.length) {
      grid.innerHTML = '<div style="color:#666; padding:16px;">' + escapeHtml(E.emptyFolder) + '</div>';
    } else {
      items.forEach(function (item) {
        const el = document.createElement('button');
        el.className = 'exp-item';
        el.setAttribute('data-item-id', item.id);
        el.innerHTML = '<img src="' + item.icon + '" alt="">' +
          '<div class="exp-item-info">' +
          '  <div class="exp-item-name">' + escapeHtml(item.name) + '</div>' +
          '  <div class="exp-item-sub ' + (item.subClass || '') + '">' + escapeHtml(item.sub) + '</div>' +
          '</div>';

        el.addEventListener('click', function () {
          window.SZAudio.playClick();
          grid.querySelectorAll('.exp-item').forEach(function (x) { x.classList.remove('selected'); });
          el.classList.add('selected');
          state.expSelected = item;
          $('expDetailBox').innerHTML = '<strong>' + escapeHtml(item.name) + '</strong><br><span style="color:#445;">' + escapeHtml(item.sub) + '</span><p style="margin-top:6px;">' + escapeHtml(item.detail) + '</p>' +
            '<div style="margin-top:8px;"><button class="xp-btn xp-btn-xs" id="expSideOpenBtn">' + escapeHtml(E.sideOpen) + '</button>' +
            (path === 'RECYCLE' ? ' <button class="xp-btn xp-btn-xs" id="expSideRestoreBtn">' + escapeHtml(E.sideRestore) + '</button>' : '') + '</div>';

          $('expSideOpenBtn').addEventListener('click', function () { openExplorerItem(item); });
          const sr = $('expSideRestoreBtn');
          if (sr) {
            sr.addEventListener('click', function () {
              if (!state.restoredRecycle.includes(item.id)) {
                state.restoredRecycle.push(item.id);
                window.SZAudio.playSuccess();
                showToast(E.restoredToastTitle, item.name + ' -> ' + E.paths.C);
                navigateExplorer('RECYCLE', true);
                saveProgress();
              }
            });
          }
        });

        el.addEventListener('dblclick', function () {
          openExplorerItem(item);
        });

        grid.appendChild(el);
      });
    }

    $('expStatusLeft').textContent = items.length + ' ' + I().UI_COMMON.objects;
    $('expStatusRight').textContent = label;
    renderTaskbar();
  }

  function openExplorerItem(item) {
    if (!item) return;
    if (item.type === 'dir') {
      navigateExplorer(item.target);
    } else if (item.type === 'doc') {
      openNotepadDoc(item.target);
    } else if (item.type === 'photo') {
      openPhotoViewer(item.target);
    } else if (item.type === 'audio') {
      openPlayerTrack(item.target);
    } else if (item.type === 'enc') {
      if (state.decryptedLedger) {
        openNotepadDoc('F_LEDGER');
      } else {
        openDecryptDialog();
      }
    }
  }

  function openDecryptDialog() {
    const E = I().EXPLORER;
    showXpModal({
      icon: 'assets/icons/file-lock.svg',
      title: E.decryptTitle,
      bodyHtml: '<div class="dlg-row">' +
        '<img src="assets/icons/file-lock.svg" alt="" class="dlg-big-icon">' +
        '<div><div>' + escapeHtml(E.decryptDesc) + '</div>' +
        '<input type="password" id="encPwdInput" class="dlg-input" maxlength="8" placeholder="' + escapeHtml(E.decryptPh) + '" autocomplete="off">' +
        '<div id="encPwdErr" class="dlg-error hidden">' + escapeHtml(E.decryptErr) + '</div></div></div>',
      buttons: [
        {
          label: E.decryptBtn,
          onClick: function () {
            const val = ($('encPwdInput').value || '').trim();
            if (val === '0319') {
              closeXpModal();
              state.decryptedLedger = true;
              window.SZAudio.playSuccess();
              discoverClue('decrypt_ledger');
              unlockAchievement('ACH_CIPHER_0319');
              if (state.expPath === 'F_ENC') navigateExplorer('F_ENC', true);
              openNotepadDoc('F_LEDGER');
              setTimeout(function () {
                triggerAct3Climax('reasonLedger');
              }, 900);
            } else {
              window.SZAudio.playXpWarn();
              $('encPwdErr').classList.remove('hidden');
            }
          }
        },
        { label: I().UI_COMMON.cancel, onClick: closeXpModal }
      ]
    });
    setTimeout(function () {
      const inp = $('encPwdInput');
      if (inp) {
        inp.focus();
        inp.addEventListener('keydown', function (e) {
          if (e.key === 'Enter') {
            $('dlgFooter').querySelector('button').click();
          }
        });
      }
    }, 30);
  }

  /* -------------------- 3. NOTEPAD -------------------- */
  function openNotepadDoc(docId) {
    const d = window.SZStory.getDocuments()[docId];
    if (!d) return;
    state.notepadMode = { type: 'doc', docId: docId };
    $('npTitleText').textContent = d.title;
    $('npContent').textContent = d.content;
    $('npStatusLeft').textContent = I().VIEWER_PLAYER_NP_IE.npArchivePrefix + d.name;
    const lines = d.content.split('\n').length;
    $('npStatusRight').textContent = lines + ' ' + I().UI_COMMON.lines;
    openWindow('winNotepad');
  }

  function openNotepadSource(title, sourceCode, pageUrl) {
    state.notepadMode = { type: 'source', pageUrl: pageUrl || state.ieUrl };
    $('npTitleText').textContent = title + I().VIEWER_PLAYER_NP_IE.npSourceSuffix;
    $('npContent').textContent = sourceCode;
    $('npStatusLeft').textContent = I().VIEWER_PLAYER_NP_IE.npSourceMode;
    $('npStatusRight').textContent = sourceCode.split('\n').length + ' ' + I().UI_COMMON.lines;
    openWindow('winNotepad');
  }

  function refreshNotepadLanguage() {
    if (!state.notepadMode || $('winNotepad').classList.contains('hidden')) return;
    if (state.notepadMode.type === 'doc') {
      openNotepadDoc(state.notepadMode.docId);
    } else if (state.notepadMode.type === 'source') {
      const page = window.SZPages.renderPage(state.notepadMode.pageUrl, state);
      openNotepadSource(page.title, page.source, state.notepadMode.pageUrl);
    }
  }

  /* -------------------- 4. INTERNET EXPLORER 6.0 -------------------- */
  let currentPageObj = null;

  function renderIEFavoritesMenu() {
    const drop = $('ieFavMenuDrop');
    if (!drop) return;
    drop.innerHTML = '';
    window.SZPages.getFavorites().forEach(function (f) {
      const btn = document.createElement('button');
      btn.textContent = f.title;
      btn.addEventListener('click', function () {
        navigateIE(f.url);
      });
      drop.appendChild(btn);
    });
  }

  function navigateIE(rawUrl, skipStack) {
    let url = (rawUrl || 'http://www.jinjiang-so.cn/').trim();
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      url = 'http://www.jinjiang-so.cn/search?q=' + encodeURIComponent(url);
    }

    if (!skipStack && state.ieUrl && state.ieUrl !== url) {
      state.ieBackStack.push(state.ieUrl);
      state.ieFwdStack = [];
    }
    state.ieUrl = url;
    if (!state.ieHistory.includes(url)) {
      state.ieHistory.unshift(url);
      if (state.ieHistory.length > 20) state.ieHistory.pop();
    }

    const page = window.SZPages.renderPage(url, state);
    currentPageObj = page;

    $('ieUrlInput').value = url;
    $('ieTitleText').textContent = page.title + ' - Microsoft Internet Explorer';
    $('ieViewport').innerHTML = page.html;
    $('ieViewport').scrollTop = 0;
    $('ieBack').disabled = state.ieBackStack.length === 0;
    $('ieFwd').disabled = state.ieFwdStack.length === 0;
    $('ieStatusLeft').textContent = I().UI_COMMON.done;
    $('ieStatusRight').textContent = url.includes('192.168.') ? 'Local Intranet' : 'Internet';

    bindIEPageEvents();
    renderTaskbar();
  }

  function bindIEPageEvents() {
    const vp = $('ieViewport');
    vp.querySelectorAll('[data-nav-url]').forEach(function (el) {
      el.addEventListener('click', function () {
        window.SZAudio.playClick();
        navigateIE(el.getAttribute('data-nav-url'));
      });
    });

    const sForm = vp.querySelector('#iePortalSearchForm');
    if (sForm) {
      sForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const q = (vp.querySelector('#iePortalSearchInput').value || '').trim();
        navigateIE('http://www.jinjiang-so.cn/search?q=' + encodeURIComponent(q));
      });
    }

    const pForm = vp.querySelector('#policeReportForm');
    if (pForm) {
      pForm.addEventListener('submit', function (e) {
        e.preventDefault();
        handlePoliceSubmission();
      });
    }
  }

  function openIESidepane(mode, keepOpen) {
    const pane = $('ieSidepane');
    const list = $('ieSideList');
    const isSameOpen = !pane.classList.contains('hidden') && pane.getAttribute('data-mode') === mode;
    if (isSameOpen && !keepOpen) {
      pane.classList.add('hidden');
      return;
    }
    pane.setAttribute('data-mode', mode);
    pane.classList.remove('hidden');
    list.innerHTML = '';

    if (mode === 'favorites') {
      $('ieSideTitle').textContent = I().VIEWER_PLAYER_NP_IE.ieFavPane;
      window.SZPages.getFavorites().forEach(function (f) {
        const b = document.createElement('button');
        b.className = 'ie-side-item';
        b.textContent = f.title;
        b.addEventListener('click', function () { navigateIE(f.url); });
        list.appendChild(b);
      });
    } else {
      $('ieSideTitle').textContent = I().VIEWER_PLAYER_NP_IE.ieHistPane;
      state.ieHistory.forEach(function (u) {
        const b = document.createElement('button');
        b.className = 'ie-side-item';
        b.textContent = u;
        b.addEventListener('click', function () { navigateIE(u); });
        list.appendChild(b);
      });
    }
  }

  function handlePoliceSubmission() {
    const caseCode = ($('govCaseCode').value || '').trim().toUpperCase();
    const policyCode = ($('govPolicyCode').value || '').trim().toUpperCase();
    const sectorCode = ($('govSectorCode').value || '').trim().toUpperCase();
    const fb = $('govFeedback');

    if (caseCode !== 'JJ-2005-0319-FS') {
      window.SZAudio.playXpWarn();
      fb.textContent = I().PAGES.police.errInvalid;
      fb.classList.remove('hidden');
      return;
    }

    const fullTriad = (policyCode === 'FS-2005-0419') && (sectorCode === '714-FS') && state.recovered0714;
    if (fullTriad) {
      triggerEnding('ENDING_04');
    } else {
      triggerEnding('ENDING_03');
    }
  }

  /* -------------------- 5. PHOTO VIEWER & DARKROOM EXPOSURE LAB -------------------- */
  function renderViewerTabs() {
    const bar = $('viewerPhotoSelect');
    bar.innerHTML = '';
    window.SZStory.getPhotos().forEach(function (p) {
      if (!p.unlocked) return;
      const btn = document.createElement('button');
      btn.className = 'v-tab' + (p.id === state.viewerPhotoId ? ' active' : '') + (p.urgent ? ' urgent' : '');
      btn.textContent = p.label;
      btn.setAttribute('data-photo-id', p.id);
      btn.addEventListener('click', function () {
        window.SZAudio.playClick();
        openPhotoViewer(p.id);
      });
      bar.appendChild(btn);
    });
  }

  function openPhotoViewer(photoId, preserveFilters) {
    const photos = window.SZStory.getPhotos();
    const p = photos.find(function (x) { return x.id === photoId && x.unlocked; }) || photos[0];
    state.viewerPhotoId = p.id;
    if (!preserveFilters) {
      state.viewerZoom = 1;
      state.viewerRot = 0;
      state.viewerExp = 100;
      state.viewerCont = 100;
      $('expSlider').value = 100;
      $('contSlider').value = 100;
    }

    $('viewerTitleText').textContent = p.fileName + ' - ' + I().VIEWER_PLAYER_NP_IE.viewerTitle;
    $('viewerImg').src = p.src;
    $('viewerExif').textContent = p.exif;

    if (p.inspectClueId) {
      discoverClue(p.inspectClueId);
    }

    renderViewerTabs();
    applyViewerFilter();
    openWindow('winViewer');
  }

  function applyViewerFilter() {
    const exp = Number($('expSlider').value);
    const cont = Number($('contSlider').value);
    state.viewerExp = exp;
    state.viewerCont = cont;

    $('expVal').textContent = exp + '%';
    $('contVal').textContent = cont + '%';

    const img = $('viewerImg');
    img.style.filter = 'brightness(' + (exp / 100).toFixed(2) + ') contrast(' + (cont / 100).toFixed(2) + ')';
    img.style.transform = 'scale(' + state.viewerZoom.toFixed(2) + ') rotate(' + state.viewerRot + 'deg)';

    const p = window.SZStory.getPhotos().find(function (x) { return x.id === state.viewerPhotoId; });
    const discBox = $('viewerDiscovery');
    if (p && p.hasPuzzle && exp >= 320) {
      discBox.textContent = p.revealText;
      discBox.classList.remove('hidden');

      let firstTime = false;
      if (p.id === 'order04' && !state.revealedOrder04) { state.revealedOrder04 = true; firstTime = true; }
      if (p.id === 'receipt0047' && !state.revealedReceipt) { state.revealedReceipt = true; firstTime = true; }
      if (p.id === 'shutter0714' && !state.revealedShutter) { state.revealedShutter = true; firstTime = true; }

      if (p.id === 'order04' || p.id === 'receipt0047') {
        unlockAchievement('ACH_DARKROOM_EXPOSE');
      }

      if (firstTime) {
        window.SZAudio.playRevealSting();
        discoverClue(p.revealClueId);
        if (p.id === 'shutter0714') {
          $('xpDesktop').classList.add('screen-shake');
          setTimeout(function () { $('xpDesktop').classList.remove('screen-shake'); }, 500);
          setClock('23:49');
        }
        if (state.ieUrl === 'http://jubao.jinjiang-ga.gov.cn/') {
          navigateIE('http://jubao.jinjiang-ga.gov.cn/', true);
        }
      }
    } else {
      discBox.classList.add('hidden');
    }
  }

  function cyclePhoto(delta) {
    const unlocked = window.SZStory.getPhotos().filter(function (p) { return p.unlocked; });
    const idx = unlocked.findIndex(function (p) { return p.id === state.viewerPhotoId; });
    const nextIdx = (idx + delta + unlocked.length) % unlocked.length;
    openPhotoViewer(unlocked[nextIdx].id);
  }

  /* -------------------- 6. TTPLAYER 2007 MP3 PLAYER -------------------- */
  let specAnimId = null;

  function formatSec(s) {
    const n = Math.max(0, Math.floor(s || 0));
    const mm = String(Math.floor(n / 60)).padStart(2, '0');
    const ss = String(n % 60).padStart(2, '0');
    return mm + ':' + ss;
  }

  function getActiveTrack() {
    const tracks = window.SZStory.getAudioTracks();
    return tracks.find(function (t) { return t.id === state.playerTrackId && t.unlocked; }) || tracks[0];
  }

  function renderPlaylist() {
    const box = $('ttpPlaylist');
    box.innerHTML = '';
    window.SZStory.getAudioTracks().forEach(function (t, i) {
      if (!t.unlocked) return;
      const btn = document.createElement('button');
      btn.className = 'ttp-pl-item' + (t.id === state.playerTrackId ? ' active' : '');
      btn.setAttribute('data-track-id', t.id);
      btn.innerHTML = '<span>' + (i + 1) + '. ' + escapeHtml(t.title) + '</span><span>' + formatSec(t.durationSec) + '</span>';
      btn.addEventListener('click', function () {
        openPlayerTrack(t.id);
      });
      box.appendChild(btn);
    });
  }

  function updateTranscript(track, curSec) {
    state.playerCurSec = curSec;
    let line = track.cues[0] ? track.cues[0].text : '';
    for (let i = 0; i < track.cues.length; i++) {
      if (curSec >= track.cues[i].t) line = track.cues[i].text;
    }
    $('ttpSubLine').textContent = state.playerEnded
      ? I().VIEWER_PLAYER_NP_IE.subDonePrefix + (track.cues[track.cues.length - 1] ? track.cues[track.cues.length - 1].text : '')
      : line;
  }

  function syncPlayerLanguage() {
    const track = getActiveTrack();
    if (!track) return;
    $('ttpTrackTitle').textContent = track.title;
    $('ttpPlayPause').textContent = window.SZAudio.isPlaying() ? I().VIEWER_PLAYER_NP_IE.pause : I().VIEWER_PLAYER_NP_IE.play;
    if (window.SZAudio.isPlaying() || state.playerCurSec > 0 || state.playerEnded) {
      updateTranscript(track, state.playerCurSec);
    } else {
      $('ttpSubLine').textContent = I().VIEWER_PLAYER_NP_IE.subIdle;
    }
    renderPlaylist();
  }

  function openPlayerTrack(trackId) {
    const tracks = window.SZStory.getAudioTracks();
    const track = tracks.find(function (t) { return t.id === trackId && t.unlocked; }) || tracks[0];
    state.playerTrackId = track.id;
    state.playerCurSec = 0;
    state.playerEnded = false;

    $('ttpTrackTitle').textContent = track.title;
    $('ttpTime').textContent = '00:00 / ' + formatSec(track.durationSec);
    $('ttpSeek').value = 0;
    $('ttpPlayPause').textContent = I().VIEWER_PLAYER_NP_IE.pause;
    updateTranscript(track, 0);
    renderPlaylist();
    openWindow('winPlayer');

    if (track.clueId) {
      discoverClue(track.clueId);
    }

    window.SZAudio.playTrack(
      track,
      function (cur, dur) {
        const latestTrack = getActiveTrack();
        const total = isFinite(dur) && dur > 0 ? dur : latestTrack.durationSec;
        $('ttpTime').textContent = formatSec(cur) + ' / ' + formatSec(total);
        $('ttpSeek').value = total > 0 ? ((cur / total) * 100).toFixed(1) : 0;
        updateTranscript(latestTrack, cur);
      },
      function () {
        state.playerEnded = true;
        const latestTrack = getActiveTrack();
        $('ttpPlayPause').textContent = I().VIEWER_PLAYER_NP_IE.play;
        updateTranscript(latestTrack, latestTrack.durationSec);
      }
    );
    startSpectrum();
  }

  function startSpectrum() {
    if (specAnimId) return;
    const canvas = $('ttpSpectrum');
    const c2d = canvas.getContext('2d');
    function tick() {
      c2d.fillStyle = '#0b1410';
      c2d.fillRect(0, 0, canvas.width, canvas.height);
      const active = window.SZAudio.isPlaying() && !window.SZAudio.isMuted();
      const bars = 28;
      const bw = Math.floor((canvas.width - 10) / bars);
      for (let i = 0; i < bars; i++) {
        const h = active ? (4 + Math.floor(Math.random() * 22)) : 2;
        const grad = c2d.createLinearGradient(0, canvas.height - h, 0, canvas.height);
        grad.addColorStop(0, '#a6ff78');
        grad.addColorStop(1, '#1fa654');
        c2d.fillStyle = grad;
        c2d.fillRect(5 + i * bw, canvas.height - h, bw - 3, h);
      }
      specAnimId = requestAnimationFrame(tick);
    }
    specAnimId = requestAnimationFrame(tick);
  }

  /* -------------------- 7. CMD.EXE BAD-SECTOR RECOVERY LAB -------------------- */
  function cmdPrint(text, cls) {
    const out = $('cmdOutput');
    const div = document.createElement('div');
    if (cls) div.className = cls;
    div.textContent = text;
    out.appendChild(div);
    out.scrollTop = out.scrollHeight;
    requestAnimationFrame(function () { out.scrollTop = out.scrollHeight; });
    return div;
  }

  function initCmdBanner() {
    const C = I().CMD;
    $('cmdOutput').innerHTML = '';
    $('cmdPrompt').textContent = C.prompt;
    $('cmdInput').placeholder = C.inputPh;
    cmdPrint(C.banner1);
    cmdPrint(C.banner2);
    cmdPrint(C.banner3);
    cmdPrint(C.banner4, 'cmd-line-cyan');
    cmdPrint('');
  }

  function unlockRecoveredAssets(silent) {
    state.recovered0714 = true;
    window.SZStory.setRecoveredUnlocked(true);

    renderViewerTabs();
    renderPlaylist();
    if (state.expPath === 'F' || state.expPath === 'F_RECOVERED') {
      navigateExplorer(state.expPath, true);
    }
    if (!silent) {
      discoverClue('sector_0714');
      unlockAchievement('ACH_SECTOR_0714');
      saveProgress();
    }
  }

  function ensureRecoverChipVisible() {
    const chips = $('cmdChips');
    if (!chips.querySelector('[data-cmd="recover 0714"]')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cmd-chip urgent-chip';
      btn.setAttribute('data-cmd', 'recover 0714');
      btn.textContent = 'recover 0714';
      btn.addEventListener('click', function () {
        runCmd('recover 0714');
      });
      chips.appendChild(btn);
    }
  }

  function runCmd(raw) {
    const cmdLine = (raw || '').trim();
    if (!cmdLine || state.cmdBusy) return;
    const C = I().CMD;
    const E = I().EXPLORER.items;

    state.cmdHistory.push(cmdLine);
    state.cmdHistIdx = state.cmdHistory.length;
    cmdPrint(C.prompt + cmdLine);

    const lower = cmdLine.toLowerCase().replace(/\s+/g, ' ');

    if (lower === 'cls') {
      $('cmdOutput').innerHTML = '';
      return;
    }

    if (lower === 'exit') {
      closeWindow('winCmd');
      return;
    }

    if (lower === 'help') {
      C.helpLines.forEach(function (ln, idx) {
        cmdPrint(ln, idx === 0 ? 'cmd-line-cyan' : '');
      });
      cmdPrint('');
      return;
    }

    if (lower === 'diskinfo' || lower === 'smart f:') {
      window.SZAudio.playHddSeek();
      cmdPrint('------------------------------------------------------------');
      cmdPrint(C.diskinfo[0]);
      cmdPrint(C.diskinfo[1], 'cmd-line-warn');
      cmdPrint(C.diskinfo[2]);
      cmdPrint(C.diskinfo[3], 'cmd-line-err');
      cmdPrint(C.diskinfo[4], 'cmd-line-warn');
      cmdPrint('------------------------------------------------------------');
      cmdPrint(C.diskinfo[5], 'cmd-line-cyan');
      cmdPrint('');
      return;
    }

    if (lower === 'chkdsk f:' || lower === 'chkdsk') {
      window.SZAudio.playHddSeek();
      cmdPrint(C.chkdsk[0]);
      cmdPrint(C.chkdsk[1]);
      cmdPrint(C.chkdsk[2]);
      cmdPrint(C.chkdsk[3], 'cmd-line-warn');
      cmdPrint(C.chkdsk[4], 'cmd-line-cyan');
      cmdPrint('');
      return;
    }

    if (lower === 'scanbad f:' || lower === 'scanbad') {
      state.cmdBusy = true;
      window.SZAudio.playHddSeek();
      const prog = cmdPrint(C.scanProg + ' [----------] 0%', 'cmd-line-cyan');
      let step = 0;
      const timer = setInterval(function () {
        step += 2;
        const filled = '█'.repeat(step);
        const empty = '-'.repeat(10 - step);
        prog.textContent = I().CMD.scanProg + ' [' + filled + empty + '] ' + (step * 10) + '%';
        if (step >= 10) {
          clearInterval(timer);
          state.cmdBusy = false;
          state.scanbadDone = true;
          const CC = I().CMD;
          cmdPrint(CC.scanDone1, 'cmd-line-ok');
          cmdPrint(CC.scanDone2, 'cmd-line-warn');
          cmdPrint(CC.scanDone3);
          cmdPrint(CC.scanDone4, 'cmd-line-err');
          cmdPrint(CC.scanDone5, 'cmd-line-ok');
          cmdPrint('');
          ensureRecoverChipVisible();
        }
      }, 110);
      return;
    }

    if (lower === 'recover 0714') {
      if (state.recovered0714) {
        cmdPrint(C.recAlready, 'cmd-line-ok');
        cmdPrint('');
        return;
      }
      state.cmdBusy = true;
      window.SZAudio.playHddSeek();
      cmdPrint(C.recStart, 'cmd-line-warn');
      const prog = cmdPrint(C.recProg + ' [----------] 0%', 'cmd-line-cyan');
      let step = 0;
      const timer = setInterval(function () {
        step += 2;
        const filled = '█'.repeat(step);
        const empty = '-'.repeat(10 - step);
        prog.textContent = I().CMD.recProg + ' [' + filled + empty + '] ' + (step * 10) + '%';
        if (step === 6) window.SZAudio.playHddSeek();
        if (step >= 10) {
          clearInterval(timer);
          state.cmdBusy = false;
          window.SZAudio.playSuccess();
          unlockRecoveredAssets(false);
          const CC = I().CMD;
          prog.textContent = CC.recProg + ' [██████████] 100% — 2 files salvaged!';
          prog.className = 'cmd-line-ok';
          cmdPrint(CC.recExport, 'cmd-line-ok');
          cmdPrint(CC.recF1, 'cmd-line-ok');
          cmdPrint(CC.recF2, 'cmd-line-err');
          cmdPrint(CC.recWarn, 'cmd-line-err');
          cmdPrint('');
          showToast(CC.recToastTitle, CC.recToastMsg, true);
          setTimeout(function () {
            triggerAct3Climax('reason0714');
          }, 850);
        }
      }, 130);
      return;
    }

    if (lower.startsWith('recover')) {
      cmdPrint(C.recErr, 'cmd-line-err');
      cmdPrint('');
      return;
    }

    if (lower === 'dir' || lower === 'dir f:' || lower === 'dir f:\\') {
      cmdPrint(' Volume in drive F is JINJIANG_80G');
      cmdPrint(' 2005-03-18  <DIR>  ' + E.F_PORTRAITS_name);
      cmdPrint(' 2005-03-18  <DIR>  ' + E.F_RAW_name);
      cmdPrint(' 2005-03-18  <DIR>  ' + E.F_AUDIO_name);
      cmdPrint(' 2005-03-19  <DIR>  ' + E.F_ENC_name);
      if (state.recovered0714) {
        cmdPrint(' 2007-07-14  <DIR>  ' + E.F_REC_name + '  [REC_20050319, shop-shutter-0714.jpg]', 'cmd-line-ok');
      }
      cmdPrint('');
      return;
    }

    if (lower === 'dir c:' || lower === 'dir c:\\') {
      const docs = window.SZStory.getDocuments();
      cmdPrint(' ' + I().EXPLORER.paths.C + '\\ : ' + docs.C_SOP.name + ', ' + docs.C_ORDER.name);
      cmdPrint('');
      return;
    }

    if (lower === 'dir d:' || lower === 'dir d:\\') {
      const docs = window.SZStory.getDocuments();
      cmdPrint(' ' + I().EXPLORER.paths.D + '\\ : ' + docs.D_ARCHIVE.name + ', ' + docs.D_SHUTTER.name);
      cmdPrint('');
      return;
    }

    if (lower === 'format f:') {
      window.SZAudio.playXpWarn();
      cmdPrint(C.formatWarn1, 'cmd-line-err');
      cmdPrint(C.formatWarn2, 'cmd-line-warn');
      cmdPrint('');
      return;
    }

    if (lower === 'format f: /y') {
      cmdPrint(C.formatExec, 'cmd-line-err');
      setTimeout(function () { triggerEnding('ENDING_01'); }, 450);
      return;
    }

    cmdPrint("'" + cmdLine + "' " + C.unknownCmd, 'cmd-line-warn');
    cmdPrint('');
  }

  /* -------------------- 8. EVIDENCE NOTEBOOK -------------------- */
  function renderCluesWindow() {
    const S = I().SHUTTER_CLUES_END;
    const actLabels = { 1: S.act1, 2: S.act2, 3: S.act3 };
    $('cluesActName').textContent = actLabels[state.act] || actLabels[1];

    const defs = window.SZStory.getClueDefs();
    const foundCount = defs.filter(function (d) { return !!state.clues[d.id]; }).length;
    $('cluesCount').textContent = foundCount + ' / ' + defs.length;

    const passFound = state.decryptedLedger || !!state.clues.photo_desk;
    const caseFound = state.decryptedLedger;
    const policyFound = state.revealedOrder04 || state.revealedReceipt;
    const sectorFound = state.revealedReceipt || state.inspectedFushoutangSource;

    setCodeChip('codePass', passFound, '0319', S.stUnkPass);
    setCodeChip('codeCase', caseFound, 'JJ-2005-0319-FS', S.stUnkCase);
    setCodeChip('codePolicy', policyFound, 'FS-2005-0419', S.stUnkPolicy);
    setCodeChip('codeSector', sectorFound, '714-FS', S.stUnkSector);

    const list = $('cluesList');
    list.innerHTML = '';
    if (!foundCount) {
      list.innerHTML = '<div style="color:#666; padding:12px;">' + escapeHtml(S.cluesEmpty) + '</div>';
    } else {
      defs.forEach(function (def) {
        if (!state.clues[def.id]) return;
        const item = document.createElement('div');
        item.className = 'clue-entry';
        item.innerHTML = '<strong>' + escapeHtml(def.title) + '</strong><div>' + escapeHtml(def.desc) + '</div>';
        list.appendChild(item);
      });
    }

    let hint = S.hint1;
    if (!state.decryptedLedger) {
      hint = S.hint1;
    } else if (!state.recovered0714) {
      hint = S.hint2;
    } else if (!policyFound || !sectorFound) {
      hint = S.hint3;
    } else {
      hint = S.hint4;
    }
    $('cluesHintText').textContent = hint;
  }

  function setCodeChip(elId, isFound, val, fallback) {
    const el = $(elId);
    el.textContent = isFound ? val : fallback;
    el.className = isFound ? 'found' : '';
  }

  /* -------------------- 9. ACHIEVEMENTS CASE BOARD -------------------- */
  function renderAchievementsWindow() {
    const A = I().ACHIEVEMENTS;
    const unlockedMap = window.SteamBridge.getAchievements();
    const endingsMap = window.SteamBridge.getDiscoveredEndings();
    const totalAch = window.SteamBridge.ACHIEVEMENT_IDS.length;
    const unlockedCount = window.SteamBridge.getUnlockedCount();
    const endingsCount = window.SteamBridge.ENDING_IDS.filter(function (id) { return !!endingsMap[id]; }).length;

    $('achProgressVal').textContent = unlockedCount + ' / ' + totalAch;
    $('achEndingsVal').textContent = endingsCount + ' / 4';

    // 4 Endings strip
    const strip = $('achEndingsStrip');
    strip.innerHTML = '';
    const endingsData = window.SZStory.getEndings();
    window.SteamBridge.ENDING_IDS.forEach(function (eid, idx) {
      const done = !!endingsMap[eid];
      const ed = endingsData[eid];
      const div = document.createElement('div');
      div.className = 'ach-end-badge' + (done ? ' unlocked' : '') + (eid === 'ENDING_04' ? ' true-end' : '');
      div.textContent = done ? ('0' + (idx + 1) + ' ' + ed.title) : ('END 0' + (idx + 1) + ' [???]');
      div.title = done ? ed.title : eid;
      strip.appendChild(div);
    });

    // 8 Achievement cards
    const grid = $('achGrid');
    grid.innerHTML = '';
    window.SteamBridge.ACHIEVEMENT_IDS.forEach(function (aid) {
      const unlocked = !!unlockedMap[aid];
      const meta = A.list[aid] || { title: aid, desc: '' };
      const card = document.createElement('div');
      card.className = 'ach-card ' + (unlocked ? 'unlocked' : 'locked');
      card.setAttribute('data-ach-id', aid);
      card.innerHTML = '<img src="assets/icons/achievements.svg" alt="" class="ach-card-icon">' +
        '<div class="ach-card-info">' +
        '  <div class="ach-card-head">' +
        '    <span class="ach-card-title">' + escapeHtml(meta.title) + '</span>' +
        '    <span class="ach-card-tag">' + escapeHtml(unlocked ? A.unlockedTag : A.lockedTag) + '</span>' +
        '  </div>' +
        '  <div class="ach-card-desc">' + escapeHtml(meta.desc) + '</div>' +
        '</div>';
      grid.appendChild(card);
    });

    const env = window.SteamBridge.getEnv();
    $('achBridgeStatus').textContent = env.steamConnected ? A.steamStatusOnline : A.steamStatusWeb;
  }

  /* -------------------- 10. SAVE-SLOT MANAGER -------------------- */
  function formatIsoStamp(iso) {
    if (!iso) return '';
    try {
      const d = new Date(iso);
      return d.toLocaleString(window.SZI18n.isEn() ? 'en-US' : 'zh-CN', {
        month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    } catch (_) {
      return String(iso).slice(0, 19);
    }
  }

  function renderSavesWindow() {
    const SV = I().SAVES;
    const S = I().SHUTTER_CLUES_END;
    const actLabels = { 1: S.act1, 2: S.act2, 3: S.act3 };
    const list = $('savesList');
    if (!list) return;
    list.innerHTML = '';

    window.SteamBridge.listSlots().forEach(function (entry, idx) {
      const k = entry.key;
      const rec = entry.record;
      const isAuto = k === 'auto';
      const label = isAuto ? SV.slotAuto : (SV.slotManual + ' #' + idx);

      const card = document.createElement('div');
      card.className = 'save-slot-card' + (rec ? ' has-data' : '');
      card.setAttribute('data-slot-key', k);

      const metaDiv = document.createElement('div');
      metaDiv.className = 'save-slot-meta';
      if (rec) {
        const flags = [];
        if (rec.decryptedLedger) flags.push('0319');
        if (rec.recovered0714) flags.push('0714');
        if (rec.darkroomRevealed) flags.push('320%');
        if (rec.shutterLocked) flags.push('LOCK');
        metaDiv.innerHTML = '<div class="save-slot-title">' + escapeHtml(label) + ' · ' + escapeHtml(formatIsoStamp(rec.savedAt)) + '</div>' +
          '<div class="save-slot-details">' + escapeHtml(actLabels[rec.act] || S.act1) + ' | ' + escapeHtml(rec.clock || '23:10') + ' | ' + escapeHtml(S.cluesCountLbl) + ' ' + (rec.clueCount || 0) + '/9</div>' +
          (flags.length ? '<div class="save-slot-flags">' + flags.map(function (fl) { return '<span class="save-flag-chip">' + fl + '</span>'; }).join('') + '</div>' : '');
      } else {
        metaDiv.innerHTML = '<div class="save-slot-title">' + escapeHtml(label) + '</div>' +
          '<div class="save-slot-details">' + escapeHtml(SV.emptySlot) + '</div>';
      }

      const actionsDiv = document.createElement('div');
      actionsDiv.className = 'save-slot-actions';

      if (!isAuto && state.started) {
        const btnSave = document.createElement('button');
        btnSave.className = 'xp-btn xp-btn-xs';
        btnSave.textContent = SV.btnSave;
        btnSave.setAttribute('data-save-act', 'save-' + k);
        btnSave.addEventListener('click', function () {
          window.SZAudio.playSuccess();
          window.SteamBridge.saveSlot(k, buildStateSnapshot());
          renderSavesWindow();
          updateTitleSaveButtons();
          showToast(SV.savedToastTitle, label);
        });
        actionsDiv.appendChild(btnSave);
      }

      if (rec) {
        const btnLoad = document.createElement('button');
        btnLoad.className = 'xp-btn xp-btn-xs';
        btnLoad.textContent = SV.btnLoad;
        btnLoad.setAttribute('data-save-act', 'load-' + k);
        btnLoad.addEventListener('click', function () {
          const snap = window.SteamBridge.loadSlot(k);
          if (!snap) return;
          window.SZAudio.playSuccess();
          if (!state.started) {
            $('titleOverlay').classList.add('hidden');
            finishBoot();
          }
          applyStateSnapshot(snap);
          showToast(SV.loadedToastTitle, label);
        });
        actionsDiv.appendChild(btnLoad);

        const btnDel = document.createElement('button');
        btnDel.className = 'xp-btn xp-btn-xs';
        btnDel.textContent = SV.btnDelete;
        btnDel.setAttribute('data-save-act', 'del-' + k);
        btnDel.addEventListener('click', function () {
          window.SZAudio.playClick();
          window.SteamBridge.deleteSlot(k);
          renderSavesWindow();
          updateTitleSaveButtons();
          showToast(SV.deletedToastTitle, label);
        });
        actionsDiv.appendChild(btnDel);
      }

      card.appendChild(metaDiv);
      card.appendChild(actionsDiv);
      list.appendChild(card);
    });
  }

  /* -------------------- 11. ENDINGS -------------------- */
  function renderEndingCard(endingId) {
    const end = window.SZStory.getEndings()[endingId];
    if (!end) return;
    const S = I().SHUTTER_CLUES_END;

    const card = $('endingCard');
    card.className = 'ending-card' + (end.isTrue ? ' true-end' : '');
    $('endingBadge').textContent = end.badge;
    $('endingTitle').textContent = end.title;
    $('endingSubtitle').textContent = end.subtitle;
    $('endingProse').innerHTML = end.prose.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('');

    const defs = window.SZStory.getClueDefs();
    const foundCount = defs.filter(function (d) { return !!state.clues[d.id]; }).length;
    $('endingSummary').innerHTML =
      '<div><strong>' + escapeHtml(S.endReportHead) + '</strong></div>' +
      '<div>· ' + escapeHtml(S.endClues) + ' ' + foundCount + ' / ' + defs.length + '</div>' +
      '<div>· ' + escapeHtml(S.endDecrypt) + ' ' + escapeHtml(state.decryptedLedger ? S.doneYes : S.doneNo) + '</div>' +
      '<div>· ' + escapeHtml(S.end0714) + ' ' + escapeHtml(state.recovered0714 ? S.salvagedYes : S.salvagedNo) + '</div>' +
      '<div>· ' + escapeHtml(S.endDarkroom) + ' ' + escapeHtml((state.revealedOrder04 || state.revealedReceipt) ? S.exposedYes : S.doneNo) + '</div>';

    const tipEl = $('endingTip');
    if (end.tip) {
      tipEl.textContent = end.tip;
      tipEl.classList.remove('hidden');
    } else {
      tipEl.classList.add('hidden');
    }

    $('btnRewindClimax').textContent = S.btnRewind;
    $('btnEndingAchBoard').textContent = I().DESKTOP.achievements;
    $('btnPlayAgain').textContent = S.btnPlayAgain;
  }

  function triggerEnding(endingId) {
    const end = window.SZStory.getEndings()[endingId];
    if (!end) return;

    state.activeEndingId = endingId;
    window.SteamBridge.recordEnding(endingId);
    renderAchievementsWindow();

    window.SZAudio.stopTrack();
    if (end.isTrue) {
      window.SZAudio.playSuccess();
      $('xpDesktop').classList.remove('act3-storm');
      setClock('06:15');
    } else {
      window.SZAudio.playXpWarn();
    }

    renderEndingCard(endingId);
    $('endingOverlay').classList.remove('hidden');
  }

  /* -------------------- 12. LIVE BILINGUAL SYNC -------------------- */
  function applyLanguage() {
    const lang = window.SZI18n.getLang();
    const D = I();

    document.title = D.TITLE.pageTitle;
    $('xpToast').classList.add('hidden');

    // Title Screen language pills
    $('btnLangZhTitle').classList.toggle('active', lang === 'zh');
    $('btnLangEnTitle').classList.toggle('active', lang === 'en');
    $('trayLangBtn').textContent = lang === 'zh' ? '中文 / EN' : 'EN / 中文';
    $('trayLangBtn').title = D.DESKTOP.trayLangTitle;

    // Title Screen content
    $('titleLoc').textContent = D.TITLE.loc;
    $('titleMain').textContent = D.TITLE.main;
    $('titleSub').textContent = D.TITLE.sub;
    $('intakeSlipHead').textContent = D.TITLE.slipHead;
    $('intakeSlipNo').textContent = D.TITLE.slipNo;
    $('intakeP1').textContent = D.TITLE.p1;
    $('intakeP2').textContent = D.TITLE.p2;
    $('intakeP3').textContent = D.TITLE.p3;
    $('intakeSpecMedia').textContent = D.TITLE.specMedia;
    $('intakeSpecSmart').textContent = D.TITLE.specSmart;
    $('intakeSpecReq').textContent = D.TITLE.specReq;
    $('btnPowerOnTxt').textContent = D.TITLE.btnPowerOn;
    $('btnContinueSaveTxt').textContent = D.TITLE.btnContinue;
    $('btnTitleSavesAchTxt').textContent = D.TITLE.btnSaveSlots;
    $('titleFoot1').textContent = D.TITLE.footer1;
    $('titleFoot2').textContent = D.TITLE.footer2;
    $('titleFoot3').textContent = D.TITLE.footer3;

    // Boot screen
    $('btnSkipBoot').textContent = D.BOOT.skip;
    $('bootXpHint').textContent = D.BOOT.xpHint;
    $('bootWelcomeText').textContent = D.BOOT.welcome;
    $('bootWelcomeBot').textContent = D.BOOT.welcomeBot;

    // All declarative data-i18n nodes
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      const val = t(key);
      if (typeof val === 'string') el.textContent = val;
    });

    // QQ static fields
    $('qqSelfName').textContent = D.QQ_UI.selfName;
    $('qqOptOnline').textContent = D.QQ_UI.stOnline;
    $('qqOptBusy').textContent = D.QQ_UI.stBusy;
    $('qqOptAway').textContent = D.QQ_UI.stAway;
    const statusMap = { online: D.QQ_UI.sigOnline, busy: D.QQ_UI.sigBusy, away: D.QQ_UI.sigAway };
    $('qqSelfSig').textContent = statusMap[$('qqSelfStatus').value] || D.QQ_UI.sigOnline;
    $('qqBuddyFilter').placeholder = D.QQ_UI.searchPh;
    $('qqInput').placeholder = D.QQ_UI.inputPh;

    // Tray tooltips
    $('trayNet').title = D.DESKTOP.trayNetTitle;
    $('trayQQ').title = D.DESKTOP.trayQQTitle;
    $('traySound').title = D.DESKTOP.traySoundTitle;
    $('trayAch').title = D.DESKTOP.achievements;
    $('trayClock').title = D.DESKTOP.trayClockTitle;

    // CMD prompt & placeholder
    $('cmdPrompt').textContent = D.CMD.prompt;
    $('cmdInput').placeholder = D.CMD.inputPh;
    if (state.cmdHistory.length === 0) {
      initCmdBanner();
    }

    // Re-render all dynamic components cleanly without losing game state
    renderIEFavoritesMenu();
    renderQQBuddyList();
    syncQQChatHeader();
    renderQQMessages();
    renderQQQuickReplies();
    renderQQHistory(state.activeQQContact);
    navigateExplorer(state.expPath, true);
    navigateIE(state.ieUrl, true);
    const ieSide = $('ieSidepane');
    if (ieSide && !ieSide.classList.contains('hidden')) {
      openIESidepane(ieSide.getAttribute('data-mode') || 'favorites', true);
    }
    if (!$('winViewer').classList.contains('hidden')) {
      openPhotoViewer(state.viewerPhotoId, true);
    } else {
      renderViewerTabs();
    }
    syncPlayerLanguage();
    refreshNotepadLanguage();
    syncShutterUI();
    renderCluesWindow();
    renderAchievementsWindow();
    renderSavesWindow();
    if (!$('endingOverlay').classList.contains('hidden') && state.activeEndingId) {
      renderEndingCard(state.activeEndingId);
    }
    renderTaskbar();
  }

  /* -------------------- Universal App Launcher -------------------- */
  function handleAppAction(app, target) {
    window.SZAudio.playClick();
    $('startMenu').classList.add('hidden');
    $('btnStart').setAttribute('aria-expanded', 'false');

    switch (app) {
      case 'explorer':
        navigateExplorer(target || 'ROOT');
        openWindow('winExplorer');
        break;
      case 'ie':
        navigateIE(target || state.ieUrl || 'http://www.jinjiang-so.cn/');
        openWindow('winIE');
        break;
      case 'qqmain':
        renderQQBuddyList();
        openWindow('winQQMain');
        break;
      case 'viewer':
        openPhotoViewer(target || state.viewerPhotoId);
        break;
      case 'player':
        syncPlayerLanguage();
        openWindow('winPlayer');
        startSpectrum();
        break;
      case 'cmd':
        openWindow('winCmd');
        setTimeout(function () { $('cmdInput').focus(); }, 30);
        break;
      case 'notepad':
        openNotepadDoc(target || 'C_ORDER');
        break;
      case 'shutter':
        syncShutterUI();
        openWindow('winShutter');
        break;
      case 'clues':
        renderCluesWindow();
        openWindow('winClues');
        break;
      case 'achievements':
        renderAchievementsWindow();
        openWindow('winAchievements');
        break;
      case 'saves':
        renderSavesWindow();
        openWindow('winSaves');
        break;
      default:
        break;
    }
  }

  /* -------------------- Boot Sequence -------------------- */
  let bootTimers = [];
  function startBootSequence(skipDirect) {
    $('titleOverlay').classList.add('hidden');
    if (skipDirect) {
      finishBoot();
      return;
    }

    $('bootOverlay').classList.remove('hidden');
    $('bootBios').classList.remove('hidden');
    $('bootXpLoad').classList.add('hidden');
    $('bootWelcome').classList.add('hidden');

    const biosBox = $('biosLines');
    biosBox.innerHTML = '';
    const lines = [
      'Intel(R) Pentium(R) 4 CPU 3.00GHz (200x15.0)',
      'Memory Test : 1048576K OK',
      '',
      'Detecting Primary Master ... WDC WD1600AAJB-00WRA0 160GB',
      'Detecting Primary Slave  ... ST380011A 80GB [SMART WARNING: BAD SECTORS DETECTED]',
      'Detecting Secondary Master . BENQ DVD DD DW1640',
      '',
      'Mounting read-only forensic bridge on F: ... OK'
    ];

    window.SZAudio.playBiosBeep();
    lines.forEach(function (ln, idx) {
      bootTimers.push(setTimeout(function () {
        const d = document.createElement('div');
        if (ln.includes('SMART WARNING')) d.className = 'bios-warn';
        d.textContent = ln;
        biosBox.appendChild(d);
      }, idx * 130));
    });

    bootTimers.push(setTimeout(function () {
      $('bootBios').classList.add('hidden');
      $('bootXpLoad').classList.remove('hidden');
    }, 1350));

    bootTimers.push(setTimeout(function () {
      $('bootXpLoad').classList.add('hidden');
      $('bootWelcome').classList.remove('hidden');
      window.SZAudio.playXpStartup();
    }, 2450));

    bootTimers.push(setTimeout(function () {
      finishBoot();
    }, 3200));
  }

  function finishBoot() {
    bootTimers.forEach(clearTimeout);
    bootTimers = [];
    $('bootOverlay').classList.add('hidden');
    $('xpDesktop').classList.remove('hidden');
    state.started = true;

    window.SZAudio.initAmbientRadio();
    applyLanguage();
    openWindow('winQQMain');

    setTimeout(function () {
      window.SZAudio.playQqMsg();
      showToast(I().UI_COMMON.bootToastTitle, I().UI_COMMON.bootToastMsg);
    }, 450);
  }

  /* -------------------- Event Binding -------------------- */
  function bindEvents() {
    updateTitleSaveButtons();

    // Language Switches (Title screen + Taskbar tray + Start menu)
    document.querySelectorAll('[data-lang-pick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.SZAudio.playClick();
        window.SZI18n.setLang(btn.getAttribute('data-lang-pick'));
      });
    });
    $('trayLangBtn').addEventListener('click', function () {
      window.SZAudio.playClick();
      window.SZI18n.toggleLang();
    });
    $('smSwitchLang').addEventListener('click', function () {
      window.SZAudio.playClick();
      $('startMenu').classList.add('hidden');
      window.SZI18n.toggleLang();
    });

    // Title screen actions
    $('btnPowerOn').addEventListener('click', function () {
      startBootSequence(false);
    });
    $('btnContinueSave').addEventListener('click', function () {
      const recentKey = window.SteamBridge.getMostRecentSlotKey();
      const snap = recentKey ? window.SteamBridge.loadSlot(recentKey) : null;
      startBootSequence(true);
      if (snap) applyStateSnapshot(snap);
    });
    $('btnTitleSavesAch').addEventListener('click', function () {
      startBootSequence(true);
      handleAppAction('achievements');
      handleAppAction('saves');
    });
    $('btnSkipBoot').addEventListener('click', finishBoot);

    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('bootOverlay').classList.contains('hidden')) {
        finishBoot();
      }
      if (e.key === 'F11') {
        e.preventDefault();
        window.SteamBridge.toggleFullscreen();
      }
    });

    // Desktop icons
    document.querySelectorAll('.desk-icon').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.desk-icon').forEach(function (x) { x.classList.remove('selected'); });
        btn.classList.add('selected');
        const app = btn.getAttribute('data-app');
        const target = btn.getAttribute('data-path') || btn.getAttribute('data-file') || '';
        handleAppAction(app, target);
      });
    });

    // Window buttons & focus
    document.querySelectorAll('.xp-win').forEach(function (win) {
      win.addEventListener('mousedown', function () {
        if (win.id && win.id !== 'xpDialogBox') focusWindow(win.id);
      });
    });
    document.querySelectorAll('.win-btn[data-act]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        window.SZAudio.playClick();
        const act = btn.getAttribute('data-act');
        const winId = btn.getAttribute('data-win');
        if (act === 'min') minimizeWindow(winId);
        if (act === 'max') toggleMaxWindow(winId);
        if (act === 'close') closeWindow(winId);
      });
    });

    // Dropdown menus
    document.querySelectorAll('.menu-item').forEach(function (mi) {
      mi.addEventListener('click', function (e) {
        e.stopPropagation();
        const wasOpen = mi.classList.contains('open');
        document.querySelectorAll('.menu-item.open').forEach(function (x) { x.classList.remove('open'); });
        if (!wasOpen) mi.classList.add('open');
      });
    });
    document.addEventListener('click', function (e) {
      document.querySelectorAll('.menu-item.open').forEach(function (x) { x.classList.remove('open'); });
      if (!e.target.closest('#startMenu') && !e.target.closest('#btnStart')) {
        $('startMenu').classList.add('hidden');
        $('btnStart').setAttribute('aria-expanded', 'false');
      }
    });

    // Start Menu & Taskbar Tray
    $('btnStart').addEventListener('click', function (e) {
      e.stopPropagation();
      window.SZAudio.playClick();
      const hidden = $('startMenu').classList.toggle('hidden');
      $('btnStart').setAttribute('aria-expanded', String(!hidden));
    });
    $('smCloseMenu').addEventListener('click', function () {
      $('startMenu').classList.add('hidden');
      $('btnStart').setAttribute('aria-expanded', 'false');
    });
    document.querySelectorAll('[data-sm-app]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleAppAction(btn.getAttribute('data-sm-app'), btn.getAttribute('data-path') || '');
      });
    });
    $('smToggleSound').addEventListener('click', toggleGlobalMute);
    $('smRestartGame').addEventListener('click', function () {
      window.SteamBridge.deleteSlot('auto');
      window.location.reload();
    });

    $('trayAch').addEventListener('click', function () { handleAppAction('achievements'); });
    $('trayNet').addEventListener('click', function () {
      showToast(I().UI_COMMON.adslTitle, I().UI_COMMON.adslMsg);
    });
    $('trayQQ').addEventListener('click', function () { handleAppAction('qqmain'); });
    $('traySound').addEventListener('click', toggleGlobalMute);
    $('toastClose').addEventListener('click', function () { $('xpToast').classList.add('hidden'); });
    $('dlgCloseX').addEventListener('click', closeXpModal);

    // QQ Controls
    $('qqBuddyFilter').addEventListener('input', renderQQBuddyList);
    $('qqSelfStatus').addEventListener('change', function () {
      const Q = I().QQ_UI;
      const m = { online: Q.sigOnline, busy: Q.sigBusy, away: Q.sigAway };
      $('qqSelfSig').textContent = m[$('qqSelfStatus').value] || m.online;
    });
    $('qqBtnSysNotice').addEventListener('click', function () {
      showToast(I().QQ_UI.sysNoticeTitle, I().QQ_UI.sysNoticeMsg);
    });
    $('qqBtnOpenForum').addEventListener('click', function () { handleAppAction('ie', 'http://bbs.jinjiangrx.cn/'); });
    $('qqBtnOpenHistory').addEventListener('click', function () {
      openQQChat(state.activeQQContact);
      $('qqHistoryDrawer').classList.remove('hidden');
    });
    $('qqSendBtn').addEventListener('click', sendFreeTextQQ);
    $('qqInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') sendFreeTextQQ();
    });
    $('qqActNudge').addEventListener('click', function () {
      window.SZAudio.playQqNudge();
      const w = $('winQQ');
      w.classList.remove('nudge-shake');
      void w.offsetWidth;
      w.classList.add('nudge-shake');
      pushQQMessage(state.activeQQContact, { kind: 'i18n_sys', from: 'sys', time: state.clock, key: 'QQ_UI.nudgeSent' });
    });
    $('qqActFile').addEventListener('click', function () {
      pushQQMessage(state.activeQQContact, { kind: 'shared', cid: state.activeQQContact, from: 'sys', time: state.clock });
    });
    $('qqActHome').addEventListener('click', function () {
      const c = window.SZStory.getQQContacts()[state.activeQQContact];
      if (c && c.homeUrl) handleAppAction('ie', c.homeUrl);
    });
    $('qqActHist').addEventListener('click', function () { $('qqHistoryDrawer').classList.toggle('hidden'); });
    $('qqHistClose').addEventListener('click', function () { $('qqHistoryDrawer').classList.add('hidden'); });

    // Explorer Controls
    $('expBack').addEventListener('click', function () {
      if (!state.expBackStack.length) return;
      state.expFwdStack.push(state.expPath);
      navigateExplorer(state.expBackStack.pop(), true);
    });
    $('expFwd').addEventListener('click', function () {
      if (!state.expFwdStack.length) return;
      state.expBackStack.push(state.expPath);
      navigateExplorer(state.expFwdStack.pop(), true);
    });
    $('expUp').addEventListener('click', function () {
      const p = PATH_PARENTS[state.expPath];
      if (p) navigateExplorer(p);
    });
    $('expRefresh').addEventListener('click', function () { navigateExplorer(state.expPath, true); });
    $('expToggleView').addEventListener('click', function () {
      state.expListMode = !state.expListMode;
      navigateExplorer(state.expPath, true);
    });
    $('expLaunchCmd').addEventListener('click', function () { handleAppAction('cmd'); });
    $('expGoRoot').addEventListener('click', function () { navigateExplorer('ROOT'); });
    document.querySelectorAll('.exp-side-link[data-nav]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        window.SZAudio.playClick();
        navigateExplorer(btn.getAttribute('data-nav'));
      });
    });
    document.querySelectorAll('[data-exp-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const cmd = btn.getAttribute('data-exp-cmd');
        if (cmd === 'open-selected' && state.expSelected) openExplorerItem(state.expSelected);
        if (cmd === 'open-cmd') handleAppAction('cmd');
        if (cmd === 'close') closeWindow('winExplorer');
        if (cmd === 'view-icons') { state.expListMode = false; navigateExplorer(state.expPath, true); }
        if (cmd === 'view-list') { state.expListMode = true; navigateExplorer(state.expPath, true); }
        if (cmd === 'refresh') navigateExplorer(state.expPath, true);
        if (cmd === 'go-f') navigateExplorer('F');
        if (cmd === 'go-recycle') navigateExplorer('RECYCLE');
        if (cmd === 'open-sop') openNotepadDoc('C_SOP');
        if (cmd === 'about') showXpModal({ title: I().EXPLORER.mAbout, bodyHtml: escapeHtml(I().EXPLORER.aboutXp) });
      });
    });

    // IE 6.0 Controls
    $('ieBack').addEventListener('click', function () {
      if (!state.ieBackStack.length) return;
      state.ieFwdStack.push(state.ieUrl);
      navigateIE(state.ieBackStack.pop(), true);
    });
    $('ieFwd').addEventListener('click', function () {
      if (!state.ieFwdStack.length) return;
      state.ieBackStack.push(state.ieUrl);
      navigateIE(state.ieFwdStack.pop(), true);
    });
    $('ieStop').addEventListener('click', function () { $('ieStatusLeft').textContent = I().UI_COMMON.stopped; });
    $('ieRefresh').addEventListener('click', function () { navigateIE(state.ieUrl, true); });
    $('ieHome').addEventListener('click', function () { navigateIE('http://www.jinjiang-so.cn/'); });
    $('ieFavToggle').addEventListener('click', function () { openIESidepane('favorites'); });
    $('ieHistToggle').addEventListener('click', function () { openIESidepane('history'); });
    $('ieSideClose').addEventListener('click', function () { $('ieSidepane').classList.add('hidden'); });
    $('ieGoBtn').addEventListener('click', function () { navigateIE($('ieUrlInput').value); });
    $('ieUrlInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter') navigateIE($('ieUrlInput').value);
    });
    $('ieViewSource').addEventListener('click', triggerViewSource);

    document.querySelectorAll('[data-ie-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const c = btn.getAttribute('data-ie-cmd');
        if (c === 'home') navigateIE('http://www.jinjiang-so.cn/');
        if (c === 'refresh') navigateIE(state.ieUrl, true);
        if (c === 'close') closeWindow('winIE');
        if (c === 'source') triggerViewSource();
        if (c === 'favorites') openIESidepane('favorites');
        if (c === 'history') openIESidepane('history');
        if (c === 'about') showXpModal({ title: 'About Internet Explorer', bodyHtml: escapeHtml(I().VIEWER_PLAYER_NP_IE.ieAbout) });
      });
    });

    // Photo Viewer Controls
    $('expSlider').addEventListener('input', applyViewerFilter);
    $('contSlider').addEventListener('input', applyViewerFilter);
    $('expMinus').addEventListener('click', function () {
      $('expSlider').value = Math.max(100, Number($('expSlider').value) - 50);
      applyViewerFilter();
    });
    $('expPlus').addEventListener('click', function () {
      $('expSlider').value = Math.min(450, Number($('expSlider').value) + 50);
      applyViewerFilter();
    });
    $('viewerPrev').addEventListener('click', function () { cyclePhoto(-1); });
    $('viewerNext').addEventListener('click', function () { cyclePhoto(1); });
    $('viewerZoomIn').addEventListener('click', function () {
      state.viewerZoom = Math.min(2.2, state.viewerZoom + 0.2);
      applyViewerFilter();
    });
    $('viewerZoomOut').addEventListener('click', function () {
      state.viewerZoom = Math.max(0.6, state.viewerZoom - 0.2);
      applyViewerFilter();
    });
    $('viewerRotLeft').addEventListener('click', function () {
      state.viewerRot -= 90;
      applyViewerFilter();
    });
    $('viewerRotRight').addEventListener('click', function () {
      state.viewerRot += 90;
      applyViewerFilter();
    });
    $('viewerReset').addEventListener('click', function () {
      $('expSlider').value = 100;
      $('contSlider').value = 100;
      state.viewerZoom = 1;
      state.viewerRot = 0;
      applyViewerFilter();
    });

    // TTPlayer Controls
    $('ttpPlayPause').addEventListener('click', function () {
      const playing = window.SZAudio.togglePlayPause();
      if (!playing && !window.SZAudio.isPlaying()) {
        openPlayerTrack(state.playerTrackId);
      } else {
        $('ttpPlayPause').textContent = playing ? I().VIEWER_PLAYER_NP_IE.pause : I().VIEWER_PLAYER_NP_IE.play;
      }
    });
    $('ttpStop').addEventListener('click', function () {
      window.SZAudio.stopTrack();
      $('ttpPlayPause').textContent = I().VIEWER_PLAYER_NP_IE.play;
      $('ttpSeek').value = 0;
    });
    $('ttpPrev').addEventListener('click', function () { cycleAudio(-1); });
    $('ttpNext').addEventListener('click', function () { cycleAudio(1); });
    $('ttpSeek').addEventListener('input', function () {
      window.SZAudio.seekTrack(Number($('ttpSeek').value) / 100);
    });
    $('ttpVol').addEventListener('input', function () {
      window.SZAudio.setVolume(Number($('ttpVol').value) / 100);
    });

    // CMD.exe Controls
    $('cmdForm').addEventListener('submit', function (e) {
      e.preventDefault();
      const v = $('cmdInput').value;
      $('cmdInput').value = '';
      runCmd(v);
    });
    $('cmdInput').addEventListener('keydown', function (e) {
      if (e.key === 'ArrowUp' && state.cmdHistory.length) {
        e.preventDefault();
        state.cmdHistIdx = Math.max(0, state.cmdHistIdx - 1);
        $('cmdInput').value = state.cmdHistory[state.cmdHistIdx] || '';
      } else if (e.key === 'ArrowDown' && state.cmdHistory.length) {
        e.preventDefault();
        state.cmdHistIdx = Math.min(state.cmdHistory.length, state.cmdHistIdx + 1);
        $('cmdInput').value = state.cmdHistory[state.cmdHistIdx] || '';
      }
    });
    document.querySelectorAll('.cmd-chip[data-cmd]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        runCmd(chip.getAttribute('data-cmd'));
      });
    });

    // Notepad Menus
    let npFontSize = 13;
    document.querySelectorAll('[data-np-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const c = btn.getAttribute('data-np-cmd');
        if (c === 'copy') {
          if (navigator.clipboard) navigator.clipboard.writeText($('npContent').textContent).catch(function () {});
          showToast(I().VIEWER_PLAYER_NP_IE.npCopiedTitle, I().VIEWER_PLAYER_NP_IE.npCopiedMsg);
        }
        if (c === 'close') closeWindow('winNotepad');
        if (c === 'wrap') {
          $('npContent').classList.toggle('wrap');
          $('npContent').classList.toggle('nowrap');
        }
        if (c === 'font-up') { npFontSize = Math.min(20, npFontSize + 2); $('npContent').style.fontSize = npFontSize + 'px'; }
        if (c === 'font-down') { npFontSize = Math.max(11, npFontSize - 2); $('npContent').style.fontSize = npFontSize + 'px'; }
      });
    });

    // Shutter Control Climax Actions
    $('btnLockShutter').addEventListener('click', function () {
      if (!state.shutterLocked) {
        state.shutterLocked = true;
        state.shutterLogs.push({ kind: 'locked', clock: state.clock });
        window.SZAudio.playDeadboltLock();
        unlockAchievement('ACH_DEADBOLT_LOCK');
        syncShutterUI();
        showToast(I().SHUTTER_CLUES_END.lockToastTitle, I().SHUTTER_CLUES_END.lockToastMsg);
        saveProgress();
      }
    });

    $('btnDestroyDrive').addEventListener('click', function () {
      const S = I().SHUTTER_CLUES_END;
      showXpModal({
        icon: 'assets/icons/warn-xp.svg',
        title: S.destroyModalTitle,
        bodyHtml: escapeHtml(S.destroyModalBody),
        buttons: [
          { label: S.destroyConfirm, onClick: function () { closeXpModal(); triggerEnding('ENDING_01'); } },
          { label: S.destroyCancel, onClick: closeXpModal }
        ]
      });
    });

    $('btnOpenShutter').addEventListener('click', function () {
      const S = I().SHUTTER_CLUES_END;
      showXpModal({
        icon: 'assets/icons/warn-xp.svg',
        title: S.openModalTitle,
        bodyHtml: escapeHtml(S.openModalBody),
        buttons: [
          { label: S.openConfirm, onClick: function () { closeXpModal(); triggerEnding('ENDING_02'); } },
          { label: S.openCancel, onClick: closeXpModal }
        ]
      });
    });

    // Clues Notebook button
    $('btnOpenPoliceFromClues').addEventListener('click', function () {
      handleAppAction('ie', 'http://jubao.jinjiang-ga.gov.cn/');
    });

    // Save Export / Import JSON
    $('btnExportSaveJson').addEventListener('click', function () {
      const dataStr = window.SteamBridge.exportJson();
      const blob = new Blob([dataStr], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'sector-zero-2007-saves.json';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
    });

    $('btnImportSaveJson').addEventListener('click', function () {
      $('saveImportFileInput').click();
    });

    $('saveImportFileInput').addEventListener('change', function (e) {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function () {
        const ok = window.SteamBridge.importJson(String(reader.result || ''));
        if (ok) {
          window.SZAudio.playSuccess();
          renderSavesWindow();
          renderAchievementsWindow();
          updateTitleSaveButtons();
          showToast(I().SAVES.loadedToastTitle, file.name);
        } else {
          window.SZAudio.playXpWarn();
          showToast(I().UI_COMMON.sysPrompt, I().SAVES.importErr, true);
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    // Ending overlay buttons
    $('btnRewindClimax').addEventListener('click', function () {
      $('endingOverlay').classList.add('hidden');
      state.activeEndingId = null;
      if (state.act >= 3) $('xpDesktop').classList.add('act3-storm');
      setClock('23:45');
      openWindow('winIE');
      navigateIE('http://jubao.jinjiang-ga.gov.cn/', true);
    });
    $('btnEndingAchBoard').addEventListener('click', function () {
      $('endingOverlay').classList.add('hidden');
      state.activeEndingId = null;
      handleAppAction('achievements');
    });
    $('btnPlayAgain').addEventListener('click', function () {
      window.SteamBridge.deleteSlot('auto');
      window.location.reload();
    });
  }

  function triggerViewSource() {
    if (!currentPageObj) return;
    openNotepadSource(currentPageObj.title, currentPageObj.source, state.ieUrl);
    if (currentPageObj.isFushoutangSource && !state.inspectedFushoutangSource) {
      state.inspectedFushoutangSource = true;
      window.SZAudio.playRevealSting();
      showToast(I().VIEWER_PLAYER_NP_IE.ieSourceFoundTitle, I().VIEWER_PLAYER_NP_IE.ieSourceFoundMsg, true);
      renderCluesWindow();
      saveProgress();
    }
  }

  function cycleAudio(delta) {
    const unlocked = window.SZStory.getAudioTracks().filter(function (t) { return t.unlocked; });
    const idx = unlocked.findIndex(function (t) { return t.id === state.playerTrackId; });
    const nextIdx = (idx + delta + unlocked.length) % unlocked.length;
    openPlayerTrack(unlocked[nextIdx].id);
  }

  function toggleGlobalMute() {
    const nowMuted = window.SZAudio.setMuted(!window.SZAudio.isMuted());
    $('traySound').classList.toggle('muted', nowMuted);
    showToast(I().UI_COMMON.audioTitle, nowMuted ? I().UI_COMMON.audioMuted : I().UI_COMMON.audioUnmuted);
  }

  /* -------------------- Bootstrap -------------------- */
  initQQLogs();
  initShutterLogs();
  setupWindowDragging();
  bindEvents();

  window.SZI18n.onChange(function () {
    applyLanguage();
  });

  // Sync with Electron SteamBridge asynchronously if inside Desktop build
  window.SteamBridge.init().then(function () {
    updateTitleSaveButtons();
    renderAchievementsWindow();
    renderSavesWindow();
  });

  // Apply initial language immediately
  applyLanguage();
})();
