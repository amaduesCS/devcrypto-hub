/* ==================== SECTOR ZERO 2007 - BILINGUAL 2007 RETRO WEBPAGES ==================== */
window.SZPages = (function () {
  const FAVORITE_URLS = [
    'http://www.jinjiang-so.cn/',
    'http://bbs.jinjiangrx.cn/',
    'http://www.dpnet2007.cn/thread-50312',
    'http://news.jinjiangwb.cn/archive/2005-03',
    'http://yp.jinjiang.cn/fushoutang/',
    'http://192.168.0.14/workorder/',
    'http://jubao.jinjiang-ga.gov.cn/'
  ];

  // Bilingual search keywords so queries work cleanly in both Chinese & English
  const SEARCH_KEYS = [
    ['顾明', '照相馆', '锦江', '建设路', '跑路', '3月19', '0319', '失踪', 'gu ming', 'photo lab', 'jianshe', 'missing', 'debt', 'anniversary'],
    ['福寿堂', '独居', '老人', '棉纺厂', '沈国安', '意外险', '殡葬', '城西', 'fushoutang', 'elder', 'cotton mill', 'shen', 'insurance', 'funeral', 'west'],
    ['3月19', '断电', '面包车', '雨衣', '照相馆', '撬门', '顾明', '硬盘', 'blackout', 'van', 'raincoat', 'crowbar', 'hard drive', 'march 19'],
    ['星火', '电脑城', 'B区', '卷帘门', '旧盘', '夜班', '保安', 'xinghuo', 'hall b', 'shutter', 'night shift', 'security', 'b-14'],
    ['顾明', '暗房老顾', '摄影', 'PS', '遗照', '底片', '曝光', '0319', '3月19', 'darkroomgu', 'dpnet', 'photoshop', 'portrait', 'negative', 'exposure', '320%'],
    ['晚报', '新闻', '李德福', '周建民', '孙桂芳', '意外险', '理赔', '沈国安', '2005', 'evening news', 'archive', 'li defu', 'zhou jianmin', 'sun guifang', 'accident'],
    ['福寿堂', '黄页', '殡葬', '西门外', '714', 'FS', '保单', 'yellow pages', 'fushoutang', 'westgate', 'zhou dehai', 'source'],
    ['工单', '星火', '192.168', '物业', '监控', 'B区14号', 'workorder', 'intranet', 'spark', 'power', 'corridor'],
    ['公安', '报警', '经侦', '举报', '线索', '刑侦', '714', 'JJ-2005', 'police', 'psb', 'report', 'cyber-tip', 'evidence', 'fraud']
  ];

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getFavorites() {
    const labels = window.SZI18n.dict().FAVORITES;
    return FAVORITE_URLS.map(function (url, idx) {
      return { title: labels[idx] || url, url: url };
    });
  }

  function getSearchIndex() {
    const items = window.SZI18n.dict().SEARCH_INDEX;
    return items.map(function (it, idx) {
      return {
        url: it.url,
        title: it.title,
        snippet: it.snippet,
        keys: SEARCH_KEYS[idx] || []
      };
    });
  }

  function P() {
    return window.SZI18n.dict().PAGES;
  }

  function renderPage(rawUrl, state) {
    const url = (rawUrl || 'http://www.jinjiang-so.cn/').trim();

    if (url.startsWith('http://www.jinjiang-so.cn/search?q=')) {
      const q = decodeURIComponent(url.split('?q=')[1] || '').trim();
      return renderSearch(q);
    }

    switch (url) {
      case 'http://www.jinjiang-so.cn/':
        return renderHome();
      case 'http://bbs.jinjiangrx.cn/':
        return renderBbsIndex();
      case 'http://bbs.jinjiangrx.cn/thread-1042':
        return renderThread1042();
      case 'http://bbs.jinjiangrx.cn/thread-1089':
        return renderThread1089();
      case 'http://bbs.jinjiangrx.cn/thread-1105':
        return renderThread1105();
      case 'http://bbs.jinjiangrx.cn/thread-1140':
        return renderThread1140();
      case 'http://www.dpnet2007.cn/thread-50312':
        return renderDpnet();
      case 'http://news.jinjiangwb.cn/archive/2005-03':
        return renderNewsArchive();
      case 'http://yp.jinjiang.cn/fushoutang/':
        return renderFushoutangYp();
      case 'http://192.168.0.14/workorder/':
        return renderWorkorder(state);
      case 'http://jubao.jinjiang-ga.gov.cn/':
        return renderPolicePortal(state);
      default: {
        const p = P();
        return {
          title: p.notFoundTitle,
          html: '<div class="web-wrap"><div class="web-box"><div class="web-box-head">' + escHtml(p.notFoundHead) + '</div><div class="web-box-body"><p>' + escHtml(p.notFoundBody) + ' <code>' + escHtml(url) + '</code></p><p style="margin-top:8px;"><button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">' + escHtml(p.backHome) + '</button></p></div></div></div>',
          source: '<!-- HTTP 404 Not Found -->\n<html><body><h1>404 Not Found</h1></body></html>'
        };
      }
    }
  }

  function renderHome() {
    const p = P();
    const isEn = window.SZI18n.isEn();
    const dirUrls = [
      'http://bbs.jinjiangrx.cn/',
      'http://www.dpnet2007.cn/thread-50312',
      'http://news.jinjiangwb.cn/archive/2005-03',
      'http://yp.jinjiang.cn/fushoutang/',
      'http://192.168.0.14/workorder/',
      'http://jubao.jinjiang-ga.gov.cn/'
    ];
    const newsHtml = p.homeNews.map(function (ln) {
      return '<li>' + escHtml(ln) + '</li>';
    }).join('');
    const dirHtml = p.homeDirCards.map(function (card, idx) {
      return '<div class="web-dir-card"><button class="web-link" data-nav-url="' + dirUrls[idx] + '">' + escHtml(card.name) + '</button><small>' + escHtml(card.desc) + '</small></div>';
    }).join('');

    const html = [
      '<div class="web-wrap">',
      '  <div class="web-portal-logo">',
      '    <h1>' + (isEn ? 'Jinjiang-So 2007' : '锦江搜 2007') + '</h1>',
      '    <span>' + escHtml(p.homeSub) + '</span>',
      '  </div>',
      '  <form class="web-search-box" id="iePortalSearchForm">',
      '    <input type="text" id="iePortalSearchInput" placeholder="' + escHtml(p.homePlaceholder) + '">',
      '    <button type="submit">' + escHtml(p.homeBtn) + '</button>',
      '  </form>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(p.homeHotHead) + '</span><span>' + escHtml(p.homeWeather) + '</span></div>',
      '    <div class="web-box-body"><ul style="padding-left:18px; line-height:1.9;">' + newsHtml + '</ul></div>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(p.homeDirHead) + '</span><span>' + escHtml(p.homeDirSpeed) + '</span></div>',
      '    <div class="web-box-body"><div class="web-dir-grid">' + dirHtml + '</div></div>',
      '  </div>',
      '</div>'
    ].join('');

    return {
      title: p.homeTitle,
      html: html,
      source: '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">\n<html>\n<head><title>' + p.homeTitle + '</title></head>\n<body>\n<!-- Jinjiang Portal 2007-07-14 | No hidden entries on homepage -->\n<h1>Jinjiang-So 2007</h1>\n</body>\n</html>'
    };
  }

  function renderSearch(query) {
    const p = P();
    const index = getSearchIndex();
    const qLower = query.toLowerCase();
    const hits = !qLower
      ? index
      : index.filter(function (item) {
          if (item.title.toLowerCase().includes(qLower) || item.snippet.toLowerCase().includes(qLower)) return true;
          return item.keys.some(function (k) {
            return qLower.includes(k.toLowerCase()) || k.toLowerCase().includes(qLower);
          });
        });

    const listHtml = hits.length
      ? hits.map(function (h) {
          return '<div style="margin-bottom:12px; padding-bottom:10px; border-bottom:1px dashed #d4dfee;">' +
            '<div><button class="web-link" style="font-size:14px; font-weight:700;" data-nav-url="' + h.url + '">' + escHtml(h.title) + '</button></div>' +
            '<div style="font-size:12px; color:#333; margin:3px 0;">' + escHtml(h.snippet) + '</div>' +
            '<div style="font-size:11px; color:#187332;">' + escHtml(h.url) + '</div>' +
          '</div>';
        }).join('')
      : '<p>' + escHtml(p.searchEmpty) + '</p>';

    return {
      title: p.searchTitlePrefix + (query || p.searchAll) + ' - Jinjiang-So 2007',
      html: '<div class="web-wrap">' +
        '<form class="web-search-box" id="iePortalSearchForm">' +
        '  <input type="text" id="iePortalSearchInput" value="' + escHtml(query) + '" placeholder="' + escHtml(p.searchReenter) + '">' +
        '  <button type="submit">' + escHtml(p.homeBtn) + '</button>' +
        '  <button type="button" data-nav-url="http://www.jinjiang-so.cn/">' + escHtml(p.searchBack) + '</button>' +
        '</form>' +
        '<div class="web-box">' +
        '  <div class="web-box-head"><span>' + escHtml(p.searchHead) + ': ' + escHtml(query || p.searchAll) + '</span><span>' + hits.length + ' ' + escHtml(p.searchCount) + '</span></div>' +
        '  <div class="web-box-body">' + listHtml + '</div>' +
        '</div></div>',
      source: '<!-- Jinjiang Search Results for: ' + escHtml(query) + ' -->'
    };
  }

  function renderBbsIndex() {
    const p = P();
    const rowMeta = [
      { url: 'http://bbs.jinjiangrx.cn/thread-1042', date: '2007-03-21', stat: '28 / 1420' },
      { url: 'http://bbs.jinjiangrx.cn/thread-1089', date: '2006-11-08', stat: '41 / 2190' },
      { url: 'http://bbs.jinjiangrx.cn/thread-1105', date: '2005-03-22', stat: '19 / 986' },
      { url: 'http://bbs.jinjiangrx.cn/thread-1140', date: '2007-07-10', stat: '14 / 530' }
    ];
    const rowsHtml = p.bbsRows.map(function (r, idx) {
      const m = rowMeta[idx];
      return '<tr><td><button class="web-link" data-nav-url="' + m.url + '">' + escHtml(r.title) + '</button></td><td>' + escHtml(r.author) + '</td><td>' + m.date + '</td><td>' + m.stat + '</td></tr>';
    }).join('');

    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner">',
      '    <h2>' + escHtml(p.bbsBannerH) + '</h2>',
      '    <p>' + escHtml(p.bbsBannerP) + '</p>',
      '  </div>',
      '  <div style="margin-bottom:8px;"><button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">' + escHtml(p.bbsBackHome) + '</button></div>',
      '  <table class="bbs-table">',
      '    <thead><tr><th>' + escHtml(p.bbsCols[0]) + '</th><th style="width:128px;">' + escHtml(p.bbsCols[1]) + '</th><th style="width:94px;">' + escHtml(p.bbsCols[2]) + '</th><th style="width:76px;">' + escHtml(p.bbsCols[3]) + '</th></tr></thead>',
      '    <tbody>' + rowsHtml + '</tbody>',
      '  </table>',
      '</div>'
    ].join('');

    return {
      title: p.bbsTitle,
      html: html,
      source: '<html><head><title>' + p.bbsTitle + '</title></head><body><!-- Discuz! 5.5 Jinjiang Hotline BBS Mirror --></body></html>'
    };
  }

  function renderThread1042() {
    const p = P();
    const t = p.t1042;
    const times = ['2007-03-21 20:14', '2007-03-21 21:03', '2007-03-22 00:18'];
    const postsHtml = t.posts.map(function (post, idx) {
      const extraLink = idx === 2
        ? '<br><button class="web-link" data-nav-url="http://www.dpnet2007.cn/thread-50312">http://www.dpnet2007.cn/thread-50312</button>'
        : '';
      return '<div class="bbs-post"><div class="bbs-post-head"><span>' + escHtml(post.who) + '</span><span>' + times[idx] + '</span></div><div class="bbs-post-body">' + escHtml(post.body) + extraLink + '</div></div>';
    }).join('');
    const html = '<div class="web-wrap"><div class="bbs-banner"><h2>' + escHtml(p.bbsRows[0].title) + '</h2><p>' + escHtml(t.board) + ' | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">' + escHtml(p.bbsBackList) + '</button></p></div>' + postsHtml + '</div>';
    return { title: t.pageTitle, html: html, source: '<!-- Thread 1042: Gu Ming anniversary 0319 -->' };
  }

  function renderThread1089() {
    const p = P();
    const t = p.t1089;
    const times = ['2006-11-08 22:40', '2006-11-09 09:12', '2006-11-09 19:50'];
    const postsHtml = t.posts.map(function (post, idx) {
      const extraLink = idx === 1
        ? '<br><button class="web-link" data-nav-url="http://news.jinjiangwb.cn/archive/2005-03">' + escHtml(post.linkLabel) + '</button>'
        : '';
      return '<div class="bbs-post"><div class="bbs-post-head"><span>' + escHtml(post.who) + '</span><span>' + times[idx] + '</span></div><div class="bbs-post-body">' + escHtml(post.body) + extraLink + '</div></div>';
    }).join('');
    const html = '<div class="web-wrap"><div class="bbs-banner"><h2>' + escHtml(p.bbsRows[1].title) + '</h2><p>' + escHtml(t.board) + ' | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">' + escHtml(p.bbsBackList) + '</button></p></div>' + postsHtml + '</div>';
    return { title: t.pageTitle, html: html, source: '<!-- Thread 1089: Fushoutang Chengxi elders -->' };
  }

  function renderThread1105() {
    const p = P();
    const t = p.t1105;
    const times = ['2005-03-22 03:18', '2005-03-22 11:05'];
    const postsHtml = t.posts.map(function (post, idx) {
      return '<div class="bbs-post"><div class="bbs-post-head"><span>' + escHtml(post.who) + '</span><span>' + times[idx] + '</span></div><div class="bbs-post-body">' + escHtml(post.body) + '</div></div>';
    }).join('');
    const html = '<div class="web-wrap"><div class="bbs-banner"><h2>' + escHtml(p.bbsRows[2].title) + '</h2><p>' + escHtml(t.board) + ' | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">' + escHtml(p.bbsBackList) + '</button></p></div>' + postsHtml + '</div>';
    return { title: t.pageTitle, html: html, source: '<!-- Thread 1105: 2005-03-19 blackout witness -->' };
  }

  function renderThread1140() {
    const p = P();
    const t = p.t1140;
    const post = t.posts[0];
    const html = '<div class="web-wrap"><div class="bbs-banner"><h2>' + escHtml(p.bbsRows[3].title) + '</h2><p>' + escHtml(t.board) + ' | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">' + escHtml(p.bbsBackList) + '</button></p></div>' +
      '<div class="bbs-post"><div class="bbs-post-head"><span>' + escHtml(post.who) + '</span><span>2007-07-10 23:05</span></div><div class="bbs-post-body">' + escHtml(post.body) + '</div></div></div>';
    return { title: t.pageTitle, html: html, source: '<!-- Thread 1140: Xinghuo B-14 warning -->' };
  }

  function renderDpnet() {
    const p = P();
    const d = p.dpnet;
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner" style="background:linear-gradient(90deg,#2c3e50,#4a6572);">',
      '    <h2>' + escHtml(d.bannerH) + '</h2>',
      '    <p>' + escHtml(d.bannerP) + '</p>',
      '  </div>',
      '  <div class="bbs-post">',
      '    <div class="bbs-post-head"><span>' + escHtml(d.opWho) + '</span><span>' + escHtml(d.opTime) + '</span></div>',
      '    <div class="bbs-post-body">',
      '      <p>' + escHtml(d.p1) + '</p>',
      '      <p style="margin-top:6px;">' + escHtml(d.p2) + '</p>',
      '      <p style="margin-top:6px;"><strong>' + escHtml(d.p3) + '</strong></p>',
      '      <div class="bbs-sig">' + escHtml(d.sig).replace(/\n/g, '<br>') + '</div>',
      '    </div>',
      '  </div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>' + escHtml(d.r2Who) + '</span><span>2005-03-13 08:25</span></div><div class="bbs-post-body">' + escHtml(d.r2Body) + '</div></div>',
      '  <div style="margin-top:8px;"><button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">' + escHtml(p.bbsBackHome) + '</button></div>',
      '</div>'
    ].join('');
    return {
      title: d.pageTitle,
      html: html,
      source: '<!-- DPNet Thread 50312 | Author: Gu Ming | Opening Date: 0319 | Exposure Hint: >=320% -->'
    };
  }

  function renderNewsArchive() {
    const p = P();
    const n = p.news;
    const html = [
      '<div class="web-wrap">',
      '  <div class="news-mast"><h2>' + escHtml(n.mastH) + '</h2><span>' + escHtml(n.mastSub) + '</span></div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(n.headL) + '</span><span>' + escHtml(n.headR) + '</span></div>',
      '    <div class="web-box-body">',
      '      <p><strong>' + escHtml(n.headline) + '</strong></p>',
      '      <p style="margin-top:6px;">' + escHtml(n.p1) + '</p>',
      '      <p style="margin-top:6px;">' + escHtml(n.p2) + '</p>',
      '      <p style="margin-top:8px; color:#666;">' + escHtml(n.note) + '</p>',
      '    </div>',
      '  </div>',
      '  <button class="web-link" data-nav-url="http://yp.jinjiang.cn/fushoutang/">' + escHtml(n.linkYp) + '</button> &nbsp;|&nbsp; <button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">' + escHtml(p.searchBack) + '</button>',
      '</div>'
    ].join('');
    return {
      title: n.pageTitle,
      html: html,
      source: '<!-- Jinjiang Evening News Archive 2005-03-21 -->'
    };
  }

  function renderFushoutangYp() {
    const p = P();
    const y = p.yp;
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner" style="background:linear-gradient(90deg,#3b2e26,#635042);">',
      '    <h2>' + escHtml(y.bannerH) + '</h2>',
      '    <p>' + escHtml(y.bannerP) + '</p>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(y.headL) + '</span><span>' + escHtml(y.headR) + '</span></div>',
      '    <div class="web-box-body">',
      '      <p><strong>' + escHtml(y.fNameL) + '</strong>' + escHtml(y.fNameV) + '</p>',
      '      <p><strong>' + escHtml(y.fBossL) + '</strong>' + escHtml(y.fBossV) + '</p>',
      '      <p><strong>' + escHtml(y.fAddrL) + '</strong>' + escHtml(y.fAddrV) + '</p>',
      '      <p><strong>' + escHtml(y.fScopeL) + '</strong>' + escHtml(y.fScopeV) + '</p>',
      '      <p style="margin-top:10px; color:#555; font-size:11px;">' + escHtml(y.maintHint) + '</p>',
      '    </div>',
      '  </div>',
      '  <button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">' + escHtml(p.bbsBackHome) + '</button>',
      '</div>'
    ].join('');

    const source = [
      '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">',
      '<html>',
      '<head>',
      '  <meta http-equiv="Content-Type" content="text/html; charset=gb2312">',
      '  <title>' + y.pageTitle + '</title>',
      '</head>',
      '<body>'
    ].concat(y.sourceComment.map(function (ln) { return '  ' + ln; })).concat([
      '  <h1>' + y.fNameV + '</h1>',
      '  <p>' + y.fAddrL + y.fAddrV + ' | ' + y.fBossL + y.fBossV + '</p>',
      '</body>',
      '</html>'
    ]).join('\n');

    return {
      title: y.pageTitle,
      html: html,
      source: source,
      isFushoutangSource: true
    };
  }

  function renderWorkorder(state) {
    const w = P().workorder;
    const isStorm = !!(state && state.act >= 3);
    const powerHtml = isStorm
      ? '<span style="color:#b81414; font-weight:700;">' + escHtml(w.pStorm) + '</span>'
      : '<span style="color:#156e2b; font-weight:700;">' + escHtml(w.pOk) + '</span>';

    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner" style="background:linear-gradient(90deg,#1a4780,#2a6bb8);">',
      '    <h2>' + escHtml(w.bannerH) + '</h2>',
      '    <p>' + escHtml(w.bannerP) + '</p>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(w.headL) + '</span><span>' + escHtml(w.headR) + '</span></div>',
      '    <div class="web-box-body">',
      '      <table class="bbs-table">',
      '        <tr><th style="width:140px;">' + escHtml(w.kOrder) + '</th><td>#20070714-09</td><th style="width:120px;">' + escHtml(w.kTime) + '</th><td>2007-07-14 23:08</td></tr>',
      '        <tr><th>' + escHtml(w.kClient) + '</th><td>' + escHtml(w.vClient) + '</td><th>' + escHtml(w.kCash) + '</th><td>' + escHtml(w.vCash) + '</td></tr>',
      '        <tr><th>' + escHtml(w.kMedia) + '</th><td>Seagate ST380011A 80GB IDE</td><th>' + escHtml(w.kSmart) + '</th><td style="color:#b81818;font-weight:700;">' + escHtml(w.vSmart) + '</td></tr>',
      '        <tr><th>' + escHtml(w.kReq) + '</th><td colspan="3">' + escHtml(w.vReq) + '</td></tr>',
      '      </table>',
      '    </div>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(w.pHeadL) + '</span><span>' + escHtml(w.pHeadR) + '</span></div>',
      '    <div class="web-box-body">',
      '      <p><strong>' + escHtml(w.pLabel) + '</strong>' + powerHtml + '</p>',
      '      <p style="margin-top:6px;"><strong>' + escHtml(w.pNoteL) + '</strong>' + escHtml(w.pNoteV) + '</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    return {
      title: w.pageTitle,
      html: html,
      source: '<!-- Intranet Workorder System 192.168.0.14 | Order #20070714-09 -->'
    };
  }

  function renderPolicePortal(state) {
    const g = P().police;
    const s = state || { clues: {}, decryptedLedger: false, recovered0714: false, revealedOrder04: false, revealedReceipt: false, revealedShutter: false };
    const hasLedger = !!s.decryptedLedger;
    const hasPolicy = !!(s.revealedOrder04 || s.revealedReceipt);
    const has0714 = !!s.recovered0714;
    const hasAudio = !!(s.clues.audio_memo01 || s.clues.audio_memolast);

    const html = [
      '<div class="web-wrap">',
      '  <div class="gov-banner">',
      '    <h2 style="font-size:19px;">' + escHtml(g.bannerH) + '</h2>',
      '    <p style="font-size:11px; color:#d4e4fa; margin-top:3px;">' + escHtml(g.bannerP) + '</p>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>' + escHtml(g.headL) + '</span><span>' + escHtml(g.headR) + '</span></div>',
      '    <div class="web-box-body">',
      '      <div class="gov-check-list">',
      '        <div class="gov-check-item ' + (hasLedger ? 'ok' : 'miss') + '">[' + escHtml(hasLedger ? g.stOkLedger : g.stMissLedger) + '] ' + escHtml(g.itemLedger) + '</div>',
      '        <div class="gov-check-item ' + (hasPolicy ? 'ok' : 'miss') + '">[' + escHtml(hasPolicy ? g.stOkPolicy : g.stMissPolicy) + '] ' + escHtml(g.itemPolicy) + '</div>',
      '        <div class="gov-check-item ' + (hasAudio ? 'ok' : 'miss') + '">[' + escHtml(hasAudio ? g.stOkAudio : g.stMissAudio) + '] ' + escHtml(g.itemAudio) + '</div>',
      '        <div class="gov-check-item ' + (has0714 ? 'ok' : 'miss') + '">[' + escHtml(has0714 ? g.stOk0714 : g.stMiss0714) + '] ' + escHtml(g.item0714) + '</div>',
      '      </div>',
      '      <form id="policeReportForm">',
      '        <div class="gov-form-row">',
      '          <label for="govCaseCode">' + escHtml(g.lblCase) + '</label>',
      '          <input type="text" id="govCaseCode" placeholder="' + escHtml(g.phCase) + '" autocomplete="off">',
      '        </div>',
      '        <div class="gov-form-row">',
      '          <label for="govPolicyCode">' + escHtml(g.lblPolicy) + '</label>',
      '          <input type="text" id="govPolicyCode" placeholder="' + escHtml(g.phPolicy) + '" autocomplete="off">',
      '        </div>',
      '        <div class="gov-form-row">',
      '          <label for="govSectorCode">' + escHtml(g.lblSector) + '</label>',
      '          <input type="text" id="govSectorCode" placeholder="' + escHtml(g.phSector) + '" autocomplete="off">',
      '        </div>',
      '        <div style="display:flex; gap:10px; align-items:center; margin-top:12px;">',
      '          <button type="submit" class="gov-submit-btn" id="btnPoliceSubmit">' + escHtml(g.submitBtn) + '</button>',
      '        </div>',
      '        <div id="govFeedback" class="gov-feedback hidden"></div>',
      '      </form>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    return {
      title: g.pageTitle,
      html: html,
      source: '<!-- Jinjiang Municipal Public Security Bureau 2007 Reporting Gateway -->'
    };
  }

  return {
    get FAVORITES() { return getFavorites(); },
    getFavorites,
    renderPage
  };
})();
