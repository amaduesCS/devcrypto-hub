/* ============================================================================
 * src/story-data.js — 《锦江照相馆往事》100% 合规原创悬疑推理剧本与证据库
 * 题材定位：中式复古胶片悬疑推理 / 数据恢复破案 / 反保险诈骗正能量结局
 * ============================================================================ */
'use strict';

var GAME_META = {
  title: '锦江照相馆往事',
  subtitle: '复古胶片悬疑推理解谜',
  hook: '暴雨之夜，一块来自两年前旧照相馆的故障硬盘……',
  ageTip: '适龄提示：12+ · 抵制不良游戏，拒绝盗版游戏，注意自我保护，谨防受骗上当。'
};

var ACTS = [
  {
    num: 1,
    name: '第一幕 · 雨夜来客',
    clock: '23:12',
    objective: '翻阅接单卷宗，询问老陈核实旧硬盘来历，并检查暗房胶片底片。'
  },
  {
    num: 2,
    name: '第二幕 · 暗房秘档',
    clock: '23:28',
    objective: '在暗房提亮欠曝底片与业务单墨渍，并找到四位开业密码解开加密台账。'
  },
  {
    num: 3,
    name: '第三幕 · 坏道谜踪',
    clock: '23:44',
    objective: '依据台账线索扫描并抢救人工坏道 0714，取回最后一段录音与门外底片。'
  },
  {
    num: 4,
    name: '第四幕 · 零点抉择',
    clock: '23:55',
    objective: '门外传来急促撬门声！务必反锁卷帘门，集齐完整证据直报锦江经侦。'
  }
];

var CHARACTERS = {
  zhouchen: { name: '周沉（我）', role: '星火数据恢复值班技术员', avatar: 'assets/avatars/zhouchen.png' },
  dianzhang: { name: '店长老周', role: '星火电脑城 B区14号店长', avatar: 'assets/avatars/dianzhang.png' },
  laochen: { name: '隔壁老陈', role: 'B区12号主板与硬盘专修', avatar: 'assets/avatars/laochen.png' },
  baoan_li: { name: '保安老李', role: '星火物业夜班巡逻', avatar: 'assets/avatars/baoan_li.png' },
  guming: { name: '顾明', role: '锦江老照相馆修图师', avatar: 'assets/avatars/guming.png' }
};

var INITIAL_DIALOGUES = [
  {
    who: 'dianzhang',
    time: '23:09',
    text: '小周，暴雨刚下起来，内网显示你刚接了一笔三百元现金单？客户没留证件，只放下一块锈蚀的 80G 希捷老盘，便签写着“锦江老照相馆旧盘，零点前恢复”。'
  },
  {
    who: 'laochen',
    time: '23:11',
    text: '等等！建设路那家锦江老照相馆的 80G 希捷盘？两年前的 3 月 18 日打烊前，照相馆老板顾明神色慌张在我店里买了同款硬盘，第二天铺子就关门停业、人也没了音讯！'
  },
  {
    who: 'baoan_li',
    time: '23:12',
    text: '小周，刚穿黑雨衣送盘的那位访客好像没走远，B区走廊雨大灯光暗，你先把卷帘门插销看紧，别轻信来取盘的陌生人。'
  }
];

var DIALOGUE_ACTIONS = [
  {
    id: 'ask_laochen',
    minAct: 1,
    label: '追问老陈：顾明当年买盘时说了什么？',
    clueId: 'qq_laochen_guming',
    replyWho: 'laochen',
    replyTime: '23:14',
    replyText: '老顾当时压低声音问我：“如果有人强行抢盘格式化，能不能把重要底片和账本藏进人工坏道里？”我教了他用扇区隔离工具标记坏道。你快去暗房检查盘里的老照片，再去听听他留下的录音磁带！'
  },
  {
    id: 'check_receipt_note',
    minAct: 1,
    label: '核对盘内摘要：补拍修图委托单记录',
    clueId: 'summary_note',
    replyWho: 'guming',
    replyTime: '存档手记',
    replyText: '【顾明手记摘录】近半年城西「福寿堂代办处」多次加急委托精修黑白肖像。可奇怪的是，前三位独居长者竟然全在交片后整整七天突发意外理赔！加密台账的密码是我最不会忘的四位数字——照相馆开业日，也是挂历红字标着的那天。'
  },
  {
    id: 'ask_baoan_act3',
    minAct: 3,
    label: '联系保安老李：确认 B区14号门外动静',
    clueId: 'baoan_warning',
    replyWho: 'baoan_li',
    replyTime: '23:47',
    replyText: '不好！我刚在走廊拐角手电一照，有个人披着深色防水雨衣蹲在你铺子玻璃门边，手里还举着一台旧数码相机！你千万立刻反锁卷帘门，抓紧把坏道 0714 里的铁证导出来上报警方！'
  }
];

