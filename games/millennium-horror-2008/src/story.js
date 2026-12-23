/**
 * 《千禧异常档案：2008-11-21》— 2008 百度网页库、贴吧、地方新闻、百度快照、QQ对话脚本与文件系统
 * 高度还原 2008 年中国互联网生态（宋体12px、IP归属地、非主流签名、GBK乱码、百度快照源码彩蛋）。
 */

export const DESKTOP_FILES = {
  'readme': {
    id: 'readme',
    name: '新建文本文档.txt',
    icon: '📝',
    content: `2008-11-20 记事：
1. 明天上午记得去青石巷网吧把U盘拿回来。
2. 零溪吧最近老删帖，找不到的东西去百度搜关键词看【百度快照】。
3. 小雨说她换了新号，但我好友列表里还是 574120983，好奇怪，她前天不是说要去坐 404 路末班车回镇上吗？
4. 重要备份被我放进 D 盘备份文件夹锁起来了，密码是那天出事的时间（四位数字）。`,
  },
  'trash_note': {
    id: 'trash_note',
    name: '已删除_网吧值班记录.txt',
    inTrash: true,
    content: `[极速网吧 2008-11-18 凌晨监控抄录 — 管理员备忘]
02:55  17号机（夜猫 / IP: 221.10.77.14）上机，登录 QQ 318492017。
03:11  室外大雾，404路末班车在青石巷口停靠3分钟，车上无乘客。
03:14  17号机突然蓝屏重启，同秒监控拍到有人站在走廊门口盯着镜头看，但网吧登记表上当时只有17号机一个人。
03:15  林小雨（QQ: 574120983）最后一次信号出现在青石巷 404 路站台，随后彻底失联。
备注：老板让把这条删了，别影响生意。`,
  },
  'locked_archive': {
    id: 'locked_archive',
    name: 'D:\\备份\\不要打开_0314.log',
    locked: true,
    password: '0314',
    content: `================ 系统异常底层连接日志 ================
[2008-11-18 03:14:00] 检测到异常远程会话注入 -> 本地主机 221.10.77.14
[2008-11-18 03:14:02] 远程端 QQ: 574120983（状态：OFFLINE / 离线）
[2008-11-18 03:14:09] 警告：远程端正在绕过 ADSL 拨号协议同步本地摄像头驱动！
[2008-11-18 03:14:17] 特征哈希匹配：零溪镇归返名单 #07 [林小雨] — 状态：正在回来
[2008-11-21 03:14:00] 警告：同一节点已重新建立连接。若接通视频会话，本地身份将被覆盖。
[破局指令] 请立刻打开 IE6 浏览器，搜索“零溪网警”并将本日志核验码【LX-2008-0314-983】提交封存！`,
  },
  'cursed_txt': {
    id: 'cursed_txt',
    name: '新建文本文档 (2).txt',
    hiddenUntilStage: 3,
    autoTypeLines: [
      '你终于看见了。',
      '2008年11月18日 03:14，青石巷404路站台，雾很大。',
      '我给你发了那么多条消息，你为什么一直显示离线？',
      '不对……',
      '离线的人，到底是我，还是你？',
      '烫烫烫烫烫烫烫烫烫烫烫烫烫烫烫',
      '锟斤拷锟斤拷锟斤拷锟斤拷锟斤拷',
      '把视频接通吧。我已经在你后面了。',
    ],
  },
};

