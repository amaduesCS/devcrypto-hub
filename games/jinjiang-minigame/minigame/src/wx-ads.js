/* ============================================================================
 * src/wx-ads.js — 微信小游戏 IAA 流量主广告集成模块
 * 包含：
 *   1. 激励视频广告 (wx.createRewardedVideoAd) — 高 eCPM 核心变现点：
 *      - 场景 A：免费破案思路提示 (hint)
 *      - 场景 B：一键回到关键抉择点收集全部 4 结局 (rewind)
 *   2. 插屏广告 (wx.createInterstitialAd) — 章节自然过渡温和触发（带冷却）
 * 开通流量主后（UV > 100），只需替换下方 AD_CONFIG 中的广告位 ID 即可上线变现。
 * ============================================================================ */
'use strict';

var AD_CONFIG = {
  // 在微信公众平台 (mp.weixin.qq.com -> 流量主 -> 广告管理) 创建后填入真实 ID
  REWARDED_AD_UNIT_ID: 'adunit-jinjiang-reward-placeholder',
  INTERSTITIAL_AD_UNIT_ID: 'adunit-jinjiang-interstitial-placeholder',
  INTERSTITIAL_COOLDOWN_MS: 120000
};

function isPlaceholder(id) {
  return !id || id.indexOf('placeholder') >= 0 || id.indexOf('xxxx') >= 0;
}

function createAdManager(options) {
  var opts = options || {};
  var onRequestPreviewModal = opts.onRequestPreviewModal || null;
  var rewardedAd = null;
  var interstitialAd = null;
  var lastInterstitialAt = 0;
  var pendingRewardCallback = null;
  var stats = { rewardedCount: 0, interstitialCount: 0 };

  function initNativeAds() {
    if (typeof wx === 'undefined' || wx.__IS_POLYFILL__) return;

    if (wx.createRewardedVideoAd && !isPlaceholder(AD_CONFIG.REWARDED_AD_UNIT_ID)) {
      try {
        rewardedAd = wx.createRewardedVideoAd({ adUnitId: AD_CONFIG.REWARDED_AD_UNIT_ID });
        rewardedAd.onError(function () {});
        rewardedAd.onClose(function (res) {
          var completed = (res && res.isEnded) || res === undefined;
          var cb = pendingRewardCallback;
          pendingRewardCallback = null;
          if (completed) stats.rewardedCount += 1;
          if (cb) cb(completed);
        });
      } catch (_) {
        rewardedAd = null;
      }
    }

    if (wx.createInterstitialAd && !isPlaceholder(AD_CONFIG.INTERSTITIAL_AD_UNIT_ID)) {
      try {
        interstitialAd = wx.createInterstitialAd({ adUnitId: AD_CONFIG.INTERSTITIAL_AD_UNIT_ID });
        interstitialAd.onError(function () {});
      } catch (_) {
        interstitialAd = null;
      }
    }
  }

  initNativeAds();

  function showRewardedVideo(sceneTag, sceneTitle, onResult) {
    // 1. 若已在微信真机环境填入真实流量主广告位 ID，优先拉起原生激励视频
    if (rewardedAd) {
      pendingRewardCallback = onResult;
      rewardedAd.show().catch(function () {
        rewardedAd.load()
          .then(function () { return rewardedAd.show(); })
          .catch(function () {
            pendingRewardCallback = null;
            if (onRequestPreviewModal) {
              onRequestPreviewModal(sceneTag, sceneTitle, function (ok) {
                if (ok) stats.rewardedCount += 1;
                if (onResult) onResult(ok);
              });
            } else if (onResult) {
              onResult(true);
            }
          });
      });
      return;
    }

    // 2. 开发者工具 / 预览模式 / 广告位未填时，优雅进入 Canvas 激励视频模拟弹窗
    if (onRequestPreviewModal) {
      onRequestPreviewModal(sceneTag, sceneTitle, function (ok) {
        if (ok) stats.rewardedCount += 1;
        if (onResult) onResult(ok);
      });
    } else if (onResult) {
      stats.rewardedCount += 1;
      onResult(true);
    }
  }

  function maybeShowInterstitial() {
    var now = Date.now();
    if (now - lastInterstitialAt < AD_CONFIG.INTERSTITIAL_COOLDOWN_MS) return;
    lastInterstitialAt = now;
    if (interstitialAd) {
      interstitialAd.show().then(function () {
        stats.interstitialCount += 1;
      }).catch(function () {});
    }
  }

  return {
    AD_CONFIG: AD_CONFIG,
    showRewardedVideo: showRewardedVideo,
    maybeShowInterstitial: maybeShowInterstitial,
    getStats: function () { return stats; }
  };
}

module.exports = {
  AD_CONFIG: AD_CONFIG,
  createAdManager: createAdManager
};