var PHOTOS = [
  {
    id: 'portrait01',
    label: '委托单02',
    title: '锦江照相馆 · 委托单 #02（李德福）',
    src: 'assets/photos/studio-portrait-01.jpg',
    caption: '2004/11/06 原始肖像成片 · 画面曝光正常，可对照其余委托底片。',
    unlocked: true,
    hasPuzzle: false
  },
  {
    id: 'order04',
    label: '04号底片',
    title: '委托单 #04 RAW 底片（欠曝异常）',
    src: 'assets/photos/studio-order04-raw.jpg',
    caption: '2005/03/12 拍摄 · 右侧深色幕帘暗部严重欠曝，请拖动曝光滑条至 320% 以上显影！',
    unlocked: true,
    hasPuzzle: true,
    thresholdExp: 320,
    revealClueId: 'photo_order04',
    highlightBox: { x: 0.70, y: 0.28, w: 0.22, h: 0.34 },
    revealCode: 'FS-2005-0419',
    revealText: '暗部显影成功！幕帘后人影胸前清晰露出「福寿堂」字样与保单核验码：FS-2005-0419'
  },
  {
    id: 'receipt0047',
    label: '业务单0047',
    title: '锦江老照相馆 业务单 No.0047 扫描件',
    src: 'assets/photos/fushoutang-receipt-scan.jpg',
    caption: '2005/03/12 · 客户：福寿堂（代办）/ 沈国安 · 右下角核验栏被厚墨涂黑，可拉高曝光透视！',
    unlocked: true,
    hasPuzzle: true,
    thresholdExp: 320,
    revealClueId: 'photo_receipt',
    highlightBox: { x: 0.66, y: 0.71, w: 0.28, h: 0.14 },
    revealCode: 'CODE: 714-FS',
    revealText: '墨渍透视成功！右下角显现隐藏编号：CODE: 714-FS 与保单核验 FS-2005-0419'
  },
  {
    id: 'desk2005',
    label: '暗房工作台',
    title: '顾明暗房工作台实拍（2005年3月19日）',
    src: 'assets/photos/guming-desk-2005.jpg',
    caption: '墙上红字挂历定格在「3月19日」(0319)，显示器贴条标有「0714 坏道」，桌牌写着：别信穿雨衣来取盘的人！',
    unlocked: true,
    hasPuzzle: false,
    inspectClueId: 'photo_desk'
  },
  {
    id: 'shutter0714',
    label: '坏道0714照',
    title: '坏道 0714 抢救图像（23:04 门外实拍）',
    src: 'assets/photos/shop-shutter-0714.jpg',
    caption: '2007/07/14 23:04 · 星火电脑城 B区14号门外拍摄！拉高曝光观察左侧漆黑玻璃倒影！',
    unlocked: false,
    hasPuzzle: true,
    thresholdExp: 320,
    revealClueId: 'photo_shutter',
    highlightBox: { x: 0.06, y: 0.34, w: 0.34, h: 0.48 },
    revealCode: '23:04 门外偷拍',
    revealText: '倒影显影成功！左侧漆黑玻璃中清晰映出穿黑雨衣的偷拍者正紧贴 14 号铺门外举机拍摄！'
  }
];

