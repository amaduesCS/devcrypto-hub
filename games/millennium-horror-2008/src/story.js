/**
 * 《千禧异常档案》v3.0 — 深度桌面档案库、QQ 2008 好友系统、多盘符文件系统、照片库、MP3 转写与双章节剧情脚本
 * 严守原则：零现代 Emoji、零剧透提前泄露、所有密码/线索均由玩家自行从对话/网页/文件/照片/录音/命令行中发掘。
 */

export const AFDIAN_URL = 'https://afdian.com/item/b7df8b6efec711f1826852540083324c';

/**
 * Offline checksum verifier for Chapter 2 unlock codes.
 * Format: `LX2009-<4-8 ALNUM>-<2-DIGIT CHECKSUM>`
 * where checksum = ((sum(charCode(i) * (i + 7)) + 19) % 97), zero-padded to 2 digits.
 */
export function validateChapter2Code(raw) {
  const code = String(raw || '').trim().toUpperCase();
  if (!code) return { ok: false, normalized: '' };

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
   CHAPTER 1: 2008-11-21 02:47 — 深度档案、文件、照片、音频与 QQ 好友网
   ========================================================================== */

export const PHOTOS_CH1 = [
  {
    id: 'busstop_dark',
    name: 'busstop-404-dark.jpg',
    title: '青石巷404路站台_夜拍.jpg',
    src: 'assets/photos/busstop-404-dark.jpg',
    date: '2008-11-18 03:14',
    size: '240 KB',
    dimensions: '800 x 600',
    device: 'Nokia N73 (夜间低照度)',
    caption: '青石巷 404 路站台雨夜抓拍。站牌右侧发黑的灯箱玻璃内侧似乎隐约藏着东西——尝试调高暗部曝光亮度。',
    exposureAnomaly: true,
    clueId: 'photo_busstop',
    anomalyNote: '[高曝光暗部异常检出] 灯箱玻璃暗部浮现一道直视镜头的苍白轮廓，玻璃内侧留有划痕：“404末班 / 03:14 / 1118”。',
  },
  {
    id: 'netcafe_cctv',
    name: 'netcafe-17-cctv.jpg',
    title: '极速网吧17号机监控_0314.jpg',
    src: 'assets/photos/netcafe-17-cctv.jpg',
    date: '2008-11-18 03:14:07',
    size: '236 KB',
    dimensions: '800 x 600',
    device: 'CAM-02 极速网吧大厅监控',
    caption: '陈志记者 U 盘中保留的 11 月 18 日凌晨监控帧。17 号机屏幕仍泛着蓝光，注意左上角漆黑的玻璃后门外侧。',
    exposureAnomaly: true,
    clueId: 'photo_cctv',
    anomalyNote: '[高曝光暗部异常检出] 极速网吧漆黑的后门玻璃外，正贴着一道脸色惨白的身影直勾勾盯向 17 号机方向！',
  },
  {
    id: 'qzone_sunset',
    name: 'qzone-diary-photo.jpg',
    title: '20081019_404路夕阳.jpg',
    src: 'assets/photos/qzone-diary-photo.jpg',
    date: '2008-10-19 17:22',
    size: '139 KB',
    dimensions: '800 x 600',
    device: 'Nokia N73',
    caption: '林小雨 QQ 空间相册里唯一公开的留影。十九岁生日那天傍晚，她在青石巷 404 路站牌旁回望街口。',
    exposureAnomaly: false,
    clueId: null,
    anomalyNote: '这是一张普通的秋日黄昏照片。右下角相机日期清晰地写着：2008/10/19。',
  },
  {
    id: 'corridor_shadow',
    name: 'corridor-404-shadow.jpg',
    title: '极速网吧后门走廊.jpg',
    src: 'assets/photos/corridor-404-shadow.jpg',
    date: '2008-11-18 03:14',
    size: '225 KB',
    dimensions: '800 x 600',
    device: '手机夜拍缓存',
    caption: '极速网吧通往青石巷的后门走廊。惨白日光灯下，一串湿漉漉的泥脚印一直延伸到尽头微掩的木门里。',
    exposureAnomaly: false,
    clueId: null,
    anomalyNote: '泥脚印只在地面留下了一路进门的痕迹，没有离开的脚印。',
  },
];

export const TT_TRACKS_CH1 = [
  {
    id: 'bgm_musicbox',
    idx: 0,
    title: '01. 2008深夜电台 - 褪色八音盒.mp3',
    src: 'assets/audio/bgm_2008_musicbox.mp3',
    duration: 25.6,
    loop: true,
    clueId: null,
    lrc: [
      { t: 0.0, text: '[00:00] 2008 深夜电台 · 褪色八音盒 (纯音乐循环)' },
      { t: 5.0, text: '[00:05] 窗外是零溪镇微冷的十一月深秋……' },
      { t: 11.0, text: '[00:11] 电脑风扇轻响，QQ 好友列表大多已经暗下。' },
      { t: 18.0, text: '[00:18] 双击下方语音录音文件，可开启实时语音转写。' },
    ],
  },
  {
    id: 'tape_0314',
    idx: 1,
    title: '02. 录音_20081118_0314.wav (林小雨留言)',
    src: 'assets/audio/tape_0314.mp3',
    duration: 23.3,
    loop: false,
    clueId: 'tape_xiaoyu',
    lrc: [
      { t: 0.0, text: '[00:00] （磁带沙沙电流噪点……夜风吹过铁皮站牌）' },
      { t: 1.0, text: '[00:01] 喂……夜猫，你在极速网吧吗？' },
      { t: 5.0, text: '[00:05] 外面雾好大，我就在青石巷 404 路站台……' },
      { t: 9.0, text: '[00:09] 刚才末班车停了，车上一个人也没有，司机一直没有回头……' },
      { t: 15.0, text: '[00:15] 现在是凌晨三点十四分，你为什么不接我电话……' },
      { t: 19.0, text: '[00:19] 别删掉这段录音……（刺耳电流中断）' },
    ],
  },
  {
    id: 'tape_chenzhi',
    idx: 2,
    title: '03. 陈志语音备忘_青石巷U盘.mp3',
    src: 'assets/audio/tape_chenzhi.mp3',
    duration: 24.4,
    loop: false,
    clueId: 'tape_chenzhi',
    lrc: [
      { t: 0.0, text: '[00:00] （电流杂音……急促压低的男声录音）' },
      { t: 1.0, text: '[00:01] 我是零溪晚报的陈志。如果你插上了青石巷网吧的U盘，听清楚——' },
      { t: 6.5, text: '[00:06] 那张《零溪回乡登记表》根本不是政府网站！' },
      { t: 10.0, text: '[00:10] 我查了林小雨的 QQ 空间加密日记，密码是她生日 1019。' },
      { t: 15.0, text: '[00:15] 还有，用命令提示符输入 netstat，那个 404 端口一直连着 17 号机……' },
      { t: 20.5, text: '[00:20] 千万别接视频！（刺耳忙音截断）' },
    ],
  },
];

export const DESKTOP_FILES_CH1 = {
  readme: {
    id: 'readme',
    name: '新建文本文档.txt',
    content: `2008-11-20 记事：
1. 极速网吧前台说陈记者前天来找过我，留了一支银色 U 盘，回来时好像已经顺手插在主机 E 盘了。
2. 零溪吧最近老删帖，找不到的东西去百度搜关键词看【百度快照】。
3. 小雨说她前天去坐 404 路末班车回镇上，可我的好友列表里 574120983 一直灰着，QQ 空间也好几天没更新了。
4. 重要系统备份被我放进了 D 盘的备份目录里锁着，密码是那天出事的时间（四位数字）。`,
  },
  qq_autologin: {
    id: 'qq_autologin',
    name: 'QQ_AutoLogin.ini',
    content: `[QQ2008_USER_PROFILE]
UIN=318492017
Nickname=夜猫
LastNormalLogin=2008-11-18 02:55:11
LastHostIP=221.10.77.14 (极速网吧 17号机)
AbnormalDisconnect=2008-11-18 03:14:07 [REASON: FORCE_BLUE_SCREEN_0x314]
CachedQzoneURL=http://574120983.qzone.qq.com/
RecentPeerUIN=574120983
[WARNING]
OfflineMessageRelayPort=404 (UNVERIFIED_LOOPBACK)`,
  },
  qq_msgex: {
    id: 'qq_msgex',
    name: 'MsgEx_1118_断片日志.txt',
    clueId: 'c_drive_msgex',
    content: `================ QQ 2008 本地消息库残片导出 (318492017) ================
[2008-11-18 03:09:18] ぺ小雨ゞ(574120983): 夜猫，我到青石巷 404 站台了，雾太厚看不清车牌。
[2008-11-18 03:10:42] 夜猫(318492017): 别坐了，直接走回极速网吧吧，我在 17 号机等你。
[2008-11-18 03:12:55] ぺ小雨ゞ(574120983): 车停在我面前了……车里黑漆漆的没有乘客，你出来接我一下好不好？
[2008-11-18 03:13:44] 夜猫(318492017): 等一下，网吧后门玻璃外面好像站着个人一直在看我
[2008-11-18 03:14:01] [语音附件接收]: 录音_20081118_0314.wav (23秒)
[2008-11-18 03:14:05] [LOCAL_DELETE_REQUEST]: 本地用户 318492017 手动挂断语音并清空 03:14 聊天记录！
[2008-11-18 03:14:07] [KERNEL_ERR]: 远端连接未释放，会话已驻留本地 404 端口。`,
  },
  chenzhi_notes: {
    id: 'chenzhi_notes',
    name: '陈志调查笔记_未发表.txt',
    clueId: 'usb_notes',
    content: `================ 零溪晚报 · 记者调查手记（未发表稿） ================
记录人：陈志   日期：2008-11-19 22:40   存放位置：青石巷网吧 U 盘 (E:)

一、关于 404 路末班车与四起失联
自 11 月 3 日周建国失联起，半个月内青石巷周边已连续有 4 人在凌晨 03:14 消失。
我调取了零溪公交公司档案：404 路早在 2006 年就因旧桥塌方取消了末班车，但多位目击者称大雾夜里仍在站台看到亮着昏黄车灯的空车。

二、假借名义的《零溪回乡登记表》
今晚在贴吧有人放出一个“零溪回乡登记”页面，原网址已 404，仅剩百度快照。
经我查证，该表绝非镇政府制作——只要你的名字被写进表格，系统就会不断向你在 03:14 联系过的电脑推送离线消息，直到把连接者拉进名单。

三、给 17 号机夜猫同学的急信
小雨失联前最后联系的人是你。我托网吧网管拷下了 11 月 18 日 03:14 的监控截图（netcafe-17-cctv.jpg），画面极暗，必须用【图片和传真查看器】拉高曝光亮度才能看清后门玻璃外站着什么！
另外，请立刻做三件事：
  1. 听完本 U 盘里的【陈志语音备忘.mp3】；
  2. 去林小雨的 QQ 空间（574120983.qzone.qq.com）解开她的私密日志；
  3. 打开【命令提示符 cmd.exe】运行 netstat -ano，核实本机异常连接对应的 PID。

如果我也出现在那张表格上，记住——千万别接来自离线账号的视频请求！`,
  },
  locked_archive: {
    id: 'locked_archive',
    name: 'D:\\备份\\不要打开_0314.log',
    locked: true,
    password: '0314',
    clueId: 'log',
    content: `================ 系统异常底层连接日志 ================
[2008-11-18 03:14:00] 检测到异常远程会话注入 -> 本地主机 221.10.77.14
[2008-11-18 03:14:02] 远程端 QQ: 574120983（状态：OFFLINE / 离线）
[2008-11-18 03:14:09] 警告：远程端正在绕过 ADSL 拨号协议同步本地摄像头驱动！
[2008-11-18 03:14:17] 特征哈希匹配：零溪镇归返名单 #05 [林小雨] — 状态：正在回来
[2008-11-21 03:14:00] 警告：同一节点已重新建立连接。若接通视频会话，本地身份将被覆盖。

[基础破局指令]
请打开 IE6 浏览器搜索“零溪网警”，提交本日志封存核验码：【LX-2008-0314-983】以强制切断 574120983 端口。

[深度取证备注]
若仅执行硬封存，林小雨残留在 404 节点中的最后一段信号也将一并湮灭；
如需同时剥离恶意外壳并保存她的真实回声，上报时还需填写：
  1. 来自林小雨 QQ 空间私密日志的【情感锚点密钥】；
  2. 通过命令提示符 (netstat -ano) 查明的【异常连接本地进程 PID】。`,
  },
  trash_duty: {
    id: 'trash_duty',
    name: '已删除_网吧值班记录.txt',
    clueId: 'trash',
    content: `[极速网吧 2008-11-18 凌晨监控抄录 — 管理员备忘]
02:55  17号机（夜猫 / IP: 221.10.77.14）上机，登录 QQ 318492017。
03:11  室外大雾，404路末班车在青石巷口停靠 3 分钟，车上无乘客。
03:14  17号机突然蓝屏重启，同秒后门监控拍到有人站在走廊门口盯着 17 号机看，但网吧登记表上当时只有 17 号机一个人。
03:15  林小雨（QQ: 574120983）最后一次信号出现在青石巷 404 路站台，随后彻底失联。
备注：老板怕吓跑通宵客人，让把这条值班记录删进回收站。`,
  },
  trash_apology: {
    id: 'trash_apology',
    name: '已删除_写给小雨的道歉草稿.txt',
    clueId: 'trash_apology',
    content: `写给小雨（未发送 · 2008-11-18 07:15 草稿）：

小雨，对不起，对不起。
凌晨三点十四分你发语音过来的时候，我真的不是故意挂断、也不是故意删掉聊天记录的。
我一抬头看见极速网吧后门漆黑的玻璃外面站着一个人影，脸色惨白一直在看我，我吓得手全在抖，脑子一片空白就把网线扯松了，还以为删掉消息就能当什么都没发生。

天亮以后我跑去青石巷 404 路站台找你，只看见站牌湿漉漉的，地上什么也没有。
如果你能看到这条消息，能不能回我一句……哪怕在空间留个言也好。`,
  },
  cursed_txt: {
    id: 'cursed_txt',
    name: '新建文本文档 (2).txt',
    autoTypeLines: [
      '你终于看见了。',
      '2008年11月18日 03:14，青石巷404路站台，雾很大。',
      '我给你发了那么多条消息，你为什么把那段录音删掉了？',
      '不对……',
      '站在后门玻璃外面的那个人，根本不是我。',
      '它借着我的离线头像，顺着 404 端口爬进你的电脑里了。',
      '烫烫烫烫烫烫烫烫烫烫烫烫烫烫烫',
      '锟斤拷锟斤拷锟斤拷 STOP: 0x00000314',
      '别接它的视频！！把端口封存——或者把我真正的回声带出去。',
    ],
  },
};

export const QQ_BUDDIES_CH1 = [
  {
    id: 'xiaoyu',
    group: 'friends',
    name: 'ぺ小雨ゞ',
    uin: '574120983',
    avatar: 'assets/avatars/xiaoyu.png',
    online: false,
    sig: '一个人的狂欢，一群人的寂寞',
    cursedSig: '（自动回复）我现在不在。 | 2008-11-18 03:14',
    ip: '221.10.77.*',
    hasQzone: true,
    initialMessages: [
      { sender: 'ぺ小雨ゞ', time: '02:41:12', text: '在吗？还没睡呢吧夜猫', isMe: false },
      { sender: '夜猫', time: '02:42:05', text: '刚通宵完回来，正在挂着千千静听呢', isMe: true },
      { sender: 'ぺ小雨ゞ', time: '02:44:31', text: '我还以为你又去极速网吧刷图了', isMe: false },
      { sender: 'ぺ小雨ゞ', time: '02:46:55', text: '对了，你刚才有去百度贴吧看【零溪吧】吗？', isMe: false },
    ],
    historyLog: [
      { date: '2008-11-16', lines: [
        '21:14:08 ぺ小雨ゞ: 夜猫，我把十九岁生日在404站牌拍的照片传到QQ空间啦，记得去踩空间！',
        '21:16:33 夜猫: 哈哈好嘞，待会儿去留言板给你刷火星文。',
      ]},
      { date: '2008-11-17', lines: [
        '22:40:19 ぺ小雨ゞ: 明天凌晨我值完晚班坐404路回来，要顺路去极速网吧找你喝热奶茶吗？',
        '22:42:05 夜猫: 行啊，我肯定在17号机通宵呢，到了喊我一声。',
        '22:43:11 ぺ小雨ゞ: 说好了不许放鸽子！我还写了篇私密日志留给你，密码你肯定猜得到。',
      ]},
      { date: '2008-11-18', cursed: true, lines: [
        '03:14:05 [系统提示] — 该段聊天记录与语音附件已被本地用户手动删除',
        '03:14:07 [系统警告] — 远端节点 574120983 未正常断开（残留本地端口：404）',
      ]},
    ],
  },
  {
    id: 'bingfeng',
    group: 'friends',
    name: '冰封の泪',
    uin: '289104421',
    avatar: 'assets/avatars/bingfeng.png',
    online: true,
    sig: '你转身的一瞬，我萧条了一生丶',
    ip: '222.183.53.*',
    initialMessages: [
      { sender: '冰封の泪', time: '02:39:14', text: '夜猫你还在啊？刚群里都在说小雨的事，你和她最近有联系没？', isMe: false },
    ],
    historyLog: [
      { date: '2008-11-19', lines: [
        '19:22:10 冰封の泪: 听说零溪晚报都发寻人启事了，我踩小雨空间发现她最新那篇日志居然上了密码锁。',
        '19:24:01 冰封の泪: 她那人最偷懒了，密码八成又是个人档里写的生日什么的。',
      ]},
    ],
    replies: [
      {
        label: '刚才小雨的灰头像竟然给我发消息了！她空间地址是多少？',
        clueId: 'chat_bingfeng',
        replySequence: [
          { delay: 800, text: '卧槽别吓我啊……她失联都三天了，手机一直关机怎么可能登 QQ！' },
          { delay: 2000, text: '她空间地址就是 574120983.qzone.qq.com ，你点上面聊天工具栏的【QQ空间】按钮也能直接进。' },
          { delay: 3200, text: '对了，她空间里藏了篇 11 月 17 号写的加密日志，她平时设密码特别喜欢用四位生日日期，你去她空间【个人档】看一眼就知道！' },
        ],
      },
      {
        label: '零溪吧里大家都在讨论 404 路末班车，你知道内情吗？',
        clueId: 'chat_bingfeng',
        replySequence: [
          { delay: 850, text: '镇上老人说 404 路前年早就停开末班车了，可这月雾大的晚上总有人说在青石巷站台看见空车停着。' },
          { delay: 2100, text: '你快去 IE 浏览器进【零溪吧】看看置顶和讨论帖，听说有个叫陈志的记者也在查这事，而且他发完帖子人也不见了。' },
        ],
      },
    ],
  },
  {
    id: 'zhanshen',
    group: 'friends',
    name: '╰☆网吧战神',
    uin: '610482913',
    avatar: 'assets/avatars/zhanshen.png',
    online: true,
    sig: 'TBC 卡拉赞来暴力奶骑，极速网吧包夜走起！',
    ip: '221.10.77.*',
    initialMessages: [
      { sender: '╰☆网吧战神', time: '02:34:50', text: '哥们今晚怎么没来极速网吧包夜？17 号机一直给你留着呢', isMe: false },
    ],
    historyLog: [
      { date: '2008-11-18', lines: [
        '03:20:11 ╰☆网吧战神: 喂夜猫你刚才怎么脸色煞白地从17号机跑了？耳机都没摘差点把主机拖倒！',
        '03:22:45 ╰☆网吧战神: 网管说你把回收站里塞了一堆东西，连网线都被你踢松了。',
      ]},
    ],
    replies: [
      {
        label: '11月18号凌晨三点我在极速网吧 17 号机到底发生了什么？',
        clueId: 'chat_zhanshen',
        replySequence: [
          { delay: 850, text: '你真断片了啊？那天凌晨三点十四分，你坐 17 号机打着打着字突然猛地转头看后门玻璃，吓得脸全白了！' },
          { delay: 2050, text: '我隔两排看着你疯狂在电脑上点删除，紧接着 17 号机就“啪”地一下蓝屏了！你什么也没说直接冲出网吧大门。' },
          { delay: 3250, text: '哦对了！第二天零溪晚报有个姓陈的记者来网吧找你，调了监控还留了一支 U 盘，前台已经帮你插在这台电脑的【E 盘】里了，你快去【我的电脑】看看！' },
        ],
      },
      {
        label: '极速网吧的内网首页还能打开吗？',
        clueId: 'chat_zhanshen',
        replySequence: [
          { delay: 800, text: '能啊！在 IE 浏览器收藏夹里点【极速网吧内网】，或者直接输 http://192.168.1.1/netcafe/ 就能看到 17 号机的上机日志和失物招领。' },
          { delay: 1950, text: '对了，你那天删掉的东西说不定还在桌面的【回收站】里没清空呢，快翻翻。' },
        ],
      },
    ],
  },
  {
    id: 'chenzhi',
    group: 'friends',
    name: '陈志_零溪晚报',
    uin: '183920441',
    avatar: 'assets/avatars/chenzhi.png',
    online: false,
    sig: '记者手记：有些网页 404 了，但它还在抓取活人。',
    ip: '222.183.51.*',
    initialMessages: [
      { sender: '陈志_零溪晚报', time: '2008-11-19 23:04', text: '夜猫同学，我是零溪晚报的记者陈志。关于林小雨 18 日凌晨失联的事，我留了一支 U 盘在青石巷极速网吧前台，请务必查看。', isMe: false },
    ],
    historyLog: [
      { date: '2008-11-19', lines: [
        '22:55:12 陈志_零溪晚报: 刚才我在百度快照里查到一张极其诡异的《零溪回乡登记表》，连我自己名字都在上面……',
        '23:04:01 陈志_零溪晚报: 如果我今晚之后不再上线，切记用命令提示符查一下本机 404 端口。',
      ]},
    ],
    replies: [
      {
        label: '陈记者，您在吗？百度快照里的归返名单上怎么也有您的名字？',
        clueId: 'chat_chenzhi',
        replySequence: [
          { delay: 950, text: '（离线自动回复）如本账号无法回复，说明我已被列入名单。' },
          { delay: 2200, text: '（离线自动回复）请立刻打开【我的电脑 -> 可移动磁盘 (E: 青石巷网吧U盘)】，查看监控截图并播放我留下的语音备忘。' },
          { delay: 3400, text: '（离线自动回复）监控图极暗，必须使用【Windows 图片和传真查看器】调高暗部曝光；并打开【cmd.exe】输入 netstat -ano。' },
        ],
      },
    ],
  },
  {
    id: 'group',
    group: 'groups',
    name: '零溪中学05级(3)班',
    uin: '8410294',
    avatar: 'assets/avatars/group.png',
    online: true,
    isGroup: true,
    sig: '群公告：近期镇上夜间大雾，同学切勿深夜独自乘坐404路！',
    ip: '群成员 4/12',
    initialMessages: [
      { sender: '╰☆网吧战神', time: '02:30:11', text: '卡拉赞开组了来个奶骑啊！！', isMe: false },
      { sender: '冰封の泪', time: '02:38:44', text: '别打本了，你们看【零溪吧】没，镇上 404 路站台又出事了', isMe: false },
      { sender: '╰☆网吧战神', time: '02:40:02', text: '哈？真的假的？我去百度搜一下“零溪吧”看看', isMe: false },
      { sender: '冰封の泪', time: '02:43:19', text: '听说林小雨（574120983）前天坐 404 路之后就没回学校，群里谁见过她？', isMe: false },
    ],
    historyLog: [
      { date: '2008-11-18', lines: [
        '18:10:02 班长: 各位同学，林小雨家长今天来学校找人了，她从 18 号凌晨三点多就失联了，有线索请立刻告知。',
      ]},
    ],
    replies: [
      {
        label: '大家别急，我在查零溪吧和新闻，有人还记得小雨失联前发过什么吗？',
        replySequence: [
          { delay: 900, sender: '冰封の泪', text: '她 17 号晚上在 QQ 空间写了篇加密日志，题目写着是给你的，你快去她空间看看！' },
          { delay: 2200, sender: '╰☆网吧战神', text: '还有陈记者留在极速网吧的 U 盘，已经插你电脑 E 盘上了！' },
        ],
      },
    ],
  },
];

// Main investigation branching replies with ぺ小雨ゞ
export const QQ_XIAOYU_REPLIES_CH1 = [
  {
    stageReq: 0,
    options: [
      {
        label: '我还没看零溪吧，镇上出什么事了？',
        sendFileAfter: true,
        replySequence: [
          { delay: 850, text: '没什么……就是外面雾好大。' },
          { delay: 2000, text: '我三天前去坐 404 路末班车，车停在站台一直没开走。' },
          { delay: 3200, text: '你帮我去 IE 浏览器百度一下【零溪吧】或者搜一下我的号 574120983 好不好？顺便把这张站台照片传给你。' },
        ],
      },
      {
        label: '等一下，你头像怎么是灰色的？你隐身了吗？',
        sendFileAfter: true,
        replySequence: [
          { delay: 950, text: '（自动回复）我现在不在。' },
          { delay: 2100, text: '我没有隐身呀。只是我好像……再也上不了线了。' },
          { delay: 3300, text: '你去百度搜一下 574120983 就知道了。我把那天在站台拍的照片发你，画面很暗，你放大调亮看看。' },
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
          { delay: 650, text: '烫烫烫烫烫烫烫烫烫烫烫烫烫烫', cursed: true },
          { delay: 1550, text: '锟斤拷锟斤拷锟斤拷錦贱縒閹鵑啾', cursed: true },
          { delay: 2650, text: '（自动回复）我现在不在。', cursed: true },
          { delay: 3750, text: '你在极速网吧 17 号机把那段 03:14 录音删了，我给你放回【回收站】和【千千静听】里了。', cursed: true },
          { delay: 4950, text: '听完录音，再去看看我空间里留给你的那篇日志……', cursed: true },
        ],
      },
      {
        label: '别装神弄鬼了，是不是盗号木马？',
        triggerCursed: true,
        replySequence: [
          { delay: 600, text: '錦贱縒閹鵑啾 锟斤拷锟斤拷锟斤拷', cursed: true },
          { delay: 1650, text: '木马知道你 11 月 18 号凌晨 03:14 在极速网吧 17 号机删了什么吗？', cursed: true },
          { delay: 2850, text: '去打开【回收站】、【千千静听】和我的【QQ空间】吧。', cursed: true },
        ],
      },
    ],
  },
  {
    stageReq: 2,
    options: [
      {
        label: '我已经查到归返名单和异常日志了……站台玻璃里的不是你，对吗？',
        triggerClimax: true,
        replySequence: [
          { delay: 700, text: '太迟了……它听见了。', cursed: true },
          { delay: 1850, text: '状态栏早就变成【正在回来】了，它在接管 404 端口。', cursed: true },
          { delay: 3000, text: '桌面上多出了新建文本文档 (2).txt，快看一眼！千万别接它的视频！', cursed: true },
        ],
      },
    ],
  },
];

// Non-spoiler Detective Journal Clue Catalog (only revealed AFTER discovery!)
export const CLUE_CATALOG_CH1 = [
  { id: 'tieba', cat: '网页取证', title: '零溪吧失踪讨论帖', detail: '青石巷本月接连有四人于凌晨 03:14 在 404 路站台失联，贴吧提到「574120983」与已失效的「零溪回乡登记」快照。' },
  { id: 'news', cat: '网页取证', title: '零溪晚报寻人启事', detail: '林小雨（QQ: 574120983）已于 2008-11-18 03:14 失联超 72 小时。新闻提醒如收到离线视频请求，应向「零溪网警」上报。' },
  { id: 'snapshot', cat: '网页取证', title: '百度快照：零溪镇异常归返登记表', detail: '名单列出陈志已“回来”，林小雨“正在回来”，夜猫“等待连接”。网页源代码藏有陈志留下的警告注释。' },
  { id: 'qzone_profile', cat: 'QQ空间', title: '林小雨 QQ 空间个人档', detail: '林小雨个人档记录：天秤座，生日为 10 月 19 日，家乡青石巷。相册照片亦印有 2008/10/19。' },
  { id: 'qzone_diary', cat: 'QQ空间', title: '私密日志解锁：写给夜猫的真相', detail: '以生日密码 1019 解开私密日志。原来小雨并未诅咒你，而是被 404 节点困住信号；日志留有情感锚点密钥：【ECHO-1019】。' },
  { id: 'chat_bingfeng', cat: '人物对话', title: '冰封の泪的线索', detail: '同学冰封の泪告知了林小雨 QQ 空间地址（574120983.qzone.qq.com），并指出她习惯用生日设日志密码。' },
  { id: 'chat_zhanshen', cat: '人物对话', title: '网吧战神的目击证词', detail: '11 月 18 日 03:14 你在极速网吧 17 号机惊恐删除记录后机器蓝屏；陈记者留下了 U 盘插在本机 E 盘。' },
  { id: 'chat_chenzhi', cat: '人物对话', title: '陈志记者离线自动回复', detail: '陈志叮嘱检查 E 盘青石巷网吧 U 盘中的监控截图与语音备忘，并使用命令行核查端口。' },
  { id: 'c_drive_msgex', cat: '本地档案', title: 'C 盘断片聊天记录', detail: 'MsgEx_1118 证实 03:14:05 是你本人因恐惧手动删除了小雨的语音，导致 404 端口未正常释放。' },
  { id: 'trash', cat: '本地档案', title: '回收站：极速网吧值班记录', detail: '03:14 17 号机蓝屏同秒，后门监控拍到有人影盯向机位，老板下令将该记录删进回收站。' },
  { id: 'trash_apology', cat: '本地档案', title: '回收站：未发送的道歉草稿', detail: '18 日清晨你曾写下道歉草稿，坦白因看见后门玻璃外的惨白人影而惊慌删掉小雨留言。' },
  { id: 'usb_notes', cat: '本地档案', title: 'E 盘 U 盘：陈志未发表手记', detail: '陈志查明 404 路早在 2006 年停开末班车，归返登记表非政府网站，并要求增强监控截图亮度与检查 netstat。' },
  { id: 'photo_busstop', cat: '照片与音频', title: '高曝光检出：404 站台灯箱暗影', detail: '将 busstop-404-dark.jpg 曝光拉高后，灯箱玻璃内浮现苍白轮廓与刻字「404末班 / 03:14 / 1118」。' },
  { id: 'photo_cctv', cat: '照片与音频', title: '高曝光检出：极速网吧后门人影', detail: '将 netcafe-17-cctv.jpg 曝光拉高后，漆黑后门玻璃外惊现贴窗凝视 17 号机的苍白人影。' },
  { id: 'tape_xiaoyu', cat: '照片与音频', title: '千千静听：林小雨 03:14 语音', detail: '真实语音证实 03:14 有一辆无乘客、司机不回头的 404 末班车停在青石巷站台，她哀求你别删录音。' },
  { id: 'tape_chenzhi', cat: '照片与音频', title: '千千静听：陈志 U 盘语音备忘', detail: '陈志语音指出归返表非政府站点、小雨空间日志密码为 1019，并要求用 cmd 输入 netstat 查 404 端口。' },
  { id: 'cmd_netstat', cat: '系统底层', title: 'cmd.exe 端口取证：PID 404', detail: 'netstat -ano 查明本地 4040 端口正与 574.120.983:314 保持 ESTABLISHED，关联进程 PID 为【404】。' },
  { id: 'log', cat: '系统底层', title: 'D 盘加密日志核验码', detail: '以 0314 解开 D:\\备份\\不要打开_0314.log，获得提交给「零溪网警」的端口封存核验码：【LX-2008-0314-983】。' },
];

/* ==========================================================================
   CHAPTER 2: 2009-05-14 01:42 — 《2009 校内网相册 · 404号自习室》
   ========================================================================== */

export const PHOTOS_CH2 = [
  {
    id: 'ch2_class',
    name: '09毕业留影_全班12人.jpg',
    title: '09毕业留影_全班12人.jpg',
    src: 'assets/xiaonei-class-photo.jpg',
    date: '2009-05-14 01:42:13',
    size: '21 KB',
    dimensions: '800 x 520',
    device: 'Canon PowerShot A590 IS',
    caption: '拍摄于旧教学楼 404 号自习室门口。全班一共 12 名同学到齐，注意最右侧漆黑门框暗处。',
    exposureAnomaly: true,
    clueId: 'ch2_photo_boost',
    anomalyNote: '[高曝光暗部异常检出] 最右侧门框阴影里果然站着第 13 个模糊人影，衣领样式酷似 2008 年秋装外套！',
  },
  {
    id: 'ch2_room',
    name: '404自习室_0142.jpg',
    title: '404自习室_0142.jpg',
    src: 'assets/xiaonei-404-room.jpg',
    date: '2009-05-14 01:42:00',
    size: '11 KB',
    dimensions: '800 x 520',
    device: 'Nokia N73 校园夜拍',
    caption: '23:00 拉闸熄灯后的 404 号自习室，第 13 号靠窗座位电脑屏幕自行亮起。',
    exposureAnomaly: false,
    clueId: null,
    anomalyNote: '空荡教室内只有最后一排第 13 号座位泛出蓝白屏幕光。',
  },
  {
    id: 'ch2_corrupted',
    name: '胶片扫描_EXIF损坏_13.jpg',
    title: '胶片扫描_EXIF损坏_13.jpg',
    src: 'assets/xiaonei-corrupted-13.jpg',
    date: '2009-05-14 01:42:13',
    size: '24 KB',
    dimensions: '800 x 520',
    device: 'CORRUPTED_JPEG_BLOCK',
    caption: '对合影最右侧门框放大 400% 后的损坏底片扫描。需在 IE6 校内网相册中输入点名册核验密钥还原。',
    exposureAnomaly: true,
    clueId: 'ch2_photo_boost',
    anomalyNote: '[高曝光像素分析] 损坏像素块的轮廓比例与当前登录账号【夜猫】高度吻合（99.7%）。',
  },
];

export const TT_TRACKS_CH2 = [
  {
    id: 'ch2_bgm',
    idx: 0,
    title: '01. 2009毕业季 - 宿舍走廊风铃.mp3',
    src: 'assets/audio/bgm_2008_musicbox.mp3',
    duration: 25.6,
    loop: true,
    clueId: null,
    lrc: [
      { t: 0.0, text: '[00:00] 2009 毕业季 · 宿舍走廊风铃' },
      { t: 8.0, text: '[00:08] 零溪大学旧教学楼四层，熄灯后的午夜风声……' },
      { t: 16.0, text: '[00:16] 切换第 2 首录音可听取 404 自习室 01:42 异常采集音频。' },
    ],
  },
  {
    id: 'ch2_tape',
    idx: 1,
    title: '02. 404自习室_0142录音.wav [未知来源]',
    src: null, // Atmospheric WebAudio synth tape
    duration: 24.0,
    loop: false,
    clueId: 'tape',
    lrc: [
      { t: 0.0, text: '[00:00] （沙沙电流声……空荡教学楼走廊的滴水回音）' },
      { t: 4.0, text: '[00:04] ……2009年5月14日，凌晨一点四十二分，旧教学楼 404……' },
      { t: 8.0, text: '[00:08] （相机快门声“咔嚓”）“奇怪，怎么闪光灯照到了门框后面？”' },
      { t: 12.0, text: '[00:12] （低语数数声）“一、二、三……十一、十二……十三……”' },
      { t: 16.0, text: '[00:16] （刺耳高频杂音）“点名册密码……零、五、一、四……第 13 个人就是你……”' },
      { t: 20.0, text: '[00:20] （循环低鸣：滴—滴—校内网相册上传成功……）' },
    ],
  },
];

export const DESKTOP_FILES_CH2 = {
  readme: {
    id: 'readme',
    name: '2009-05-14_值班备忘.txt',
    content: `2009-05-14 宿舍备忘：
1. 离去年 11 月零溪镇那件事已经过去半年了，我转来零溪大学读大一，以为一切都结束了。
2. 昨晚全班 12 个人在旧教学楼【404号自习室】拍了毕业季留影，不知谁用已注销的账号传到了【校内网相册】。
3. 打开 IE 浏览器进校内网相册看看，点一下【查看 EXIF 信息】或用【图片和传真查看器】拉高曝光，那张合影最右边的门缝里绝对不对劲！
4. D 盘【404自习室档案】里多出了一个加密文件《点名册_13.enc》，密码是四位数字日期，应该藏在相册 EXIF 或 01:42 的自习室录音里。`,
  },
  trash_note: {
    id: 'trash_note',
    name: '已删除_宿管查寝登记_0514.txt',
    clueId: 'trash',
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
    clueId: 'log',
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
    photoId: 'ch2_class',
    title: '09毕业留影_全班12人.jpg',
    src: 'assets/xiaonei-class-photo.jpg',
    caption: '拍摄于旧教学楼 404 号自习室门口。全班一共 12 名同学到齐，没人注意到最右边漆黑门框里站着谁。',
    exif: [
      ['Camera Model', 'Canon PowerShot A590 IS (2009)'],
      ['DateTimeOriginal', '2009:05:14 01:42:13'],
      ['Exposure / ISO', '1/8 sec · f/2.6 · ISO-1600 (强闪光)'],
      ['FaceCount_Detected', '13 （警告：人工点名 12 人，检测到第 13 张异常人脸！）'],
      ['GPS / Upload IP', '221.10.77.404（与 2008-11-18 零溪镇节点同网段）'],
      ['UserComment (隐藏)', '0514 / 不要回头数第13个人 / 加密点名册日期密码'],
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
    photoId: 'ch2_room',
    title: '404自习室_0142.jpg',
    src: 'assets/xiaonei-404-room.jpg',
    caption: '23:00 拉闸熄灯后的 404 号自习室。最后一排第 13 号靠窗座位上，一台老式电脑屏幕却自己亮着。',
    exif: [
      ['Camera Model', 'Nokia N73 校园夜拍模式'],
      ['DateTimeOriginal', '2009:05:14 01:42:00'],
      ['LocationTag', '旧教学楼四层 404 号自习室 · 13 号座位'],
      ['LightMeter', '0.1 lux（熄灯状态异常光源）'],
      ['UserComment (隐藏)', '宿管王叔的查寝记录被删进了回收站；留意当晚四位日期'],
    ],
    comments: [
      { user: '周晓敏', time: '2009-05-14 01:21', text: '天啊，404 不是昨晚 11 点就锁门了吗？那台亮着的电脑界面好像还是 XP 蓝天白云壁纸……' },
      { user: '陈志 [已注销]', time: '2009-05-14 01:39', cursed: true, text: '去【回收站】和【千千静听】里听 01:42 的那段录音，千万别坐第 13 号位。' },
    ],
  },
  {
    id: 'corrupted_13',
    idx: 3,
    photoId: 'ch2_corrupted',
    title: '胶片扫描_EXIF损坏_13.jpg',
    src: 'assets/xiaonei-corrupted-13.jpg',
    caption: '对合影最右侧门框区域放大 400% 后的损坏底片扫描。JPEG 像素块严重错位，需要【点名册_13.enc】中的人脸核验密钥才能还原。',
    exif: [
      ['FileStatus', 'CORRUPTED_JPEG_BLOCK (0x0514)'],
      ['DateTimeOriginal', '2009:05:14 01:42:13'],
      ['FaceMatch_Hash', '99.7% 匹配当前登录用户【夜猫】'],
      ['RequiredKey', '需解密 D:\\404自习室档案\\点名册_13.enc 获取人脸核验密钥'],
    ],
    comments: [
      { user: '校内网系统提示', time: '2009-05-14 01:42', cursed: true, text: '该照片触发异常圈人请求：有人试图将【夜猫】标记为本相册第 13 位成员。' },
    ],
    isClimaxPhoto: true,
  },
];

export const QQ_BUDDIES_CH2 = [
  {
    id: 'xiaoyu',
    group: 'friends',
    name: '╰☆404自习室学姐',
    uin: '404051413',
    avatar: 'assets/avatars/xiaoyu.png',
    online: false,
    sig: '丶404熄灯以后，别回头数人头灬',
    cursedSig: '（自动回复）第 13 个座位空着呢。 | 2009-05-14 01:42',
    ip: '221.10.77.404',
    initialMessages: [
      { sender: '╰☆404自习室学姐', time: '01:36:14', text: '学弟，凌晨一点多还没睡呢？还在宿舍刷校内网？', isMe: false },
      { sender: '夜猫', time: '01:37:08', text: '嗯，刚复习完准备睡了，学姐你怎么也还没休息', isMe: true },
      { sender: '╰☆404自习室学姐', time: '01:38:52', text: '刚把 404 号自习室那张毕业留影传到【校内网相册】了。', isMe: false },
      { sender: '╰☆404自习室学姐', time: '01:41:59', text: '你打开 IE 帮我数一数，照片里到底有几个人？我们班明明只有 12 个呀……', isMe: false },
    ],
    historyLog: [
      { date: '2009-05-13', lines: [
        '23:55:10 ╰☆404自习室学姐: 旧教学楼四楼晚上很安静，拍毕业照不会有人打扰。',
      ]},
      { date: '2009-05-14', cursed: true, lines: [
        '01:42:13 [系统提示] — EXIF_FACE_COUNT 写入完成 (13/12)',
      ]},
    ],
  },
  {
    id: 'lihang',
    group: 'friends',
    name: '李航_09计科',
    uin: '90514001',
    avatar: 'assets/avatars/zhanshen.png',
    online: true,
    sig: '毕业季通宵写论文，求别挂科',
    ip: '10.14.4.18',
    initialMessages: [
      { sender: '李航_09计科', time: '01:28:04', text: '夜猫你快看校内网！昨晚 404 的合影最右边黑门框里绝对多出一个人！', isMe: false },
    ],
    historyLog: [
      { date: '2009-05-14', lines: [
        '01:15:30 李航_09计科: 我数了三遍，前排 6 个后排 6 个，咱班就 12 个人啊！',
      ]},
    ],
    replies: [
      {
        label: '那张照片能用图片查看器拉高暗部曝光吗？',
        replySequence: [
          { delay: 800, text: '能！在校内网相册里点【在图片查看器中暗部增强】，或者直接进【我的电脑 -> D盘】都能打开照片拉亮度！' },
          { delay: 2000, text: '不过我劝你做好心理准备，还要记得点一下相册里的【查看照片 EXIF 信息】！' },
        ],
      },
    ],
  },
  {
    id: 'group',
    group: 'groups',
    name: '零溪大学09届自习群',
    uin: '90514404',
    avatar: 'assets/avatars/group.png',
    online: true,
    isGroup: true,
    sig: '群公告：昨晚 404 自习室拍照多出第 13 人，请勿转发那张校内网相册！',
    ip: '群成员 12/13?',
    initialMessages: [
      { sender: '李航', time: '01:20:09', text: '卧槽谁把昨晚 404 自习室的照片传校内网了？？', isMe: false },
      { sender: '周晓敏', time: '01:25:43', text: '别点开看！最右边黑门框里站着第 13 个人，而且上传者显示【陈志(已注销)】！', isMe: false },
      { sender: '李航', time: '01:33:12', text: '听说去查一下那张照片的【EXIF 信息】就能看到拍摄时间和隐藏备注……', isMe: false },
    ],
    historyLog: [],
    replies: [
      {
        label: '昨晚 404 不是 11 点就锁门了吗，宿管王叔有查寝记录吗？',
        replySequence: [
          { delay: 900, sender: '周晓敏', text: '有啊，刚才保卫科发了一份电子抄录，不知怎么跑到电脑【回收站】里去了！' },
        ],
      },
    ],
  },
];

export const QQ_XIAOYU_REPLIES_CH2 = [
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
          { delay: 3000, text: '去【我的电脑】解锁《点名册_13.enc》看看第 13 行写的名字吧。', cursed: true },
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

export const CLUE_CATALOG_CH2 = [
  { id: 'album', cat: '校内网相册', title: '404 号自习室毕业留影', detail: '已注销账号上传的 2009-05-14 相册，全班 12 人合影最右侧漆黑门框出现异常人影。' },
  { id: 'exif', cat: '校内网相册', title: 'EXIF 人脸检测异常 (13/12)', detail: '隐藏 EXIF 元数据标注 FaceCount=13、上传 IP 221.10.77.404，并提示日期密码 0514。' },
  { id: 'ch2_photo_boost', cat: '照片增强', title: '图片查看器暗部曝光检出', detail: '调高合影暗部曝光后，门框中第 13 人的轮廓与 2008 年秋装高度吻合。' },
  { id: 'bbs', cat: '校园网', title: '零溪大学 BBS / 林小雨注销主页', detail: '校园讨论帖与注销主页足迹揭示：404 从未离开零溪镇，目标正指向第 13 个座位。' },
  { id: 'trash', cat: '本地档案', title: '回收站：宿管查寝登记', detail: '宿管王叔 01:42 巡楼见 404 自习室凭空多出第 13 张木凳，黑板留有数字 0514。' },
  { id: 'tape', cat: '照片与音频', title: '千千静听：01:42 自习室录音', detail: '空荡教学楼录音传来快门声与低语数数“……十二、十三”，重复数字 0514。' },
  { id: 'log', cat: '系统底层', title: 'D 盘《点名册_13.enc》解密密钥', detail: '解开加密点名册发现第 13 位成员标注为【夜猫】，获取人脸核验密钥：【XN-2009-0514-013】。' },
];