export const BAIDU_PAGES = {
  'tieba_lingxi': {
    url: 'http://tieba.baidu.com/f?kz=518102395',
    title: '【求助】零溪镇最近怎么了 好几个人不见了_零溪吧_百度贴吧',
    keywords: ['零溪', '零溪吧', '失踪', '贴吧', '404', '青石巷'],
    snippet: '零溪吧 主题数：312 贴子数：4067 —— 零溪小妖精：我们镇上这个月已经不见好几个人了，都是半夜坐404路末班车之后……',
    sourceComment: '<!-- 百度贴吧缓存 2008-11-20 | 提示：搜索 "574120983" 或 "零溪回乡登记" 查看被删页面快照 -->',
    render: () => `
      <div class="tb-hdr"><b>百度贴吧 · 零溪吧</b> <span>主题数：312 &nbsp; 贴子数：4067</span></div>
      <div class="tb-title">【求助】零溪镇最近怎么了 好几个人不见了（随时可能被删）</div>
      <div class="tb-post">
        <div class="tb-user"><b>零溪小妖精</b><br><span class="ip">1楼 · 2008-11-19 23:18<br>IP: 222.183.53.*</span></div>
        <div class="tb-body">如题，不是造谣！我们青石巷这边这个月已经不见 4 个人了，最后一个是 11 月 18 号凌晨失联的，好像叫 <b>林小雨</b>，QQ 号是 <a href="#" data-search="574120983">574120983</a>。最邪门的是她失踪后，她 QQ 半夜还给同学发了一堆乱码和链接！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>二锅头小法</b><br><span class="ip">2楼 (沙发) · 2008-11-19 23:24<br>IP: 221.10.77.*</span></div>
        <div class="tb-body">沙发。别瞎传了，是不是盗号木马啊？我昨天半夜在极速网吧通宵也收到一堆“烫烫烫”和“锟斤拷”。</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>青石老张</b><br><span class="ip">3楼 · 2008-11-20 00:41<br>IP: 222.183.51.*</span></div>
        <div class="tb-body">根本不是木马！前天镇上不知谁挂了个 <a href="#" data-search="零溪回乡登记">零溪回乡登记</a> 的表，我点进去看了一眼差点吓尿——失踪的那几个人名字全在上面，后面状态栏写着“已回来”，还有一个写着<b>“正在回来”</b>！原网页刚才404了，只能搜百度快照看！</div>
      </div>
      <div class="tb-post">
        <div class="tb-user"><b>匿名用户</b><br><span class="ip">4楼 · 2008-11-21 03:14<br>IP: 127.0.0.1</span></div>
        <div class="tb-body" style="color:#990000;font-weight:bold;">别再往下翻了。你在极速网吧 17 号机坐着，对吗？</div>
      </div>
    `,
    onVisitClue: 'tieba',
  },

  'news_zhaoren': {
    url: 'http://news.xinlang.com.cn.lingxi-xian.net/zhaoren/574120983.html',
    title: '急寻！零溪镇19岁女学生林小雨于11月18日凌晨失联 - 零溪地方新闻网',
    keywords: ['574120983', '林小雨', '小雨', '寻人', '寻人启事', 'zhaoren'],
    snippet: '零溪县地方新闻 2008-11-19 09:30 —— 11月18日凌晨3时14分许，青石巷居民林小雨（常用QQ：574120983）在404路终点站失去联系，家属万分焦急……',
    sourceComment: '<!-- 档案备注：失踪时间 2008-11-18 03:14 | 加密备份密码：0314 | 请勿回应来自 574120983 的离线视频请求 -->',
    render: () => `
      <div class="news-hdr"><b>零溪地方新闻网</b> &gt; 社会民生 &gt; 寻人启事 <span style="float:right;color:#666;">2008年11月19日 09:30</span></div>
      <h2 class="news-h1">急寻！零溪镇青石巷19岁女孩林小雨18日凌晨失联</h2>
      <div class="news-meta">来源：零溪晚报 &nbsp;|&nbsp; 编辑：陈志 &nbsp;|&nbsp; 点击：17,137</div>
      <div class="news-photo">
        <img src="assets/news-busstop.jpg" alt="2008年11月零溪镇404路终点站" />
        <div class="cap">图：2008年11月18日凌晨，林小雨最后被目击的青石巷 404 路终点站</div>
      </div>
      <p class="news-p">本报讯：2008年11月18日凌晨 <b>03:14</b> 许，我镇青石巷居民 <b>林小雨</b>（女，19岁，网名“<b>ぺ小雨ゞ</b>”，QQ号：<b>574120983</b>）自极速网吧离开前往 404 路终点站后彻底失联，手机处于关机状态。</p>
      <p class="news-p">据家属反映，林小雨失联至今已超过 <b>72 小时</b>，其本人不可能使用电脑上网。如网友近期收到该 QQ 号（574120983）在<b>离线状态下发送的乱码或视频请求</b>，切勿轻信或接通，请立即整理电脑异常日志并联系 <a href="#" data-search="零溪网警">零溪网警异常上报通道</a>。</p>
      <p class="news-p" style="color:#666;font-size:11px;">相关链接：<a href="#" data-search="零溪回乡登记">零溪镇异常归返名单（百度快照）</a> &nbsp;|&nbsp; <a href="#" data-search="零溪吧">百度贴吧·零溪吧讨论</a></p>
    `,
    onVisitClue: 'news',
  },

  'snapshot_return': {
    url: 'http://cache.baidu.com/c?m=9d78d513d6d431a94f9e9e697d1c011439',
    title: '零溪镇异常归返登记表 - 百度快照 (2008-11-20)',
    keywords: ['零溪回乡登记', '回乡', '登记', '名单', '快照', '正在回来', '陈志'],
    snippet: '您查询的网页原地址已无法访问，以下为 2008-11-20 03:14:00 的百度快照。登记编号 | 姓名 | 失联时间 | 当前状态：已回来 / 正在回来……',
    sourceComment: `<!-- ==============================================
     [隐藏注释 — 2008-11-20 陈志留]
     这张表不是政府做的，每当有人搜到自己的名字，状态就会变成“正在回来”。
     解开你电脑里 D:\\备份\\不要打开_0314.log 的密码就是：0314
     里面有提交给“零溪网警”的唯一封存核验码！
     千万别接她的视频！！
     ============================================== -->`,
    render: () => `
      <div class="snap-bar">这是 Google/百度 对原网页 2008-11-20 03:14:00 抓取的<b>百度快照</b>。提示：点击上方菜单<b>【查看源代码】</b>可检查网页隐藏注释。</div>
      <h3 style="margin:12px 0 8px;font-size:15px;">零溪镇青石巷异常人员状态表（内部存档）</h3>
      <table class="snap-tbl">
        <tr><th>编号</th><th>姓名</th><th>关联账号</th><th>记录时间</th><th>当前状态</th></tr>
        <tr><td>01</td><td>周建国</td><td>294011824</td><td>2008-11-03 03:14</td><td>已回来</td></tr>
        <tr><td>02</td><td>王梅</td><td>401928311</td><td>2008-11-08 03:14</td><td>已回来</td></tr>
        <tr><td>03</td><td>陈志</td><td>183920441</td><td>2008-11-12 03:14</td><td>已回来</td></tr>
        <tr><td>04</td><td>刘浩</td><td>509182734</td><td>2008-11-15 03:14</td><td>已回来</td></tr>
        <tr class="cursed-row"><td>05</td><td><b>林小雨</b></td><td><b>574120983</b></td><td>2008-11-18 03:14</td><td class="returning"><b>正在回来</b></td></tr>
        <tr class="cursed-row"><td>06</td><td><b>夜猫（你）</b></td><td><b>318492017</b></td><td>2008-11-21 03:14</td><td class="returning"><b>等待连接…</b></td></tr>
      </table>
      <p style="margin-top:12px;font-size:12px;color:#777;">※ 网页最底部似乎被人为截断，可点击浏览器工具栏的<b>「查看源代码」</b>检查残留信息。</p>
    `,
    onVisitClue: 'snapshot',
  },

  'police_portal': {
    url: 'http://cyber.lingxi.gov.cn/report_2008.asp',
    title: '零溪县网络安全异常线索上报与端口封存平台 (2008)',
    keywords: ['零溪网警', '网警', '报警', '上报', '封存', '证据'],
    snippet: '零溪县公安局网安大队 2008 —— 如遭遇 574120983 异常离线端口注入，请输入本地日志封存核验码立即切断远端镜像……',
    sourceComment: '<!-- 零溪网安端口封存接口 · 需要核验码 LX-2008-0314-983（来自 D:\\备份\\不要打开_0314.log） -->',
    render: () => `
      <div style="background:#003366;color:#fff;padding:10px 14px;font-size:14px;font-weight:bold;">零溪县网络安全异常线索上报与端口封存系统 (v2.1 · 2008)</div>
      <div style="padding:14px;background:#f4f7fb;border:1px solid #b5c6d8;margin-top:8px;">
        <p style="font-size:12px;line-height:1.7;margin-bottom:10px;">系统检测到当前主机 IP（<b>221.10.77.14</b>）正遭受来自离线节点 <b>574120983</b> 的异常远程会话劫持。<br>如需彻底切断异常连接并归档取证，请输入你从本地加密日志（<code>D:\\备份\\不要打开_0314.log</code>）中获取的<b>封存核验码</b>：</p>
        <div style="display:flex;gap:8px;align-items:center;margin:10px 0;">
          <input id="policeCodeInput" type="text" placeholder="例如：LX-2008-XXXX-XXX" style="width:240px;padding:4px 6px;border:1px solid #7f9db9;font-family:SimSun,monospace;font-size:12px;" />
          <button id="policeSubmitBtn" class="xp-btn">提交证据并封存异常端口</button>
        </div>
        <div id="policeMsg" style="font-size:12px;color:#b91c1c;margin-top:6px;"></div>
      </div>
    `,
    onVisitClue: 'police',
  },
};

