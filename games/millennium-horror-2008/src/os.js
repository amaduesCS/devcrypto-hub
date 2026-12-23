/**
 * 《千禧异常档案》v2.0 — Commercial 2-Chapter Windows XP Psychological Horror Engine
 * Chapter 1 (Free): 2008-11-21 离线留言 (QQ 2008 · IE6 百度快照 · 千千静听 · 3D Pipes · 0.3MP USB Webcam · 3 Endings)
 * Chapter 2 (Unlockable): 2009-05-14 01:42 校内网相册 · 404号自习室 (QQ 2009 学姐 · 校内网复古相册/EXIF/评论 · 加密点名册 · Ending 04)
 */

import { Audio2008 } from './audio.js';
import {
  DESKTOP_FILES,
  BAIDU_PAGES,
  QQ_INITIAL_HISTORY,
  QQ_REPLIES,
  AFDIAN_URL,
  validateChapter2Code,
  CH2_FILES,
  CH2_XIAONEI_PHOTOS,
  CH2_PAGES,
  CH2_QQ_INITIAL_HISTORY,
  CH2_QQ_REPLIES,
  CH2_TAPE_LINES,
} from './story.js';

const $ = (id) => document.getElementById(id);

class MillenniumOS {
  constructor() {
    this.zTop = 20;
    this.chapter = 1; // 1 = 2008-11-21, 2 = 2009-05-14 01:42
    this.sessionToken = 0;
    this.stage = 0; // 0=Nostalgia, 1=Doubt, 2=Cracks, 3=Invasion, 4=Climax
    this.clues = {};
    this.qqTab = 'xiaoyu';
    this.qqStep = 0;
    this.qqBusy = false;
    this.qqMsgs = { xiaoyu: [], group: [] };
    this.ieCurrentKey = null;
    this.ch2PhotoIdx = 0;
    this.ch2ExifOpen = false;
    this.unlockedArchive = false;
    this.pipesDone = false;
    this.videoActive = false;
    this.videoAnimId = null;
    this.eqTimer = null;
    this.endingsUnlocked = new Set(JSON.parse(localStorage.getItem('ma2008_endings') || '[]'));
    this.ch2Unlocked = localStorage.getItem('ma2008_ch2_unlocked') === '1';

    this._initWindowDrag();
    this._bindDesktop();
    this._bindApps();
    this._bindBoot();
    this._resetChapterState(1);
    this._refreshBootButton();
  }

  _files() {
    return this.chapter === 2 ? CH2_FILES : DESKTOP_FILES;
  }

  _pages() {
    return this.chapter === 2 ? CH2_PAGES : BAIDU_PAGES;
  }

  _qqReplies() {
    return this.chapter === 2 ? CH2_QQ_REPLIES : QQ_REPLIES;
  }

  _refreshBootButton() {
    const btn = $('bootChapBtn');
    if (!btn) return;
    btn.textContent = this.ch2Unlocked
      ? '🔓 章节选择 / 直接进入第 2 章《2009 校内网相册》'
      : '📂 章节选择 / 解锁第 2 章《2009 校内网相册》';
  }

  _bindBoot() {
    $('bootStartBtn').onclick = () => {
      $('bootOverlay').classList.add('hidden');
      this.startChapter(1);
    };
    $('bootChapBtn').onclick = () => {
      this.openChapterSelectModal(true);
    };
  }

  _resetChapterState(ch) {
    this.sessionToken += 1;
    this.chapter = ch;
    this.stage = 0;
    this.qqTab = 'xiaoyu';
    this.qqStep = 0;
    this.qqBusy = false;
    this.ieCurrentKey = null;
    this.ch2PhotoIdx = 0;
    this.ch2ExifOpen = false;
    this.unlockedArchive = false;
    this.pipesDone = false;
    this.videoActive = false;
    if (this.videoAnimId) {
      cancelAnimationFrame(this.videoAnimId);
      this.videoAnimId = null;
    }
    if (this.eqTimer) {
      clearInterval(this.eqTimer);
      this.eqTimer = null;
    }
    Audio2008.stopMusic();

    if (ch === 2) {
      this.clues = { album: false, exif: false, bbs: false, trash: false, tape: false, log: false };
      this.qqMsgs = {
        xiaoyu: CH2_QQ_INITIAL_HISTORY.xiaoyu.map((m) => ({ ...m })),
        group: CH2_QQ_INITIAL_HISTORY.group.map((m) => ({ ...m })),
      };
      document.title = '千禧异常档案 第2章：2009-05-14 校内网相册 · 404号自习室';
      $('lblIE').textContent = 'IE · 校内网';
      $('lblQQ').textContent = '腾讯QQ 2009';
      $('lblReadme').textContent = '2009备忘.txt';
      $('lblAdsl').textContent = '校园网宽带';
      $('lblCursedTxt').textContent = '第13个座位.txt';
      $('qqWinTitle').textContent = '腾讯QQ 2009 正式版 - 与 ╰☆404自习室学姐 聊天中';
      $('qqTabXiaoyu').textContent = '⚫ ╰☆404自习室学姐';
      $('qqTabGroup').textContent = '👥 零溪大学09届自习群';
      $('qqSideMeta').innerHTML = 'IP段：221.10.77.404<br>位置：旧教学楼404<br>提示：相册EXIF已损坏';
      $('ieHomeBtn').textContent = '主页(校内网)';
      $('vidWinTitle').textContent = '╰☆404自习室学姐 [404051413] 正在同步 404 自习室实时画面';
      $('pipesText').textContent = '第 十 三 个 人';
      $('smClueHeader').textContent = '📋 2009-05-14 404自习室调查进度';
    } else {
      this.clues = { tieba: false, news: false, snapshot: false, trash: false, tape: false, log: false };
      this.qqMsgs = {
        xiaoyu: QQ_INITIAL_HISTORY.xiaoyu.map((m) => ({ ...m })),
        group: QQ_INITIAL_HISTORY.group.map((m) => ({ ...m })),
      };
      document.title = '千禧异常档案：2008-11-21 | 复古 Windows XP 沉浸式恐怖解谜';
      $('lblIE').textContent = 'IE 浏览器';
      $('lblQQ').textContent = '腾讯QQ 2008';
      $('lblReadme').textContent = '新建文本文档';
      $('lblAdsl').textContent = '宽带连接';
      $('lblCursedTxt').textContent = '新建文本文档 (2).txt';
      $('qqWinTitle').textContent = '腾讯QQ 2008 正式版 - 与 ぺ小雨ゞ 聊天中';
      $('qqTabXiaoyu').textContent = '⚫ ぺ小雨ゞ';
      $('qqTabGroup').textContent = '👥 零溪中学05级(3)班';
      $('qqSideMeta').innerHTML = 'IP段：221.10.77.*<br>在线时长：--<br>安全提示：勿轻信陌生链接';
      $('ieHomeBtn').textContent = '主页(百度)';
      $('vidWinTitle').textContent = 'ぺ小雨ゞ [574120983] 请求与您视频聊天';
      $('pipesText').textContent = '她 回 来 了';
      $('smClueHeader').textContent = '📋 2008-11-21 调查线索进度';
    }

    // Close all windows, overlays, and reset desktop classes
    document.querySelectorAll('.xp-win').forEach((w) => w.classList.remove('open', 'shake'));
    $('iconCursedTxt').style.display = 'none';
    $('trayAdsl').classList.remove('alert');
    $('pipesOverlay').classList.remove('show');
    $('endingOverlay').classList.remove('show');
    $('startMenu').classList.remove('open');
    this.hideSysModal();
    $('desktop').className = ch === 2 ? 'ch2 stage-0' : 'stage-0';
    this.updateClock();
  }

