/**
 * Ember Spire (渊火牌阵) — Core Deckbuilding Roguelike Engine
 * Features:
 *  - Hand-painted Nano Banana arena, hero, enemies, and 6 card artworks
 *  - Real Pixelfx 244 pixel-VFX engine with hitstop freeze + directional screen shake
 *  - Layered WebAudio combat sound design
 *  - 5-stage branching Spire run (Battle, Elite, Campfire Rest/Forge +, Merchant Shop, Final Boss)
 *  - Full Burn / Frost / Vulnerable / Block-Slam / 0-Cost Lightning Combo synergies & Relics
 *  - Bilingual 中文 / English live switch + localStorage persistent stats
 */

import { I18N, CARDS, RELICS, ENEMIES, SPIRE_STAGES, STARTER_DECK } from './data.js';
import { VfxStage } from './vfx.js';
import { SFX } from './audio.js';

const $ = (id) => document.getElementById(id);

class EmberSpireGame {
  constructor() {
    this.lang = (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
    this.vfx = new VfxStage($('vfxCanvas'));
    this.shake = 0;
    this.busy = false;
    this.state = null;

    this._bindControls();
    this._loop(performance.now());
    this.renderTitle();
  }

  t(key) {
    return (I18N[this.lang] && I18N[this.lang][key]) || I18N.en[key] || key;
  }

  _bindControls() {
    $('langBtn').onclick = () => {
      this.lang = this.lang === 'zh' ? 'en' : 'zh';
      this.refreshUI();
    };
    $('muteBtn').onclick = () => {
      SFX.muted = !SFX.muted;
      $('muteBtn').textContent = SFX.muted ? '🔇' : '🔊';
    };
    $('endTurnBtn').onclick = () => this.endPlayerTurn();

    window.addEventListener('keydown', (e) => {
      if (!this.state || this.state.phase !== 'combat' || this.busy) return;
      if (e.key >= '1' && e.key <= '9') {
        const idx = Number(e.key) - 1;
        if (this.state.hand[idx]) this.playCard(idx);
      } else if (e.key.toLowerCase() === 'e' || e.key === ' ') {
        e.preventDefault();
        this.endPlayerTurn();
      }
    });
  }

  _loop(now) {
    const dt = this._lastTime ? (now - this._lastTime) / 1000 : 0.016;
    this._lastTime = now;
    this.vfx.tick(dt);

    if (this.shake > 0.2) {
      this.shake *= 0.84;
      const sx = (Math.random() - 0.5) * this.shake;
      const sy = (Math.random() - 0.5) * this.shake;
      $('arenaBg').style.transform = `translate(${sx.toFixed(1)}px, ${sy.toFixed(1)}px) scale(1.02)`;
    } else if (this.shake > 0) {
      this.shake = 0;
      $('arenaBg').style.transform = 'translate(0px, 0px) scale(1)';
    }
    requestAnimationFrame((ts) => this._loop(ts));
  }

  triggerShake(power = 12) {
    this.shake = Math.max(this.shake, power);
  }

  spawnFloat(targetEl, text, cls = 'dmg') {
    const rect = targetEl.getBoundingClientRect();
    const div = document.createElement('div');
    div.className = `floatNum ${cls}`;
    div.textContent = text;
    div.style.left = `${rect.left + rect.width * (0.45 + Math.random() * 0.14)}px`;
    div.style.top = `${rect.top + rect.height * 0.28}px`;
    $('gameRoot').appendChild(div);
    setTimeout(() => div.remove(), 980);
  }

  showOverlay(id) {
    for (const el of document.querySelectorAll('.overlay')) el.classList.remove('show');
    if (id) $(id).classList.add('show');
  }

  renderTitle() {
    $('titleHeading').textContent = this.t('title');
    $('titleSub').textContent = this.t('subtitle');
    $('startRunBtn').textContent = this.t('play');
    $('startRunBtn').onclick = () => {
      SFX.shield();
      this.startNewRun();
    };
    this.showOverlay('titleOverlay');
  }

  startNewRun() {
    this.state = {
      phase: 'map',
      stage: 1,
      gold: 35,
      player: { hp: 72, maxHp: 72, block: 0, vuln: 0 },
      deck: STARTER_DECK.map((id, i) => ({ uid: `c_${i}_${Date.now()}`, id, upgraded: false })),
      relics: ['astral_core'],
      drawPile: [],
      hand: [],
      discardPile: [],
      enemy: null,
      energy: 3,
      maxEnergy: 3,
      cardsPlayedThisTurn: 0,
      firstAttackDone: false,
      stats: { turns: 0, dmgDealt: 0, cardsPlayed: 0, battlesWon: 0 },
    };
    this.openSpireMap();
  }

  hasRelic(id) {
    return this.state?.relics.includes(id);
  }

  pulseRelic(id) {
    const el = document.querySelector(`.relicChip[data-id="${id}"]`);
    if (el) {
      el.classList.remove('pulse');
      void el.offsetWidth;
      el.classList.add('pulse');
    }
  }

  updateHud() {
    if (!this.state) return;
    $('hudHp').textContent = `❤️ ${this.state.player.hp}/${this.state.player.maxHp}`;
    $('hudGold').textContent = `🪙 ${this.state.gold}`;
    $('hudStage').textContent = `${this.t('floor')} ${this.state.stage}/5`;
    $('hudDeck').textContent = `🃏 ${this.state.deck.length}`;
    $('langBtn').textContent = this.lang === 'zh' ? 'EN' : '中文';

    const row = $('relicRow');
    row.innerHTML = '';
    for (const rid of this.state.relics) {
      const r = RELICS[rid];
      if (!r) continue;
      const d = document.createElement('div');
      d.className = 'relicChip';
      d.dataset.id = rid;
      d.textContent = r.icon;
      d.title = `${r[this.lang].name} — ${r[this.lang].desc}`;
      row.appendChild(d);
    }
  }

  openSpireMap() {
    this.state.phase = 'map';
    this.updateHud();
    $('mapTitle').textContent = this.t('mapTitle');
    $('mapHint').textContent = this.t('mapHint');

    const prog = $('spireProgress');
    prog.innerHTML = '';
    for (let s = 1; s <= 5; s++) {
      const dot = document.createElement('div');
      dot.className = `spireDot ${s < this.state.stage ? 'done' : s === this.state.stage ? 'cur' : ''}`;
      dot.textContent = s === 5 ? '🐉' : s;
      prog.appendChild(dot);
    }

    const stageDef = SPIRE_STAGES[this.state.stage - 1];
    const grid = $('mapChoices');
    grid.innerHTML = '';
    for (const ch of stageDef.choices) {
      const btn = document.createElement('button');
      btn.className = `mapNodeBtn ${ch.type}`;
      const badge = ch.type === 'boss' ? '🐉 FINAL BOSS' : ch.type === 'elite' ? '💀 ELITE' : ch.type === 'campfire' ? '🔥 CAMPFIRE' : ch.type === 'shop' ? '✨ MERCHANT' : '⚔️ BATTLE';
      btn.innerHTML = `<span class="tag">${badge}</span><strong>${ch[this.lang]}</strong>`;
      btn.onclick = () => {
        SFX.cardPlay();
        if (ch.type === 'campfire') this.openCampfire();
        else if (ch.type === 'shop') this.openShop();
        else this.startCombat(ch.enemyId);
      };
      grid.appendChild(btn);
    }
    this.showOverlay('mapOverlay');
  }

  openCampfire() {
    this.state.phase = 'campfire';
    this.updateHud();
    $('campTitle').textContent = this.t('campfireTitle');
    const healAmt = Math.round(this.state.player.maxHp * 0.35);
    const grid = $('campChoices');
    grid.innerHTML = '';

    const bHeal = document.createElement('button');
    bHeal.className = 'mapNodeBtn';
    bHeal.innerHTML = `<span class="tag">❤️ REST</span><strong>${this.t('campfireHeal')} (+${healAmt} HP)</strong>`;
    bHeal.onclick = () => {
      this.state.player.hp = Math.min(this.state.player.maxHp, this.state.player.hp + healAmt);
      SFX.heal();
      this.vfx.spawn('healing-bloom', 0.28, 0.55);
      this.advanceStage();
    };

    const upgradable = this.state.deck.filter((c) => !c.upgraded);
    const bUp = document.createElement('button');
    bUp.className = 'mapNodeBtn';
    bUp.innerHTML = `<span class="tag">🔨 FORGE</span><strong>${this.t('campfireUpgrade')}</strong>`;
    bUp.onclick = () => {
      if (upgradable.length) {
        const pick = upgradable[Math.floor(Math.random() * upgradable.length)];
        pick.upgraded = true;
      }
      SFX.shield();
      this.vfx.spawn('mana-burst', 0.5, 0.5);
      this.advanceStage();
    };
    grid.append(bHeal, bUp);
    this.showOverlay('campfireOverlay');
  }

  openShop() {
    this.state.phase = 'shop';
    this.updateHud();
    $('shopTitle').textContent = `${this.t('shopTitle')} · 🪙 ${this.state.gold}`;
    const items = $('shopItems');
    items.innerHTML = '';

    const offerCards = ['cataclysm_meteor', 'starfall_barrage', 'divine_aegis', 'glacial_shatter', 'astral_surge', 'ignite_burst']
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);

    for (const cid of offerCards) {
      const price = CARDS[cid].rarity === 'legendary' ? 55 : 35;
      const wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;';
      const cardEl = this._buildCardElement({ id: cid, upgraded: false }, -1, true);
      const buyBtn = document.createElement('button');
      buyBtn.className = 'secondaryBtn';
      buyBtn.textContent = `🪙 ${price}`;
      buyBtn.disabled = this.state.gold < price;
      buyBtn.onclick = () => {
        if (this.state.gold < price) return;
        this.state.gold -= price;
        this.state.deck.push({ uid: `buy_${Date.now()}_${Math.random()}`, id: cid, upgraded: false });
        SFX.shield();
        this.openShop();
      };
      wrap.append(cardEl, buyBtn);
      items.appendChild(wrap);
    }

    const availRelics = Object.keys(RELICS).filter((r) => !this.hasRelic(r));
    if (availRelics.length) {
      const rid = availRelics[Math.floor(Math.random() * availRelics.length)];
      const r = RELICS[rid];
      const rPrice = 50;
      const btn = document.createElement('button');
      btn.className = 'mapNodeBtn';
      btn.innerHTML = `<span class="tag">${r.icon} RELIC · 🪙 ${rPrice}</span><strong>${r[this.lang].name}</strong><small style="color:#94a3b8">${r[this.lang].desc}</small>`;
      btn.disabled = this.state.gold < rPrice;
      btn.onclick = () => {
        if (this.state.gold < rPrice) return;
        this.state.gold -= rPrice;
        this.state.relics.push(rid);
        SFX.victory();
        this.openShop();
      };
      items.appendChild(btn);
    }

    $('shopLeaveBtn').textContent = this.t('shopLeave');
    $('shopLeaveBtn').onclick = () => this.advanceStage();
    this.showOverlay('shopOverlay');
  }

