/* ==================== SECTOR ZERO 2007 - WINDOWS XP LUNA OS RUNTIME ==================== */
(function () {
  const SAVE_KEY = 'sector_zero_2007_save_v1';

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
    cmdHistory: [],
    cmdHistIdx: -1,
    cmdBusy: false,
    zTop: 100,
    activeWinId: 'winQQMain',
    openWins: new Set(['winQQMain'])
  };

  /* -------------------- DOM Helpers -------------------- */
  const $ = function (id) { return document.getElementById(id); };

  function initQQLogs() {
    Object.keys(window.SZStory.QQ_CONTACTS).forEach(function (cid) {
      const c = window.SZStory.QQ_CONTACTS[cid];
      state.qqLogs[cid] = c.initialMsgs.map(function (m) {
        return Object.assign({}, m);
      });
    });
  }

  /* -------------------- Save / Load -------------------- */
  function saveProgress() {
    try {
      const payload = {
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
        restoredRecycle: state.restoredRecycle,
        clues: state.clues
      };
      localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function hasSavedProgress() {
    try {
      return !!localStorage.getItem(SAVE_KEY);
    } catch (_) {
      return false;
    }
  }

  function loadProgress() {
    try {
      const raw = localStorage.getItem(SAVE_KEY);
      if (!raw) return false;
      const p = JSON.parse(raw);
      Object.assign(state, p);
      if (state.recovered0714) {
        unlockRecoveredAssets(true);
      }
      if (state.act >= 3) {
        $('xpDesktop').classList.add('act3-storm');
      }
      return true;
    } catch (_) {
      return false;
    }
  }

  /* -------------------- Toast & Clock -------------------- */
  let toastTimer = null;
  function showToast(title, msg, isWarn) {
    $('toastTitle').textContent = title;
    $('toastMsg').textContent = msg;
    $('toastIcon').src = isWarn ? 'assets/icons/warn-xp.svg' : 'assets/icons/info-xp.svg';
    $('xpToast').classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      $('xpToast').classList.add('hidden');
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

    const def = window.SZStory.CLUE_DEFS.find(function (c) { return c.id === clueId; });
    if (def && !silent) {
      showToast('证据笔记本已更新', '新线索：' + def.title);
    }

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
      from: 'other',
      time: '23:24',
      urgent: true,
      text: '小周！！刚巡完 A 区拐回来——刚才给你送硬盘那个穿黑雨衣的根本没出电脑城！她就躲在对面走廊柱子后面，一直死死盯着你们 14 号铺玻璃看！！',
      link: { label: '立刻检查门店卷帘门中控', action: 'shutter', target: '' }
    });
    renderCluesWindow();
    saveProgress();
  }

  function triggerAct3Climax(reasonText) {
    if (state.climaxTriggered) return;
    state.climaxTriggered = true;
    state.act = 3;
    setClock('23:44');

    $('xpDesktop').classList.add('act3-storm');
    $('xpDesktop').classList.add('screen-shake');
    setTimeout(function () { $('xpDesktop').classList.remove('screen-shake'); }, 600);

    window.SZAudio.playThunder();
    setTimeout(function () { window.SZAudio.playShutterBang(); }, 550);

    // Urgent QQ Alert from Security Guard Old Li
    pushQQMessage('baoan_li', {
      from: 'other',
      time: '23:44',
      urgent: true,
      text: '小周出大事了！！B区走廊灯刚被人拉闸断电了！那个黑雨衣贴到你卷帘门外头，手里拿的根本不是拐杖，是一根铁撬棍！！我正往 B 区跑，千万死锁内插销，别开门，赶紧网上报经侦！！',
      link: { label: '立即打开锦江公安线索直报平台', action: 'ie', target: 'http://jubao.jinjiang-ga.gov.cn/' }
    });

    // Update Shutter Control Window to Climax State
    $('deskIconShutter').classList.add('alert-pulse');
    $('shutterTitleIcon').src = 'assets/icons/warn-xp.svg';
    $('shutterTitleText').textContent = '【紧急告警】B区14号 卷帘门遭到撬动！！';
    $('shutterCamBox').classList.add('climax-flicker');
    $('shutterCamLabel').textContent = '告警 · B-14 门外走廊（照明被切断）';
    $('shutterPowerState').textContent = '走廊照明被拉闸！';
    $('shutterPowerState').className = 'danger';

    const voiceBox = $('shutterVoiceBox');
    voiceBox.innerHTML = '<div><strong>[卷帘门外闷沉男声 · 伴随金属撬棍摩擦声]：</strong></div>' +
      '<div>“小伙子，快零点了。里面机器停了吧？把那块 80G 硬盘从门缝递出来，我再多给你两千块……别白费力气打座机了，B区弱电箱我已经拉了。别让我撬门。”</div>';
    voiceBox.classList.remove('hidden');

    appendShutterLog('[23:44] 告警：B区走廊照明电路异常断电！' + (reasonText || '检测到外部撞击卷帘门！'));
    appendShutterLog('[23:45] 门外传出低沉声音，要求你立刻交出 80GB 希捷旧盘！');
    setClock('23:45');

    $('btnDestroyDrive').classList.remove('hidden');
    $('btnOpenShutter').classList.remove('hidden');

    openWindow('winShutter');
    showToast('SMART 与物业双重告警', 'F: 盘磁头剧烈抖动，且 B区走廊电路已被人为拉闸！请立即反锁卷帘门并上报经侦！', true);

    if (state.ieUrl === 'http://192.168.0.14/workorder/') {
      navigateIE('http://192.168.0.14/workorder/', true);
    }
    renderCluesWindow();
    saveProgress();
  }

  function appendShutterLog(line) {
    const div = document.createElement('div');
    div.textContent = line;
    $('shutterLog').appendChild(div);
    $('shutterLog').scrollTop = $('shutterLog').scrollHeight;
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

  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
    $('dlgTitle').textContent = opts.title || 'Windows 系统提示';
    $('dlgBody').innerHTML = opts.bodyHtml || '';
    const footer = $('dlgFooter');
    footer.innerHTML = '';

    (opts.buttons || [{ label: '确定', onClick: closeXpModal }]).forEach(function (b) {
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

  function renderQQBuddyList() {
    const filter = ($('qqBuddyFilter').value || '').trim().toLowerCase();
    const list = $('qqBuddyList');
    list.innerHTML = '';

    const groups = ['门店与同事', '历史客户存档'];
    groups.forEach(function (gName) {
      const members = Object.values(window.SZStory.QQ_CONTACTS).filter(function (c) {
        if (c.group !== gName) return false;
        if (!filter) return true;
        return c.name.toLowerCase().includes(filter) || c.sig.toLowerCase().includes(filter);
      });
      if (!members.length) return;

      const onlineCount = members.filter(function (m) { return m.online; }).length;
      const gHead = document.createElement('div');
      gHead.className = 'qq-group-head';
      gHead.textContent = gName + ' (' + onlineCount + '/' + members.length + ')';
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

  function openQQChat(contactId) {
    const c = window.SZStory.QQ_CONTACTS[contactId];
    if (!c) return;
    state.activeQQContact = contactId;
    state.unreadQQ[contactId] = 0;

    $('qqChatTitle').textContent = '与 ' + c.name + ' 交谈中';
    $('qqChatAvatar').src = c.avatar;
    $('qqChatName').textContent = c.name;
    $('qqChatUid').textContent = '(' + c.uid + ')';
    $('qqChatState').textContent = c.online ? '在线' : '2005 停用';
    $('qqChatState').className = 'qq-state-pill ' + (c.online ? 'online' : 'offline');
    $('qqChatSig').textContent = c.sig;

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
      const c = window.SZStory.QQ_CONTACTS[contactId];
      if (msgObj.urgent) {
        showToast('QQ 紧急消息 - ' + c.name, msgObj.text.slice(0, 48) + '...', true);
      }
    }
    renderQQBuddyList();
  }

  function renderQQMessages() {
    const cid = state.activeQQContact;
    const c = window.SZStory.QQ_CONTACTS[cid];
    const msgs = state.qqLogs[cid] || [];
    const box = $('qqMessages');
    box.innerHTML = '';

    msgs.forEach(function (m) {
      const wrap = document.createElement('div');
      const cls = m.from === 'self' ? 'from-self' : (m.from === 'sys' ? 'from-sys' : 'from-other');
      wrap.className = 'qq-msg ' + cls + (m.urgent ? ' qq-msg-urgent' : '');

      const senderLabel = m.from === 'self' ? '周沉_数据恢复' : (m.from === 'sys' ? '系统消息' : c.name);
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
    const c = window.SZStory.QQ_CONTACTS[cid];
    const bar = $('qqQuickReplies');
    bar.innerHTML = '';

    if (!c.online) {
      const note = document.createElement('span');
      note.style.fontSize = '11px';
      note.style.color = '#666';
      note.textContent = '历史停用账号：可点击上方「主页」「传文件」或「历史记录」查阅顾明生前留存线索。';
      bar.appendChild(note);
      return;
    }

    const available = c.replies.filter(function (r) { return !state.qqUsedReplies[r.id]; });
    if (!available.length) {
      const note = document.createElement('span');
      note.style.fontSize = '11px';
      note.style.color = '#556';
      note.textContent = '可直接在下方输入文字提问（如：坏道、0319、福寿堂、卷帘门、报警）。';
      bar.appendChild(note);
      return;
    }

    available.forEach(function (r) {
      const btn = document.createElement('button');
      btn.className = 'qq-reply-chip';
      btn.textContent = r.text;
      btn.addEventListener('click', function () {
        state.qqUsedReplies[r.id] = true;
        pushQQMessage(cid, { from: 'self', time: state.clock, text: r.text });
        setTimeout(function () {
          pushQQMessage(cid, { from: 'other', time: state.clock, text: r.response, link: r.link || null });
          if (r.clueId) discoverClue(r.clueId);
        }, 380);
        renderQQQuickReplies();
      });
      bar.appendChild(btn);
    });
  }

  function renderQQHistory(contactId) {
    const c = window.SZStory.QQ_CONTACTS[contactId];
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
    const c = window.SZStory.QQ_CONTACTS[cid];

    pushQQMessage(cid, { from: 'self', time: state.clock, text: txt });

    if (!c.online) {
      setTimeout(function () {
        pushQQMessage(cid, { from: 'sys', time: state.clock, text: '发送失败：对方账号 21905319 已于 2005年3月 停用，无法接收离线消息。' });
      }, 260);
      return;
    }

    let reply = '收到，外面雨太大信号断断续续的，你先注意锁好门！';
    if (cid === 'laochen') {
      if (txt.includes('坏道') || txt.includes('0714') || txt.includes('命令')) {
        reply = '用 cmd.exe 跑 scanbad F: 查到坏道号后，执行 recover 0714 就能强行把顾明藏的文件拽出来！';
      } else if (txt.includes('密码') || txt.includes('0319')) {
        reply = '顾明最记挂他照相馆的开业纪念日，好像是三月十九号，你可以看看他暗房照片里的挂历。';
      } else {
        reply = '老顾当年人很靠谱，绝不是欠债跑路。你快去翻翻 F: 盘底片和论坛老帖！';
      }
    } else if (cid === 'baoan_li') {
      if (txt.includes('报警') || txt.includes('公安') || txt.includes('救')) {
        reply = '你赶紧在浏览器上锦江公安经侦直报网提交证据编号，我这边也拿对讲机叫总控室打 110！记住死锁卷帘门！';
      } else {
        reply = 'B区走廊灯光忽明忽暗的，你把卷帘门防撬插销插紧，千万别拉门出去！';
      }
    } else if (cid === 'dianzhang') {
      reply = '安全第一！要是这盘真牵扯人命和骗保，别管那三百块了，留好恢复证据直接报锦江经侦网！';
    }

    setTimeout(function () {
      pushQQMessage(cid, { from: 'other', time: state.clock, text: reply });
    }, 420);
  }

  /* -------------------- 2. WINDOWS EXPLORER & VIRTUAL FS -------------------- */
  function getFolderEntries(path) {
    const docs = window.SZStory.DOCUMENTS;
    switch (path) {
      case 'ROOT':
        return [
          { id: 'C', name: '本地磁盘 (C:) - 星火工作站', sub: '可用空间 82.4 GB', icon: 'assets/icons/drive-hdd.svg', type: 'dir', target: 'C', detail: '系统盘：包含数据恢复作业规范与今晚接单流水。' },
          { id: 'D', name: '本地磁盘 (D:) - 门店备份盘', sub: '可用空间 46.1 GB', icon: 'assets/icons/drive-hdd.svg', type: 'dir', target: 'D', detail: '备份盘：保存 2005 年起的老客户维修档案与安全手册。' },
          { id: 'F', name: '损坏硬盘镜像 (F:) - 锦江照相馆', sub: 'SMART 警告：存在坏道扇区', subClass: 'bad-sub', icon: 'assets/icons/hdd-bad.svg', type: 'dir', target: 'F', detail: 'Seagate ST380011A 80GB IDE 只读镜像，检测到人工隔离坏道。' },
          { id: 'RECYCLE', name: '回收站', sub: (2 - state.restoredRecycle.length) + ' 个已删除项目', icon: 'assets/icons/recycle-bin.svg', type: 'dir', target: 'RECYCLE', detail: '存放门店近期删除的草稿与传单，可查看或还原。' }
        ];

      case 'C': {
        const items = [
          { id: 'C_SOP', name: docs.C_SOP.name, sub: '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'C_SOP', detail: '老陈整理的 CMD 坏道扫描与 recover 工具说明。' },
          { id: 'C_ORDER', name: docs.C_ORDER.name, sub: '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'C_ORDER', detail: '2007-07-14 夜班接单流水，含 23:08 神秘现金单。' }
        ];
        state.restoredRecycle.forEach(function (rid) {
          const d = docs[rid];
          if (d) {
            items.push({ id: rid, name: '[已还原] ' + d.name, sub: '从回收站还原', icon: 'assets/icons/file-txt.svg', type: 'doc', target: rid, detail: '已从回收站安全还原至 C:\\星火数据恢复\\。' });
          }
        });
        return items;
      }

      case 'D':
        return [
          { id: 'D_ARCHIVE', name: docs.D_ARCHIVE.name, sub: '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'D_ARCHIVE', detail: '记录顾明 2005-03-18 紧急购盘与询问坏道隐藏术的经过。' },
          { id: 'D_SHUTTER', name: docs.D_SHUTTER.name, sub: '文本文档 · 1 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'D_SHUTTER', detail: '星火电脑城 B 区夜间卷帘门反锁与应急处置说明。' }
        ];

      case 'F': {
        const fItems = [
          { id: 'F_PORTRAITS', name: '客户成片库', sub: '文件夹 · 2 项', icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_PORTRAITS', detail: '2004-2005 委托精修黑白成片与修图手记。' },
          { id: 'F_RAW', name: '原始底片_补拍委托', sub: '文件夹 · 3 项', icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_RAW', detail: '高动态暗房 RAW 底片、业务单扫描件与暗房工作台照片。' },
          { id: 'F_AUDIO', name: '奥林巴斯录音笔', sub: '文件夹 · 1 项', icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_AUDIO', detail: '顾明 2005 年 3 月用奥林巴斯数字录音笔录制的语音备忘。' },
          { id: 'F_ENC', name: '损坏扇区_加密卷', sub: '文件夹 · ' + (state.decryptedLedger ? '已解密' : '口令锁定'), icon: 'assets/icons/folder.svg', type: 'dir', target: 'F_ENC', detail: '顾明使用 4 位数字口令加密封存的核心账目。' }
        ];
        if (state.recovered0714) {
          fItems.push({
            id: 'F_RECOVERED',
            name: '已恢复扇区_0714',
            sub: 'CMD 抢救成功 · 2 项',
            subClass: 'bad-sub',
            icon: 'assets/icons/hdd-bad.svg',
            type: 'dir',
            target: 'F_RECOVERED',
            detail: '通过 recover 0714 强行抢救出的 2 个孤立坏道文件！'
          });
        }
        return fItems;
      }

      case 'F_PORTRAITS':
        return [
          { id: 'p01', name: 'studio-portrait-01.jpg', sub: 'JPEG 图像 · 委托单 #02', icon: 'assets/icons/file-img.svg', type: 'photo', target: 'portrait01', detail: '2004/11/06 委托单 #02（李德福老人肖像）。' },
          { id: 'F_SUMMARY', name: docs.F_SUMMARY.name, sub: '文本文档 · 2 KB', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'F_SUMMARY', detail: '顾明记录四单福寿堂加急遗照的七日死亡规律。' }
        ];

      case 'F_RAW':
        return [
          { id: 'p04', name: 'studio-order04-raw.jpg', sub: 'RAW 底片 · 严重欠曝', icon: 'assets/icons/photo-neg.svg', type: 'photo', target: 'order04', detail: '2005/03/12 委托单 #04 RAW 底片，建议在图片查看器提高曝光。' },
          { id: 'prc', name: 'fushoutang-receipt-scan.jpg', sub: '业务单 No.0047 扫描件', icon: 'assets/icons/file-img.svg', type: 'photo', target: 'receipt0047', detail: '沈国安业务单存根，右下角核验栏被厚重黑墨遮盖。' },
          { id: 'pdk', name: 'guming-desk-2005.jpg', sub: '暗房工作台留影_2005', icon: 'assets/icons/file-img.svg', type: 'photo', target: 'desk2005', detail: '2005 年 3 月 19 日顾明暗房桌面留影，含挂历与纸牌警告。' }
        ];

      case 'F_AUDIO':
        return [
          { id: 'aud1', name: 'REC_20050312_顾明工作备忘.mp3', sub: 'MP3 音频 · 00:28', icon: 'assets/icons/file-audio.svg', type: 'audio', target: 'memo01', detail: '点击将在千千静听中播放顾明 2005-03-12 真实中文语音备忘。' }
        ];

      case 'F_ENC': {
        const list = [
          {
            id: 'enc_vol',
            name: '台账与真相_加密卷.enc',
            sub: state.decryptedLedger ? '已解密 (密码: 0319)' : '4位数字口令加密卷',
            icon: 'assets/icons/file-lock.svg',
            type: 'enc',
            target: 'F_LEDGER',
            detail: state.decryptedLedger ? '加密卷已成功解开，可直接打开下方台账原文。' : '需要顾明照相馆开业日期 4 位数字密码方可解密。'
          }
        ];
        if (state.decryptedLedger) {
          list.push({
            id: 'F_LEDGER',
            name: docs.F_LEDGER.name,
            sub: '已解密证据文本 · 3 KB',
            subClass: 'bad-sub',
            icon: 'assets/icons/file-txt.svg',
            type: 'doc',
            target: 'F_LEDGER',
            detail: '福寿堂骗保害命核心台账，含证据编号 JJ-2005-0319-FS 及坏道 0714 提示！'
          });
        }
        return list;
      }

      case 'F_RECOVERED':
        return [
          { id: 'aud2', name: 'REC_20050319_最后留言.mp3', sub: 'MP3 音频 · 00:33 [坏道抢救]', subClass: 'bad-sub', icon: 'assets/icons/file-audio.svg', type: 'audio', target: 'memolast', detail: '顾明 2005-03-19 凌晨遇险前录制的最后紧急语音遗言！' },
          { id: 'pshut', name: 'shop-shutter-0714.jpg', sub: 'JPEG · 2007/07/14 23:04 [!]', subClass: 'bad-sub', icon: 'assets/icons/photo-neg.svg', type: 'photo', target: 'shutter0714', detail: '竟是在今晚 23:04 拍自你 14 号铺门外的实拍照片！请立即拉高曝光检查黑暗玻璃倒影！' }
        ];

      case 'RECYCLE': {
        const recItems = [];
        if (!state.restoredRecycle.includes('R_WARN')) {
          recItems.push({ id: 'R_WARN', name: docs.R_WARN.name, sub: '已删除 · 2007-06-28', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'R_WARN', detail: '上任技术员小赵留下的离职警示草稿。' });
        }
        if (!state.restoredRecycle.includes('R_FLYER')) {
          recItems.push({ id: 'R_FLYER', name: docs.R_FLYER.name, sub: '已删除 · 2007-07-13', icon: 'assets/icons/file-txt.svg', type: 'doc', target: 'R_FLYER', detail: '走廊扫到的福寿堂传单，附带 2007 黄页网址。' });
        }
        return recItems;
      }

      default:
        return [];
    }
  }

  const PATH_LABELS = {
    ROOT: '我的电脑',
    C: 'C:\\星火数据恢复',
    D: 'D:\\门店备份',
    F: 'F:\\坏道镜像_锦江照相馆',
    F_PORTRAITS: 'F:\\坏道镜像_锦江照相馆\\客户成片库',
    F_RAW: 'F:\\坏道镜像_锦江照相馆\\原始底片_补拍委托',
    F_AUDIO: 'F:\\坏道镜像_锦江照相馆\\奥林巴斯录音笔',
    F_ENC: 'F:\\坏道镜像_锦江照相馆\\损坏扇区_加密卷',
    F_RECOVERED: 'F:\\坏道镜像_锦江照相馆\\已恢复扇区_0714',
    RECYCLE: '回收站'
  };

  const PATH_PARENTS = {
    C: 'ROOT',
    D: 'ROOT',
    F: 'ROOT',
    RECYCLE: 'ROOT',
    F_PORTRAITS: 'F',
    F_RAW: 'F',
    F_AUDIO: 'F',
    F_ENC: 'F',
    F_RECOVERED: 'F'
  };

  function navigateExplorer(path, skipHistory) {
    if (!skipHistory && state.expPath !== path) {
      state.expBackStack.push(state.expPath);
      state.expFwdStack = [];
    }
    state.expPath = path;
    state.expSelected = null;

    const label = PATH_LABELS[path] || path;
    $('expAddressInput').value = label;
    $('expTitleText').textContent = label;
    $('expTitleIcon').src = path === 'RECYCLE'
      ? 'assets/icons/recycle-bin.svg'
      : (path.startsWith('F') ? 'assets/icons/hdd-bad.svg' : 'assets/icons/my-computer.svg');

    $('expBack').disabled = state.expBackStack.length === 0;
    $('expFwd').disabled = state.expFwdStack.length === 0;
    $('expUp').disabled = !PATH_PARENTS[path];

    const banner = $('expBanner');
    if (path === 'F') {
      banner.classList.remove('hidden');
      banner.innerHTML = state.recovered0714
        ? '<span>已通过命令行抢救 <strong>0714 坏道</strong>，请进入「已恢复扇区_0714」检查关键语音与实拍照片！</span>'
        : '<span><strong>SMART 坏道提示：</strong>本盘检测到 1 个隔离坏道未在目录树显示，可点击上方「坏道检测」进入命令行排查。</span><button class="xp-btn xp-btn-xs" id="expBannerCmdBtn">打开 cmd.exe</button>';
      const bBtn = $('expBannerCmdBtn');
      if (bBtn) bBtn.addEventListener('click', function () { openWindow('winCmd'); });
    } else if (path === 'RECYCLE') {
      banner.classList.remove('hidden');
      const rem = 2 - state.restoredRecycle.length;
      banner.innerHTML = rem > 0
        ? '<span>回收站内有 ' + rem + ' 个被删除的门店文件，可直接点击查阅，或一键还原至 C:\\星火数据恢复\\。</span><button class="xp-btn xp-btn-xs" id="expRestoreAllBtn">还原全部文件</button>'
        : '<span>回收站已清空，原文件已全部还原至 C:\\星火数据恢复\\。</span>';
      const rBtn = $('expRestoreAllBtn');
      if (rBtn) {
        rBtn.addEventListener('click', function () {
          ['R_WARN', 'R_FLYER'].forEach(function (rid) {
            if (!state.restoredRecycle.includes(rid)) state.restoredRecycle.push(rid);
          });
          window.SZAudio.playSuccess();
          showToast('回收站还原成功', '已将 2 个文件还原至 C:\\星火数据恢复\\。');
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
      grid.innerHTML = '<div style="color:#666; padding:16px;">此文件夹为空。</div>';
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
            '<div style="margin-top:8px;"><button class="xp-btn xp-btn-xs" id="expSideOpenBtn">打开此项</button>' +
            (path === 'RECYCLE' ? ' <button class="xp-btn xp-btn-xs" id="expSideRestoreBtn">还原文件</button>' : '') + '</div>';

          $('expSideOpenBtn').addEventListener('click', function () { openExplorerItem(item); });
          const sr = $('expSideRestoreBtn');
          if (sr) {
            sr.addEventListener('click', function () {
              if (!state.restoredRecycle.includes(item.id)) {
                state.restoredRecycle.push(item.id);
                window.SZAudio.playSuccess();
                showToast('文件已还原', item.name + ' 已还原至 C:\\星火数据恢复\\');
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

    $('expStatusLeft').textContent = items.length + ' 个对象';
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
    showXpModal({
      icon: 'assets/icons/file-lock.svg',
      title: '解密加密卷 - 台账与真相_加密卷.enc',
      bodyHtml: '<div class="dlg-row">' +
        '<img src="assets/icons/file-lock.svg" alt="" class="dlg-big-icon">' +
        '<div><div>此卷由顾明使用 4 位数字口令加密（提示：顾明照相馆开业日期，可在暗房照片挂历或数码摄影人论坛查找）。</div>' +
        '<input type="password" id="encPwdInput" class="dlg-input" maxlength="8" placeholder="输入 4 位数字密码..." autocomplete="off">' +
        '<div id="encPwdErr" class="dlg-error hidden">密码错误！请确认照相馆开业纪念日的四位月日数字。</div></div></div>',
      buttons: [
        {
          label: '解密打开',
          onClick: function () {
            const val = ($('encPwdInput').value || '').trim();
            if (val === '0319') {
              closeXpModal();
              state.decryptedLedger = true;
              window.SZAudio.playSuccess();
              discoverClue('decrypt_ledger');
              if (state.expPath === 'F_ENC') navigateExplorer('F_ENC', true);
              openNotepadDoc('F_LEDGER');
              setTimeout(function () {
                triggerAct3Climax('台账刚一解密，卷帘门外就传来了沉重的铁器刮擦声！');
              }, 900);
            } else {
              window.SZAudio.playXpWarn();
              $('encPwdErr').classList.remove('hidden');
            }
          }
        },
        { label: '取消', onClick: closeXpModal }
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
    const d = window.SZStory.DOCUMENTS[docId];
    if (!d) return;
    $('npTitleText').textContent = d.title;
    $('npContent').textContent = d.content;
    $('npStatusLeft').textContent = '档案：' + d.name;
    const lines = d.content.split('\n').length;
    $('npStatusRight').textContent = '共 ' + lines + ' 行';
    openWindow('winNotepad');
  }

  function openNotepadSource(title, sourceCode) {
    $('npTitleText').textContent = title + ' - 网页源代码 [记事本]';
    $('npContent').textContent = sourceCode;
    $('npStatusLeft').textContent = 'HTML 源代码检查模式';
    $('npStatusRight').textContent = '共 ' + sourceCode.split('\n').length + ' 行';
    openWindow('winNotepad');
  }

  /* -------------------- 4. INTERNET EXPLORER 6.0 -------------------- */
  let currentPageObj = null;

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
    $('ieStatusLeft').textContent = '已完成';
    $('ieStatusRight').textContent = url.includes('192.168.') ? '本地 Intranet' : 'Internet';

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

  function openIESidepane(mode) {
    const pane = $('ieSidepane');
    const list = $('ieSideList');
    const isSameOpen = !pane.classList.contains('hidden') && pane.getAttribute('data-mode') === mode;
    if (isSameOpen) {
      pane.classList.add('hidden');
      return;
    }
    pane.setAttribute('data-mode', mode);
    pane.classList.remove('hidden');
    list.innerHTML = '';

    if (mode === 'favorites') {
      $('ieSideTitle').textContent = '收藏夹';
      window.SZPages.FAVORITES.forEach(function (f) {
        const b = document.createElement('button');
        b.className = 'ie-side-item';
        b.textContent = f.title;
        b.addEventListener('click', function () { navigateIE(f.url); });
        list.appendChild(b);
      });
    } else {
      $('ieSideTitle').textContent = '历史记录';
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
      fb.textContent = '核验失败：涉案台账证据编号无效！请先解密 F:\\损坏扇区_加密卷\\台账与真相_加密卷.enc 获取准确编号（格式：JJ-XXXX-XXXX-XX）。';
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
    window.SZStory.PHOTOS.forEach(function (p) {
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

  function openPhotoViewer(photoId) {
    const p = window.SZStory.PHOTOS.find(function (x) { return x.id === photoId && x.unlocked; }) || window.SZStory.PHOTOS[0];
    state.viewerPhotoId = p.id;
    state.viewerZoom = 1;
    state.viewerRot = 0;
    state.viewerExp = 100;
    state.viewerCont = 100;

    $('expSlider').value = 100;
    $('contSlider').value = 100;
    $('viewerTitleText').textContent = p.fileName + ' - 图片和传真查看器';
    $('viewerImg').src = p.src;
    $('viewerExif').textContent = p.exif;
    $('viewerDiscovery').classList.add('hidden');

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

    const p = window.SZStory.PHOTOS.find(function (x) { return x.id === state.viewerPhotoId; });
    const discBox = $('viewerDiscovery');
    if (p && p.hasPuzzle && exp >= 320) {
      discBox.textContent = p.revealText;
      discBox.classList.remove('hidden');

      let firstTime = false;
      if (p.id === 'order04' && !state.revealedOrder04) { state.revealedOrder04 = true; firstTime = true; }
      if (p.id === 'receipt0047' && !state.revealedReceipt) { state.revealedReceipt = true; firstTime = true; }
      if (p.id === 'shutter0714' && !state.revealedShutter) { state.revealedShutter = true; firstTime = true; }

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
    const unlocked = window.SZStory.PHOTOS.filter(function (p) { return p.unlocked; });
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

  function renderPlaylist() {
    const box = $('ttpPlaylist');
    box.innerHTML = '';
    window.SZStory.AUDIO_TRACKS.forEach(function (t, i) {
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
    let line = track.cues[0].text;
    for (let i = 0; i < track.cues.length; i++) {
      if (curSec >= track.cues[i].t) line = track.cues[i].text;
    }
    $('ttpSubLine').textContent = line;
  }

  function openPlayerTrack(trackId) {
    const track = window.SZStory.AUDIO_TRACKS.find(function (t) { return t.id === trackId && t.unlocked; }) || window.SZStory.AUDIO_TRACKS[0];
    state.playerTrackId = track.id;
    $('ttpTrackTitle').textContent = track.title;
    $('ttpTime').textContent = '00:00 / ' + formatSec(track.durationSec);
    $('ttpSeek').value = 0;
    $('ttpPlayPause').textContent = '暂停';
    updateTranscript(track, 0);
    renderPlaylist();
    openWindow('winPlayer');

    if (track.clueId) {
      discoverClue(track.clueId);
    }

    window.SZAudio.playTrack(
      track,
      function (cur, dur) {
        const total = isFinite(dur) && dur > 0 ? dur : track.durationSec;
        $('ttpTime').textContent = formatSec(cur) + ' / ' + formatSec(total);
        $('ttpSeek').value = total > 0 ? ((cur / total) * 100).toFixed(1) : 0;
        updateTranscript(track, cur);
      },
      function () {
        $('ttpPlayPause').textContent = '播放';
        $('ttpSubLine').textContent = '【播放完毕】' + track.cues[track.cues.length - 1].text;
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
    $('cmdOutput').innerHTML = '';
    cmdPrint('Microsoft Windows XP [版本 5.1.2600]');
    cmdPrint('(C) 版权所有 1985-2001 Microsoft Corp.');
    cmdPrint('星火数据恢复专用命令行已挂载只读镜像盘 F: (Seagate ST380011A 80GB IDE)。');
    cmdPrint('输入 help 查看可用数据恢复指令。', 'cmd-line-cyan');
    cmdPrint('');
  }

  function unlockRecoveredAssets(silent) {
    state.recovered0714 = true;
    const shutterPhoto = window.SZStory.PHOTOS.find(function (p) { return p.id === 'shutter0714'; });
    if (shutterPhoto) shutterPhoto.unlocked = true;
    const lastAudio = window.SZStory.AUDIO_TRACKS.find(function (t) { return t.id === 'memolast'; });
    if (lastAudio) lastAudio.unlocked = true;

    renderViewerTabs();
    renderPlaylist();
    if (state.expPath === 'F' || state.expPath === 'F_RECOVERED') {
      navigateExplorer(state.expPath, true);
    }
    if (!silent) {
      discoverClue('sector_0714');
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

    state.cmdHistory.push(cmdLine);
    state.cmdHistIdx = state.cmdHistory.length;
    cmdPrint('C:\\星火数据恢复>' + cmdLine);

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
      cmdPrint('可用数据恢复命令列表：', 'cmd-line-cyan');
      cmdPrint('  diskinfo           查看挂载硬盘型号与 SMART 健康表');
      cmdPrint('  chkdsk F:          检查 F: 盘 NTFS 文件系统与孤立坏簇');
      cmdPrint('  scanbad F:         深度扫描被标记为坏道的物理扇区');
      cmdPrint('  recover <扇区号>   强制抢救指定坏道扇区中的隐藏文件');
      cmdPrint('  dir [盘符]         列举 C: / D: / F: 目录内容');
      cmdPrint('  format F:          【危险】永久销毁格式化 F: 盘');
      cmdPrint('  cls / exit         清屏 / 退出命令行');
      cmdPrint('');
      return;
    }

    if (lower === 'diskinfo' || lower === 'smart f:') {
      window.SZAudio.playHddSeek();
      cmdPrint('------------------------------------------------------------');
      cmdPrint(' [0] WDC WD1600AAJB-00WRA0   160GB IDE   状态: 正常 (C:, D:)');
      cmdPrint(' [1] Seagate ST380011A        80GB IDE   状态: SMART 警告 (F:)', 'cmd-line-warn');
      cmdPrint('     - 固件版本: 3.06 | 通电时长: 6,412 小时 | 温度: 47 C');
      cmdPrint('     - 05 Reallocated Sectors Count : 1  [人工标记异常]', 'cmd-line-err');
      cmdPrint('     - C5 Current Pending Sector    : 1  [疑似藏匿数据]', 'cmd-line-warn');
      cmdPrint('------------------------------------------------------------');
      cmdPrint('建议执行 chkdsk F: 或 scanbad F: 定位异常扇区。', 'cmd-line-cyan');
      cmdPrint('');
      return;
    }

    if (lower === 'chkdsk f:' || lower === 'chkdsk') {
      window.SZAudio.playHddSeek();
      cmdPrint('文件系统的类型是 NTFS。卷标是 锦江照相馆_80G。');
      cmdPrint('正在校验文件 (阶段 1/3)... 完成。已索引 4 个可见文件夹。');
      cmdPrint('正在校验坏簇表 (阶段 2/3)...');
      cmdPrint('发现 1 个被人为标记为 $BadClus 的隔离扇区：Sector 0714 (LBA 0x02CA)！', 'cmd-line-warn');
      cmdPrint('提示：常规系统跳过该扇区，请运行 scanbad F: 识别内部文件头。', 'cmd-line-cyan');
      cmdPrint('');
      return;
    }

    if (lower === 'scanbad f:' || lower === 'scanbad') {
      state.cmdBusy = true;
      window.SZAudio.playHddSeek();
      const prog = cmdPrint('正在深度扫描 ST380011A 坏道表 [----------] 0%', 'cmd-line-cyan');
      let step = 0;
      const timer = setInterval(function () {
        step += 2;
        const filled = '█'.repeat(step);
        const empty = '-'.repeat(10 - step);
        prog.textContent = '正在深度扫描 ST380011A 坏道表 [' + filled + empty + '] ' + (step * 10) + '%';
        if (step >= 10) {
          clearInterval(timer);
          state.cmdBusy = false;
          state.scanbadDone = true;
          cmdPrint('扫描完成！锁定人工隔离坏道扇区：0714 (LBA 0x02CA)', 'cmd-line-ok');
          cmdPrint('检测到 2 个完整文件签名：', 'cmd-line-warn');
          cmdPrint('  [1] ID3v2 / MP3 音频流  (2005-03-19 02:09) — REC_20050319_最后留言.mp3');
          cmdPrint('  [2] EXIF  / JPEG 图像流 (2007-07-14 23:04) — shop-shutter-0714.jpg  <!! 时间异常 !!>', 'cmd-line-err');
          cmdPrint('请输入  recover 0714  强制抢救该扇区全部文件！', 'cmd-line-ok');
          cmdPrint('');
          ensureRecoverChipVisible();
        }
      }, 110);
      return;
    }

    if (lower === 'recover 0714') {
      if (state.recovered0714) {
        cmdPrint('扇区 0714 已成功抢救至 F:\\已恢复扇区_0714\\，请直接在「我的电脑」或「图片查看器 / 千千静听」打开！', 'cmd-line-ok');
        cmdPrint('');
        return;
      }
      state.cmdBusy = true;
      window.SZAudio.playHddSeek();
      cmdPrint('警告：正在绕过 $BadClus 坏道屏蔽表，强行读取物理扇区 0714...', 'cmd-line-warn');
      const prog = cmdPrint('强行提取坏道数据 [----------] 0%', 'cmd-line-cyan');
      let step = 0;
      const timer = setInterval(function () {
        step += 2;
        const filled = '█'.repeat(step);
        const empty = '-'.repeat(10 - step);
        prog.textContent = '强行提取坏道数据 [' + filled + empty + '] ' + (step * 10) + '%';
        if (step === 6) window.SZAudio.playHddSeek();
        if (step >= 10) {
          clearInterval(timer);
          state.cmdBusy = false;
          window.SZAudio.playSuccess();
          unlockRecoveredAssets(false);
          prog.textContent = '强行提取坏道数据 [██████████] 100% — 2 files salvaged!';
          prog.className = 'cmd-line-ok';
          cmdPrint('成功导出至目录：F:\\已恢复扇区_0714\\', 'cmd-line-ok');
          cmdPrint('  -> REC_20050319_最后留言.mp3 （已同步加入千千静听列表）', 'cmd-line-ok');
          cmdPrint('  -> shop-shutter-0714.jpg     （已同步加入图片查看器 · 拍摄于今晚 23:04！）', 'cmd-line-err');
          cmdPrint('警告：检测到 23:04 照片拍摄地点即为星火电脑城 B区14号 门外！', 'cmd-line-err');
          cmdPrint('');
          showToast('坏道 0714 抢救成功', '已解锁《最后留言.mp3》与今晚 23:04 门外实拍《shop-shutter-0714.jpg》！', true);
          setTimeout(function () {
            triggerAct3Climax('你刚刚提取出 0714 坏道里的 23:04 门外偷拍照片，门外立刻传来撬门巨响！');
          }, 850);
        }
      }, 130);
      return;
    }

    if (lower.startsWith('recover')) {
      cmdPrint('错误：未指定有效坏道扇区号。请先运行 scanbad F: 确认坏道编号（如 recover 0714）。', 'cmd-line-err');
      cmdPrint('');
      return;
    }

    if (lower === 'dir' || lower === 'dir f:' || lower === 'dir f:\\') {
      cmdPrint(' 驱动器 F 中的卷是 锦江照相馆_80G');
      cmdPrint(' 2005-03-18  <DIR>  客户成片库');
      cmdPrint(' 2005-03-18  <DIR>  原始底片_补拍委托');
      cmdPrint(' 2005-03-18  <DIR>  奥林巴斯录音笔');
      cmdPrint(' 2005-03-19  <DIR>  损坏扇区_加密卷');
      if (state.recovered0714) {
        cmdPrint(' 2007-07-14  <DIR>  已恢复扇区_0714   [REC_20050319_最后留言.mp3, shop-shutter-0714.jpg]', 'cmd-line-ok');
      }
      cmdPrint('');
      return;
    }

    if (lower === 'dir c:' || lower === 'dir c:\\') {
      cmdPrint(' C:\\星火数据恢复\\ : 作业规范与CMD工具说明.txt, 2007-07-14_接单流水.txt');
      cmdPrint('');
      return;
    }

    if (lower === 'dir d:' || lower === 'dir d:\\') {
      cmdPrint(' D:\\门店备份\\ : 老客户维修档案_2005.txt, B区卷帘门应急手册.txt');
      cmdPrint('');
      return;
    }

    if (lower === 'format f:') {
      window.SZAudio.playXpWarn();
      cmdPrint('【高危操作警告】格式化将彻底销毁 F: 盘全部底片、录音与犯罪证据！', 'cmd-line-err');
      cmdPrint('如果执意销毁证据以换取脱身，请输入：format F: /y', 'cmd-line-warn');
      cmdPrint('');
      return;
    }

    if (lower === 'format f: /y') {
      cmdPrint('正在执行全盘低级覆写 0x00 ... [██████████] 100% 完成。', 'cmd-line-err');
      setTimeout(function () { triggerEnding('ENDING_01'); }, 450);
      return;
    }

    cmdPrint("'" + cmdLine + "' 不是内部或外部命令，也不是可运行的程序。输入 help 查看可用命令。", 'cmd-line-warn');
    cmdPrint('');
  }

  /* -------------------- 8. EVIDENCE NOTEBOOK -------------------- */
  function renderCluesWindow() {
    const actLabels = { 1: '第一幕：接单与初探', 2: '第二幕：抽丝剥茧', 3: '第三幕：暴雨围城' };
    $('cluesActName').textContent = actLabels[state.act] || actLabels[1];

    const foundCount = window.SZStory.CLUE_DEFS.filter(function (d) { return !!state.clues[d.id]; }).length;
    $('cluesCount').textContent = foundCount + ' / ' + window.SZStory.CLUE_DEFS.length;

    const passFound = state.decryptedLedger || !!state.clues.photo_desk;
    const caseFound = state.decryptedLedger;
    const policyFound = state.revealedOrder04 || state.revealedReceipt;
    const sectorFound = state.revealedReceipt || state.inspectedFushoutangSource;

    setCodeChip('codePass', passFound, '0319', '未破译');
    setCodeChip('codeCase', caseFound, 'JJ-2005-0319-FS', '未获取');
    setCodeChip('codePolicy', policyFound, 'FS-2005-0419', '未显影');
    setCodeChip('codeSector', sectorFound, '714-FS', '未确认');

    const list = $('cluesList');
    list.innerHTML = '';
    if (!foundCount) {
      list.innerHTML = '<div style="color:#666; padding:12px;">尚未记录关键铁证。建议从 QQ 联系人（隔壁老陈、顾明历史记录）与 F:\\ 盘底片/录音入手。</div>';
    } else {
      window.SZStory.CLUE_DEFS.forEach(function (def) {
        if (!state.clues[def.id]) return;
        const item = document.createElement('div');
        item.className = 'clue-entry';
        item.innerHTML = '<strong>' + escapeHtml(def.title) + '</strong><div>' + escapeHtml(def.desc) + '</div>';
        list.appendChild(item);
      });
    }

    let hint = '先看看 QQ 里的隔壁老陈与顾明历史记录，并进入「我的电脑 -> F: 盘」浏览照片与录音。';
    if (!state.decryptedLedger) {
      hint = '线索方向：检查 F:\\原始底片_补拍委托\\ 里的暗房工作台照片挂历或数码摄影人论坛签名档，找出加密卷 4 位密码！';
    } else if (!state.recovered0714) {
      hint = '线索方向：打开「命令提示符 (cmd.exe)」运行 scanbad F: 与 recover 0714，抢救坏道里的最终语音与门外实拍！';
    } else if (!policyFound || !sectorFound) {
      hint = '真结局方向：在「图片查看器」将 04 号底片与 No.0047 收据曝光拉高至 320% 以上，或查看福寿堂黄页源代码！';
    } else {
      hint = '全套铁证已齐备！确认反锁卷帘门后，立刻前往「锦江公安经侦线索直报平台」三码齐填触发隐藏真结局！';
    }
    $('cluesHintText').textContent = hint;
  }

  function setCodeChip(elId, isFound, val, fallback) {
    const el = $(elId);
    el.textContent = isFound ? val : fallback;
    el.className = isFound ? 'found' : '';
  }

  /* -------------------- 9. ENDINGS -------------------- */
  function triggerEnding(endingId) {
    const end = window.SZStory.ENDINGS[endingId];
    if (!end) return;

    window.SZAudio.stopTrack();
    if (end.isTrue) {
      window.SZAudio.playSuccess();
      $('xpDesktop').classList.remove('act3-storm');
      setClock('06:15');
    } else {
      window.SZAudio.playXpWarn();
    }

    const card = $('endingCard');
    card.className = 'ending-card' + (end.isTrue ? ' true-end' : '');
    $('endingBadge').textContent = end.badge;
    $('endingTitle').textContent = end.title;
    $('endingSubtitle').textContent = end.subtitle;
    $('endingProse').innerHTML = end.prose.map(function (p) { return '<p>' + escapeHtml(p) + '</p>'; }).join('');

    const foundCount = window.SZStory.CLUE_DEFS.filter(function (d) { return !!state.clues[d.id]; }).length;
    $('endingSummary').innerHTML =
      '<div><strong>本次值班取证报告：</strong></div>' +
      '<div>· 已收集关键线索：' + foundCount + ' / ' + window.SZStory.CLUE_DEFS.length + '</div>' +
      '<div>· 加密台账解密 (0319)：' + (state.decryptedLedger ? '已完成' : '未完成') + '</div>' +
      '<div>· 坏道 0714 扇区抢救：' + (state.recovered0714 ? '已抢救 (2 份核心物证)' : '未抢救') + '</div>' +
      '<div>· 暗部显影 / 墨渍透视：' + ((state.revealedOrder04 || state.revealedReceipt) ? '已显影 (FS-2005-0419 / 714-FS)' : '未完成') + '</div>';

    const tipEl = $('endingTip');
    if (end.tip) {
      tipEl.textContent = end.tip;
      tipEl.classList.remove('hidden');
    } else {
      tipEl.classList.add('hidden');
    }

    $('endingOverlay').classList.remove('hidden');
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
        renderPlaylist();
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
        openWindow('winShutter');
        break;
      case 'clues':
        renderCluesWindow();
        openWindow('winClues');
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
    renderQQBuddyList();
    renderViewerTabs();
    renderPlaylist();
    renderCluesWindow();
    navigateExplorer('ROOT', true);
    navigateIE('http://www.jinjiang-so.cn/', true);
    openWindow('winQQMain');

    setTimeout(function () {
      window.SZAudio.playQqMsg();
      showToast('F: 盘镜像已挂载', '检测到 ST380011A 80GB 存在坏道，且 QQ 有 3 条新消息。');
    }, 450);
  }

  /* -------------------- Event Binding -------------------- */
  function bindEvents() {
    // Title screen
    if (hasSavedProgress()) {
      $('btnContinueSave').classList.remove('hidden');
    }
    $('btnPowerOn').addEventListener('click', function () {
      try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
      startBootSequence(false);
    });
    $('btnContinueSave').addEventListener('click', function () {
      loadProgress();
      startBootSequence(true);
    });
    $('btnSkipBoot').addEventListener('click', finishBoot);
    window.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !$('bootOverlay').classList.contains('hidden')) {
        finishBoot();
      }
    });

    // Desktop icons (single click selects & opens cleanly on click OR double click — let's open on single click for snappy web UX while highlighting!)
    document.querySelectorAll('.desk-icon').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('.desk-icon').forEach(function (x) { x.classList.remove('selected'); });
        btn.classList.add('selected');
        const app = btn.getAttribute('data-app');
        const target = btn.getAttribute('data-path') || btn.getAttribute('data-file') || '';
        handleAppAction(app, target);
      });
    });

    // Window buttons (minimize, maximize, close) & focus on mousedown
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

    // Dropdown menu items inside XP windows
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
      try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
      window.location.reload();
    });

    $('trayNet').addEventListener('click', function () {
      showToast('ADSL 宽带状态', '已连接至锦江电信 ADSL (2.0 Mbps) · 内网 192.168.0.14 畅通。');
    });
    $('trayQQ').addEventListener('click', function () {
      handleAppAction('qqmain');
    });
    $('traySound').addEventListener('click', toggleGlobalMute);
    $('toastClose').addEventListener('click', function () { $('xpToast').classList.add('hidden'); });
    $('dlgCloseX').addEventListener('click', closeXpModal);

    // QQ Controls
    $('qqBuddyFilter').addEventListener('input', renderQQBuddyList);
    $('qqSelfStatus').addEventListener('change', function () {
      const m = { online: 'B区14号夜班 · 硬盘恢复接单中', busy: '专注抢救坏道中，请稍候', away: '巡查卷帘门，暂时离开' };
      $('qqSelfSig').textContent = m[$('qqSelfStatus').value] || m.online;
    });
    $('qqBtnSysNotice').addEventListener('click', function () {
      showToast('QQ 2007 安全提示', '请勿轻信陌生人转账要求；如需查证本地商户，请使用 IE 访问锦江热线或黄页。');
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
      pushQQMessage(state.activeQQContact, { from: 'sys', time: state.clock, text: '你发送了一个窗口抖动。' });
    });
    $('qqActFile').addEventListener('click', function () {
      const c = window.SZStory.QQ_CONTACTS[state.activeQQContact];
      if (!c || !c.sharedFile) return;
      pushQQMessage(c.id, {
        from: 'sys',
        time: state.clock,
        text: '已调出与 ' + c.name + ' 关联的共享文件/快捷链接：',
        link: c.sharedFile
      });
    });
    $('qqActHome').addEventListener('click', function () {
      const c = window.SZStory.QQ_CONTACTS[state.activeQQContact];
      if (c && c.homeUrl) handleAppAction('ie', c.homeUrl);
    });
    $('qqActHist').addEventListener('click', function () {
      $('qqHistoryDrawer').classList.toggle('hidden');
    });
    $('qqHistClose').addEventListener('click', function () {
      $('qqHistoryDrawer').classList.add('hidden');
    });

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
        if (cmd === 'about') showXpModal({ title: '关于 Windows XP', bodyHtml: 'Microsoft Windows XP Professional Service Pack 2 (2007 星火数据恢复定制版)。' });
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
    $('ieStop').addEventListener('click', function () { $('ieStatusLeft').textContent = '已停止加载'; });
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

    document.querySelectorAll('[data-ie-url]').forEach(function (btn) {
      btn.addEventListener('click', function () { navigateIE(btn.getAttribute('data-ie-url')); });
    });
    document.querySelectorAll('[data-ie-cmd]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const c = btn.getAttribute('data-ie-cmd');
        if (c === 'home') navigateIE('http://www.jinjiang-so.cn/');
        if (c === 'refresh') navigateIE(state.ieUrl, true);
        if (c === 'close') closeWindow('winIE');
        if (c === 'source') triggerViewSource();
        if (c === 'favorites') openIESidepane('favorites');
        if (c === 'history') openIESidepane('history');
        if (c === 'about') showXpModal({ title: '关于 Internet Explorer', bodyHtml: 'Microsoft Internet Explorer 6.0.2900.2180 (SP2) · 128位密码强度。' });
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
        $('ttpPlayPause').textContent = playing ? '暂停' : '播放';
      }
    });
    $('ttpStop').addEventListener('click', function () {
      window.SZAudio.stopTrack();
      $('ttpPlayPause').textContent = '播放';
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
          showToast('记事本', '已复制当前文档内容。');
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
      state.shutterLocked = true;
      window.SZAudio.playDeadboltLock();
      $('shutterDoorState').textContent = '已彻底拉落贴地';
      $('shutterDoorState').className = 'safe';
      $('shutterBoltState').textContent = '钢制防撬插销已死锁！';
      $('shutterBoltState').className = 'safe';
      $('btnLockShutter').textContent = '内插销已死锁（正在坚守取证）';
      $('deskIconShutter').classList.remove('alert-pulse');
      appendShutterLog('[' + state.clock + '] 已将卷帘门拉落到底并扣死钢制内插销！门外撬棍暂时无法破门，请立刻在 IE 前往锦江公安经侦直报网提交证据！');
      showToast('卷帘门已死锁', '钢制插销已扣死！请尽快通过 IE 浏览器向锦江市公安局经侦直报平台提交证据！');
      saveProgress();
    });

    $('btnDestroyDrive').addEventListener('click', function () {
      showXpModal({
        icon: 'assets/icons/warn-xp.svg',
        title: '确认强行毁盘并丢出门外？',
        bodyHtml: '一旦砸毁/抹除 80GB 旧硬盘，顾明留下的全部底片与犯罪证据将永久消失，你将进入【结局 01：毁盘灭迹】。确定执行吗？',
        buttons: [
          { label: '确认毁盘求生', onClick: function () { closeXpModal(); triggerEnding('ENDING_01'); } },
          { label: '取消，坚持取证', onClick: closeXpModal }
        ]
      });
    });

    $('btnOpenShutter').addEventListener('click', function () {
      showXpModal({
        icon: 'assets/icons/warn-xp.svg',
        title: '高危确认：拉开卷帘门交出硬盘？',
        bodyHtml: '顾明在工作台和录音里反复警告“千万别信穿雨衣来取盘的人”，且保安老李看到门外人手握铁撬棍！你确定要现在拉开卷帘门吗？',
        buttons: [
          { label: '拉开卷帘门交盘', onClick: function () { closeXpModal(); triggerEnding('ENDING_02'); } },
          { label: '绝不开门！', onClick: closeXpModal }
        ]
      });
    });

    // Clues Notebook button
    $('btnOpenPoliceFromClues').addEventListener('click', function () {
      handleAppAction('ie', 'http://jubao.jinjiang-ga.gov.cn/');
    });

    // Ending overlay buttons
    $('btnRewindClimax').addEventListener('click', function () {
      $('endingOverlay').classList.add('hidden');
      if (state.act >= 3) $('xpDesktop').classList.add('act3-storm');
      setClock('23:45');
      openWindow('winIE');
      navigateIE('http://jubao.jinjiang-ga.gov.cn/', true);
    });
    $('btnPlayAgain').addEventListener('click', function () {
      try { localStorage.removeItem(SAVE_KEY); } catch (_) {}
      window.location.reload();
    });
  }

  function triggerViewSource() {
    if (!currentPageObj) return;
    openNotepadSource(currentPageObj.title, currentPageObj.source);
    if (currentPageObj.isFushoutangSource && !state.inspectedFushoutangSource) {
      state.inspectedFushoutangSource = true;
      window.SZAudio.playRevealSting();
      showToast('源代码惊人发现', '福寿堂黄页 HTML 注释中隐藏了内部核验暗号：714-FS 与保单前缀 FS-2005！', true);
      renderCluesWindow();
      saveProgress();
    }
  }

  function cycleAudio(delta) {
    const unlocked = window.SZStory.AUDIO_TRACKS.filter(function (t) { return t.unlocked; });
    const idx = unlocked.findIndex(function (t) { return t.id === state.playerTrackId; });
    const nextIdx = (idx + delta + unlocked.length) % unlocked.length;
    openPlayerTrack(unlocked[nextIdx].id);
  }

  function toggleGlobalMute() {
    const nowMuted = window.SZAudio.setMuted(!window.SZAudio.isMuted());
    $('traySound').classList.toggle('muted', nowMuted);
    showToast('音频设置', nowMuted ? '已静音全部环境雨声与系统音效。' : '已恢复系统声音与语音监听。');
  }

  /* -------------------- Bootstrap -------------------- */
  initQQLogs();
  initCmdBanner();
  setupWindowDragging();
  bindEvents();
})();