  startChapter(ch) {
    if (ch === 2 && !this.ch2Unlocked) {
      this.openChapterSelectModal(false);
      return;
    }
    const token = this.sessionToken + 1;
    this._resetChapterState(ch);
    $('bootOverlay').classList.add('hidden');
    Audio2008.ensure();
    Audio2008.setAmbience(0);
    Audio2008.qqOnline();

    this.openWin('winQQ');
    this.renderQQ();
    if (ch === 2) {
      // Position IE6 slightly right & taller in Ch2 so both QQ 2009 and Xiaonei Album look crisp
      const winIE = $('winIE');
      winIE.style.left = '430px';
      winIE.style.top = '28px';
      winIE.style.width = '730px';
      winIE.style.height = '548px';
      this.openWin('winIE');
      this.openIePage('xiaonei_album');
      this.focusWin('winQQ');
    } else {
      const winIE = $('winIE');
      winIE.style.left = '220px';
      winIE.style.top = '52px';
      winIE.style.width = '680px';
      winIE.style.height = '490px';
    }
    this._renderTaskbar('winQQ');
    setTimeout(() => {
      if (this.sessionToken !== token) return;
      Audio2008.qqMsg(false);
      this.flashTask('winQQ');
    }, 650);
  }

  _initWindowDrag() {
    let dragWin = null, ox = 0, oy = 0;
    document.querySelectorAll('.xp-win').forEach((win) => {
      win.addEventListener('mousedown', () => this.focusWin(win.id));
      const bar = win.querySelector('.xp-titlebar');
      if (!bar) return;
      bar.addEventListener('mousedown', (e) => {
        if (e.target.closest('.xp-wbtn')) return;
        dragWin = win;
        const rect = win.getBoundingClientRect();
        ox = e.clientX - rect.left;
        oy = e.clientY - rect.top;
        this.focusWin(win.id);
      });
    });
    window.addEventListener('mousemove', (e) => {
      if (!dragWin) return;
      const nx = Math.max(-180, Math.min(window.innerWidth - 100, e.clientX - ox));
      const ny = Math.max(0, Math.min(window.innerHeight - 64, e.clientY - oy));
      dragWin.style.left = `${nx}px`;
      dragWin.style.top = `${ny}px`;
    });
    window.addEventListener('mouseup', () => { dragWin = null; });
  }

  focusWin(id) {
    document.querySelectorAll('.xp-win').forEach((w) => w.classList.add('inactive'));
    const el = $(id);
    if (!el) return;
    this.zTop += 1;
    el.style.zIndex = String(this.zTop);
    el.classList.remove('inactive');
    this._renderTaskbar(id);
  }

  openWin(id) {
    const el = $(id);
    if (!el) return;
    el.classList.add('open');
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
    el.classList.remove('open');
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
    const map = this.chapter === 2
      ? [
          ['winQQ', '🐧 404自习室学姐 / QQ2009'],
          ['winIE', '🌐 校内网相册 - IE6'],
          ['winNotepad', '📝 记事本'],
          ['winExplorer', '📁 404自习室档案'],
          ['winTT', '🎵 千千静听 5.1'],
          ['winVideo', '📹 404实时画面 (404051413)'],
        ]
      : [
          ['winQQ', '🐧 ぺ小雨ゞ / QQ2008'],
          ['winIE', '🌐 Internet Explorer 6'],
          ['winNotepad', '📝 记事本'],
          ['winExplorer', '📁 文件夹'],
          ['winTT', '🎵 千千静听 5.1'],
          ['winVideo', '📹 视频请求 (574120983)'],
        ];
    for (const [id, label] of map) {
      const w = $(id);
      if (!w || !w.classList.contains('open')) continue;
      const btn = document.createElement('div');
      btn.className = `task-item ${activeId === id ? 'active' : ''}`;
      btn.dataset.win = id;
      btn.textContent = label;
      btn.onclick = () => this.focusWin(id);
      list.appendChild(btn);
    }
  }

  _bindDesktop() {
    const openByKey = (key) => {
      if (key === 'qq') { this.openWin('winQQ'); this.renderQQ(); }
      else if (key === 'ie') {
        this.openWin('winIE');
        if (!this.ieCurrentKey) {
          if (this.chapter === 2) this.openIePage('xiaonei_album');
          else this.renderBaiduHome();
        }
      }
      else if (key === 'computer') this.openExplorer('computer');
      else if (key === 'trash') this.openExplorer('trash');
      else if (key === 'readme') this.openNotepad(this._files().readme.name, this._files().readme.content);
      else if (key === 'ttplayer') { this.openWin('winTT'); this.renderTT(); }
      else if (key === 'adsl') this.openBroadbandDialog();
      else if (key === 'cursed_txt') this.openCursedNotepad();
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
      this.renderStartMenu();
    };
    $('desktop').addEventListener('click', () => {
      $('startMenu').classList.remove('open');
      document.querySelectorAll('.desk-icon').forEach((x) => x.classList.remove('selected'));
    });

    $('trayAdsl').onclick = () => this.openBroadbandDialog();
    $('trayQQ').onclick = () => { this.openWin('winQQ'); this.renderQQ(); };
    $('trayAudio').onclick = () => {
      Audio2008.muted = !Audio2008.muted;
      $('trayAudio').textContent = Audio2008.muted ? '🔇' : '🔊';
      Audio2008.setAmbience(this.stage);
    };

    document.querySelectorAll('.xp-wbtn.close').forEach((b) => {
      b.onclick = () => this.closeWin(b.closest('.xp-win').id);
    });
  }

  renderStartMenu() {
    const items = this.chapter === 2
      ? [
          ['album', '在 IE 打开【校内网 2009 相册】检查毕业合影'],
          ['exif', '点击相册【查看照片 EXIF 信息】定位第 13 张脸'],
          ['bbs', '查看校园 BBS / 林小雨注销主页线索'],
          ['trash', '打开桌面【回收站】查看宿管 0514 查寝记录'],
          ['tape', '打开【千千静听】播放 404 自习室 01:42 录音'],
          ['log', '打开【我的电脑】输入密码 0514 解密点名册_13.enc'],
        ]
      : [
          ['tieba', '在 IE 百度搜「零溪吧」查看失踪讨论帖'],
          ['news', '搜「574120983」查看林小雨寻人启事'],
          ['snapshot', '搜「零溪回乡登记」并点击【查看源代码】'],
          ['trash', '打开桌面【回收站】查看被删网吧值班记录'],
          ['tape', '打开【千千静听】播放 03:14 诡异录音'],
          ['log', '打开【我的电脑】输入密码 0314 解锁加密日志'],
        ];
    $('smClues').innerHTML = items.map(([k, txt]) =>
      `<div class="sm-clue ${this.clues[k] ? 'done' : ''}">${this.clues[k] ? '☑' : '☐'} ${txt}</div>`
    ).join('') + `<div style="margin-top:6px;color:#555;font-size:11px;">已解锁结局：${this.endingsUnlocked.size} / 4 · 双击桌面图标打开应用</div>`;

    $('smChapters').innerHTML = `
      <div style="font-weight:bold;color:#003399;margin-bottom:4px;">📂 章节选择</div>
      <button class="sm-chap-btn ${this.chapter === 1 ? 'active' : ''}" id="smBtnCh1">
        <span>第1章：2008-11-21 离线留言</span>
        <span style="font-size:11px;color:#15803d;">免费</span>
      </button>
      <button class="sm-chap-btn ${this.chapter === 2 ? 'active' : (this.ch2Unlocked ? '' : 'locked')}" id="smBtnCh2">
        <span>第2章：2009 校内网相册</span>
        <span style="font-size:11px;">${this.ch2Unlocked ? '🔓 已解锁' : '🔒 兑换解锁'}</span>
      </button>
    `;
    $('smBtnCh1').onclick = (e) => {
      e.stopPropagation();
      $('startMenu').classList.remove('open');
      this.startChapter(1);
    };
    $('smBtnCh2').onclick = (e) => {
      e.stopPropagation();
      $('startMenu').classList.remove('open');
      if (this.ch2Unlocked) this.startChapter(2);
      else this.openChapterSelectModal(false);
    };
  }

