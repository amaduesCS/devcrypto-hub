/**
 * 《千禧异常档案》v3.0 — IE 6.0 全套 2008 / 2009 复古网页引擎
 * 包含：
 *   Chapter 1 (12+ 独立页面):
 *     1. 百度首页 (2008 复古无剧透热搜: 2008北京奥运回顾 / 神舟七号 / QQ飞车 / 零溪吧)
 *     2. 百度贴吧 · 零溪吧 (论坛主题列表页) + 4 篇完整可点击贴子
 *     3. 百度知道 (凌晨三点QQ离线好友发“烫烫烫”怎么回事？)
 *     4. 零溪地方新闻网 (林小雨寻人启事)
 *     5. 林小雨的 QQ 空间 (Qzone 2008: 主页 / 日志含 1019 加密日记 / 相册 / 留言板 / 个人档 + 动态最近访客)
 *     6. 极速网吧局域网内部公告页 (192.168.1.1/netcafe/)
 *     7. 百度快照 · 零溪镇异常归返登记表 (隐藏 HTML 注释)
 *     8. 零溪县网安异常上报与端口封存平台 (支持普通真结局 + 深度取证隐藏真结局)
 *     9. 2008 复古彩蛋资讯页 (奥运回顾 / 神舟七号 / QQ飞车)
 *   Chapter 2:
 *     - 2009 校内网相册 (含 EXIF 与图片查看器暗部增强联动) / 零溪大学 BBS / 林小雨注销主页
 */

export const CH1_FAVORITES = [
  { label: '百度首页 (www.baidu.com)', page: 'baidu_home' },
  { label: '百度贴吧 · 零溪吧', page: 'tieba_board' },
  { label: '极速网吧局域网内部页', page: 'netcafe_lan' },
  { label: '林小雨的 QQ 空间 (574120983)', page: 'qzone_xiaoyu' },
];

export const CH2_FAVORITES = [
  { label: '校内网 · 404号自习室相册', page: 'xiaonei_album' },
  { label: '零溪大学校园网 BBS', page: 'campus_bbs' },
  { label: '林小雨校内主页 (已注销快照)', page: 'xiaonei_profile' },
];

