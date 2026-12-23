/* ==================== SECTOR ZERO 2007 - 2007 RETRO CHINESE WEBPAGES ==================== */
window.SZPages = (function () {
  const FAVORITES = [
    { title: '锦江搜 2007 门户搜索', url: 'http://www.jinjiang-so.cn/' },
    { title: '锦江热线本地生活论坛', url: 'http://bbs.jinjiangrx.cn/' },
    { title: '数码摄影人论坛 (DPNet)', url: 'http://www.dpnet2007.cn/thread-50312' },
    { title: '锦江晚报 · 2005 社会档案', url: 'http://news.jinjiangwb.cn/archive/2005-03' },
    { title: '锦江黄页：福寿堂礼仪', url: 'http://yp.jinjiang.cn/fushoutang/' },
    { title: '星火电脑城内部工单系统', url: 'http://192.168.0.14/workorder/' },
    { title: '锦江公安经侦线索直报平台', url: 'http://jubao.jinjiang-ga.gov.cn/' }
  ];

  const SEARCH_INDEX = [
    {
      url: 'http://bbs.jinjiangrx.cn/thread-1042',
      title: '【八卦】老街那家锦江照相馆老板顾明两年前跑路，真欠赌债了？ - 锦江热线',
      snippet: '建设路64号老照相馆2005年3月19日突然拉闸停业，邻居称老板顾明为人老实，那天恰好是照相馆开业周年日……',
      keys: ['顾明', '照相馆', '锦江', '建设路', '跑路', '3月19', '0319', '失踪']
    },
    {
      url: 'http://bbs.jinjiangrx.cn/thread-1089',
      title: '【慎入】有没有人听过「福寿堂」？城西连着几个独居老人都是他们包办后事 - 锦江热线',
      snippet: '老棉纺厂宿舍和建设巷接连三位独居老人出意外，都是西门外大街118号福寿堂上门一手包办，听说还涉及高额意外险……',
      keys: ['福寿堂', '独居', '老人', '棉纺厂', '沈国安', '意外险', '殡葬', '城西']
    },
    {
      url: 'http://bbs.jinjiangrx.cn/thread-1105',
      title: '【求助】2005年3月19日凌晨老街断电，有人看见一辆面包车停在照相馆门口 - 锦江热线',
      snippet: '凌晨两点多老街总闸被人拉掉，两个穿深色雨衣的人撬开照相馆卷帘门，搬走了台式机里的东西……',
      keys: ['3月19', '断电', '面包车', '雨衣', '照相馆', '撬门', '顾明', '硬盘']
    },
    {
      url: 'http://bbs.jinjiangrx.cn/thread-1140',
      title: '【星火电脑城】B区夜班千万锁好卷帘门，最近城南有人专盯收旧盘的 - 锦江热线',
      snippet: '近期有不明身份人士在星火电脑城B区打听2005年老式80G希捷IDE硬盘，夜间值班请务必锁死防撬内插销。',
      keys: ['星火', '电脑城', 'B区', '卷帘门', '旧盘', '夜班', '保安']
    },
    {
      url: 'http://www.dpnet2007.cn/thread-50312',
      title: '请教各位老师：如何用 PS 把活人照片修成自然黑白遗照？ - 数码摄影人论坛 (暗房老顾)',
      snippet: '发帖人：暗房老顾（2005-03-13）——客户送来的老人明明还活着，却让我七天内交黑白遗照。签名档提及3月19日开业与暗部拉高曝光三倍技巧。',
      keys: ['顾明', '暗房老顾', '摄影', 'PS', '遗照', '底片', '曝光', '0319', '3月19']
    },
    {
      url: 'http://news.jinjiangwb.cn/archive/2005-03',
      title: '锦江晚报 · 2005年春季社会新闻电子归档：城西独居老人居家意外频发',
      snippet: '收录 2004年10月—2005年3月周建民、李德福、孙桂芳三起独居老人居家意外及保险理赔简讯，时间均在拍照后第七天。',
      keys: ['晚报', '新闻', '李德福', '周建民', '孙桂芳', '意外险', '理赔', '沈国安', '2005']
    },
    {
      url: 'http://yp.jinjiang.cn/fushoutang/',
      title: '锦江市福寿堂殡葬礼仪服务中心 - 2007 锦江黄页',
      snippet: '西门外大街118号，24小时长者身后事一条龙托付服务（提示：可尝试在浏览器中查看本页源代码）。',
      keys: ['福寿堂', '黄页', '殡葬', '西门外', '714', 'FS', '保单']
    },
    {
      url: 'http://192.168.0.14/workorder/',
      title: '星火电脑城 B区14号 · 内部数据恢复工单与物业供电监控',
      snippet: '查看 #20070714-09 夜间现金单登记状态及 B区14号 门外走廊弱电监控。',
      keys: ['工单', '星火', '192.168', '物业', '监控', 'B区14号']
    },
    {
      url: 'http://jubao.jinjiang-ga.gov.cn/',
      title: '锦江市公安局 · 经侦/刑侦网络线索直报平台 (2007)',
      snippet: '面向锦江市民的24小时加密涉案电子取证直报通道，受理金融骗保与刑事线索核验。',
      keys: ['公安', '报警', '经侦', '举报', '线索', '刑侦', '714', 'JJ-2005']
    }
  ];

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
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
      default:
        return {
          title: '无法显示网页 - Microsoft Internet Explorer',
          html: '<div class="web-wrap"><div class="web-box"><div class="web-box-head">HTTP 404 - 找不到网页</div><div class="web-box-body"><p>您输入的网址 <code>' + escHtml(url) + '</code> 当前无法访问或已被清理。</p><p style="margin-top:8px;"><button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">返回「锦江搜 2007」首页</button></p></div></div></div>',
          source: '<!-- HTTP 404 Not Found -->\n<html><body><h1>404 Not Found</h1></body></html>'
        };
    }
  }

  function renderHome() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="web-portal-logo">',
      '    <h1>锦江搜 2007</h1>',
      '    <span>锦江本地信息检索与生活导航 · 2007年7月14日 星期六</span>',
      '  </div>',
      '  <form class="web-search-box" id="iePortalSearchForm">',
      '    <input type="text" id="iePortalSearchInput" placeholder="输入关键词搜索锦江本地网页、论坛或新闻归档...">',
      '    <button type="submit">锦江搜索</button>',
      '  </form>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>2007年7月14日 · 本日热点新闻</span><span>锦江气象：暴雨橙色预警 22°C</span></div>',
      '    <div class="web-box-body">',
      '      <ul style="padding-left:18px; line-height:1.9;">',
      '        <li><strong>[体育]</strong> 2007 亚洲杯小组赛激战正酣，中国队明日迎战伊朗队备受球迷关注</li>',
      '        <li><strong>[本市]</strong> 锦江市气象台 22:30 升级发布暴雨橙色预警，城西低洼老街路段出现积水</li>',
      '        <li><strong>[数码]</strong> 苹果初代 iPhone 在美热销，星火电脑城水货区报价突破六千元</li>',
      '        <li><strong>[本地]</strong> 星火电脑城暑期装机潮：希捷 160G IDE 硬盘跌破 ¥410，数据恢复需求走高</li>',
      '      </ul>',
      '    </div>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>锦江常用本地网站导航</span><span>ADSL 2.0M 专线</span></div>',
      '    <div class="web-box-body">',
      '      <div class="web-dir-grid">',
      '        <div class="web-dir-card"><button class="web-link" data-nav-url="http://bbs.jinjiangrx.cn/">锦江热线 · 本地论坛</button><small>老街八卦、生活互助、电脑城版块</small></div>',
      '        <div class="web-dir-card"><button class="web-link" data-nav-url="http://www.dpnet2007.cn/thread-50312">数码摄影人论坛</button><small>暗房冲洗、胶片扫描与后期交流</small></div>',
      '        <div class="web-dir-card"><button class="web-link" data-nav-url="http://news.jinjiangwb.cn/archive/2005-03">锦江晚报 · 电子档案</button><small>2004-2007 社会新闻历史检索</small></div>',
      '        <div class="web-dir-card"><button class="web-link" data-nav-url="http://yp.jinjiang.cn/fushoutang/">锦江企业黄页目录</button><small>城西商户登记与联系电话查询</small></div>',
      '        <div class="web-dir-card"><button class="web-link" data-nav-url="http://192.168.0.14/workorder/">星火B区14号内部工单</button><small>门店接单流水与物业弱电状态</small></div>',
      '        <div class="web-dir-card"><button class="web-link" data-nav-url="http://jubao.jinjiang-ga.gov.cn/">锦江公安经侦直报网</button><small>24小时电子证据线索上报通道</small></div>',
      '      </div>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    return {
      title: '锦江搜 2007 - 锦江本地门户搜索',
      html,
      source: '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">\n<html>\n<head><title>锦江搜 2007</title></head>\n<body>\n<!-- Jinjiang Portal 2007-07-14 | No hidden entries on homepage -->\n<h1>锦江搜 2007</h1>\n</body>\n</html>'
    };
  }

  function renderSearch(query) {
    const qLower = query.toLowerCase();
    const hits = !qLower
      ? SEARCH_INDEX
      : SEARCH_INDEX.filter(function (item) {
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
      : '<p>未找到与「<strong>' + escHtml(query) + '</strong>」直接匹配的本地网页。建议尝试搜索：锦江照相馆、顾明、福寿堂、3月19、沈国安、星火电脑城、经侦。</p>';

    return {
      title: '搜索：' + (query || '全部档案') + ' - 锦江搜 2007',
      html: '<div class="web-wrap">' +
        '<form class="web-search-box" id="iePortalSearchForm">' +
        '  <input type="text" id="iePortalSearchInput" value="' + escHtml(query) + '" placeholder="重新输入关键词...">' +
        '  <button type="submit">锦江搜索</button>' +
        '  <button type="button" data-nav-url="http://www.jinjiang-so.cn/">返回首页</button>' +
        '</form>' +
        '<div class="web-box">' +
        '  <div class="web-box-head"><span>关键词「' + escHtml(query || '全部本地页面') + '」检索结果</span><span>共 ' + hits.length + ' 条</span></div>' +
        '  <div class="web-box-body">' + listHtml + '</div>' +
        '</div></div>',
      source: '<!-- Jinjiang Search Results for: ' + escHtml(query) + ' -->'
    };
  }

  function renderBbsIndex() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner">',
      '    <h2>锦江热线 · 市民生活与老街记忆论坛 (bbs.jinjiangrx.cn)</h2>',
      '    <p>注册会员 48,210 人 | 今日发帖 612 | 当前在线 319 人（暴雨夜）</p>',
      '  </div>',
      '  <div style="margin-bottom:8px;"><button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">[返回锦江搜首页]</button></div>',
      '  <table class="bbs-table">',
      '    <thead><tr><th>主题标题</th><th style="width:110px;">发帖人</th><th style="width:110px;">发布时间</th><th style="width:65px;">回复/阅</th></tr></thead>',
      '    <tbody>',
      '      <tr><td><button class="web-link" data-nav-url="http://bbs.jinjiangrx.cn/thread-1042">【八卦】老街那家锦江照相馆老板顾明两年前跑路，真欠赌债了？</button></td><td>建设路老茶客</td><td>2007-03-21</td><td>28 / 1420</td></tr>',
      '      <tr><td><button class="web-link" data-nav-url="http://bbs.jinjiangrx.cn/thread-1089">【慎入】有没有人听过「福寿堂」？城西连着几个独居老人都是他们包办后事</button></td><td>棉纺厂旧邻居</td><td>2006-11-08</td><td>41 / 2190</td></tr>',
      '      <tr><td><button class="web-link" data-nav-url="http://bbs.jinjiangrx.cn/thread-1105">【求助】2005年3月19日凌晨老街断电，有人看见一辆面包车停在照相馆门口</button></td><td>夜班出租老郑</td><td>2005-03-22</td><td>19 / 986</td></tr>',
      '      <tr><td><button class="web-link" data-nav-url="http://bbs.jinjiangrx.cn/thread-1140">【星火电脑城】B区夜班千万锁好卷帘门，最近城南有人专盯收旧盘的</button></td><td>B区装机小刘</td><td>2007-07-10</td><td>14 / 530</td></tr>',
      '    </tbody>',
      '  </table>',
      '</div>'
    ].join('');

    return {
      title: '锦江热线本地论坛 - 主题列表',
      html,
      source: '<html><head><title>锦江热线论坛</title></head><body><!-- Discuz! 5.5 锦江热线镜像 --></body></html>'
    };
  }

  function renderThread1042() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner"><h2>【八卦】老街那家锦江照相馆老板顾明两年前跑路，真欠赌债了？</h2><p>版块：老街记忆 | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">[返回帖子列表]</button></p></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>1楼 · 建设路老茶客 (IP: 218.89.14.*)</span><span>2007-03-21 20:14</span></div><div class="bbs-post-body">前两天路过建设路64号，那家老招牌“锦江老照相馆”到现在还贴着招租纸。外面传老板顾明两年前欠了高利贷连夜跑路，我怎么越想越不对劲？老顾平时烟酒不沾、赌牌都不上桌，2001年3月19号开张那天还请整条街吃喜糖，怎么会选在开业纪念日跑路？</div></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>2楼 · 隔壁裁缝铺周姨 (IP: 218.89.31.*)</span><span>2007-03-21 21:03</span></div><div class="bbs-post-body">绝对不是赌债！2005年3月18号下午我还看见顾明在店里跟一个穿黑雨衣的高个子吵架，那人像是城西殡葬铺子「福寿堂」派来的。顾明气得把一叠加急单据拍在柜台上，喊了一句“活生生的人你们也敢提前写忌日”！</div></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>3楼 · 星火老陈 (IP: 61.139.2.*)</span><span>2007-03-22 00:18</span></div><div class="bbs-post-body">我是星火电脑城修主板的。3月18号晚上快九点，顾明确实来我铺子里买了块 80G 希捷 IDE 硬盘，走的时候说“万一哪天我店关了，真话都在盘里”。他在数码摄影人论坛用“暗房老顾”发过帖，大家可以去看看：<br><button class="web-link" data-nav-url="http://www.dpnet2007.cn/thread-50312">http://www.dpnet2007.cn/thread-50312</button></div></div>',
      '</div>'
    ].join('');
    return { title: '锦江热线 - 锦江照相馆顾明失踪讨论', html, source: '<!-- Thread 1042: Gu Ming anniversary 0319 -->' };
  }

  function renderThread1089() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner"><h2>【慎入】有没有人听过「福寿堂」？城西连着几个独居老人都是他们包办后事</h2><p>版块：城西生活 | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">[返回帖子列表]</button></p></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>1楼 · 棉纺厂旧邻居 (IP: 222.209.8.*)</span><span>2006-11-08 22:40</span></div><div class="bbs-post-body">说出来挺瘆人的。前年冬天到去年年初，咱们老棉纺厂宿舍和建设巷走了三位独居老人（周大爷、李大爷、孙婆婆），全都是家里煤气漏了或者楼梯摔倒。最怪的是，人刚出事不到两小时，西门外大街118号「福寿堂」的车就停楼下了，连装裱好的12寸黑白遗照都提前备好了！</div></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>2楼 · 保险小哥不具名 (IP: 222.209.44.*)</span><span>2006-11-09 09:12</span></div><div class="bbs-post-body">业内悄悄说一句，那几位老人生前都被陌生业务员拉着签过“银发关怀高额意外险”，保单号好像都是 <code>FS-2004</code> 或 <code>FS-2005</code> 开头。当时有记者写进《锦江晚报》归档了，但没拿到内部核验单，最后不了了之。<br><button class="web-link" data-nav-url="http://news.jinjiangwb.cn/archive/2005-03">查看《锦江晚报》2005年社会新闻归档</button></div></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>3楼 · 3栋老住户 (IP: 218.89.19.*)</span><span>2006-11-09 19:50</span></div><div class="bbs-post-body">还好咱们 3栋402 的沈国安沈大爷命大！去年3月中旬也有人假装社区的来收沈大爷照片、让他签保健品单子，结果不知道为啥过了3月19号那帮人突然撤了，沈大爷至今好好的在阳台养兰花呢。</div></div>',
      '</div>'
    ].join('');
    return { title: '锦江热线 - 城西福寿堂异常讨论', html, source: '<!-- Thread 1089: Fushoutang Chengxi elders -->' };
  }

  function renderThread1105() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner"><h2>【求助】2005年3月19日凌晨老街断电，有人看见一辆面包车停在照相馆门口</h2><p>版块：老街互助 | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">[返回帖子列表]</button></p></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>1楼 · 夜班出租老郑 (IP: 218.88.12.*)</span><span>2005-03-22 03:18</span></div><div class="bbs-post-body">19号凌晨两点一刻，我跑完夜车回建设路，整条街路灯全黑了——后来供电所说是配电箱被人手动拉了闸！我借车灯看见64号锦江照相馆门口停了辆没挂后牌的面包车，两个穿黑色防水雨衣的人拿撬棍把卷帘门撬开一条缝钻进去，十分钟后拎着个黑袋子匆匆开车跑了。</div></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>2楼 · 建设路修车小马 (IP: 218.88.77.*)</span><span>2005-03-22 11:05</span></div><div class="bbs-post-body">天亮后房东去开门，说屋里没少现金，唯独暗房电脑机箱盖敞着，里面旧底片柜被翻得稀烂，老板顾明彻底失联。听说他们一直在找一块被藏起来的 80G 硬盘，但当时没翻着。</div></div>',
      '</div>'
    ].join('');
    return { title: '锦江热线 - 2005年3月19日老街断电目击', html, source: '<!-- Thread 1105: 2005-03-19 blackout witness -->' };
  }

  function renderThread1140() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner"><h2>【星火电脑城】B区夜班千万锁好卷帘门，最近城南有人专盯收旧盘的</h2><p>版块：星火电脑城 | <button class="web-link" style="color:#fff;" data-nav-url="http://bbs.jinjiangrx.cn/">[返回帖子列表]</button></p></div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>1楼 · B区装机小刘 (IP: 61.139.2.*)</span><span>2007-07-10 23:05</span></div><div class="bbs-post-body">给星火 B 区值夜班的兄弟提个醒：这礼拜连着两晚看见个穿黑雨衣的家伙在走廊晃悠，逢人就打听 14 号铺数据恢复技术好不好，问能不能从坏道里捞两年前删掉的照相馆底片。那人看着不像正经客户，大家晚上千万把卷帘门防撬插销扣死！</div></div>',
      '</div>'
    ].join('');
    return { title: '锦江热线 - 星火电脑城夜班提醒', html, source: '<!-- Thread 1140: Xinghuo B-14 warning -->' };
  }

  function renderDpnet() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner" style="background:linear-gradient(90deg,#2c3e50,#4a6572);">',
      '    <h2>数码摄影人论坛 (DPNet 2007) · 后期暗房技术交流区</h2>',
      '    <p>主题：请教各位老师：如何用 PS 把活人照片修成自然黑白遗照？客户要求太诡异了…</p>',
      '  </div>',
      '  <div class="bbs-post">',
      '    <div class="bbs-post-head"><span>楼主：暗房老顾（锦江老照相馆 · 执业修图师）</span><span>发表于 2005-03-13 01:42</span></div>',
      '    <div class="bbs-post-body">',
      '      <p>各位前辈打扰了，半夜实在睡不着，想问个行规外的怪事。</p>',
      '      <p style="margin-top:6px;">城西一家殡葬代办点近半年陆续送来四张独居老人的生活旧照，每次给高价让我加急精修成12寸黑白遗照。前三位老人都在我交片后整整七天出了意外……昨天第四单送来（单号 No.0047，沈大爷），我顺路去送样片时亲眼看见老人还好端端在阳台给花浇水！</p>',
      '      <p style="margin-top:6px;">我怀疑对方有问题，偷偷用数码相机拍下了他们压在收据下和暗房幕布里的异常证据，也用奥林巴斯录音笔录了备忘。如果这帖子以后还有同城同行看见，<strong>切记检查 RAW 底片和收据扫描件的暗部——把曝光拉高到 320% 以上，黑暗和墨渍里藏着他们不敢示人的保单号！</strong></p>',
      '      <div class="bbs-sig">—— 签名档 ——<br>锦江建设路64号老照相馆 · <strong>2001.03.19 开业</strong>（忘不了这四个数字：0319）· 暗房拉高曝光三倍，黑暗就藏不住秘密。</div>',
      '    </div>',
      '  </div>',
      '  <div class="bbs-post"><div class="bbs-post-head"><span>2楼 · 蓉城胶片客</span><span>2005-03-13 08:25</span></div><div class="bbs-post-body">楼主这事太不对劲了！这不是普通丧葬业务，赶紧留好底片原件和单据，直接报经侦或者刑侦吧！</div></div>',
      '  <div style="margin-top:8px;"><button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">[返回锦江搜首页]</button></div>',
      '</div>'
    ].join('');
    return {
      title: '数码摄影人论坛 - 暗房老顾 2005 原帖',
      html,
      source: '<!-- DPNet Thread 50312 | Author: Gu Ming | Opening Date: 0319 | Exposure Hint: >=320% -->'
    };
  }

  function renderNewsArchive() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="news-mast"><h2>锦江晚报 · 2005 社会新闻电子档案</h2><span>锦江报业集团资料室</span></div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>2005年3月21日 · 社会简讯</span><span>第 08 版</span></div>',
      '    <div class="web-box-body">',
      '      <p><strong>【城西三起独居老人居家意外引关注，保险理赔渠道遭质疑】</strong></p>',
      '      <p style="margin-top:6px;">本报讯 2004年10月至2005年1月间，我市城西老旧宿舍区接连发生三起独居长者居家意外身故事件：2004年10月18日棉纺厂旧区周建民（煤气泄漏）、2004年11月13日建设巷李德福（楼梯失足）、2005年1月22日西门外宿舍孙桂芳（服药过量）。</p>',
      '      <p style="margin-top:6px;">记者走访发现，三位长者后事均由西门外大街「福寿堂」迅速代办火化，且生前均投保了高额人身意外伤害险。有知情人士指出，三人出事时间均恰好在某老街照相馆交付黑白肖像照后<strong>整整七天</strong>。目前因缺乏直接物证，相关保险核查暂未立案。</p>',
      '      <p style="margin-top:8px; color:#666;">附注：建设路64号「锦江老照相馆」经营者顾明已于3月19日凌晨起失联，警方已作失踪人口登记。</p>',
      '    </div>',
      '  </div>',
      '  <button class="web-link" data-nav-url="http://yp.jinjiang.cn/fushoutang/">查看「福寿堂」2007 锦江黄页登记页</button> &nbsp;|&nbsp; <button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">返回首页</button>',
      '</div>'
    ].join('');
    return {
      title: '锦江晚报 · 2005 社会新闻电子档案',
      html,
      source: '<!-- Jinjiang Evening News Archive 2005-03-21 -->'
    };
  }

  function renderFushoutangYp() {
    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner" style="background:linear-gradient(90deg,#3b2e26,#635042);">',
      '    <h2>锦江市福寿堂殡葬礼仪服务中心 · 2007 锦江黄页</h2>',
      '    <p>专注城西长者身后事托付 · 24小时全城急办</p>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>工商登记基础信息</span><span>认证商户 #YP-2007-118</span></div>',
      '    <div class="web-box-body">',
      '      <p><strong>机构全称：</strong>锦江市城西福寿堂殡葬礼仪服务中心</p>',
      '      <p><strong>负责人：</strong>周德海</p>',
      '      <p><strong>营业地址：</strong>锦江区西门外大街 118 号</p>',
      '      <p><strong>业务范围：</strong>寿衣寿盒、遗像加急精修、代办火化销证、独居长者“银发关怀”保险理赔协办。</p>',
      '      <p style="margin-top:10px; color:#555; font-size:11px;">网页维护注：本页由福寿堂外包建站维护，部分内部代理对接参数已隐藏在网页 HTML 注释中，普通访客不可见。（提示：请点击浏览器顶部工具栏的<strong>【查看源代码】</strong>核查！）</p>',
      '    </div>',
      '  </div>',
      '  <button class="web-link" data-nav-url="http://www.jinjiang-so.cn/">[返回锦江搜首页]</button>',
      '</div>'
    ].join('');

    const source = [
      '<!DOCTYPE HTML PUBLIC "-//W3C//DTD HTML 4.01 Transitional//EN">',
      '<html>',
      '<head>',
      '  <meta http-equiv="Content-Type" content="text/html; charset=gb2312">',
      '  <title>锦江市福寿堂殡葬礼仪服务中心 - 2007 锦江黄页</title>',
      '</head>',
      '<body>',
      '  <!-- =============================================================== -->',
      '  <!-- 【内部后台对接注释 · 严禁对外公开】                                -->',
      '  <!-- VIP 银发意外险代理通道：保单前缀 FS-2005-xxxx                     -->',
      '  <!-- 内部委托/取盘加密核验暗号：714-FS                                 -->',
      '  <!-- 2007-07 紧急回收目标：建设路64号顾明遗留 80GB 希捷旧硬盘(ST380011A) -->',
      '  <!-- 行动指令：若星火电脑城B区14号已读出 0714 坏道，零点前必须强行收回！ -->',
      '  <!-- =============================================================== -->',
      '  <h1>锦江市福寿堂殡葬礼仪服务中心</h1>',
      '  <p>地址：锦江区西门外大街118号 | 负责人：周德海</p>',
      '</body>',
      '</html>'
    ].join('\n');

    return {
      title: '福寿堂殡葬礼仪 - 2007 锦江黄页',
      html,
      source,
      isFushoutangSource: true
    };
  }

  function renderWorkorder(state) {
    const isStorm = !!(state && state.act >= 3);
    const powerHtml = isStorm
      ? '<span style="color:#b81414; font-weight:700;">【紧急告警】23:44 B区走廊照明电路被人为拉闸！B-14 门外探头画面受强雨与遮挡干扰！</span>'
      : '<span style="color:#156e2b; font-weight:700;">正常供电（夜间应急照明开启，保安老李巡逻中）</span>';

    const html = [
      '<div class="web-wrap">',
      '  <div class="bbs-banner" style="background:linear-gradient(90deg,#1a4780,#2a6bb8);">',
      '    <h2>星火电脑城 B区14号 · 内部数据恢复工单与物业系统</h2>',
      '    <p>内网地址：http://192.168.0.14/workorder/ | 当前值班员：周沉</p>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>今日待交付工单 (#20070714-09)</span><span>状态：数据恢复中</span></div>',
      '    <div class="web-box-body">',
      '      <table class="bbs-table">',
      '        <tr><th style="width:140px;">工单编号</th><td>#20070714-09</td><th style="width:120px;">接单时间</th><td>2007-07-14 23:08</td></tr>',
      '        <tr><th>客户信息</th><td>匿名（穿黑雨衣，拒绝登记身份证）</td><th>实收现金</th><td>¥300.00（押金）</td></tr>',
      '        <tr><th>故障介质</th><td>Seagate ST380011A 80GB IDE</td><th>SMART 状态</th><td style="color:#b81818;font-weight:700;">存在人工隔离坏道</td></tr>',
      '        <tr><th>特别要求</th><td colspan="3">客户强调「2007-07-15 00:00 前必须当面交付原盘，严禁向第三方泄露内容」。</td></tr>',
      '      </table>',
      '    </div>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>B区物业供电与门外状态监测</span><span>实时同步</span></div>',
      '    <div class="web-box-body">',
      '      <p><strong>走廊电路状态：</strong>' + powerHtml + '</p>',
      '      <p style="margin-top:6px;"><strong>门禁安全操作：</strong>可在桌面打开「门店卷帘门中控」随时检查并反锁内插销。</p>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    return {
      title: '星火内部工单系统 (192.168.0.14)',
      html,
      source: '<!-- Intranet Workorder System 192.168.0.14 | Order #20070714-09 -->'
    };
  }

  function renderPolicePortal(state) {
    const s = state || { clues: {}, decryptedLedger: false, recovered0714: false, revealedOrder04: false, revealedReceipt: false, revealedShutter: false };
    const hasLedger = !!s.decryptedLedger;
    const hasPolicy = !!(s.revealedOrder04 || s.revealedReceipt);
    const has0714 = !!s.recovered0714;
    const hasAudio = !!(s.clues.audio_memo01 || s.clues.audio_memolast);

    const html = [
      '<div class="web-wrap">',
      '  <div class="gov-banner">',
      '    <h2 style="font-size:19px;">锦江市公安局 · 经侦 / 刑侦网络线索直报平台 (2007)</h2>',
      '    <p style="font-size:11px; color:#d4e4fa; margin-top:3px;">官方域名：http://jubao.jinjiang-ga.gov.cn/ | SSL 128位加密专线 | 24小时接警核验</p>',
      '  </div>',
      '  <div class="web-box">',
      '    <div class="web-box-head"><span>电子物证自动打包核验清单</span><span>提交即触发110指挥中心派警</span></div>',
      '    <div class="web-box-body">',
      '      <div class="gov-check-list">',
      '        <div class="gov-check-item ' + (hasLedger ? 'ok' : 'miss') + '">[' + (hasLedger ? '已获取' : '未解密') + '] 顾明加密台账原件（F:\\损坏扇区_加密卷\\台账与真相_加密卷.enc）</div>',
      '        <div class="gov-check-item ' + (hasPolicy ? 'ok' : 'miss') + '">[' + (hasPolicy ? '已显影' : '未显影') + '] 暗房底片 / No.0047 收据暗部提亮保单核验件</div>',
      '        <div class="gov-check-item ' + (hasAudio ? 'ok' : 'miss') + '">[' + (hasAudio ? '已监听' : '未监听') + '] 顾明奥林巴斯语音备忘录原声（MP3）</div>',
      '        <div class="gov-check-item ' + (has0714 ? 'ok' : 'miss') + '">[' + (has0714 ? '已抢救' : '未恢复') + '] 0714 坏道抢救数据与 23:04 嫌疑人门外偷拍实照</div>',
      '      </div>',
      '      <form id="policeReportForm">',
      '        <div class="gov-form-row">',
      '          <label for="govCaseCode">1. 核心涉案台账证据编号（必填，解密加密卷后获取）</label>',
      '          <input type="text" id="govCaseCode" placeholder="例如：JJ-XXXX-XXXX-XX" autocomplete="off">',
      '        </div>',
      '        <div class="gov-form-row">',
      '          <label for="govPolicyCode">2. 深层取证：暗部底片 / 收据墨渍保单核验码（选填，完整破案关键）</label>',
      '          <input type="text" id="govPolicyCode" placeholder="提亮 04 号底片或 No.0047 收据可见" autocomplete="off">',
      '        </div>',
      '        <div class="gov-form-row">',
      '          <label for="govSectorCode">3. 深层取证：坏道 0714 / 委托校验暗号（选填，完整破案关键）</label>',
      '          <input type="text" id="govSectorCode" placeholder="见收据墨渍透视或黄页源代码" autocomplete="off">',
      '        </div>',
      '        <div style="display:flex; gap:10px; align-items:center; margin-top:12px;">',
      '          <button type="submit" class="gov-submit-btn" id="btnPoliceSubmit">立即加密上传证据并请求星火B区出警</button>',
      '        </div>',
      '        <div id="govFeedback" class="gov-feedback hidden"></div>',
      '      </form>',
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    return {
      title: '锦江市公安局 · 经侦/刑侦网络线索直报平台',
      html,
      source: '<!-- Jinjiang Municipal Public Security Bureau 2007 Reporting Gateway -->'
    };
  }

  return {
    FAVORITES,
    renderPage
  };
})();
