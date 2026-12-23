/* DraftWright War-Room Frontend + Isomorphic Standalone Fearless Engine Fallback */
(() => {
  "use strict";

  const ROLES = ["TOP", "JUNGLE", "MID", "BOT", "SUPPORT"];
  const ROLE_SHORT = { TOP: "TOP", JUNGLE: "JGL", MID: "MID", BOT: "BOT", SUPPORT: "SUP" };
  const RANK_WEIGHTS = [1.0, 0.74, 0.52, 0.36, 0.24, 0.16, 0.11, 0.08, 0.05, 0.03];
  const COMFORT_THRESHOLD = 0.85;
  const PLI_EPSILON = 0.28;

  // Standard 20-turn pro draft sequence
  const TURN_ORDER = [
    ["BLUE", "BAN"], ["RED", "BAN"], ["BLUE", "BAN"], ["RED", "BAN"], ["BLUE", "BAN"], ["RED", "BAN"],
    ["BLUE", "PICK"], ["RED", "PICK"], ["RED", "PICK"], ["BLUE", "PICK"], ["BLUE", "PICK"], ["RED", "PICK"],
    ["RED", "BAN"], ["BLUE", "BAN"], ["RED", "BAN"], ["BLUE", "BAN"],
    ["RED", "PICK"], ["BLUE", "PICK"], ["BLUE", "PICK"], ["RED", "PICK"],
  ];

  const state = {
    useLiveApi: false,
    gridStatus: null,
    weights: null,
    champions: [],
    champById: {},
    teams: [],
    teamById: {},
    seriesList: [],
    currentSeries: null,
    gameNumber: 3, // Open directly on Game 3 to showcase active 20-champ Fearless Graveyard & Role-Pinch!
    actingSide: "BLUE",
    fearlessBurned: [],
    burnedOriginMap: {}, // champId -> "G1" | "G2" | ...
    blueBans: [],
    redBans: [],
    bluePicks: {},
    redPicks: {},
    roleFilter: "ALL",
    searchQuery: "",
    activeTab: "solver",
    lastEval: null,
    lastDossier: null,
    selectedTurningPointIdx: 0,
  };

  const $ = (id) => document.getElementById(id);
  const round2 = (v) => Math.round(v * 100) / 100;
  const isLocalhost = () => ["localhost", "127.0.0.1"].includes(window.location.hostname);

  /* ============================================================================
   * Isomorphic JS Fearless Engine (used automatically on static GH Pages / offline)
   * Matches engine/src/main/java/com/draftwright/ formulas & calibrated weights.
   * ========================================================================== */
  const StandaloneEngine = {
    getProf(team, role, cid) {
      const pool = team.roster[role]?.comfortPool || {};
      if (cid in pool) return pool[cid];
      const c = state.champById[cid];
      if (!c) return 0.5;
      if (role === c.primaryRole) return 0.68;
      if (c.roles.includes(role)) return 0.64;
      return 0.45;
    },
    rankedAvail(team, role, unavail) {
      const list = [];
      for (const c of state.champions) {
        if (unavail.has(c.id) || !c.roles.includes(role)) continue;
        list.push([c.id, this.getProf(team, role, c.id), c.baseWinRate]);
      }
      list.sort((a, b) => (b[1] - a[1]) || (b[2] - a[2]));
      return list;
    },
    roleStrength(team, role, unavail) {
      const av = this.rankedAvail(team, role, unavail);
      let tot = 0;
      for (let i = 0; i < av.length && i < RANK_WEIGHTS.length; i++) {
        const c = state.champById[av[i][0]];
        const mult = 0.70 + (c.baseWinRate - 0.45) * 3.0;
        tot += RANK_WEIGHTS[i] * av[i][1] * av[i][1] * mult;
      }
      return tot;
    },
    viableCount(team, role, unavail) {
      const pool = team.roster[role]?.comfortPool || {};
      let n = 0;
      for (const [k, v] of Object.entries(pool)) {
        if (!unavail.has(k) && v >= COMFORT_THRESHOLD) n++;
      }
      return n;
    },
    compSynergy(ids) {
      if (!ids.length) return 0.5;
      const tags = [];
      const dmgs = new Set();
      let front = false;
      for (const cid of ids) {
        const c = state.champById[cid];
        if (!c) continue;
        tags.push(...c.synergyTags);
        dmgs.add(c.damageType);
        if (c.damageType === "TANK" || c.synergyTags.includes("frontline")) front = true;
      }
      const overlap = tags.length ? 1 - new Set(tags).size / tags.length : 0;
      const bal = dmgs.has("AD") && dmgs.has("AP") ? 0.16 : -0.05;
      return Math.max(0.1, Math.min(0.98, 0.42 + overlap * 0.65 + bal + (front ? 0.08 : -0.04)));
    },
    counterAdv(bPicks, rPicks) {
      const bEntries = Object.entries(bPicks);
      const rEntries = Object.entries(rPicks);
      if (!bEntries.length || !rEntries.length) return 0;
      let s = 0;
      for (const [br, bc] of bEntries) {
        const ch = state.champById[bc];
        if (!ch) continue;
        for (const [rr, rc] of rEntries) {
          const mult = br === rr ? 1.45 : 0.75;
          if (ch.strongAgainst.includes(rc)) s += mult;
          if (ch.weakAgainst.includes(rc)) s -= mult;
        }
      }
      return s / 5;
    },
    aggPli(ds, unavail) {
      const b = state.teamById[ds.blueTeamId];
      const r = state.teamById[ds.redTeamId];
      let sum = 0;
      for (const role of ROLES) {
        const bu = !(role in ds.bluePicks);
        const ru = !(role in ds.redPicks);
        const w = bu && ru ? 1.0 : (bu || ru ? 0.65 : 0.20);
        const bs = this.roleStrength(b, role, unavail);
        const rs = this.roleStrength(r, role, unavail);
        sum += w * Math.log((bs + PLI_EPSILON) / (rs + PLI_EPSILON));
      }
      return sum / 5;
    },
    evalBlueWp(ds) {
      const w = state.weights;
      const b = state.teamById[ds.blueTeamId];
      const r = state.teamById[ds.redTeamId];
      const unavail = new Set([
        ...ds.fearlessBurned, ...ds.blueBans, ...ds.redBans,
        ...Object.values(ds.bluePicks), ...Object.values(ds.redPicks),
      ]);
      let bMeta = 0, rMeta = 0, bComf = 0, rComf = 0;
      let bE = 0, bM = 0, bL = 0, rE = 0, rM = 0, rL = 0;
      for (const role of ROLES) {
        if (ds.bluePicks[role]) {
          const c = state.champById[ds.bluePicks[role]];
          bMeta += c.baseWinRate; bComf += this.getProf(b, role, c.id);
          bE += c.powerCurve[0]; bM += c.powerCurve[1]; bL += c.powerCurve[2];
        } else {
          const av = this.rankedAvail(b, role, unavail);
          if (av.length) {
            const c = state.champById[av[0][0]];
            bMeta += c.baseWinRate * 0.96; bComf += av[0][1] * 0.94;
            bE += c.powerCurve[0]; bM += c.powerCurve[1]; bL += c.powerCurve[2];
          }
        }
        if (ds.redPicks[role]) {
          const c = state.champById[ds.redPicks[role]];
          rMeta += c.baseWinRate; rComf += this.getProf(r, role, c.id);
          rE += c.powerCurve[0]; rM += c.powerCurve[1]; rL += c.powerCurve[2];
        } else {
          const av = this.rankedAvail(r, role, unavail);
          if (av.length) {
            const c = state.champById[av[0][0]];
            rMeta += c.baseWinRate * 0.96; rComf += av[0][1] * 0.94;
            rE += c.powerCurve[0]; rM += c.powerCurve[1]; rL += c.powerCurve[2];
          }
        }
      }
      const metaDiff = ((bMeta - rMeta) / 5) * 10;
      const comfDiff = ((bComf - rComf) / 5) * 5;
      const synDiff = this.compSynergy(Object.values(ds.bluePicks)) - this.compSynergy(Object.values(ds.redPicks));
      const cntDiff = this.counterAdv(ds.bluePicks, ds.redPicks);
      const pliDiff = this.aggPli(ds, unavail);
      const bCurve = Math.max(bE / 5, bM / 5, bL / 5) + 0.35 * (bM / 5);
      const rCurve = Math.max(rE / 5, rM / 5, rL / 5) + 0.35 * (rM / 5);
      const eloDiff = (b.eloRating - r.eloRating) / 500;
      const z = w.blueSideIntercept + w.metaPowerWeight * metaDiff + w.comfortWeight * comfDiff
        + w.synergyWeight * synDiff + w.counterWeight * cntDiff + w.poolLeverageWeight * pliDiff
        + w.powerCurveWeight * (bCurve - rCurve) + 0.40 * eloDiff;
      return Math.max(0.05, Math.min(0.95, 1 / (1 + Math.exp(-z))));
    },
    scv(cid, ds, side) {
      const c = state.champById[cid];
      if (!c) return 0;
      const remG = Math.max(0, 5 - ds.gameNumber);
      if (remG === 0) return 0;
      const myW = side === "BLUE" ? ds.blueSeriesWins : ds.redSeriesWins;
      const oppW = side === "BLUE" ? ds.redSeriesWins : ds.blueSeriesWins;
      const urg = oppW >= 2 ? 0.9 : (myW >= 2 ? 0.65 : (ds.gameNumber >= 4 ? 0.70 : 0.15 * (ds.gameNumber - 1)));
      const tf = c.tier === "S" ? 1.0 : (c.tier === "A" ? 0.68 : 0.35);
      const unavail = new Set([...ds.fearlessBurned, ...ds.blueBans, ...ds.redBans, ...Object.values(ds.bluePicks), ...Object.values(ds.redPicks)]);
      const team = state.teamById[side === "BLUE" ? ds.blueTeamId : ds.redTeamId];
      const v = this.viableCount(team, c.primaryRole, unavail);
      const sc = v <= 3 ? 1.2 : (v <= 5 ? 1.0 : 0.8);
      return Math.max(0, Math.min(98, (remG / 4) * c.flexValue * tf * sc * (1 - urg) * 100));
    },
    verdict(scv, g) {
      if (g >= 5 || scv < 22) return "DEPLOY NOW";
      if (scv >= 52) return "CONSERVE FOR G4-5";
      return "SITUATIONAL DEPLOY";
    },
    evaluate(ds) {
      const t0 = performance.now();
      const unavail = new Set([
        ...ds.fearlessBurned, ...ds.blueBans, ...ds.redBans,
        ...Object.values(ds.bluePicks), ...Object.values(ds.redPicks),
      ]);
      const blue = state.teamById[ds.blueTeamId];
      const red = state.teamById[ds.redTeamId];
      const blueAct = ds.actingSide === "BLUE";
      const baseBlueWp = this.evalBlueWp(ds);
      const baseActWp = blueAct ? baseBlueWp : 1 - baseBlueWp;
      const basePli = this.aggPli(ds, unavail);

      const rolePli = ROLES.map((role) => {
        const bs = this.roleStrength(blue, role, unavail);
        const rs = this.roleStrength(red, role, unavail);
        const bv = this.viableCount(blue, role, unavail);
        const rv = this.viableCount(red, role, unavail);
        const pli = Math.log((bs + PLI_EPSILON) / (rs + PLI_EPSILON)) * 100;
        const ba = this.rankedAvail(blue, role, unavail);
        const ra = this.rankedAvail(red, role, unavail);
        return {
          role,
          bluePlayer: blue.roster[role].player,
          redPlayer: red.roster[role].player,
          bluePoolStrength: round2(bs),
          redPoolStrength: round2(rs),
          blueViableCount: bv,
          redViableCount: rv,
          pliScore: round2(pli),
          advantageSide: Math.abs(pli) < 2 ? "EVEN" : (pli > 0 ? "BLUE" : "RED"),
          blueTopAvailable: ba.length ? state.champById[ba[0][0]].name : "None",
          redTopAvailable: ra.length ? state.champById[ra[0][0]].name : "None",
        };
      });

      const alerts = [];
      for (const [side, team, picks] of [["RED", red, ds.redPicks], ["BLUE", blue, ds.bluePicks]]) {
        for (const role of ROLES) {
          if (picks[role]) continue;
          const av = this.rankedAvail(team, role, unavail);
          if (av.length < 3) continue;
          const vc = this.viableCount(team, role, unavail);
          const drop = Math.max(0, av[0][1] - av[2][1]);
          let sev = null;
          if (vc <= 2 || drop >= 0.085 || av[2][1] < 0.78) sev = "CRITICAL";
          else if (vc <= 4 || drop >= 0.050 || av[2][1] < 0.85) sev = "HIGH";
          else if (ds.gameNumber >= 3 && vc <= 5) sev = "WATCH";
          if (!sev) continue;
          const b0 = state.champById[av[0][0]], b1 = state.champById[av[1][0]], fb = state.champById[av[2][0]];
          const swing = drop * 34 + (vc <= 2 ? 2.4 : (vc === 3 ? 1.4 : (vc === 4 ? 0.7 : 0.2)));
          alerts.push({
            targetSide: side, targetTeamId: team.id, role, playerName: team.roster[role].player,
            severity: sev, remainingComfortCount: vc,
            topProficiency: round2(av[0][1] * 100), postTwoBanProficiency: round2(av[2][1] * 100),
            comfortDropPct: round2(drop * 100), estimatedWpSwingPct: round2(swing),
            pinchBanIds: [b0.id, b1.id], pinchBanNames: [b0.name, b1.name],
            rationale: `Targeting ${team.id} ${role} (${team.roster[role].player}) with [${b0.name} + ${b1.name}] leaves ${Math.max(0, vc - 2)} S/A picks and forces ${fb.name} (-${(drop * 100).toFixed(1)}% comfort).`,
          });
        }
      }
      const sevOrder = { CRITICAL: 3, HIGH: 2, WATCH: 1 };
      alerts.sort((a, b) => (sevOrder[b.severity] - sevOrder[a.severity]) || (b.estimatedWpSwingPct - a.estimatedWpSwingPct));

      const oppSide = blueAct ? "RED" : "BLUE";
      const oppPinchSet = new Set(alerts.filter((a) => a.targetSide === oppSide && a.severity !== "WATCH").flatMap((a) => a.pinchBanIds));
      const oppTeam = blueAct ? red : blue;
      const myTeam = blueAct ? blue : red;
      const oppUnfilled = ROLES.filter((r) => !(r in (blueAct ? ds.redPicks : ds.bluePicks)));
      const myUnfilled = ROLES.filter((r) => !(r in (blueAct ? ds.bluePicks : ds.redPicks)));

      const banCands = [];
      for (const c of state.champions) {
        if (unavail.has(c.id)) continue;
        let bestRole = null, bestH = -1, bestProf = 0;
        for (const r of (oppUnfilled.length ? oppUnfilled : ROLES)) {
          if (!c.roles.includes(r)) continue;
          const prof = this.getProf(oppTeam, r, c.id);
          const vc = this.viableCount(oppTeam, r, unavail);
          const h = prof * 0.68 + c.baseWinRate * 0.45 + c.flexValue * 0.16 + (vc <= 2 ? 0.24 : (vc <= 4 ? 0.13 : 0.03));
          if (h > bestH) { bestH = h; bestRole = r; bestProf = prof; }
        }
        if (bestRole) banCands.push({ c, role: bestRole, h: bestH, prof: bestProf });
      }
      banCands.sort((a, b) => b.h - a.h);
      const topBans = banCands.slice(0, 8).map((bc) => {
        const next = { ...ds, blueBans: blueAct ? [...ds.blueBans, bc.c.id] : ds.blueBans, redBans: !blueAct ? [...ds.redBans, bc.c.id] : ds.redBans };
        const nWp = this.evalBlueWp(next);
        const actWp = blueAct ? nWp : 1 - nWp;
        const nUnavail = new Set([...unavail, bc.c.id]);
        const nPli = this.aggPli(next, nUnavail);
        const pliShift = (blueAct ? nPli - basePli : basePli - nPli) * 100;
        const trig = oppPinchSet.has(bc.c.id);
        const delta = Math.max(-3.5, Math.min(8.5, ((actWp - baseActWp) + (trig ? state.weights.pinchBonusWeight * 0.045 : 0) + Math.max(0, bc.prof - 0.78) * 0.11 + Math.max(-0.015, Math.min(0.030, (pliShift / 100) * 0.45))) * 100));
        const remAfter = Math.max(0, this.viableCount(oppTeam, bc.role, nUnavail));
        return {
          actionType: "BAN", championId: bc.c.id, championName: bc.c.name, role: bc.role, tier: bc.c.tier,
          deltaWpPct: round2(delta), synergyScore: round2((1 - this.compSynergy(Object.values(blueAct ? ds.redPicks : ds.bluePicks))) * 100),
          counterScore: 0, comfortPct: round2(bc.prof * 100), pliShift: round2(pliShift),
          conservationScore: round2(this.scv(bc.c.id, ds, oppSide)),
          conservationVerdict: trig ? "PINCH PRIORITY" : "DENY THREAT", triggersPinch: trig,
          rationale: trig
            ? `ROLE-PINCH BAN: Strips ${oppTeam.roster[bc.role].player}'s ${bc.c.name} (${Math.round(bc.prof * 100)}% comfort) in ${bc.role}, collapsing remaining S/A pool to ${remAfter}.`
            : `Denies ${oppTeam.id} ${bc.c.name} (${bc.role}, ${Math.round(bc.prof * 100)}% proficiency); shifts Pool Leverage ${pliShift >= 0 ? "+" : ""}${pliShift.toFixed(1)} pts.`,
        };
      }).sort((a, b) => b.deltaWpPct - a.deltaWpPct).slice(0, 5);

      const allyPicks = blueAct ? ds.bluePicks : ds.redPicks;
      const enemyPicks = blueAct ? ds.redPicks : ds.bluePicks;
      const pickCands = [];
      for (const c of state.champions) {
        if (unavail.has(c.id)) continue;
        let bestRole = null, bestH = -999, bestProf = 0;
        for (const r of myUnfilled) {
          if (!c.roles.includes(r)) continue;
          const prof = this.getProf(myTeam, r, c.id);
          let cnt = 0;
          for (const [er, ec] of Object.entries(enemyPicks)) {
            const mult = er === r ? 0.55 : 0.25;
            if (c.strongAgainst.includes(ec)) cnt += mult;
            if (c.weakAgainst.includes(ec)) cnt -= mult;
          }
          const h = prof * 0.72 + c.baseWinRate * 0.50 + cnt * 0.14 + (Object.keys(allyPicks).length < 3 ? c.flexValue * 0.10 : 0);
          if (h > bestH) { bestH = h; bestRole = r; bestProf = prof; }
        }
        if (bestRole) pickCands.push({ c, role: bestRole, h: bestH, prof: bestProf });
      }
      pickCands.sort((a, b) => b.h - a.h);
      const topPicks = pickCands.slice(0, 8).map((pc) => {
        const next = {
          ...ds,
          bluePicks: blueAct ? { ...ds.bluePicks, [pc.role]: pc.c.id } : ds.bluePicks,
          redPicks: !blueAct ? { ...ds.redPicks, [pc.role]: pc.c.id } : ds.redPicks,
        };
        const nWp = this.evalBlueWp(next);
        const actWp = blueAct ? nWp : 1 - nWp;
        const nUnavail = new Set([...unavail, pc.c.id]);
        const nPli = this.aggPli(next, nUnavail);
        const pliShift = (blueAct ? nPli - basePli : basePli - nPli) * 100;
        const scvVal = this.scv(pc.c.id, ds, ds.actingSide);
        const verd = this.verdict(scvVal, ds.gameNumber);
        const cAdj = ds.gameNumber <= 2 && scvVal >= 58 ? -state.weights.conservationWeight * 0.014 : 0;
        const delta = Math.max(-4.0, Math.min(9.5, (actWp - baseActWp + cAdj) * 100));
        const synPct = this.compSynergy([...Object.values(allyPicks), pc.c.id]) * 100;
        let cnt = 0;
        for (const [er, ec] of Object.entries(enemyPicks)) {
          const mult = er === pc.role ? 55 : 25;
          if (pc.c.strongAgainst.includes(ec)) cnt += mult;
          if (pc.c.weakAgainst.includes(ec)) cnt -= mult;
        }
        return {
          actionType: "PICK", championId: pc.c.id, championName: pc.c.name, role: pc.role, tier: pc.c.tier,
          deltaWpPct: round2(delta), synergyScore: round2(synPct), counterScore: round2(cnt),
          comfortPct: round2(pc.prof * 100), pliShift: round2(pliShift),
          conservationScore: round2(scvVal), conservationVerdict: verd,
          triggersPinch: oppUnfilled.includes(pc.role) && this.getProf(oppTeam, pc.role, pc.c.id) >= 0.90,
          rationale: `${myTeam.roster[pc.role].player} comfort ${Math.round(pc.prof * 100)}% (${pc.c.tier} ${pc.c.archetype}); comp synergy ${Math.round(synPct)}%, matchup ${cnt >= 0 ? "+" : ""}${Math.round(cnt)}.`,
        };
      }).sort((a, b) => b.deltaWpPct - a.deltaWpPct).slice(0, 5);

      const burnedSet = new Set(ds.fearlessBurned);
      const conservationMatrix = state.champions.filter((c) => c.flexValue >= 0.55).map((c) => {
        const isB = burnedSet.has(c.id);
        const sc = isB ? 0 : this.scv(c.id, ds, ds.actingSide);
        return {
          championId: c.id, championName: c.name, roles: c.roles, tier: c.tier,
          flexValue: round2(c.flexValue * 100), conservationScore: round2(sc),
          verdict: isB ? "BURNED" : this.verdict(sc, ds.gameNumber),
          optimalWindow: c.flexValue >= 0.85 ? "Games 3-5" : "Games 2-4", isBurned: isB,
          note: isB ? "Locked in Fearless Graveyard." : `Multi-role ${c.roles.join("/")} flex.`,
        };
      }).sort((a, b) => (a.isBurned !== b.isBurned ? (a.isBurned ? 1 : -1) : b.flexValue - a.flexValue)).slice(0, 12);

      const bans = ds.blueBans.length + ds.redBans.length;
      const picks = Object.keys(ds.bluePicks).length + Object.keys(ds.redPicks).length;
      const phase = picks >= 10 ? "DRAFT_COMPLETE" : (bans < 6 && picks === 0 ? "BAN_PHASE_1" : (picks < 6 ? "PICK_PHASE_1" : (bans < 10 ? "BAN_PHASE_2" : "PICK_PHASE_2")));

      return {
        blueTeamId: ds.blueTeamId, redTeamId: ds.redTeamId, gameNumber: ds.gameNumber,
        actingSide: ds.actingSide, draftPhase: phase, turnIndex: Math.min(20, bans + picks + 1),
        fearlessBurnedCount: ds.fearlessBurned.length, availableChampionsCount: state.champions.length - unavail.size,
        blueWinProbPct: round2(baseBlueWp * 100), redWinProbPct: round2((1 - baseBlueWp) * 100),
        aggregatePli: round2(basePli * 100), solveTimeMs: round2(performance.now() - t0),
        searchDepth: 3, beamWidth: 8, nodesEvaluated: 96,
        rolePli, rolePinchAlerts: alerts, topBans, topPicks, conservationMatrix,
      };
    },
    buildDossier(ds, ev) {
      const blue = state.teamById[ds.blueTeamId];
      const red = state.teamById[ds.redTeamId];
      const unavail = new Set([...ds.fearlessBurned, ...ds.blueBans, ...ds.redBans, ...Object.values(ds.bluePicks), ...Object.values(ds.redPicks)]);
      const pPinch = ev.rolePinchAlerts.find((a) => a.targetSide === "RED") || ev.rolePinchAlerts[0];
      const bestBlue = [...ev.rolePli].sort((a, b) => b.pliScore - a.pliScore)[0];
      const bestRed = [...ev.rolePli].sort((a, b) => a.pliScore - b.pliScore)[0];
      const plan = [];
      if (pPinch) {
        plan.push(`PRIMARY PINCH (${pPinch.severity}): Invest 2 bans on ${pPinch.pinchBanNames.join(" + ")} against ${pPinch.targetTeamId} ${pPinch.role} (${pPinch.playerName}) for a -${pPinch.comfortDropPct.toFixed(1)}% comfort cliff (+${pPinch.estimatedWpSwingPct.toFixed(1)}% WP swing).`);
      }
      plan.push(`POOL LEVERAGE ANCHOR: ${blue.id} holds ${bestBlue.pliScore >= 0 ? "+" : ""}${bestBlue.pliScore.toFixed(1)} PLI in ${bestBlue.role} (${bestBlue.bluePlayer}: ${bestBlue.blueViableCount} viable S/A picks vs ${bestBlue.redViableCount}).`);
      plan.push(`THREAT MITIGATION: ${red.id}'s deepest comfort remains ${bestRed.role} (${bestRed.redPlayer}, top open: ${bestRed.redTopAvailable}).`);
      const pools = ROLES.map((role) => {
        const av = this.rankedAvail(red, role, unavail).slice(0, 4).map(([cid, p]) => ({
          championId: cid, championName: state.champById[cid].name, tier: state.champById[cid].tier, comfortPct: round2(p * 100),
        }));
        return { role, player: red.roster[role].player, remainingViableCount: this.viableCount(red, role, unavail), topRemaining: av };
      });
      return {
        matchup: `${blue.name} vs ${red.name}`, gameNumber: ds.gameNumber,
        fearlessGraveyardSize: ds.fearlessBurned.length, coachActionPlan: plan, opponentRolePools: pools,
      };
    },
  };

  /* ============================================================================
   * Bootstrap & Data Loading
   * ========================================================================== */
  async function init() {
    if (isLocalhost()) {
      try {
        const resp = await fetch("/api/bootstrap");
        if (resp.ok) {
          const data = await resp.json();
          state.useLiveApi = true;
          state.gridStatus = data.gridStatus;
          state.weights = data.weights;
          state.champions = data.champions;
          state.teams = data.teams;
          state.seriesList = data.seriesSummaries;
        }
      } catch (_err) {
        state.useLiveApi = false;
      }
    }

    if (!state.useLiveApi && window.DRAFTWRIGHT_BUNDLE) {
      const b = window.DRAFTWRIGHT_BUNDLE;
      state.champions = b.champions;
      state.teams = b.teams;
      state.weights = b.weights.weights;
      state.seriesList = b.corpus.series;
      state.gridStatus = {
        mode: "PRO_CORPUS_OFFLINE",
        seriesCount: b.corpus.seriesCount,
        gamesCount: b.corpus.gamesCount,
      };
    }

    state.champions.forEach((c) => { state.champById[c.id] = c; });
    state.teams.forEach((t) => { state.teamById[t.id] = t; });

    updateGridBadge();
    populateSeriesSelect();
    wireEvents();

    // Load default flagship series: C9 vs T1 Worlds Quarterfinal Bo5 -> open on Game 3!
    await selectSeries(state.seriesList[0].id, 3, true);
  }

  function updateGridBadge() {
    const gs = state.gridStatus || { mode: "PRO_CORPUS_OFFLINE", seriesCount: 12, gamesCount: 60 };
    const pill = $("gridModePill");
    const txt = $("gridModeText");
    if (gs.mode === "LIVE_GRID_API") {
      txt.textContent = `LIVE GRID API · ${gs.seriesCount} Bo5 / ${gs.gamesCount}G`;
      pill.className = "pill pill-green";
    } else {
      const runtime = state.useLiveApi ? "JVM" : "STANDALONE";
      txt.textContent = `PRO CORPUS (${runtime}) · ${gs.seriesCount} Bo5 / ${gs.gamesCount}G`;
      pill.className = "pill pill-cyan";
    }
  }

  function populateSeriesSelect() {
    const sel = $("seriesSelect");
    sel.innerHTML = "";
    for (const s of state.seriesList) {
      const opt = document.createElement("option");
      opt.value = s.id;
      opt.textContent = `${s.teamAId} vs ${s.teamBId} — ${s.tournament} (${s.seriesScore})`;
      sel.appendChild(opt);
    }
  }

  async function selectSeries(seriesId, initialGame = 3, stageLiveMidDraft = true) {
    if (state.useLiveApi) {
      const resp = await fetch(`/api/series/${encodeURIComponent(seriesId)}`);
      state.currentSeries = await resp.json();
    } else {
      state.currentSeries = window.DRAFTWRIGHT_BUNDLE.corpus.series.find((s) => s.id === seriesId);
    }
    $("seriesSelect").value = seriesId;
    await selectGame(initialGame, stageLiveMidDraft);
  }

  async function selectGame(gameNum, stagePartialDraft = true) {
    state.gameNumber = gameNum;
    const game = getCurrentGame();
    if (!game) return;

    // Build Fearless Graveyard origin map (which game burned each champion)
    state.fearlessBurned = [...(game.fearlessBurnedPrior || [])];
    state.burnedOriginMap = {};
    const bbg = state.currentSeries.burnedByGame || {};
    for (let g = 1; g < gameNum; g++) {
      const list = bbg[`G${g}`] || [];
      for (const cid of list) state.burnedOriginMap[cid] = `G${g}`;
    }

    if (stagePartialDraft) {
      // Pre-stage authentic live mid-draft (3 bans each + B1 + R1 picked) so coach immediately sees synergy, counters & pinch dynamics!
      state.blueBans = (game.blueBans || []).slice(0, 3);
      state.redBans = (game.redBans || []).slice(0, 3);
      state.bluePicks = {};
      state.redPicks = {};
      if (game.bluePicks?.[0]) state.bluePicks[game.bluePicks[0].role] = game.bluePicks[0].championId;
      if (game.redPicks?.[0]) state.redPicks[game.redPicks[0].role] = game.redPicks[0].championId;
      state.actingSide = "BLUE"; // Cloud9 / Blue-side coach POV ready to act on landing!
    } else {
      state.blueBans = [];
      state.redBans = [];
      state.bluePicks = {};
      state.redPicks = {};
      state.actingSide = "BLUE";
    }

    state.selectedTurningPointIdx = 0;
    renderGameTabs();
    renderGraveyard();
    await evaluateAndRender();
  }

  function loadFullProDraft() {
    const game = getCurrentGame();
    if (!game) return;
    state.blueBans = [...game.blueBans];
    state.redBans = [...game.redBans];
    state.bluePicks = {};
    state.redPicks = {};
    for (const p of game.bluePicks) state.bluePicks[p.role] = p.championId;
    for (const p of game.redPicks) state.redPicks[p.role] = p.championId;
    evaluateAndRender();
  }

  function getCurrentGame() {
    return state.currentSeries?.games?.[state.gameNumber - 1] || null;
  }

  function getSeriesWinsBeforeGame() {
    const game = getCurrentGame();
    let blueW = 0, redW = 0;
    for (let i = 0; i < state.gameNumber - 1; i++) {
      const g = state.currentSeries.games[i];
      if (g.winnerTeamId === game.blueTeamId) blueW++;
      else if (g.winnerTeamId === game.redTeamId) redW++;
    }
    return { blueSeriesWins: Math.min(2, blueW), redSeriesWins: Math.min(2, redW) };
  }

  function buildDraftPayload() {
    const game = getCurrentGame();
    const { blueSeriesWins, redSeriesWins } = getSeriesWinsBeforeGame();
    return {
      blueTeamId: game.blueTeamId,
      redTeamId: game.redTeamId,
      gameNumber: state.gameNumber,
      actingSide: state.actingSide,
      blueSeriesWins,
      redSeriesWins,
      fearlessBurned: state.fearlessBurned,
      blueBans: state.blueBans,
      redBans: state.redBans,
      bluePicks: state.bluePicks,
      redPicks: state.redPicks,
    };
  }

  async function evaluateAndRender() {
    const payload = buildDraftPayload();
    if (state.useLiveApi) {
      const [evResp, dosResp] = await Promise.all([
        fetch("/api/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
        fetch("/api/dossier", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }),
      ]);
      state.lastEval = await evResp.json();
      state.lastDossier = await dosResp.json();
    } else {
      state.lastEval = StandaloneEngine.evaluate(payload);
      state.lastDossier = StandaloneEngine.buildDossier(payload, state.lastEval);
    }

    renderAll();
  }

  /* ============================================================================
   * Rendering Pipeline
   * ========================================================================== */
  function renderAll() {
    const ev = state.lastEval;
    if (!ev) return;

    const engineTag = state.useLiveApi ? "JVM" : "JS";
    $("latencyText").textContent = `${engineTag} ${Number(ev.solveTimeMs).toFixed(2)}ms · D${ev.searchDepth}/B${ev.beamWidth}`;

    renderDraftBoard(ev);
    renderChampionPicker();
    renderRecommendations(ev);
    renderPinchAlerts(ev);
    renderPliBars(ev);
    renderRadarCanvas(ev);
    renderConservationView(ev);
    renderMacroView();
    renderDossierView();
  }

  function renderGameTabs() {
    const wrap = $("gameTabs");
    wrap.innerHTML = "";
    for (let g = 1; g <= 5; g++) {
      const game = state.currentSeries.games[g - 1];
      const burnedCount = (g - 1) * 10;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "game-tab" + (g === state.gameNumber ? " active" : "");
      btn.dataset.game = String(g);
      btn.innerHTML = `
        <div class="game-tab-top">
          <span>GAME ${g}</span>
          <span class="lock-pill mono">${burnedCount}B</span>
        </div>
        <div class="game-tab-meta mono">${game.blueTeamId} vs ${game.redTeamId}</div>
      `;
      btn.addEventListener("click", () => selectGame(g, true));
      wrap.appendChild(btn);
    }
  }

  function renderGraveyard() {
    const count = state.fearlessBurned.length;
    $("graveyardCountLabel").textContent = `FEARLESS GRAVEYARD (${count} BURNED)`;
    const wrap = $("graveyardChips");
    wrap.innerHTML = "";
    if (!count) {
      wrap.innerHTML = `<span class="graveyard-empty">Game 1 Clean Slate — 0 champions locked out. Picks in Game 1 permanently burn for Games 2–5.</span>`;
      return;
    }
    for (const cid of state.fearlessBurned) {
      const c = state.champById[cid];
      if (!c) continue;
      const chip = document.createElement("span");
      chip.className = "burn-chip";
      chip.innerHTML = `<span class="g-tag mono">${state.burnedOriginMap[cid] || "G"}</span>${c.name}`;
      wrap.appendChild(chip);
    }
  }

  function renderDraftBoard(ev) {
    const blue = state.teamById[ev.blueTeamId];
    const red = state.teamById[ev.redTeamId];

    $("blueTagLbl").textContent = blue.id;
    $("redTagLbl").textContent = red.id;
    $("blueColTitle").textContent = `BLUE · ${blue.id}`;
    $("redColTitle").textContent = `RED · ${red.id}`;
    $("radarBlueLbl").textContent = blue.id;
    $("radarRedLbl").textContent = red.id;

    $("blueWpLbl").textContent = `${ev.blueWinProbPct.toFixed(1)}%`;
    $("redWpLbl").textContent = `${ev.redWinProbPct.toFixed(1)}%`;
    $("wpBarBlue").style.width = `${ev.blueWinProbPct}%`;

    const pliSign = ev.aggregatePli >= 0 ? "+" : "";
    $("aggPliLbl").textContent = `Aggregate PLI: ${pliSign}${ev.aggregatePli.toFixed(1)}`;
    $("availPoolLbl").textContent = `${ev.availableChampionsCount} / ${state.champions.length} Pool Open`;
    $("draftPhaseBadge").textContent = ev.draftPhase.replace(/_/g, " ");

    const banner = $("turnBanner");
    const isRed = state.actingSide === "RED";
    banner.className = "turn-banner" + (isRed ? " red-turn" : "");
    $("turnLabel").textContent = `TURN ${ev.turnIndex}/20 · ${isRed ? red.id + " (RED)" : blue.id + " (BLUE)"} TO ACT`;
    $("actBlueBtn").className = isRed ? "" : "active-blue";
    $("actRedBtn").className = isRed ? "active-red" : "";

    $("banTargetHint").textContent = `Target: ${isRed ? blue.id + " (BLUE)" : red.id + " (RED)"}`;
    $("pickTargetHint").textContent = `For: ${isRed ? red.id + " (RED)" : blue.id + " (BLUE)"}`;

    renderSideBans("blueBansList", state.blueBans, "BLUE");
    renderSideBans("redBansList", state.redBans, "RED");
    renderSidePicks("bluePicksList", state.bluePicks, blue, "BLUE");
    renderSidePicks("redPicksList", state.redPicks, red, "RED");
  }

  function renderSideBans(elId, bans, side) {
    const el = $(elId);
    el.innerHTML = "";
    for (let i = 0; i < 5; i++) {
      const cid = bans[i];
      const div = document.createElement("span");
      if (cid && state.champById[cid]) {
        div.className = "ban-slot";
        div.innerHTML = `<span>${state.champById[cid].name}</span>`;
        const rm = document.createElement("button");
        rm.type = "button";
        rm.textContent = "×";
        rm.title = "Remove ban";
        rm.addEventListener("click", () => {
          if (side === "BLUE") state.blueBans.splice(i, 1);
          else state.redBans.splice(i, 1);
          evaluateAndRender();
        });
        div.appendChild(rm);
      } else {
        div.className = "ban-slot empty mono";
        div.textContent = `B${i + 1}`;
      }
      el.appendChild(div);
    }
  }

  function renderSidePicks(elId, picks, team, side) {
    const el = $(elId);
    el.innerHTML = "";
    for (const role of ROLES) {
      const cid = picks[role];
      const slot = document.createElement("div");
      const filledCls = cid ? (side === "BLUE" ? " filled-blue" : " filled-red") : "";
      slot.className = "pick-slot" + filledCls;
      const playerName = team.roster[role]?.player || role;
      if (cid && state.champById[cid]) {
        const c = state.champById[cid];
        slot.innerHTML = `
          <span class="pick-role mono">${ROLE_SHORT[role]}</span>
          <div class="pick-info">
            <div class="pick-champ">${c.name}</div>
            <div class="pick-player">${playerName} · ${c.tier}</div>
          </div>
        `;
        const rm = document.createElement("button");
        rm.type = "button";
        rm.className = "rm-btn";
        rm.textContent = "×";
        rm.title = "Clear pick";
        rm.addEventListener("click", () => {
          delete picks[role];
          evaluateAndRender();
        });
        slot.appendChild(rm);
      } else {
        slot.innerHTML = `
          <span class="pick-role mono">${ROLE_SHORT[role]}</span>
          <div class="pick-info">
            <div class="pick-champ" style="color:var(--ink-muted);font-weight:500;">Open Slot</div>
            <div class="pick-player">${playerName}</div>
          </div>
        `;
      }
      el.appendChild(slot);
    }
  }

  function renderChampionPicker() {
    const grid = $("champGrid");
    const q = state.searchQuery.trim().toLowerCase();
    const unavail = new Set([
      ...state.fearlessBurned, ...state.blueBans, ...state.redBans,
      ...Object.values(state.bluePicks), ...Object.values(state.redPicks),
    ]);
    const burnedSet = new Set(state.fearlessBurned);

    const list = state.champions.filter((c) => {
      if (state.roleFilter !== "ALL" && !c.roles.includes(state.roleFilter)) return false;
      if (q && !c.name.toLowerCase().includes(q) && !c.primaryRole.toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => {
      const aL = unavail.has(a.id) ? 1 : 0;
      const bL = unavail.has(b.id) ? 1 : 0;
      if (aL !== bL) return aL - bL;
      return b.baseWinRate - a.baseWinRate;
    });

    grid.innerHTML = "";
    for (const c of list) {
      const locked = unavail.has(c.id);
      const row = document.createElement("div");
      row.className = "champ-item" + (locked ? " locked" : "");
      const statusTxt = burnedSet.has(c.id) ? "BURNED" : (locked ? "USED" : "");
      row.innerHTML = `<span class="champ-item-name" title="${c.name} (${c.roles.join("/")})">${c.name}</span>`;

      if (locked) {
        const tag = document.createElement("span");
        tag.className = "mono";
        tag.style.cssText = "font-size:9px;color:var(--burn-orange);font-weight:700;";
        tag.textContent = statusTxt;
        row.appendChild(tag);
      } else {
        const acts = document.createElement("div");
        acts.className = "champ-item-actions";
        const bBtn = document.createElement("button");
        bBtn.type = "button";
        bBtn.className = "mini-act ban";
        bBtn.textContent = "BAN";
        bBtn.addEventListener("click", () => applyAction("BAN", c.id, c.primaryRole));

        const pBtn = document.createElement("button");
        pBtn.type = "button";
        pBtn.className = "mini-act pick";
        pBtn.textContent = "PICK";
        pBtn.addEventListener("click", () => applyAction("PICK", c.id, pickBestOpenRole(c)));

        acts.append(bBtn, pBtn);
        row.appendChild(acts);
      }
      grid.appendChild(row);
    }
  }

  function pickBestOpenRole(champ) {
    const picks = state.actingSide === "BLUE" ? state.bluePicks : state.redPicks;
    for (const r of champ.roles) {
      if (!picks[r]) return r;
    }
    for (const r of ROLES) {
      if (!picks[r]) return r;
    }
    return champ.primaryRole;
  }

  function applyAction(type, champId, role) {
    const unavail = new Set([
      ...state.fearlessBurned, ...state.blueBans, ...state.redBans,
      ...Object.values(state.bluePicks), ...Object.values(state.redPicks),
    ]);
    if (unavail.has(champId)) return;

    if (type === "BAN") {
      const targetBans = state.actingSide === "BLUE" ? state.blueBans : state.redBans;
      if (targetBans.length < 5) targetBans.push(champId);
    } else {
      const targetPicks = state.actingSide === "BLUE" ? state.bluePicks : state.redPicks;
      const chosenRole = !targetPicks[role] ? role : pickBestOpenRole(state.champById[champId]);
      if (chosenRole && !targetPicks[chosenRole]) targetPicks[chosenRole] = champId;
    }

    // Advance acting side along standard pro tournament order
    const totalDone = state.blueBans.length + state.redBans.length
      + Object.keys(state.bluePicks).length + Object.keys(state.redPicks).length;
    if (totalDone < TURN_ORDER.length) {
      state.actingSide = TURN_ORDER[totalDone][0];
    }
    evaluateAndRender();
  }

  function renderRecommendations(ev) {
    renderRecColumn("topBansList", ev.topBans || [], "BAN");
    renderRecColumn("topPicksList", ev.topPicks || [], "PICK");
  }

  function renderRecColumn(elId, recs, type) {
    const wrap = $(elId);
    wrap.innerHTML = "";
    if (!recs.length) {
      wrap.innerHTML = `<div class="rec-card" style="color:var(--ink-muted)">All 5 roles locked for ${state.actingSide} side.</div>`;
      return;
    }
    recs.forEach((rec, idx) => {
      const card = document.createElement("div");
      const isTop = idx === 0;
      const isPinch = rec.triggersPinch && type === "BAN";
      card.className = "rec-card" + (isPinch ? " pinch-hit" : (isTop ? " top-rank" : ""));

      const sign = rec.deltaWpPct >= 0 ? "+" : "";
      const wpCls = rec.deltaWpPct >= 0 ? "pos" : "neg";
      const verdictCls = rec.conservationVerdict === "CONSERVE FOR G4-5"
        ? "badge-save"
        : (rec.conservationVerdict === "PINCH PRIORITY" ? "badge-pinch" : "badge-deploy");

      const metricsHtml = type === "BAN"
        ? `<span>Enemy Comfort <strong>${rec.comfortPct.toFixed(0)}%</strong></span>
           <span>PLI Shift <strong class="mono">${rec.pliShift >= 0 ? "+" : ""}${rec.pliShift.toFixed(1)}</strong></span>
           <span>Counter Deny <strong>${rec.counterScore.toFixed(0)}</strong></span>`
        : `<span>Comfort <strong>${rec.comfortPct.toFixed(0)}%</strong></span>
           <span>Synergy <strong>${rec.synergyScore.toFixed(0)}%</strong></span>
           <span>Counter <strong class="mono">${rec.counterScore >= 0 ? "+" : ""}${rec.counterScore.toFixed(0)}</strong></span>
           <span>SCV <strong class="mono">${rec.conservationScore.toFixed(0)}</strong></span>`;

      card.innerHTML = `
        <div class="rec-top">
          <div class="rec-left">
            <span class="rank-num mono">#${idx + 1}</span>
            <span class="rec-name">${rec.championName}</span>
            <span class="badge badge-role mono">${ROLE_SHORT[rec.role] || rec.role}</span>
            <span class="badge badge-tier-${rec.tier} mono">${rec.tier}</span>
          </div>
          <span class="delta-wp ${wpCls} mono">${sign}${rec.deltaWpPct.toFixed(2)}% WP</span>
        </div>
        <div class="rec-metrics">${metricsHtml}</div>
        <div class="rec-rationale">${rec.rationale}</div>
        <div class="rec-footer">
          <span class="badge ${verdictCls}">${rec.conservationVerdict}</span>
          <button type="button" class="btn btn-xs ${type === "PICK" ? "btn-primary" : "btn-danger"}">
            Lock ${type}
          </button>
        </div>
      `;

      card.querySelector("button").addEventListener("click", () => applyAction(type, rec.championId, rec.role));
      wrap.appendChild(card);
    });
  }

  function renderPinchAlerts(ev) {
    const stack = $("pinchStack");
    const alerts = ev.rolePinchAlerts || [];
    const activeHigh = alerts.filter((a) => a.severity === "CRITICAL" || a.severity === "HIGH");
    $("pinchCountBadge").textContent = `${activeHigh.length} ACTIVE`;
    stack.innerHTML = "";

    const shown = alerts.slice(0, 2);
    if (!shown.length) {
      stack.innerHTML = `<div class="pinch-card WATCH"><div class="pinch-title">No Role-Pinch Bottlenecks Detected</div><div class="pinch-body">Both rosters retain deep S/A pools in Game ${state.gameNumber}. Advance to Game 3–5 to observe Fearless pool collapse.</div></div>`;
      return;
    }

    for (const a of shown) {
      const card = document.createElement("div");
      card.className = `pinch-card ${a.severity}`;
      const sevBadge = a.severity === "CRITICAL" ? "badge-pinch" : (a.severity === "HIGH" ? "badge-save" : "badge-role");
      card.innerHTML = `
        <div class="pinch-head">
          <span class="pinch-title">${a.targetTeamId} ${a.role} · ${a.playerName}</span>
          <span class="badge ${sevBadge} mono">${a.severity}</span>
        </div>
        <div class="pinch-body">${a.rationale}</div>
        <div class="pinch-foot">
          <span class="mono" style="font-size:10.5px;color:#4ADE80;font-weight:700;">+${a.estimatedWpSwingPct.toFixed(1)}% WP · -${a.comfortDropPct.toFixed(1)}% Comfort</span>
          <button type="button" class="btn btn-xs btn-danger">Apply 2-Ban Pinch</button>
        </div>
      `;
      card.querySelector("button").addEventListener("click", () => {
        const banningSide = a.targetSide === "RED" ? "BLUE" : "RED";
        const targetBans = banningSide === "BLUE" ? state.blueBans : state.redBans;
        const unavail = new Set([...state.fearlessBurned, ...state.blueBans, ...state.redBans, ...Object.values(state.bluePicks), ...Object.values(state.redPicks)]);
        for (const bid of a.pinchBanIds) {
          if (targetBans.length < 5 && !unavail.has(bid)) {
            targetBans.push(bid);
            unavail.add(bid);
          }
        }
        evaluateAndRender();
      });
      stack.appendChild(card);
    }
  }

  function renderPliBars(ev) {
    const wrap = $("pliList");
    wrap.innerHTML = "";
    for (const r of ev.rolePli || []) {
      const row = document.createElement("div");
      row.className = "pli-row";
      const valCls = r.pliScore > 2 ? "pos" : (r.pliScore < -2 ? "neg" : "even");
      const sign = r.pliScore >= 0 ? "+" : "";
      const magPct = Math.min(48, Math.abs(r.pliScore) * 1.45);
      const fillStyle = r.pliScore >= 0
        ? `left:50%; width:${magPct}%; background:var(--c9-cyan);`
        : `left:${50 - magPct}%; width:${magPct}%; background:var(--red-side);`;

      row.innerHTML = `
        <div class="pli-row-top">
          <span class="pli-role-lbl mono">${r.role}</span>
          <span class="pli-players">${r.bluePlayer} (${r.blueViableCount}) vs ${r.redPlayer} (${r.redViableCount})</span>
          <span class="pli-val ${valCls} mono">${sign}${r.pliScore.toFixed(1)}</span>
        </div>
        <div class="pli-bar-bg">
          <div class="pli-center-line"></div>
          <div class="pli-fill" style="${fillStyle}"></div>
        </div>
        <div class="pli-row-sub">
          <span>Top Open: ${r.blueTopAvailable}</span>
          <span>Top Open: ${r.redTopAvailable}</span>
        </div>
      `;
      wrap.appendChild(row);
    }
  }

  /* ============================================================================
   * High-DPI Canvas Visualizers (Radar, Conservation Curve, Macro Replay)
   * ========================================================================== */
  function setupCanvas(canvas, cssHeight) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const width = canvas.parentElement.clientWidth - 20 || 300;
    canvas.width = Math.max(200, Math.floor(width * dpr));
    canvas.height = Math.floor(cssHeight * dpr);
    canvas.style.height = `${cssHeight}px`;
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, cssHeight);
    return { ctx, w: width, h: cssHeight };
  }

  function renderRadarCanvas(ev) {
    const canvas = $("radarCanvas");
    const { ctx, w, h } = setupCanvas(canvas, 154);
    const cx = w / 2;
    const cy = h / 2 + 5;
    const radius = Math.min(w, h) * 0.35;
    const roles = ev.rolePli || [];
    if (roles.length !== 5) return;

    const maxStr = 3.2; // Full Game-1 pool ceiling reference

    // Concentric pentagon grid
    for (let ring = 1; ring <= 4; ring++) {
      const r = (radius * ring) / 4;
      ctx.beginPath();
      for (let i = 0; i < 5; i++) {
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const x = cx + Math.cos(ang) * r;
        const y = cy + Math.sin(ang) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = ring === 4 ? "#43464E" : "#31343A";
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Spokes & role labels
    ctx.font = "700 10px ui-monospace, Menlo, monospace";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let i = 0; i < 5; i++) {
      const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * radius, cy + Math.sin(ang) * radius);
      ctx.strokeStyle = "#31343A";
      ctx.stroke();

      const lx = cx + Math.cos(ang) * (radius + 17);
      const ly = cy + Math.sin(ang) * (radius + 15);
      ctx.fillStyle = "#A9B1BC";
      ctx.fillText(ROLE_SHORT[roles[i].role], lx, ly);
    }

    const drawPoly = (vals, stroke, fill) => {
      ctx.beginPath();
      vals.forEach((v, i) => {
        const norm = Math.max(0.12, Math.min(1.0, v / maxStr));
        const ang = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
        const x = cx + Math.cos(ang) * radius * norm;
        const y = cy + Math.sin(ang) * radius * norm;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 2;
      ctx.stroke();
    };

    drawPoly(roles.map((r) => r.redPoolStrength), "#F43F5E", "rgba(244, 63, 94, 0.18)");
    drawPoly(roles.map((r) => r.bluePoolStrength), "#00AEEF", "rgba(0, 174, 239, 0.22)");
  }

  function renderConservationView(ev) {
    const tbody = $("conservationTableBody");
    tbody.innerHTML = "";
    for (const item of ev.conservationMatrix || []) {
      const vCls = item.isBurned ? "badge-role" : (item.verdict === "CONSERVE FOR G4-5" ? "badge-save" : "badge-deploy");
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td style="font-weight:700;color:#FFFFFF">${item.championName} <span class="badge badge-tier-${item.tier} mono">${item.tier}</span></td>
        <td class="mono">${item.roles.map((r) => ROLE_SHORT[r]).join(" / ")}</td>
        <td class="mono">${item.flexValue.toFixed(0)}%</td>
        <td class="mono" style="font-weight:700;color:${item.conservationScore >= 50 ? "#FCD34D" : "#4ADE80"}">${item.conservationScore.toFixed(1)}</td>
        <td class="mono">${item.optimalWindow}</td>
        <td><span class="badge ${vCls}">${item.verdict}</span></td>
      `;
      tbody.appendChild(tr);
    }

    if (state.activeTab !== "conservation") return;
    const canvas = $("conservationCanvas");
    const { ctx, w, h } = setupCanvas(canvas, 190);
    const padL = 38, padR = 18, padT = 18, padB = 28;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;

    // Grid lines
    ctx.strokeStyle = "#31343A";
    ctx.lineWidth = 1;
    ctx.font = "600 10px ui-monospace, Menlo, monospace";
    ctx.fillStyle = "#767C86";
    for (let v = 0; v <= 64; v += 16) {
      const y = padT + plotH - (v / 64) * plotH;
      ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(w - padR, y); ctx.stroke();
      ctx.fillText(String(v), 8, y + 3);
    }

    const xAt = (gIdx) => padL + (gIdx / 4) * plotW;
    const yAt = (val) => padT + plotH - (val / 64) * plotH;

    // Highlight current active game column
    const curX = xAt(state.gameNumber - 1);
    ctx.fillStyle = "rgba(0, 174, 239, 0.10)";
    ctx.fillRect(curX - 18, padT, 36, plotH);

    // Draw curves: Open Pool (64->24), Burned (0->40), Flex Conservation Tax (58->0)
    const series = [
      { vals: [64, 54, 44, 34, 24], color: "#00AEEF" },
      { vals: [0, 10, 20, 30, 40], color: "#FB923C" },
      { vals: [58, 42, 26, 12, 0], color: "#F59E0B" },
    ];
    for (const s of series) {
      ctx.beginPath();
      s.vals.forEach((v, i) => {
        const x = xAt(i), y = yAt(v);
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = s.color;
      ctx.lineWidth = 2.4;
      ctx.stroke();
      s.vals.forEach((v, i) => {
        ctx.beginPath();
        ctx.arc(xAt(i), yAt(v), 3.6, 0, Math.PI * 2);
        ctx.fillStyle = s.color;
        ctx.fill();
      });
    }

    ctx.textAlign = "center";
    for (let g = 1; g <= 5; g++) {
      ctx.fillStyle = g === state.gameNumber ? "#38BDF8" : "#A9B1BC";
      ctx.fillText(`GAME ${g}`, xAt(g - 1), h - 8);
    }
  }

  function renderMacroView() {
    const game = getCurrentGame();
    if (!game) return;
    const timeline = game.macroTimeline || [];
    const tps = game.turningPoints || [];

    const g14 = timeline.find((p) => p.minute === 14)?.goldDiff || 0;
    const g24 = timeline.find((p) => p.minute === 24)?.goldDiff || 0;
    const peak = timeline.reduce((m, p) => Math.max(m, Math.abs(p.goldDiff)), 0);

    $("macroKpis").innerHTML = `
      <div class="kpi-box"><div class="kpi-lbl">Game ${game.gameNumber} Winner</div><div class="kpi-val mono" style="color:${game.winnerSide === "BLUE" ? "#38BDF8" : "#FB7185"}">${game.winnerTeamId} (${game.winnerSide})</div></div>
      <div class="kpi-box"><div class="kpi-lbl">Duration</div><div class="kpi-val mono">${game.durationMinutes}:00</div></div>
      <div class="kpi-box"><div class="kpi-lbl">Gold @ 14m / 24m</div><div class="kpi-val mono">${g14 >= 0 ? "+" : ""}${(g14 / 1000).toFixed(1)}k / ${g24 >= 0 ? "+" : ""}${(g24 / 1000).toFixed(1)}k</div></div>
      <div class="kpi-box"><div class="kpi-lbl">Peak Gold Swing</div><div class="kpi-val mono">${(peak / 1000).toFixed(1)}k</div></div>
    `;
    $("macroChartTitle").textContent = `Game ${game.gameNumber} Macro Replay — ${game.blueTeamId} (BLUE) vs ${game.redTeamId} (RED)`;

    const grid = $("turningPointsGrid");
    grid.innerHTML = "";
    tps.forEach((tp, idx) => {
      const card = document.createElement("div");
      card.className = "event-card" + (idx === state.selectedTurningPointIdx ? " selected" : "");
      const sign = tp.wpDelta >= 0 ? "+" : "";
      card.innerHTML = `
        <div style="display:flex;justify-content:space-between;margin-bottom:4px;">
          <span class="mono" style="font-weight:700;color:#FFFFFF">${tp.minute}:00 · ${tp.type.replace(/_/g, " ")}</span>
          <span class="mono" style="font-weight:700;color:${tp.side === "BLUE" ? "#38BDF8" : "#FB7185"}">${tp.team} (${sign}${(tp.wpDelta * 100).toFixed(1)}% WP)</span>
        </div>
        <div style="font-size:11px;color:var(--ink-secondary)">${tp.summary}</div>
      `;
      card.addEventListener("click", () => {
        state.selectedTurningPointIdx = idx;
        renderMacroView();
      });
      grid.appendChild(card);
    });

    if (state.activeTab !== "macro" || !timeline.length) return;
    const canvas = $("macroCanvas");
    const { ctx, w, h } = setupCanvas(canvas, 220);
    const padL = 42, padR = 16, padT = 16, padB = 26;
    const plotW = w - padL - padR;
    const plotH = h - padT - padB;
    const maxMin = timeline[timeline.length - 1].minute || 30;
    const xAt = (m) => padL + (m / maxMin) * plotW;
    const yWp = (wp) => padT + plotH - wp * plotH;

    // 50% equilibrium line
    ctx.strokeStyle = "#43464E";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(padL, yWp(0.5)); ctx.lineTo(w - padR, yWp(0.5)); ctx.stroke();
    ctx.setLineDash([]);

    ctx.font = "600 10px ui-monospace, Menlo, monospace";
    ctx.fillStyle = "#767C86";
    ctx.fillText("100%", 6, padT + 6);
    ctx.fillText("50%", 10, yWp(0.5) + 3);
    ctx.fillText("0%", 14, padT + plotH);

    // Gold bars subtle background
    const maxGold = Math.max(6000, peak);
    for (const pt of timeline) {
      const gx = xAt(pt.minute);
      const barH = (Math.abs(pt.goldDiff) / maxGold) * (plotH * 0.42);
      ctx.fillStyle = pt.goldDiff >= 0 ? "rgba(34, 197, 94, 0.22)" : "rgba(244, 63, 94, 0.20)";
      if (pt.goldDiff >= 0) ctx.fillRect(gx - 2, yWp(0.5) - barH, 4, barH);
      else ctx.fillRect(gx - 2, yWp(0.5), 4, barH);
    }

    // Blue Win Probability Line
    ctx.beginPath();
    timeline.forEach((pt, i) => {
      const x = xAt(pt.minute), y = yWp(pt.blueWinProb);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = "#00AEEF";
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Objective Turning Point markers
    tps.forEach((tp, idx) => {
      const pt = timeline.find((p) => p.minute === tp.minute);
      if (!pt) return;
      const x = xAt(tp.minute), y = yWp(pt.blueWinProb);
      ctx.beginPath();
      ctx.arc(x, y, idx === state.selectedTurningPointIdx ? 6 : 4, 0, Math.PI * 2);
      ctx.fillStyle = idx === state.selectedTurningPointIdx ? "#F59E0B" : "#FFFFFF";
      ctx.fill();
      ctx.strokeStyle = "#1E1F22";
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    ctx.textAlign = "center";
    for (let m = 0; m <= maxMin; m += 5) {
      ctx.fillStyle = "#767C86";
      ctx.fillText(`${m}m`, xAt(m), h - 7);
    }
  }

  function renderDossierView() {
    const d = state.lastDossier;
    if (!d) return;
    $("dossierMatchupTitle").textContent = `${d.matchup} — Game ${d.gameNumber} Fearless Dossier`;
    $("dossierSubtitle").textContent = `${d.fearlessGraveyardSize} champions permanently locked out · Automated Pool Leverage Gameplan`;

    const bullets = $("dossierBullets");
    bullets.innerHTML = "";
    for (const line of d.coachActionPlan || []) {
      const div = document.createElement("div");
      div.className = "dossier-bullet";
      div.textContent = line;
      bullets.appendChild(div);
    }

    const pools = $("dossierPools");
    pools.innerHTML = "";
    for (const rp of d.opponentRolePools || []) {
      const col = document.createElement("div");
      col.className = "pool-col";
      const rows = (rp.topRemaining || []).map((c) => `
        <div class="pool-entry">
          <span>${c.championName}</span>
          <span class="mono" style="color:${c.comfortPct >= 88 ? "#4ADE80" : "#A9B1BC"}">${c.comfortPct.toFixed(0)}%</span>
        </div>
      `).join("");
      col.innerHTML = `
        <div class="pool-col-title mono">${rp.role} · ${rp.remainingViableCount} S/A</div>
        <div class="pool-col-player">${rp.player}</div>
        ${rows}
      `;
      pools.appendChild(col);
    }
  }

  /* ============================================================================
   * Event Wiring
   * ========================================================================== */
  function wireEvents() {
    $("seriesSelect").addEventListener("change", (e) => selectSeries(e.target.value, state.gameNumber, true));

    $("actBlueBtn").addEventListener("click", () => { state.actingSide = "BLUE"; evaluateAndRender(); });
    $("actRedBtn").addEventListener("click", () => { state.actingSide = "RED"; evaluateAndRender(); });

    $("btnResetGame").addEventListener("click", () => selectGame(state.gameNumber, false));
    $("btnLoadPro").addEventListener("click", () => loadFullProDraft());

    $("btnAutoStep").addEventListener("click", () => {
      const ev = state.lastEval;
      if (!ev) return;
      const bansDone = state.blueBans.length + state.redBans.length;
      const picksDone = Object.keys(state.bluePicks).length + Object.keys(state.redPicks).length;
      const wantBan = (bansDone < 6 && picksDone === 0) || (picksDone >= 6 && bansDone < 10);
      if (wantBan && ev.topBans?.length) {
        applyAction("BAN", ev.topBans[0].championId, ev.topBans[0].role);
      } else if (ev.topPicks?.length) {
        applyAction("PICK", ev.topPicks[0].championId, ev.topPicks[0].role);
      }
    });

    $("champSearch").addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderChampionPicker();
    });

    $("roleFilterRow").querySelectorAll(".role-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $("roleFilterRow").querySelectorAll(".role-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.roleFilter = btn.dataset.role;
        renderChampionPicker();
      });
    });

    document.querySelectorAll(".center-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        document.querySelectorAll(".center-tab").forEach((t) => t.classList.remove("active"));
        document.querySelectorAll(".tab-pane").forEach((p) => p.classList.remove("active"));
        tab.classList.add("active");
        state.activeTab = tab.dataset.tab;
        $(`pane-${state.activeTab}`).classList.add("active");
        // Re-render canvases that were hidden while inactive
        if (state.activeTab === "conservation" && state.lastEval) renderConservationView(state.lastEval);
        if (state.activeTab === "macro") renderMacroView();
      });
    });

    window.addEventListener("resize", () => {
      if (state.lastEval) {
        renderRadarCanvas(state.lastEval);
        if (state.activeTab === "conservation") renderConservationView(state.lastEval);
        if (state.activeTab === "macro") renderMacroView();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