  advanceStage() {
    this.state.stage += 1;
    if (this.state.stage > 5) {
      this.endRun(true);
    } else {
      this.openSpireMap();
    }
  }

  startCombat(enemyId) {
    const def = ENEMIES[enemyId];
    this.state.phase = 'combat';
    this.state.player.block = this.hasRelic('aegis_crest') ? 10 : 0;
    this.state.player.vuln = 0;
    this.state.maxEnergy = this.hasRelic('eclipse_crown') ? 4 : 3;
    this.state.enemy = {
      id: enemyId,
      def,
      hp: def.maxHp,
      maxHp: def.maxHp,
      block: 0,
      burn: 0,
      chill: 0,
      vuln: 0,
      bonusAtk: 0,
      turnIdx: 0,
    };

    this.state.drawPile = [...this.state.deck].sort(() => Math.random() - 0.5);
    this.state.hand = [];
    this.state.discardPile = [];

    $('enemyBox').className = `combatant ${def.boss ? 'boss' : ''}`;
    $('enemySprite').src = def.sprite;
    this.showOverlay(null);

    if (this.hasRelic('aegis_crest')) {
      this.vfx.spawn('divine-shield', 0.25, 0.56);
      this.pulseRelic('aegis_crest');
    }
    this.beginPlayerTurn();
  }

