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

/* ==========================================================================
   商业化第 2 章解锁系统（零服务器成本 · 离线校验码 + 爱发电即时兑换）
   第 2 章：《2009 校内网相册 · 404号自习室》(2009-05-14 01:42)
   ========================================================================== */

export const AFDIAN_URL = 'https://afdian.com/a/aiefficiencylab';

export const CH2_BUILTIN_CODES = new Set([
  'LX2009-AFDIAN-01',
  'LX2009-VIP-0314',
  'TEST-CH2',
]);

/**
 * Offline checksum verifier for Chapter 2 unlock codes.
 * Accepts:
 *  1) Any built-in code: LX2009-AFDIAN-01, LX2009-VIP-0314, TEST-CH2
 *  2) Any future offline-minted code matching `LX2009-<4-8 ALNUM>-<2-DIGIT CHECKSUM>`
 *     where checksum = ((sum(charCode(i) * (i + 7)) + 19) % 97), zero-padded to 2 digits.
 */
export function validateChapter2Code(raw) {
  const code = String(raw || '').trim().toUpperCase();
  if (!code) return { ok: false, normalized: '' };
  if (CH2_BUILTIN_CODES.has(code)) return { ok: true, normalized: code };

  const m = code.match(/^LX2009-([A-Z0-9]{4,8})-(\d{2})$/);
  if (!m) return { ok: false, normalized: code };
  const token = m[1];
  const expected = Number(m[2]);
  let sum = 19;
  for (let i = 0; i < token.length; i++) {
    sum += token.charCodeAt(i) * (i + 7);
  }
  return { ok: (sum % 97) === expected, normalized: code };
}

/* ==========================================================================
   CHAPTER 2 CONTENT: 《2009 校内网相册 · 404号自习室》 (2009-05-14 01:42)
   ========================================================================== */

export const CH2_FILES = {
  readme: {
    id: 'readme',
    name: '2009-05-14_值班备忘.txt',
    content: `2009-05-14 宿舍备忘：
1. 离去年 11 月零溪镇那件事已经过去半年了，我转来零溪大学读大一，以为一切都结束了。
2. 昨晚全班 12 个人在旧教学楼【404号自习室】拍了毕业季留影，不知谁用已注销的账号传到了【校内网相册】。
3. 打开 IE 浏览器进校内网相册看看，点一下【查看 EXIF 信息】和【查看源代码】，那张合影最右边的门缝里绝对不对劲！
4. D 盘【404自习室档案】里多出了一个加密文件《点名册_13.enc》，密码是四位数字日期，应该藏在相册 EXIF 或 01:42 的自习室录音里。`,
  },
  trash_note: {
    id: 'trash_note',
    name: '已删除_宿管查寝登记_0514.txt',
    content: `[旧教学楼 2009-05-14 凌晨保卫科巡楼抄录 — 宿管王叔]
23:00  旧教学楼准时拉闸熄灯，四层 404 号自习室锁门确认空无一人。
01:15  对面宿舍楼有学生举报 404 自习室灯还亮着，且靠窗第 13 号座位屏幕反光。
01:42  我带手电筒开门检查：全屋 12 张课桌空荡荡，可最后一排靠门多摆了一张没编号的木凳。
01:43  墙上黑板刚写满的粉笔字被人擦掉，只留下一串数字：0514。
备注：监控拍到走廊尽头站着一个穿去年秋装的人，校内网照片却刚好在这分钟自动上传了。`,
  },
  locked_archive: {
    id: 'locked_archive',
    name: 'D:\\404自习室档案\\点名册_13.enc',
    locked: true,
    password: '0514',
    content: `================ 零溪大学旧教学楼 404 自习室异常点名册 ================
[档案编号] 2009-05-14 01:42:13 | 源节点：574120983 -> 404051413
[登记班级] 09春夜读互助组（实际在册人数：12 人）
----------------------------------------------------------------------
01. 李航       02. 周晓敏     03. 赵宇       04. 孙晴
05. 钱磊       06. 郑婷       07. 吴凯       08. 冯雪
09. 褚峰       10. 卫然       11. 蒋雯       12. 沈策
----------------------------------------------------------------------
[异常新增记录 #13]
座位号：13（门口暗影位）
状态：照片已写入 · 像素校对中
关联身份：2008-11-21 极速网吧 17 号机幸存者【夜猫】
[相册人脸核验密钥] XN-2009-0514-013
※ 警告：回到 IE6【校内网相册】第 3 张损坏照片，输入核验密钥【XN-2009-0514-013】以还原第 13 张脸的真实像素！`,
  },
  cursed_txt: {
    id: 'cursed_txt',
    name: '第13个座位.txt',
    autoTypeLines: [
      '你数清楚了吗？',
      '2009年5月14日 01:42，旧教学楼 404 号自习室。',
      '全班明明只有 12 个人，为什么照片的 EXIF 识别出了 13 张脸？',
      '你以为去年 11 月把端口封存了，就真的走出零溪镇了吗？',
      '烫烫烫烫烫烫烫烫烫烫烫烫烫烫',
      '锟斤拷锟斤拷锟斤拷 EXIF_ERR_0514',
      '放大校内网相册第 3 张照片吧。',
      '看看站在门口暗影里的第 13 个人——到底穿着谁的衣服。',
    ],
  },
};