var AUDIO_TRACKS = [
  {
    id: 'radio',
    shortName: '深夜电台',
    title: 'FM 94.0 锦江深夜雨声电台',
    src: 'assets/audio/radio_2007_rain.mp3',
    durationSec: 26,
    loop: true,
    unlocked: true,
    cues: [
      { t: 0, text: '【锦江音乐广播】午夜暴雨橙色预警，舒缓钢琴曲伴您度过雨夜值守……' },
      { t: 10, text: '【安全提醒】夜间独自值班的商户请注意反锁门窗，妥善保管贵重资料。' },
      { t: 19, text: '（窗外雨点敲打铁皮卷帘门，安静的钢琴声在电脑城里回荡……）' }
    ]
  },
  {
    id: 'memo01',
    shortName: '备忘录音',
    title: '2005-03-12 顾明工作备忘磁带',
    src: 'assets/audio/rec_guming_01.mp3',
    durationSec: 28.5,
    loop: false,
    unlocked: true,
    clueId: 'audio_memo01',
    cues: [
      { t: 0, text: '（老式录音笔按键咔哒声……）' },
      { t: 1.5, text: '“2005年3月12日，顾明工作备忘。”' },
      { t: 4.8, text: '“今天又接到福寿堂代办处转来的第四单加急精修肖像，老人姓沈。”' },
      { t: 9.5, text: '“我按单子地址上门送样片，亲眼看见沈大爷好端端在阳台浇花。”' },
      { t: 16.5, text: '“可代办单上却提前写好了一周后的结案日期，催着我立刻交黑白成片。”' },
      { t: 22.0, text: '“前三个单子也是这样，全部在交片七天后突发意外理赔，这里面绝对有问题！”' }
    ]
  },
  {
    id: 'memolast',
    shortName: '最后留言',
    title: '2005-03-19 顾明最后留言磁带',
    src: 'assets/audio/rec_guming_last.mp3',
    durationSec: 33.4,
    loop: false,
    unlocked: false,
    clueId: 'audio_memolast',
    cues: [
      { t: 0, text: '（暴雨声与急促的金属敲击卷帘门声……）' },
      { t: 1.2, text: '“3月19日凌晨，他们发现我在核查保单台账，楼下有人在撬卷帘门。”' },
      { t: 7.0, text: '“我只能把四份原始底片、保单核验号和福寿堂的往来台账，”' },
      { t: 12.8, text: '“强行写进这块 80G 硬盘的 0714 号人工坏道里，再删掉主目录。”' },
      { t: 18.0, text: '“加密卷密码是我照相馆开业日期 0319。”' },
      { t: 21.8, text: '“如果以后有数据恢复技术员看到这些，千万别把硬盘交给找上门的陌生人，”' },
      { t: 27.0, text: '“立刻抢救 0714 扇区，把全部证据编号直报锦江经侦！”' }
    ]
  }
];

var LEDGER_SUMMARY = [
  '【已解密】福寿堂“颐养意外险”异常理赔核查台账',
  '涉案台账主编号：JJ-2005-0319-FS',
  '整理人：顾明（锦江老照相馆） · 封存：2005-03-19 01:50',
  '────────────────────────────────',
  '1. 骗保链条：城西福寿堂代办处负责人周德海勾结违规代理，',
  '   以“社区免费养老补贴”为名诱签高额意外险，并篡改受益人。',
  '2. 涉案清单：周建民(32万)、李德福(38万)、孙桂芳(41万)，',
  '   第四位目标为老棉纺厂宿舍 3栋 402 沈国安大爷（保额45万）。',
  '3. 关键核验码：藏于 04 号底片幕帘暗部与 No.0047 业务单墨渍下，',
  '   需在【暗房】将曝光增益拉至 320% 以上显影提取。',
  '4. 紧急坏道藏匿：最后录音与实照封存于人工坏道 >>> 0714 <<<'
];

var CLUE_DEFS = [
  { id: 'qq_laochen_guming', tag: '人物', title: '失踪修图师顾明', desc: '老陈证实 80G 旧盘系顾明于 2005-03-18 失踪前夜购入，并询问过坏道藏匿法。' },
  { id: 'summary_note', tag: '手记', title: '七日异常理赔规律', desc: '顾明手记指出前三位独居老人均在交片七日后出事，密码为开业日挂历数字。' },
  { id: 'photo_desk', tag: '密码', title: '工作台挂历 0319', desc: '暗房挂历定格 3月19日（密码 0319），便签写着“0714坏道”与“别信雨衣取盘人”。' },
  { id: 'audio_memo01', tag: '磁带', title: '沈大爷健在录音', desc: '顾明录音证实 04 号单的沈国安大爷明明安康浇花，却被提前订制加急肖像。' },
  { id: 'photo_order04', tag: '显影', title: '04号底片 FS-2005-0419', desc: '暗房曝光提亮至 320% 以上，幕帘后显影出福寿堂与保单核验码 FS-2005-0419。' },
  { id: 'photo_receipt', tag: '透视', title: '业务单墨渍 714-FS', desc: '透视 No.0047 右下角黑墨，提取校验暗号 CODE: 714-FS 与 FS-2005-0419。' },
  { id: 'decrypt_ledger', tag: '台账', title: '台账 JJ-2005-0319-FS', desc: '输入 0319 解密异常理赔台账，锁定主编号 JJ-2005-0319-FS 与坏道 0714。' },
  { id: 'sector_0714', tag: '坏道', title: '抢救 0714 隔离扇区', desc: '执行 recover 0714 成功提取顾明最后留言磁带与 23:04 门外偷拍底片！' },
  { id: 'photo_shutter', tag: '铁证', title: '玻璃倒影黑雨衣', desc: '提亮坏道 0714 实拍图，发现雨衣人 23:04 正紧贴 14 号铺门外偷拍值班中的你。' }
];

