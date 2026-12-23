/* ============================================================================
 * src/engine.js — 《锦江照相馆往事》微信小游戏 4 幕完整移动端 Canvas 2D 引擎
 * ============================================================================ */
'use strict';

var Adapter = require('./wx-adapter.js');
var Ads = require('./wx-ads.js');
var Darkroom = require('./darkroom.js');
var Story = require('./story-data.js');
var UI = require('./ui-kit.js');
var P = UI.PALETTE;

function createGameEngine() {
  var disp = Adapter.createDisplay();
  var ctx = disp.ctx;
  var W = disp.W;
  var H = disp.H;
  var safeTop = disp.safeTop;
  var capsuleBottom = disp.capsuleBottom;
  var safeBottom = disp.safeBottom;

  var headerBottom = capsuleBottom + 86;
  var tabBarH = 108 + safeBottom;
  var contentTop = headerBottom + 8;
  var contentBottom = H - tabBarH;

  var images = Adapter.createImageCache();
  var audio = Adapter.createAudioPlayer();
  var darkroom = Darkroom.createDarkroomProcessor();
  var hits = UI.createHitRegistry();

  // 预加载全部真实照片与人物头像
  Story.PHOTOS.forEach(function (ph) { images.load(ph.src); });
  Object.keys(Story.CHARACTERS).forEach(function (k) {
    images.load(Story.CHARACTERS[k].avatar);
  });

  var records = Adapter.loadRecords();

  function createFreshState() {
    return {
      screen: 'home',         // 'home' | 'play' | 'ending'
      tab: 'desk',            // 'desk' | 'darkroom' | 'tape' | 'decode'
      deskSub: 'dialogue',    // 'dialogue' | 'clues'
      decodeSub: 'keypad',    // 'keypad' | 'sector' | 'report'
      act: 1,
      elapsedSec: 0,
      clues: {},
      usedActions: {},
      dialogues: Story.INITIAL_DIALOGUES.map(function (d) { return Object.assign({}, d); }),
      selectedPhotoId: 'order04',
      exposure: 100,
      contrast: 100,
      revealedPhotos: {},
      selectedTrackId: 'memo01',
      keypadInput: '',
      keypadError: '',
      decryptedLedger: false,
      scanDone: false,
      sectorInput: '',
      sectorLog: [
        '星火数据恢复命令行控制台 v2.7 (只读镜像模式)',
        '已挂载介质: 希捷 80GB IDE (F: 锦江照相馆旧盘)',
        'SMART 预警: 检测到人工标记隔离坏道扇区',
        '等待执行指令: 请先点击【扫描坏道】定位扇区号。'
      ],
      recovered0714: false,
      shutterLocked: false,
      reportFilled: { main: false, policy: false, check: false },
      endingId: null,
      endingSec: 0,
      unreadTabs: { darkroom: true, tape: true, decode: false },
      hintCharges: 0,
      scrollY: { dialogue: 0, clues: 0, ending: 0 }
    };
  }

  var state = createFreshState();
  var savedSnapshot = Adapter.loadState();

  var toast = null;
  var infoModal = null;   // { title, lines, badge, actionLabel, onAction }
  var adModal = null;     // { tag, title, remainSec, startedAt, onFinish }
  var dragState = null;   // { type: 'slider'|'scroll', ... }
  var lastTickMs = Date.now();
  var reelAngle = 0;

  var adManager = Ads.createAdManager({
    onRequestPreviewModal: function (tag, title, doneCb) {
      adModal = {
        tag: tag,
        title: title,
        startedAt: Date.now(),
        durationSec: 3,
        onFinish: doneCb
      };
    }
  });

  function showToast(msg, isAlert) {
    toast = {
      msg: msg,
      isAlert: !!isAlert,
      until: Date.now() + 3600
    };
  }

  function persistProgress() {
    if (state.screen === 'home') return;
    Adapter.saveState({
      tab: state.tab,
      deskSub: state.deskSub,
      decodeSub: state.decodeSub,
      act: state.act,
      elapsedSec: Math.floor(state.elapsedSec),
      clues: state.clues,
      usedActions: state.usedActions,
      dialogues: state.dialogues,
      selectedPhotoId: state.selectedPhotoId,
      revealedPhotos: state.revealedPhotos,
      decryptedLedger: state.decryptedLedger,
      scanDone: state.scanDone,
      recovered0714: state.recovered0714,
      shutterLocked: state.shutterLocked,
      reportFilled: state.reportFilled,
      hintCharges: state.hintCharges
    });
    savedSnapshot = Adapter.loadState();
  }

  function restoreSavedProgress() {
    if (!savedSnapshot) return false;
    state = createFreshState();
    Object.assign(state, savedSnapshot);
    state.screen = 'play';
    state.exposure = 100;
    state.contrast = 100;
    state.keypadInput = '';
    state.sectorInput = '';
    return true;
  }

  function countClues() {
    var n = 0;
    for (var i = 0; i < Story.CLUE_DEFS.length; i++) {
      if (state.clues[Story.CLUE_DEFS[i].id]) n += 1;
    }
    return n;
  }

  function discoverClue(clueId, customMsg, silentToast) {
    if (!clueId || state.clues[clueId]) return false;
    state.clues[clueId] = true;
    Adapter.vibrate();
    if (!silentToast) {
      var def = Story.CLUE_DEFS.find(function (c) { return c.id === clueId; });
      showToast(customMsg || ('收集新线索：' + (def ? def.title : clueId)));
    }
    recalcAct();
    persistProgress();
    return true;
  }

  function recalcAct() {
    var prev = state.act;
    var next = state.act;
    if (next < 2 && (state.clues.photo_desk || state.clues.photo_order04 || state.clues.audio_memo01 || state.clues.qq_laochen_guming)) {
      next = 2;
      state.unreadTabs.decode = true;
    }
    if (next < 3 && state.decryptedLedger) {
      next = 3;
      state.unreadTabs.decode = true;
    }
    if (next < 4 && state.recovered0714) {
      next = 4;
      state.unreadTabs.darkroom = true;
      state.unreadTabs.tape = true;
      state.unreadTabs.decode = true;
    }
    if (next > prev) {
      state.act = next;
      var actObj = Story.ACTS[next - 1];
      if (actObj) {
        showToast('进入 ' + actObj.name, next === 4);
      }
      if (next === 3) {
        adManager.maybeShowInterstitial();
      }
    }
  }

  function getUnlockedPhoto(id) {
    var p = Story.PHOTOS.find(function (x) { return x.id === id; });
    if (!p) return Story.PHOTOS[0];
    if (!p.unlocked && !(p.id === 'shutter0714' && state.recovered0714)) {
      return Story.PHOTOS[0];
    }
    return p;
  }

  function isPhotoUnlocked(p) {
    return p.unlocked || (p.id === 'shutter0714' && state.recovered0714);
  }

  function isTrackUnlocked(tr) {
    return tr.unlocked || (tr.id === 'memolast' && state.recovered0714);
  }

  function selectPhoto(photoId) {
    var ph = Story.PHOTOS.find(function (x) { return x.id === photoId; });
    if (!ph) return;
    if (!isPhotoUnlocked(ph)) {
      showToast('需先在【解码 -> 坏道抢救】恢复 0714 扇区！', true);
      return;
    }
    toast = null;
    state.selectedPhotoId = ph.id;
    state.exposure = state.revealedPhotos[ph.id] ? 350 : 100;
    state.contrast = state.revealedPhotos[ph.id] ? 130 : 100;
    if (ph.inspectClueId) {
      discoverClue(ph.inspectClueId, '发现线索：挂历 0319 与桌牌警示！');
    }
  }

  function updateDarkroomExposure(exp, cont) {
    state.exposure = Math.max(100, Math.min(450, Math.round(exp)));
    if (cont !== undefined) {
      state.contrast = Math.max(80, Math.min(220, Math.round(cont)));
    }
    var ph = getUnlockedPhoto(state.selectedPhotoId);
    if (ph && ph.hasPuzzle && state.exposure >= (ph.thresholdExp || 320)) {
      if (!state.revealedPhotos[ph.id]) {
        state.revealedPhotos[ph.id] = true;
        discoverClue(ph.revealClueId, null, true);
      }
    }
  }

  function handleKeypadDigit(ch) {
    Adapter.vibrate();
    state.keypadError = '';
    if (ch === 'C') {
      state.keypadInput = '';
      return;
    }
    if (ch === 'OK') {
      if (state.keypadInput === '0319') {
        state.decryptedLedger = true;
        state.reportFilled.main = true;
        discoverClue('decrypt_ledger', '解密成功！台账主编号：JJ-2005-0319-FS');
      } else {
        state.keypadError = '密码错误！提示：暗房工作台挂历红字日期（四位数字）';
        state.keypadInput = '';
      }
      return;
    }
    if (state.keypadInput.length < 4) {
      state.keypadInput += ch;
      if (state.keypadInput === '0319') {
        // 输满四位自动提示或等待确认，方便点击确认
        state.keypadError = '';
      }
    }
  }

  function runSectorScan() {
    Adapter.vibrate();
    state.scanDone = true;
    state.sectorLog = [
      '> scanbad F:  正在深度扫描隔离扇区...',
      '[扫描 100%] 检测到 1 处人工标记隔离坏道：',
      '>>> 扇区编号：0714  [残留文件头: MP3 / JPG]',
      '提示：请在下方输入 0714 并点击【执行抢救】！'
    ];
    showToast('扫描完成：发现人工隔离坏道 0714！');
    persistProgress();
  }

  function handleSectorDigit(ch) {
    Adapter.vibrate();
    if (ch === 'C') {
      state.sectorInput = '';
      return;
    }
    if (ch === 'OK') {
      if (state.sectorInput === '0714') {
        state.recovered0714 = true;
        state.scanDone = true;
        state.sectorLog = [
          '> recover 0714  强行提取隔离簇成功！',
          '[导出 1/2] 坏道0714实拍图 -> 已送入【暗房】',
          '[导出 2/2] 顾明最后留言磁带 -> 已送入【磁带】',
          '[警报] 23:04 门外有人偷拍！请立刻进入【最终上报】反锁卷帘门！'
        ];
        discoverClue('sector_0714', '成功抢救 0714 坏道！已解锁最后磁带与照片');
        // 自动补充第四幕对话
        if (!state.dialogues.some(function (d) { return d.time === '23:52'; })) {
          state.dialogues.push({
            who: 'baoan_li',
            time: '23:52',
            text: '【紧急】门外卷帘门被撬动了！快去【解码 -> 最终上报】死锁钢制插销，并把收集到的证据编号直报锦江经侦！'
          });
        }
      } else {
        state.sectorLog = [
          '> recover ' + (state.sectorInput || '????'),
          '[错误] 该扇区无有效人工隐藏数据。',
          '提示：请先扫描坏道，或查看台账末尾指定的四位扇区号。'
        ];
        state.sectorInput = '';
      }
      return;
    }
    if (state.sectorInput.length < 4) {
      state.sectorInput += ch;
    }
  }

  function triggerEnding(endingId) {
    Adapter.vibrate();
    audio.stop();
    toast = null;
    state.endingId = endingId;
    state.endingSec = Math.max(12, Math.floor(state.elapsedSec));
    state.screen = 'ending';
    state.scrollY.ending = 0;

    if (records.endings.indexOf(endingId) < 0) {
      records.endings.push(endingId);
    }
    if (endingId === 'ENDING_04' || endingId === 'ENDING_03') {
      if (!records.bestSec || state.endingSec < records.bestSec) {
        records.bestSec = state.endingSec;
      }
    }
    Adapter.saveRecords(records);
    Adapter.syncFriendRank(records.bestSec || state.endingSec, records.endings.length);
  }

  function submitPoliceReport() {
    if (!state.shutterLocked) {
      showToast('危险！请先点击上方【反锁卷帘门】防撬插销！', true);
      return;
    }
    var hasMain = state.reportFilled.main && state.decryptedLedger;
    var hasPolicy = state.reportFilled.policy && (state.clues.photo_order04 || state.clues.photo_receipt);
    var hasCheck = state.reportFilled.check && (state.clues.photo_receipt || state.recovered0714);

    if (!hasMain && !hasPolicy && !hasCheck) {
      showToast('请至少填入已获取的台账主编号或显影证据码！', true);
      return;
    }
    if (hasMain && hasPolicy && hasCheck && state.recovered0714) {
      triggerEnding('ENDING_04');
    } else {
      triggerEnding('ENDING_03');
    }
  }

  function triggerHintAd() {
    if (state.hintCharges > 0) {
      state.hintCharges -= 1;
      infoModal = {
        badge: '免费破案提示（分享奖励）',
        title: '暗房侦探思路锦囊',
        lines: [Story.getContextHint(state)],
        actionLabel: '明白了，继续破案',
        onAction: function () { infoModal = null; }
      };
      return;
    }
    adManager.showRewardedVideo('hint', '观看激励视频 · 获取当前步骤免费破案提示', function (completed) {
      if (!completed) {
        showToast('完整观看激励视频后即可领取免费提示');
        return;
      }
      infoModal = {
        badge: '激励视频奖励已到账',
        title: '暗房侦探思路锦囊',
        lines: [Story.getContextHint(state)],
        actionLabel: '明白了，继续破案',
        onAction: function () { infoModal = null; }
      };
    });
  }

  function triggerRewindEndingAd() {
    adManager.showRewardedVideo('rewind_ending', '观看激励视频 · 一键回到第四幕关键抉择点', function (completed) {
      if (!completed) {
        showToast('完整观看激励视频后即可回到抉择点');
        return;
      }
      state.screen = 'play';
      state.tab = 'decode';
      state.decodeSub = 'report';
      state.act = 4;
      showToast('已回到第四幕抉择点，可继续补齐线索解锁全部 4 结局！');
    });
  }

  function triggerShareChallenge(source) {
    var endingObj = state.endingId ? Story.ENDINGS[state.endingId] : null;
    var title = endingObj
      ? ('我在《锦江照相馆往事》用时' + UI.formatChineseDuration(state.endingSec) + '达成【' + endingObj.title + '】，你能比我更快破案吗？')
      : '深夜暗房老胶片暗藏密码？来《锦江照相馆往事》和我比拼探案手速！';

    Adapter.shareClueCard({
      title: title,
      imageUrl: 'assets/photos/guming-desk-2005.jpg',
      query: 'from=' + (source || 'home_race')
    }, function () {
      records.shares = (records.shares || 0) + 1;
      Adapter.saveRecords(records);
      state.hintCharges += 1;
      showToast('线索卡已分享！获赠 1 次免费破案提示');
    });
  }

  Adapter.setupShare(function () {
    return {
      title: '《锦江照相馆往事》复古胶片悬疑推理，你能找齐 4 个结局吗？',
      imageUrl: 'assets/photos/guming-desk-2005.jpg',
      query: 'from=menu_share'
    };
  });

  /* ==================== RENDER: HOME SCREEN ==================== */
  function renderHome() {
    // 暗房暖调背景渐变
    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1B1411');
    grad.addColorStop(0.5, '#13100E');
    grad.addColorStop(1, '#0C0908');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    // 顶部暗房红灯晕染
    var glow = ctx.createRadialGradient(W * 0.78, safeTop + 140, 10, W * 0.78, safeTop + 140, 320);
    glow.addColorStop(0, 'rgba(184, 51, 42, 0.22)');
    glow.addColorStop(1, 'rgba(184, 51, 42, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, 500);

    var compact = H < 1420;
    var y = safeTop + (compact ? 24 : 58);

    // 1. 35mm 复古胶片英雄框
    var heroX = 42;
    var heroW = W - 84;
    var heroH = compact ? 290 : 356;
    UI.fillRoundRect(ctx, heroX, y, heroW, heroH, 16, '#0E0B0A', P.borderGold, 2);

    ctx.save();
    UI.roundRectPath(ctx, heroX + 24, y + 10, heroW - 48, heroH - 20, 8);
    ctx.clip();
    var deskImg = images.get('assets/photos/guming-desk-2005.jpg');
    if (deskImg) {
      ctx.drawImage(deskImg, heroX + 24, y + 10, heroW - 48, heroH - 20);
    } else {
      ctx.fillStyle = '#251D18';
      ctx.fillRect(heroX + 24, y + 10, heroW - 48, heroH - 20);
    }
    var heroScrim = ctx.createLinearGradient(0, y + heroH * 0.45, 0, y + heroH);
    heroScrim.addColorStop(0, 'rgba(14,11,10,0)');
    heroScrim.addColorStop(1, 'rgba(14,11,10,0.86)');
    ctx.fillStyle = heroScrim;
    ctx.fillRect(heroX + 24, y + 10, heroW - 48, heroH - 20);
    ctx.restore();

    UI.drawFilmSprockets(ctx, heroX + 2, y + 6, heroW - 4, heroH - 12);

    // 左上角题材徽章 & 右下角胶片印记
    UI.fillRoundRect(ctx, heroX + 36, y + 24, 246, 40, 20, 'rgba(184, 51, 42, 0.90)', P.gold, 1.5);
    ctx.fillStyle = P.ivory;
    ctx.font = UI.font(21, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('中式复古胶片悬疑推理', heroX + 36 + 123, y + 45);

    ctx.fillStyle = '#E8BE67';
    ctx.font = UI.font(20, 'bold', true);
    ctx.textAlign = 'right';
    ctx.fillText('胶片卷号 0714 · 建设路64号', heroX + heroW - 38, y + heroH - 28);

    y += heroH + (compact ? 26 : 38);

    // 2. 游戏主标题与副标题（纯中文，零英文零数字）
    ctx.fillStyle = P.ivory;
    ctx.font = UI.font(compact ? 52 : 58, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(Story.GAME_META.title, W / 2, y);
    y += compact ? 64 : 74;

    // 细金装饰线
    ctx.strokeStyle = P.borderGold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(W / 2 - 190, y);
    ctx.lineTo(W / 2 + 190, y);
    ctx.stroke();
    y += 14;

    ctx.fillStyle = P.gold;
    ctx.font = UI.font(26, 'bold');
    ctx.fillText(Story.GAME_META.subtitle, W / 2, y);
    y += 38;

    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(22, 'normal');
    ctx.fillText(Story.GAME_META.hook, W / 2, y);
    y += compact ? 42 : 52;

    // 3. 主行动按钮（开始调查 / 继续调查）
    var hasSave = !!savedSnapshot;
    if (hasSave) {
      var contRect = { x: 42, y: y, w: 462, h: 92 };
      var resetRect = { x: 520, y: y, w: 188, h: 92 };
      UI.drawButton(ctx, contRect, '继续调查', {
        bg: P.crimson, border: P.gold, fontSize: 32, shadow: true
      });
      UI.drawButton(ctx, resetRect, '重开新档', {
        bg: '#2A221D', border: P.borderGold, fontSize: 25, color: P.ivory
      });
      hits.add('btn_continue', contRect.x, contRect.y, contRect.w, contRect.h, function () {
        Adapter.vibrate();
        restoreSavedProgress();
      });
      hits.add('btn_newgame', resetRect.x, resetRect.y, resetRect.w, resetRect.h, function () {
        Adapter.vibrate();
        Adapter.clearState();
        savedSnapshot = null;
        state = createFreshState();
        state.screen = 'play';
        persistProgress();
      });
    } else {
      var startRect = { x: 42, y: y, w: W - 84, h: 96 };
      UI.drawButton(ctx, startRect, '开始调查 · 进入星火夜班', {
        bg: P.crimson, border: P.gold, fontSize: 32, shadow: true
      });
      hits.add('btn_start', startRect.x, startRect.y, startRect.w, startRect.h, function () {
        Adapter.vibrate();
        state = createFreshState();
        state.screen = 'play';
        persistProgress();
      });
    }
    y += compact ? 116 : 128;

    // 4. 好友探案竞速榜 & 分享线索卡（微信小游戏互动分享激励核心模块）
    var cardX = 42;
    var cardW = W - 84;
    var cardH = compact ? 316 : 348;
    UI.fillRoundRect(ctx, cardX, y, cardW, cardH, 16, P.bgPanel, P.borderGold, 1.8);

    // 卡片头部
    UI.fillRoundRect(ctx, cardX, y, cardW, 64, 16, '#29211B');
    ctx.fillStyle = P.gold;
    ctx.font = UI.font(26, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('好友探案竞速榜', cardX + 24, y + 33);

    UI.fillRoundRect(ctx, cardX + cardW - 216, y + 14, 194, 36, 18, 'rgba(223,171,75,0.16)', P.gold, 1.2);
    ctx.fillStyle = P.gold;
    ctx.font = UI.font(20, 'bold');
    ctx.textAlign = 'center';
    ctx.fillText('分享得免费提示', cardX + cardW - 119, y + 33);

    // 排行榜列表（整合本地最佳记录）
    var rows = Story.FRIEND_RACE_DEFAULT.slice(0, 3);
    var myRow = {
      name: '我（当前探员）',
      bestSec: records.bestSec,
      badge: records.endings.length > 0 ? ('已解 ' + records.endings.length + '/4 结局') : '待破案刷新'
    };
    var displayRows = [rows[0], rows[1], myRow];

    var rowY = y + 78;
    var rowStep = compact ? 52 : 60;
    for (var i = 0; i < displayRows.length; i++) {
      var r = displayRows[i];
      var isMe = i === 2;
      UI.fillRoundRect(ctx, cardX + 18, rowY, cardW - 36, rowStep - 8, 10, isMe ? '#2E241C' : '#191411', isMe ? P.goldDark : '#2E2620', 1);

      ctx.fillStyle = i === 0 ? P.gold : (isMe ? P.green : P.textMuted);
      ctx.font = UI.font(22, 'bold', true);
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText('#' + (i + 1), cardX + 34, rowY + (rowStep - 8) / 2);

      ctx.fillStyle = P.ivory;
      ctx.font = UI.font(23, isMe ? 'bold' : 'normal');
      ctx.fillText(r.name, cardX + 82, rowY + (rowStep - 8) / 2);

      ctx.fillStyle = P.gold;
      ctx.font = UI.font(21, 'bold');
      ctx.textAlign = 'right';
      var timeStr = r.bestSec ? UI.formatChineseDuration(r.bestSec) : '暂无成绩';
      ctx.fillText(timeStr + ' · ' + r.badge, cardX + cardW - 32, rowY + (rowStep - 8) / 2);
      rowY += rowStep;
    }

    // 卡片底部：分享线索卡按钮
    var shareBtnRect = { x: cardX + 18, y: y + cardH - 76, w: cardW - 36, h: 60 };
    UI.drawButton(ctx, shareBtnRect, '分享线索卡 · 邀请微信好友竞速破案', {
      bg: '#34271B', border: P.gold, fontSize: 24, color: P.gold
    });
    hits.add('btn_home_share', shareBtnRect.x, shareBtnRect.y, shareBtnRect.w, shareBtnRect.h, function () {
      Adapter.vibrate();
      triggerShareChallenge('home_race');
    });

    // 长屏展示三大特色亮点条，提升视觉平衡感
    var featY = y + cardH + 26;
    var footerY = H - safeBottom - 122;
    if (footerY - featY >= 96) {
      var feats = [
        { t: '实拍暗房显影', s: '真实像素曝光解谜' },
        { t: '原声老磁带', s: '同步字幕沉浸听证' },
        { t: '四结局分支', s: '反诈破案正能量' }
      ];
      var fGap = 12;
      var fW = (W - 84 - fGap * 2) / 3;
      for (var f = 0; f < feats.length; f++) {
        var fx = 42 + f * (fW + fGap);
        UI.fillRoundRect(ctx, fx, featY, fW, 74, 12, '#1A1512', P.border, 1);
        ctx.fillStyle = P.gold;
        ctx.font = UI.font(21, 'bold');
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(feats[f].t, fx + fW / 2, featY + 14);
        ctx.fillStyle = P.textDim;
        ctx.font = UI.font(17, 'normal');
        ctx.fillText(feats[f].s, fx + fW / 2, featY + 44);
      }
    }

    // 5. 底部结局图鉴 & 合规适龄声明（锚定底部安全区）
    var galleryRect = { x: 42, y: footerY, w: 320, h: 52 };
    UI.drawButton(ctx, galleryRect, '结局图鉴 (' + records.endings.length + '/4)', {
      bg: '#221C18', border: P.border, fontSize: 22, color: P.ivory, radius: 26
    });
    hits.add('btn_gallery', galleryRect.x, galleryRect.y, galleryRect.w, galleryRect.h, function () {
      Adapter.vibrate();
      var lines = ['ENDING_01', 'ENDING_02', 'ENDING_03', 'ENDING_04'].map(function (eid) {
        var e = Story.ENDINGS[eid];
        var got = records.endings.indexOf(eid) >= 0;
        return (got ? '【已解锁】' : '【未解锁】') + e.badge + ' · ' + (got ? e.title : '？？？');
      });
      infoModal = {
        badge: '四结局收集进度 ' + records.endings.length + '/4',
        title: '《锦江照相馆往事》结局图鉴',
        lines: lines,
        actionLabel: '返回',
        onAction: function () { infoModal = null; }
      };
    });

    var tagRect = { x: 382, y: footerY, w: 326, h: 52 };
    UI.fillRoundRect(ctx, tagRect.x, tagRect.y, tagRect.w, tagRect.h, 26, '#1B1613', P.border, 1);
    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(20, 'normal');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('个人原创单机 · 免费畅玩', tagRect.x + tagRect.w / 2, tagRect.y + 27);

    UI.drawWrappedText(
      ctx,
      Story.GAME_META.ageTip,
      W / 2,
      footerY + 64,
      W - 84,
      24,
      P.textDim,
      UI.font(18, 'normal'),
      'center',
      2
    );
  }

  /* ==================== RENDER: TOP HEADER & BOTTOM TABS ==================== */
  function renderPlayChrome() {
    // 顶部栏背景
    ctx.fillStyle = '#181411';
    ctx.fillRect(0, 0, W, headerBottom);
    ctx.strokeStyle = P.borderGold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, headerBottom);
    ctx.lineTo(W, headerBottom);
    ctx.stroke();

    var actObj = Story.ACTS[Math.min(3, Math.max(0, state.act - 1))];

    // 第 1 行（左对齐，严守微信右上角胶囊安全距离 x < 510）
    var r1Y = Math.max(safeTop + 10, capsuleBottom - 54);
    var homeBtn = { x: 24, y: r1Y, w: 72, h: 44 };
    UI.drawButton(ctx, homeBtn, '首页', {
      bg: '#26201B', border: P.border, fontSize: 21, color: P.textMuted, radius: 10
    });
    hits.add('btn_top_home', homeBtn.x, homeBtn.y, homeBtn.w, homeBtn.h, function () {
      Adapter.vibrate();
      persistProgress();
      audio.stop();
      state.screen = 'home';
    });

    ctx.fillStyle = P.ivory;
    ctx.font = UI.font(26, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(actObj.name, 110, r1Y + 23);

    UI.fillRoundRect(ctx, 372, r1Y + 4, 96, 36, 18, '#2B2219', P.goldDark, 1);
    ctx.fillStyle = P.gold;
    ctx.font = UI.font(20, 'bold', true);
    ctx.textAlign = 'center';
    ctx.fillText(actObj.clock, 420, r1Y + 23);

    // 第 2 行（完全位于胶囊下方，全宽清晰布局）
    var r2Y = capsuleBottom + 14;
    // 线索进度胶囊
    UI.fillRoundRect(ctx, 24, r2Y, 152, 52, 12, '#221C17', P.border, 1);
    ctx.fillStyle = P.gold;
    ctx.font = UI.font(22, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('线索 ' + countClues() + '/9', 100, r2Y + 27);

    // 计时胶囊
    UI.fillRoundRect(ctx, 188, r2Y, 134, 52, 12, '#221C17', P.border, 1);
    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(21, 'bold', true);
    ctx.fillText(UI.formatTime(state.elapsedSec), 255, r2Y + 27);

    // 卷帘门状态按钮
    var shutterRect = { x: 334, y: r2Y, w: 174, h: 52 };
    var shutterBg = state.shutterLocked ? P.greenDark : (state.act >= 4 ? '#6B211B' : '#26201B');
    var shutterBorder = state.shutterLocked ? P.green : (state.act >= 4 ? P.crimsonBright : P.border);
    UI.drawButton(ctx, shutterRect, state.shutterLocked ? '门锁: 已反锁' : '门锁: 未反锁', {
      bg: shutterBg, border: shutterBorder, fontSize: 21, color: P.ivory, radius: 12
    });
    hits.add('btn_top_shutter', shutterRect.x, shutterRect.y, shutterRect.w, shutterRect.h, function () {
      Adapter.vibrate();
      state.shutterLocked = !state.shutterLocked;
      showToast(state.shutterLocked ? '卷帘门钢制防撬插销已死锁！' : '已解除卷帘门防撬插销', !state.shutterLocked);
      persistProgress();
    });

    // 激励视频免费提示按钮（IAA 核心入口）
    var hintRect = { x: 520, y: r2Y, w: 206, h: 52 };
    var hintLabel = state.hintCharges > 0 ? ('免费提示 (' + state.hintCharges + ')') : '看视频 · 免费提示';
    UI.drawButton(ctx, hintRect, hintLabel, {
      bg: '#8C5B19', border: P.gold, fontSize: 21, color: P.ivory, radius: 12
    });
    hits.add('btn_hint_ad', hintRect.x, hintRect.y, hintRect.w, hintRect.h, function () {
      Adapter.vibrate();
      triggerHintAd();
    });

    // 底部 4 个主功能导航栏
    var barY = contentBottom;
    ctx.fillStyle = '#181411';
    ctx.fillRect(0, barY, W, tabBarH);
    ctx.strokeStyle = P.borderGold;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, barY);
    ctx.lineTo(W, barY);
    ctx.stroke();

    var tabs = [
      { id: 'desk', label: '卷宗' },
      { id: 'darkroom', label: '暗房' },
      { id: 'tape', label: '磁带' },
      { id: 'decode', label: '解码' }
    ];
    var tabW = W / tabs.length;
    for (var i = 0; i < tabs.length; i++) {
      (function (tb, idx) {
        var tx = idx * tabW;
        var active = state.tab === tb.id;
        if (active) {
          ctx.fillStyle = 'rgba(223, 171, 75, 0.10)';
          ctx.fillRect(tx, barY + 2, tabW, 102);
          ctx.fillStyle = P.gold;
          ctx.fillRect(tx + 38, barY + 2, tabW - 76, 4);
        }
        UI.drawTabIcon(ctx, tb.id, tx + tabW / 2, barY + 38, active);
        ctx.fillStyle = active ? P.gold : P.textMuted;
        ctx.font = UI.font(22, active ? 'bold' : 'normal');
        ctx.textAlign = 'center';
        ctx.textBaseline = 'top';
        ctx.fillText(tb.label, tx + tabW / 2, barY + 62);

        if (state.unreadTabs[tb.id] && !active) {
          ctx.beginPath();
          ctx.arc(tx + tabW / 2 + 26, barY + 24, 7, 0, Math.PI * 2);
          ctx.fillStyle = P.crimsonBright;
          ctx.fill();
        }

        hits.add('tab_' + tb.id, tx, barY, tabW, tabBarH, function () {
          Adapter.vibrate();
          state.tab = tb.id;
          state.unreadTabs[tb.id] = false;
          if (tb.id === 'darkroom') {
            var curP = getUnlockedPhoto(state.selectedPhotoId);
            if (curP.inspectClueId) discoverClue(curP.inspectClueId);
          }
          persistProgress();
        });
      })(tabs[i], i);
    }
  }

  /* ==================== TAB 1: DESK (卷宗与线索板) ==================== */
  function renderDeskTab() {
    var y = contentTop + 10;

    // 顶部二级切换（案情对话 / 线索收集板）
    var segW = (W - 64) / 2;
    var seg1 = { x: 24, y: y, w: segW, h: 58 };
    var seg2 = { x: 40 + segW, y: y, w: segW, h: 58 };
    UI.drawButton(ctx, seg1, '案情对话与调查', {
      bg: state.deskSub === 'dialogue' ? P.crimson : '#231D18',
      border: state.deskSub === 'dialogue' ? P.gold : P.border,
      fontSize: 24, radius: 12
    });
    UI.drawButton(ctx, seg2, '线索收集板 (' + countClues() + '/9)', {
      bg: state.deskSub === 'clues' ? P.crimson : '#231D18',
      border: state.deskSub === 'clues' ? P.gold : P.border,
      fontSize: 24, radius: 12
    });
    hits.add('sub_dialogue', seg1.x, seg1.y, seg1.w, seg1.h, function () {
      state.deskSub = 'dialogue';
    });
    hits.add('sub_clues', seg2.x, seg2.y, seg2.w, seg2.h, function () {
      state.deskSub = 'clues';
    });
    y += 72;

    // 当前幕目标条
    var actObj = Story.ACTS[Math.min(3, Math.max(0, state.act - 1))];
    UI.fillRoundRect(ctx, 24, y, W - 48, 76, 12, P.paper, P.paperBorder, 1.5);
    ctx.fillStyle = P.crimson;
    ctx.font = UI.font(21, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('当前目标', 42, y + 12);
    UI.drawWrappedText(ctx, actObj.objective, 146, y + 11, W - 186, 28, P.ink, UI.font(21, 'normal'), 'left', 2);
    y += 90;

    // 可滚动内容区域
    var viewTop = y;
    var viewH = contentBottom - viewTop - 10;
    var scrollKey = state.deskSub;
    var sy = state.scrollY[scrollKey] || 0;

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, viewTop, W, viewH);
    ctx.clip();

    var cursorY = viewTop - sy;
    var totalH = 0;

    if (state.deskSub === 'dialogue') {
      // 渲染对话记录卡
      for (var i = 0; i < state.dialogues.length; i++) {
        var msg = state.dialogues[i];
        var ch = Story.CHARACTERS[msg.who] || Story.CHARACTERS.dianzhang;
        var lines = UI.wrapLines(ctx, msg.text, W - 188, UI.font(23, 'normal'));
        var cardH = Math.max(114, 56 + lines.length * 32 + 22);

        if (cursorY + cardH > viewTop - 20 && cursorY < viewTop + viewH + 20) {
          UI.fillRoundRect(ctx, 24, cursorY, W - 48, cardH, 14, P.bgCard, P.border, 1.2);
          UI.drawCircularAvatar(ctx, images.get(ch.avatar), 76, cursorY + 52, 34, ch.name[0]);

          ctx.fillStyle = P.gold;
          ctx.font = UI.font(23, 'bold');
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(ch.name, 126, cursorY + 18);

          ctx.fillStyle = P.textDim;
          ctx.font = UI.font(19, 'normal', true);
          ctx.textAlign = 'right';
          ctx.fillText(msg.time, W - 44, cursorY + 20);

          UI.drawWrappedText(ctx, msg.text, 126, cursorY + 52, W - 170, 32, P.ivory, UI.font(22, 'normal'));
        }
        cursorY += cardH + 14;
        totalH += cardH + 14;
      }

      // 互动调查行动选项
      var availActions = Story.DIALOGUE_ACTIONS.filter(function (a) {
        return !state.usedActions[a.id] && state.act >= a.minAct;
      });
      for (var aIdx = 0; aIdx < availActions.length; aIdx++) {
        (function (actItem) {
          var bh = 74;
          if (cursorY + bh > viewTop && cursorY < viewTop + viewH) {
            var r = { x: 24, y: cursorY, w: W - 48, h: bh };
            UI.drawButton(ctx, r, '▶ ' + actItem.label, {
              bg: '#312319', border: P.gold, fontSize: 23, color: P.gold, radius: 12
            });
            hits.add('act_' + actItem.id, r.x, Math.max(viewTop, r.y), r.w, bh, function () {
              Adapter.vibrate();
              state.usedActions[actItem.id] = true;
              state.dialogues.push({
                who: 'zhouchen',
                time: '询问',
                text: actItem.label
              });
              state.dialogues.push({
                who: actItem.replyWho,
                time: actItem.replyTime,
                text: actItem.replyText
              });
              discoverClue(actItem.clueId);
              persistProgress();
            });
          }
          cursorY += bh + 12;
          totalH += bh + 12;
        })(availActions[aIdx]);
      }

      // 快捷调查入口卡片
      var quickY = cursorY + 6;
      var qW = (W - 72) / 3;
      var quicks = [
        { id: 'q_dark', label: '前往暗房显影', tab: 'darkroom' },
        { id: 'q_tape', label: '监听老磁带', tab: 'tape' },
        { id: 'q_dec', label: '密码与坏道', tab: 'decode' }
      ];
      if (quickY + 68 > viewTop && quickY < viewTop + viewH) {
        for (var q = 0; q < quicks.length; q++) {
          (function (qItem, qi) {
            var qr = { x: 24 + qi * (qW + 12), y: quickY, w: qW, h: 66 };
            UI.drawButton(ctx, qr, qItem.label, {
              bg: '#2A221C', border: P.borderGold, fontSize: 22, color: P.ivory, radius: 12
            });
            hits.add(qItem.id, qr.x, Math.max(viewTop, qr.y), qr.w, qr.h, function () {
              Adapter.vibrate();
              state.tab = qItem.tab;
              state.unreadTabs[qItem.tab] = false;
            });
          })(quicks[q], q);
        }
      }
      totalH += 88;
    } else {
      // 渲染 9 张线索收集板卡片
      for (var c = 0; c < Story.CLUE_DEFS.length; c++) {
        var clue = Story.CLUE_DEFS[c];
        var found = !!state.clues[clue.id];
        var descText = found ? clue.desc : '尚未提取此项证据，请在暗房、磁带与解码台中仔细排查。';
        var cLines = UI.wrapLines(ctx, descText, W - 110, UI.font(21, 'normal'));
        var chH = Math.max(106, 56 + cLines.length * 29 + 18);

        if (cursorY + chH > viewTop - 20 && cursorY < viewTop + viewH + 20) {
          UI.fillRoundRect(
            ctx, 24, cursorY, W - 48, chH, 12,
            found ? P.paper : '#1C1714',
            found ? P.paperBorder : P.border,
            1.5
          );
          UI.fillRoundRect(ctx, 40, cursorY + 16, 72, 32, 8, found ? P.crimson : '#312A24');
          ctx.fillStyle = P.ivory;
          ctx.font = UI.font(19, 'bold');
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(clue.tag, 76, cursorY + 33);

          ctx.fillStyle = found ? P.ink : P.textDim;
          ctx.font = UI.font(24, 'bold');
          ctx.textAlign = 'left';
          ctx.textBaseline = 'top';
          ctx.fillText(found ? clue.title : '待查明线索 #' + (c + 1), 124, cursorY + 18);

          if (found) {
            UI.drawStamp(ctx, '已取证', W - 86, cursorY + 34, P.crimson, -0.1);
          }
          UI.drawWrappedText(ctx, descText, 40, cursorY + 56, W - 90, 29, found ? P.inkMuted : P.textDim, UI.font(21, 'normal'));
        }
        cursorY += chH + 12;
        totalH += chH + 12;
      }
    }

    ctx.restore();

    var maxScroll = Math.max(0, totalH - viewH + 24);
    state.scrollY[scrollKey] = Math.max(0, Math.min(maxScroll, sy));

    // 注册可拖拽滚动区域（放在最底层命中之外由 touchMove 处理）
    hits._scrollZone = { key: scrollKey, top: viewTop, bottom: viewTop + viewH, max: maxScroll };
  }

  /* ==================== TAB 2: DARKROOM (暗房显影台) ==================== */
  function renderDarkroomTab() {
    var y = contentTop + 10;

    // 1. 顶部 5 张胶片底片切换条
    var gap = 8;
    var btnW = (W - 48 - gap * 4) / 5;
    for (var i = 0; i < Story.PHOTOS.length; i++) {
      (function (ph, idx) {
        var bx = 24 + idx * (btnW + gap);
        var unlocked = isPhotoUnlocked(ph);
        var active = state.selectedPhotoId === ph.id;
        var revealed = !!state.revealedPhotos[ph.id];
        var label = unlocked ? ph.label : '锁·0714';
        UI.drawButton(ctx, { x: bx, y: y, w: btnW, h: 58 }, label, {
          bg: active ? P.crimson : (unlocked ? '#251E19' : '#181412'),
          border: active ? P.gold : (revealed ? P.green : P.border),
          color: unlocked ? P.ivory : P.textDim,
          fontSize: 19,
          radius: 10
        });
        hits.add('photo_tab_' + ph.id, bx, y, btnW, 58, function () {
          Adapter.vibrate();
          selectPhoto(ph.id);
        });
      })(Story.PHOTOS[i], i);
    }
    y += 70;

    var photo = getUnlockedPhoto(state.selectedPhotoId);
    var isRevealed = photo.hasPuzzle && (state.exposure >= (photo.thresholdExp || 320));

    // 2. 暗房放大机视口（严格 4:3 显示全部 5 张真实底片）
    var availH = contentBottom - y;
    var viewW = W - 48;
    var maxPhotoH = Math.min(488, Math.max(330, availH - 425));
    var drawW = Math.min(viewW - 48, Math.round(maxPhotoH * 4 / 3));
    var drawH = Math.round(drawW * 3 / 4);
    var frameX = 24;
    var frameH = drawH + 24;
    var imgX = Math.round((W - drawW) / 2);
    var imgY = y + 12;

    UI.fillRoundRect(ctx, frameX, y, viewW, frameH, 14, '#0D0A09', isRevealed ? P.gold : P.borderGold, 2);
    UI.drawFilmSprockets(ctx, frameX + 2, y + 6, viewW - 4, frameH - 12);

    var rawImg = images.get(photo.src);
    if (rawImg) {
      var rendered = darkroom.renderPhoto(photo.id, rawImg, state.exposure, state.contrast);
      if (rendered) {
        ctx.drawImage(rendered, imgX, imgY, drawW, drawH);
      }
    } else {
      ctx.fillStyle = '#201915';
      ctx.fillRect(imgX, imgY, drawW, drawH);
      ctx.fillStyle = P.textMuted;
      ctx.font = UI.font(24, 'normal');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('暗房底片加载中…', W / 2, imgY + drawH / 2);
    }

    // 显影成功红金取证框（精准标注隐藏区域，绝不遮挡文字）
    if (isRevealed && photo.highlightBox) {
      var hb = photo.highlightBox;
      var rx = imgX + hb.x * drawW;
      var ry = imgY + hb.y * drawH;
      var rw = hb.w * drawW;
      var rh = hb.h * drawH;

      ctx.save();
      ctx.strokeStyle = '#F5C45E';
      ctx.lineWidth = 3;
      ctx.setLineDash([10, 6]);
      ctx.strokeRect(rx, ry, rw, rh);
      ctx.setLineDash([]);

      var tagText = '已显影: ' + photo.revealCode;
      ctx.font = UI.font(19, 'bold', true);
      var tagW = Math.ceil(ctx.measureText(tagText).width) + 28;
      var tagX = Math.min(imgX + drawW - tagW - 8, Math.max(imgX + 8, rx + rw / 2 - tagW / 2));
      var tagY = ry > imgY + 48 ? (ry - 42) : (ry + rh + 8);
      UI.fillRoundRect(ctx, tagX, tagY, tagW, 34, 8, 'rgba(184, 51, 42, 0.94)', P.gold, 1.5);
      ctx.fillStyle = P.ivory;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(tagText, tagX + tagW / 2, tagY + 18);
      ctx.restore();
    }

    // 右上角实时曝光 LED 徽标
    UI.fillRoundRect(ctx, imgX + drawW - 144, imgY + 10, 134, 34, 8, 'rgba(15,12,10,0.82)', P.borderGold, 1);
    ctx.fillStyle = isRevealed ? P.green : P.gold;
    ctx.font = UI.font(18, 'bold', true);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('EXP ' + state.exposure + '%', imgX + drawW - 77, imgY + 28);

    y += frameH + 14;

    // 3. 底片说明 / 显影取证结果条
    var infoH = 114;
    if (isRevealed) {
      UI.fillRoundRect(ctx, 24, y, W - 48, infoH, 12, P.paper, P.crimson, 2);
      ctx.fillStyle = P.crimson;
      ctx.font = UI.font(22, 'bold');
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText('【暗房显影取证成功】 ' + photo.revealCode, 40, y + 12);
      UI.drawWrappedText(ctx, photo.revealText, 40, y + 44, W - 82, 28, P.ink, UI.font(21, 'normal'), 'left', 2);
    } else {
      UI.fillRoundRect(ctx, 24, y, W - 48, infoH, 12, P.bgPanel, P.border, 1.2);
      ctx.fillStyle = P.gold;
      ctx.font = UI.font(22, 'bold');
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(photo.title, 40, y + 14);
      UI.drawWrappedText(ctx, photo.caption, 40, y + 46, W - 82, 28, P.textMuted, UI.font(20, 'normal'), 'left', 2);
    }
    y += infoH + 14;

    // 4. 暗房曝光 & 反差触控控制台
    var ctrlH = Math.max(296, contentBottom - y - 10);
    UI.fillRoundRect(ctx, 24, y, W - 48, ctrlH, 16, '#1B1613', P.borderGold, 1.5);

    var sliderX = 60;
    var sliderW = W - 120;
    var expSliderY = y + 76;
    UI.drawSlider(ctx, {
      x: sliderX,
      y: expSliderY,
      w: sliderW,
      min: 100,
      max: 450,
      value: state.exposure,
      threshold: photo.hasPuzzle ? 320 : null,
      highlight: isRevealed,
      label: '曝光增益（向右拖动提亮暗部底片）'
    });
    hits.add('slider_exposure', sliderX - 24, expSliderY - 34, sliderW + 48, 72, function (pt) {
      var ratio = Math.max(0, Math.min(1, (pt.x - sliderX) / sliderW));
      updateDarkroomExposure(100 + ratio * 350);
    }, { slider: 'exposure', x: sliderX, w: sliderW, min: 100, max: 450 });

    var contSliderY = y + 196;
    UI.drawSlider(ctx, {
      x: sliderX,
      y: contSliderY,
      w: sliderW,
      min: 80,
      max: 220,
      value: state.contrast,
      highlight: false,
      label: '反差对比（增强墨渍与暗部边缘）'
    });
    hits.add('slider_contrast', sliderX - 24, contSliderY - 34, sliderW + 48, 68, function (pt) {
      var ratio = Math.max(0, Math.min(1, (pt.x - sliderX) / sliderW));
      updateDarkroomExposure(state.exposure, 80 + ratio * 140);
    }, { slider: 'contrast', x: sliderX, w: sliderW, min: 80, max: 220 });

    // 底部双快捷按钮
    var btnRowY = y + ctrlH - 70;
    var bW = (W - 108) / 2;
    var resetBtn = { x: 44, y: btnRowY, w: bW, h: 52 };
    var boostBtn = { x: 64 + bW, y: btnRowY, w: bW, h: 52 };
    UI.drawButton(ctx, resetBtn, '还原原始底片 (100%)', {
      bg: '#2A231E', border: P.border, fontSize: 21, color: P.textMuted, radius: 10
    });
    UI.drawButton(ctx, boostBtn, '暗房强曝光显影 (360%)', {
      bg: P.crimson, border: P.gold, fontSize: 21, color: P.ivory, radius: 10
    });
    hits.add('btn_exp_reset', resetBtn.x, resetBtn.y, resetBtn.w, resetBtn.h, function () {
      Adapter.vibrate();
      updateDarkroomExposure(100, 100);
    });
    hits.add('btn_exp_boost', boostBtn.x, boostBtn.y, boostBtn.w, boostBtn.h, function () {
      Adapter.vibrate();
      updateDarkroomExposure(360, 138);
    });
  }

  /* ==================== TAB 3: TAPE (磁带监听室) ==================== */
  function renderTapeTab() {
    var y = contentTop + 10;

    // 1. 顶部 3 盘磁带切换卡
    var tGap = 12;
    var tW = (W - 48 - tGap * 2) / 3;
    for (var i = 0; i < Story.AUDIO_TRACKS.length; i++) {
      (function (tr, idx) {
        var bx = 24 + idx * (tW + tGap);
        var unlocked = isTrackUnlocked(tr);
        var active = state.selectedTrackId === tr.id;
        UI.drawButton(ctx, { x: bx, y: y, w: tW, h: 60 }, unlocked ? tr.shortName : '锁·0714磁带', {
          bg: active ? P.crimson : (unlocked ? '#251E19' : '#181412'),
          border: active ? P.gold : P.border,
          color: unlocked ? P.ivory : P.textDim,
          fontSize: 22,
          radius: 10
        });
        hits.add('track_' + tr.id, bx, y, tW, 60, function () {
          Adapter.vibrate();
          if (!unlocked) {
            showToast('需先在【解码 -> 坏道抢救】恢复 0714 扇区！', true);
            return;
          }
          state.selectedTrackId = tr.id;
          audio.playTrack(tr);
          if (tr.clueId) discoverClue(tr.clueId);
        });
      })(Story.AUDIO_TRACKS[i], i);
    }
    y += 74;

    var track = Story.AUDIO_TRACKS.find(function (x) { return x.id === state.selectedTrackId; }) || Story.AUDIO_TRACKS[0];
    var aState = audio.getState();
    var isThisTrack = aState.trackId === track.id;
    var isPlaying = isThisTrack && aState.playing;
    var curTime = isThisTrack ? aState.currentTime : 0;
    var dur = (isThisTrack && aState.duration > 0) ? aState.duration : track.durationSec;

    // 2. 复古微型磁带录音机机身
    var deckH = 296;
    UI.fillRoundRect(ctx, 24, y, W - 48, deckH, 18, '#231D18', P.borderGold, 2);

    // 标题栏 + 红灯
    ctx.beginPath();
    ctx.arc(54, y + 32, 7, 0, Math.PI * 2);
    ctx.fillStyle = isPlaying ? P.crimsonBright : '#4E3B33';
    ctx.fill();

    ctx.fillStyle = P.ivory;
    ctx.font = UI.font(24, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(track.title, 74, y + 33);

    // 磁带透明视窗与双旋转齿轮
    var winX = 56;
    var winY = y + 64;
    var winW = W - 112;
    var winH = 122;
    UI.fillRoundRect(ctx, winX, winY, winW, winH, 12, '#100D0B', '#4B3E31', 2);

    // 中间磁带贴纸标签
    UI.fillRoundRect(ctx, winX + 188, winY + 26, winW - 376, 70, 6, P.paper, P.paperBorder, 1);
    ctx.fillStyle = P.ink;
    ctx.font = UI.font(20, 'bold');
    ctx.textAlign = 'center';
    ctx.fillText('锦江老照相馆 · 原声磁带', W / 2, winY + 50);
    ctx.fillStyle = P.crimson;
    ctx.font = UI.font(18, 'bold', true);
    ctx.fillText(isPlaying ? '● 正在播放监听' : '■ 待命 · 点击播放', W / 2, winY + 78);

    // 左右旋转卷轴
    [winX + 98, winX + winW - 98].forEach(function (rx) {
      var ry = winY + 61;
      ctx.save();
      ctx.translate(rx, ry);
      ctx.rotate(isPlaying ? reelAngle : 0);
      ctx.beginPath();
      ctx.arc(0, 0, 38, 0, Math.PI * 2);
      ctx.fillStyle = '#2A221B';
      ctx.fill();
      ctx.strokeStyle = P.gold;
      ctx.lineWidth = 3;
      ctx.stroke();
      for (var sp = 0; sp < 6; sp++) {
        var ang = (sp * Math.PI) / 3;
        ctx.beginPath();
        ctx.moveTo(Math.cos(ang) * 10, Math.sin(ang) * 10);
        ctx.lineTo(Math.cos(ang) * 32, Math.sin(ang) * 32);
        ctx.strokeStyle = '#9C7E54';
        ctx.lineWidth = 3;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(0, 0, 10, 0, Math.PI * 2);
      ctx.fillStyle = '#0F0C0A';
      ctx.fill();
      ctx.restore();
    });

    // 播放控制 & 进度条
    var playBtn = { x: 48, y: y + 206, w: 176, h: 66 };
    UI.drawButton(ctx, playBtn, isPlaying ? '❚❚ 暂停监听' : '▶ 播放磁带', {
      bg: isPlaying ? '#3E2B19' : P.crimson,
      border: P.gold,
      fontSize: 24,
      radius: 12
    });
    hits.add('btn_tape_play', playBtn.x, playBtn.y, playBtn.w, playBtn.h, function () {
      Adapter.vibrate();
      audio.togglePause(track);
      if (track.clueId) discoverClue(track.clueId);
    });

    var barX = 246;
    var barW = W - 294;
    var barY = y + 232;
    var prog = dur > 0 ? Math.max(0, Math.min(1, curTime / dur)) : 0;
    UI.fillRoundRect(ctx, barX, barY, barW, 12, 6, '#352C24');
    UI.fillRoundRect(ctx, barX, barY, Math.max(10, barW * prog), 12, 6, P.gold);
    hits.add('bar_tape_seek', barX, barY - 22, barW, 56, function (pt) {
      var r = Math.max(0, Math.min(1, (pt.x - barX) / barW));
      if (!isThisTrack) audio.playTrack(track);
      audio.seekTo(r * dur);
    });

    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(20, 'bold', true);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(UI.formatTime(curTime), barX, barY + 20);
    ctx.textAlign = 'right';
    ctx.fillText(UI.formatTime(dur), barX + barW, barY + 20);

    y += deckH + 16;

    // 3. 实时同步字幕转录本（静音环境也能清晰完整读懂全部线索）
    var boxH = contentBottom - y - 10;
    UI.fillRoundRect(ctx, 24, y, W - 48, boxH, 16, P.paper, P.paperBorder, 1.8);
    ctx.fillStyle = P.crimson;
    ctx.font = UI.font(23, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('磁带原声实时记录', 44, y + 18);

    if (track.clueId && state.clues[track.clueId]) {
      UI.drawStamp(ctx, '线索已归档', W - 110, y + 32, P.crimson, -0.06);
    }

    var activeCueIdx = 0;
    for (var c = 0; c < track.cues.length; c++) {
      if (curTime >= track.cues[c].t) activeCueIdx = c;
    }

    var ty = y + 60;
    for (var k = 0; k < track.cues.length; k++) {
      var cue = track.cues[k];
      var isAct = isThisTrack && k === activeCueIdx;
      var lineH = 30;
      var wrapped = UI.wrapLines(ctx, cue.text, W - 116, UI.font(22, isAct ? 'bold' : 'normal'));
      var blockH = wrapped.length * lineH + 14;
      if (ty + blockH > y + boxH - 12) break;

      if (isAct) {
        UI.fillRoundRect(ctx, 36, ty - 4, W - 72, blockH, 8, 'rgba(184, 51, 42, 0.14)', P.crimson, 1);
      }
      UI.drawWrappedText(
        ctx,
        cue.text,
        48,
        ty + 3,
        W - 96,
        lineH,
        isAct ? P.crimson : P.ink,
        UI.font(22, isAct ? 'bold' : 'normal')
      );
      ty += blockH + 4;
    }
  }

  /* ==================== TAB 4: DECODE (密码锁 / 坏道0714 / 最终上报) ==================== */
  function renderDecodeTab() {
    var y = contentTop + 10;

    // 顶部三段切换
    var gap = 10;
    var sW = (W - 48 - gap * 2) / 3;
    var subs = [
      { id: 'keypad', label: state.decryptedLedger ? '台账已解密 ✓' : '密码锁' },
      { id: 'sector', label: state.recovered0714 ? '坏道已抢救 ✓' : '坏道抢救' },
      { id: 'report', label: '最终上报' }
    ];
    for (var i = 0; i < subs.length; i++) {
      (function (sb, idx) {
        var bx = 24 + idx * (sW + gap);
        var active = state.decodeSub === sb.id;
        UI.drawButton(ctx, { x: bx, y: y, w: sW, h: 60 }, sb.label, {
          bg: active ? P.crimson : '#251E19',
          border: active ? P.gold : P.border,
          fontSize: 22,
          radius: 10
        });
        hits.add('dec_sub_' + sb.id, bx, y, sW, 60, function () {
          Adapter.vibrate();
          state.decodeSub = sb.id;
        });
      })(subs[i], i);
    }
    y += 74;

    if (state.decodeSub === 'keypad') {
      renderDecodeKeypad(y);
    } else if (state.decodeSub === 'sector') {
      renderDecodeSector(y);
    } else {
      renderDecodeReport(y);
    }
  }

  function renderDecodeKeypad(y) {
    var boxH = contentBottom - y - 10;

    if (state.decryptedLedger) {
      // 显示已解密的福寿堂异常理赔台账
      UI.fillRoundRect(ctx, 24, y, W - 48, boxH, 16, P.paper, P.paperBorder, 2);
      UI.drawStamp(ctx, '已解密', W - 98, y + 48, P.crimson, -0.12);

      var ly = y + 24;
      for (var i = 0; i < Story.LEDGER_SUMMARY.length; i++) {
        var line = Story.LEDGER_SUMMARY[i];
        var isKey = line.indexOf('JJ-2005-0319-FS') >= 0 || line.indexOf('0714') >= 0;
        var hUsed = UI.drawWrappedText(
          ctx, line, 44, ly, W - 88, 32,
          isKey ? P.crimson : P.ink,
          UI.font(isKey ? 23 : 21, isKey ? 'bold' : 'normal')
        );
        ly += hUsed + 8;
        if (ly > y + boxH - 110) break;
      }

      var goSec = { x: 44, y: y + boxH - 84, w: W - 88, h: 64 };
      UI.drawButton(ctx, goSec, '前往【坏道抢救】恢复 0714 隔离扇区 →', {
        bg: P.crimson, border: P.gold, fontSize: 24, radius: 12
      });
      hits.add('btn_go_sector', goSec.x, goSec.y, goSec.w, goSec.h, function () {
        Adapter.vibrate();
        state.decodeSub = 'sector';
      });
      return;
    }

    // 未解密：四位密码盘界面
    UI.fillRoundRect(ctx, 24, y, W - 48, boxH, 16, P.bgPanel, P.borderGold, 1.8);
    ctx.fillStyle = P.gold;
    ctx.font = UI.font(28, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText('损坏扇区 · 加密台账口令锁', W / 2, y + 24);

    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(21, 'normal');
    ctx.fillText('提示：顾明照相馆开业日四位数字（见【暗房 -> 暗房工作台】红字挂历）', W / 2, y + 66);

    // 4 格大号 LED 密码显示槽
    var slotW = 104;
    var slotGap = 20;
    var startX = (W - (slotW * 4 + slotGap * 3)) / 2;
    var slotY = y + 114;
    for (var s = 0; s < 4; s++) {
      var sx = startX + s * (slotW + slotGap);
      var ch = state.keypadInput[s] || '';
      UI.fillRoundRect(ctx, sx, slotY, slotW, 92, 14, '#0F0C0A', ch ? P.gold : P.border, 2);
      ctx.fillStyle = ch ? P.gold : P.textDim;
      ctx.font = UI.font(46, 'bold', true);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(ch || '—', sx + slotW / 2, slotY + 48);
    }

    if (state.keypadError) {
      ctx.fillStyle = P.crimsonBright;
      ctx.font = UI.font(20, 'bold');
      ctx.textAlign = 'center';
      ctx.fillText(state.keypadError, W / 2, slotY + 116);
    }

    // 3x4 实体触控数字键盘
    var keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
    var kCols = 3;
    var kGap = 16;
    var kW = Math.floor((W - 120 - kGap * 2) / kCols);
    var kH = Math.min(92, Math.floor((boxH - 290) / 4));
    var kStartY = slotY + 144;
    for (var k = 0; k < keys.length; k++) {
      (function (val, idx) {
        var col = idx % 3;
        var row = Math.floor(idx / 3);
        var kx = 60 + col * (kW + kGap);
        var ky = kStartY + row * (kH + 14);
        var label = val === 'C' ? '清除' : (val === 'OK' ? '确认解锁' : val);
        UI.drawButton(ctx, { x: kx, y: ky, w: kW, h: kH }, label, {
          bg: val === 'OK' ? P.crimson : (val === 'C' ? '#332822' : '#26201B'),
          border: val === 'OK' ? P.gold : P.borderGold,
          fontSize: val === 'OK' || val === 'C' ? 24 : 34,
          mono: val !== 'OK' && val !== 'C',
          radius: 14
        });
        hits.add('key_' + val, kx, ky, kW, kH, function () {
          handleKeypadDigit(val);
        });
      })(keys[k], k);
    }
  }

  function renderDecodeSector(y) {
    var boxH = contentBottom - y - 10;

    // 顶部绿色荧光 CRT 终端屏
    var termH = 210;
    UI.fillRoundRect(ctx, 24, y, W - 48, termH, 14, P.bgTerminal, '#2F7A4D', 2);
    ctx.fillStyle = P.green;
    ctx.font = UI.font(20, 'bold', true);
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    var ty = y + 18;
    for (var i = 0; i < state.sectorLog.length; i++) {
      var used = UI.drawWrappedText(ctx, state.sectorLog[i], 42, ty, W - 84, 30, P.green, UI.font(20, 'normal', true), 'left', 2);
      ty += used + 8;
    }

    var curY = y + termH + 14;

    if (state.recovered0714) {
      // 抢救完成后给出清晰跳转卡
      UI.fillRoundRect(ctx, 24, curY, W - 48, contentBottom - curY - 10, 16, P.bgPanel, P.green, 2);
      ctx.fillStyle = P.green;
      ctx.font = UI.font(28, 'bold');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText('0714 人工坏道抢救完成！', W / 2, curY + 26);

      UI.drawWrappedText(
        ctx,
        '已从隔离扇区完整提取：\n1. 坏道0714门外实拍底片（已解锁至【暗房】）\n2. 2005-03-19 顾明最后留言（已解锁至【磁带】）\n\n门外暴雨加剧，请前往【最终上报】反锁卷帘门并直报锦江经侦！',
        48, curY + 76, W - 96, 34, P.ivory, UI.font(22, 'normal')
      );

      var b1 = { x: 48, y: curY + 276, w: W - 96, h: 66 };
      var b2 = { x: 48, y: curY + 356, w: W - 96, h: 72 };
      UI.drawButton(ctx, b1, '前往【暗房】查看 0714 门外偷拍底片', {
        bg: '#2A221B', border: P.gold, fontSize: 23, radius: 12
      });
      UI.drawButton(ctx, b2, '前往【最终上报】完成零点抉择 →', {
        bg: P.crimson, border: P.gold, fontSize: 25, radius: 12
      });
      hits.add('btn_after_sec_dark', b1.x, b1.y, b1.w, b1.h, function () {
        state.tab = 'darkroom';
        selectPhoto('shutter0714');
      });
      hits.add('btn_after_sec_rep', b2.x, b2.y, b2.w, b2.h, function () {
        state.decodeSub = 'report';
      });
      return;
    }

    // 第一步：扫描坏道按钮
    var scanBtn = { x: 24, y: curY, w: W - 48, h: 64 };
    UI.drawButton(ctx, scanBtn, state.scanDone ? '已完成扫描 · 隔离扇区号：0714' : '第一步：扫描物理坏道 (scanbad F:)', {
      bg: state.scanDone ? P.greenDark : '#2E241A',
      border: state.scanDone ? P.green : P.gold,
      fontSize: 23,
      radius: 12
    });
    hits.add('btn_scanbad', scanBtn.x, scanBtn.y, scanBtn.w, scanBtn.h, runSectorScan);
    curY += 78;

    // 第二步：扇区号输入条 + 紧凑数字键盘
    UI.fillRoundRect(ctx, 24, curY, W - 48, 72, 12, '#0F1813', '#2F7A4D', 1.5);
    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(22, 'normal');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText('recover 扇区号:', 44, curY + 37);

    ctx.fillStyle = P.green;
    ctx.font = UI.font(34, 'bold', true);
    ctx.textAlign = 'center';
    ctx.fillText((state.sectorInput || '____').split('').join(' '), 410, curY + 37);

    // 扫描完成后可一键填入 0714 方便触屏操作，同时支持下方手动按数字键
    if (state.scanDone) {
      var fillBtn = { x: W - 186, y: curY + 12, w: 146, h: 48 };
      UI.drawButton(ctx, fillBtn, '填入 0714', {
        bg: P.greenDark, border: P.green, fontSize: 20, radius: 10
      });
      hits.add('btn_fill_0714', fillBtn.x, fillBtn.y, fillBtn.w, fillBtn.h, function () {
        state.sectorInput = '0714';
      });
    }
    curY += 86;

    var sKeys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'];
    var sGap = 14;
    var skW = Math.floor((W - 88 - sGap * 2) / 3);
    var skH = Math.min(80, Math.floor((contentBottom - curY - 58) / 4));
    for (var k = 0; k < sKeys.length; k++) {
      (function (val, idx) {
        var col = idx % 3;
        var row = Math.floor(idx / 3);
        var kx = 44 + col * (skW + sGap);
        var ky = curY + row * (skH + 12);
        var label = val === 'C' ? '清除' : (val === 'OK' ? '执行抢救' : val);
        UI.drawButton(ctx, { x: kx, y: ky, w: skW, h: skH }, label, {
          bg: val === 'OK' ? P.greenDark : (val === 'C' ? '#2F251E' : '#1E2722'),
          border: val === 'OK' ? P.green : '#3B5C49',
          fontSize: val === 'OK' || val === 'C' ? 23 : 30,
          mono: val !== 'OK' && val !== 'C',
          radius: 12
        });
        hits.add('skey_' + val, kx, ky, skW, skH, function () {
          handleSectorDigit(val);
        });
      })(sKeys[k], k);
    }
  }

  function renderDecodeReport(y) {
    // 1. 卷帘门中控卡片
    var shH = 112;
    UI.fillRoundRect(
      ctx, 24, y, W - 48, shH, 14,
      state.shutterLocked ? '#142B1E' : '#2E1614',
      state.shutterLocked ? P.green : P.crimsonBright,
      2
    );
    ctx.fillStyle = state.shutterLocked ? P.green : '#F48B82';
    ctx.font = UI.font(24, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(state.shutterLocked ? '卷帘门防撬插销：已死锁 ✓' : '警报：卷帘门尚未反锁！', 44, y + 18);

    UI.drawWrappedText(
      ctx,
      state.shutterLocked ? '钢制内插销已固定，可安心提交证据等待民警到场。' : '门外雨衣人正在试探拉门，上报前请务必先反锁插销！',
      44, y + 52, 430, 26, P.ivory, UI.font(19, 'normal'), 'left', 2
    );

    var lockBtn = { x: W - 216, y: y + 26, w: 174, h: 60 };
    UI.drawButton(ctx, lockBtn, state.shutterLocked ? '已安全锁定' : '立即反锁门', {
      bg: state.shutterLocked ? P.greenDark : P.crimson,
      border: state.shutterLocked ? P.green : P.gold,
      fontSize: 22, radius: 12
    });
    hits.add('btn_report_lock', lockBtn.x, lockBtn.y, lockBtn.w, lockBtn.h, function () {
      Adapter.vibrate();
      state.shutterLocked = true;
      showToast('卷帘门钢制防撬插销已死锁！');
      persistProgress();
    });
    y += shH + 14;

    // 2. 锦江经侦网络线索直报平台卡片（结局 03 / 真结局 04）
    var slots = [
      {
        key: 'main',
        title: '① 台账主编号',
        code: 'JJ-2005-0319-FS',
        unlocked: state.decryptedLedger,
        hint: '需用 0319 解密台账'
      },
      {
        key: 'policy',
        title: '② 暗房保单核验码',
        code: 'FS-2005-0419',
        unlocked: !!(state.clues.photo_order04 || state.clues.photo_receipt),
        hint: '需在暗房将 04号底片 曝光拉至 320%+'
      },
      {
        key: 'check',
        title: '③ 坏道与收据校验码',
        code: '714-FS',
        unlocked: !!(state.clues.photo_receipt || state.recovered0714),
        hint: '需透视业务单 0047 并抢救坏道 0714'
      }
    ];

    var formH = 382;
    UI.fillRoundRect(ctx, 24, y, W - 48, formH, 16, P.paper, P.paperBorder, 2);
    ctx.fillStyle = P.ink;
    ctx.font = UI.font(25, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('锦江经侦 · 网络线索直报平台', 44, y + 18);

    ctx.fillStyle = P.inkMuted;
    ctx.font = UI.font(19, 'normal');
    ctx.fillText('点击下方已提取的证据项即可填入（三码齐填解锁真结局）', 44, y + 52);

    var sy = y + 88;
    for (var s = 0; s < slots.length; s++) {
      (function (sl) {
        var filled = sl.unlocked && state.reportFilled[sl.key];
        var sr = { x: 42, y: sy, w: W - 84, h: 66 };
        UI.fillRoundRect(
          ctx, sr.x, sr.y, sr.w, sr.h, 10,
          filled ? '#DFEFE4' : (sl.unlocked ? '#F8F2E6' : '#E3D9C7'),
          filled ? '#2E8550' : P.paperBorder,
          1.8
        );
        ctx.fillStyle = P.ink;
        ctx.font = UI.font(21, 'bold');
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(sl.title, sr.x + 16, sr.y + 34);

        ctx.fillStyle = filled ? '#1B6B3B' : (sl.unlocked ? P.crimson : P.inkMuted);
        ctx.font = UI.font(sl.unlocked ? 22 : 18, 'bold', sl.unlocked);
        ctx.textAlign = 'right';
        var rightTxt = filled ? (sl.code + ' ✓') : (sl.unlocked ? ('点击填入 ' + sl.code) : sl.hint);
        ctx.fillText(rightTxt, sr.x + sr.w - 16, sr.y + 34);

        hits.add('slot_' + sl.key, sr.x, sr.y, sr.w, sr.h, function () {
          Adapter.vibrate();
          if (!sl.unlocked) {
            showToast('尚未获取该项证据：' + sl.hint, true);
            return;
          }
          state.reportFilled[sl.key] = !state.reportFilled[sl.key];
          persistProgress();
        });
        sy += 76;
      })(slots[s]);
    }

    var subBtn = { x: 42, y: y + formH - 76, w: W - 84, h: 62 };
    UI.drawButton(ctx, subBtn, '提交铁证 · 立即直报锦江经侦', {
      bg: P.crimson, border: P.gold, fontSize: 25, radius: 12
    });
    hits.add('btn_submit_police', subBtn.x, subBtn.y, subBtn.w, subBtn.h, submitPoliceReport);

    y += formH + 14;

    // 3. 分支结局抉择（结局 01 毁盘灭迹 / 结局 02 开门交盘）
    var altH = Math.max(132, contentBottom - y - 10);
    UI.fillRoundRect(ctx, 24, y, W - 48, altH, 14, '#1B1613', P.border, 1.2);
    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(20, 'bold');
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText('其他危机抉择（用于收集全部 4 结局图鉴）', 42, y + 14);

    var dGap = 14;
    var dW = (W - 84 - dGap) / 2;
    var d1 = { x: 42, y: y + 52, w: dW, h: 64 };
    var d2 = { x: 42 + dW + dGap, y: y + 52, w: dW, h: 64 };
    UI.drawButton(ctx, d1, '格式化销毁硬盘', {
      bg: '#2D2118', border: '#8D5831', fontSize: 21, color: '#E8B388', radius: 10
    });
    UI.drawButton(ctx, d2, '拉起卷帘门交盘', {
      bg: '#2E1A18', border: '#8E3832', fontSize: 21, color: '#F0A19B', radius: 10
    });
    hits.add('btn_end_01', d1.x, d1.y, d1.w, d1.h, function () { triggerEnding('ENDING_01'); });
    hits.add('btn_end_02', d2.x, d2.y, d2.w, d2.h, function () { triggerEnding('ENDING_02'); });
  }

  /* ==================== RENDER: ENDING SCREEN ==================== */
  function renderEnding() {
    var ending = Story.ENDINGS[state.endingId] || Story.ENDINGS.ENDING_04;

    var grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, '#1C1612');
    grad.addColorStop(1, '#0C0908');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    var y = safeTop + 26;

    // 结局徽章与大标题
    UI.fillRoundRect(ctx, 42, y, W - 84, 46, 23, 'rgba(223,171,75,0.14)', ending.accent, 1.5);
    ctx.fillStyle = ending.accent;
    ctx.font = UI.font(22, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(ending.badge, W / 2, y + 24);
    y += 62;

    ctx.fillStyle = P.ivory;
    ctx.font = UI.font(48, 'bold');
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    ctx.fillText(ending.title, W / 2, y);
    y += 60;

    ctx.fillStyle = P.textMuted;
    ctx.font = UI.font(20, 'normal');
    ctx.fillText(ending.subtitle, W / 2, y);
    y += 38;

    // 战绩指标条
    var statY = y;
    var stW = (W - 84 - 20) / 3;
    var stats = [
      { k: '破案用时', v: UI.formatChineseDuration(state.endingSec) },
      { k: '线索收集', v: countClues() + ' / 9' },
      { k: '结局图鉴', v: records.endings.length + ' / 4' }
    ];
    for (var s = 0; s < stats.length; s++) {
      var sx = 42 + s * (stW + 10);
      UI.fillRoundRect(ctx, sx, statY, stW, 76, 12, P.bgPanel, P.borderGold, 1.2);
      ctx.fillStyle = P.textMuted;
      ctx.font = UI.font(18, 'normal');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.fillText(stats[s].k, sx + stW / 2, statY + 12);
      ctx.fillStyle = P.gold;
      ctx.font = UI.font(24, 'bold');
      ctx.fillText(stats[s].v, sx + stW / 2, statY + 40);
    }
    y += 94;

    // 档案结案正文卡（自动留足底部 3 枚按钮空间，绝不截断重叠）
    var btnZoneH = 266 + safeBottom;
    var proseCardH = Math.max(300, H - btnZoneH - y - 16);
    UI.fillRoundRect(ctx, 42, y, W - 84, proseCardH, 16, P.paper, P.paperBorder, 2);

    ctx.save();
    UI.roundRectPath(ctx, 44, y + 6, W - 88, proseCardH - 12, 14);
    ctx.clip();

    var sy = state.scrollY.ending || 0;
    var py = y + 24 - sy;
    var totalProseH = 24;
    for (var p = 0; p < ending.prose.length; p++) {
      var used = UI.drawWrappedText(ctx, ending.prose[p], 66, py, W - 132, 34, P.ink, UI.font(22, 'normal'));
      py += used + 16;
      totalProseH += used + 16;
    }
    if (ending.tip) {
      var tipH = UI.drawWrappedText(ctx, ending.tip, 66, py + 4, W - 132, 30, P.crimson, UI.font(20, 'bold'));
      totalProseH += tipH + 24;
    }
    ctx.restore();

    var maxEndScroll = Math.max(0, totalProseH - proseCardH + 24);
    state.scrollY.ending = Math.max(0, Math.min(maxEndScroll, sy));
    hits._scrollZone = { key: 'ending', top: y, bottom: y + proseCardH, max: maxEndScroll };

    if (ending.isTrue) {
      UI.drawStamp(ctx, '尘埃落定', W - 126, y + proseCardH - 52, P.crimson, -0.12);
    }

    // 底部 3 枚操作按钮：激励视频回溯全结局 + 分享战绩卡 + 返回首页
    var by = H - btnZoneH;
    var rewindBtn = { x: 42, y: by, w: W - 84, h: 78 };
    UI.drawButton(ctx, rewindBtn, '看激励视频 · 一键回到关键抉择点', {
      bg: P.crimson,
      border: P.gold,
      fontSize: 25,
      subLabel: '保留全部线索，轻松收集全部 4 个结局',
      shadow: true
    });
    hits.add('btn_end_rewind', rewindBtn.x, rewindBtn.y, rewindBtn.w, rewindBtn.h, triggerRewindEndingAd);

    var shareBtn = { x: 42, y: by + 92, w: W - 84, h: 66 };
    UI.drawButton(ctx, shareBtn, '生成探案战绩卡 · 分享挑战微信好友', {
      bg: '#2E2318', border: P.gold, fontSize: 24, color: P.gold
    });
    hits.add('btn_end_share', shareBtn.x, shareBtn.y, shareBtn.w, shareBtn.h, function () {
      triggerShareChallenge('ending_card');
    });

    var backBtn = { x: 42, y: by + 172, w: W - 84, h: 58 };
    UI.drawButton(ctx, backBtn, '返回首页', {
      bg: '#1E1915', border: P.border, fontSize: 23, color: P.textMuted
    });
    hits.add('btn_end_home', backBtn.x, backBtn.y, backBtn.w, backBtn.h, function () {
      state.screen = 'home';
    });
  }

  /* ==================== OVERLAYS: AD MODAL, INFO MODAL, TOAST ==================== */
  function renderOverlays() {
    // 底部浮动轻提示 Toast（不遮挡顶部标题与胶片切换标签）
    if (toast && Date.now() < toast.until) {
      var ty = state.screen === 'play' ? (contentBottom - 76) : (safeTop + 16);
      UI.fillRoundRect(
        ctx, 42, ty, W - 84, 58, 12,
        toast.isAlert ? 'rgba(166, 38, 30, 0.96)' : 'rgba(28, 22, 18, 0.96)',
        toast.isAlert ? '#FF9B90' : P.gold,
        1.8
      );
      ctx.fillStyle = P.ivory;
      ctx.font = UI.font(21, 'bold');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(toast.msg, W / 2, ty + 30);
    }

    // 信息/提示/图鉴弹窗
    if (infoModal) {
      ctx.fillStyle = 'rgba(8, 6, 5, 0.78)';
      ctx.fillRect(0, 0, W, H);
      // 阻断底层点击
      hits.add('modal_blocker', 0, 0, W, H, function () {});

      var mw = W - 96;
      var mh = 430;
      var mx = 48;
      var my = Math.round((H - mh) / 2);
      UI.fillRoundRect(ctx, mx, my, mw, mh, 18, P.paper, P.gold, 2.5);

      UI.fillRoundRect(ctx, mx + 28, my + 24, mw - 56, 38, 19, 'rgba(184, 51, 42, 0.14)', P.crimson, 1);
      ctx.fillStyle = P.crimson;
      ctx.font = UI.font(20, 'bold');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(infoModal.badge || '侦探提示', W / 2, my + 44);

      ctx.fillStyle = P.ink;
      ctx.font = UI.font(28, 'bold');
      ctx.textBaseline = 'top';
      ctx.fillText(infoModal.title, W / 2, my + 78);

      var ly = my + 128;
      for (var i = 0; i < infoModal.lines.length; i++) {
        var used = UI.drawWrappedText(ctx, infoModal.lines[i], mx + 34, ly, mw - 68, 34, P.ink, UI.font(22, 'normal'));
        ly += used + 12;
      }

      var okRect = { x: mx + 36, y: my + mh - 86, w: mw - 72, h: 62 };
      UI.drawButton(ctx, okRect, infoModal.actionLabel || '确认', {
        bg: P.crimson, border: P.gold, fontSize: 24, radius: 12
      });
      hits.add('modal_ok', okRect.x, okRect.y, okRect.w, okRect.h, function () {
        var fn = infoModal && infoModal.onAction;
        infoModal = null;
        if (fn) fn();
      });
    }

    // 激励视频预览模拟弹窗（在真实微信小游戏填入 adUnitId 后由原生激励视频接管）
    if (adModal) {
      ctx.fillStyle = 'rgba(5, 4, 4, 0.88)';
      ctx.fillRect(0, 0, W, H);
      hits.add('ad_blocker', 0, 0, W, H, function () {});

      var aw = W - 84;
      var ah = 460;
      var ax = 42;
      var ay = Math.round((H - ah) / 2);
      UI.fillRoundRect(ctx, ax, ay, aw, ah, 18, '#1A1614', P.gold, 2.5);

      UI.fillRoundRect(ctx, ax + 24, ay + 24, 240, 38, 19, '#2C231B', P.goldDark, 1);
      ctx.fillStyle = P.gold;
      ctx.font = UI.font(19, 'bold');
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('微信流量主激励视频位', ax + 144, ay + 44);

      var elapsed = (Date.now() - adModal.startedAt) / 1000;
      var remain = Math.max(0, Math.ceil(adModal.durationSec - elapsed));

      ctx.fillStyle = P.textMuted;
      ctx.font = UI.font(20, 'bold', true);
      ctx.textAlign = 'right';
      ctx.fillText(remain > 0 ? ('预览演示 ' + remain + 's') : '已满足领奖时长 ✓', ax + aw - 26, ay + 44);

      // 中间视频占位画幅
      UI.fillRoundRect(ctx, ax + 28, ay + 82, aw - 56, 184, 12, '#0E0B0A', P.border, 1.5);
      ctx.fillStyle = P.ivory;
      ctx.font = UI.font(25, 'bold');
      ctx.textAlign = 'center';
      ctx.fillText(adModal.title, W / 2, ay + 150);
      ctx.fillStyle = P.textMuted;
      ctx.font = UI.font(19, 'normal');
      ctx.fillText('真机接入 AD_UNIT_ID 后将自动播放微信原生激励视频', W / 2, ay + 196);

      // 进度条
      var prog = Math.min(1, elapsed / adModal.durationSec);
      UI.fillRoundRect(ctx, ax + 56, ay + 234, aw - 112, 10, 5, '#2E251F');
      UI.fillRoundRect(ctx, ax + 56, ay + 234, Math.max(12, (aw - 112) * prog), 10, 5, P.gold);

      var claimBtn = { x: ax + 28, y: ay + 292, w: aw - 56, h: 68 };
      UI.drawButton(ctx, claimBtn, '完成激励视频 · 立即领取奖励', {
        bg: P.crimson, border: P.gold, fontSize: 24, radius: 12
      });
      hits.add('ad_claim', claimBtn.x, claimBtn.y, claimBtn.w, claimBtn.h, function () {
        var cb = adModal && adModal.onFinish;
        adModal = null;
        if (cb) cb(true);
      });

      var cancelBtn = { x: ax + 28, y: ay + 374, w: aw - 56, h: 54 };
      UI.drawButton(ctx, cancelBtn, '暂不观看 · 返回', {
        bg: '#241E1A', border: P.border, fontSize: 21, color: P.textMuted, radius: 10
      });
      hits.add('ad_cancel', cancelBtn.x, cancelBtn.y, cancelBtn.w, cancelBtn.h, function () {
        var cb = adModal && adModal.onFinish;
        adModal = null;
        if (cb) cb(false);
      });
    }
  }

  /* ==================== MAIN FRAME LOOP ==================== */
  function renderFrame() {
    var now = Date.now();
    var dt = Math.min(0.1, (now - lastTickMs) / 1000);
    lastTickMs = now;

    if (state.screen === 'play' && !adModal && !infoModal) {
      state.elapsedSec += dt;
    }
    if (audio.getState().playing) {
      reelAngle += dt * 2.4;
    }

    hits.clear();
    hits._scrollZone = null;

    ctx.save();
    ctx.scale(disp.scaleX, disp.scaleY);

    ctx.fillStyle = P.bg;
    ctx.fillRect(0, 0, W, H);

    if (state.screen === 'home') {
      renderHome();
    } else if (state.screen === 'play') {
      if (state.tab === 'desk') renderDeskTab();
      else if (state.tab === 'darkroom') renderDarkroomTab();
      else if (state.tab === 'tape') renderTapeTab();
      else if (state.tab === 'decode') renderDecodeTab();
      renderPlayChrome();
    } else if (state.screen === 'ending') {
      renderEnding();
    }

    renderOverlays();
    ctx.restore();
  }

  function loop() {
    renderFrame();
    requestAnimationFrame(loop);
  }

  /* ==================== TOUCH INPUT HANDLING ==================== */
  wx.onTouchStart(function (ev) {
    var t = (ev.changedTouches && ev.changedTouches[0]) || (ev.touches && ev.touches[0]);
    if (!t) return;
    var pt = disp.toLogical(t);
    var target = hits.hit(pt.x, pt.y);

    if (target && target.extra && target.extra.slider) {
      dragState = { type: 'slider', meta: target.extra, startPt: pt };
      target.handler(pt);
      return;
    }

    var sz = hits._scrollZone;
    if (sz && !infoModal && !adModal && pt.y >= sz.top && pt.y <= sz.bottom) {
      dragState = {
        type: 'scroll',
        zone: sz,
        startY: pt.y,
        origScroll: state.scrollY[sz.key] || 0,
        moved: false,
        tapTarget: target,
        tapPt: pt
      };
      return;
    }

    dragState = { type: 'tap', target: target, pt: pt };
  });

  wx.onTouchMove(function (ev) {
    if (!dragState) return;
    var t = (ev.changedTouches && ev.changedTouches[0]) || (ev.touches && ev.touches[0]);
    if (!t) return;
    var pt = disp.toLogical(t);

    if (dragState.type === 'slider') {
      var m = dragState.meta;
      var ratio = Math.max(0, Math.min(1, (pt.x - m.x) / m.w));
      var val = m.min + ratio * (m.max - m.min);
      if (m.slider === 'exposure') updateDarkroomExposure(val);
      else if (m.slider === 'contrast') updateDarkroomExposure(state.exposure, val);
    } else if (dragState.type === 'scroll') {
      var dy = dragState.startY - pt.y;
      if (Math.abs(dy) > 8) dragState.moved = true;
      var nextS = Math.max(0, Math.min(dragState.zone.max, dragState.origScroll + dy));
      state.scrollY[dragState.zone.key] = nextS;
    }
  });

  wx.onTouchEnd(function (ev) {
    if (!dragState) return;
    var ds = dragState;
    dragState = null;

    if (ds.type === 'tap' && ds.target && ds.target.handler) {
      ds.target.handler(ds.pt);
    } else if (ds.type === 'scroll' && !ds.moved && ds.tapTarget && ds.tapTarget.handler) {
      ds.tapTarget.handler(ds.tapPt);
    }
  });

  // 导出只读状态检查接口便于自动化质量验收（不影响生产逻辑）
  if (typeof GameGlobal !== 'undefined') {
    GameGlobal.__JINJIANG_STATE__ = function () {
      return {
        screen: state.screen,
        tab: state.tab,
        decodeSub: state.decodeSub,
        act: state.act,
        exposure: state.exposure,
        clues: Object.keys(state.clues),
        decryptedLedger: state.decryptedLedger,
        recovered0714: state.recovered0714,
        shutterLocked: state.shutterLocked,
        endingId: state.endingId,
        hasAdModal: !!adModal,
        hasInfoModal: !!infoModal,
        hits: hits.list().map(function (h) {
          return { id: h.id, cx: Math.round(h.x + h.w / 2), cy: Math.round(h.y + h.h / 2), x: Math.round(h.x), y: Math.round(h.y), w: Math.round(h.w), h: Math.round(h.h) };
        }),
        W: W,
        H: H,
        winW: disp.winW,
        winH: disp.winH
      };
    };
  }

  return {
    start: function () {
      requestAnimationFrame(loop);
    }
  };
}

module.exports = {
  createGameEngine: createGameEngine
};
