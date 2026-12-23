/**
 * 《千禧异常档案》v3.0 — Studio-Grade Dual-Chapter Windows XP Psychological Horror OS Engine
 *
 * Systems:
 * - Authentic 3.5s 2008 Boot Sequence (BIOS POST -> XP Progress Bar -> Luna Welcome + Startup Chord)
 * - Full XP Window Chrome (Drag, Focus, Minimize '_', Maximize/Restore '□', Close '×', Taskbar Toggle)
 * - Docked QQ 2008 Buddy List + Multi-Tab Chat + Offline File Transfer + Real Historical Chat Drawer
 * - IE 6.0 Browser (Back/Forward/Refresh/Home/Favorites/History/Source + 12+ 2008 pages + Qzone 2008 w/ 1019 Diary)
 * - Multi-Drive Explorer (C: / D: / E: USB Drive / Recycle Bin w/ File Restore)
 * - Windows Picture & Fax Viewer (Exposure/Brightness Boost 100%-400% revealing hidden CCD anomalies)
 * - Interactive cmd.exe (help, ipconfig, netstat -ano, tasklist, taskkill /pid 404, ping 574.120.983, cls)
 * - Real HTML5 MP3 TTPlayer (千千静听 v5.1) with live timecode, seek bar, volume, EQ & synced voice transcript
 * - Stage 3 XP Error Cascade -> 3D Pipes -> 2.5s Authentic BSOD (0x00000314) -> Stage 4 Webcam Climax
 * - 5 Endings (Ch1: Disconnect, Replaced, Standard Seal, TRUE SECRET ENDING 04; Ch2: 13th Person)
 */

import { Audio2008 } from './audio.js';
import {
  AFDIAN_URL,
  validateChapter2Code,
  PHOTOS_CH1,
  TT_TRACKS_CH1,
  DESKTOP_FILES_CH1,
  QQ_BUDDIES_CH1,
  QQ_XIAOYU_REPLIES_CH1,
  CLUE_CATALOG_CH1,
  PHOTOS_CH2,
  TT_TRACKS_CH2,
  DESKTOP_FILES_CH2,
  CH2_XIAONEI_PHOTOS,
  QQ_BUDDIES_CH2,
  QQ_XIAOYU_REPLIES_CH2,
  CLUE_CATALOG_CH2,
} from './story.js';
import {
  CH1_FAVORITES,
  CH2_FAVORITES,
  CH1_PAGES,
  CH2_PAGES,
  renderQzoneHtml,
} from './pages.js';

const $ = (id) => document.getElementById(id);