export const CH1_PAGES = {
  baidu_home: {
    url: 'http://www.baidu.com/',
    title: '百度一下，你就知道',
    keywords: ['baidu', '百度', '首页'],
    snippet: '全球最大的中文搜索引擎，2008 百度一下，你就知道。',
    sourceComment: '<!-- Baidu 2008 Static Index | 提示：从 QQ 好友对话、贴吧帖子、QQ空间与本地电脑文件中发现真正要搜索的线索词 -->',
    render: () => `
      <div class="baidu-home">
        <div class="baidu-tabs">
          <a href="#" data-search="2008北京奥运回顾">新 闻</a>
          <b>网 页</b>
          <a href="#" data-page="tieba_board">贴 吧</a>
          <a href="#" data-page="zhidao_garble">知 道</a>
          <a href="#" data-search="QQ飞车">MP3</a>
          <a href="#" data-search="神舟七号">图 片</a>
        </div>
        <div class="baidu-logo">Bai<span>度</span></div>
        <div class="baidu-search-row">
          <input id="baiduQuery" class="baidu-input" type="text" placeholder="输入关键词或网址进行搜索" />
          <button id="baiduBtn" class="xp-btn" style="height:26px;">百度一下</button>
        </div>
        <div class="baidu-hints">
          今日热搜词：
          <a href="#" data-page="retro_olympics">2008北京奥运回顾</a>
          <a href="#" data-page="retro_shenzhou7">神舟七号</a>
          <a href="#" data-page="retro_qqspeed">QQ飞车</a>
          <a href="#" data-page="tieba_board">零溪吧</a>
        </div>
        <div class="baidu-sublinks">
          <a href="#" data-page="netcafe_lan">极速网吧局域网导航</a> &nbsp;|&nbsp;
          <a href="#" data-page="zhidao_garble">百度知道·电脑故障专区</a>
        </div>
        <div style="margin-top:44px;font-size:11px;color:#777;">(C)2008 Baidu &nbsp; 京ICP证030173号 &nbsp; 使用百度前必读</div>
      </div>
    `,
  },

  tieba_board: {
    url: 'http://tieba.baidu.com/f?kw=%C1%E3%CF%AA',
    title: '零溪吧_百度贴吧',
    keywords: ['零溪', '零溪吧', '贴吧', '404', '青石巷', '失踪'],
    snippet: '零溪吧 主题数：312 贴子数：4067 —— 欢迎来到零溪镇本地贴吧，讨论青石巷 404 路、极速网吧、镇上大小新鲜事。',
    sourceComment: '<!-- 百度贴吧 · 零溪吧主题列表 (2008-11-21) | 点进各篇帖子查看镇民讨论与隐藏链接 -->',
    onVisitClue: 'tieba',
    render: () => `
      <div class="tb-hdr">
        <div><b>百度贴吧 · 零溪吧</b> <span style="color:#666;font-size:11px;">零溪镇本地交流区</span></div>
        <span>主题数：312 &nbsp; 贴子数：4067</span>
      </div>
      <div class="tb-notice">
        <b>本吧公告：</b>近期镇上夜间多雾，请晚归居民切勿在青石巷旧站台长时间逗留；严禁散发未经证实的怪谈链接，违者删帖封 IP。
      </div>
      <table class="tb-board-tbl">
        <thead>
          <tr><th style="width:52px;">回复</th><th>主题标题</th><th style="width:105px;">发帖人</th><th style="width:92px;">最后更新</th></tr>
        </thead>
        <tbody>
          <tr>
            <td class="tb-cnt">184</td>
            <td><span class="tb-tag hot">热</span> <a href="#" data-page="tieba_t1">【求助】零溪镇最近怎么了 好几个人不见了（随时可能被删）</a></td>
            <td>零溪小妖精</td>
            <td>11-21 03:14</td>
          </tr>
          <tr>
            <td class="tb-cnt">67</td>
            <td><span class="tb-tag">精</span> <a href="#" data-page="tieba_t2">【亲历】极速网吧17号机半夜三点自己蓝屏了</a></td>
            <td>通宵小王</td>
            <td>11-20 22:19</td>
          </tr>
          <tr>
            <td class="tb-cnt">142</td>
            <td><span class="tb-tag">精</span> <a href="#" data-page="tieba_t3">【老司机讲述】青石巷404路末班车为什么2006年就改道了</a></td>
            <td>老公交赵师傅</td>
            <td>11-20 19:05</td>
          </tr>
          <tr class="tb-urgent-row">
            <td class="tb-cnt">9</td>
            <td><span class="tb-tag warn">急</span> <a href="#" data-page="tieba_t4">【求救】千万别点百度快照里的那个登记表！——发帖人：陈志</a></td>
            <td>陈志_晚报</td>
            <td>11-20 03:12</td>
          </tr>
          <tr>
            <td class="tb-cnt">23</td>
            <td><a href="#" data-page="retro_qqspeed">极速网吧周末 QQ 飞车友谊赛报名贴（第一名送 20 Q币）</a></td>
            <td>╰☆网吧战神</td>
            <td>11-18 16:40</td>
          </tr>
        </tbody>
      </table>
      <div style="margin-top:10px;font-size:11px;color:#666;">
        贴吧快捷入口：<a href="#" data-page="baidu_home">返回百度首页</a> &nbsp;|&nbsp; <a href="#" data-page="zhidao_garble">百度知道：QQ离线发乱码求助</a>
      </div>
    `,
  },

  tieba_t1: {
    url: 'http://tieba.baidu.com/f?kz=518102395',
    title: '【求助】零溪镇最近怎么了 好几个人不见了_零溪吧_百度贴吧',
    keywords: ['求助', '零溪小妖精', '不见了'],
    snippet: '零溪小妖精：我们青石巷这边这个月已经不见 4 个人了，最后一个是 11 月 18 号凌晨失联的林小雨……',
    sourceComment: '<!-- 零溪吧缓存 2008-11-20 | 帖子提到 574120983 与 零溪回乡登记 -->',
    onVisitClue: 'tieba',
    render: () => `
      <div class="tb-hdr"><b>百度贴吧 · 零溪吧</b> <a href="#" data-page="tieba_board">&lt;&lt; 返回零溪吧主题列表</a></div>
      <div class="tb-title">【求助】零溪镇最近怎么了 好几个人不见了（随时可能被删）</div>
      <div class="tb-post">
        <div class="tb-user"><b>零溪小妖精</b><br><span class="ip">1楼 · 2008-11-19 23:18<br>IP: 222.183.53.*</span></div>
        <div class="tb-body">如题，不是造谣！我们青石巷这边这个月已经不见 4 个人了，最后一个是 11 月 18 号凌晨失联的，叫 <b>林小雨</b>，QQ 号是 <a href="#" data-search="574120983">574120983</a>（她空间是 <a href="#" data-page="qzone_xiaoyu">574120983.qzone.qq.com</a>）。最邪门的是她失踪后，她 QQ 灰着头像半夜还给同学发乱码！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>二锅头小法</b><br><span class="ip">2楼 (沙发) · 2008-11-19 23:24<br>IP: 221.10.77.*</span></div>
        <div class="tb-body">沙发。别瞎传了，是不是盗号木马啊？我昨天半夜在极速网吧通宵也收到一堆“烫烫烫”和“锟斤拷”，在 <a href="#" data-page="zhidao_garble">百度知道</a> 问了也没人说清。</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>青石老张</b><br><span class="ip">3楼 · 2008-11-20 00:41<br>IP: 222.183.51.*</span></div>
        <div class="tb-body">根本不是木马！前天镇上不知谁挂了个 <a href="#" data-search="零溪回乡登记">零溪回乡登记</a> 的表，我点进去看了一眼差点吓尿——失踪的那几个人名字全在上面，后面状态栏写着“已回来”，还有一个写着<b>“正在回来”</b>！原网页刚才 404 了，只能搜百度快照看！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>匿名用户</b><br><span class="ip">4楼 · 2008-11-21 03:14<br>IP: 127.0.0.1</span></div>
        <div class="tb-body" style="color:#990000;font-weight:bold;">别再往下翻了。你在极速网吧 17 号机坐着，对吗？</div>
      </div>
    `,
  },

  tieba_t2: {
    url: 'http://tieba.baidu.com/f?kz=518104118',
    title: '【亲历】极速网吧17号机半夜三点自己蓝屏了_零溪吧_百度贴吧',
    keywords: ['17号机', '极速网吧', '蓝屏'],
    snippet: '通宵小王：前天凌晨三点多我在极速网吧打澄海3C，隔壁 17 号机突然滴的一声蓝屏了，机主脸色发白就冲出去了……',
    sourceComment: '<!-- 零溪吧缓存 | 极速网吧 17 号机线索：回收站与 E 盘监控截图 -->',
    onVisitClue: 'tieba',
    render: () => `
      <div class="tb-hdr"><b>百度贴吧 · 零溪吧</b> <a href="#" data-page="tieba_board">&lt;&lt; 返回零溪吧主题列表</a></div>
      <div class="tb-title">【亲历】极速网吧17号机半夜三点自己蓝屏了</div>
      <div class="tb-post">
        <div class="tb-user"><b>通宵小王</b><br><span class="ip">1楼 · 2008-11-19 14:12<br>IP: 221.10.77.*</span></div>
        <div class="tb-body">前天（11月18号）凌晨三点十四分，我在青石巷口 <a href="#" data-page="netcafe_lan">极速网吧</a> 打魔兽，坐 17 号机那个哥们好像戴着耳机听语音，突然转头往漆黑的后门玻璃那看了一眼，整个人跟见了鬼一样狂点鼠标删文件！下一秒 17 号机就蓝屏了，代码好像是 0x00000314。</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>极速老网管</b><br><span class="ip">2楼 · 2008-11-19 16:08<br>IP: 221.10.77.*</span></div>
        <div class="tb-body">别乱传影响生意啊！那天后门根本锁着没人进来。不过老板确实让我把那天的值班抄录删了，还有位晚报的陈记者来把 CAM-02 监控帧拷进了 U 盘里，说那张图太暗得拉高曝光才能看清后门外面。</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>╰☆网吧战神</b><br><span class="ip">3楼 · 2008-11-20 22:19<br>IP: 221.10.77.*</span></div>
        <div class="tb-body">17 号机那是我哥们夜猫！他那天跑得太急，估计删掉的文档都还躺在【回收站】里没清空呢。陈记者的 U 盘前台也帮他插电脑 E 盘上了。</div>
      </div>
    `,
  },

  tieba_t3: {
    url: 'http://tieba.baidu.com/f?kz=518098404',
    title: '【老司机讲述】青石巷404路末班车为什么2006年就改道了_零溪吧_百度贴吧',
    keywords: ['404路', '末班车', '改道', '老司机'],
    snippet: '老公交赵师傅：别再问半夜三点青石巷有没有 404 路车了，那趟夜班线早在 2006 年秋天就停运了！',
    sourceComment: '<!-- 零溪镇地方档案 | 404 路末班车已于 2006 年停运，任何 03:14 停靠在站台的空车皆属异常 -->',
    onVisitClue: 'tieba',
    render: () => `
      <div class="tb-hdr"><b>百度贴吧 · 零溪吧</b> <a href="#" data-page="tieba_board">&lt;&lt; 返回零溪吧主题列表</a></div>
      <div class="tb-title">【老司机讲述】青石巷404路末班车为什么2006年就改道了</div>
      <div class="tb-post">
        <div class="tb-user"><b>老公交赵师傅</b><br><span class="ip">1楼 · 2008-11-19 20:15<br>IP: 222.183.48.*</span></div>
        <div class="tb-body">我在零溪公交开了十几年车，看见贴吧都在议论 404 路，实在忍不住出来说一句。<br><br>
        青石巷老站台那条 404 路夜班线，早在 <b>2006 年 11 月 18 日</b> 就因为旧石桥大雾塌方彻底停运改道了！现在每天晚上 10 点半之后，青石巷根本不可能有公交车经过。</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>老公交赵师傅</b><br><span class="ip">2楼 · 2008-11-19 20:22<br>IP: 222.183.48.*</span></div>
        <div class="tb-body">可这半个月有好几个夜班小年轻说，凌晨 <b>03:14</b> 在雾里看见一辆老式蓝白铁皮 404 停在站牌下，灯箱是暗的，车厢里空无一人，驾驶座的人一直低着头不回头。记住老赵一句话：<b>不管多冷多晚，看见 03:14 的 404 路千万别上车，也别对着灯箱玻璃看！</b></div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>青石巷住户</b><br><span class="ip">3楼 · 2008-11-20 19:05<br>IP: 222.183.53.*</span></div>
        <div class="tb-body">听说林小雨出事那天晚上拍过一张站台照片，灯箱黑漆漆的看不清，但我听人说把照片暗部亮度调到最大，玻璃里面……不说了，瘆得慌。</div>
      </div>
    `,
  },

  tieba_t4: {
    url: 'http://tieba.baidu.com/f?kz=518109901',
    title: '【求救】千万别点百度快照里的那个登记表！——发帖人：陈志_零溪吧_百度贴吧',
    keywords: ['求救', '陈志', '千万别点'],
    snippet: '陈志_晚报：我是零溪晚报编辑陈志，我查了《零溪回乡登记表》的域名归属，那根本不是政府服务器……',
    sourceComment: '<!-- 发帖人陈志已于 2008-11-20 03:14 后失联 | 他的 U 盘留在极速网吧 17 号机 E: 盘 -->',
    onVisitClue: 'tieba',
    render: () => `
      <div class="tb-hdr"><b>百度贴吧 · 零溪吧</b> <a href="#" data-page="tieba_board">&lt;&lt; 返回零溪吧主题列表</a></div>
      <div class="tb-title" style="color:#990000;">【求救】千万别点百度快照里的那个登记表！——发帖人：陈志</div>
      <div class="tb-post">
        <div class="tb-user"><b>陈志_晚报</b><br><span class="ip">1楼 · 2008-11-20 03:09<br>IP: 222.183.51.*</span></div>
        <div class="tb-body">各位零溪吧网友，我是零溪晚报的记者陈志。发完这条帖我可能就要出事了，请看到的人务必保存证据！<br><br>
        我刚才反查了 <a href="#" data-search="零溪回乡登记">零溪回乡登记</a> 那张表的快照源代码，那根本不是镇政府建的网页！它的回传端口指向本地 <b>404</b> 进程，每当有人点进快照看到自己或熟人的名字，离线 QQ 就会绕过拨号发起视频连接！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>陈志_晚报</b><br><span class="ip">2楼 · 2008-11-20 03:12<br>IP: 222.183.51.*</span></div>
        <div class="tb-body">我已经把所有监控截图和语音备忘放进 U 盘留在青石巷极速网吧了。如果你正在用 17 号机，立刻打开 <b>我的电脑 E 盘</b>，并用 <b>cmd.exe</b> 检查 <code>netstat -ano</code>！另外，我在那张百度快照的 HTML 源代码里留了应急注释，点 IE 工具栏的<b>「查看源代码」</b>就能看到！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>系统提示</b><br><span class="ip">2008-11-20 03:14</span></div>
        <div class="tb-body" style="color:#777;font-style:italic;">该用户（陈志_晚报）已离线。如掌握异常网络入侵证据，请立刻访问 <a href="#" data-search="零溪网警">零溪网警异常上报通道</a>。</div>
      </div>
    `,
  },

  zhidao_garble: {
    url: 'http://zhidao.baidu.com/question/7630314.html',
    title: '凌晨三点QQ离线好友给我发“烫烫烫”和乱码怎么回事？_百度知道',
    keywords: ['百度知道', '知道', '烫烫烫', '锟斤拷', '乱码', '离线'],
    snippet: '悬赏分：20 - 解决时间：2008-11-20 01:18 —— 提问者：零溪熬夜党。半夜 QQ 灰头像好友不停发烫烫烫和錦贱縒閹鵑啾……',
    sourceComment: '<!-- 百度知道技术解答 | 提示：运行 cmd.exe -> netstat -ano 可查看 404 异常建立连接 -->',
    render: () => `
      <div class="zd-hdr"><b>百度知道</b> &gt; 电脑/网络 &gt; 操作系统/系统故障</div>
      <div class="zd-qbox">
        <div class="zd-qtitle">凌晨三点 QQ 离线好友给我发“烫烫烫”和“锟斤拷”乱码怎么回事？</div>
        <div class="zd-meta">悬赏分：20 &nbsp;|&nbsp; 提问者：零溪熬夜党 &nbsp;|&nbsp; 2008-11-19 23:51</div>
        <p style="margin-top:8px;font-size:12px;">如题！我用 Windows XP 挂着腾讯 QQ 2008，明明好友头像是灰的，状态栏还写着“对方已离线”，但对话框里每隔几秒就自己跳出一堆“烫烫烫烫烫”和“錦贱縒閹鵑啾”，还给我发窗口抖动和视频邀请，是不是中木马了？怎么查？</p>
      </div>
      <div class="zd-abox">
        <div class="zd-atitle">最佳答案 <span style="font-weight:normal;font-size:11px;color:#666;">回答者：网安老鸟_2008 · 2008-11-20 01:18</span></div>
        <p style="font-size:12px;line-height:1.7;">1. <b>“烫烫烫”</b> 在 Windows 调试内存里对应十六进制 <code>0xCCCC</code>（未初始化的栈内存）；<b>“锟斤拷”</b> 则是 UTF-8 与 GBK 编码互相错位产生的字符。普通盗号木马不会在<b>对方完全离线</b>时持续往本地回环端口写这种内存残片。<br><br>
        2. 如果怀疑本地被某个异常进程挂起连接，最直接的排查方式是：打开<b>【开始】→【命令提示符 (cmd.exe)】</b>，输入：<br>
        <code style="background:#eef2f7;padding:2px 6px;border:1px solid #cbd5e1;">netstat -ano</code><br>
        查看有没有异常的 <code>ESTABLISHED</code> 远程地址（特别是端口号包含 314 或 404 的进程），记录下最后一列的 <b>PID</b> 进程号，并向当地 <a href="#" data-search="零溪网警">网安部门上报封存</a>。<br><br>
        3. <b>切记：</b>如果离线账号突然主动弹视频窗口，千万不要点“接受视频邀请”！</p>
      </div>
      <div style="margin-top:10px;font-size:11px;"><a href="#" data-page="baidu_home">返回百度首页</a> &nbsp;|&nbsp; <a href="#" data-page="tieba_board">前往零溪吧查看相关讨论</a></div>
    `,
  },

  news_zhaoren: {
    url: 'http://news.xinlang.com.cn.lingxi-xian.net/zhaoren/574120983.html',
    title: '急寻！零溪镇19岁女学生林小雨于11月18日凌晨失联 - 零溪地方新闻网',
    keywords: ['574120983', '林小雨', '小雨', '寻人', '寻人启事', 'zhaoren'],
    snippet: '零溪县地方新闻 2008-11-19 09:30 —— 11月18日凌晨3时14分许，青石巷居民林小雨（常用QQ：574120983）在404路终点站失去联系，家属万分焦急……',
    sourceComment: '<!-- 档案备注：失踪时间 2008-11-18 03:14 | 加密备份密码对应出事时刻 | 请勿回应来自 574120983 的离线视频请求 -->',
    onVisitClue: 'news',
    render: () => `
      <div class="news-hdr"><b>零溪地方新闻网</b> &gt; 社会民生 &gt; 寻人启事 <span style="float:right;color:#666;">2008年11月19日 09:30</span></div>
      <h2 class="news-h1">急寻！零溪镇青石巷19岁女孩林小雨18日凌晨失联</h2>
      <div class="news-meta">来源：零溪晚报 &nbsp;|&nbsp; 编辑：陈志 &nbsp;|&nbsp; 点击：17,137</div>
      <div class="news-photo">
        <img src="assets/news-busstop.jpg" alt="2008年11月零溪镇404路终点站" />
        <div class="cap">图：2008年11月18日凌晨，林小雨最后被目击的青石巷 404 路终点站</div>
      </div>
      <p class="news-p">本报讯：2008年11月18日凌晨 <b>03:14</b> 许，我镇青石巷居民 <b>林小雨</b>（女，19岁，网名“<b>ぺ小雨ゞ</b>”，QQ号：<b>574120983</b>）自青石巷前往 404 路站台后彻底失联，手机处于关机状态。</p>
      <p class="news-p">据其同学与家属反映，林小雨失联前最后更新了个人 <a href="#" data-page="qzone_xiaoyu">QQ 空间 (574120983.qzone.qq.com)</a>，至今已失联超过 <b>72 小时</b>，其本人不可能使用电脑上网。如网友近期收到该 QQ 号在<b>离线状态下发送的乱码、暗照或视频请求</b>，切勿轻信或接通，请整理电脑异常日志并联系 <a href="#" data-search="零溪网警">零溪网警异常上报通道</a>。</p>
      <p class="news-p" style="color:#666;font-size:11px;">相关链接：<a href="#" data-page="qzone_xiaoyu">林小雨的 QQ 空间</a> &nbsp;|&nbsp; <a href="#" data-search="零溪回乡登记">零溪镇异常归返名单（百度快照）</a> &nbsp;|&nbsp; <a href="#" data-page="tieba_board">百度贴吧·零溪吧</a></p>
    `,
  },

  qzone_xiaoyu: {
    url: 'http://574120983.qzone.qq.com/',
    title: 'ぺ小雨ゞ の 记忆碎片 - QQ空间 (2008)',
    keywords: ['qzone', 'qq空间', '空间', '574120983.qzone.qq.com', '日记', '日志'],
    snippet: '欢迎来到 ぺ小雨ゞ [574120983] 的 2008 QQ空间 —— 主页 / 日志 / 相册 / 留言板 / 个人档。',
    sourceComment: '<!-- Qzone 2008 Cached Profile | 提示：查看【个人档】或【相册】确认小雨生日，以解锁加密私密日志 -->',
    isCustomRenderer: 'qzone',
  },

  netcafe_lan: {
    url: 'http://192.168.1.1/netcafe/',
    title: '极速网吧局域网内部公告页 - 17号机客户端',
    keywords: ['192.168.1.1', '极速网吧', '网吧内网', '内网', '失物招领'],
    snippet: '极速网吧（青石巷口）局域网首页 —— 上机资费 2元/小时，通宵 8元，17号机异常日志与前台失物招领公告。',
    sourceComment: '<!-- 极速网吧局域网页面 | 11月19日陈志记者遗留 U 盘已接入本机 E: 盘 -->',
    render: () => `
      <div class="nc-banner">
        <div style="font-size:17px;font-weight:bold;letter-spacing:2px;">极速网吧 · 青石巷旗舰店 局域网大厅</div>
        <div style="font-size:11px;opacity:0.9;">光纤独享 10M &nbsp;|&nbsp; 普通区 2元/小时 &nbsp;|&nbsp; 包夜 23:00-07:00 仅需 8元 &nbsp;|&nbsp; 禁止未成年人入内</div>
      </div>
      <div class="nc-notice">
        <div style="font-weight:bold;color:#991b1b;margin-bottom:4px;">【前台重要失物招领 · 2008-11-19】</div>
        <p style="font-size:12px;line-height:1.65;">11 月 19 日晚，零溪晚报 <b>陈志记者</b> 来本网吧寻找 <b>17 号机常客“夜猫”</b>，调取了 18 日凌晨大厅后门监控，并在前台留下一支银色金士顿 U 盘。<br>
        网管已将该 U 盘直接插在您本机的 <b>可移动磁盘 (E: 青石巷网吧U盘)</b> 中，内含未发表调查笔记、监控截图与一段语音备忘，请尽快查看！</p>
        <div style="margin-top:8px;">
          <button id="ncOpenUsbBtn" class="xp-btn" style="font-weight:bold;color:#003399;">立刻打开我的电脑 (E: 青石巷网吧U盘)</button>
        </div>
      </div>
      <h4 style="margin:12px 0 6px;color:#003366;">近期机位异常重启记录 (内部监控台)</h4>
      <table class="snap-tbl">
        <tr><th>机位编号</th><th>本地 IP</th><th>事件时间</th><th>异常记录</th></tr>
        <tr><td>08 号机</td><td>221.10.77.08</td><td>2008-11-17 23:40</td><td>正常下机</td></tr>
        <tr class="cursed-row"><td><b>17 号机 (本机)</b></td><td><b>221.10.77.14</b></td><td><b>2008-11-18 03:14</b></td><td style="color:#b91c1c;font-weight:bold;">强制蓝屏 (STOP 0x00000314) · 404 端口未释放</td></tr>
        <tr><td>19 号机</td><td>221.10.77.19</td><td>2008-11-18 03:19</td><td>顾客反映后门玻璃有敲击声，提前结账离开</td></tr>
      </table>
      <div style="margin-top:10px;font-size:11px;color:#666;">
        网吧推荐网址：<a href="#" data-page="baidu_home">百度首页</a> &nbsp;|&nbsp; <a href="#" data-page="tieba_board">零溪吧</a> &nbsp;|&nbsp; <a href="#" data-page="qzone_xiaoyu">QQ空间</a>
      </div>
    `,
  },

  snapshot_return: {
    url: 'http://cache.baidu.com/c?m=9d78d513d6d431a94f9e9e697d1c011439',
    title: '零溪镇异常归返登记表 - 百度快照 (2008-11-20)',
    keywords: ['零溪回乡登记', '回乡', '登记', '名单', '快照', '正在回来'],
    snippet: '您查询的网页原地址已无法访问，以下为 2008-11-20 03:14:00 的百度快照。登记编号 | 姓名 | 失联时间 | 当前状态：已回来 / 正在回来……',
    sourceComment: `<!-- ==============================================
     [隐藏注释 — 2008-11-20 03:11 陈志留]
     这张表根本不是镇政府做的！
     每当有人在名单上看到自己的名字，远端 404 节点就会接管你的本地端口。
     如果你电脑 D:\\备份\\不要打开_0314.log 上了锁，密码就是那天出事的四位时间：0314
     解开后把封存核验码提交给“零溪网警”——若你还拿到了小雨空间里的情感锚点和 cmd 里的 PID，可以救出她最后的回声！
     千万别接离线视频请求！！
     ============================================== -->`,
    onVisitClue: 'snapshot',
    render: () => `
      <div class="snap-bar">这是百度对原网页 2008-11-20 03:14:00 抓取的<b>百度快照</b>（原网页已返回 HTTP 404）。提示：点击浏览器上方工具栏<b>【查看源代码】</b>可检查 HTML 残留注释。</div>
      <h3 style="margin:12px 0 8px;font-size:15px;">零溪镇青石巷异常人员状态表（内部存档）</h3>
      <table class="snap-tbl">
        <tr><th>编号</th><th>姓名</th><th>关联账号</th><th>记录时间</th><th>当前状态</th></tr>
        <tr><td>01</td><td>周建国</td><td>294011824</td><td>2008-11-03 03:14</td><td>已回来</td></tr>
        <tr><td>02</td><td>王梅</td><td>401928311</td><td>2008-11-08 03:14</td><td>已回来</td></tr>
        <tr><td>03</td><td>陈志</td><td>183920441</td><td>2008-11-19 03:14</td><td>已回来</td></tr>
        <tr><td>04</td><td>刘浩</td><td>509182734</td><td>2008-11-15 03:14</td><td>已回来</td></tr>
        <tr class="cursed-row"><td>05</td><td><b>林小雨</b></td><td><b>574120983</b></td><td>2008-11-18 03:14</td><td class="returning"><b>正在回来</b></td></tr>
        <tr class="cursed-row"><td>06</td><td><b>夜猫（你）</b></td><td><b>318492017</b></td><td>2008-11-21 03:14</td><td class="returning"><b>等待连接…</b></td></tr>
      </table>
      <p style="margin-top:12px;font-size:12px;color:#777;">※ 网页最底部代码似被截断，建议点击浏览器菜单栏的<b>「查看源代码」</b>检查隐藏注释。</p>
    `,
  },

  police_portal: {
    url: 'http://cyber.lingxi.gov.cn/report_2008.asp',
    title: '零溪县网安异常上报与端口封存平台 (2008)',
    keywords: ['零溪网警', '网警', '报警', '上报', '封存', '证据', 'cyber.lingxi.gov.cn'],
    snippet: '零溪县公安局网安大队 2008 —— 如遭遇 574120983 异常离线端口注入，请输入本地日志封存核验码立即切断远端镜像……',
    sourceComment: '<!-- 零溪网安端口封存接口 v2.2 | 填写日志核验码可执行标准端口封存；附加填写 QQ空间情感锚点 + cmd PID 可触发深度剥离 -->',
    onVisitClue: 'police',
    render: () => `
      <div style="background:#003366;color:#fff;padding:10px 14px;font-size:14px;font-weight:bold;">零溪县网络安全异常线索上报与端口封存系统 (v2.2 · 2008)</div>
      <div style="padding:14px;background:#f4f7fb;border:1px solid #b5c6d8;margin-top:8px;">
        <p style="font-size:12px;line-height:1.7;margin-bottom:10px;">
          系统检测到当前主机 IP（<b>221.10.77.14</b>）正遭受来自离线节点 <b>574120983</b> 的异常远程会话劫持。<br>
          请输入你从本地加密日志（<code>D:\\备份\\不要打开_0314.log</code>）中获取的<b>封存核验码</b>：
        </p>
        <div class="police-field">
          <label for="policeCodeInput"><b>[必填] 日志封存核验码：</b></label>
          <input id="policeCodeInput" type="text" placeholder="格式：LX-2008-XXXX-XXX" class="xp-input" style="width:240px;" />
        </div>

        <div class="police-deep-box">
          <div style="font-weight:bold;color:#003399;margin-bottom:6px;">深度取证附加字段（选填 · 剥离 404 节点伪装并保留林小雨真实信号回声）</div>
          <div style="font-size:11px;color:#555;margin-bottom:8px;line-height:1.55;">
            若仅填写上方核验码，系统将强行销毁整个 404 会话通道；若同时提供 QQ 空间私密日志中的<b>情感锚点密钥</b>与命令提示符查明的<b>异常进程 PID</b>，可在封存恶意镜像的同时拯救并留存林小雨的最后一段真实回声。
          </div>
          <div class="police-field">
            <label for="policeAnchorInput">QQ 空间私密日志情感锚点：</label>
            <input id="policeAnchorInput" type="text" placeholder="留空则执行标准封存" class="xp-input" style="width:210px;" />
          </div>
          <div class="police-field">
            <label for="policePidInput">404 异常连接本地进程 PID：</label>
            <input id="policePidInput" type="text" placeholder="由 cmd.exe netstat 查明" class="xp-input" style="width:210px;" />
          </div>
        </div>

        <div style="margin-top:12px;display:flex;gap:10px;align-items:center;">
          <button id="policeSubmitBtn" class="xp-btn" style="font-weight:bold;color:#003366;">提交证据并封存异常端口</button>
          <span style="font-size:11px;color:#666;">零溪县公安局网安大队 24小时应急值守</span>
        </div>
        <div id="policeMsg" style="font-size:12px;color:#b91c1c;margin-top:8px;min-height:16px;"></div>
      </div>
    `,
  },

  retro_olympics: {
    url: 'http://2008.sina.com.cn/review/',
    title: '2008北京奥运会精彩回顾 - 新浪体育 (2008)',
    keywords: ['2008北京奥运回顾', '奥运', '北京奥运'],
    snippet: '北京奥运会圆满落幕，中国代表团以 51 枚金牌高居金牌榜首位，鸟巢圣火成为一代人难忘的 2008 记忆。',
    sourceComment: '<!-- 2008年8月 北京奥运会回顾专题页 -->',
    render: () => `
      <div class="news-hdr"><b>新浪2008奥运专题</b> &gt; 精彩回顾 <span style="float:right;color:#666;">2008年11月</span></div>
      <h2 class="news-h1">难忘2008：北京奥运会中国代表团勇夺51枚金牌</h2>
      <div class="news-meta">来源：新浪体育 &nbsp;|&nbsp; 2008年08月25日</div>
      <p class="news-p">2008 年 8 月 8 日至 24 日，第 29 届夏季奥林匹克运动会在北京成功举办。从“击缶而歌”的震撼开幕式到鸟巢上空缓缓展开的画卷，大街小巷传唱着《北京欢迎你》。</p>
      <p class="news-p">如今已是 2008 年 11 月深秋，小城零溪镇恢复了往日的宁静——除了最近在 <a href="#" data-page="tieba_board">零溪吧</a> 闹得沸沸扬扬的深夜传闻。</p>
      <p style="margin-top:12px;"><a href="#" data-page="baidu_home">&lt;&lt; 返回百度首页</a></p>
    `,
  },

  retro_shenzhou7: {
    url: 'http://news.cctv.com/special/shenzhou7/',
    title: '神舟七号载人航天飞行圆满成功 - 专题回顾 (2008)',
    keywords: ['神舟七号', '神七', '太空行走'],
    snippet: '2008年9月27日，航天员翟志刚成功实现中国首次空间出舱活动，在太空留下中国人第一步足迹。',
    sourceComment: '<!-- 2008年9月 神舟七号专题页 -->',
    render: () => `
      <div class="news-hdr"><b>科技频道</b> &gt; 航天专题 <span style="float:right;color:#666;">2008年09月28日</span></div>
      <h2 class="news-h1">神舟七号圆满成功 中国航天员首次漫步太空</h2>
      <div class="news-meta">来源：新华社 &nbsp;|&nbsp; 2008年09月28日</div>
      <p class="news-p">2008 年 9 月 27 日 16 时 41 分，我国航天员翟志刚身着“飞天”舱外航天服打开神舟七号轨道舱舱门，向全国人民挥手致意，标志着中国成为世界上第三个独立掌握空间出舱技术的国家。</p>
      <p style="margin-top:12px;"><a href="#" data-page="baidu_home">&lt;&lt; 返回百度首页</a></p>
    `,
  },

  retro_qqspeed: {
    url: 'http://speed.qq.com/web2008/index.shtml',
    title: 'QQ飞车 2008 极速新版本《秋名山传说》上线公告',
    keywords: ['qq飞车', '飞车', '跑跑'],
    snippet: '腾讯时尚赛车网游《QQ飞车》2008秋季新版上线，新赛道十一城、老街管道等你来漂移！',
    sourceComment: '<!-- QQ飞车 2008 复古页面 -->',
    render: () => `
      <div style="background:linear-gradient(to right,#0a3d91,#1e88e5);color:#fff;padding:10px 14px;font-weight:bold;">QQ飞车 2008 官方公告 · 极速漂移季</div>
      <div style="padding:12px;border:1px solid #93c5fd;background:#f0f7ff;margin-top:8px;font-size:12px;line-height:1.7;">
        <p>亲爱的车手：2008 冬季新版本现已开放！登录即可领取 7 天板车改装礼包与“极速网吧”专属车贴。</p>
        <p style="margin-top:8px;">青石巷本地玩家可前往 <a href="#" data-page="netcafe_lan">极速网吧局域网公告页</a> 查看网吧周末比赛与失物招领信息，或返回 <a href="#" data-page="baidu_home">百度首页</a>。</p>
      </div>
    `,
  },
};