var ENDINGS = {
  ENDING_01: {
    id: 'ENDING_01',
    badge: '结局 01 / 04 · 妥协求生',
    title: '毁盘灭迹',
    subtitle: '2007-07-14 23:54 · 星火电脑城 B区14号',
    isTrue: false,
    accent: '#C97B42',
    prose: [
      '你颤抖着按下不可逆的格式化指令——磁头在低沉的刮擦声中彻底归零，两年前顾明冒着巨大风险藏进人工坏道的底片、台账与语音备忘，瞬间化作一串冰冷的空白扇区。',
      '你把发烫的旧硬盘从卷帘门底缝推了出去。门外沉默五秒后，传来防水雨衣摩擦水渍的脚步声。对方没有兑现报酬，只留下一串凌乱的泥印消失在暴雨夜色中。',
      '你平稳度过了这个雨夜。可七天后，你在晚报社会版角落读到一则简讯：城西棉纺厂一位独居老人意外摔伤入院，高额意外险迅速进入异常理赔流程。而两年前失踪的顾明，再也无人提起。'
    ],
    tip: '收集建议：切勿抹除硬盘！使用下方激励视频一键回到抉择点，反锁卷帘门并直报锦江经侦。'
  },
  ENDING_02: {
    id: 'ENDING_02',
    badge: '结局 02 / 04 · 临界失策',
    title: '开门交盘',
    subtitle: '2007-07-14 23:56 · 星火电脑城 B区14号',
    isTrue: false,
    accent: '#C94438',
    prose: [
      '暴雨与急促敲门声耗尽了你的耐心。你解开钢制插销拉起卷帘门，把那块 80G 希捷旧硬盘递向门外帽檐压得很低的来客。',
      '来客根本不是寻回旧照的普通家属——对方一把夺过硬盘，顺势猛地拉落铁皮卷帘门并反扣外锁！走廊灯骤然跳闸，快门提示灯在黑暗中亮起，你错失了唯一的报警窗口。',
      '次日清晨保安老李帮你打开门锁时，那块藏着两年真相的硬盘早已不见踪影。星火电脑城恢复了往日的喧嚣，只有那桩悬而未决的照相馆旧案再次沉入迷雾。'
    ],
    tip: '收集建议：顾明在工作台便签反复提醒“别信穿雨衣来取盘的人”。请务必反锁卷帘门！'
  },
  ENDING_03: {
    id: 'ENDING_03',
    badge: '结局 03 / 04 · 标准破局',
    title: '暴雨破晓 · 紧急封存',
    subtitle: '2007-07-15 00:08 · 星火电脑城 B区',
    isTrue: false,
    accent: '#59A5D8',
    prose: [
      '你死死扣紧卷帘门防撬插销，顶着门外急促的撞击声，在零点前将核心台账编号 JJ-2005-0319-FS 成功上传至锦江市经侦线索直报平台。',
      '00:08，刺破雨幕的警笛声在星火电脑城楼下骤然响起！保安老李配合值班民警迅速控制了门外企图强闯取盘的涉案人员，80G 希捷旧盘作为核心物证当场封存。',
      '顾明失踪与异常理赔案正式重启立案。不过由于提交时缺少暗房显影提取的保单核验码或坏道校验暗号，幕后主谋周德海借机转移了外围账册。暴雨渐歇，真相仍差最后一块拼图。'
    ],
    tip: '真结局指南：回到抉择点前，请集齐三码——①台账主编号 JJ-2005-0319-FS；②暗房显影码 FS-2005-0419；③坏道校验码 714-FS，三码齐填即可解锁真结局！'
  },
  ENDING_04: {
    id: 'ENDING_04',
    badge: '隐藏真结局 04 / 04 · 完美破案',
    title: '底片显影 · 尘埃落定',
    subtitle: '2007-07-15 06:15 · 锦江市经侦专案组通报',
    isTrue: true,
    accent: '#E2B04A',
    prose: [
      '你在门外急促的撬门倒计时里冷静落定三组铁证——加密台账主编号 JJ-2005-0319-FS、暗房曝光显影提取的保单核验码 FS-2005-0419、以及 0714 坏道与收据交叉印证的校验暗号 714-FS，连同顾明两段磁带录音与 23:04 门外偷拍实照完整上传。',
      '00:06，巡警合围星火电脑城，在 B区14号门外当场抓获企图销毁物证的涉案人员；02:30，专案组依据精准保单号突袭城西福寿堂代办处，将主谋周德海及三名违规保险代理全部绳之以法，现场查封全部伪造理赔档案！',
      '清晨 06:15 传来最温暖的消息：当年顾明拼死拖延交片、藏匿底片，成功阻止了团伙对第四位老人沈国安的侵害——棉纺厂 3 栋 402 的沈大爷如今依旧健康安乐。专案组也在老照相馆夹层找回了顾明留存的完整底片副本，两年沉案终于水落石出。',
      '暴雨停歇，第一缕晨光照透电脑城沾满水珠的玻璃，照在桌面那叠显影清晰的胶片上——这一次，坏道深处的底片，终于迎来了天亮。'
    ],
    tip: '恭喜达成 100% 完美真结局！点击下方分享探案战绩卡，邀请微信好友挑战你的最快破案记录！'
  }
};