function fmtSec(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

class MillenniumOS {
  constructor() {
    this.zTop = 20;
    this.chapter = 1;
    this.sessionToken = 0;
    this.stage = 0; // 0=Nostalgia, 1=Doubt, 2=Cracks, 3=Invasion, 4=Climax
    this.clues = new Set();

    // QQ state
    this.qqPanelTab = 'friends';
    this.qqActiveBuddy = 'xiaoyu';
    this.qqOpenTabs = ['xiaoyu', 'group'];
    this.qqMsgs = {};
    this.qqUnread = new Set();
    this.qqXiaoyuStep = 0;
    this.qqUsedReplies = new Set();
    this.qqBusy = false;
    this.qqHistoryOpen = false;
    this.qqFileSent = false;

    // IE 6.0 state
    this.ieCurrentKey = null;
    this.ieHistory = [];
    this.ieHistoryIdx = -1;
    this.qzoneTab = 'home';
    this.qzoneDiaryUnlocked = false;
    this.qzoneDiaryError = '';
    this.ch2PhotoIdx = 0;
    this.ch2ExifOpen = false;

    // Explorer state
    this.expPath = 'root';
    this.expStack = [];
    this.expSelectedId = null;
    this.restoredTrashIds = new Set();
    this.unlockedArchive = false;

    // Photo viewer state
    this.photoIdx = 0;
    this.photoBright = 100;
    this.photoZoom = 1;

    // cmd.exe state
    this.cmdHistory = [];
    this.cmdHistPtr = -1;

    // TTPlayer & Climax state
    this.eqTimer = null;
    this.climaxTriggered = false;
    this.videoActive = false;
    this.videoAnimId = null;
    this.bootTimers = [];
    this.bootCompleted = false;

    this.endingsUnlocked = new Set(JSON.parse(localStorage.getItem('ma2008_endings') || '[]'));
    this.ch2Unlocked = localStorage.getItem('ma2008_ch2_unlocked') === '1';

    this._initWindowControls();
    this._bindDesktop();
    this._bindQQ();
    this._bindIE();
    this._bindExplorer();
    this._bindPhotoViewer();
    this._bindCmd();
    this._bindTT();
    this._bindNotepad();
    this._bindBoot();

    this._resetChapterState(1);
    this._refreshBootButton();
  }

  _files() { return this.chapter === 2 ? DESKTOP_FILES_CH2 : DESKTOP_FILES_CH1; }
  _pages() { return this.chapter === 2 ? CH2_PAGES : CH1_PAGES; }
  _buddies() { return this.chapter === 2 ? QQ_BUDDIES_CH2 : QQ_BUDDIES_CH1; }
  _photos() { return this.chapter === 2 ? PHOTOS_CH2 : PHOTOS_CH1; }
  _tracks() { return this.chapter === 2 ? TT_TRACKS_CH2 : TT_TRACKS_CH1; }
  _catalog() { return this.chapter === 2 ? CLUE_CATALOG_CH2 : CLUE_CATALOG_CH1; }
  _xiaoyuReplies() { return this.chapter === 2 ? QQ_XIAOYU_REPLIES_CH2 : QQ_XIAOYU_REPLIES_CH1; }
  _favorites() { return this.chapter === 2 ? CH2_FAVORITES : CH1_FAVORITES; }

  _getBuddy(id) {
    return this._buddies().find((b) => b.id === id) || this._buddies()[0];
  }

  recordClue(clueId) {
    if (!clueId || this.clues.has(clueId)) return;
    this.clues.add(clueId);
    this._updateStartMenuCounters();
    if ($('winNotebook').classList.contains('open')) {
      this.renderNotebook();
    }
  }

  _refreshBootButton() {
    const btn = $('bootChapBtn');
    if (!btn) return;
    btn.textContent = this.ch2Unlocked
      ? '章节选择 / 直接进入第 2 章《2009 校内网相册》'
      : '章节选择 / 解锁第 2 章《2009 校内网相册》';
  }

  /* ===================== BOOT GATE & 3.5s AUTHENTIC 2008 BOOT SEQUENCE ===================== */
  _bindBoot() {
    $('bootStartBtn').onclick = () => {
      $('bootOverlay').classList.add('hidden');
      Audio2008.ensure();
      this.runBootSequence(1);
    };
    $('bootChapBtn').onclick = () => {
      this.openChapterSelectModal(true);
    };
    $('bootSkipBtn').onclick = () => {
      this._finishBootSequence();
    };
  }

  runBootSequence(targetChapter = 1) {
    this._pendingBootChapter = targetChapter;
    this.bootCompleted = false;
    this.bootTimers.forEach((t) => clearTimeout(t));
    this.bootTimers = [];

    const seq = $('bootSequence');
    const pBios = $('bootPhaseBios');
    const pXp = $('bootPhaseXp');
    const pWel = $('bootPhaseWelcome');

    seq.classList.add('show');
    pBios.classList.add('active');
    pXp.classList.remove('active');
    pWel.classList.remove('active');
    Audio2008.biosBeep();

    this.bootTimers.push(setTimeout(() => {
      if (this.bootCompleted) return;
      pBios.classList.remove('active');
      pXp.classList.add('active');
    }, 1050));

    this.bootTimers.push(setTimeout(() => {
      if (this.bootCompleted) return;
      pXp.classList.remove('active');
      pWel.classList.add('active');
      Audio2008.xpStartup();
    }, 2350));

    this.bootTimers.push(setTimeout(() => {
      this._finishBootSequence();
    }, 3550));
  }

  _finishBootSequence() {
    if (this.bootCompleted) return;
    this.bootCompleted = true;
    this.bootTimers.forEach((t) => clearTimeout(t));
    this.bootTimers = [];
    $('bootSequence').classList.remove('show');
    this.startChapter(this._pendingBootChapter || 1);
  }

  /* ===================== CHAPTER RESET & START ===================== */
  _resetChapterState(ch) {
    this.sessionToken += 1;
    this.chapter = ch;
    this.stage = 0;
    this.clues = new Set();

    this.qqPanelTab = 'friends';
    this.qqActiveBuddy = 'xiaoyu';
    this.qqOpenTabs = ['xiaoyu', 'group'];
    this.qqMsgs = {};
    this._buddies().forEach((b) => {
      this.qqMsgs[b.id] = b.initialMessages.map((m) => ({ ...m }));
    });
    this.qqUnread = new Set();
    this.qqXiaoyuStep = 0;
    this.qqUsedReplies = new Set();
    this.qqBusy = false;
    this.qqHistoryOpen = false;
    this.qqFileSent = false;

    this.ieCurrentKey = null;
    this.ieHistory = [];
    this.ieHistoryIdx = -1;
    this.qzoneTab = 'home';
    this.qzoneDiaryUnlocked = false;
    this.qzoneDiaryError = '';
    this.ch2PhotoIdx = 0;
    this.ch2ExifOpen = false;

    this.expPath = 'root';
    this.expStack = [];
    this.expSelectedId = null;
    this.restoredTrashIds = new Set();
    this.unlockedArchive = false;

    this.photoIdx = 0;
    this.photoBright = 100;
    this.photoZoom = 1;

    this.climaxTriggered = false;
    this.videoActive = false;
    if (this.videoAnimId) { cancelAnimationFrame(this.videoAnimId); this.videoAnimId = null; }
    if (this.eqTimer) { clearInterval(this.eqTimer); this.eqTimer = null; }
    Audio2008.stopMusic();

    $('errorCascadeLayer').innerHTML = '';
    $('bsodOverlay').classList.remove('show');
    $('pipesOverlay').classList.remove('show');
    $('endingOverlay').classList.remove('show');
    $('startMenu').classList.remove('open');
    $('iconCursedTxt').style.display = 'none';
    $('trayAdsl').classList.remove('alert');
    $('qqHistoryDrawer').classList.remove('open');
    this.hideSysModal();

    document.querySelectorAll('.xp-win').forEach((w) => {
      w.classList.remove('open', 'minimized', 'maximized', 'shake');
    });

    if (ch === 2) {
      document.title = '千禧异常档案 第2章：2009-05-14 校内网相册 · 404号自习室';
      $('lblIE').textContent = 'IE · 校内网';
      $('lblQQ').textContent = '腾讯QQ 2009';
      $('smQQLabel').textContent = '腾讯QQ 2009';
      $('qqMainTitle').textContent = 'QQ 2009';
      $('lblReadme').textContent = '2009备忘.txt';
      $('lblAdsl').textContent = '校园网宽带';
      $('lblCursedTxt').textContent = '第13个座位.txt';
      $('qqMySig').textContent = '零溪大学宿舍 · 备考熬夜中';
      $('qqPanelIp').textContent = '221.10.77.404';
      $('vidWinTitle').textContent = '╰☆404自习室学姐 [404051413] 正在同步 404 自习室实时画面';
      $('pipesText').textContent = '第 十 三 个 人';
      $('nbWinTitle').textContent = '线索笔记本 — 2009-05-14 404自习室档案';
      $('qqBtnQzone').style.display = 'none';
      $('qqPanelQzoneBtn').style.display = 'none';
    } else {
      document.title = '千禧异常档案：2008-11-21 | 复古 Windows XP 沉浸式恐怖解谜';
      $('lblIE').textContent = 'IE 浏览器';
      $('lblQQ').textContent = '腾讯QQ 2008';
      $('smQQLabel').textContent = '腾讯QQ 2008';
      $('qqMainTitle').textContent = 'QQ 2008';
      $('lblReadme').textContent = '新建文本文档';
      $('lblAdsl').textContent = '宽带连接';
      $('lblCursedTxt').textContent = '新建文本文档 (2).txt';
      $('qqMySig').textContent = '极速网吧 17号机 · 隐身勿扰';
      $('qqPanelIp').textContent = '221.10.77.14';
      $('vidWinTitle').textContent = 'ぺ小雨ゞ [574120983] 请求与您视频聊天';
      $('pipesText').textContent = '她 回 来 了';
      $('nbWinTitle').textContent = '线索笔记本 — 2008-11-21 调查档案';
      $('qqBtnQzone').style.display = 'inline-flex';
      $('qqPanelQzoneBtn').style.display = 'inline-flex';
    }

    $('desktop').className = ch === 2 ? 'ch2 stage-0' : 'stage-0';
    this.updateClock();
    this._resetCmdConsole();
    this._updateStartMenuCounters();
  }

  startChapter(ch) {
    if (ch === 2 && !this.ch2Unlocked) {
      this.openChapterSelectModal(false);
      return;
    }
    const token = this.sessionToken + 1;
    this._resetChapterState(ch);
    $('bootOverlay').classList.add('hidden');
    $('bootSequence').classList.remove('show');
    Audio2008.ensure();
    Audio2008.setAmbience(0);
    Audio2008.qqOnline();

    // Open docked QQ Buddy List + QQ Chat Window cleanly without overlap
    this.openWin('winQQMain');
    this.renderQQMain();
    this.openWin('winQQ');
    this.renderQQChat();

    if (ch === 2) {
      const winIE = $('winIE');
      winIE.style.left = '250px';
      winIE.style.top = '22px';
      winIE.style.width = '755px';
      winIE.style.height = '558px';
      this.openWin('winIE');
      this.navigateIE('xiaonei_album');
      this.focusWin('winQQ');
    } else {
      const winIE = $('winIE');
      winIE.style.left = '175px';
      winIE.style.top = '24px';
      winIE.style.width = '760px';
      winIE.style.height = '560px';
    }

    this._renderTaskbar('winQQ');
    setTimeout(() => {
      if (this.sessionToken !== token) return;
      Audio2008.qqMsg(false);
      this.flashTask('winQQ');
    }, 650);
  }

  /* ===================== FULL WINDOWS XP WINDOW MANAGER (DRAG / MIN / MAX / CLOSE) ===================== */
  _initWindowControls() {
    let dragWin = null, ox = 0, oy = 0;
    document.querySelectorAll('.xp-win').forEach((win) => {
      win.addEventListener('mousedown', () => this.focusWin(win.id));
      const bar = win.querySelector('.xp-titlebar');
      if (bar) {
        bar.addEventListener('mousedown', (e) => {
          if (e.target.closest('.xp-wbtn') || win.classList.contains('maximized')) return;
          dragWin = win;
          const rect = win.getBoundingClientRect();
          ox = e.clientX - rect.left;
          oy = e.clientY - rect.top;
          win.style.right = 'auto';
          win.style.left = `${rect.left}px`;
          win.style.top = `${rect.top}px`;
          this.focusWin(win.id);
        });
        bar.addEventListener('dblclick', (e) => {
          if (e.target.closest('.xp-wbtn') || win.id === 'winVideo') return;
          this.toggleMaximizeWin(win.id);
        });
      }
      const btnMin = win.querySelector('.xp-wbtn.min');
      const btnMax = win.querySelector('.xp-wbtn.max');
      const btnClose = win.querySelector('.xp-wbtn.close');
      if (btnMin) btnMin.onclick = (e) => { e.stopPropagation(); this.minimizeWin(win.id); };
      if (btnMax) btnMax.onclick = (e) => { e.stopPropagation(); this.toggleMaximizeWin(win.id); };
      if (btnClose) btnClose.onclick = (e) => { e.stopPropagation(); this.closeWin(win.id); };
    });

    window.addEventListener('mousemove', (e) => {
      if (!dragWin) return;
      const nx = Math.max(-160, Math.min(window.innerWidth - 100, e.clientX - ox));
      const ny = Math.max(0, Math.min(window.innerHeight - 66, e.clientY - oy));
      dragWin.style.left = `${nx}px`;
      dragWin.style.top = `${ny}px`;
    });
    window.addEventListener('mouseup', () => { dragWin = null; });
  }

  focusWin(id) {
    document.querySelectorAll('.xp-win').forEach((w) => w.classList.add('inactive'));
    const el = $(id);
    if (!el) return;
    el.classList.remove('minimized');
    this.zTop += 1;
    el.style.zIndex = String(this.zTop);
    el.classList.remove('inactive');
    this._renderTaskbar(id);
  }

  openWin(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add('open');
    el.classList.remove('minimized');
    this.focusWin(id);
    Audio2008.xpClick();
  }

  minimizeWin(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add('minimized');
    el.classList.add('inactive');
    Audio2008.xpClick();
    this._renderTaskbar();
  }

  toggleMaximizeWin(id) {
    const el = $(id);
    if (!el) return;
    el.classList.toggle('maximized');
    const maxBtn = el.querySelector('.xp-wbtn.max');
    if (maxBtn) maxBtn.title = el.classList.contains('maximized') ? '还原' : '最大化';
    this.focusWin(id);
    Audio2008.xpClick();
  }

  closeWin(id) {
    const el = $(id);
    if (!el) return;
    if (id === 'winVideo' && this.videoActive) {
      Audio2008.xpError();
      this.shakeWin('winVideo');
      return;
    }
    el.classList.remove('open', 'minimized', 'maximized');
    if (id === 'winTT') Audio2008.stopMusic();
    this._renderTaskbar();
  }

  shakeWin(id) {
    const el = $(id);
    if (!el) return;
    el.classList.remove('shake');
    void el.offsetWidth;
    el.classList.add('shake');
  }

  flashTask(id) {
    const t = document.querySelector(`.task-item[data-win="${id}"]`);
    if (t) t.classList.add('flash');
  }

  _renderTaskbar(activeId) {
    const list = $('taskList');
    list.innerHTML = '';
    const map = [
      ['winQQMain', 'assets/icons/qq2008.svg', this.chapter === 2 ? 'QQ 2009 好友列表' : 'QQ 2008 好友列表'],
      ['winQQ', 'assets/icons/qq2008.svg', this.chapter === 2 ? 'QQ 2009 聊天' : 'QQ 2008 聊天'],
      ['winIE', 'assets/icons/ie6.svg', this.chapter === 2 ? '校内网 - IE6' : 'Internet Explorer'],
      ['winExplorer', 'assets/icons/my-computer.svg', '我的电脑'],
      ['winPhoto', 'assets/icons/file-img.svg', '图片和传真查看器'],
      ['winCmd', 'assets/icons/cmd.svg', 'cmd.exe'],
      ['winTT', 'assets/icons/ttplayer.svg', '千千静听 5.1'],
      ['winNotepad', 'assets/icons/notepad.svg', '记事本'],
      ['winNotebook', 'assets/icons/info-xp.svg', '线索笔记本'],
      ['winVideo', 'assets/icons/warn-xp.svg', '视频连接请求'],
    ];

    for (const [id, ico, label] of map) {
      const w = $(id);
      if (!w || !w.classList.contains('open')) continue;
      const isMin = w.classList.contains('minimized');
      const isActive = !isMin && (activeId === id || (!activeId && !w.classList.contains('inactive')));
      const btn = document.createElement('div');
      btn.className = `task-item ${isActive ? 'active' : ''} ${isMin ? 'minimized-tab' : ''}`;
      btn.dataset.win = id;
      btn.innerHTML = `<img src="${ico}" class="xp-ico-14" alt="" /><span>${label}</span>`;
      btn.onclick = () => {
        if (w.classList.contains('minimized')) {
          this.focusWin(id);
        } else if (!w.classList.contains('inactive')) {
          this.minimizeWin(id);
        } else {
          this.focusWin(id);
        }
      };
      list.appendChild(btn);
    }
  }

  /* ===================== DESKTOP, START MENU & TRAY ===================== */
  _bindDesktop() {
    const openByKey = (key) => {
      if (key === 'qq') { this.openWin('winQQMain'); this.renderQQMain(); this.openWin('winQQ'); this.renderQQChat(); }
      else if (key === 'ie') {
        this.openWin('winIE');
        if (!this.ieCurrentKey) {
          this.navigateIE(this.chapter === 2 ? 'xiaonei_album' : 'baidu_home');
        }
      }
      else if (key === 'computer') this.openExplorer('root');
      else if (key === 'trash') this.openExplorer('trash');
      else if (key === 'photo') this.openPhotoViewer(this._photos()[0].id);
      else if (key === 'cmd') { this.openWin('winCmd'); setTimeout(() => $('cmdInput').focus(), 60); }
      else if (key === 'ttplayer') { this.openWin('winTT'); this.renderTT(); }
      else if (key === 'readme') this.openNotepad(this._files().readme.name, this._files().readme.content);
      else if (key === 'adsl') this.openBroadbandDialog();
      else if (key === 'cursed_txt') this.openCursedNotepad();
      else if (key === 'notebook') { this.openWin('winNotebook'); this.renderNotebook(); }
      else if (key === 'chapters') this.openChapterSelectModal(false);
    };
    this._openApp = openByKey;

    document.querySelectorAll('.desk-icon').forEach((ico) => {
      ico.addEventListener('click', (e) => {
        e.stopPropagation();
        const already = ico.classList.contains('selected');
        document.querySelectorAll('.desk-icon').forEach((x) => x.classList.remove('selected'));
        ico.classList.add('selected');
        if (already) openByKey(ico.dataset.app);
      });
      ico.addEventListener('dblclick', () => openByKey(ico.dataset.app));
    });

    $('startBtn').onclick = (e) => {
      e.stopPropagation();
      $('startMenu').classList.toggle('open');
      this._updateStartMenuCounters();
    };
    document.querySelectorAll('[data-sm-app]').forEach((btn) => {
      btn.onclick = (e) => {
        e.stopPropagation();
        $('startMenu').classList.remove('open');
        openByKey(btn.dataset.smApp);
      };
    });
    $('smRestartBtn').onclick = (e) => {
      e.stopPropagation();
      $('startMenu').classList.remove('open');
      this.runBootSequence(this.chapter);
    };

    $('desktop').addEventListener('click', () => {
      $('startMenu').classList.remove('open');
      $('ieFavMenu').classList.remove('open');
      $('ieHistMenu').classList.remove('open');
      document.querySelectorAll('.desk-icon').forEach((x) => x.classList.remove('selected'));
    });

    $('trayAdsl').onclick = () => this.openBroadbandDialog();
    $('trayQQ').onclick = () => openByKey('qq');
    $('trayAudio').onclick = () => {
      Audio2008.setMuted(!Audio2008.muted);
      $('trayVolGlyph').textContent = Audio2008.muted ? '静' : '开';
      Audio2008.setAmbience(this.stage);
    };
  }

  _updateStartMenuCounters() {
    const total = this._catalog().length;
    const found = this.clues.size;
    $('smNotebookLabel').textContent = `线索笔记本 (${found}/${total})`;
    $('smProgressBox').innerHTML = `
      <div>当前章节：<b>第 ${this.chapter} 章</b></div>
      <div>已收录线索：<b>${found} / ${total}</b></div>
      <div>已解锁结局：<b>${this.endingsUnlocked.size} / 5</b></div>
    `;
  }

  renderNotebook() {
    const catalog = this._catalog();
    const discovered = catalog.filter((c) => this.clues.has(c.id));
    const cats = [...new Set(discovered.map((c) => c.cat))];

    let nudge = '';
    if (this.chapter === 1) {
      if (discovered.length === 0) {
        nudge = '当前尚未记录任何线索。不妨先和右侧 QQ 好友列表里的在线同学聊聊天，或双击桌面【IE 浏览器】查看【零溪吧】和【新建文本文档】。';
      } else if (!this.clues.has('usb_notes') && !this.clues.has('tape_chenzhi')) {
        nudge = '提示：似乎有人提到了青石巷网吧留下的 U 盘——打开【我的电脑】看看所有磁盘驱动器吧。';
      } else if (!this.clues.has('qzone_diary')) {
        nudge = '提示：林小雨的 QQ 空间里还有一篇未解开的私密日志，去她的【个人档】或【相册】找找日常日期线索。';
      } else if (!this.clues.has('photo_busstop') && !this.clues.has('photo_cctv')) {
        nudge = '提示：几张深夜照片的暗部几乎全黑，试着用【Windows 图片和传真查看器】拉高曝光亮度检查。';
      } else if (!this.clues.has('cmd_netstat')) {
        nudge = '提示：电脑底层似乎仍挂着异常端口连接，打开【命令提示符 (cmd.exe)】查一查本地网络连接状态。';
      } else if (!this.clues.has('log')) {
        nudge = '提示：D 盘的加密备份日志尚未解锁，回想一下那天出事的四位数字时间。';
      } else {
        nudge = '所有关键证据已经集齐！前往 IE6 的【零溪网警】端口封存页面，将查明的核验码与深度取证字段一并提交。';
      }
    } else {
      if (discovered.length === 0) {
        nudge = '提示：打开 IE6 里的【校内网相册】检查照片 EXIF 元数据，并可在【图片查看器】里增强暗部曝光。';
      } else if (!this.clues.has('log')) {
        nudge = '提示：结合回收站、千千静听录音与相册 EXIF 中的四位数字，打开【我的电脑】解密 D 盘的加密点名册。';
      } else {
        nudge = '已获得人脸核验密钥！切到校内网相册第 3 张损坏照片输入密钥，揭开第 13 个人的真实身份。';
      }
    }

    $('nbBody').innerHTML = `
      <div class="nb-head-card">
        <b>调查进度统计：</b>已亲手发掘 <b>${discovered.length} / ${catalog.length}</b> 条关键档案线索。
        （本笔记本严格零剧透，仅记录你已实际查证的信息。）
      </div>
      ${discovered.length === 0 ? '<div style="color:#64748b;padding:12px 4px;">暂无已收录线索。</div>' : ''}
      ${cats.map((cat) => `
        <div class="nb-cat-title">${cat}</div>
        ${discovered.filter((c) => c.cat === cat).map((c) => `
          <div class="nb-entry">
            <div><b>${c.title}</b></div>
            <div style="color:#334155;margin-top:3px;">${c.detail}</div>
          </div>
        `).join('')}
      `).join('')}
      <div class="nb-nudge"><b>下一步调查方向：</b>${nudge}</div>
    `;
  }

  /* ===================== APP 1: QQ 2008 BUDDY LIST + MULTI-TAB CHAT ===================== */
  _bindQQ() {
    $('qqPanelTabFriends').onclick = () => {
      this.qqPanelTab = 'friends';
      $('qqPanelTabFriends').classList.add('active');
      $('qqPanelTabGroups').classList.remove('active');
      this.renderQQMain();
    };
    $('qqPanelTabGroups').onclick = () => {
      this.qqPanelTab = 'groups';
      $('qqPanelTabGroups').classList.add('active');
      $('qqPanelTabFriends').classList.remove('active');
      this.renderQQMain();
    };
    $('qqPanelQzoneBtn').onclick = () => {
      this.openWin('winIE');
      this.navigateIE('qzone_xiaoyu');
    };
    $('qqPanelNotebookBtn').onclick = () => {
      this.openWin('winNotebook');
      this.renderNotebook();
    };

    $('qqBtnNudge').onclick = () => {
      Audio2008.qqNudge();
      this.shakeWin('winQQ');
      this.qqMsgs[this.qqActiveBuddy].push({ sys: true, text: '你发送了一个窗口抖动。' });
      this.renderQQChat();
    };
    $('qqBtnVideo').onclick = () => {
      if (this.stage >= 3 && this.qqActiveBuddy === 'xiaoyu') {
        this.openVideoCallWindow();
      } else {
        Audio2008.xpError();
        this.qqMsgs[this.qqActiveBuddy].push({
          sys: true,
          text: this.qqActiveBuddy === 'xiaoyu'
            ? '对方当前为离线状态，无法主动发起视频聊天。（但系统提示对方仍在占用本地 404 端口……）'
            : '对方未安装摄像头，无法发起视频聊天。',
        });
        this.renderQQChat();
      }
    };
    $('qqBtnFile').onclick = () => {
      if (this.chapter === 1 && this.qqActiveBuddy === 'xiaoyu') {
        if (!this.qqFileSent) {
          this.pushXiaoyuFileTransfer();
        } else {
          this.openPhotoViewer('busstop_dark');
        }
      } else {
        Audio2008.xpClick();
        this.qqMsgs[this.qqActiveBuddy].push({
          sys: true,
          text: '提示：本地照片、监控截图与 U 盘档案可在桌面【我的电脑】中直接查阅。',
        });
        this.renderQQChat();
      }
    };
    $('qqBtnVoice').onclick = () => {
      Audio2008.voiceStatic();
      if (this.chapter === 1 && this.qqActiveBuddy === 'xiaoyu') {
        this.qqMsgs.xiaoyu.push({
          sys: true,
          text: '语音通道接通失败，仅收到 2 秒沙沙风声……（提示：完整的 03:14 录音保存在桌面【千千静听】第 2 首！）',
        });
      } else {
        this.qqMsgs[this.qqActiveBuddy].push({
          sys: true,
          text: '语音对讲无响应，请通过文字消息或检查本地音频文件。',
        });
      }
      this.renderQQChat();
    };
    $('qqBtnHistory').onclick = () => {
      this.qqHistoryOpen = !this.qqHistoryOpen;
      $('qqBtnHistory').classList.toggle('active', this.qqHistoryOpen);
      $('qqHistoryDrawer').classList.toggle('open', this.qqHistoryOpen);
      this.renderQQHistoryDrawer();
      Audio2008.xpClick();
    };
    $('qqHistoryClose').onclick = () => {
      this.qqHistoryOpen = false;
      $('qqBtnHistory').classList.remove('active');
      $('qqHistoryDrawer').classList.remove('open');
    };
    $('qqBtnQzone').onclick = () => {
      this.openWin('winIE');
      this.navigateIE('qzone_xiaoyu');
    };
  }

  pushXiaoyuFileTransfer() {
    if (this.qqFileSent || this.chapter !== 1) return;
    this.qqFileSent = true;
    this.qqMsgs.xiaoyu.push({
      fileTransfer: true,
      fileName: 'busstop-404-dark.jpg',
      fileSize: '240 KB',
      photoId: 'busstop_dark',
      desc: '对方在离线状态下向您发送了一张夜间站台照片',
    });
    Audio2008.qqMsg(true);
    if (this.qqActiveBuddy !== 'xiaoyu') this.qqUnread.add('xiaoyu');
    this.renderQQMain();
    this.renderQQChat();
  }

  openBuddyChat(buddyId) {
    if (!this.qqOpenTabs.includes(buddyId)) {
      this.qqOpenTabs.push(buddyId);
    }
    this.qqActiveBuddy = buddyId;
    this.qqUnread.delete(buddyId);
    this.openWin('winQQ');
    this.renderQQMain();
    this.renderQQChat();
  }

  renderQQMain() {
    const buddies = this._buddies();
    const listEl = $('qqBuddyList');
    const friends = buddies.filter((b) => b.group === 'friends');
    const groups = buddies.filter((b) => b.group === 'groups');
    const onlineCount = friends.filter((b) => b.online).length;

    const renderRows = (arr) => arr.map((b) => {
      const isUnread = this.qqUnread.has(b.id);
      const isActive = this.qqActiveBuddy === b.id;
      const sigText = (b.id === 'xiaoyu' && this.stage >= 2 && b.cursedSig) ? b.cursedSig : b.sig;
      return `
        <div class="qq-buddy-row ${isActive ? 'active' : ''} ${isUnread ? 'unread' : ''}" data-buddy="${b.id}">
          <img src="${b.avatar}" class="qq-buddy-ava ${b.online ? '' : 'offline'}" alt="" />
          <div class="qq-buddy-meta">
            <div class="qq-buddy-name ${b.online ? '' : 'offline-name'}">
              <span class="status-dot ${b.online ? 'online' : 'offline'}"></span>
              <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${b.name}</span>
              <span class="qq-buddy-state">${b.isGroup ? '群' : (b.online ? '[在线]' : '[离线]')}</span>
            </div>
            <div class="qq-buddy-sig">${sigText}</div>
          </div>
        </div>`;
    }).join('');

    if (this.qqPanelTab === 'friends') {
      listEl.innerHTML = `
        <div class="qq-group-hdr">▾ 我的好友 (${onlineCount}/${friends.length})</div>
        ${renderRows(friends)}
        <div class="qq-group-hdr" style="margin-top:8px;">▾ 我的群 (${groups.length})</div>
        ${renderRows(groups)}
      `;
    } else {
      listEl.innerHTML = `
        <div class="qq-group-hdr">▾ 我的群 (${groups.length})</div>
        ${renderRows(groups)}
      `;
    }

    listEl.querySelectorAll('.qq-buddy-row').forEach((row) => {
      row.onclick = () => this.openBuddyChat(row.dataset.buddy);
    });
  }

  renderQQChat() {
    const buddy = this._getBuddy(this.qqActiveBuddy);
    const tabsBar = $('qqTabsBar');
    tabsBar.innerHTML = this.qqOpenTabs.map((id) => {
      const b = this._getBuddy(id);
      const unread = this.qqUnread.has(id);
      return `<div class="qq-tab ${id === this.qqActiveBuddy ? 'active' : ''} ${unread ? 'unread' : ''}" data-tab-buddy="${id}">
        <span class="status-dot ${b.online ? 'online' : 'offline'}"></span>
        <span>${b.name}</span>
      </div>`;
    }).join('');
    tabsBar.querySelectorAll('.qq-tab').forEach((t) => {
      t.onclick = () => {
        this.qqActiveBuddy = t.dataset.tabBuddy;
        this.qqUnread.delete(this.qqActiveBuddy);
        this.renderQQMain();
        this.renderQQChat();
      };
    });

    const ver = this.chapter === 2 ? '腾讯QQ 2009 正式版' : '腾讯QQ 2008 正式版';
    $('qqWinTitle').textContent = `${ver} - 与 ${buddy.name} 聊天中`;
    $('qqPeerName').textContent = `${buddy.name} [${buddy.uin}]`;
    $('qqPeerSig').textContent = (buddy.id === 'xiaoyu' && this.stage >= 2 && buddy.cursedSig) ? buddy.cursedSig : buddy.sig;
    $('qqAvatarImg').src = buddy.avatar;
    $('qqAvatarImg').className = `qq-avatar ${buddy.online ? '' : 'offline'}`;
    $('qqOfflineBar').style.display = buddy.online ? 'none' : 'block';

    // Side panel (QQ Show / Group members)
    if (buddy.isGroup) {
      $('qqShowBox').innerHTML = `
        <div style="text-align:left;width:100%;line-height:1.6;">
          <b>群成员列表</b><br>
          ${this._buddies().filter((x) => !x.isGroup).map((x) =>
            `<div><span class="status-dot ${x.online ? 'online' : 'offline'}"></span> ${x.name}</div>`
          ).join('')}
        </div>`;
    } else {
      const errState = buddy.id === 'xiaoyu' && this.stage >= 2;
      $('qqShowBox').innerHTML = `
        <img src="${buddy.avatar}" style="width:66px;height:66px;border:1px solid #8eb1d6;margin-bottom:6px;${buddy.online ? '' : 'filter:grayscale(1) brightness(0.75);'}" alt="" />
        <div>${errState ? '<b style="color:#990000;">QQ秀加载失败<br>PORT: 404</b>' : `对方 QQ 秀<br>(${buddy.online ? '在线状态' : '离线灰色状态'})`}</div>`;
    }
    $('qqSideMeta').innerHTML = `IP段：${buddy.ip}<br>状态：${buddy.online ? '在线' : '离线'}<br>安全提示：勿轻信陌生链接`;

    // Render message stream
    const msgs = this.qqMsgs[buddy.id] || [];
    const box = $('qqMsgs');
    box.innerHTML = msgs.map((m, idx) => {
      if (m.sys) return `<div class="qq-msg sys">${m.text}</div>`;
      if (m.fileTransfer) {
        return `
          <div class="qq-file-card">
            <img src="assets/icons/file-img.svg" class="xp-ico-32" alt="" />
            <div class="qq-file-info">
              <b>${m.fileName}</b> (${m.fileSize})<br>
              <span style="color:#555;">${m.desc}</span>
            </div>
            <button class="xp-btn qq-recv-file-btn" data-photo-id="${m.photoId}" style="font-weight:bold;color:#003399;">接收并打开</button>
          </div>`;
      }
      return `<div class="qq-msg ${m.isMe ? 'me' : ''} ${m.cursed ? 'cursed' : ''}">
        <div class="meta">${m.sender} &nbsp; ${m.time}</div>
        <div class="txt">${m.text}</div>
      </div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;

    box.querySelectorAll('.qq-recv-file-btn').forEach((btn) => {
      btn.onclick = () => this.openPhotoViewer(btn.dataset.photoId);
    });

    if (this.qqHistoryOpen) this.renderQQHistoryDrawer();

    // Render reply buttons
    const repBox = $('qqReplies');
    repBox.innerHTML = '';

    if (this.qqBusy) {
      repBox.innerHTML = `<div style="font-size:11px;color:#666;">对方正在输入……${buddy.online ? '' : '（状态：离线）'}</div>`;
      return;
    }

    if (buddy.id === 'xiaoyu') {
      const block = this._xiaoyuReplies()[this.qqXiaoyuStep];
      if (!block) {
        repBox.innerHTML = '<div style="font-size:11px;color:#555;">请结合其他好友对话、IE6 网页、QQ空间、我的电脑 E 盘与命令行继续查明真相。</div>';
        return;
      }
      if (this.stage < block.stageReq) {
        repBox.innerHTML = this.chapter === 2
          ? '<div style="font-size:11px;color:#003399;">提示：先在 IE 浏览器打开【校内网相册】检查合影与 EXIF 元数据。</div>'
          : '<div style="font-size:11px;color:#003399;">提示：先去 IE6 查证零溪吧或 574120983 新闻，或和右侧好友列表里的在线同学聊聊。</div>';
        return;
      }
      block.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'qq-reply-btn';
        btn.textContent = `发送：「${opt.label}」`;
        btn.onclick = () => this.sendXiaoyuReply(opt);
        repBox.appendChild(btn);
      });
    } else {
      const opts = (buddy.replies || []).filter((r, i) => !this.qqUsedReplies.has(`${buddy.id}_${i}`));
      if (!opts.length) {
        repBox.innerHTML = '<div style="font-size:11px;color:#666;">对话线索已问询完毕。可点击右侧好友列表切换其他联系人，或点击工具栏【聊天记录】回看历史。</div>';
        return;
      }
      (buddy.replies || []).forEach((opt, i) => {
        const key = `${buddy.id}_${i}`;
        if (this.qqUsedReplies.has(key)) return;
        const btn = document.createElement('button');
        btn.className = 'qq-reply-btn';
        btn.textContent = `发送：「${opt.label}」`;
        btn.onclick = () => this.sendBuddyReply(buddy, opt, key);
        repBox.appendChild(btn);
      });
    }
  }

  renderQQHistoryDrawer() {
    const buddy = this._getBuddy(this.qqActiveBuddy);
    const logs = buddy.historyLog || [];
    if (!logs.length) {
      $('qqHistoryBody').innerHTML = '<div style="color:#666;padding:8px 0;">暂无更早的本地历史聊天记录。</div>';
      return;
    }
    $('qqHistoryBody').innerHTML = logs.map((entry) => `
      <div class="qq-hd-date ${entry.cursed ? 'cursed' : ''}">${entry.date}</div>
      ${entry.lines.map((l) => `<div class="qq-hd-line ${entry.cursed ? 'cursed' : ''}">${l}</div>`).join('')}
    `).join('');
  }

  sendXiaoyuReply(opt) {
    if (this.qqBusy) return;
    const token = this.sessionToken;
    this.qqBusy = true;
    Audio2008.keyTap();
    const clockBase = this.chapter === 2 ? '01:42' : $('trayClock').textContent;
    const peerName = this._getBuddy('xiaoyu').name;
    this.qqMsgs.xiaoyu.push({ sender: '夜猫', time: `${clockBase}:18`, text: opt.label, isMe: true });
    this.qqXiaoyuStep += 1;
    this.renderQQChat();

    opt.replySequence.forEach((step, idx) => {
      setTimeout(() => {
        if (this.sessionToken !== token) return;
        const t = `${clockBase}:${String(22 + idx * 6).padStart(2, '0')}`;
        this.qqMsgs.xiaoyu.push({ sender: peerName, time: t, text: step.text, cursed: !!step.cursed });
        Audio2008.qqMsg(!!step.cursed);
        if (step.cursed) this.shakeWin('winQQ');
        if (idx === opt.replySequence.length - 1) {
          this.qqBusy = false;
          if (opt.sendFileAfter) {
            setTimeout(() => {
              if (this.sessionToken !== token) return;
              this.pushXiaoyuFileTransfer();
            }, 650);
          }
          if (opt.triggerCursed) this.advanceStage(2);
          if (opt.triggerClimax) this.advanceStage(3);
        }
        this.renderQQChat();
      }, step.delay);
    });
  }

  sendBuddyReply(buddy, opt, key) {
    if (this.qqBusy) return;
    const token = this.sessionToken;
    this.qqBusy = true;
    this.qqUsedReplies.add(key);
    Audio2008.keyTap();
    const clockBase = this.chapter === 2 ? '01:42' : $('trayClock').textContent;
    this.qqMsgs[buddy.id].push({ sender: '夜猫', time: `${clockBase}:21`, text: opt.label, isMe: true });
    this.renderQQChat();

    opt.replySequence.forEach((step, idx) => {
      setTimeout(() => {
        if (this.sessionToken !== token) return;
        const t = `${clockBase}:${String(25 + idx * 7).padStart(2, '0')}`;
        this.qqMsgs[buddy.id].push({
          sender: step.sender || buddy.name,
          time: t,
          text: step.text,
          cursed: !!step.cursed,
        });
        Audio2008.qqMsg(!!step.cursed);
        if (idx === opt.replySequence.length - 1) {
          this.qqBusy = false;
          if (opt.clueId) this.recordClue(opt.clueId);
        }
        this.renderQQChat();
      }, step.delay);
    });
  }

  /* ===================== APP 2: IE 6.0 BROWSER (12+ PAGES + QZONE 2008 + XIAONEI) ===================== */
  _bindIE() {
    $('ieBackBtn').onclick = () => {
      if (this.ieHistoryIdx > 0) {
        this.ieHistoryIdx -= 1;
        this._renderIeEntry(this.ieHistory[this.ieHistoryIdx]);
      }
    };
    $('ieFwdBtn').onclick = () => {
      if (this.ieHistoryIdx < this.ieHistory.length - 1) {
        this.ieHistoryIdx += 1;
        this._renderIeEntry(this.ieHistory[this.ieHistoryIdx]);
      }
    };
    $('ieRefreshBtn').onclick = () => {
      if (this.ieHistoryIdx >= 0) {
        Audio2008.xpClick();
        this._renderIeEntry(this.ieHistory[this.ieHistoryIdx]);
      }
    };
    $('ieHomeBtn').onclick = () => {
      this.navigateIE(this.chapter === 2 ? 'xiaonei_album' : 'baidu_home');
    };
    $('ieGoBtn').onclick = () => this.handleIeSearch($('ieAddr').value);
    $('ieAddr').addEventListener('keydown', (e) => { if (e.key === 'Enter') this.handleIeSearch($('ieAddr').value); });
    $('ieSourceBtn').onclick = () => this.viewIeSource();

    $('ieFavBtn').onclick = (e) => {
      e.stopPropagation();
      $('ieHistMenu').classList.remove('open');
      const menu = $('ieFavMenu');
      menu.innerHTML = this._favorites().map((f) =>
        `<div class="ie-drop-item" data-fav-page="${f.page}">${f.label}</div>`
      ).join('');
      menu.querySelectorAll('.ie-drop-item').forEach((it) => {
        it.onclick = () => {
          menu.classList.remove('open');
          this.navigateIE(it.dataset.favPage);
        };
      });
      menu.classList.toggle('open');
    };

    $('ieHistBtn').onclick = (e) => {
      e.stopPropagation();
      $('ieFavMenu').classList.remove('open');
      const menu = $('ieHistMenu');
      const pages = this._pages();
      const recent = [...this.ieHistory].reverse().slice(0, 10);
      menu.innerHTML = recent.length
        ? recent.map((entry) => {
            const label = entry.type === 'page' ? (pages[entry.key]?.title || entry.key) : `百度搜索：${entry.query}`;
            return `<div class="ie-drop-item" data-h-type="${entry.type}" data-h-val="${entry.type === 'page' ? entry.key : entry.query}">${label}</div>`;
          }).join('')
        : '<div class="ie-drop-item" style="color:#777;">暂无浏览历史</div>';
      menu.querySelectorAll('.ie-drop-item[data-h-type]').forEach((it) => {
        it.onclick = () => {
          menu.classList.remove('open');
          if (it.dataset.hType === 'page') this.navigateIE(it.dataset.hVal);
          else this.handleIeSearch(it.dataset.hVal);
        };
      });
      menu.classList.toggle('open');
    };
  }

  _updateIeNavButtons() {
    $('ieBackBtn').disabled = this.ieHistoryIdx <= 0;
    $('ieFwdBtn').disabled = this.ieHistoryIdx >= this.ieHistory.length - 1;
  }

  navigateIE(pageKey) {
    const pages = this._pages();
    if (!pages[pageKey]) return;
    this.ieHistory = this.ieHistory.slice(0, this.ieHistoryIdx + 1);
    this.ieHistory.push({ type: 'page', key: pageKey });
    this.ieHistoryIdx = this.ieHistory.length - 1;
    this._renderIeEntry(this.ieHistory[this.ieHistoryIdx]);
  }

  handleIeSearch(raw) {
    const q = String(raw || '').trim();
    if (!q || (this.chapter === 1 && (q === 'http://www.baidu.com/' || q === 'www.baidu.com'))) {
      this.navigateIE(this.chapter === 2 ? 'xiaonei_album' : 'baidu_home');
      return;
    }
    Audio2008.xpClick();
    const pages = this._pages();
    const qLow = q.toLowerCase();

    // Direct URL or exact keyword hit
    const exact = Object.entries(pages).find(([, p]) =>
      p.url.toLowerCase() === qLow ||
      qLow.includes(p.url.replace(/^https?:\/\//, '').replace(/\/$/, '').toLowerCase()) ||
      p.keywords.some((kw) => kw.toLowerCase() === qLow)
    );
    if (exact) {
      this.navigateIE(exact[0]);
      return;
    }

    const matches = Object.entries(pages).filter(([k, p]) =>
      k !== 'baidu_home' &&
      p.keywords.some((kw) => qLow.includes(kw.toLowerCase()) || kw.toLowerCase().includes(qLow))
    );

    if (matches.length === 1) {
      this.navigateIE(matches[0][0]);
      return;
    }

    this.ieHistory = this.ieHistory.slice(0, this.ieHistoryIdx + 1);
    this.ieHistory.push({ type: 'search', query: q, matches: matches.map(([k]) => k) });
    this.ieHistoryIdx = this.ieHistory.length - 1;
    this._renderIeEntry(this.ieHistory[this.ieHistoryIdx]);
  }

  _renderIeEntry(entry) {
    this._updateIeNavButtons();
    const pages = this._pages();

    if (entry.type === 'search') {
      this.ieCurrentKey = null;
      $('ieAddr').value = `http://www.baidu.com/s?wd=${encodeURIComponent(entry.query)}`;
      $('ieWinTitle').textContent = `百度搜索_${entry.query} - Microsoft Internet Explorer`;
      $('ieStatusBar').textContent = '完成 · 百度搜索结果';
      const matches = (entry.matches || []).map((k) => [k, pages[k]]).filter(([, p]) => !!p);
      const safeQ = entry.query.replace(/"/g, '&quot;').replace(/</g, '&lt;');

      if (!matches.length) {
        $('ieViewport').innerHTML = `
          <div style="border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:12px;">
            <b>百度一下</b>：<input id="baiduQuery2" class="baidu-input" style="width:250px;" value="${safeQ}" />
            <button id="baiduBtn2" class="xp-btn">百度一下</button>
          </div>
          <p style="font-size:13px;">很抱歉，没有找到与 “<b>${safeQ}</b>” 相关的网页。</p>
          <p style="font-size:12px;color:#666;margin-top:8px;">提示：试试搜索你在 QQ 聊天、贴吧帖子或本地记事本里看到的镇名、QQ 号或线索词，或 <a href="#" data-page="baidu_home">返回百度首页</a>。</p>`;
      } else {
        $('ieViewport').innerHTML = `
          <div style="border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:12px;">
            <b>百度一下</b>：<input id="baiduQuery2" class="baidu-input" style="width:250px;" value="${safeQ}" />
            <button id="baiduBtn2" class="xp-btn">百度一下</button>
            <span style="float:right;color:#666;font-size:11px;">找到相关网页约 ${matches.length * 14} 篇</span>
          </div>
          ${matches.map(([k, p]) => `
            <div class="sr-item">
              <div class="sr-title"><a href="#" data-page="${k}">${p.title}</a></div>
              <div class="sr-snip">${p.snippet}</div>
              <div class="sr-url">${p.url} &nbsp; ${this.chapter === 2 ? '2009-05-14' : '2008-11-20'} &nbsp; <a href="#" data-page="${k}" style="color:#666;">百度快照</a></div>
            </div>`).join('')}`;
      }
      this._wireIeLinks();
      const b2 = $('baiduBtn2');
      if (b2) b2.onclick = () => this.handleIeSearch($('baiduQuery2').value);
      const q2 = $('baiduQuery2');
      if (q2) q2.addEventListener('keydown', (e) => { if (e.key === 'Enter') this.handleIeSearch(q2.value); });
      return;
    }

    const page = pages[entry.key];
    if (!page) return;
    this.ieCurrentKey = entry.key;
    $('ieAddr').value = page.url;
    $('ieWinTitle').textContent = `${page.title} - Microsoft Internet Explorer`;
    $('ieStatusBar').textContent = `完成 · ${page.url}`;

    if (page.isCustomRenderer === 'qzone') {
      this._renderQzone();
      return;
    }
    if (page.isCustomRenderer === 'xiaonei') {
      this.recordClue('album');
      this._renderXiaoneiAlbum();
      return;
    }

    $('ieViewport').innerHTML = page.render();
    this._wireIeLinks();

    // Wire Baidu home search
    const bBtn = $('baiduBtn');
    if (bBtn) {
      bBtn.onclick = () => this.handleIeSearch($('baiduQuery').value);
      $('baiduQuery').addEventListener('keydown', (e) => { if (e.key === 'Enter') this.handleIeSearch($('baiduQuery').value); });
    }

    // Wire Netcafe LAN open USB button
    const ncUsbBtn = $('ncOpenUsbBtn');
    if (ncUsbBtn) {
      ncUsbBtn.onclick = () => this.openExplorer('E_usb');
    }

    // Wire Police Portal (Standard Ending 03 & Secret True Ending 04!)
    const pBtn = $('policeSubmitBtn');
    if (pBtn) {
      const submitPolice = () => {
        const code = ($('policeCodeInput').value || '').trim().toUpperCase();
        const anchor = ($('policeAnchorInput').value || '').trim().toUpperCase();
        const pid = ($('policePidInput').value || '').trim();
        if (code !== 'LX-2008-0314-983') {
          Audio2008.xpError();
          $('policeMsg').textContent = '封存核验码无效！请先在【我的电脑】D 盘备份目录解锁加密日志获取真实核验码。';
          return;
        }
        if (anchor === 'ECHO-1019' && pid === '404') {
          this.triggerEnding('secret_dawn');
        } else if (anchor || pid) {
          Audio2008.xpError();
          $('policeMsg').textContent = '深度取证附加字段校验不匹配：请确认 QQ 空间私密日志情感锚点与 cmd.exe 查明的异常 PID，或留空附加字段执行标准封存。';
        } else {
          this.triggerEnding('true');
        }
      };
      pBtn.onclick = submitPolice;
      $('policeCodeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') submitPolice(); });
    }

    // Clue & stage progression
    if (page.onVisitClue) {
      const clue = page.onVisitClue;
      this.recordClue(clue);
      if (this.chapter === 1) {
        if ((clue === 'news' || clue === 'tieba') && this.stage < 1) {
          this.advanceStage(1);
          this.renderQQChat();
        }
        if (clue === 'snapshot') {
          Audio2008.dreadSting();
          if (this.stage < 2) this.advanceStage(2);
        }
      } else {
        if (this.stage < 1) this.advanceStage(1);
        this.renderQQChat();
      }
    }
  }

  _renderQzone() {
    $('ieViewport').innerHTML = renderQzoneHtml({
      tab: this.qzoneTab,
      stage: this.stage,
      diaryUnlocked: this.qzoneDiaryUnlocked,
      diaryError: this.qzoneDiaryError,
    });
    if (this.qzoneTab === 'profile') {
      this.recordClue('qzone_profile');
    }
    $('ieViewport').querySelectorAll('[data-qz-tab]').forEach((a) => {
      a.onclick = (e) => {
        e.preventDefault();
        this.qzoneTab = a.dataset.qzTab;
        this.qzoneDiaryError = '';
        Audio2008.xpClick();
        this._renderQzone();
      };
    });
    const homeThumb = $('qzHomePhotoThumb');
    if (homeThumb) homeThumb.onclick = () => { this.qzoneTab = 'album'; this._renderQzone(); };
    const albumImg = $('qzAlbumPhotoBtn');
    if (albumImg) albumImg.onclick = () => this.openPhotoViewer('qzone_sunset');
    const openViewer = $('qzOpenViewerBtn');
    if (openViewer) openViewer.onclick = () => this.openPhotoViewer('qzone_sunset');

    const unlockBtn = $('qzDiaryUnlockBtn');
    if (unlockBtn) {
      const tryUnlock = () => {
        const val = ($('qzDiaryPwd').value || '').trim();
        if (val === '1019') {
          this.qzoneDiaryUnlocked = true;
          this.qzoneDiaryError = '';
          this.recordClue('qzone_diary');
          Audio2008.qqOnline();
          this._renderQzone();
        } else {
          Audio2008.xpError();
          this.qzoneDiaryError = '密码不正确！提示：去本空间【个人档】或【相册】核对林小雨的四位数字生日。';
          this._renderQzone();
        }
      };
      unlockBtn.onclick = tryUnlock;
      $('qzDiaryPwd').addEventListener('keydown', (e) => { if (e.key === 'Enter') tryUnlock(); });
    }
  }

  _renderXiaoneiAlbum() {
    const photo = CH2_XIAONEI_PHOTOS[this.ch2PhotoIdx] || CH2_XIAONEI_PHOTOS[0];
    const sealHtml = photo.isClimaxPhoto
      ? `<div class="xn-seal-panel">
           <div style="font-weight:bold;color:#991b1b;margin-bottom:5px;">损坏像素修复与第 13 张人脸核验通道</div>
           <div style="font-size:12px;color:#333;line-height:1.6;margin-bottom:8px;">
             该区域 JPEG 像素块已锁死。请输入从 <code>D:\\404自习室档案\\点名册_13.enc</code> 中获取的<b>人脸核验密钥</b>以还原第 13 个人：
           </div>
           <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
             <input id="xnKeyInput" type="text" placeholder="格式：XN-2009-XXXX-XXX" class="xp-input" style="width:210px;" />
             <button id="xnVerifyBtn" class="xp-btn" style="color:#991b1b;font-weight:bold;">还原并辨认第 13 个人</button>
           </div>
           <div id="xnVerifyMsg" style="font-size:12px;color:#b91c1c;margin-top:6px;"></div>
         </div>`
      : '';

    $('ieViewport').innerHTML = `
      <div class="xn-topbar">
        <div><b>校内网 xiaonei.com</b> <span style="opacity:0.85;font-size:11px;">(2009 · 零溪大学)</span></div>
        <div class="xn-nav">
          <a href="#" data-page="xiaonei_album">404相册</a>
          <a href="#" data-page="campus_bbs">校园BBS</a>
          <a href="#" data-page="xiaonei_profile">林小雨(已注销)</a>
        </div>
      </div>
      <div class="xn-album-hdr">
        <div>
          <b style="color:#005eac;font-size:13px;">陈志(已注销) 的相册 &gt; 《2009春 · 404号自习室夜拍与毕业留影》</b>
          <div style="font-size:11px;color:#666;">上传时间：2009-05-14 01:42 · 共 3 张照片 · 浏览(13)</div>
        </div>
        <span style="font-size:11px;color:#b91c1c;font-weight:bold;">检测到异常人脸计数：13/12</span>
      </div>
      <div class="xn-thumbs">
        ${CH2_XIAONEI_PHOTOS.map((p, i) => `
          <div class="xn-thumb ${i === this.ch2PhotoIdx ? 'active' : ''}" data-xn-idx="${i}">
            <img src="${p.src}" alt="${p.title}" />
            <div>${p.idx}/3 ${p.title}</div>
          </div>
        `).join('')}
      </div>
      <div class="xn-photo-stage">
        <img src="${photo.src}" alt="${photo.title}" />
        <div class="xn-photo-cap"><b>${photo.title}</b>：${photo.caption}</div>
      </div>
      <div class="xn-tools">
        <button id="xnToggleExif" class="xp-btn" style="font-weight:bold;color:#003399;">${this.ch2ExifOpen ? '收起照片 EXIF 元数据' : '查看照片 EXIF 信息'}</button>
        <button id="xnOpenViewerBtn" class="xp-btn">在图片查看器中暗部增强</button>
        <button id="xnViewSrcBtn" class="xp-btn" style="color:#990000;">查看网页源代码</button>
      </div>
      <div class="xn-exif-box ${this.ch2ExifOpen ? 'open' : ''}" id="xnExifBox">
        <div style="color:#38bdf8;font-weight:bold;margin-bottom:4px;">[EXIF / 隐藏元数据解析 · ${photo.title}]</div>
        ${photo.exif.map(([k, v]) => `
          <div class="xn-exif-row">
            <span class="xn-exif-k">${k}</span>
            <span class="xn-exif-v ${k.includes('Face') || k.includes('Comment') || k.includes('Required') ? 'warn' : ''}">${v}</span>
          </div>
        `).join('')}
      </div>
      ${sealHtml}
      <div class="xn-comments">
        <div style="font-weight:bold;color:#005eac;margin-bottom:6px;font-size:12px;">照片评论 (${photo.comments.length})</div>
        ${photo.comments.map((c) => `
          <div class="xn-cmt ${c.cursed ? 'cursed' : ''}">
            <div class="xn-cmt-meta">${c.user} &nbsp;<span style="color:#888;font-weight:normal;">${c.time}</span></div>
            <div>${c.text}</div>
          </div>
        `).join('')}
      </div>
    `;

    this._wireIeLinks();
    $('ieViewport').querySelectorAll('.xn-thumb').forEach((el) => {
      el.onclick = () => {
        this.ch2PhotoIdx = Number(el.dataset.xnIdx);
        Audio2008.xpClick();
        if (this.ch2PhotoIdx === 2) Audio2008.dreadSting();
        this._renderXiaoneiAlbum();
      };
    });
    $('xnToggleExif').onclick = () => {
      this.ch2ExifOpen = !this.ch2ExifOpen;
      Audio2008.xpClick();
      if (this.ch2ExifOpen) {
        this.recordClue('exif');
        Audio2008.dreadSting();
        if (this.stage < 1) this.advanceStage(1);
        this.renderQQChat();
      }
      this._renderXiaoneiAlbum();
    };
    $('xnOpenViewerBtn').onclick = () => this.openPhotoViewer(photo.photoId);
    $('xnViewSrcBtn').onclick = () => this.viewIeSource();

    const xnBtn = $('xnVerifyBtn');
    if (xnBtn) {
      const verify = () => {
        const val = ($('xnKeyInput').value || '').trim().toUpperCase();
        if (val === 'XN-2009-0514-013') {
          this.triggerEnding('ch2_13th');
        } else {
          Audio2008.xpError();
          $('xnVerifyMsg').textContent = '核验密钥错误！请先打开【我的电脑】解锁 D 盘《点名册_13.enc》获取人脸核验密钥。';
        }
      };
      xnBtn.onclick = verify;
      $('xnKeyInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') verify(); });
    }
  }

  _wireIeLinks() {
    $('ieViewport').querySelectorAll('a[data-search]').forEach((a) => {
      a.onclick = (e) => { e.preventDefault(); this.handleIeSearch(a.dataset.search); };
    });
    $('ieViewport').querySelectorAll('a[data-page]').forEach((a) => {
      a.onclick = (e) => { e.preventDefault(); this.navigateIE(a.dataset.page); };
    });
  }

  viewIeSource() {
    const pages = this._pages();
    if (!this.ieCurrentKey || !pages[this.ieCurrentKey]) {
      this.openNotepad('index.htm - 源代码', '<html>\n<!-- 请先打开具体网页后再查看源代码 -->\n</html>');
      return;
    }
    const page = pages[this.ieCurrentKey];
    const src = `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">\n<html>\n<head><title>${page.title}</title></head>\n<body>\n${page.sourceComment}\n\n<!-- URL: ${page.url} -->\n<!-- CHARSET: GB2312 (检测到非法编码片段：烫烫烫 / 锟斤拷) -->\n</body>\n</html>`;
    this.openNotepad(`${this.ieCurrentKey}.htm - 源代码`, src);
  }

  /* ===================== APP 3: MULTI-DRIVE EXPLORER (C:/D:/E:/TRASH) ===================== */
  _bindExplorer() {
    $('expBackBtn').onclick = () => {
      if (this.expStack.length > 0) {
        const prev = this.expStack.pop();
        this._renderExplorer(prev, false);
      }
    };
    $('expUpBtn').onclick = () => {
      const parentMap = {
        C_qq: 'C', C: 'root',
        D_photos: 'D', D_backup: 'D', D_restored: 'D', D: 'root',
        E_usb: 'root',
        trash: 'root',
        ch2_D: 'root',
      };
      const parent = parentMap[this.expPath] || 'root';
      if (parent !== this.expPath) this._renderExplorer(parent, true);
    };
    $('expRootBtn').onclick = () => this._renderExplorer('root', true);
    $('expTrashBtn').onclick = () => this._renderExplorer('trash', true);
    $('expRestoreBtn').onclick = () => {
      if (!this.expSelectedId || this.expPath !== 'trash') return;
      this.restoredTrashIds.add(this.expSelectedId);
      Audio2008.qqOnline();
      this._renderExplorer('trash', false);
      $('expStatusBar').textContent = '已将该文件还原至 D:\\已还原文件\\ 目录！';
    };
  }

  openExplorer(path = 'root') {
    this.openWin('winExplorer');
    this._renderExplorer(path, false);
  }

  _renderExplorer(path, pushHistory = true) {
    if (pushHistory && this.expPath !== path) {
      this.expStack.push(this.expPath);
    }
    this.expPath = path;
    this.expSelectedId = null;
    $('expBackBtn').disabled = this.expStack.length === 0;
    $('expUpBtn').disabled = path === 'root';
    $('expRestoreBtn').style.display = path === 'trash' ? 'inline-block' : 'none';
    $('expRestoreBtn').disabled = true;

    const list = $('expList');
    list.innerHTML = '';

    const addrMap = {
      root: '我的电脑',
      C: 'C:\\',
      C_qq: 'C:\\Tencent\\QQ\\318492017\\',
      D: 'D:\\',
      D_photos: 'D:\\照片备份\\',
      D_backup: 'D:\\备份\\',
      D_restored: 'D:\\已还原文件\\',
      E_usb: 'E:\\青石巷网吧U盘\\',
      trash: '回收站',
      ch2_D: 'D:\\404自习室档案\\',
    };
    $('expAddr').value = addrMap[path] || '我的电脑';
    $('expTitle').textContent = path === 'trash' ? '回收站' : (path === 'root' ? '我的电脑' : addrMap[path]);
    $('expTitleIco').src = path === 'trash' ? 'assets/icons/recycle-bin.svg' : (path === 'E_usb' ? 'assets/icons/drive-usb.svg' : 'assets/icons/my-computer.svg');

    // XP Left Task Sidebar
    $('expSidebar').innerHTML = `
      <div class="exp-side-card">
        <div class="exp-side-hdr">系统任务</div>
        <div class="exp-side-body">
          <a class="exp-side-link" data-exp-nav="root">查看所有磁盘驱动器</a>
          ${this.chapter === 1 ? `
            <a class="exp-side-link" data-exp-nav="C_qq">QQ 本地消息目录 (C:)</a>
            <a class="exp-side-link" data-exp-nav="D_photos">照片备份 (D:)</a>
            <a class="exp-side-link" data-exp-nav="D_backup">加密备份目录 (D:)</a>
            <a class="exp-side-link" data-exp-nav="E_usb">青石巷网吧 U 盘 (E:)</a>
          ` : `
            <a class="exp-side-link" data-exp-nav="ch2_D">404 自习室档案 (D:)</a>
          `}
          <a class="exp-side-link" data-exp-nav="trash">打开回收站</a>
        </div>
      </div>
      <div class="exp-side-card">
        <div class="exp-side-hdr">详细信息</div>
        <div class="exp-side-body">
          <b>${$('expTitle').textContent}</b><br>
          系统：Windows XP SP3<br>
          用户：夜猫 (17号机)
        </div>
      </div>
    `;
    $('expSidebar').querySelectorAll('[data-exp-nav]').forEach((a) => {
      a.onclick = () => this._renderExplorer(a.dataset.expNav, true);
    });

    const addSection = (title) => {
      const h = document.createElement('div');
      h.className = 'exp-section-title';
      h.textContent = title;
      list.appendChild(h);
    };

    const addItem = ({ id, ico, name, sub, barPct, barClass, onOpen }) => {
      const el = document.createElement('div');
      el.className = 'exp-item';
      el.dataset.itemId = id;
      el.innerHTML = `
        <img src="${ico}" class="xp-ico-32" alt="" />
        <div class="exp-item-name">${name}</div>
        ${sub ? `<div class="exp-item-sub">${sub}</div>` : ''}
        ${typeof barPct === 'number' ? `<div class="drive-bar"><div class="drive-fill ${barClass || ''}" style="width:${barPct}%"></div></div>` : ''}
      `;
      let lastOpenTs = 0;
      const safeOpen = () => {
        const now = Date.now();
        if (now - lastOpenTs < 350) return;
        lastOpenTs = now;
        onOpen();
      };
      el.onclick = () => {
        const already = el.classList.contains('selected');
        list.querySelectorAll('.exp-item').forEach((x) => x.classList.remove('selected'));
        el.classList.add('selected');
        this.expSelectedId = id;
        if (path === 'trash') $('expRestoreBtn').disabled = false;
        if (already) safeOpen();
      };
      el.ondblclick = safeOpen;
      list.appendChild(el);
    };

    let count = 0;
    const files = this._files();

    if (this.chapter === 2) {
      if (path === 'root') {
        addSection('硬盘驱动器');
        addItem({ id: 'ch2_D', ico: 'assets/icons/drive-hdd.svg', name: '本地磁盘 (D:)', sub: '404自习室档案 · 可用 42.1 GB', barPct: 58, onOpen: () => this._renderExplorer('ch2_D', true) });
        count = 1;
      } else if (path === 'ch2_D') {
        addSection('D:\\404自习室档案');
        addItem({
          id: 'ch2_lock',
          ico: this.unlockedArchive ? 'assets/icons/file-txt.svg' : 'assets/icons/file-lock.svg',
          name: '点名册_13.enc',
          sub: this.unlockedArchive ? '已解锁' : '加密档案',
          onOpen: () => {
            if (this.unlockedArchive) this.openNotepad('点名册_13.enc', files.locked_archive.content);
            else this.openPasswordDialog();
          },
        });
        PHOTOS_CH2.forEach((p) => {
          addItem({ id: p.id, ico: 'assets/icons/file-img.svg', name: p.title, sub: p.size, onOpen: () => this.openPhotoViewer(p.id) });
        });
        count = 4;
      } else if (path === 'trash') {
        addSection('已删除文件');
        addItem({
          id: 'ch2_trash',
          ico: 'assets/icons/file-txt.svg',
          name: files.trash_note.name,
          sub: '原位置：宿舍桌面',
          onOpen: () => {
            this.recordClue('trash');
            this.openNotepad(files.trash_note.name, files.trash_note.content);
            if (this.stage < 2) this.advanceStage(2);
          },
        });
        count = 1;
      }
      $('expStatusBar').textContent = `${count} 个对象 · 双击图标打开`;
      return;
    }

    // Chapter 1 Multi-Drive Explorer
    if (path === 'root') {
      addSection('硬盘驱动器');
      addItem({ id: 'drvC', ico: 'assets/icons/drive-hdd.svg', name: '本地磁盘 (C:)', sub: '可用 14.2 GB / 40.0 GB', barPct: 65, onOpen: () => this._renderExplorer('C', true) });
      addItem({ id: 'drvD', ico: 'assets/icons/drive-hdd.svg', name: '本地磁盘 (D:)', sub: '可用 68.5 GB / 120 GB', barPct: 43, onOpen: () => this._renderExplorer('D', true) });
      addSection('有可移动存储的设备');
      addItem({ id: 'drvE', ico: 'assets/icons/drive-usb.svg', name: '可移动磁盘 (E: 青石巷网吧U盘)', sub: '可用 1.42 GB / 2.00 GB', barPct: 29, barClass: 'usb', onOpen: () => this._renderExplorer('E_usb', true) });
      count = 3;
    } else if (path === 'C') {
      addSection('C:\\ 文件夹');
      addItem({ id: 'f_qq', ico: 'assets/icons/folder.svg', name: 'Tencent\\QQ\\318492017', sub: '本地用户配置与消息库', onOpen: () => this._renderExplorer('C_qq', true) });
      count = 1;
    } else if (path === 'C_qq') {
      addSection('C:\\Tencent\\QQ\\318492017');
      addItem({ id: 'qq_ini', ico: 'assets/icons/file-txt.svg', name: 'QQ_AutoLogin.ini', sub: '配置设置 · 1 KB', onOpen: () => this.openNotepad(files.qq_autologin.name, files.qq_autologin.content) });
      addItem({
        id: 'qq_msgex',
        ico: 'assets/icons/file-txt.svg',
        name: 'MsgEx_1118_断片日志.txt',
        sub: '文本文档 · 3 KB',
        onOpen: () => {
          this.recordClue('c_drive_msgex');
          this.openNotepad(files.qq_msgex.name, files.qq_msgex.content);
        },
      });
      count = 2;
    } else if (path === 'D') {
      addSection('D:\\ 文件夹');
      addItem({ id: 'f_photos', ico: 'assets/icons/folder.svg', name: '照片备份', sub: '3 张 JPEG 图像', onOpen: () => this._renderExplorer('D_photos', true) });
      addItem({ id: 'f_backup', ico: 'assets/icons/folder.svg', name: '备份', sub: '含加密系统日志', onOpen: () => this._renderExplorer('D_backup', true) });
      if (this.restoredTrashIds.size > 0) {
        addItem({ id: 'f_restored', ico: 'assets/icons/folder.svg', name: '已还原文件', sub: `${this.restoredTrashIds.size} 个还原文件`, onOpen: () => this._renderExplorer('D_restored', true) });
      }
      count = this.restoredTrashIds.size > 0 ? 3 : 2;
    } else if (path === 'D_photos') {
      addSection('D:\\照片备份（双击用 Windows 图片和传真查看器打开）');
      ['busstop_dark', 'corridor_shadow', 'qzone_sunset'].forEach((pid) => {
        const p = PHOTOS_CH1.find((x) => x.id === pid);
        addItem({ id: p.id, ico: 'assets/icons/file-img.svg', name: p.name, sub: `${p.size} · ${p.date}`, onOpen: () => this.openPhotoViewer(p.id) });
      });
      count = 3;
    } else if (path === 'D_backup') {
      addSection('D:\\备份');
      addItem({
        id: 'locked_log',
        ico: this.unlockedArchive ? 'assets/icons/file-txt.svg' : 'assets/icons/file-lock.svg',
        name: '不要打开_0314.log',
        sub: this.unlockedArchive ? '已解锁 · 系统日志' : '加密系统日志',
        onOpen: () => {
          if (this.unlockedArchive) this.openNotepad('不要打开_0314.log', files.locked_archive.content);
          else this.openPasswordDialog();
        },
      });
      count = 1;
    } else if (path === 'E_usb') {
      addSection('E:\\青石巷网吧U盘（零溪晚报陈志记者遗留）');
      addItem({
        id: 'usb_notes',
        ico: 'assets/icons/file-txt.svg',
        name: '陈志调查笔记_未发表.txt',
        sub: '文本文档 · 4 KB',
        onOpen: () => {
          this.recordClue('usb_notes');
          this.openNotepad(files.chenzhi_notes.name, files.chenzhi_notes.content);
        },
      });
      addItem({
        id: 'usb_cctv',
        ico: 'assets/icons/file-img.svg',
        name: 'netcafe-17-cctv.jpg',
        sub: '监控截图 · 236 KB',
        onOpen: () => this.openPhotoViewer('netcafe_cctv'),
      });
      addItem({
        id: 'usb_audio',
        ico: 'assets/icons/file-audio.svg',
        name: '陈志语音备忘.mp3',
        sub: 'MP3 音频 · 00:24',
        onOpen: () => {
          this.openWin('winTT');
          this.renderTT();
          this.playTTTrackByIndex(2);
        },
      });
      count = 3;
    } else if (path === 'trash' || path === 'D_restored') {
      const trashItems = [
        {
          id: 'tr_duty',
          ico: 'assets/icons/file-txt.svg',
          name: files.trash_duty.name,
          sub: '删除于 2008-11-18 03:22',
          onOpen: () => {
            this.recordClue('trash');
            this.openNotepad(files.trash_duty.name, files.trash_duty.content);
            if (this.stage < 2) this.advanceStage(2);
          },
        },
        {
          id: 'tr_apology',
          ico: 'assets/icons/file-txt.svg',
          name: files.trash_apology.name,
          sub: '删除于 2008-11-18 07:20',
          onOpen: () => {
            this.recordClue('trash_apology');
            this.openNotepad(files.trash_apology.name, files.trash_apology.content);
          },
        },
        {
          id: 'tr_corridor',
          ico: 'assets/icons/file-img.svg',
          name: '已删除_走廊抓拍.jpg',
          sub: '删除于 2008-11-18 03:18',
          onOpen: () => this.openPhotoViewer('corridor_shadow'),
        },
      ];
      const shown = path === 'trash'
        ? trashItems.filter((x) => !this.restoredTrashIds.has(x.id))
        : trashItems.filter((x) => this.restoredTrashIds.has(x.id));
      addSection(path === 'trash' ? '回收站（双击查阅，或选中后点击“还原所选文件”）' : 'D:\\已还原文件');
      shown.forEach((it) => addItem(it));
      count = shown.length;
    }

    $('expStatusBar').textContent = `${count} 个对象 · 双击图标打开`;
  }

  openPasswordDialog() {
    const files = this._files();
    const expectedPwd = files.locked_archive.password;
    const hintText = this.chapter === 2
      ? '该加密点名册需要 4 位数字密码。请根据你在校内网相册、宿管记录或录音中查到的当晚日期输入。'
      : '该系统备份日志已加密，请输入 4 位数字访问密码（对应青石巷出事当晚的关键时刻）。';
    this.showSysModal(`输入文件访问密码 — ${files.locked_archive.name}`, `
      <p style="margin-bottom:8px;">${hintText}</p>
      <input id="pwdInput" type="text" maxlength="6" class="xp-input" style="width:100%;" placeholder="请输入 4 位数字密码" />
      <div id="pwdErr" style="color:#b91c1c;margin-top:5px;min-height:16px;"></div>
      <div style="text-align:right;margin-top:10px;display:flex;justify-content:flex-end;gap:8px;">
        <button id="pwdOk" class="xp-btn">确定</button>
        <button id="pwdCancel" class="xp-btn">取消</button>
      </div>
    `, 'assets/icons/file-lock.svg');
    $('pwdCancel').onclick = () => this.hideSysModal();
    const check = () => {
      if (($('pwdInput').value || '').trim() === expectedPwd) {
        this.unlockedArchive = true;
        this.recordClue('log');
        this.hideSysModal();
        const shortName = this.chapter === 2 ? '点名册_13.enc' : '不要打开_0314.log';
        this.openNotepad(shortName, files.locked_archive.content);
        if (this.expPath === 'D_backup' || this.expPath === 'ch2_D') {
          this._renderExplorer(this.expPath, false);
        }
        this.advanceStage(3);
      } else {
        Audio2008.xpError();
        $('pwdErr').textContent = '密码错误！请仔细核对新闻报道、网页源代码注释、照片暗部或录音内容。';
      }
    };
    $('pwdOk').onclick = check;
    $('pwdInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  }

  /* ===================== APP 4: WINDOWS PICTURE & FAX VIEWER (EXPOSURE BOOST PUZZLE) ===================== */
  _bindPhotoViewer() {
    const slider = $('photoBrightSlider');
    slider.addEventListener('input', () => {
      this.photoBright = Number(slider.value);
      this._applyPhotoFilter(true);
    });
    $('photoBoostBtn').onclick = () => {
      this.photoBright = this.photoBright >= 360 ? 100 : 380;
      slider.value = String(this.photoBright);
      Audio2008.shutterClick();
      this._applyPhotoFilter(true);
    };
    $('photoResetBtn').onclick = () => {
      this.photoBright = 100;
      this.photoZoom = 1;
      slider.value = '100';
      this._applyPhotoFilter(false);
    };
    $('photoPrevBtn').onclick = () => {
      const arr = this._photos();
      this.photoIdx = (this.photoIdx - 1 + arr.length) % arr.length;
      this._loadCurrentPhoto();
    };
    $('photoNextBtn').onclick = () => {
      const arr = this._photos();
      this.photoIdx = (this.photoIdx + 1) % arr.length;
      this._loadCurrentPhoto();
    };
    $('photoZoomInBtn').onclick = () => {
      this.photoZoom = Math.min(2.2, +(this.photoZoom + 0.25).toFixed(2));
      this._applyPhotoFilter(false);
    };
    $('photoZoomOutBtn').onclick = () => {
      this.photoZoom = Math.max(0.6, +(this.photoZoom - 0.25).toFixed(2));
      this._applyPhotoFilter(false);
    };
    $('photoZoomResetBtn').onclick = () => {
      this.photoZoom = 1;
      this._applyPhotoFilter(false);
    };
  }

  openPhotoViewer(photoId) {
    const arr = this._photos();
    const idx = arr.findIndex((p) => p.id === photoId);
    this.photoIdx = idx >= 0 ? idx : 0;
    this.openWin('winPhoto');
    this._loadCurrentPhoto();
  }

  _loadCurrentPhoto() {
    const arr = this._photos();
    const p = arr[this.photoIdx] || arr[0];
    this.photoBright = 100;
    this.photoZoom = 1;
    $('photoBrightSlider').value = '100';
    $('photoWinTitle').textContent = `${p.title} - Windows 图片和传真查看器`;
    $('photoImg').src = p.src;
    $('photoImg').alt = p.title;
    $('photoMetaText').textContent = `${this.photoIdx + 1}/${arr.length} · ${p.dimensions} · ${p.device}`;
    this._applyPhotoFilter(false);
  }

  _applyPhotoFilter(triggerDiscovery = false) {
    const arr = this._photos();
    const p = arr[this.photoIdx] || arr[0];
    const b = this.photoBright;
    const brightFactor = (b / 100).toFixed(2);
    const contrastFactor = b >= 280 ? 1.24 : (1 + (b - 100) / 800).toFixed(2);

    $('photoBrightVal').textContent = `${b}%`;
    $('photoBoostBtn').textContent = b >= 360 ? '恢复原始曝光' : '一键高曝光检测';
    $('photoImg').style.filter = `brightness(${brightFactor}) contrast(${contrastFactor})`;
    $('photoImg').style.transform = `scale(${this.photoZoom})`;

    const cap = $('photoCaptionBar');
    if (p.exposureAnomaly && b >= 300) {
      cap.className = 'photo-caption-bar anomaly';
      cap.textContent = p.anomalyNote;
      if (triggerDiscovery && p.clueId && !this.clues.has(p.clueId)) {
        this.recordClue(p.clueId);
        Audio2008.dreadSting();
        this.shakeWin('winPhoto');
        if (this.stage < 2) this.advanceStage(2);
      }
    } else {
      cap.className = 'photo-caption-bar';
      cap.textContent = `${p.caption}（当前暗部亮度：${b}%）`;
    }
  }

  /* ===================== APP 5: INTERACTIVE CMD.EXE ===================== */
  _bindCmd() {
    const inp = $('cmdInput');
    $('cmdScreen').onclick = () => inp.focus();
    inp.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = inp.value;
        inp.value = '';
        this.execCmd(val);
      } else if (e.key === 'ArrowUp' && this.cmdHistory.length) {
        e.preventDefault();
        this.cmdHistPtr = Math.max(0, this.cmdHistPtr - 1);
        inp.value = this.cmdHistory[this.cmdHistPtr] || '';
      } else if (e.key === 'ArrowDown' && this.cmdHistory.length) {
        e.preventDefault();
        this.cmdHistPtr = Math.min(this.cmdHistory.length, this.cmdHistPtr + 1);
        inp.value = this.cmdHistory[this.cmdHistPtr] || '';
      }
    });
    $('cmdChips').querySelectorAll('.cmd-chip').forEach((chip) => {
      chip.onclick = () => {
        this.execCmd(chip.dataset.cmd);
        inp.focus();
      };
    });
  }

  _resetCmdConsole() {
    $('cmdOutput').innerHTML =
      'Microsoft Windows XP [版本 5.1.2600]\n' +
      '(C) 版权所有 1985-2001 Microsoft Corp.\n\n' +
      '输入 help 查看可用网络诊断命令，或点击下方快捷命令。\n';
  }

  _appendCmd(html) {
    const out = $('cmdOutput');
    const div = document.createElement('div');
    div.innerHTML = html;
    out.appendChild(div);
    $('cmdScreen').scrollTop = $('cmdScreen').scrollHeight;
  }

  execCmd(raw) {
    const cmd = String(raw || '').trim();
    const safe = cmd.replace(/</g, '&lt;');
    Audio2008.keyTap();
    this._appendCmd(`\nC:\\Documents and Settings\\夜猫&gt;${safe}`);
    if (!cmd) return;

    this.cmdHistory.push(cmd);
    this.cmdHistPtr = this.cmdHistory.length;
    const low = cmd.toLowerCase();

    if (low === 'cls' || low === 'clear') {
      $('cmdOutput').innerHTML = '';
      return;
    }
    if (low === 'help') {
      this._appendCmd(
        '可用诊断命令：\n' +
        '  IPCONFIG             显示本机 ADSL 宽带 IP 地址与网卡状态\n' +
        '  NETSTAT -ANO         显示当前活动 TCP 端口连接与所属进程 PID\n' +
        '  TASKLIST             显示当前正在运行的本地系统进程列表\n' +
        '  TASKKILL /PID <号>   尝试强制终止指定 PID 的进程\n' +
        '  PING <目标>          测试与远端节点的网络连通性\n' +
        '  CLS                  清除控制台屏幕'
      );
      return;
    }
    if (low === 'ipconfig' || low === 'ipconfig /all') {
      const ip = this.chapter === 2 ? '221.10.77.404' : '221.10.77.14';
      this._appendCmd(
        'Windows IP Configuration\n\n' +
        'PPP adapter 宽带连接 (ADSL 2M):\n' +
        '   Connection-specific DNS Suffix  . : lingxi.telecom.cn\n' +
        `   IP Address. . . . . . . . . . . . : ${ip}\n` +
        '   Subnet Mask . . . . . . . . . . . : 255.255.255.255\n' +
        '   Default Gateway . . . . . . . . . : 221.10.77.1'
      );
      return;
    }
    if (low.startsWith('netstat')) {
      this.recordClue('cmd_netstat');
      this._appendCmd(
        'Active Connections\n\n' +
        '  Proto  Local Address          Foreign Address        State           PID\n' +
        '  TCP    221.10.77.14:1082      219.133.49.171:8000    ESTABLISHED     1428\n' +
        '  TCP    221.10.77.14:1104      220.181.6.18:80        TIME_WAIT       0\n' +
        '<span class="cmd-hi">  TCP    221.10.77.14:4040      574.120.983:314        ESTABLISHED     404</span>\n\n' +
        '<span class="cmd-err">[系统警告] 检测到未授权的离线节点连接：本地端口 4040 -> 574.120.983:314 (PID: 404)</span>'
      );
      Audio2008.dreadSting();
      return;
    }
    if (low === 'tasklist') {
      this._appendCmd(
        '映像名称                       PID 会话名              内存使用\n' +
        '========================= ======== ================ ============\n' +
        'System Idle Process              0 Console                  28 K\n' +
        'explorer.exe                  1024 Console              24,812 K\n' +
        'QQ.exe                        1428 Console              38,440 K\n' +
        'TTPlayer.exe                  1892 Console              11,204 K\n' +
        '<span class="cmd-err">lingxi_404_echo.exe            404 Console               3,140 K</span>'
      );
      return;
    }
    if (low.startsWith('taskkill') && low.includes('404')) {
      Audio2008.xpError();
      this.shakeWin('winCmd');
      this._appendCmd('<span class="cmd-err">错误: 无法终止 PID 为 404 的进程。\n原因: 她不想让你关掉她。</span>');
      this.spawnSingleXpError('taskkill.exe - 拒绝访问', '无法终止进程 "lingxi_404_echo.exe" (PID: 404)。\n远程离线节点已接管终止权限，请通过零溪网警平台封存该 PID。');
      return;
    }
    if (low.startsWith('ping')) {
      this._appendCmd(
        'Pinging 574.120.983 with 32 bytes of data:\n\n' +
        'Reply from 574.120.983: bytes=32 time=314ms TTL=3\n' +
        'Reply from 574.120.983: bytes=32 time=14ms TTL=1\n' +
        '<span class="cmd-err">来自 127.0.0.1 的回复: 她就在你身后 time&lt;1ms TTL=0</span>\n' +
        '<span class="cmd-err">来自 127.0.0.1 的回复: 别回头 time&lt;1ms TTL=0</span>'
      );
      Audio2008.dreadSting();
      return;
    }
    if (low === 'dir') {
      this._appendCmd(
        ' 驱动器 C 中的卷没有标签。\n' +
        ' C:\\Documents and Settings\\夜猫 的目录\n\n' +
        '2008-11-20  23:58    &lt;DIR&gt;          桌面\n' +
        '2008-11-18  03:14               404 404_node.lock\n' +
        '提示：可使用桌面【我的电脑】浏览 C: / D: / E: 盘完整文件。'
      );
      return;
    }
    this._appendCmd(`'${safe}' 不是内部或外部命令，也不是可运行的程序。输入 help 查看可用命令。`);
  }

  /* ===================== APP 6: TTPLAYER (千千静听 v5.1 — REAL MP3 AUDIO) ===================== */
  _bindTT() {
    const eq = $('ttEq');
    for (let i = 0; i < 18; i++) {
      const b = document.createElement('div');
      b.className = 'tt-bar';
      eq.appendChild(b);
    }

    $('ttPlayPauseBtn').onclick = () => {
      const st = Audio2008.getPlaybackState();
      if (!st.track) {
        this.playTTTrackByIndex(0);
      } else if (st.playing) {
        Audio2008.pauseMusic();
      } else {
        Audio2008.resumeMusic();
      }
    };
    $('ttStopBtn').onclick = () => {
      Audio2008.stopMusic();
      this._syncTTUI(Audio2008.getPlaybackState());
    };
    $('ttSeek').addEventListener('input', () => {
      Audio2008.seekTo(Number($('ttSeek').value) / 1000);
    });
    $('ttVol').addEventListener('input', () => {
      Audio2008.setVolume(Number($('ttVol').value) / 100);
    });

    Audio2008.onStateChange = (state) => this._syncTTUI(state);
  }

  renderTT() {
    const tracks = this._tracks();
    const curId = Audio2008.currentTrack ? Audio2008.currentTrack.id : null;
    $('ttList').innerHTML = tracks.map((tr) => `
      <div class="tt-track ${curId === tr.id ? 'active' : ''}" data-tr-idx="${tr.idx}">
        <img src="assets/icons/file-audio.svg" class="xp-ico-14" alt="" />
        <span>${tr.title}</span>
      </div>
    `).join('');
    $('ttList').querySelectorAll('.tt-track').forEach((el) => {
      el.onclick = () => this.playTTTrackByIndex(Number(el.dataset.trIdx));
    });
    this._syncTTUI(Audio2008.getPlaybackState());
  }

  playTTTrackByIndex(idx) {
    const tracks = this._tracks();
    const tr = tracks[idx];
    if (!tr) return;
    Audio2008.playTrack(tr);
    if (tr.clueId) {
      this.recordClue(tr.clueId);
      if (this.stage < 2 && idx >= 1) this.advanceStage(2);
    }
    this.renderTT();

    if (this.eqTimer) clearInterval(this.eqTimer);
    this.eqTimer = setInterval(() => {
      const st = Audio2008.getPlaybackState();
      $('ttEq').querySelectorAll('.tt-bar').forEach((bar) => {
        bar.style.height = st.playing ? `${5 + Math.floor(Math.random() * 25)}px` : '4px';
      });
    }, 115);
  }

  _syncTTUI(st) {
    if (!st.track) {
      $('ttNow').textContent = '点击下方曲目开始播放';
      $('ttTimecode').textContent = '00:00 / 00:00';
      $('ttPlayPauseBtn').textContent = '► 播放';
      $('ttSeek').value = '0';
      return;
    }
    $('ttNow').textContent = st.track.title;
    $('ttTimecode').textContent = `${fmtSec(st.currentTime)} / ${fmtSec(st.duration)}`;
    $('ttPlayPauseBtn').textContent = st.playing ? '❚❚ 暂停' : '► 播放';
    if (st.duration > 0) {
      $('ttSeek').value = String(Math.round((st.currentTime / st.duration) * 1000));
    }

    // Synchronized LRC voice transcript
    const lines = st.track.lrc || [];
    let activeIdx = 0;
    for (let i = 0; i < lines.length; i++) {
      if (st.currentTime >= lines[i].t) activeIdx = i;
    }
    $('ttSub').innerHTML = lines.map((l, i) =>
      `<div class="tt-lrc-line ${i === activeIdx ? 'cur' : ''}">${l.text}</div>`
    ).join('');
  }

  /* ===================== APP 7: NOTEPAD & CURSED AUTO-TYPING ===================== */
  _bindNotepad() {
    $('npCopyBtn').onclick = () => {
      if (navigator.clipboard) navigator.clipboard.writeText($('npText').textContent).catch(() => {});
      Audio2008.xpClick();
    };
    $('npWrapBtn').onclick = () => {
      $('npText').classList.toggle('nowrap');
      Audio2008.xpClick();
    };
    $('npCloseBtn').onclick = () => this.closeWin('winNotepad');
  }

  openNotepad(title, text) {
    $('npTitle').textContent = `${title} - 记事本`;
    $('npText').textContent = text;
    this.openWin('winNotepad');
  }

  openCursedNotepad() {
    const token = this.sessionToken;
    const f = this._files().cursed_txt;
    $('npTitle').textContent = `${f.name} - 记事本`;
    $('npText').textContent = '';
    this.openWin('winNotepad');
    const lines = f.autoTypeLines;
    let li = 0, ci = 0;
    const typeNext = () => {
      if (this.sessionToken !== token) return;
      if (li >= lines.length) {
        setTimeout(() => {
          if (this.sessionToken !== token) return;
          this.advanceStage(4);
        }, 850);
        return;
      }
      const line = lines[li];
      if (ci < line.length) {
        $('npText').textContent += line[ci];
        Audio2008.keyTap();
        ci++;
        setTimeout(typeNext, 38);
      } else {
        $('npText').textContent += '\n';
        li++; ci = 0;
        setTimeout(typeNext, 280);
      }
    };
    typeNext();
  }

  /* ===================== HORROR ESCALATION, XP ERROR CASCADE, PIPES & BSOD ===================== */
  advanceStage(targetStage) {
    if (targetStage <= this.stage) return;
    const token = this.sessionToken;
    this.stage = targetStage;
    const desk = $('desktop');
    const prefix = this.chapter === 2 ? 'ch2 ' : '';
    desk.className = `${prefix}stage-${this.stage}`;
    Audio2008.setAmbience(this.stage);
    this.updateClock();

    if (this.stage === 1 && this.chapter === 1 && !this.qqFileSent) {
      setTimeout(() => {
        if (this.sessionToken !== token) return;
        this.pushXiaoyuFileTransfer();
      }, 1100);
    }

    if (this.stage === 2) {
      desk.classList.add('glitch-flash');
      setTimeout(() => desk.classList.remove('glitch-flash'), 400);
      this.openWin('winQQ');
      this.qqActiveBuddy = 'xiaoyu';
      this.shakeWin('winQQ');
      Audio2008.qqNudge();
      this.qqMsgs.xiaoyu.push({ sys: true, text: '对方给你发送了一个窗口抖动。' });
      this.qqMsgs.xiaoyu.push({
        sender: this._getBuddy('xiaoyu').name,
        time: this.chapter === 2 ? '01:58:13' : '03:06:14',
        text: this.chapter === 2 ? '你已经数到第 13 个人了吧？' : '你在查我吗？',
        cursed: true,
      });
      this.renderQQMain();
      this.renderQQChat();
    } else if (this.stage === 3) {
      desk.classList.add('cursed-bg');
      $('iconCursedTxt').style.display = 'block';
      Audio2008.dreadSting();
      this.qqMsgs.xiaoyu.push({
        sender: this._getBuddy('xiaoyu').name,
        time: this.chapter === 2 ? '01:42:13' : '03:14:00',
        text: this.chapter === 2
          ? '烫烫烫烫烫烫 桌面多了《第13个座位.txt》，快看看。'
          : '烫烫烫烫烫烫烫烫 桌面多了一个新建文本文档 (2).txt，点开看看。',
        cursed: true,
      });
      this.renderQQChat();
      if (!this.climaxTriggered) {
        this.climaxTriggered = true;
        setTimeout(() => {
          if (this.sessionToken !== token) return;
          this.triggerErrorCascadeAndBsod();
        }, 1600);
      }
    } else if (this.stage === 4) {
      desk.classList.add('cursed-bg');
      $('trayAdsl').classList.add('alert');
      this.openVideoCallWindow();
    }
  }

  updateClock() {
    if (this.chapter === 2) {
      const times = ['2009-05-14 01:42', '2009-05-14 01:49', '2009-05-14 01:58', '2009-05-14 01:42', '2009-05-14 01:42'];
      $('trayClock').textContent = times[Math.min(this.stage, times.length - 1)];
    } else {
      const times = ['02:47', '02:56', '03:06', '03:14', '03:14'];
      $('trayClock').textContent = times[Math.min(this.stage, times.length - 1)];
    }
  }

  spawnSingleXpError(title, msg, x = null, y = null) {
    const layer = $('errorCascadeLayer');
    const pop = document.createElement('div');
    pop.className = 'xp-err-pop';
    const px = x !== null ? x : Math.max(80, Math.floor(window.innerWidth / 2 - 170));
    const py = y !== null ? y : Math.max(80, Math.floor(window.innerHeight / 2 - 80));
    pop.style.left = `${px}px`;
    pop.style.top = `${py}px`;
    pop.innerHTML = `
      <div class="xp-titlebar">
        <div class="xp-tleft"><img src="assets/icons/warn-xp.svg" class="xp-ico-16" alt="" /><span>${title}</span></div>
        <div class="xp-btns"><button class="xp-wbtn close">×</button></div>
      </div>
      <div class="xp-err-body">
        <img src="assets/icons/warn-xp.svg" class="xp-ico-32" alt="" />
        <div style="white-space:pre-wrap;">${msg}</div>
      </div>
      <div class="xp-err-foot"><button class="xp-btn err-ok">确定</button></div>
    `;
    const dismiss = () => pop.remove();
    pop.querySelector('.close').onclick = dismiss;
    pop.querySelector('.err-ok').onclick = dismiss;
    layer.appendChild(pop);
    return pop;
  }

  triggerErrorCascadeAndBsod() {
    const token = this.sessionToken;
    const dialogs = this.chapter === 2
      ? [
          ['Windows - 找不到文件', '找不到 "第13个座位.exe"。请确定文件名是否正确后，再试一次。', 240, 140],
          ['svchost.exe - 应用程序错误', '"0x00000514" 指令引用的 "0x00000404" 内存。该内存不能为 "read"。', 310, 190],
          ['确认照片圈人', '确认将【夜猫】永久标记为《404自习室》相册第 13 位成员吗？', 380, 240],
          ['Windows - 延缓写入失败', 'EXIF 损坏像素正在写入本地显存，无法中止。', 450, 290],
        ]
      : [
          ['系统警告', '找不到 "林小雨.exe"。请确定文件名是否正确后，再试一次。', 240, 140],
          ['svchost.exe - 应用程序错误', '"0x00000314" 指令引用的 "0x00000404" 内存。该内存不能为 "read"。', 310, 190],
          ['确认文件删除', '确认要删除 "2008-11-18 03:14" 的记忆吗？此操作无法撤销。', 380, 240],
          ['Windows - 延缓写入失败', '无法关闭 PID 404 端口连接。远端离线节点正在同步您的本地摄像头。', 450, 290],
        ];

    dialogs.forEach(([t, m, x, y], idx) => {
      setTimeout(() => {
        if (this.sessionToken !== token) return;
        Audio2008.xpError();
        this.spawnSingleXpError(t, m, x, y);
      }, idx * 520);
    });

    // After cascade -> brief 3D Pipes -> 2.5s BSOD -> Stage 4 Webcam Climax!
    setTimeout(() => {
      if (this.sessionToken !== token) return;
      $('errorCascadeLayer').innerHTML = '';
      this.start3DPipesScreensaver();
    }, 3400);
  }

  start3DPipesScreensaver() {
    const token = this.sessionToken;
    const ov = $('pipesOverlay');
    const cv = $('pipesCanvas');
    const ctx = cv.getContext('2d');
    cv.width = window.innerWidth;
    cv.height = window.innerHeight;
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, cv.width, cv.height);
    ov.classList.add('show');
    $('pipesText').classList.remove('reveal');

    let x = Math.floor(cv.width / 2), y = Math.floor(cv.height / 2);
    const dirs = [[18, 0], [-18, 0], [0, 18], [0, -18]];
    let dir = dirs[0];
    let steps = 0;
    let color = '#22c55e';
    const colors = ['#22c55e', '#38bdf8', '#facc15', '#a855f7'];
    let running = true;

    const tick = setInterval(() => {
      if (!running || this.sessionToken !== token) { clearInterval(tick); return; }
      steps++;
      if (steps > 28) {
        color = '#b91c1c';
        $('pipesText').classList.add('reveal');
      } else if (steps % 12 === 0) {
        color = colors[Math.floor(Math.random() * colors.length)];
      }
      if (Math.random() < 0.25 || x < 40 || x > cv.width - 40 || y < 40 || y > cv.height - 40) {
        dir = dirs[Math.floor(Math.random() * dirs.length)];
        const g = ctx.createRadialGradient(x - 3, y - 3, 1, x, y, 11);
        g.addColorStop(0, '#fff'); g.addColorStop(0.4, color); g.addColorStop(1, '#111');
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill();
      }
      const nx = x + dir[0], ny = y + dir[1];
      ctx.strokeStyle = color; ctx.lineWidth = 12; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - 2, y - 2); ctx.lineTo(nx - 2, ny - 2); ctx.stroke();
      x = Math.max(30, Math.min(cv.width - 30, nx));
      y = Math.max(30, Math.min(cv.height - 30, ny));
    }, 55);

    const proceedToBsod = () => {
      if (!running) return;
      running = false;
      clearInterval(tick);
      ov.classList.remove('show');
      ov.removeEventListener('click', proceedToBsod);
      if (this.sessionToken !== token) return;
      this.triggerBsodFlash();
    };
    ov.addEventListener('click', proceedToBsod);
    setTimeout(proceedToBsod, 3400);
  }

  triggerBsodFlash() {
    const token = this.sessionToken;
    const bsod = $('bsodOverlay');
    bsod.classList.add('show');
    Audio2008.bsodBuzz();

    setTimeout(() => {
      if (this.sessionToken !== token) return;
      bsod.classList.remove('show');
      Audio2008.dreadSting();
      this.advanceStage(4);
    }, 2500);
  }

  /* ===================== STAGE 4: LIVE ANIMATED 2008 USB WEBCAM CLIMAX ===================== */
  openVideoCallWindow() {
    this.videoActive = true;
    this.openWin('winVideo');
    this.shakeWin('winVideo');
    Audio2008.videoCallRing();
    this.startWebcamCanvas();

    if (this.chapter === 2) {
      $('vidStatus').textContent = '警告：404 自习室 13 号座位画面正在强制同步——像素还原中……';
      $('vidAcceptBtn').textContent = '辨认第 13 个人是谁';
      $('vidRejectBtn').textContent = '切回校内网相册核验';
      $('vidAcceptBtn').onclick = () => this.triggerEnding('ch2_13th');
      $('vidRejectBtn').onclick = () => {
        this.videoActive = false;
        this.closeWin('winVideo');
        this.openWin('winIE');
        this.ch2PhotoIdx = 2;
        this.navigateIE('xiaonei_album');
      };
    } else {
      $('vidStatus').textContent = '警告：对方状态为离线，却正在向您发送实时视频画面……';
      $('vidAcceptBtn').textContent = '接受视频邀请';
      $('vidRejectBtn').textContent = '拒绝并关闭';
      $('vidAcceptBtn').onclick = () => this.triggerEnding('replaced');
      $('vidRejectBtn').onclick = () => {
        Audio2008.xpError();
        this.shakeWin('winVideo');
        $('vidStatus').textContent = '无法拒绝！远端节点已接管端口——请去 IE6 搜「零溪网警」提交封存证据，或点击右下角宽带图标断开网络！';
      };
    }
  }

  startWebcamCanvas() {
    if (this.videoAnimId) cancelAnimationFrame(this.videoAnimId);
    const token = this.sessionToken;
    const isCh2 = this.chapter === 2;
    const cv = $('webcamCanvas');
    const ctx = cv.getContext('2d');
    const off = document.createElement('canvas');
    off.width = 160; off.height = 110;
    const ox = off.getContext('2d');
    let frame = 0;

    const draw = () => {
      if (this.sessionToken !== token) return;
      frame++;
      const W = 160, H = 110;
      const harshFlicker = (Math.sin(frame * 0.31) > 0.86 || (frame % 97 > 91)) ? 0.32 : 1.0;

      const bg = ox.createRadialGradient(80, 26, 4, 80, 58, 105);
      bg.addColorStop(0, `rgb(${Math.round((isCh2 ? 32 : 44) * harshFlicker)}, ${Math.round((isCh2 ? 56 : 64) * harshFlicker)}, ${Math.round((isCh2 ? 58 : 52) * harshFlicker)})`);
      bg.addColorStop(0.55, `rgb(${Math.round(14 * harshFlicker)}, ${Math.round(22 * harshFlicker)}, ${Math.round(20 * harshFlicker)})`);
      bg.addColorStop(1, '#040605');
      ox.fillStyle = bg; ox.fillRect(0, 0, W, H);

      ox.fillStyle = `rgba(18, 28, 22, ${0.85 * harshFlicker})`;
      ox.beginPath(); ox.moveTo(0, 0); ox.lineTo(44, 24); ox.lineTo(44, 88); ox.lineTo(0, H); ox.closePath(); ox.fill();
      ox.beginPath(); ox.moveTo(W, 0); ox.lineTo(116, 24); ox.lineTo(116, 88); ox.lineTo(W, H); ox.closePath(); ox.fill();

      for (let m = 0; m < 3; m++) {
        ox.fillStyle = `rgba(85, 165, 220, ${0.22 * harshFlicker})`;
        ox.fillRect(6 + m * 12, 62 - m * 5, 9 - m * 1.5, 11 - m * 1.8);
      }
      ox.fillStyle = `rgba(210, 255, 232, ${0.82 * harshFlicker})`;
      ox.fillRect(62, 8, 36, 3);

      ox.fillStyle = '#020303'; ox.fillRect(60, 28, 40, 62);
      const approach = Math.min(1, frame / 420);
      const sc = 0.65 + approach * 0.72;
      const fx = 80 + Math.sin(frame * 0.05) * 1.5;
      const fy = 66 + approach * 12;
      ox.fillStyle = 'rgba(7, 10, 11, 0.96)';
      ox.beginPath(); ox.ellipse(fx, fy - 15 * sc, 6.2 * sc, 7.8 * sc, 0, 0, Math.PI * 2); ox.fill();
      ox.beginPath();
      ox.moveTo(fx - 9 * sc, fy - 7 * sc); ox.lineTo(fx + 9 * sc, fy - 7 * sc);
      ox.lineTo(fx + 13 * sc, fy + 26 * sc); ox.lineTo(fx - 13 * sc, fy + 26 * sc);
      ox.closePath(); ox.fill();
      if (harshFlicker < 0.6 || approach > 0.45) {
        ox.fillStyle = 'rgba(215, 240, 230, 0.48)';
        ox.beginPath(); ox.ellipse(fx, fy - 14 * sc, 3.5 * sc, 4.2 * sc, 0, 0, Math.PI * 2); ox.fill();
        ox.fillStyle = '#020403';
        ox.fillRect(fx - 2.3 * sc, fy - 15 * sc, 1.4 * sc, 1.4 * sc);
        ox.fillRect(fx + 1.1 * sc, fy - 15 * sc, 1.4 * sc, 1.4 * sc);
      }

      const idata = ox.getImageData(0, 0, W, H);
      const d = idata.data;
      const tearY = (frame * 3) % H;
      for (let y = 0; y < H; y++) {
        const scan = (y % 2 === 0) ? 0.88 : 1.04;
        const tear = Math.abs(y - tearY) < 2 ? 28 : 0;
        for (let x = 0; x < W; x++) {
          const i = (y * W + x) * 4;
          const grain = (Math.random() - 0.5) * 34;
          d[i] = Math.max(0, Math.min(255, d[i] * scan + grain + tear));
          d[i + 1] = Math.max(0, Math.min(255, d[i + 1] * scan + grain * 1.05 + tear));
          d[i + 2] = Math.max(0, Math.min(255, d[i + 2] * scan + grain + tear));
        }
      }
      ox.putImageData(idata, 0, 0);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, 0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = '11px monospace';
      if (isCh2) {
        ctx.fillText(`REC ● 2009-05-14 01:42:${String(Math.floor(frame / 18) % 60).padStart(2, '0')}`, 8, 16);
        ctx.fillText('CAM: 旧教学楼 404 自习室 [SEAT #13]', 8, cv.height - 8);
      } else {
        ctx.fillText(`REC ● 2008-11-21 03:14:${String(Math.floor(frame / 18) % 60).padStart(2, '0')}`, 8, 16);
        ctx.fillText('IP: 221.10.77.14 [极速网吧 17号机]', 8, cv.height - 8);
      }
      this.videoAnimId = requestAnimationFrame(draw);
    };
    draw();
  }

  openBroadbandDialog() {
    if (this.chapter === 2) {
      this.showSysModal('零溪大学校园网客户端 (Dr.COM 2009)', `
        <p style="margin-bottom:8px;">状态：已认证 &nbsp;|&nbsp; 节点：<b>旧教学楼 404 / 221.10.77.404</b><br>提示：即使断开校园网，已上传至校内网相册的照片仍留在服务器上。</p>
        <div style="text-align:right;margin-top:12px;"><button id="adslClose" class="xp-btn">关闭</button></div>
      `, 'assets/icons/adsl.svg');
      $('adslClose').onclick = () => this.hideSysModal();
      return;
    }
    this.showSysModal('宽带连接 状态 (ADSL 2M)', `
      <p style="margin-bottom:8px;">状态：已连接 &nbsp;|&nbsp; 本地 IP：<b>221.10.77.14</b><br>检测到异常入站数据包（来源：574120983 / 本地端口 404）。</p>
      <div style="text-align:right;margin-top:12px;display:flex;justify-content:flex-end;gap:8px;">
        <button id="adslDisconnect" class="xp-btn" style="color:#b91c1c;font-weight:bold;">强行断开宽带连接</button>
        <button id="adslClose" class="xp-btn">关闭</button>
      </div>
    `, 'assets/icons/adsl.svg');
    $('adslClose').onclick = () => this.hideSysModal();
    $('adslDisconnect').onclick = () => {
      this.hideSysModal();
      this.triggerEnding('disconnect');
    };
  }

  /* ===================== CHAPTER 2 REDEMPTION MODAL ===================== */
  redeemChapter2Code(raw) {
    const res = validateChapter2Code(raw);
    if (!res.ok) {
      Audio2008.xpError();
      return { ok: false, msg: '兑换码无效！请核对爱发电订单内兑换码（格式：LX2009-XXXXXX-00）。' };
    }
    this.ch2Unlocked = true;
    localStorage.setItem('ma2008_ch2_unlocked', '1');
    localStorage.setItem('ma2008_ch2_code', res.normalized);
    this._refreshBootButton();
    Audio2008.qqOnline();
    return { ok: true, msg: `兑换码【${res.normalized}】验证通过！第 2 章《2009 校内网相册 · 404号自习室》已永久解锁。` };
  }

  openChapterSelectModal(fromBoot = false) {
    const statusHtml = this.ch2Unlocked
      ? `<div style="background:#f0fdf4;border:1px solid #86efac;padding:8px 10px;color:#166534;margin-bottom:10px;">
           第 2 章《2009 校内网相册 · 404号自习室》已解锁，随时可切换畅玩。
         </div>
         <div style="display:flex;gap:8px;justify-content:flex-end;">
           <button id="modalPlayCh1" class="xp-btn">玩第 1 章 (2008)</button>
           <button id="modalPlayCh2" class="xp-btn" style="font-weight:bold;color:#003399;">进入第 2 章 (2009-05-14)</button>
           <button id="modalCloseChap" class="xp-btn">关闭</button>
         </div>`
      : `<div style="background:#fff7ed;border:1px solid #fdba74;padding:8px 10px;margin-bottom:10px;line-height:1.6;">
           <b>第 2 章：2009-05-14 01:42《校内网相册 · 404号自习室》</b><br>
           含 2009 校内网复古相册 / 损坏毕业合影 EXIF 与曝光增强 / 新好友「╰☆404自习室学姐」/ 加密点名册与独立终局【相册第 13 个人】。<br>
           <a href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer" style="color:#6d28d9;font-weight:bold;">前往爱发电支持作者获取兑换码 &gt;&gt;</a>
         </div>
         <div style="display:flex;gap:6px;margin-bottom:6px;">
           <input id="modalCh2Code" type="text" placeholder="输入爱发电兑换码（如 LX2009-XXXXXX-00）" class="xp-input" style="flex:1;" />
           <button id="modalCh2Verify" class="xp-btn" style="font-weight:bold;color:#b91c1c;">验证解锁</button>
         </div>
         <div id="modalCh2Msg" style="min-height:18px;font-size:11px;color:#b91c1c;margin-bottom:8px;"></div>
         <div style="display:flex;gap:8px;justify-content:flex-end;">
           <button id="modalPlayCh1" class="xp-btn">免费玩第 1 章 (2008)</button>
           <button id="modalCloseChap" class="xp-btn">取消</button>
         </div>`;

    this.showSysModal('千禧异常档案 — 章节选择与第 2 章解锁', statusHtml, 'assets/icons/folder.svg');

    $('modalCloseChap').onclick = () => this.hideSysModal();
    $('modalPlayCh1').onclick = () => {
      this.hideSysModal();
      $('bootOverlay').classList.add('hidden');
      this.startChapter(1);
    };
    const p2 = $('modalPlayCh2');
    if (p2) {
      p2.onclick = () => {
        this.hideSysModal();
        $('bootOverlay').classList.add('hidden');
        this.startChapter(2);
      };
    }
    const vBtn = $('modalCh2Verify');
    if (vBtn) {
      const doVerify = () => {
        const out = this.redeemChapter2Code($('modalCh2Code').value);
        const msgEl = $('modalCh2Msg');
        msgEl.textContent = out.msg;
        msgEl.style.color = out.ok ? '#15803d' : '#b91c1c';
        if (out.ok) {
          setTimeout(() => {
            this.hideSysModal();
            $('bootOverlay').classList.add('hidden');
            this.startChapter(2);
          }, 550);
        }
      };
      vBtn.onclick = doVerify;
      $('modalCh2Code').addEventListener('keydown', (e) => { if (e.key === 'Enter') doVerify(); });
    }
    if (fromBoot) $('sysModalWrap').style.zIndex = '980';
  }

  /* ===================== 5 PLAYABLE ENDINGS + COMMERCIAL CHAPTER 2 CARD ===================== */
  triggerEnding(type) {
    this.videoActive = false;
    Audio2008.stopMusic();
    if (this.videoAnimId) { cancelAnimationFrame(this.videoAnimId); this.videoAnimId = null; }
    $('errorCascadeLayer').innerHTML = '';
    $('bsodOverlay').classList.remove('show');

    this.endingsUnlocked.add(type);
    localStorage.setItem('ma2008_endings', JSON.stringify([...this.endingsUnlocked]));

    const box = $('endBox');
    box.className = `end-box ${type === 'true' ? 'true-end' : (type === 'secret_dawn' ? 'secret-end' : '')}`;

    if (type === 'disconnect') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 01 / 05 · 逃避循环';
      $('endTitle').textContent = '【拔掉网线之后】';
      $('endDesc').textContent =
        '你一把扯断了电脑背后的蓝色 ADSL 网线，任务栏右下角弹出了断开提示。\n\n' +
        '房间瞬间安静下来。你长舒了一口气。\n\n' +
        '可三秒钟后，屏幕上的记事本突然自己弹了出来，在完全没有网络的情况下，光标自动敲下了一行宋体字：\n\n' +
        '「网线拔掉了，可是你房间的门锁好了吗？」\n' +
        '（系统时钟仍停留在 2008-11-21 03:14……）';
    } else if (type === 'replaced') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 02 / 05 · 身份覆盖';
      $('endTitle').textContent = '【对方已上线】';
      $('endDesc').textContent =
        '你颤抖着点下了“接受视频请求”。\n\n' +
        '绿色的雪花噪点一点点褪去，摄像头缓缓对焦——画面里既不是雾夜的 404 路站台，也不是昏暗的网吧走廊。\n\n' +
        '那是你背后熟悉的房间。画面里正对着屏幕的那个人，缓缓抬起头，对你露出了微笑。\n\n' +
        '下一秒，QQ 主面板发出清脆的“咳咳”上线提示音。\n' +
        '你的昵称变成了「ぺ小雨ゞ [574120983]」，而「夜猫」的头像，永远暗了下去。\n' +
        '——零溪镇异常归返名单 #06：状态已更新为【已回来】。';
    } else if (type === 'true') {
      Audio2008.qqOnline();
      $('endTag').textContent = 'ENDING 03 / 05 · 第 1 章标准封存';
      $('endTitle').textContent = '【2008-11-22 · 天亮了】';
      $('endDesc').textContent =
        '你将加密日志中的核验码【LX-2008-0314-983】提交至零溪网警端口封存系统。\n\n' +
        '屏幕闪过一串刺眼的红字报错后，那个不断抖动的视频请求窗口骤然消失，QQ 聊天框里的乱码如潮水般退去。\n\n' +
        '窗外泛起鱼肚白。电脑右下角卡死许久的时钟，终于轻轻跳动了一下——2008-11-21 06:02。\n\n' +
        '桌面重新变回了蓝天白云绿草坪，只是 574120983 的所有聊天记录与空间日记都随端口封存一同彻底清空了。\n' +
        '（提示：若能查明林小雨 QQ 空间私密日志的情感锚点与 cmd.exe 进程 PID，或许能救出她最后的真实回声……）';
    } else if (type === 'secret_dawn') {
      Audio2008.xpStartup();
      $('endTag').textContent = 'TRUE SECRET ENDING 04 / 05 · 深度取证全真相';
      $('endTitle').textContent = '【青石巷 · 黎明回声】';
      $('endDesc').textContent =
        '随着核验码【LX-2008-0314-983】、情感锚点【ECHO-1019】与异常进程 PID【404】同时写入零溪网安取证系统，\n' +
        '命令行窗口瞬间闪过一行绿色回执：MALICIOUS_MIRROR_PURGED · SIGNAL_SEPARATED。\n\n' +
        '冒充小雨头像的暗影在刺耳的电流声中彻底碎裂，原本发红的壁纸重新化作清澈的 2008 蓝天白云，系统时钟轻轻跳向 06:08。\n\n' +
        '就在你以为一切归于沉寂时，QQ 2008 右下角轻轻闪动了一次——没有乱码，没有抖动，只有林小雨留下的最后一条干净的离线留言：\n\n' +
        '「夜猫，谢谢你没有删掉我。天亮了，青石巷的雾散了，替我好好去读大学吧。——10月19日的夕阳很好看。」\n\n' +
        '你推开窗，清晨六点的风吹过零溪镇。远方传来真实的第一班公交进站声。';
    } else if (type === 'ch2_13th') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 05 / 05 · 第 2 章终局';
      $('endTitle').textContent = '【相册第 13 个人】';
      $('endDesc').textContent =
        '随着核验密钥【XN-2009-0514-013】写入，校内网相册第 3 张照片上错位的 JPEG 像素块开始一行行缓慢对齐。\n\n' +
        '你原本以为漆黑门框里站着的是林小雨，或是 404 自习室的学姐。\n' +
        '可当强闪光灯下的噪点彻底散去，你僵在了屏幕前——\n\n' +
        '站在全班 12 名同学身后的黑暗门缝里、脸色惨白直勾勾盯着镜头的第 13 个人，穿着你 2008 年 11 月 21 日那天通宵穿的外套。\n' +
        '而那张脸，正是此刻坐在电脑前的你自己。\n\n' +
        '校内网页面底部轻轻跳出一条系统提示：\n' +
        '「圈人成功：第 13 位成员【夜猫】已加入《404号自习室》相册 · 2009-05-14 01:42」\n' +
        '你下意识回头望向宿舍门缝——漆黑的走廊里，声控灯正好啪地亮了一下。';
    }

    $('endCount').textContent = `档案结局收集进度：${this.endingsUnlocked.size} / 5`;
    $('endReplayBtn').textContent = type === 'ch2_13th' ? '重玩第 2 章（2009-05-14）' : '重新进入 2008-11-21 凌晨';
    $('endReplayBtn').onclick = () => this.startChapter(type === 'ch2_13th' ? 2 : 1);

    this._renderEndingChapter2Card(type);
    $('endingOverlay').classList.add('show');
  }

  _renderEndingChapter2Card(endingType) {
    const card = $('ch2UnlockCard');
    if (endingType === 'ch2_13th') {
      card.className = 'ch2-card unlocked';
      card.innerHTML = `
        <div class="ch2-badge">第 2 章已通关 · 感谢支持独立创作</div>
        <div class="ch2-title">《千禧异常档案》双章节档案已归档</div>
        <div class="ch2-teaser">你已解锁并通关 2009 校内网相册终局【相册第 13 个人】。后续第 3 章《2010 飞信与校园广播站》正在筹备中！</div>
        <div class="ch2-controls">
          <button id="endGoCh1Btn" class="ch2-btn-play">返回第 1 章 (2008-11-21)</button>
          <a class="ch2-btn-afdian" href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer">前往爱发电关注第 3 章更新</a>
        </div>
      `;
      $('endGoCh1Btn').onclick = () => this.startChapter(1);
      return;
    }

    if (this.ch2Unlocked) {
      card.className = 'ch2-card unlocked';
      card.innerHTML = `
        <div class="ch2-badge">第 2 章已解锁 · 完整可玩内容</div>
        <div class="ch2-title">第 2 章：《2009 校内网相册 · 404号自习室》</div>
        <div class="ch2-teaser">2009-05-14 01:42 · 零溪大学旧教学楼 404 自习室。全班 12 人毕业留影中多出的第 13 张脸、隐藏 EXIF、照片曝光增强与全新终局等你揭开。</div>
        <div class="ch2-controls">
          <button id="endPlayCh2Btn" class="ch2-btn-play">► 立即进入第 2 章：2009 校内网相册</button>
        </div>
      `;
      $('endPlayCh2Btn').onclick = () => this.startChapter(2);
      return;
    }

    card.className = 'ch2-card';
    card.innerHTML = `
      <div class="ch2-badge">解锁第 2 章 · 商业完整续篇</div>
      <div class="ch2-title">解锁第 2 章《2009 校内网相册 · 404号自习室》</div>
      <div class="ch2-teaser">
        时间跳至 <b>2009-05-14 01:42</b>：进入 2009 复古<b>校内网相册</b>，检查损坏毕业合影与隐藏 EXIF，与新好友<b>「╰☆404自习室学姐」</b>对峙，破解加密《点名册_13.enc》，触发全新震撼结局<b>【相册第 13 个人】</b>！
      </div>
      <div class="ch2-controls">
        <a class="ch2-btn-afdian" href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer">爱发电获取解锁码</a>
        <input id="endCh2CodeInput" class="ch2-input" type="text" placeholder="输入爱发电兑换码（如 LX2009-XXXXXX-00）" />
        <button id="endCh2UnlockBtn" class="ch2-btn-unlock">立即解锁</button>
      </div>
      <div id="endCh2Msg" class="ch2-msg"></div>
    `;

    const doRedeem = () => {
      const out = this.redeemChapter2Code($('endCh2CodeInput').value);
      const msg = $('endCh2Msg');
      msg.textContent = out.msg;
      msg.className = `ch2-msg ${out.ok ? 'ok' : ''}`;
      if (out.ok) {
        setTimeout(() => this._renderEndingChapter2Card(endingType), 600);
      }
    };
    $('endCh2UnlockBtn').onclick = doRedeem;
    $('endCh2CodeInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') doRedeem(); });
  }

  showSysModal(title, html, icoSrc = 'assets/icons/info-xp.svg') {
    $('sysModalWrap').style.zIndex = '800';
    $('sysModalIco').src = icoSrc;
    $('sysModalTitle').textContent = title;
    $('sysModalBody').innerHTML = html;
    $('sysModalWrap').classList.add('show');
  }

  hideSysModal() {
    $('sysModalWrap').classList.remove('show');
    $('sysModalWrap').style.zIndex = '800';
  }
}

window.OS = new MillenniumOS();