  beginPlayerTurn() {
    this.busy = false;
    this.state.stats.turns += 1;
    this.state.energy = this.state.maxEnergy;
    this.state.player.block = 0;
    if (this.state.player.vuln > 0) this.state.player.vuln -= 1;
    this.state.cardsPlayedThisTurn = 0;
    this.state.firstAttackDone = false;
    this.drawCards(5);
    this.renderCombat();
  }

  drawCards(count) {
    for (let i = 0; i < count; i++) {
      if (this.state.hand.length >= 8) break;
      if (this.state.drawPile.length === 0) {
        if (this.state.discardPile.length === 0) break;
        this.state.drawPile = this.state.discardPile.sort(() => Math.random() - 0.5);
        this.state.discardPile = [];
      }
      this.state.hand.push(this.state.drawPile.pop());
    }
  }

  _cardStats(inst) {
    const c = CARDS[inst.id];
    const up = !!inst.upgraded;
    return {
      dmg: up && c.upDmg ? c.upDmg : (c.dmg || 0),
      block: up && c.upBlock ? c.upBlock : (c.block || 0),
      burn: up && c.upBurn ? c.upBurn : (c.burn || 0),
      heal: up && c.upHeal ? c.upHeal : (c.heal || 0),
      draw: up && c.upDraw ? c.upDraw : (c.draw || 0),
      cost: c.cost,
    };
  }

