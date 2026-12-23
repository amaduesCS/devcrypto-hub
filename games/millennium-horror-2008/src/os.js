/**
 * 《千禧异常档案：2008-11-21》 — Complete Interactive Windows XP Psychological Horror Engine
 * Authentic draggable XP windows, QQ 2008, IE6 + Baidu/Tieba/Snapshot/Source Inspector,
 * TTPlayer with animated equalizer & 03:14 tape, Recycle Bin, Encrypted Log, 3D Pipes Screensaver,
 * Real-time animated 2008 USB Webcam Horror Feed, and 3 Playable Endings!
 */

import { Audio2008 } from './audio.js';
import { DESKTOP_FILES, BAIDU_PAGES, QQ_INITIAL_HISTORY, QQ_REPLIES } from './story.js';

const $ = (id) => document.getElementById(id);

class MillenniumOS {
  constructor() {
    this.zTop = 20;
    this.stage = 0; // 0=Nostalgia, 1=Doubt, 2=Cracks, 3=Invasion(03:14), 4=Climax(Webcam)
    this.clues = { tieba: false, news: false, snapshot: false, trash: false, tape: false, log: false };
    this.qqTab = 'xiaoyu';
    this.qqStep = 0;
    this.qqBusy = false;
    this.qqMsgs = {
      xiaoyu: [...QQ_INITIAL_HISTORY.xiaoyu],
      group: [...QQ_INITIAL_HISTORY.group],
    };
    this.ieCurrentKey = null;
    this.ieHistory = [];
    this.unlockedArchive = false;
    this.pipesDone = false;
    this.videoActive = false;
    this.videoAnimId = null;
    this.eqTimer = null;
    this.endingsUnlocked = new Set(JSON.parse(localStorage.getItem('ma2008_endings') || '[]'));

    this._initWindowDrag();
    this._bindDesktop();
    this._bindApps();
    this._bindBoot();
    this.updateClock();
  }