  /* ===================== CHAPTER SELECT & REDEMPTION MODAL ===================== */
  redeemChapter2Code(raw) {
    const res = validateChapter2Code(raw);
    if (!res.ok) {
      Audio2008.xpError();
      return { ok: false, msg: '❌ 兑换码无效！请核对爱发电订单内兑换码（格式：LX2009-XXXXXX-00）。' };
    }
    this.ch2Unlocked = true;
    localStorage.setItem('ma2008_ch2_unlocked', '1');
    localStorage.setItem('ma2008_ch2_code', res.normalized);
    this._refreshBootButton();
    Audio2008.qqOnline();
    return { ok: true, msg: `✅ 兑换码【${res.normalized}】验证通过！第 2 章《2009 校内网相册 · 404号自习室》已永久解锁。` };
  }

  openChapterSelectModal(fromBoot = false) {
    const statusHtml = this.ch2Unlocked
      ? `<div style="background:#f0fdf4;border:1px solid #86efac;padding:8px 10px;color:#166534;margin-bottom:10px;">
           ✅ 第 2 章《2009 校内网相册 · 404号自习室》已解锁（无需联网永久畅玩）。
         </div>
         <div style="display:flex;gap:8px;justify-content:flex-end;">
           <button id="modalPlayCh1" class="xp-btn">玩第 1 章 (2008)</button>
           <button id="modalPlayCh2" class="xp-btn" style="font-weight:bold;color:#003399;">立即进入第 2 章 (2009-05-14)</button>
           <button id="modalCloseChap" class="xp-btn">关闭</button>
         </div>`
      : `<div style="background:#fff7ed;border:1px solid #fdba74;padding:8px 10px;margin-bottom:10px;line-height:1.6;">
           <b>第 2 章：2009-05-14 01:42《校内网相册 · 404号自习室》</b><br>
           含 2009 校内网复古相册 / 损坏毕业合影 EXIF / 新好友「╰☆404自习室学姐」/ 加密点名册与独立终局【相册第 13 个人】。<br>
           <a href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer" style="color:#6d28d9;font-weight:bold;">👉 前往爱发电支持作者获取兑换码 (${AFDIAN_URL})</a>
         </div>
         <div style="display:flex;gap:6px;margin-bottom:6px;">
           <input id="modalCh2Code" type="text" placeholder="输入爱发电兑换码（如 LX2009-XXXXXX-00）" style="flex:1;padding:4px 6px;border:1px solid #7f9db9;font-family:Consolas,SimSun,monospace;font-size:12px;" />
           <button id="modalCh2Verify" class="xp-btn" style="font-weight:bold;color:#b91c1c;">验证解锁</button>
         </div>
         <div id="modalCh2Msg" style="min-height:18px;font-size:11px;color:#b91c1c;margin-bottom:8px;"></div>
         <div style="display:flex;gap:8px;justify-content:flex-end;">
           <button id="modalPlayCh1" class="xp-btn">免费玩第 1 章 (2008)</button>
           <button id="modalCloseChap" class="xp-btn">取消</button>
         </div>`;

    this.showSysModal('📂 千禧异常档案 — 章节选择与第 2 章解锁', statusHtml);

    $('modalCloseChap').onclick = () => this.hideSysModal();
    $('modalPlayCh1').onclick = () => {
      this.hideSysModal();
      this.startChapter(1);
    };
    const p2 = $('modalPlayCh2');
    if (p2) {
      p2.onclick = () => {
        this.hideSysModal();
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
            this.startChapter(2);
          }, 550);
        }
      };
      vBtn.onclick = doVerify;
      $('modalCh2Code').addEventListener('keydown', (e) => { if (e.key === 'Enter') doVerify(); });
    }
    if (fromBoot) {
      // Ensure modal sits above bootOverlay
      $('sysModalWrap').style.zIndex = '980';
    }
  }

  advanceStage(targetStage) {
    if (targetStage <= this.stage) return;
    const token = this.sessionToken;
    this.stage = targetStage;
    const desk = $('desktop');
    const prefix = this.chapter === 2 ? 'ch2 ' : '';
    desk.className = `${prefix}stage-${this.stage}`;
    Audio2008.setAmbience(this.stage);
    this.updateClock();

    if (this.stage === 2) {
      desk.classList.add('glitch-flash');
      setTimeout(() => desk.classList.remove('glitch-flash'), 400);
      this.openWin('winQQ');
      this.qqTab = 'xiaoyu';
      this.shakeWin('winQQ');
      Audio2008.qqNudge();
      this.qqMsgs.xiaoyu.push({ sys: true, text: '对方给你发送了一个窗口抖动。' });
      if (this.chapter === 2) {
        this.qqMsgs.xiaoyu.push({ sender: '╰☆404自习室学姐', time: '01:58:13', text: '你已经数到第 13 个人了吧？', cursed: true });
      } else {
        this.qqMsgs.xiaoyu.push({ sender: 'ぺ小雨ゞ', time: '03:06:14', text: '你在查我吗？', cursed: true });
      }
      this.renderQQ();
    } else if (this.stage === 3) {
      desk.classList.add('cursed-bg');
      $('iconCursedTxt').style.display = 'block';
      Audio2008.dreadSting();
      if (this.chapter === 2) {
        this.qqMsgs.xiaoyu.push({ sender: '╰☆404自习室学姐', time: '01:42:13', text: '烫烫烫烫烫烫 桌面多了《第13个座位.txt》，快看看。', cursed: true });
      } else {
        this.qqMsgs.xiaoyu.push({ sender: 'ぺ小雨ゞ', time: '03:14:00', text: '烫烫烫烫烫烫烫烫 桌面多了一个文档，点开看看。', cursed: true });
      }
      this.renderQQ();
      if (!this.pipesDone) {
        this.pipesDone = true;
        setTimeout(() => {
          if (this.sessionToken !== token) return;
          this.triggerScreensaverCountdown();
        }, 2400);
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

  /* ===================== APP 1: QQ 2008 / 2009 ===================== */
  _bindApps() {
    $('qqTabXiaoyu').onclick = () => { this.qqTab = 'xiaoyu'; this.renderQQ(); };
    $('qqTabGroup').onclick = () => { this.qqTab = 'group'; this.renderQQ(); };
    $('qqBtnNudge').onclick = () => {
      Audio2008.qqNudge();
      this.shakeWin('winQQ');
      this.qqMsgs[this.qqTab].push({ sys: true, text: '你发送了一个窗口抖动。' });
      this.renderQQ();
    };
    $('qqBtnVideo').onclick = () => {
      if (this.stage >= 3) this.openVideoCallWindow();
      else {
        Audio2008.xpError();
        this.qqMsgs.xiaoyu.push({ sys: true, text: '对方已离线，无法发起视频聊天。（但是消息框仍在输入……）' });
        this.renderQQ();
      }
    };

    $('ieHomeBtn').onclick = () => {
      if (this.chapter === 2) this.openIePage('xiaonei_album');
      else this.renderBaiduHome();
    };
    $('ieGoBtn').onclick = () => this.handleIeSearch($('ieAddr').value);
    $('ieAddr').addEventListener('keydown', (e) => { if (e.key === 'Enter') this.handleIeSearch($('ieAddr').value); });
    $('ieSourceBtn').onclick = () => this.viewIeSource();
  }

  renderQQ() {
    $('qqTabXiaoyu').className = `qq-tab ${this.qqTab === 'xiaoyu' ? 'active' : ''}`;
    $('qqTabGroup').className = `qq-tab ${this.qqTab === 'group' ? 'active' : ''}`;

    const isGroup = this.qqTab === 'group';
    if (this.chapter === 2) {
      $('qqPeerName').textContent = isGroup ? '零溪大学09届自习群 [90514404]' : '╰☆404自习室学姐 [404051413]';
      $('qqPeerSig').textContent = isGroup
        ? '群公告：昨晚 404 自习室拍照多出第 13 人，请勿转发那张校内网相册！'
        : (this.stage >= 2 ? '（自动回复）第 13 个座位空着呢。 | 2009-05-14 01:42' : '丶404熄灯以后，别回头数人头灬');
      $('qqAvatar').className = `qq-avatar ${isGroup ? '' : 'offline'}`;
      $('qqAvatar').textContent = isGroup ? '🏫' : '👩';
      $('qqOfflineBar').style.display = isGroup ? 'none' : 'block';
      $('qqShowBox').innerHTML = isGroup
        ? `<div style="text-align:left;width:100%;"><b>群成员 (12/13?)</b><br><br>🟢 李航<br>🟢 周晓敏<br>🟢 夜猫 (我)<br><span style="color:#888;">⚫ 404自习室学姐</span><br><span style="color:#990000;">⚫ #13 [未命名]</span></div>`
        : `<div style="font-size:34px;margin-bottom:6px;opacity:${this.stage >= 2 ? 0.35 : 0.75}">📷</div><div>${this.stage >= 2 ? '<b style="color:#990000">相册像素损坏<br>FACE_COUNT: 13</b>' : '对方 QQ 秀<br>(404自习室离线)'}</div>`;
    } else {
      $('qqPeerName').textContent = isGroup ? '零溪中学05级(3)班 [8410294]' : 'ぺ小雨ゞ [574120983]';
      $('qqPeerSig').textContent = isGroup
        ? '群公告：近期镇上夜间大雾，同学切勿深夜独自乘坐404路！'
        : (this.stage >= 2 ? '（自动回复）我现在不在。 | 2008-11-18 03:14' : '一个人的狂欢，一群人的寂寞');
      $('qqAvatar').className = `qq-avatar ${isGroup ? '' : 'offline'}`;
      $('qqAvatar').textContent = isGroup ? '👥' : '👧';
      $('qqOfflineBar').style.display = isGroup ? 'none' : 'block';
      $('qqShowBox').innerHTML = isGroup
        ? `<div style="text-align:left;width:100%;"><b>群成员 (3/12)</b><br><br>🟢 ╰☆网吧战神<br>🟢 冰封の泪<br>🟢 夜猫 (我)<br><span style="color:#888;">⚫ ぺ小雨ゞ [离线]</span><br><span style="color:#888;">⚫ 陈志 [离线]</span></div>`
        : `<div style="font-size:34px;margin-bottom:6px;opacity:${this.stage >= 2 ? 0.35 : 0.75}">👤</div><div>${this.stage >= 2 ? '<b style="color:#990000">QQ秀加载失败<br>ERROR: 0314</b>' : '对方 QQ 秀<br>(离线灰色状态)'}</div>`;
    }

    const box = $('qqMsgs');
    box.innerHTML = this.qqMsgs[this.qqTab].map((m) => {
      if (m.sys) return `<div class="qq-msg sys">${m.text}</div>`;
      return `<div class="qq-msg ${m.isMe ? 'me' : ''} ${m.cursed ? 'cursed' : ''}">
        <div class="meta">${m.sender} &nbsp; ${m.time}</div>
        <div class="txt">${m.text}</div>
      </div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;

    const repBox = $('qqReplies');
    repBox.innerHTML = '';
    if (isGroup) {
      repBox.innerHTML = this.chapter === 2
        ? '<div style="font-size:11px;color:#555;">提示：切回【╰☆404自习室学姐】私聊，或在 IE 浏览器查看校内网相册与 EXIF 元数据。</div>'
        : '<div style="font-size:11px;color:#555;">提示：切回【ぺ小雨ゞ】私聊，或打开桌面【IE 浏览器】在百度搜索群里提到的关键词。</div>';
      return;
    }
    const block = this._qqReplies()[this.qqStep];
    if (!block || this.qqBusy) {
      repBox.innerHTML = `<div style="font-size:11px;color:#666;">${this.qqBusy ? '对方正在输入……（状态：离线）' : '请结合桌面文件、回收站、千千静听与 IE 浏览器继续调查真相。'}</div>`;
      return;
    }
    if (this.stage < block.stageReq) {
      repBox.innerHTML = this.chapter === 2
        ? `<div style="font-size:11px;color:#003399;">💡 线索提示：先在 IE 浏览器打开【校内网相册】并点击 <b>🔍 查看照片 EXIF 信息</b> 检查第 13 张人脸。</div>`
        : `<div style="font-size:11px;color:#003399;">💡 线索提示：先打开桌面【Internet Explorer】百度搜索 <b>零溪吧</b> 或 <b>574120983</b> 查证小雨说的事。</div>`;
      return;
    }
    for (const opt of block.options) {
      const btn = document.createElement('button');
      btn.className = 'qq-reply-btn';
      btn.textContent = `发送：「${opt.label}」`;
      btn.onclick = () => this.sendQQReply(opt);
      repBox.appendChild(btn);
    }
  }

  sendQQReply(opt) {
    if (this.qqBusy) return;
    const token = this.sessionToken;
    this.qqBusy = true;
    Audio2008.keyTap();
    const clockBase = this.chapter === 2 ? '01:42' : $('trayClock').textContent;
    const nowTime = `${clockBase}:${String(10 + Math.floor(Math.random() * 48))}`;
    const peerLabel = this.chapter === 2 ? '╰☆404自习室学姐' : 'ぺ小雨ゞ';
    this.qqMsgs.xiaoyu.push({ sender: '夜猫', time: nowTime, text: opt.label, isMe: true });
    this.qqStep += 1;
    this.renderQQ();

    opt.replySequence.forEach((step, idx) => {
      setTimeout(() => {
        if (this.sessionToken !== token) return;
        const t = `${clockBase}:${String(12 + idx * 7)}`;
        this.qqMsgs.xiaoyu.push({ sender: peerLabel, time: t, text: step.text, cursed: !!step.cursed });
        Audio2008.qqMsg(!!step.cursed);
        if (step.cursed) this.shakeWin('winQQ');
        if (idx === opt.replySequence.length - 1) {
          this.qqBusy = false;
          if (opt.triggerCursed) this.advanceStage(2);
          if (opt.triggerClimax) this.advanceStage(3);
        }
        this.renderQQ();
      }, step.delay);
    });
  }

  /* ===================== APP 2: IE 6.0 (2008 BAIDU & 2009 XIAONEI ALBUM) ===================== */
  renderBaiduHome() {
    this.ieCurrentKey = null;
    $('ieAddr').value = 'http://www.baidu.com/';
    $('ieViewport').innerHTML = `
      <div class="baidu-home">
        <div class="baidu-logo">Bai<span>度</span></div>
        <div class="baidu-search-row">
          <input id="baiduQuery" class="baidu-input" type="text" placeholder="输入关键词，例如：零溪吧 / 574120983 / 零溪回乡登记" />
          <button id="baiduBtn" class="xp-btn" style="height:26px;">百度一下</button>
        </div>
        <div class="baidu-hints">
          最近搜索记录：
          <a href="#" data-search="零溪吧">零溪吧</a>
          <a href="#" data-search="574120983">574120983</a>
          <a href="#" data-search="零溪回乡登记">零溪回乡登记</a>
          <a href="#" data-search="零溪网警">零溪网警</a>
        </div>
        <div style="margin-top:46px;font-size:11px;color:#888;">©2008 Baidu &nbsp; 京ICP证030173号 &nbsp; 使用百度前必读</div>
      </div>`;
    this._wireIeLinks();
    $('baiduBtn').onclick = () => this.handleIeSearch($('baiduQuery').value);
    $('baiduQuery').addEventListener('keydown', (e) => { if (e.key === 'Enter') this.handleIeSearch($('baiduQuery').value); });
  }

  handleIeSearch(raw) {
    const q = String(raw || '').trim();
    if (!q || (this.chapter === 1 && q.includes('baidu.com'))) {
      if (this.chapter === 2) this.openIePage('xiaonei_album');
      else this.renderBaiduHome();
      return;
    }
    Audio2008.xpClick();

    const pages = this._pages();
    const exactMatch = Object.entries(pages).find(([, p]) =>
      p.url === q || p.keywords.some((kw) => kw.toLowerCase() === q.toLowerCase())
    );
    if (exactMatch) {
      this.openIePage(exactMatch[0]);
      return;
    }

    const matches = Object.entries(pages).filter(([, p]) =>
      p.keywords.some((kw) => q.toLowerCase().includes(kw.toLowerCase()) || kw.toLowerCase().includes(q.toLowerCase()))
    );

    if (matches.length === 1) {
      this.openIePage(matches[0][0]);
      return;
    }

    this.ieCurrentKey = null;
    $('ieAddr').value = `http://www.baidu.com/s?wd=${encodeURIComponent(q)}`;
    const hints = this.chapter === 2
      ? '<a href="#" data-page="xiaonei_album">校内网404相册</a> · <a href="#" data-page="campus_bbs">零溪大学BBS</a> · <a href="#" data-page="xiaonei_profile">林小雨注销主页</a>'
      : '<a href="#" data-search="零溪吧">零溪吧</a> · <a href="#" data-search="574120983">574120983</a> · <a href="#" data-search="零溪回乡登记">零溪回乡登记</a> · <a href="#" data-search="零溪网警">零溪网警</a>';

    if (!matches.length) {
      $('ieViewport').innerHTML = `
        <div style="border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:12px;">
          <b>百度一下</b>：<input id="baiduQuery2" class="baidu-input" style="width:240px;" value="${q.replace(/"/g, '&quot;')}" />
          <button id="baiduBtn2" class="xp-btn">百度一下</button>
        </div>
        <p style="font-size:13px;">很抱歉，没有找到与 “<b>${q}</b>” 相关的网页。</p>
        <p style="font-size:12px;color:#666;margin-top:8px;">建议尝试线索词：${hints}</p>`;
    } else {
      $('ieViewport').innerHTML = `
        <div style="border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:12px;">
          <b>百度一下</b>：<input id="baiduQuery2" class="baidu-input" style="width:240px;" value="${q.replace(/"/g, '&quot;')}" />
          <button id="baiduBtn2" class="xp-btn">百度一下</button>
          <span style="float:right;color:#666;font-size:11px;">找到相关网页约 ${matches.length * 13} 篇</span>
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
  }

  openIePage(key) {
    const pages = this._pages();
    const page = pages[key];
    if (!page) return;
    this.ieCurrentKey = key;
    $('ieAddr').value = page.url;

    if (key === 'xiaonei_album') {
      this.renderXiaoneiAlbum();
      if (!this.clues.album) {
        this.clues.album = true;
      }
      return;
    }

    $('ieViewport').innerHTML = page.render();
    this._wireIeLinks();

    if (page.onVisitClue && !this.clues[page.onVisitClue]) {
      this.clues[page.onVisitClue] = true;
      const clue = page.onVisitClue;
      if (this.chapter === 1) {
        if (clue === 'news' || clue === 'tieba') {
          if (this.stage < 1) this.advanceStage(1);
          this.renderQQ();
        }
        if (clue === 'snapshot') {
          Audio2008.dreadSting();
          if (this.stage < 2) this.advanceStage(2);
        }
      } else {
        if (this.stage < 1) this.advanceStage(1);
        this.renderQQ();
      }
    }

    // Chapter 1 Police Evidence Portal submission -> TRUE ENDING 03!
    const pBtn = $('policeSubmitBtn');
    if (pBtn) {
      pBtn.onclick = () => {
        const code = ($('policeCodeInput').value || '').trim().toUpperCase();
        if (code === 'LX-2008-0314-983') {
          this.triggerEnding('true');
        } else {
          Audio2008.xpError();
          $('policeMsg').textContent = '❌ 核验码无效！请先打开【我的电脑】解锁 D:\\备份\\不要打开_0314.log（密码藏在新闻/快照源码/录音中）获取真实核验码。';
        }
      };
    }
  }

  renderXiaoneiAlbum() {
    const photo = CH2_XIAONEI_PHOTOS[this.ch2PhotoIdx] || CH2_XIAONEI_PHOTOS[0];
    const sealHtml = photo.isClimaxPhoto
      ? `<div class="xn-seal-panel">
           <div style="font-weight:bold;color:#991b1b;margin-bottom:5px;">⚠ 损坏像素修复 & 第 13 张人脸核验通道</div>
           <div style="font-size:12px;color:#333;line-height:1.6;margin-bottom:8px;">
             该区域 JPEG 像素块已锁死。请输入从 <code>D:\\404自习室档案\\点名册_13.enc</code>（密码 0514）中获取的<b>人脸核验密钥</b>以还原第 13 个人：
           </div>
           <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
             <input id="xnKeyInput" type="text" placeholder="例如：XN-2009-0514-013" style="width:210px;padding:4px 6px;border:1px solid #7f9db9;font-family:Consolas,SimSun,monospace;font-size:12px;" />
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
        <span style="font-size:11px;color:#b91c1c;font-weight:bold;">⚠ 检测到异常人脸计数：13/12</span>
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
        <button id="xnToggleExif" class="xp-btn" style="font-weight:bold;color:#003399;">🔍 ${this.ch2ExifOpen ? '收起照片 EXIF 元数据' : '查看照片 EXIF 信息'}</button>
        <button id="xnViewSrcBtn" class="xp-btn" style="color:#990000;">查看网页源代码</button>
        <span style="font-size:11px;color:#666;">提示：切换到 3/3 损坏照片可核验第 13 张脸</span>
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
        this.renderXiaoneiAlbum();
      };
    });
    $('xnToggleExif').onclick = () => {
      this.ch2ExifOpen = !this.ch2ExifOpen;
      Audio2008.xpClick();
      if (this.ch2ExifOpen && !this.clues.exif) {
        this.clues.exif = true;
        Audio2008.dreadSting();
        if (this.stage < 1) this.advanceStage(1);
        this.renderQQ();
      }
      this.renderXiaoneiAlbum();
      if (this.ch2ExifOpen) {
        $('xnExifBox')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    };
    $('xnViewSrcBtn').onclick = () => this.viewIeSource();

    const xnBtn = $('xnVerifyBtn');
    if (xnBtn) {
      const verify = () => {
        const val = ($('xnKeyInput').value || '').trim().toUpperCase();
        if (val === 'XN-2009-0514-013') {
          this.triggerEnding('ch2_13th');
        } else {
          Audio2008.xpError();
          $('xnVerifyMsg').textContent = '❌ 核验密钥错误！请先打开【我的电脑】输入密码 0514 解锁《点名册_13.enc》获取密钥 XN-2009-0514-013。';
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
      a.onclick = (e) => { e.preventDefault(); this.openIePage(a.dataset.page); };
    });
  }

  viewIeSource() {
    const pages = this._pages();
    if (!this.ieCurrentKey || !pages[this.ieCurrentKey]) {
      this.openNotepad('index.htm - 源代码', '<html>\n<!-- Hint: Open a webpage first before viewing source -->\n</html>');
      return;
    }
    const page = pages[this.ieCurrentKey];
    const src = `<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">\n<html>\n<head><title>${page.title}</title></head>\n<body>\n${page.sourceComment}\n\n<!-- URL: ${page.url} -->\n<!-- CHARSET: GB2312 (检测到非法编码片段：烫烫烫 / 锟斤拷) -->\n</body>\n</html>`;
    this.openNotepad(`${this.ieCurrentKey}.htm - 源代码`, src);
  }

  /* ===================== APP 3: NOTEPAD & CURSED AUTO-TYPING ===================== */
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
        }, 900);
        return;
      }
      const line = lines[li];
      if (ci < line.length) {
        $('npText').textContent += line[ci];
        Audio2008.keyTap();
        ci++;
        setTimeout(typeNext, 42);
      } else {
        $('npText').textContent += '\n';
        li++; ci = 0;
        setTimeout(typeNext, 340);
      }
    };
    typeNext();
  }

  /* ===================== APP 4: EXPLORER (MY COMPUTER / RECYCLE BIN) ===================== */
  openExplorer(mode) {
    const list = $('expList');
    list.innerHTML = '';
    const files = this._files();
    if (mode === 'trash') {
      $('expTitle').textContent = '回收站';
      const item = document.createElement('div');
      item.className = 'exp-item';
      item.innerHTML = `<div style="font-size:32px;">📄</div><div style="margin-top:4px;">${files.trash_note.name}</div>`;
      item.ondblclick = item.onclick = () => {
        this.clues.trash = true;
        this.openNotepad(files.trash_note.name, files.trash_note.content);
        if (this.stage < 2) this.advanceStage(2);
      };
      list.appendChild(item);
    } else {
      const folderTitle = this.chapter === 2 ? '我的电脑 -> D:\\404自习室档案' : '我的电脑 -> D:\\备份';
      const shortName = this.chapter === 2 ? '点名册_13.enc' : '不要打开_0314.log';
      $('expTitle').textContent = folderTitle;
      const item = document.createElement('div');
      item.className = 'exp-item';
      item.innerHTML = `<div style="font-size:32px;">${this.unlockedArchive ? '📜' : '🔒'}</div><div style="margin-top:4px;">${shortName}</div>`;
      item.ondblclick = item.onclick = () => {
        if (this.unlockedArchive) {
          this.openNotepad(shortName, files.locked_archive.content);
        } else {
          this.openPasswordDialog();
        }
      };
      list.appendChild(item);
    }
    this.openWin('winExplorer');
  }

  openPasswordDialog() {
    const files = this._files();
    const expectedPwd = files.locked_archive.password;
    const hintText = this.chapter === 2
      ? '该点名册已加密。提示：404 自习室拍照当晚的 4 位数字日期（查看校内网 EXIF / 宿管记录 / 01:42 录音）。'
      : '该备份日志已加密。提示：那天青石巷 404 路出事的 4 位数字时间（例如 0123）。';
    this.showSysModal(`🔒 输入文件访问密码 (${files.locked_archive.name})`, `
      <p style="margin-bottom:8px;">${hintText}</p>
      <input id="pwdInput" type="text" maxlength="6" style="width:100%;padding:4px 6px;border:1px solid #7f9db9;font-size:13px;" placeholder="请输入 4 位数字密码..." />
      <div id="pwdErr" style="color:#b91c1c;margin-top:5px;min-height:16px;"></div>
      <div style="text-align:right;margin-top:10px;display:flex;justify-content:flex-end;gap:8px;">
        <button id="pwdOk" class="xp-btn">确定</button>
        <button id="pwdCancel" class="xp-btn">取消</button>
      </div>
    `);
    $('pwdCancel').onclick = () => this.hideSysModal();
    const check = () => {
      if (($('pwdInput').value || '').trim() === expectedPwd) {
        this.unlockedArchive = true;
        this.clues.log = true;
        this.hideSysModal();
        const shortName = this.chapter === 2 ? '点名册_13.enc' : '不要打开_0314.log';
        this.openNotepad(shortName, files.locked_archive.content);
        this.advanceStage(3);
      } else {
        Audio2008.xpError();
        $('pwdErr').textContent = this.chapter === 2
          ? '密码错误！提示：校内网相册 EXIF、宿管查寝记录或千千静听录音中的 4 位日期。'
          : '密码错误！提示：查看寻人启事、快照源代码或千千静听录音。';
      }
    };
    $('pwdOk').onclick = check;
    $('pwdInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  }

  /* ===================== APP 5: TTPLAYER (千千静听 2008/2009) ===================== */
  renderTT() {
    const eq = $('ttEq');
    if (!eq.children.length) {
      for (let i = 0; i < 18; i++) {
        const b = document.createElement('div');
        b.className = 'tt-bar';
        eq.appendChild(b);
      }
    }
    const tracks = this.chapter === 2
      ? [
          { idx: 0, title: '01. 2009毕业季 - 宿舍走廊风铃.mp3 (03:18)' },
          { idx: 1, title: '02. 404自习室_0142录音.wav [未知来源] (00:24)' },
        ]
      : [
          { idx: 0, title: '01. 2008深夜电台 - 褪色八音盒.mp3 (03:42)' },
          { idx: 1, title: '02. 录音_20081118_0314.wav [未知来源] (00:24)' },
        ];
    $('ttList').innerHTML = tracks.map((tr) =>
      `<div class="tt-track ${Audio2008.currentTrack === tr.idx ? 'active' : ''}" data-tr="${tr.idx}">▶ ${tr.title}</div>`
    ).join('');
    $('ttList').querySelectorAll('.tt-track').forEach((el) => {
      el.onclick = () => {
        const idx = Number(el.dataset.tr);
        $('ttNow').textContent = tracks[idx].title;
        $('ttSub').textContent = idx === 0 ? '♪ 正在播放柔和的千禧年深夜音乐……' : '正在解码异常录音磁带……';
        Audio2008.playTrack(idx, (line) => {
          $('ttSub').textContent = line;
        }, this.chapter === 2 ? CH2_TAPE_LINES : null);
        if (idx === 1) {
          this.clues.tape = true;
          if (this.stage < 2) this.advanceStage(2);
        }
        this.renderTT();
        if (this.eqTimer) clearInterval(this.eqTimer);
        this.eqTimer = setInterval(() => {
          if (Audio2008.currentTrack < 0) return;
          eq.querySelectorAll('.tt-bar').forEach((bar) => {
            bar.style.height = `${6 + Math.floor(Math.random() * 28)}px`;
          });
        }, 120);
      };
    });
  }

  /* ===================== 3D PIPES SCREENSAVER ===================== */
  triggerScreensaverCountdown() {
    const token = this.sessionToken;
    let sec = 5;
    this.showSysModal('Windows XP 屏幕保护程序', `
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="font-size:30px;">🖥️</div>
        <div>系统检测到异常闲置，将在 <b id="ssSec">5</b> 秒内自动进入屏幕保护程序…</div>
      </div>
    `);
    Audio2008.xpError();
    const timer = setInterval(() => {
      if (this.sessionToken !== token) {
        clearInterval(timer);
        return;
      }
      sec--;
      const el = $('ssSec');
      if (el) el.textContent = String(sec);
      if (sec <= 0) {
        clearInterval(timer);
        this.hideSysModal();
        this.start3DPipesScreensaver();
      }
    }, 1000);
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
      if (!running || this.sessionToken !== token) {
        clearInterval(tick);
        return;
      }
      steps++;
      if (steps > 42) {
        color = '#b91c1c';
        $('pipesText').classList.add('reveal');
      } else if (steps % 14 === 0) {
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
      ctx.strokeStyle = color;
      ctx.lineWidth = 12;
      ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,255,255,0.45)';
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x - 2, y - 2); ctx.lineTo(nx - 2, ny - 2); ctx.stroke();
      x = Math.max(30, Math.min(cv.width - 30, nx));
      y = Math.max(30, Math.min(cv.height - 30, ny));
    }, 55);

    const exit = () => {
      if (!running) return;
      running = false;
      clearInterval(tick);
      ov.classList.remove('show');
      ov.removeEventListener('click', exit);
      window.removeEventListener('keydown', exit);
      if (this.sessionToken !== token) return;
      Audio2008.dreadSting();
      this.advanceStage(4);
    };
    setTimeout(() => {
      if (this.sessionToken !== token) return;
      ov.addEventListener('click', exit);
      window.addEventListener('keydown', exit);
    }, 3200);
    setTimeout(exit, 5600);
  }

  /* ===================== LIVE ANIMATED 2008/2009 USB WEBCAM HORROR FEED ===================== */
  openVideoCallWindow() {
    this.videoActive = true;
    this.openWin('winVideo');
    this.shakeWin('winVideo');
    Audio2008.videoCallRing();
    this.startWebcamCanvas();

    if (this.chapter === 2) {
      $('vidStatus').textContent = '⚠ 404 自习室 13 号座位画面正在强制同步——像素还原中……';
      $('vidAcceptBtn').textContent = '辨认第 13 个人是谁';
      $('vidRejectBtn').textContent = '切回校内网相册核验';
      $('vidAcceptBtn').onclick = () => this.triggerEnding('ch2_13th');
      $('vidRejectBtn').onclick = () => {
        this.videoActive = false;
        this.closeWin('winVideo');
        this.openWin('winIE');
        this.ch2PhotoIdx = 2;
        this.openIePage('xiaonei_album');
      };
    } else {
      $('vidStatus').textContent = '⚠ 对方状态：离线（却正在向您发送实时视频画面……）';
      $('vidAcceptBtn').textContent = '接受视频邀请';
      $('vidRejectBtn').textContent = '拒绝并关闭';
      $('vidAcceptBtn').onclick = () => this.triggerEnding('replaced');
      $('vidRejectBtn').onclick = () => {
        Audio2008.xpError();
        this.shakeWin('winVideo');
        $('vidStatus').textContent = '⚠ 无法拒绝！远端节点已接管端口——请立刻去 IE6 搜「零溪网警」提交日志核验码，或点击右下角断开宽带！';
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
      ox.fillStyle = bg;
      ox.fillRect(0, 0, W, H);

      ox.fillStyle = `rgba(18, 28, 22, ${0.85 * harshFlicker})`;
      ox.beginPath(); ox.moveTo(0, 0); ox.lineTo(44, 24); ox.lineTo(44, 88); ox.lineTo(0, H); ox.closePath(); ox.fill();
      ox.beginPath(); ox.moveTo(W, 0); ox.lineTo(116, 24); ox.lineTo(116, 88); ox.lineTo(W, H); ox.closePath(); ox.fill();

      for (let m = 0; m < 3; m++) {
        const mx = 6 + m * 12, my = 62 - m * 5, mw = 9 - m * 1.5, mh = 11 - m * 1.8;
        ox.fillStyle = `rgba(85, 165, 220, ${0.22 * harshFlicker})`;
        ox.fillRect(mx, my, mw, mh);
      }
      ox.fillStyle = `rgba(210, 255, 232, ${0.82 * harshFlicker})`;
      ox.fillRect(62, 8, 36, 3);
      ox.fillStyle = `rgba(140, 230, 190, ${0.14 * harshFlicker})`;
      ox.beginPath(); ox.ellipse(80, 12, 42, 14, 0, 0, Math.PI * 2); ox.fill();

      ox.fillStyle = '#020303';
      ox.fillRect(60, 28, 40, 62);
      const approach = Math.min(1, frame / 420);
      const sc = 0.65 + approach * 0.72;
      const fx = 80 + Math.sin(frame * 0.05) * 1.5;
      const fy = 66 + approach * 12;
      ox.fillStyle = 'rgba(7, 10, 11, 0.96)';
      ox.beginPath(); ox.ellipse(fx, fy - 15 * sc, 6.2 * sc, 7.8 * sc, 0, 0, Math.PI * 2); ox.fill();
      ox.beginPath();
      ox.moveTo(fx - 9 * sc, fy - 7 * sc);
      ox.lineTo(fx + 9 * sc, fy - 7 * sc);
      ox.lineTo(fx + 13 * sc, fy + 26 * sc);
      ox.lineTo(fx - 13 * sc, fy + 26 * sc);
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
      this.showSysModal('🌐 零溪大学校园网客户端 (Dr.COM 2009)', `
        <p style="margin-bottom:8px;">状态：已认证 &nbsp;|&nbsp; 节点：<b>旧教学楼 404 / 221.10.77.404</b><br>提示：即使断开校园网，已上传至校内网相册的照片仍留在服务器上。</p>
        <div style="text-align:right;margin-top:12px;display:flex;justify-content:flex-end;gap:8px;">
          <button id="adslClose" class="xp-btn">关闭</button>
        </div>
      `);
      $('adslClose').onclick = () => this.hideSysModal();
      return;
    }
    this.showSysModal('🌐 宽带连接 状态 (ADSL 2M)', `
      <p style="margin-bottom:8px;">状态：已连接 &nbsp;|&nbsp; 本地 IP：<b>221.10.77.14</b><br>检测到异常入站数据包（来源：574120983 / 离线端口）。</p>
      <div style="text-align:right;margin-top:12px;display:flex;justify-content:flex-end;gap:8px;">
        <button id="adslDisconnect" class="xp-btn" style="color:#b91c1c;font-weight:bold;">强行断开宽带连接</button>
        <button id="adslClose" class="xp-btn">关闭</button>
      </div>
    `);
    $('adslClose').onclick = () => this.hideSysModal();
    $('adslDisconnect').onclick = () => {
      this.hideSysModal();
      this.triggerEnding('disconnect');
    };
  }

  /* ===================== 4 PLAYABLE ENDINGS + COMMERCIAL CHAPTER 2 CARD ===================== */
  triggerEnding(type) {
    this.videoActive = false;
    Audio2008.stopMusic();
    if (this.videoAnimId) {
      cancelAnimationFrame(this.videoAnimId);
      this.videoAnimId = null;
    }
    this.endingsUnlocked.add(type);
    localStorage.setItem('ma2008_endings', JSON.stringify([...this.endingsUnlocked]));

    const box = $('endBox');
    box.className = `end-box ${type === 'true' ? 'true-end' : ''}`;
    if (type === 'disconnect') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 01 / 04 · 逃避循环';
      $('endTitle').textContent = '【拔掉网线之后】';
      $('endDesc').textContent =
        '你一把扯断了电脑背后的蓝色 ADSL 网线，任务栏右下角弹出了红叉——“本地连接已断开”。\n\n' +
        '房间瞬间安静下来。你长舒了一口气。\n\n' +
        '可三秒钟后，屏幕上的记事本突然自己弹了出来，在完全没有网络的情况下，光标自动敲下了一行宋体字：\n\n' +
        '「网线拔掉了，可是你房间的门锁好了吗？」\n' +
        '（系统时钟仍停留在 2008-11-21 03:14……）\n\n' +
        '💡 真结局提示：先用密码 0314 解锁 D:\\备份\\不要打开_0314.log，再到 IE6 搜「零溪网警」提交核验码！';
    } else if (type === 'replaced') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 02 / 04 · 身份覆盖';
      $('endTitle').textContent = '【对方已上线】';
      $('endDesc').textContent =
        '你颤抖着点下了“接受视频请求”。\n\n' +
        '绿色的雪花噪点一点点褪去，摄像头缓缓对焦——画面里既不是雾夜的 404 路站台，也不是昏暗的网吧走廊。\n\n' +
        '那是你背后熟悉的房间。画面里正对着屏幕的那个人，缓缓抬起头，对你露出了微笑。\n\n' +
        '下一秒，QQ 主面板发出清脆的“咳咳”上线提示音。\n' +
        '你的昵称变成了「ぺ小雨ゞ [574120983]」，而「夜猫」的头像，永远暗了下去。\n' +
        '——零溪镇异常归返名单 #06：状态已更新为【已回来】。';
    } else if (type === 'ch2_13th') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 04 / 04 · 第 2 章终局';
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
    } else {
      Audio2008.qqOnline();
      $('endTag').textContent = 'TRUE ENDING 03 / 04 · 第 1 章破局归档';
      $('endTitle').textContent = '【2008-11-22 · 天亮了】';
      $('endDesc').textContent =
        '你稳住颤抖的手，将加密日志中的核验码【LX-2008-0314-983】提交至零溪网警端口封存系统。\n\n' +
        '屏幕闪过一串刺眼的红字报错后，那个不断抖动的视频请求窗口骤然消失，QQ 聊天框里的乱码如潮水般退去。\n\n' +
        '窗外泛起鱼肚白。电脑右下角卡死许久的时钟，终于轻轻跳动了一下——2008-11-21 06:02。\n\n' +
        '桌面重新变回了蓝天白云绿草坪。只是半年后的 2009 年 5 月 14 日凌晨，零溪大学 404 号自习室的校内网相册里，又多出了一张无法删除的合影……';
    }

    $('endCount').textContent = `档案结局收集进度：${this.endingsUnlocked.size} / 4`;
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
        <div class="ch2-badge">✅ 第 2 章已通关 · 感谢支持独立创作</div>
        <div class="ch2-title">《千禧异常档案》全双章档案已归档</div>
        <div class="ch2-teaser">你已解锁并通关 2009 校内网相册终局【相册第 13 个人】。后续第 3 章《2010 飞信与校园广播站》正在筹备中！</div>
        <div class="ch2-controls">
          <button id="endGoCh1Btn" class="ch2-btn-play">返回第 1 章 (2008-11-21)</button>
          <a class="ch2-btn-afdian" href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer">💜 前往爱发电关注第 3 章更新</a>
        </div>
      `;
      $('endGoCh1Btn').onclick = () => this.startChapter(1);
      return;
    }

    if (this.ch2Unlocked) {
      card.className = 'ch2-card unlocked';
      card.innerHTML = `
        <div class="ch2-badge">🔓 第 2 章已解锁 · 完整可玩内容</div>
        <div class="ch2-title">第 2 章：《2009 校内网相册 · 404号自习室》</div>
        <div class="ch2-teaser">2009-05-14 01:42 · 零溪大学旧教学楼 404 自习室。全班 12 人毕业留影中多出的第 13 张脸、隐藏 EXIF、QQ 2009 神秘学姐与全新终局等你揭开。</div>
        <div class="ch2-controls">
          <button id="endPlayCh2Btn" class="ch2-btn-play">▶ 立即进入第 2 章：2009 校内网相册</button>
        </div>
      `;
      $('endPlayCh2Btn').onclick = () => this.startChapter(2);
      return;
    }

    card.className = 'ch2-card';
    card.innerHTML = `
      <div class="ch2-badge">🔒 解锁第 2 章 · 商业完整续篇</div>
      <div class="ch2-title">解锁第 2 章《2009 校内网相册 · 404号自习室》</div>
      <div class="ch2-teaser">
        时间跳至 <b>2009-05-14 01:42</b>：进入 2009 复古<b>校内网相册</b>，检查损坏毕业合影与隐藏 EXIF，与新好友<b>「╰☆404自习室学姐」</b>对峙，破解加密《点名册_13.enc》，触发全新震撼结局<b>【相册第 13 个人】</b>！
      </div>
      <div class="ch2-controls">
        <a class="ch2-btn-afdian" href="${AFDIAN_URL}" target="_blank" rel="noopener noreferrer">⚡ 爱发电获取解锁码</a>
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

  showSysModal(title, html) {
    $('sysModalWrap').style.zIndex = '800';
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