  _buildCardElement(inst, handIdx, playable) {
    const c = CARDS[inst.id];
    const st = this._cardStats(inst);
    const loc = c[this.lang];
    const desc = loc.desc
      .replace('{dmg}', st.dmg)
      .replace('{block}', st.block)
      .replace('{burn}', st.burn)
      .replace('{heal}', st.heal)
      .replace('{draw}', st.draw);

    const el = document.createElement('div');
    el.className = `card ${c.type} rarity-${c.rarity} ${inst.upgraded ? 'upgraded' : ''} ${playable ? 'playable' : 'unplayable'}`;
    el.innerHTML = `
      <div class="cardCost">${st.cost}</div>
      <div class="cardName">${loc.name}${inst.upgraded ? '+' : ''}</div>
      <div class="cardArtWrap"><img src="${c.art}" alt="${loc.name}" /><span class="cardTypeTag">${c.type.toUpperCase()}</span></div>
      <div class="cardDesc">${desc}</div>
      ${handIdx >= 0 ? `<span class="cardKeyHint">${handIdx + 1}</span>` : ''}
    `;
    if (handIdx >= 0 && playable) {
      el.onmouseenter = () => SFX.cardHover();
      el.onclick = () => this.playCard(handIdx);
    }
    return el;
  }

  renderCombat() {
    this.updateHud();
    const p = this.state.player;
    const e = this.state.enemy;

    $('heroName').textContent = this.lang === 'zh' ? '星刃骑士' : 'Astral Knight';
    $('heroHpFill').style.width = `${Math.max(0, (p.hp / p.maxHp) * 100)}%`;
    $('heroHpText').textContent = `${p.hp} / ${p.maxHp}`;
    $('heroStatuses').innerHTML = [
      p.block > 0 ? `<span class="stBadge block">🛡️ ${p.block}</span>` : '',
      p.vuln > 0 ? `<span class="stBadge vuln">💥 ${this.t('vuln')} ${p.vuln}</span>` : '',
    ].join('');

    $('enemyName').textContent = e.def[this.lang].name;
    $('enemyHpFill').style.width = `${Math.max(0, (e.hp / e.maxHp) * 100)}%`;
    $('enemyHpText').textContent = `${e.hp} / ${e.maxHp}`;
    $('enemyStatuses').innerHTML = [
      e.block > 0 ? `<span class="stBadge block">🛡️ ${e.block}</span>` : '',
      e.burn > 0 ? `<span class="stBadge burn">🔥 ${this.t('burn')} ${e.burn}</span>` : '',
      e.chill > 0 ? `<span class="stBadge chill">❄️ ${this.t('chill')} ${e.chill}</span>` : '',
      e.vuln > 0 ? `<span class="stBadge vuln">💥 ${this.t('vuln')} ${e.vuln}</span>` : '',
    ].join('');

    // Enemy Intent Telegraph
    const intent = e.def.pattern[e.turnIdx % e.def.pattern.length];
    const ib = $('enemyIntent');
    const chillMult = e.chill > 0 ? 0.75 : 1;
    const vulnMult = p.vuln > 0 ? 1.5 : 1;
    if (intent.kind === 'defend') {
      ib.className = 'intentBadge def';
      ib.textContent = `🛡️ ${this.t('intentDef')} (+${intent.block})`;
    } else if (intent.kind === 'multi') {
      const perHit = Math.round((intent.dmg + e.bonusAtk) * chillMult * vulnMult);
      ib.className = 'intentBadge';
      ib.textContent = `⚔️ ${this.t('intentMulti')} ${perHit} × ${intent.hits}`;
    } else if (intent.kind === 'heavy') {
      const total = Math.round((intent.dmg + e.bonusAtk) * chillMult * vulnMult);
      ib.className = 'intentBadge heavy';
      ib.textContent = `☄️ ${this.t('intentHeavy')} ${total}`;
    } else {
      const total = Math.round((intent.dmg + e.bonusAtk) * chillMult * vulnMult);
      ib.className = 'intentBadge';
      ib.textContent = `⚔️ ${this.t('intentAtk')} ${total}`;
    }

    $('energyVal').textContent = `${this.state.energy}/${this.state.maxEnergy}`;
    $('energyLabel').textContent = this.t('energy');
    $('drawCount').textContent = `${this.t('draw')} ${this.state.drawPile.length}`;
    $('discardCount').textContent = `${this.t('discard')} ${this.state.discardPile.length}`;
    $('endTurnBtn').textContent = this.t('endTurn');
    $('endTurnBtn').disabled = this.busy;

    const fan = $('handFan');
    fan.innerHTML = '';
    const n = this.state.hand.length;
    this.state.hand.forEach((inst, i) => {
      const playable = !this.busy && this.state.energy >= CARDS[inst.id].cost;
      const el = this._buildCardElement(inst, i, playable);
      const mid = (n - 1) / 2;
      const angle = (i - mid) * 3.8;
      const drop = Math.abs(i - mid) * 5;
      el.style.transform = `translateY(${drop}px) rotate(${angle.toFixed(1)}deg)`;
      el.style.zIndex = String(10 + i);
      fan.appendChild(el);
    });
  }