export const CH2_XIAONEI_PHOTOS = [
  {
    id: 'class_group',
    idx: 1,
    title: '09毕业留影_全班12人.jpg',
    src: 'assets/xiaonei-class-photo.jpg',
    caption: '拍摄于旧教学楼 404 号自习室门口。全班一共 12 名同学到齐，没人注意到最右边漆黑门框里站着谁。',
    exif: [
      ['Camera Model', 'Canon PowerShot A590 IS (2009)'],
      ['DateTimeOriginal', '2009:05:14 01:42:13'],
      ['Exposure / ISO', '1/8 sec · f/2.6 · ISO-1600 (强闪光)'],
      ['FaceCount_Detected', '13 （⚠ 警告：人工点名 12 人，检测到第 13 张异常人脸！）'],
      ['GPS / Upload IP', '221.10.77.404（与 2008-11-18 零溪镇节点同网段）'],
      ['UserComment (隐藏)', '0514 / 不要回头数第13个人 / 加密点名册密码: 0514'],
    ],
    comments: [
      { user: '李航', time: '2009-05-14 01:12', text: '沙发！咱组不是一共就 12 个人吗？最右边黑门框里面是不是多站了一个人啊？谁瞎 P 图吓人呢？' },
      { user: '林小雨 [该账号已于2008-11-18注销]', time: '2009-05-14 01:28', cursed: true, text: '别圈我。照片里站在门口的，不是我。' },
      { user: '╰☆404自习室学姐', time: '2009-05-14 01:42', cursed: true, text: '再数一遍吧。当你数到第 13 个人的时候，他也在屏幕里数着你。' },
    ],
  },
  {
    id: 'room_404',
    idx: 2,
    title: '404自习室_0142.jpg',
    src: 'assets/xiaonei-404-room.jpg',
    caption: '23:00 拉闸熄灯后的 404 号自习室。最后一排第 13 号靠窗座位上，一台老式电脑屏幕却自己亮着。',
    exif: [
      ['Camera Model', 'Nokia N73 校园夜拍模式'],
      ['DateTimeOriginal', '2009:05:14 01:42:00'],
      ['LocationTag', '旧教学楼四层 404 号自习室 · 13 号座位'],
      ['LightMeter', '0.1 lux（熄灯状态异常光源）'],
      ['UserComment (隐藏)', '宿管王叔的查寝记录被删进了回收站；点名册密码是日期 0514'],
    ],
    comments: [
      { user: '周晓敏', time: '2009-05-14 01:21', text: '天啊，404 不是昨晚 11 点就锁门了吗？那台亮着的电脑界面好像还是 XP 蓝天白云壁纸……' },
      { user: '陈志 [已注销]', time: '2009-05-14 01:39', cursed: true, text: '去【回收站】和【千千静听】里听 01:42 的那段录音，千万别坐第 13 号位。' },
    ],
  },
  {
    id: 'corrupted_13',
    idx: 3,
    title: '胶片扫描_EXIF损坏_13.jpg',
    src: 'assets/xiaonei-corrupted-13.jpg',
    caption: '对合影最右侧门框区域放大 400% 后的损坏底片扫描。JPEG 像素块严重错位，需要【点名册_13.enc】中的人脸核验密钥才能还原。',
    exif: [
      ['FileStatus', 'CORRUPTED_JPEG_BLOCK (0x0514)'],
      ['DateTimeOriginal', '2009:05:14 01:42:13'],
      ['FaceMatch_Hash', '99.7% 匹配当前登录用户【夜猫】'],
      ['RequiredKey', 'XN-2009-0514-013（请用密码 0514 解锁 D:\\404自习室档案\\点名册_13.enc 获取）'],
    ],
    comments: [
      { user: '校内网系统提示', time: '2009-05-14 01:42', cursed: true, text: '该照片触发异常圈人请求：有人试图将【夜猫】标记为本相册第 13 位成员。' },
    ],
    isClimaxPhoto: true,
  },
];