  _bindBoot() {
    $('bootStartBtn').onclick = () => {
      $('bootOverlay').classList.add('hidden');
      Audio2008.ensure();
      Audio2008.setAmbience(0);
      Audio2008.qqOnline();
      this.openWin('winQQ');
      this.renderQQ();
      this._renderTaskbar();
      setTimeout(() => {
        Audio2008.qqMsg(false);
        this.flashTask('winQQ');
      }, 650);
    };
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
      // Cannot easily escape the cursed video call without choosing an ending!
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
    const map = [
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
    // Add one-click app shortcuts in Start Menu for mobile/trackpad convenience
    const openByKey = (key) => {
      if (key === 'qq') { this.openWin('winQQ'); this.renderQQ(); }
      else if (key === 'ie') { this.openWin('winIE'); if (!this.ieCurrentKey) this.renderBaiduHome(); }
      else if (key === 'computer') this.openExplorer('computer');
      else if (key === 'trash') this.openExplorer('trash');
      else if (key === 'readme') this.openNotepad('新建文本文档.txt', DESKTOP_FILES.readme.content);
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

    // Mobile / single-tap friendliness: Start Menu quick launch & hint notebook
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
    const items = [
      ['tieba', '在 IE 百度搜「零溪吧」查看失踪讨论帖'],
      ['news', '搜「574120983」查看林小雨寻人启事'],
      ['snapshot', '搜「零溪回乡登记」并点击【查看源代码】'],
      ['trash', '打开桌面【回收站】查看被删网吧值班记录'],
      ['tape', '打开【千千静听】播放 03:14 诡异录音'],
      ['log', '打开【我的电脑】输入密码 0314 解锁加密日志'],
    ];
    $('smClues').innerHTML = items.map(([k, txt]) =>
      `<div class="sm-clue ${this.clues[k] ? 'done' : ''}">${this.clues[k] ? '☑' : '☐'} ${txt}</div>`
    ).join('') + `<div style="margin-top:8px;color:#555;font-size:11px;">已解锁结局：${this.endingsUnlocked.size} / 3 · 双击桌面图标打开应用</div>`;
  }

  advanceStage(targetStage) {
    if (targetStage <= this.stage) return;
    this.stage = targetStage;
    const desk = $('desktop');
    desk.className = `stage-${this.stage}`;
    Audio2008.setAmbience(this.stage);
    this.updateClock();

    if (this.stage === 2) {
      // Cursed QQ nudge & garbled burst!
      desk.classList.add('glitch-flash');
      setTimeout(() => desk.classList.remove('glitch-flash'), 400);
      this.openWin('winQQ');
      this.qqTab = 'xiaoyu';
      this.shakeWin('winQQ');
      Audio2008.qqNudge();
      this.qqMsgs.xiaoyu.push({ sys: true, text: '对方给你发送了一个窗口抖动。' });
      this.qqMsgs.xiaoyu.push({ sender: 'ぺ小雨ゞ', time: '03:06:14', text: '你在查我吗？', cursed: true });
      this.renderQQ();
    } else if (this.stage === 3) {
      // Wallpaper silently turns into eerie 03:14 overcast hill with distant silhouette!
      desk.classList.add('cursed-bg');
      $('iconCursedTxt').style.display = 'block';
      Audio2008.dreadSting();
      this.qqMsgs.xiaoyu.push({ sender: 'ぺ小雨ゞ', time: '03:14:00', text: '烫烫烫烫烫烫烫烫 桌面多了一个文档，点开看看。', cursed: true });
      this.renderQQ();
      // Trigger authentic 5-second screensaver countdown once!
      if (!this.pipesDone) {
        this.pipesDone = true;
        setTimeout(() => this.triggerScreensaverCountdown(), 2400);
      }
    } else if (this.stage === 4) {
      desk.classList.add('cursed-bg');
      $('trayAdsl').classList.add('alert');
      this.openVideoCallWindow();
    }
  }

  updateClock() {
    const times = ['02:47', '02:56', '03:06', '03:14', '03:14'];
    $('trayClock').textContent = times[Math.min(this.stage, times.length - 1)];
  }

  /* ===================== APP 1: QQ 2008 ===================== */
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

    // IE6 controls
    $('ieHomeBtn').onclick = () => this.renderBaiduHome();
    $('ieGoBtn').onclick = () => this.handleIeSearch($('ieAddr').value);
    $('ieAddr').addEventListener('keydown', (e) => { if (e.key === 'Enter') this.handleIeSearch($('ieAddr').value); });
    $('ieSourceBtn').onclick = () => this.viewIeSource();
  }

  renderQQ() {
    $('qqTabXiaoyu').className = `qq-tab ${this.qqTab === 'xiaoyu' ? 'active' : ''}`;
    $('qqTabGroup').className = `qq-tab ${this.qqTab === 'group' ? 'active' : ''}`;

    const isGroup = this.qqTab === 'group';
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

    const box = $('qqMsgs');
    box.innerHTML = this.qqMsgs[this.qqTab].map((m) => {
      if (m.sys) return `<div class="qq-msg sys">${m.text}</div>`;
      return `<div class="qq-msg ${m.isMe ? 'me' : ''} ${m.cursed ? 'cursed' : ''}">
        <div class="meta">${m.sender} &nbsp; ${m.time}</div>
        <div class="txt">${m.text}</div>
      </div>`;
    }).join('');
    box.scrollTop = box.scrollHeight;

    // Render interactive reply choices
    const repBox = $('qqReplies');
    repBox.innerHTML = '';
    if (isGroup) {
      repBox.innerHTML = '<div style="font-size:11px;color:#555;">提示：切回【ぺ小雨ゞ】私聊，或打开桌面【IE 浏览器】在百度搜索群里提到的关键词。</div>';
      return;
    }
    const block = QQ_REPLIES[this.qqStep];
    if (!block || this.qqBusy) {
      repBox.innerHTML = `<div style="font-size:11px;color:#666;">${this.qqBusy ? '对方正在输入……（状态：离线）' : '请结合桌面文件、回收站、千千静听与 IE 浏览器继续调查真相。'}</div>`;
      return;
    }
    if (this.stage < block.stageReq) {
      repBox.innerHTML = `<div style="font-size:11px;color:#003399;">💡 线索提示：先打开桌面【Internet Explorer】百度搜索 <b>零溪吧</b> 或 <b>574120983</b> 查证小雨说的事。</div>`;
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
    this.qqBusy = true;
    Audio2008.keyTap();
    const nowTime = `${$('trayClock').textContent}:${String(10 + Math.floor(Math.random() * 48))}`;
    this.qqMsgs.xiaoyu.push({ sender: '夜猫', time: nowTime, text: opt.label, isMe: true });
    this.qqStep += 1;
    this.renderQQ();

    opt.replySequence.forEach((step, idx) => {
      setTimeout(() => {
        const t = `${$('trayClock').textContent}:${String(12 + idx * 7)}`;
        this.qqMsgs.xiaoyu.push({ sender: 'ぺ小雨ゞ', time: t, text: step.text, cursed: !!step.cursed });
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

  /* ===================== APP 2: IE 6.0 & BAIDU 2008 ===================== */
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
    if (!q || q.includes('baidu.com')) { this.renderBaiduHome(); return; }
    Audio2008.xpClick();

    // Direct URL or keyword match
    const matches = Object.entries(BAIDU_PAGES).filter(([, p]) =>
      p.url === q || p.keywords.some((kw) => q.toLowerCase().includes(kw.toLowerCase()) || kw.toLowerCase().includes(q.toLowerCase()))
    );

    if (matches.length === 1 && (q.startsWith('http') || matches[0][1].keywords.includes(q))) {
      this.openIePage(matches[0][0]);
      return;
    }

    this.ieCurrentKey = null;
    $('ieAddr').value = `http://www.baidu.com/s?wd=${encodeURIComponent(q)}`;
    if (!matches.length) {
      $('ieViewport').innerHTML = `
        <div style="border-bottom:1px solid #ccc;padding-bottom:6px;margin-bottom:12px;">
          <b>百度一下</b>：<input id="baiduQuery2" class="baidu-input" style="width:240px;" value="${q.replace(/"/g, '&quot;')}" />
          <button id="baiduBtn2" class="xp-btn">百度一下</button>
        </div>
        <p style="font-size:13px;">很抱歉，没有找到与 “<b>${q}</b>” 相关的网页。</p>
        <p style="font-size:12px;color:#666;margin-top:8px;">建议尝试线索词：<a href="#" data-search="零溪吧">零溪吧</a> · <a href="#" data-search="574120983">574120983</a> · <a href="#" data-search="零溪回乡登记">零溪回乡登记</a> · <a href="#" data-search="零溪网警">零溪网警</a></p>`;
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
            <div class="sr-url">${p.url} &nbsp; 2008-11-20 &nbsp; <a href="#" data-page="${k}" style="color:#666;">百度快照</a></div>
          </div>`).join('')}`;
    }
    this._wireIeLinks();
    const b2 = $('baiduBtn2');
    if (b2) b2.onclick = () => this.handleIeSearch($('baiduQuery2').value);
  }

  openIePage(key) {
    const page = BAIDU_PAGES[key];
    if (!page) return;
    this.ieCurrentKey = key;
    $('ieAddr').value = page.url;
    $('ieViewport').innerHTML = page.render();
    this._wireIeLinks();

    if (page.onVisitClue && !this.clues[page.onVisitClue]) {
      this.clues[page.onVisitClue] = true;
      if (key === 'news' || key === 'tieba') {
        if (this.stage < 1) this.advanceStage(1);
        this.renderQQ();
      }
      if (key === 'snapshot') {
        Audio2008.dreadSting();
        if (this.stage < 2) this.advanceStage(2);
      }
    }

    // Wire Police Evidence Portal submission -> TRUE ENDING!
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

  _wireIeLinks() {
    $('ieViewport').querySelectorAll('a[data-search]').forEach((a) => {
      a.onclick = (e) => { e.preventDefault(); this.handleIeSearch(a.dataset.search); };
    });
    $('ieViewport').querySelectorAll('a[data-page]').forEach((a) => {
      a.onclick = (e) => { e.preventDefault(); this.openIePage(a.dataset.page); };
    });
  }

  viewIeSource() {
    if (!this.ieCurrentKey) {
      this.openNotepad('baidu_index.htm - 源代码', '<html>\n<!-- 2008 Baidu Homepage -->\n<!-- 提示：请先打开【寻人启事】或【百度快照】页面后再点查看源代码 -->\n</html>');
      return;
    }
    const page = BAIDU_PAGES[this.ieCurrentKey];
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
    $('npTitle').textContent = '新建文本文档 (2).txt - 记事本';
    $('npText').textContent = '';
    this.openWin('winNotepad');
    const lines = DESKTOP_FILES.cursed_txt.autoTypeLines;
    let li = 0, ci = 0;
    const typeNext = () => {
      if (li >= lines.length) {
        setTimeout(() => this.advanceStage(4), 1000);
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
    if (mode === 'trash') {
      $('expTitle').textContent = '回收站';
      const item = document.createElement('div');
      item.className = 'exp-item';
      item.innerHTML = `<div style="font-size:32px;">📄</div><div style="margin-top:4px;">已删除_网吧值班记录.txt</div>`;
      item.ondblclick = item.onclick = () => {
        this.clues.trash = true;
        this.openNotepad('已删除_网吧值班记录.txt', DESKTOP_FILES.trash_note.content);
        if (this.stage < 2) this.advanceStage(2);
      };
      list.appendChild(item);
    } else {
      $('expTitle').textContent = '我的电脑 -> D:\\备份';
      const item = document.createElement('div');
      item.className = 'exp-item';
      item.innerHTML = `<div style="font-size:32px;">${this.unlockedArchive ? '📜' : '🔒'}</div><div style="margin-top:4px;">不要打开_0314.log</div>`;
      item.ondblclick = item.onclick = () => {
        if (this.unlockedArchive) {
          this.openNotepad('不要打开_0314.log', DESKTOP_FILES.locked_archive.content);
        } else {
          this.openPasswordDialog();
        }
      };
      list.appendChild(item);
    }
    this.openWin('winExplorer');
  }

  openPasswordDialog() {
    this.showSysModal('🔒 输入文件访问密码 (D:\\备份\\不要打开_0314.log)', `
      <p style="margin-bottom:8px;">该备份日志已加密。提示：那天青石巷 404 路出事的 4 位数字时间（例如 0123）。</p>
      <input id="pwdInput" type="text" maxlength="6" style="width:100%;padding:4px 6px;border:1px solid #7f9db9;font-size:13px;" placeholder="请输入 4 位数字密码..." />
      <div id="pwdErr" style="color:#b91c1c;margin-top:5px;min-height:16px;"></div>
      <div style="text-align:right;margin-top:10px;display:flex;justify-content:flex-end;gap:8px;">
        <button id="pwdOk" class="xp-btn">确定</button>
        <button id="pwdCancel" class="xp-btn">取消</button>
      </div>
    `);
    $('pwdCancel').onclick = () => this.hideSysModal();
    const check = () => {
      if (($('pwdInput').value || '').trim() === '0314') {
        this.unlockedArchive = true;
        this.clues.log = true;
        this.hideSysModal();
        this.openNotepad('不要打开_0314.log', DESKTOP_FILES.locked_archive.content);
        this.advanceStage(3);
      } else {
        Audio2008.xpError();
        $('pwdErr').textContent = '密码错误！提示：查看寻人启事、快照源代码或千千静听录音。';
      }
    };
    $('pwdOk').onclick = check;
    $('pwdInput').addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
  }

  /* ===================== APP 5: TTPLAYER (千千静听 2008) ===================== */
  renderTT() {
    const eq = $('ttEq');
    if (!eq.children.length) {
      for (let i = 0; i < 18; i++) {
        const b = document.createElement('div');
        b.className = 'tt-bar';
        eq.appendChild(b);
      }
    }
    const tracks = [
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
        });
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
    let sec = 5;
    this.showSysModal('Windows XP 屏幕保护程序', `
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="font-size:30px;">🖥️</div>
        <div>系统检测到异常闲置，将在 <b id="ssSec">5</b> 秒内自动进入屏幕保护程序…</div>
      </div>
    `);
    Audio2008.xpError();
    const timer = setInterval(() => {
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
      if (!running) return;
      steps++;
      if (steps > 42) {
        color = '#b91c1c'; // Suddenly turns blood crimson!
        $('pipesText').classList.add('reveal');
      } else if (steps % 14 === 0) {
        color = colors[Math.floor(Math.random() * colors.length)];
      }
      if (Math.random() < 0.25 || x < 40 || x > cv.width - 40 || y < 40 || y > cv.height - 40) {
        dir = dirs[Math.floor(Math.random() * dirs.length)];
        // Draw 3D spherical pipe joint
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
      Audio2008.dreadSting();
      this.advanceStage(4); // Launches the terrifying QQ Video Call!
    };
    setTimeout(() => {
      ov.addEventListener('click', exit);
      window.addEventListener('keydown', exit);
    }, 3200);
    setTimeout(exit, 5600);
  }

  /* ===================== LIVE ANIMATED 2008 USB WEBCAM HORROR FEED ===================== */
  openVideoCallWindow() {
    this.videoActive = true;
    this.openWin('winVideo');
    this.shakeWin('winVideo');
    Audio2008.videoCallRing();
    this.startWebcamCanvas();

    $('vidAcceptBtn').onclick = () => this.triggerEnding('replaced');
    $('vidRejectBtn').onclick = () => {
      Audio2008.xpError();
      this.shakeWin('winVideo');
      $('vidStatus').textContent = '⚠ 无法拒绝！远端节点已接管端口——请立刻去 IE6 搜「零溪网警」提交日志核验码，或点击右下角断开宽带！';
    };
  }

  startWebcamCanvas() {
    if (this.videoAnimId) cancelAnimationFrame(this.videoAnimId);
    const cv = $('webcamCanvas');
    const ctx = cv.getContext('2d');
    // Offscreen low-res 160x110 buffer for genuine gritty 2008 0.3MP USB webcam pixel-grain + interlacing
    const off = document.createElement('canvas');
    off.width = 160; off.height = 110;
    const ox = off.getContext('2d');
    let frame = 0;
    const draw = () => {
      frame++;
      const W = 160, H = 110;
      const harshFlicker = (Math.sin(frame * 0.31) > 0.86 || (frame % 97 > 91)) ? 0.32 : 1.0;

      // Gritty dark greenish-grey fluorescent room gradient
      const bg = ox.createRadialGradient(80, 26, 4, 80, 58, 105);
      bg.addColorStop(0, `rgb(${Math.round(44 * harshFlicker)}, ${Math.round(64 * harshFlicker)}, ${Math.round(52 * harshFlicker)})`);
      bg.addColorStop(0.55, `rgb(${Math.round(14 * harshFlicker)}, ${Math.round(22 * harshFlicker)}, ${Math.round(18 * harshFlicker)})`);
      bg.addColorStop(1, '#040605');
      ox.fillStyle = bg;
      ox.fillRect(0, 0, W, H);

      // Wet concrete corridor walls + ceiling tiles + glowing flickering fluorescent tube
      ox.fillStyle = `rgba(18, 28, 22, ${0.85 * harshFlicker})`;
      ox.beginPath(); ox.moveTo(0, 0); ox.lineTo(44, 24); ox.lineTo(44, 88); ox.lineTo(0, H); ox.closePath(); ox.fill();
      ox.beginPath(); ox.moveTo(W, 0); ox.lineTo(116, 24); ox.lineTo(116, 88); ox.lineTo(W, H); ox.closePath(); ox.fill();
      // Left-side row of dimly lit CRT computer monitors in the empty 2008 internet cafe
      for (let m = 0; m < 3; m++) {
        const mx = 6 + m * 12, my = 62 - m * 5, mw = 9 - m * 1.5, mh = 11 - m * 1.8;
        ox.fillStyle = `rgba(85, 165, 220, ${0.22 * harshFlicker})`;
        ox.fillRect(mx, my, mw, mh);
      }
      // Overhead flickering tube + volumetric glow
      ox.fillStyle = `rgba(210, 255, 232, ${0.82 * harshFlicker})`;
      ox.fillRect(62, 8, 36, 3);
      ox.fillStyle = `rgba(140, 230, 190, ${0.14 * harshFlicker})`;
      ox.beginPath(); ox.ellipse(80, 12, 42, 14, 0, 0, Math.PI * 2); ox.fill();

      // Open pitch-black back doorway with an uncanny blurred hooded figure creeping closer
      ox.fillStyle = '#020303';
      ox.fillRect(60, 28, 40, 62);
      const approach = Math.min(1, frame / 460);
      const sc = 0.65 + approach * 0.68;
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
      // Pale eerie reflection of CRT monitor light on face/eyes when close or flickering
      if (harshFlicker < 0.6 || approach > 0.52) {
        ox.fillStyle = 'rgba(215, 240, 230, 0.45)';
        ox.beginPath(); ox.ellipse(fx, fy - 14 * sc, 3.5 * sc, 4.2 * sc, 0, 0, Math.PI * 2); ox.fill();
        ox.fillStyle = '#020403';
        ox.fillRect(fx - 2.3 * sc, fy - 15 * sc, 1.4 * sc, 1.4 * sc);
        ox.fillRect(fx + 1.1 * sc, fy - 15 * sc, 1.4 * sc, 1.4 * sc);
      }

      // Authentic 2008 CMOS sensor noise + horizontal VHS tear + scanlines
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

      // Blit scaled crisp pixelated to 320x220 display + timestamp HUD
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(off, 0, 0, cv.width, cv.height);
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.font = '11px monospace';
      ctx.fillText(`REC ● 2008-11-21 03:14:${String(Math.floor(frame / 18) % 60).padStart(2, '0')}`, 8, 16);
      ctx.fillText('IP: 221.10.77.14 [极速网吧 17号机]', 8, cv.height - 8);

      this.videoAnimId = requestAnimationFrame(draw);
    };
    draw();
  }

  openBroadbandDialog() {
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

  /* ===================== 3 PLAYABLE ENDINGS ===================== */
  triggerEnding(type) {
    this.videoActive = false;
    Audio2008.stopMusic();
    if (this.videoAnimId) cancelAnimationFrame(this.videoAnimId);
    this.endingsUnlocked.add(type);
    localStorage.setItem('ma2008_endings', JSON.stringify([...this.endingsUnlocked]));

    const box = $('endBox');
    box.className = `end-box ${type === 'true' ? 'true-end' : ''}`;
    if (type === 'disconnect') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 01 / 03 · 逃避循环';
      $('endTitle').textContent = '【拔掉网线之后】';
      $('endDesc').textContent =
        '你一把扯断了电脑背后的蓝色 ADSL 网线，任务栏右下角弹出了红叉——“本地连接已断开”。\n\n' +
        '房间瞬间安静下来。你长舒了一口气。\n\n' +
        '可三秒钟后，屏幕上的记事本突然自己弹了出来，在完全没有网络的情况下，光标自动敲下了一行宋体字：\n\n' +
        '「网线拔掉了，可是你房间的门锁好了吗？」\n' +
        '（系统时钟仍停留在 2008-11-21 03:14……）\n\n' +
        '💡 真结局提示：不要只断开宽带，先用密码 0314 解锁 D:\\备份\\不要打开_0314.log，再到 IE6 搜「零溪网警」提交核验码！';
    } else if (type === 'replaced') {
      Audio2008.dreadSting();
      $('endTag').textContent = 'ENDING 02 / 03 · 身份覆盖';
      $('endTitle').textContent = '【对方已上线】';
      $('endDesc').textContent =
        '你颤抖着点下了“接受视频请求”。\n\n' +
        '绿色的雪花噪点一点点褪去，摄像头缓缓对焦——画面里既不是雾夜的 404 路站台，也不是昏暗的网吧走廊。\n\n' +
        '那是你背后熟悉的房间。画面里正对着屏幕的那个人，缓缓抬起头，对你露出了微笑。\n\n' +
        '下一秒，QQ 主面板发出清脆的“咳咳”上线提示音。\n' +
        '你的昵称变成了「ぺ小雨ゞ [574120983]」，而「夜猫」的头像，永远暗了下去。\n' +
        '——零溪镇异常归返名单 #06：状态已更新为【已回来】。';
    } else {
      Audio2008.qqOnline();
      $('endTag').textContent = 'TRUE ENDING 03 / 03 · 破局归档';
      $('endTitle').textContent = '【2008-11-22 · 天亮了】';
      $('endDesc').textContent =
        '你稳住颤抖的手，将加密日志中的核验码【LX-2008-0314-983】提交至零溪网警端口封存系统。\n\n' +
        '屏幕闪过一串刺眼的红字报错后，那个不断抖动的视频请求窗口骤然消失，QQ 聊天框里的乱码如潮水般退去。\n\n' +
        '窗外泛起鱼肚白。电脑右下角卡死许久的时钟，终于轻轻跳动了一下——\n' +
        '2008-11-21 06:02。\n\n' +
        '桌面重新变回了阳光明媚的蓝天白云绿草坪。\n' +
        '只是在贴吧零溪吧的最后一页，仍躺着一条无人回复的旧帖：\n' +
        '「谢谢你帮我把 11 月 18 号的门关上了。」';
    }
    $('endCount').textContent = `档案结局收集进度：${this.endingsUnlocked.size} / 3`;
    $('endingOverlay').classList.add('show');
    $('endReplayBtn').onclick = () => location.reload();
  }

  showSysModal(title, html) {
    $('sysModalTitle').textContent = title;
    $('sysModalBody').innerHTML = html;
    $('sysModalWrap').classList.add('show');
  }
  hideSysModal() {
    $('sysModalWrap').classList.remove('show');
  }
}

window.OS = new MillenniumOS();