  async playCard(idx) {
    if (this.busy || this.state.phase !== 'combat') return;
    const inst = this.state.hand[idx];
    if (!inst) return;
    const c = CARDS[inst.id];
    const st = this._cardStats(inst);
    if (this.state.energy < st.cost) return;

    this.busy = true;
    this.state.energy -= st.cost;
    this.state.hand.splice(idx, 1);
    this.state.cardsPlayedThisTurn += 1;
    this.state.stats.cardsPlayed += 1;
    if (!c.exhaust) this.state.discardPile.push(inst);

    SFX.cardPlay();
    this.renderCombat();

    const heroWrap = $('heroSpriteWrap');
    const enemyWrap = $('enemySpriteWrap');
    const e = this.state.enemy;
    const p = this.state.player;

    if (c.type === 'attack') {
      heroWrap.classList.add('lunge-right');
      setTimeout(() => heroWrap.classList.remove('lunge-right'), 210);

      // Play SFX
      if (c.sfx === 'heavySlash') SFX.slash(true);
      else if (c.sfx === 'slash') SFX.slash(false);
      else if (c.sfx === 'ice') SFX.ice();
      else if (c.sfx === 'lightning') SFX.lightning();
      else if (c.sfx === 'fire') SFX.fire();

      // Spawn REAL Pixelfx VFX on enemy!
      const hits = c.hits || 1;
      for (let h = 0; h < hits; h++) {
        this.vfx.spawn(c.vfx, 0.72 + (Math.random() - 0.5) * 0.06, 0.45 + (Math.random() - 0.5) * 0.05);

        let rawDmg = st.dmg;
        if (c.blockAsDmg) rawDmg += p.block;
        if (!this.state.firstAttackDone && this.hasRelic('frostfang_shard')) {
          rawDmg += 3;
          this.pulseRelic('frostfang_shard');
        }
        this.state.firstAttackDone = true;

        let isCrit = false;
        if (c.shatterBonus && e.chill > 0) {
          rawDmg += c.shatterBonus;
          e.chill = 0;
          isCrit = true;
        }
        if (e.vuln > 0) {
          rawDmg = Math.round(rawDmg * 1.5);
          isCrit = true;
        }

        let remaining = rawDmg;
        if (e.block > 0) {
          const absorbed = Math.min(e.block, remaining);
          e.block -= absorbed;
          remaining -= absorbed;
        }
        e.hp = Math.max(0, e.hp - remaining);
        this.state.stats.dmgDealt += remaining;

        enemyWrap.classList.add('hurt');
        setTimeout(() => enemyWrap.classList.remove('hurt'), 170);
        this.spawnFloat(enemyWrap, `-${rawDmg}${isCrit ? '!' : ''}`, isCrit || rawDmg >= 15 ? 'crit' : 'dmg');
        this.triggerShake(rawDmg >= 15 ? 18 : 9);
        if (rawDmg >= 12) this.vfx.triggerHitstop(0.09);

        if (hits > 1 && h < hits - 1) await new Promise((r) => setTimeout(r, 170));
      }

      if (c.igniteMult && e.burn > 0) {
        const burnBurst = e.burn * c.igniteMult;
        e.hp = Math.max(0, e.hp - burnBurst);
        this.state.stats.dmgDealt += burnBurst;
        this.vfx.spawn('flame-pillar', 0.73, 0.55);
        this.spawnFloat(enemyWrap, `🔥-${burnBurst}!`, 'crit');
        this.triggerShake(16);
      }

      if (st.burn) e.burn += st.burn;
      if (this.hasRelic('ember_prism')) { e.burn += 1; this.pulseRelic('ember_prism'); }
      if (c.chill) e.chill += c.chill;
      if (c.vuln) e.vuln += c.vuln;
      if (c.gainEnergy && this.state.cardsPlayedThisTurn >= 2) this.state.energy += c.gainEnergy;
    } else {
      // Skill card VFX on Hero
      this.vfx.spawn(c.vfx, 0.25, 0.56);
      if (c.sfx === 'heal') SFX.heal();
      else SFX.shield();
      if (c.gainEnergy) this.state.energy += c.gainEnergy;
    }

    if (st.block) {
      p.block += st.block;
      this.spawnFloat(heroWrap, `+${st.block} 🛡️`, 'blk');
    }
    if (st.heal) {
      p.hp = Math.min(p.maxHp, p.hp + st.heal);
      this.spawnFloat(heroWrap, `+${st.heal} ❤️`, 'heal');
    }
    if (st.draw) this.drawCards(st.draw);

    if (this.state.cardsPlayedThisTurn === 3 && this.hasRelic('storm_capacitor')) {
      this.state.energy += 1;
      this.pulseRelic('storm_capacitor');
      this.vfx.spawn('mana-burst', 0.25, 0.52);
    }

    this.renderCombat();
    await new Promise((r) => setTimeout(r, 240));

    if (e.hp <= 0) {
      await this.handleBattleVictory();
      return;
    }
    this.busy = false;
    this.renderCombat();
  }