export const QQ_INITIAL_HISTORY = {
  xiaoyu: [
    { sender: 'ぺ小雨ゞ', time: '02:41:12', text: '在吗？还没睡呢吧夜猫', isMe: false },
    { sender: '夜猫', time: '02:42:05', text: '刚通宵完回来，正在下千千静听呢', isMe: true },
    { sender: 'ぺ小雨ゞ', time: '02:44:31', text: '刚才QQ飞车新版上线了，我还以为你在网吧刷图呢', isMe: false },
    { sender: 'ぺ小雨ゞ', time: '02:46:55', text: '对了，你刚才有去百度贴吧看【零溪吧】吗？', isMe: false },
  ],
  group: [
    { sender: '╰☆网吧战神', time: '02:30:11', text: '卡拉赞开组了来个奶骑啊！！', isMe: false },
    { sender: '冰封の泪', time: '02:38:44', text: '别打本了，你们看【零溪吧】没，镇上404路站台又出事了', isMe: false },
    { sender: '╰☆网吧战神', time: '02:40:02', text: '哈？真的假的？我去百度搜一下“零溪吧”看看', isMe: false },
    { sender: '冰封の泪', time: '02:43:19', text: '听说小雨（574120983）前天坐404路之后就没回学校，群里谁见过她？', isMe: false },
  ],
};