export const CH2_PAGES = {
  xiaonei_album: {
    url: 'http://photo.xiaonei.com/getalbum.do?id=4040514',
    title: '校内网 - 《2009春 · 404号自习室夜拍与毕业留影》(3张)',
    keywords: ['校内网', '校内', '人人网', '相册', '404', '404自习室', '0514', '毕业照', 'xiaonei'],
    snippet: '校内网 xiaonei.com —— 陈志(已注销)的加密相册《404号自习室毕业留影》：全班12人合影中多出第13张无法删除的损坏人脸……',
    sourceComment: `<!-- ============================================================
     [校内网后台日志 2009-05-14 01:42:13]
     上传者：陈志 (UID: 183920441 · 已于 2008-11-12 注销)
     异常警报：FACE_COUNT = 13 (班级名册仅 12 人)
     D:\\404自习室档案\\点名册_13.enc 解密密码：0514
     解开后获取密钥 XN-2009-0514-013，切到第 3 张照片即可还原第 13 个人！
     ============================================================ -->`,
    onVisitClue: 'album',
  },
  campus_bbs: {
    url: 'http://bbs.lingxi-u.edu.cn/thread-404-1-1.html',
    title: '【校园灵异】旧教学楼404自习室半夜千万别拍照 - 零溪大学BBS (2009)',
    keywords: ['校园BBS', 'bbs', '学姐', '点名册', '零溪大学', '教学楼'],
    snippet: '零溪大学校园网论坛 2009-05-14 —— 谁建的那个校内网相册？404自习室明明只有12张桌子，昨晚01:42居然有人传了第13张脸……',
    sourceComment: '<!-- 零溪大学BBS 2009-05-14 | 线索：请回到校内网相册查看照片 EXIF 信息，并使用密码 0514 解密点名册_13.enc -->',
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
        <div class="tb-body" style="color:#990000;font-weight:bold;">别猜了，第 13 个座位一直留给你。密码是今天日期 0514，解开你的点名册看看吧。</div>
      </div>
    `,
    onVisitClue: 'bbs',
  },
  xiaonei_profile: {
    url: 'http://xiaonei.com/profile.do?id=574120983',
    title: '校内网 - 林小雨的个人主页 (账号已注销快照)',
    keywords: ['林小雨', '574120983', '小雨', '注销'],
    snippet: '该用户已于 2008-11-18 注销校内网账号，但最近一次访问足迹显示：2009-05-14 01:42 浏览了《404号自习室相册》。',
    sourceComment: '<!-- 历史关联记录：2008-11-18 零溪镇404路 -> 2009-05-14 零溪大学404自习室 | 密码：0514 -->',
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
    onVisitClue: 'bbs',
  },
};

export const CH2_QQ_INITIAL_HISTORY = {
  xiaoyu: [
    { sender: '╰☆404自习室学姐', time: '01:36:14', text: '学弟，凌晨一点多还没睡呢？还在宿舍刷校内网？', isMe: false },
    { sender: '夜猫', time: '01:37:08', text: '嗯，刚复习完准备睡了，学姐你怎么也还没休息', isMe: true },
    { sender: '╰☆404自习室学姐', time: '01:38:52', text: '刚把 404 号自习室那张毕业留影传到【校内网相册】了。', isMe: false },
    { sender: '╰☆404自习室学姐', time: '01:41:59', text: '你打开 IE 帮我数一数，照片里到底有几个人？我们班明明只有 12 个呀……', isMe: false },
  ],
  group: [
    { sender: '李航', time: '01:20:09', text: '卧槽谁把昨晚 404 自习室的照片传校内网了？？', isMe: false },
    { sender: '周晓敏', time: '01:25:43', text: '别点开看！最右边黑门框里站着第 13 个人，而且上传者显示【陈志(已注销)】！', isMe: false },
    { sender: '李航', time: '01:33:12', text: '听说去查一下那张照片的【EXIF 信息】就能看到拍摄时间和隐藏备注……', isMe: false },
  ],
};

export const CH2_QQ_REPLIES = [
  {
    stageReq: 0,
    options: [
      {
        label: '等一下，学姐你头像也是灰色的……我这就去 IE 校内网相册看看',
        replySequence: [
          { delay: 800, text: '我一直坐在 404 最后一排，信号不太好，所以显示离线。' },
          { delay: 2000, text: '打开 IE 浏览器直接进【校内网相册】吧，记得点一下【查看 EXIF 信息】哦。' },
        ],
      },
      {
        label: '404 号自习室？去年我听过这个数字……照片里真有第 13 个人吗？',
        replySequence: [
          { delay: 900, text: '嘘……别急着问。' },
          { delay: 2100, text: '打开 IE 里的【校内网相册】自己数一数，从左到右，1、2、3……看看第 13 个站在哪。' },
        ],
      },
    ],
  },
  {
    stageReq: 1,
    options: [
      {
        label: 'EXIF 里写着 FaceCount=13！而且林小雨的注销账号刚在底下留了言！！',
        triggerCursed: true,
        replySequence: [
          { delay: 650, text: '烫烫烫烫烫烫烫烫烫烫烫烫', cursed: true },
          { delay: 1550, text: '锟斤拷锟斤拷 EXIF_0514 · 12 + 1 = 13', cursed: true },
          { delay: 2650, text: '你终于发现不对劲了。', cursed: true },
          { delay: 3800, text: '去【回收站】看宿管王叔的查寝记录，再去【千千静听】听 01:42 的录音，然后解开 D 盘的《点名册_13.enc》吧。', cursed: true },
        ],
      },
      {
        label: '你根本不是我们学校的人！谁把 404 的照片传上去的？',
        triggerCursed: true,
        replySequence: [
          { delay: 700, text: '錦贱縒閹鵑啾 锟斤拷锟斤拷', cursed: true },
          { delay: 1800, text: '去年 11 月 21 号你在极速网吧 17 号机把门关上了，可照片早就拍好了。', cursed: true },
          { delay: 3000, text: '密码是 0514，去【我的电脑】解锁《点名册_13.enc》看看第 13 行写的名字吧。', cursed: true },
        ],
      },
    ],
  },
  {
    stageReq: 2,
    options: [
      {
        label: '点名册上第 13 个人写着我的名字……这不可能！',
        triggerClimax: true,
        replySequence: [
          { delay: 700, text: '已经太迟了。', cursed: true },
          { delay: 1800, text: '像素正在还原，桌面多出来的《第13个座位.txt》看一眼吧。', cursed: true },
          { delay: 2900, text: '然后回校内网相册第 3 张照片输入核验密钥，看清第 13 张脸是谁。', cursed: true },
        ],
      },
    ],
  },
];

export const CH2_TAPE_LINES = [
  '[00:01] （沙沙电流声……空荡教学楼走廊的滴水回音）',
  '[00:04] ……2009年5月14日，凌晨一点四十二分，旧教学楼 404……',
  '[00:08] （相机快门声“咔嚓”）“奇怪，怎么闪光灯照到了门框后面？”',
  '[00:12] （低语数数声）“一、二、三……十一、十二……十三……”',
  '[00:16] （刺耳高频杂音）“点名册密码……零、五、一、四……第 13 个人就是你……”',
  '[00:20] （循环低鸣：滴—滴—校内网相册上传成功……）',
];