  async endPlayerTurn() {
    if (this.busy || this.state.phase !== 'combat') return;
    this.busy = true;
    this.state.discardPile.push(...this.state.hand);
    this.state.hand = [];
    this.renderCombat();

    const e = this.state.enemy;
    const p = this.state.player;
    const enemyWrap = $('enemySpriteWrap');
    const heroWrap = $('heroSpriteWrap');

    // End-of-turn Burn damage tick on enemy
    if (e.burn > 0) {
      const bDmg = e.burn;
      e.hp = Math.max(0, e.hp - bDmg);
      e.burn = Math.max(0, e.burn - 1);
      this.state.stats.dmgDealt += bDmg;
      this.vfx.spawn('flame-pillar', 0.72, 0.55);
      SFX.fire();
      this.spawnFloat(enemyWrap, `🔥-${bDmg}`, 'dmg');
      this.renderCombat();
      await new Promise((r) => setTimeout(r, 420));
      if (e.hp <= 0) {
        await this.handleBattleVictory();
        return;
      }
    }

    // Enemy Action
    e.block = 0;
    const intent = e.def.pattern[e.turnIdx % e.def.pattern.length];
    e.turnIdx += 1;
    const chillMult = e.chill > 0 ? 0.75 : 1;
    const vulnMult = p.vuln > 0 ? 1.5 : 1;

    if (intent.kind === 'defend') {
      e.block += intent.block;
      e.bonusAtk += intent.buffAtk || 0;
      this.vfx.spawn(intent.vfx || 'divine-shield', 0.73, 0.54);
      SFX.shield();
      this.spawnFloat(enemyWrap, `+${intent.block} 🛡️`, 'blk');
    } else {
      const hits = intent.hits || 1;
      enemyWrap.classList.add('lunge-left');
      setTimeout(() => enemyWrap.classList.remove('lunge-left'), 220);

      for (let h = 0; h < hits; h++) {
        const incoming = Math.round((intent.dmg + e.bonusAtk) * chillMult * vulnMult);
        this.vfx.spawn(intent.vfx || 'fireball', 0.26, 0.54, { flip: true });
        SFX.enemyHit();

        let rem = incoming;
        if (p.block > 0) {
          const blk = Math.min(p.block, rem);
          p.block -= blk;
          rem -= blk;
          if (blk > 0 && rem === 0) this.vfx.spawn('shield-block', 0.27, 0.55);
        }
        p.hp = Math.max(0, p.hp - rem);
        heroWrap.classList.add('hurt-hero');
        setTimeout(() => heroWrap.classList.remove('hurt-hero'), 180);
        this.spawnFloat(heroWrap, rem > 0 ? `-${rem}` : 'BLOCKED!', rem > 0 ? 'crit' : 'blk');
        this.triggerShake(rem > 0 ? 14 : 6);
        this.renderCombat();
        if (hits > 1 && h < hits - 1) await new Promise((r) => setTimeout(r, 220));
      }
      if (intent.applyVuln) p.vuln += intent.applyVuln;
    }

    if (e.chill > 0) e.chill -= 1;
    if (e.vuln > 0) e.vuln -= 1;

    await new Promise((r) => setTimeout(r, 380));
    if (p.hp <= 0) {
      this.endRun(false);
      return;
    }
    this.beginPlayerTurn();
  }