// Interactive branching reply scripts for QQ 2008 with ぺ小雨ゞ
export const QQ_REPLIES = [
  {
    stageReq: 0,
    options: [
      {
        label: '我还没看零溪吧，镇上出什么事了？',
        replySequence: [
          { delay: 900, text: '没什么……就是外面雾好大。' },
          { delay: 2100, text: '我三天前去坐 404 路末班车，车一直没到站。' },
          { delay: 3300, text: '你帮我去 IE 浏览器百度一下【零溪吧】或者搜一下我的号 574120983 好不好？' },
        ],
      },
      {
        label: '等一下，你头像怎么是灰色的？你隐身了吗？',
        replySequence: [
          { delay: 1100, text: '（自动回复）我现在不在。' },
          { delay: 2300, text: '我没有隐身呀。' },
          { delay: 3400, text: '只是我好像……上不了线了。你去百度搜一下 574120983 就知道了。' },
        ],
      },
    ],
  },
  {
    stageReq: 1,
    options: [
      {
        label: '新闻上说你三天前就已经失联了！！你到底是谁？！',
        triggerCursed: true,
        replySequence: [
          { delay: 700, text: '烫烫烫烫烫烫烫烫烫烫烫烫烫烫', cursed: true },
          { delay: 1600, text: '锟斤拷锟斤拷锟斤拷錦贱縒閹鵑啾', cursed: true },
          { delay: 2700, text: '（自动回复）我现在不在。', cursed: true },
          { delay: 3800, text: '你在极速网吧 17 号机把那段录音删了，我给你放回回收站和千千静听里了。', cursed: true },
          { delay: 5000, text: '听完录音，你就记起密码了。', cursed: true },
        ],
      },
      {
        label: '别装神弄鬼了，是不是盗号木马？',
        triggerCursed: true,
        replySequence: [
          { delay: 600, text: '錦贱縒閹鵑啾 锟斤拷锟斤拷锟斤拷', cursed: true },
          { delay: 1600, text: '木马知道你 11 月 18 号凌晨 03:14 在青石巷干了什么吗？', cursed: true },
          { delay: 2900, text: '去打开【回收站】和【千千静听】第二首录音吧。', cursed: true },
        ],
      },
    ],
  },
  {
    stageReq: 2,
    options: [
      {
        label: '我已经看到归返名单和回收站日志了……别过来！',
        triggerClimax: true,
        replySequence: [
          { delay: 700, text: '已经太晚了。', cursed: true },
          { delay: 1800, text: '状态栏早就变成【正在回来】了。', cursed: true },
          { delay: 2900, text: '桌面上我给你留了新建文本文档 (2).txt，看一眼吧。', cursed: true },
        ],
      },
    ],
  },
];
