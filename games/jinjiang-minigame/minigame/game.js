/* ============================================================================
 * game.js — 《锦江照相馆往事》微信小游戏官方入口文件
 * 直接导入微信开发者工具运行，或通过 preview.html + wx-polyfill.js 浏览器同源运行
 * ============================================================================ */
'use strict';

var Engine = require('./src/engine.js');

var game = Engine.createGameEngine();
game.start();