  async handleBattleVictory() {
    this.state.stats.battlesWon += 1;
    const e = this.state.enemy;
    this.vfx.spawn('big-explosion', 0.73, 0.52);
    this.vfx.spawn('confetti', 0.5, 0.35);
    SFX.victory();
    this.triggerShake(20);

    this.state.gold += e.def.gold;
    if (this.hasRelic('astral_core')) {
      this.state.player.hp = Math.min(this.state.player.maxHp, this.state.player.hp + 6);
      this.pulseRelic('astral_core');
    }

    // Grant bonus relic on Elite / Berserker victory!
    let droppedRelic = null;
    if (e.def.elite || e.id === 'golem_berserker') {
      const pool = Object.keys(RELICS).filter((r) => !this.hasRelic(r));
      if (pool.length) {
        droppedRelic = pool[Math.floor(Math.random() * pool.length)];
        this.state.relics.push(droppedRelic);
      }
    }

    await new Promise((r) => setTimeout(r, 750));
    if (this.state.stage >= 5) {
      this.endRun(true);
      return;
    }
    this.openRewardDraft(e.def.gold, droppedRelic);
  }

  openRewardDraft(goldEarned, droppedRelic) {
    this.state.phase = 'reward';
    this.updateHud();
    $('rewardTitle').textContent = this.t('pickReward');
    const relicText = droppedRelic ? ` · ${RELICS[droppedRelic].icon} ${RELICS[droppedRelic][this.lang].name}` : '';
    $('rewardHint').textContent = `+🪙 ${goldEarned}${relicText}`;

    const pool = Object.keys(CARDS).filter((id) => CARDS[id].rarity !== 'starter');
    const picks = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    const wrap = $('draftCards');
    wrap.innerHTML = '';

    for (const cid of picks) {
      const el = this._buildCardElement({ id: cid, upgraded: false }, -1, true);
      el.onclick = () => {
        this.state.deck.push({ uid: `draft_${Date.now()}_${Math.random()}`, id: cid, upgraded: false });
        SFX.shield();
        this.advanceStage();
      };
      wrap.appendChild(el);
    }

    $('skipDraftBtn').textContent = this.t('skipReward');
    $('skipDraftBtn').onclick = () => {
      this.state.gold += 15;
      this.advanceStage();
    };
    this.showOverlay('rewardOverlay');
  }