var FRIEND_RACE_DEFAULT = [
  { name: '阿明探长', bestSec: 258, badge: '真结局 4/4' },
  { name: '林晚·胶片控', bestSec: 365, badge: '真结局 3/4' },
  { name: '老陈修主板', bestSec: 492, badge: '标准破局' }
];

function getContextHint(state) {
  if (!state.clues.photo_desk && !state.decryptedLedger) {
    return '【破案锦囊】切换至底部「暗房」，选中「暗房工作台」照片，墙上红字挂历标明了四位密码 0319，桌牌也有重要警示！';
  }
  if (!state.clues.photo_order04) {
    return '【破案锦囊】在「暗房」选中「04号底片」，手指将【曝光增益】滑条拖到 320% 以上，幕帘暗部会显影出保单核验码 FS-2005-0419！';
  }
  if (!state.clues.photo_receipt) {
    return '【破案锦囊】在「暗房」选中「业务单0047」，拖动【曝光增益】至 320% 以上，右下角黑墨下会透出校验码 714-FS！';
  }
  if (!state.decryptedLedger) {
    return '【破案锦囊】切换至底部「解码 -> 密码锁」，输入照相馆开业日 0319 解密异常理赔台账，获取主编号 JJ-2005-0319-FS 与坏道号！';
  }
  if (!state.recovered0714) {
    return '【破案锦囊】切换至「解码 -> 坏道抢救」，先点「扫描坏道」，再输入人工坏道编号 0714 点击「执行抢救」，即可恢复隐藏磁带与照片！';
  }
  if (!state.shutterLocked) {
    return '【破案锦囊】第四幕危机已至！进入「解码 -> 最终上报」，先点击「反锁卷帘门」保障安全，再一键填入三组铁证直报锦江经侦！';
  }
  return '【破案锦囊】卷帘门已反锁！在「解码 -> 最终上报」勾选填入三组证据码（JJ-2005-0319-FS、FS-2005-0419、714-FS）提交，即可达成完美真结局！';
}

module.exports = {
  GAME_META: GAME_META,
  ACTS: ACTS,
  CHARACTERS: CHARACTERS,
  INITIAL_DIALOGUES: INITIAL_DIALOGUES,
  DIALOGUE_ACTIONS: DIALOGUE_ACTIONS,
  PHOTOS: PHOTOS,
  AUDIO_TRACKS: AUDIO_TRACKS,
  LEDGER_SUMMARY: LEDGER_SUMMARY,
  CLUE_DEFS: CLUE_DEFS,
  ENDINGS: ENDINGS,
  FRIEND_RACE_DEFAULT: FRIEND_RACE_DEFAULT,
  getContextHint: getContextHint
};