export function renderQzoneHtml({ tab, stage, diaryUnlocked, diaryError }) {
  const visitors = [
    { name: '冰封の泪', time: '01:12', avatar: 'assets/avatars/bingfeng.png', cursed: false },
    { name: '你 (221.10.77.14)', time: '02:49', avatar: 'assets/avatars/yemao.png', cursed: false },
  ];
  if (stage >= 1) {
    visitors.unshift({ name: '陈志_晚报', time: '昨日 23:01', avatar: 'assets/avatars/chenzhi.png', cursed: false });
  }
  if (stage >= 2) {
    visitors.unshift({ name: 'ぺ小雨ゞ [离线]', time: '03:14', avatar: 'assets/avatars/xiaoyu.png', cursed: true });
  }
  if (stage >= 3) {
    visitors.unshift({ name: '127.0.0.1 就在你身后', time: '03:14', avatar: 'assets/avatars/xiaoyu.png', cursed: true });
  }

  let mainContent = '';
  if (tab === 'home') {
    mainContent = `
      <div class="qz-card">
        <div class="qz-card-title">最新动态与置顶心情</div>
        <div class="qz-mood">
          <b>ぺ小雨ゞ</b> <span style="color:#8da6c8;font-size:11px;">2008-11-17 22:35</span>
          <p style="margin-top:4px;">明天凌晨下了晚班，去青石巷 404 路站牌坐末班车，顺便给极速网吧 17 号机那个笨蛋带杯热奶茶。写了一篇加密日志在【日志】里，密码你肯定记得吧！</p>
        </div>
        <div class="qz-quick-grid">
          <div class="qz-qbox">
            <div style="font-weight:bold;color:#cfe2ff;margin-bottom:4px;">最新日志 (2篇)</div>
            <div><a href="#" data-qz-tab="diary">1. 2008-10-19 十九岁生日，404路夕阳</a></div>
            <div><a href="#" data-qz-tab="diary" style="color:#fcd34d;">2. [已加密] 2008-11-17 写给夜猫：如果你看到这篇日志</a></div>
          </div>
          <div class="qz-qbox">
            <div style="font-weight:bold;color:#cfe2ff;margin-bottom:4px;">精选相册 (1张)</div>
            <img src="assets/photos/qzone-diary-photo.jpg" alt="404路夕阳" class="qz-mini-thumb" id="qzHomePhotoThumb" />
            <div style="font-size:11px;color:#9cb8dc;margin-top:4px;">点击进入【相册】或用图片查看器打开</div>
          </div>
        </div>
      </div>
    `;
  } else if (tab === 'diary') {
    const lockedBlock = diaryUnlocked
      ? `
        <div class="qz-diary-unlocked">
          <div style="color:#86efac;font-weight:bold;margin-bottom:6px;">[已验证生日密码 1019 · 私密日志全文]</div>
          <p>夜猫：</p>
          <p>如果你打开了这篇日志，说明你终于鼓起勇气查 11 月 18 号凌晨到底发生了什么。</p>
          <p>其实那天晚上在 404 站台，我不是在责怪你。雾太厚了，那辆车门自己打开的空公交停在我面前时，我就知道不对劲——我给你打语音、发消息，只是想让你别从极速网吧后门出来，因为我隐约看见有个东西沿着湿地脚印往网吧那边去了。</p>
          <p>你吓坏了删掉那段 03:14 语音的时候，那个东西顺着还没释放的 <b>404 端口</b> 冒充了我的离线账号。如果网警只能强制封存端口，我留在信号里的最后一点声音也会一起消失。</p>
          <p>如果你在 <b>零溪网警</b> 上报页面看到“深度取证附加字段”，请填入我们之间唯一不会错的情感锚点密钥：<b style="color:#fde047;background:#1e293b;padding:1px 6px;">ECHO-1019</b>，再填上你在 <b>cmd.exe (netstat -ano)</b> 里查到的异常连接 PID。</p>
          <p style="margin-top:8px;color:#cbd5e1;">—— 别怕，天亮以后去青石巷站牌看看吧。 —— 小雨 2008-11-17</p>
        </div>`
      : `
        <div class="qz-diary-lockbox">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">
            <img src="assets/icons/file-lock.svg" class="xp-ico-16" alt="" />
            <b style="color:#fde047;">该日志已设置访问密码（主人提示：我的四位数字生日）</b>
          </div>
          <div style="font-size:11px;color:#b8cbe6;margin-bottom:8px;">提示：忘记的话可以去本空间【个人档】或【相册】里核对日期。</div>
          <div style="display:flex;gap:6px;align-items:center;">
            <input id="qzDiaryPwd" type="text" maxlength="6" class="xp-input" style="width:150px;" placeholder="输入四位数字密码" />
            <button id="qzDiaryUnlockBtn" class="xp-btn">验证并查看日志</button>
          </div>
          <div id="qzDiaryErr" style="color:#fca5a5;font-size:11px;margin-top:5px;">${diaryError || ''}</div>
        </div>`;

    mainContent = `
      <div class="qz-card">
        <div class="qz-card-title">2008-11-17 写给夜猫：如果你看到这篇日志 [私密加密]</div>
        ${lockedBlock}
      </div>
      <div class="qz-card" style="margin-top:10px;">
        <div class="qz-card-title">2008-10-19 十九岁生日，404路夕阳 [公开]</div>
        <div class="qz-diary-body">
          <p>今天满十九岁啦！下午放学陪夜猫从青石巷口走过，404 路的老站牌在秋天夕阳底下居然没那么破旧了，随手用诺基亚 N73 拍了一张传进相册。</p>
          <p>冰封の泪在留言板给我刷了一整页火星文祝我生日快乐，哈哈。希望 2008 年剩下的日子平平安安，明年一起考去零溪大学！</p>
        </div>
      </div>
    `;
  } else if (tab === 'album') {
    mainContent = `
      <div class="qz-card">
        <div class="qz-card-title">相册：2008秋 · 青石巷记忆 (1张)</div>
        <div style="text-align:center;padding:8px;">
          <img src="assets/photos/qzone-diary-photo.jpg" alt="2008/10/19 青石巷夕阳" style="max-width:410px;width:100%;border:2px solid #486b99;cursor:pointer;" id="qzAlbumPhotoBtn" />
          <div style="font-size:12px;color:#dceaff;margin-top:6px;"><b>20081019_404路夕阳.jpg</b> — 拍摄日期：2008/10/19（十九岁生日留念）</div>
          <div style="margin-top:8px;">
            <button id="qzOpenViewerBtn" class="xp-btn">用 Windows 图片和传真查看器打开原图</button>
          </div>
        </div>
      </div>
    `;
  } else if (tab === 'guestbook') {
    mainContent = `
      <div class="qz-card">
        <div class="qz-card-title">留言板 (4条留言)</div>
        <div class="qz-gb-item">
          <div class="qz-gb-meta"><b>冰封の泪</b> · 2008-10-19 20:14</div>
          <div>踩踩空间~ 甡ㄖ快乐小雨！！回踩哦亲，空间背景音乐八音盒好好听丶</div>
        </div>
        <div class="qz-gb-item">
          <div class="qz-gb-meta"><b>╰☆网吧战神</b> · 2008-11-18 19:40</div>
          <div>小雨你在哪啊？班里都在找你，手机怎么一直关机？看到留言赶紧回电话！</div>
        </div>
        <div class="qz-gb-item">
          <div class="qz-gb-meta"><b>陈志_零溪晚报</b> · 2008-11-19 22:50</div>
          <div>夜猫同学若看到此处留言，请务必去本空间【个人档】查明密码解开私密日志，并检查极速网吧 E 盘 U 盘！</div>
        </div>
        ${stage >= 2 ? `
          <div class="qz-gb-item cursed">
            <div class="qz-gb-meta" style="color:#fca5a5;"><b>匿名访客 (127.0.0.1)</b> · 2008-11-21 03:14</div>
            <div style="color:#fecaca;">别解开那篇日志。把视频接通吧。</div>
          </div>` : ''}
      </div>
    `;
  } else if (tab === 'profile') {
    mainContent = `
      <div class="qz-card">
        <div class="qz-card-title">个人档 · 基本资料</div>
        <table class="qz-profile-tbl">
          <tr><td class="k">QQ 昵称：</td><td>ぺ小雨ゞ</td></tr>
          <tr><td class="k">QQ 号码：</td><td>574120983</td></tr>
          <tr><td class="k">真实姓名：</td><td>林小雨</td></tr>
          <tr><td class="k">性别 / 血型：</td><td>女 / O 型</td></tr>
          <tr><td class="k">星座：</td><td>天秤座</td></tr>
          <tr><td class="k">生日：</td><td><b style="color:#fde047;">10月19日</b> (1989年)</td></tr>
          <tr><td class="k">家乡：</td><td>零溪镇青石巷</td></tr>
          <tr><td class="k">个性签名：</td><td>如果你在 404 站台等我，我就不会怕黑了</td></tr>
        </table>
      </div>
    `;
  }

  return `
    <div class="qz-wrap">
      <div class="qz-banner">
        <div class="qz-banner-title">ぺ小雨ゞ の 记忆碎片</div>
        <div class="qz-banner-sub">http://574120983.qzone.qq.com &nbsp;|&nbsp; 一个人的狂欢，一群人的寂寞</div>
      </div>
      <div class="qz-nav">
        <a href="#" data-qz-tab="home" class="${tab === 'home' ? 'active' : ''}">主页</a>
        <a href="#" data-qz-tab="diary" class="${tab === 'diary' ? 'active' : ''}">日志 (2)</a>
        <a href="#" data-qz-tab="album" class="${tab === 'album' ? 'active' : ''}">相册 (1)</a>
        <a href="#" data-qz-tab="guestbook" class="${tab === 'guestbook' ? 'active' : ''}">留言板</a>
        <a href="#" data-qz-tab="profile" class="${tab === 'profile' ? 'active' : ''}">个人档</a>
      </div>
      <div class="qz-body">
        <div class="qz-side">
          <div class="qz-card" style="text-align:center;">
            <img src="assets/avatars/xiaoyu.png" alt="ぺ小雨ゞ" class="qz-side-avatar ${stage >= 2 ? 'offline' : ''}" />
            <div style="font-weight:bold;color:#e2eeff;margin-top:4px;">ぺ小雨ゞ</div>
            <div style="font-size:11px;color:#8da6c8;">574120983 · 离线</div>
          </div>
          <div class="qz-card" style="margin-top:8px;">
            <div class="qz-card-title">最近访客</div>
            ${visitors.map((v) => `
              <div class="qz-visitor ${v.cursed ? 'cursed' : ''}">
                <img src="${v.avatar}" alt="" />
                <div>
                  <div class="vn">${v.name}</div>
                  <div class="vt">${v.time}</div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        <div class="qz-main">
          ${mainContent}
        </div>
      </div>
    </div>
  `;
}

/* ==========================================================================
   CHAPTER 2 IE 6.0 PAGES (2009 校内网相册 + 零溪大学 BBS + 注销主页)
   ========================================================================== */

export const CH2_PAGES = {
  xiaonei_album: {
    url: 'http://photo.xiaonei.com/getalbum.do?id=4040514',
    title: '校内网 - 《2009春 · 404号自习室夜拍与毕业留影》(3张)',
    keywords: ['校内网', '校内', '人人网', '相册', '404', '404自习室', '0514', '毕业照', 'xiaonei'],
    snippet: '校内网 xiaonei.com —— 陈志(已注销)的加密相册《404号自习室毕业留影》：全班12人合影中多出第13张无法删除的损坏人脸……',
    sourceComment: `<!-- ============================================================
     [校内网后台日志 2009-05-14 01:42:13]
     上传者：陈志 (UID: 183920441 · 已于 2008-11-19 注销)
     异常警报：FACE_COUNT = 13 (班级名册仅 12 人)
     D:\\404自习室档案\\点名册_13.enc 解密密码为拍照当晚四位日期：0514
     解开后获取密钥 XN-2009-0514-013，切到第 3 张照片即可还原第 13 个人！
     ============================================================ -->`,
    isCustomRenderer: 'xiaonei',
    onVisitClue: 'album',
  },
  campus_bbs: {
    url: 'http://bbs.lingxi-u.edu.cn/thread-404-1-1.html',
    title: '【校园灵异】旧教学楼404自习室半夜千万别拍照 - 零溪大学BBS (2009)',
    keywords: ['校园BBS', 'bbs', '学姐', '点名册', '零溪大学', '教学楼'],
    snippet: '零溪大学校园网论坛 2009-05-14 —— 谁建的那个校内网相册？404自习室明明只有12张桌子，昨晚01:42居然有人传了第13张脸……',
    sourceComment: '<!-- 零溪大学BBS 2009-05-14 | 线索：请回到校内网相册查看照片 EXIF 信息，并解密 D 盘点名册_13.enc -->',
    onVisitClue: 'bbs',
    render: () => `
      <div class="tb-hdr" style="background:#e6eef8;border-color:#7aa0ce;"><b>零溪大学校园网 BBS · 午夜灌水区</b> <span>2009-05-14 01:42</span></div>
      <div class="tb-title">【慎入】旧教学楼 404 自习室的校内网毕业照，有人数出 13 个人吗？</div>
      <div class="tb-post">
        <div class="tb-user"><b>夜读潜水员</b><br><span class="ip">楼主 · 00:58<br>宿舍网 10.14.4.*</span></div>
        <div class="tb-body">刚在 <a href="#" data-page="xiaonei_album">校内网 404 相册</a> 刷到一张咱班今晚拍的毕业合影，我数了三遍：前排 6 个，后排 6 个，加起来 12 个。可最右边黑门框里明显站着第 13 个人！而且点开【查看 EXIF 信息】，里面写着 <b>FaceCount: 13</b>！！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>电子系老学长</b><br><span class="ip">2楼 · 01:19<br>IP: 221.10.77.*</span></div>
        <div class="tb-body">卧槽别提 404 了！听说去年 11 月零溪镇 404 路末班车失踪的那批人里，有个叫 <a href="#" data-page="xiaonei_profile">林小雨</a> 的，她校内网账号早就注销了，刚才居然在那个相册底下留了言！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>╰☆404自习室学姐</b><br><span class="ip">3楼 · 01:42<br>IP: 127.0.0.1</span></div>
        <div class="tb-body" style="color:#990000;font-weight:bold;">别猜了，第 13 个座位一直留给你。去解开你的点名册看看吧。</div>
      </div>
    `,
  },
  xiaonei_profile: {
    url: 'http://xiaonei.com/profile.do?id=574120983',
    title: '校内网 - 林小雨的个人主页 (账号已注销快照)',
    keywords: ['林小雨', '574120983', '小雨', '注销'],
    snippet: '该用户已于 2008-11-18 注销校内网账号，但最近一次访问足迹显示：2009-05-14 01:42 浏览了《404号自习室相册》。',
    sourceComment: '<!-- 历史关联记录：2008-11-18 零溪镇404路 -> 2009-05-14 零溪大学404自习室 -->',
    onVisitClue: 'bbs',
    render: () => `
      <div class="xn-topbar"><b>校内 xiaonei.com</b><span>历史归档快照 · 2009-05-14</span></div>
      <div style="border:1px solid #cbd7e6;background:#f8fafd;padding:12px;margin-top:8px;">
        <div style="font-size:15px;font-weight:bold;color:#005eac;margin-bottom:6px;">林小雨 <span style="font-size:11px;color:#b91c1c;">[账号已于 2008-11-18 注销]</span></div>
        <div style="font-size:12px;color:#444;line-height:1.7;">
          <b>最后状态 (2008-11-18 03:14)：</b> 雾好大，404 路怎么还没来。<br>
          <b>异常系统足迹 (2009-05-14 01:42)：</b> 刚刚访问了 <a href="#" data-page="xiaonei_album">《404号自习室夜拍与毕业留影》</a>，并留下评论：“站在门口的，不是我。”<br>
          <b>站内信残留：</b> “夜猫，404 从来不是公交车号，也不是教室门牌号。快去查看 <a href="#" data-page="xiaonei_album">校内网相册第 3 张照片</a>！”
        </div>
      </div>
    `,
  },
};
