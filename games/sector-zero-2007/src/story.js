/* ==================== SECTOR ZERO 2007 - ORIGINAL BILINGUAL STORY, FILES & DATA ==================== */
window.SZStory = (function () {
  const unlockState = {
    photoShutter: false,
    audioLast: false
  };

  const DOC_IDS = ['C_ORDER', 'C_SOP', 'D_ARCHIVE', 'D_SHUTTER', 'F_SUMMARY', 'F_LEDGER', 'R_WARN', 'R_FLYER'];

  const PHOTO_BASE = [
    { id: 'portrait01', fileName: 'studio-portrait-01.jpg', src: 'assets/photos/studio-portrait-01.jpg', hasPuzzle: false },
    { id: 'order04', fileName: 'studio-order04-raw.jpg', src: 'assets/photos/studio-order04-raw.jpg', hasPuzzle: true, revealClueId: 'photo_order04' },
    { id: 'receipt0047', fileName: 'fushoutang-receipt-scan.jpg', src: 'assets/photos/fushoutang-receipt-scan.jpg', hasPuzzle: true, revealClueId: 'photo_receipt' },
    { id: 'desk2005', fileName: 'guming-desk-2005.jpg', src: 'assets/photos/guming-desk-2005.jpg', hasPuzzle: false, inspectClueId: 'photo_desk' },
    { id: 'shutter0714', fileName: 'shop-shutter-0714.jpg', src: 'assets/photos/shop-shutter-0714.jpg', urgent: true, hasPuzzle: true, revealClueId: 'photo_shutter' }
  ];

  const AUDIO_BASE = [
    { id: 'radio', src: 'assets/audio/radio_2007_rain.mp3', durationSec: 26, times: [0, 10, 19] },
    { id: 'memo01', src: 'assets/audio/rec_guming_01.mp3', durationSec: 28.5, clueId: 'audio_memo01', times: [0, 1.2, 4.5, 9.2, 16.5, 21.8] },
    { id: 'memolast', src: 'assets/audio/rec_guming_last.mp3', durationSec: 33.4, clueId: 'audio_memolast', times: [0, 1.0, 6.8, 12.8, 18.0, 21.6, 26.8] }
  ];

  const QQ_BASE = {
    dianzhang: {
      id: 'dianzhang',
      uid: '38410922',
      groupKey: 'colleagues',
      online: true,
      avatar: 'assets/avatars/dianzhang.png',
      homeUrl: 'http://192.168.0.14/workorder/',
      sharedAction: { action: 'ie', target: 'http://192.168.0.14/workorder/' },
      historyDates: ['2007-07-12 18:10', '2007-07-14 21:30'],
      initialMeta: [
        { from: 'other', time: '23:09' },
        { from: 'other', time: '23:10', linkAction: 'ie', linkTarget: 'http://192.168.0.14/workorder/' }
      ],
      replyMeta: [
        { id: 'dz_1' },
        { id: 'dz_2' }
      ]
    },
    laochen: {
      id: 'laochen',
      uid: '45109283',
      groupKey: 'colleagues',
      online: true,
      avatar: 'assets/avatars/laochen.png',
      homeUrl: 'http://bbs.jinjiangrx.cn/',
      sharedAction: { action: 'notepad', target: 'D_ARCHIVE' },
      historyDates: ['2005-03-18 21:15', '2007-07-09 22:02'],
      initialMeta: [
        { from: 'other', time: '23:10' }
      ],
      replyMeta: [
        { id: 'lc_1', linkAction: 'ie', linkTarget: 'http://bbs.jinjiangrx.cn/', clueId: 'qq_laochen_guming' },
        { id: 'lc_2' }
      ]
    },
    baoan_li: {
      id: 'baoan_li',
      uid: '61904410',
      groupKey: 'colleagues',
      online: true,
      avatar: 'assets/avatars/baoan_li.png',
      homeUrl: 'http://192.168.0.14/workorder/',
      sharedAction: { action: 'shutter', target: '' },
      historyDates: ['2007-07-13 23:40'],
      initialMeta: [
        { from: 'other', time: '23:10' }
      ],
      replyMeta: [
        { id: 'bl_1' },
        { id: 'bl_2' }
      ]
    },
    guming: {
      id: 'guming',
      uid: '21905319',
      groupKey: 'archive',
      online: false,
      avatar: 'assets/avatars/guming.png',
      homeUrl: 'http://www.dpnet2007.cn/thread-50312',
      sharedAction: { action: 'ie', target: 'http://www.dpnet2007.cn/thread-50312' },
      historyDates: ['2004-12-03 15:20', '2005-03-13 02:11', '2005-03-18 20:40'],
      initialMeta: [
        { from: 'sys', time: '2005-03-18' },
        { from: 'other', time: '2005-03-13', linkAction: 'ie', linkTarget: 'http://www.dpnet2007.cn/thread-50312' },
        { from: 'other', time: '2005-03-18' }
      ],
      replyMeta: []
    }
  };

  const CLUE_IDS = [
    'qq_laochen_guming',
    'audio_memo01',
    'photo_desk',
    'decrypt_ledger',
    'photo_order04',
    'photo_receipt',
    'sector_0714',
    'audio_memolast',
    'photo_shutter'
  ];

  const ENDING_META = {
    ENDING_01: { id: 'ENDING_01', isTrue: false },
    ENDING_02: { id: 'ENDING_02', isTrue: false },
    ENDING_03: { id: 'ENDING_03', isTrue: false },
    ENDING_04: { id: 'ENDING_04', isTrue: true }
  };

  function d(lang) {
    return window.SZI18n.dict(lang);
  }

  function getDocuments(lang) {
    const src = d(lang).DOCUMENTS;
    const out = {};
    DOC_IDS.forEach(function (id) {
      out[id] = Object.assign({ id: id }, src[id]);
    });
    return out;
  }

  function getPhotos(lang) {
    const src = d(lang).PHOTOS;
    return PHOTO_BASE.map(function (base) {
      const loc = src[base.id] || {};
      return Object.assign({}, base, loc, {
        unlocked: base.id === 'shutter0714' ? unlockState.photoShutter : true
      });
    });
  }

  function getAudioTracks(lang) {
    const src = d(lang).AUDIO_TRACKS;
    return AUDIO_BASE.map(function (base) {
      const loc = src[base.id] || { title: base.id, cues: [] };
      const cues = base.times.map(function (t, idx) {
        return { t: t, text: (loc.cues && loc.cues[idx]) || '' };
      });
      return Object.assign({}, base, {
        title: loc.title,
        unlocked: base.id === 'memolast' ? unlockState.audioLast : true,
        cues: cues
      });
    });
  }

  function getQQContacts(lang) {
    const src = d(lang).QQ_CONTACTS;
    const out = {};
    Object.keys(QQ_BASE).forEach(function (cid) {
      const base = QQ_BASE[cid];
      const loc = src[cid];
      const history = base.historyDates.map(function (date, idx) {
        const h = loc.history[idx] || {};
        return { date: date, who: h.who || loc.name, text: h.text || '' };
      });
      const initialMsgs = base.initialMeta.map(function (m, idx) {
        const lm = loc.initialMsgs[idx] || {};
        const msg = {
          msgKey: 'init_' + cid + '_' + idx,
          from: m.from,
          time: m.time,
          text: lm.text || ''
        };
        if (m.linkAction) {
          msg.link = {
            label: lm.linkLabel || '',
            action: m.linkAction,
            target: m.linkTarget
          };
        }
        return msg;
      });
      const replies = base.replyMeta.map(function (rm, idx) {
        const lr = (loc.replies && loc.replies[idx]) || {};
        const rep = {
          id: rm.id,
          text: lr.text || '',
          response: lr.response || '',
          clueId: rm.clueId || null
        };
        if (rm.linkAction) {
          rep.link = {
            label: lr.linkLabel || '',
            action: rm.linkAction,
            target: rm.linkTarget
          };
        }
        return rep;
      });

      out[cid] = {
        id: base.id,
        uid: base.uid,
        groupKey: base.groupKey,
        group: loc.group,
        name: loc.name,
        online: base.online,
        avatar: base.avatar,
        sig: loc.sig,
        homeUrl: base.homeUrl,
        sharedFile: {
          label: loc.sharedFileLabel,
          action: base.sharedAction.action,
          target: base.sharedAction.target
        },
        history: history,
        initialMsgs: initialMsgs,
        replies: replies
      };
    });
    return out;
  }

  function getClueDefs(lang) {
    const src = d(lang).CLUE_DEFS;
    return CLUE_IDS.map(function (id) {
      return Object.assign({ id: id }, src[id]);
    });
  }

  function getEndings(lang) {
    const src = d(lang).ENDINGS;
    const out = {};
    Object.keys(ENDING_META).forEach(function (id) {
      out[id] = Object.assign({}, ENDING_META[id], src[id]);
    });
    return out;
  }

  function setRecoveredUnlocked(flag) {
    unlockState.photoShutter = !!flag;
    unlockState.audioLast = !!flag;
  }

  return {
    get DOCUMENTS() { return getDocuments(); },
    get PHOTOS() { return getPhotos(); },
    get AUDIO_TRACKS() { return getAudioTracks(); },
    get QQ_CONTACTS() { return getQQContacts(); },
    get CLUE_DEFS() { return getClueDefs(); },
    get ENDINGS() { return getEndings(); },
    getDocuments,
    getPhotos,
    getAudioTracks,
    getQQContacts,
    getClueDefs,
    getEndings,
    setRecoveredUnlocked
  };
})();