  endRun(won) {
    this.state.phase = 'gameover';
    this.updateHud();
    if (won) {
      this.vfx.spawn('confetti', 0.5, 0.3);
      this.vfx.spawn('chest-open', 0.5, 0.65);
      SFX.victory();
    } else {
      SFX.defeat();
    }
    $('endTitle').textContent = won ? this.t('victory') : this.t('defeat');
    $('endSub').textContent = won ? this.t('victorySub') : this.t('defeatSub');
    const s = this.state.stats;
    $('endStats').textContent = `${this.t('statsLabel')}: ⚔️ ${s.battlesWon} Battles · 🔥 ${s.dmgDealt} Damage · 🃏 ${s.cardsPlayed} Cards · ⏱️ ${s.turns} Turns`;
    $('replayBtn').textContent = this.t('replay');
    $('replayBtn').onclick = () => this.startNewRun();
    this.showOverlay('endOverlay');
  }

  refreshUI() {
    if (!this.state) { this.renderTitle(); return; }
    if (this.state.phase === 'map') this.openSpireMap();
    else if (this.state.phase === 'combat') this.renderCombat();
    else if (this.state.phase === 'campfire') this.openCampfire();
    else if (this.state.phase === 'shop') this.openShop();
    else this.updateHud();
  }
}

window.GAME = new EmberSpireGame();
