/**
 * Ember Spire — Real Pixelfx 244 Pixel-VFX Overlay Engine
 * Composites hand-crafted pixel-art combat effects (with additive lighting) at 60fps
 * directly over our hand-painted Nano Banana arena and characters!
 */

import { createFrame, clearFrame, createFx, composite } from '../vendor/pixelfx/core/index.js';
import * as swordSlash from '../vendor/pixelfx/fx/melee/sword-slash.js';
import * as heavyCleave from '../vendor/pixelfx/fx/melee/heavy-cleave.js';
import * as doubleSlash from '../vendor/pixelfx/fx/melee/double-slash.js';
import * as spinSlash from '../vendor/pixelfx/fx/melee/spin-slash.js';
import * as frostNova from '../vendor/pixelfx/fx/ice/frost-nova.js';
import * as chainLightning from '../vendor/pixelfx/fx/lightning/chain-lightning.js';
import * as lightningStrike from '../vendor/pixelfx/fx/lightning/lightning-strike.js';
import * as fireball from '../vendor/pixelfx/fx/fire/fireball.js';
import * as meteor from '../vendor/pixelfx/fx/fire/meteor.js';
import * as flamePillar from '../vendor/pixelfx/fx/fire/flame-pillar.js';
import * as divineShield from '../vendor/pixelfx/fx/holy/divine-shield.js';
import * as shieldBlock from '../vendor/pixelfx/fx/impacts/shield-block.js';
import * as hitFlash from '../vendor/pixelfx/fx/impacts/hit-flash.js';
import * as healingBloom from '../vendor/pixelfx/fx/nature/healing-bloom.js';
import * as manaBurst from '../vendor/pixelfx/fx/arcane/mana-burst.js';
import * as starFall from '../vendor/pixelfx/fx/arcane/star-fall.js';
import * as darkExplosion from '../vendor/pixelfx/fx/shadow/dark-explosion.js';
import * as bigExplosion from '../vendor/pixelfx/fx/explosions/big-explosion.js';
import * as chestOpen from '../vendor/pixelfx/fx/pickups/chest-open.js';
import * as confetti from '../vendor/pixelfx/fx/ui/confetti.js';

const FX_REGISTRY = {
  'sword-slash': swordSlash,
  'heavy-cleave': heavyCleave,
  'double-slash': doubleSlash,
  'spin-slash': spinSlash,
  'frost-nova': frostNova,
  'chain-lightning': chainLightning,
  'lightning-strike': lightningStrike,
  'fireball': fireball,
  'meteor': meteor,
  'flame-pillar': flamePillar,
  'divine-shield': divineShield,
  'shield-block': shieldBlock,
  'hit-flash': hitFlash,
  'healing-bloom': healingBloom,
  'mana-burst': manaBurst,
  'star-fall': starFall,
  'dark-explosion': darkExplosion,
  'big-explosion': bigExplosion,
  'chest-open': chestOpen,
  'confetti': confetti,
};

export class VfxStage {
  constructor(canvas) {
    this.canvas = canvas;
    this.w = 480;
    this.h = 270;
    this.canvas.width = this.w;
    this.canvas.height = this.h;
    this.ctx = this.canvas.getContext('2d');
    this.ctx.imageSmoothingEnabled = false;
    this.frame = createFrame(this.w, this.h);
    this.imgData = this.ctx.createImageData(this.w, this.h);
    this.instances = [];
    this.hitstopTimer = 0;
    // Pure astral drifting ember/starlight motes (no meadow grass!)
    this.motes = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * this.w,
      y: Math.random() * this.h,
      vy: -(6 + Math.random() * 14),
      vx: (Math.random() - 0.5) * 8,
      phase: i * 0.7,
      gold: i % 3 === 0,
    }));
  }

  /**
   * Spawn a real Pixelfx effect at normalized screen coordinates (nx: 0..1, ny: 0..1)
   */
  spawn(name, nx, ny, opts = {}) {
    const mod = FX_REGISTRY[name];
    if (!mod) return;
    try {
      const fx = createFx(mod, {
        x: Math.round(nx * this.w),
        y: Math.round(ny * this.h),
        seed: Math.floor(Math.random() * 9999),
        light: 1.25,
        ...opts,
      });
      // Prevent looping effects (like divine-shield) from staying forever on screen
      const maxLife = mod.meta?.loop ? (opts.maxLife || 0.75) : 3.0;
      this.instances.push({ fx, age: 0, maxLife });
    } catch (e) {
      console.warn('[VfxStage] effect error:', name, e);
    }
  }

  triggerHitstop(sec = 0.085) {
    this.hitstopTimer = Math.max(this.hitstopTimer, sec);
  }

  tick(dt) {
    if (this.hitstopTimer > 0) {
      this.hitstopTimer -= dt;
      return; // True combat hitstop freeze!
    }
    const safeDt = Math.min(dt, 0.05);
    clearFrame(this.frame);

    for (let i = this.instances.length - 1; i >= 0; i--) {
      const item = this.instances[i];
      item.age += safeDt;
      if (item.age >= item.maxLife) item.fx.stop();
      try {
        item.fx.update(safeDt);
        item.fx.draw(this.frame);
        if (item.fx.done() || item.age > item.maxLife + 0.45) this.instances.splice(i, 1);
      } catch {
        this.instances.splice(i, 1);
      }
    }

    composite(this.frame, this.imgData.data, null, 1.25);
    this.ctx.putImageData(this.imgData, 0, 0);

    // Draw delicate floating astral motes on top of transparent canvas
    for (const m of this.motes) {
      m.y += m.vy * safeDt;
      m.x += (m.vx + Math.sin(m.phase + performance.now() * 0.0015) * 4) * safeDt;
      if (m.y < -4) { m.y = this.h + 4; m.x = Math.random() * this.w; }
      const alpha = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(m.phase + performance.now() * 0.003));
      this.ctx.fillStyle = m.gold ? `rgba(245,201,105,${alpha.toFixed(2)})` : `rgba(103,232,249,${alpha.toFixed(2)})`;
      this.ctx.fillRect(Math.round(m.x), Math.round(m.y), 2, 2);
    }
  }
}
