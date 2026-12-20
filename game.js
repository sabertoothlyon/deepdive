(() => {
'use strict';
const $ = id => document.getElementById(id);
const BANK = window.QUESTION_BANK || [];
const PER_DIVE = 7, START_AIR = 3, MAX_FT = 36000;
const FT_M = 0.3048, FT_FM = 6;

/* ---------- ocean model ---------- */
const ZONES = [
  { name: 'Sunlight Zone', to: 660,    px: 1000, col: [40, 150, 205] },
  { name: 'Twilight Zone', to: 3300,   px: 1200, col: [14, 68, 128] },
  { name: 'Midnight Zone', to: 13100,  px: 1400, col: [6, 26, 62] },
  { name: 'Abyssal Zone',  to: 19700,  px: 1300, col: [3, 11, 30] },
  { name: 'Hadal Zone',    to: MAX_FT, px: 1500, col: [1, 4, 12] }
];
const SURFACE_COL = [84, 196, 228], SURFACE_Y = 300;
let cumPx = 0, prevTo = 0;
ZONES.forEach(z => { z.from = prevTo; z.pxFrom = cumPx; cumPx += z.px; prevTo = z.to; });

const pxAt = ft => {
  ft = Math.max(0, Math.min(MAX_FT, ft));
  for (const z of ZONES) if (ft <= z.to) return z.pxFrom + (ft - z.from) / (z.to - z.from) * z.px;
  return cumPx;
};
const ftAtWorldY = y => {
  const p = y - SURFACE_Y; if (p <= 0) return 0;
  for (const z of ZONES) if (p <= z.pxFrom + z.px) return z.from + (p - z.pxFrom) / z.px * (z.to - z.from);
  return MAX_FT;
};
const zoneIdx = ft => { const i = ZONES.findIndex(z => ft <= z.to); return i < 0 ? ZONES.length - 1 : i; };
const colAt = ft => {
  const i = zoneIdx(ft), z = ZONES[i], a = i ? ZONES[i - 1].col : SURFACE_COL;
  const t = (ft - z.from) / (z.to - z.from);
  return a.map((v, k) => Math.round(v + (z.col[k] - v) * t));
};
const rgb = c => `rgb(${c[0]},${c[1]},${c[2]})`;
const stepFt = tier => Math.round(5143 * Math.pow(tier / 10, 1.7));

/* encounter odds by zone index: [treasure, wreck, monster] */
const ODDS = [[0, 0, 0], [.08, .04, .03], [.14, .09, .08], [.20, .15, .16], [.26, .20, .26]];
const TREASURE = ['a chest of gold doubloons', 'a pearl hoard', 'an ancient amphora full of coins', 'a jeweled idol'];
const WRECKS = ['a Spanish galleon', 'a WWII freighter', 'a Viking longship', 'a ghost steamer'];
const MONSTERS = ['a giant squid', 'the Kraken', 'a colossal anglerfish', 'a sea serpent'];
const BONUS = { treasure: 1500, wreck: 2500, monster: 3000 };

/* ---------- helpers ---------- */
const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[\u02bb'\u2019`]/g, '').replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim().replace(/^(the|a|an) /, '');
const lev = (a, b) => {
  const m = a.length, n = b.length; if (!m) return n; if (!n) return m;
  let p = Array.from({ length: n + 1 }, (_, j) => j);
  for (let i = 1; i <= m; i++) {
    const c = [i];
    for (let j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    p = c;
  }
  return p[n];
};
const hashStr = s => { let h = 1779033703 ^ s.length; for (let i = 0; i < s.length; i++) { h = Math.imul(h ^ s.charCodeAt(i), 3432918353); h = h << 13 | h >>> 19; } return h >>> 0; };
const mulberry = a => () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const shuffle = (arr, rnd) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const fmt = n => Math.round(n).toLocaleString('en-US');
const pick = (arr, rnd = Math.random) => arr[Math.floor(rnd() * arr.length)];
const todayKey = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };

function prepare(q) {
  if (q.idx) return q;
  q.idx = new Map();
  for (const t of Object.keys(q.a)) for (const item of q.a[t].split('|')) {
    const names = item.split('/');
    names.forEach(nm => { const k = norm(nm); if (k && !q.idx.has(k)) q.idx.set(k, { tier: +t, name: names[0].trim() }); });
  }
  return q;
}

/* ---------- answer evaluation ---------- */
const VIEW_TIERS = [[300000, 1], [150000, 2], [60000, 3], [25000, 4], [10000, 5], [4000, 6], [1500, 7], [600, 8], [200, 9]];
const tierFromViews = v => { for (const [min, t] of VIEW_TIERS) if (v >= min) return t; return 10; };
const ymd = d => `${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, '0')}0100`;

async function jget(url) { const r = await fetch(url); if (!r.ok) { const e = new Error('http ' + r.status); e.status = r.status; throw e; } return r.json(); }

async function wikiCheck(raw, q) {
  const n = norm(raw);
  const os = await jget(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(raw)}&limit=3&namespace=0&format=json&origin=*`);
  const titles = os[1] || [];
  const title = titles.find(t => { const k = norm(t.replace(/\(.*?\)/g, '')); return k === n || k.startsWith(n + ' ') || (n.length > 5 && lev(k, n) <= 2); });
  if (!title) return { ok: false, reason: 'Sonar returned nothing. No such contact in the database.' };
  const sum = await jget(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
  if (sum.type === 'disambiguation') return { ok: false, reason: 'Too vague. Sonar sees a dozen things. Be specific.' };
  const hay = ((sum.description || '') + ' ' + (sum.extract || '')).toLowerCase();
  if (!q.wiki.some(k => hay.includes(k))) return { ok: false, reason: `Contact "${sum.title}" exists but does not match the question.` };
  if (q.needs) {
    const src = await jget(`https://en.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=content&rvslots=main&titles=${encodeURIComponent(title)}&format=json&formatversion=2&origin=*`);
    const txt = src.query.pages[0].revisions[0].slots.main.content || '';
    if (!txt.includes(q.needs)) return { ok: false, reason: `"${sum.title}" does not check out against the requirement.` };
  }
  let views = 0;
  try {
    const now = new Date(), end = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1));
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 12, 1));
    const pv = await jget(`https://wikimedia.org/api/rest_v1/metrics/pageviews/per-article/en.wikipedia/all-access/user/${encodeURIComponent(sum.titles && sum.titles.canonical ? sum.titles.canonical : title.replace(/ /g, '_'))}/monthly/${ymd(start)}/${ymd(end)}`);
    const items = pv.items || [];
    views = items.length ? items.reduce((s, i) => s + i.views, 0) / items.length : 0;
  } catch (e) { views = 0; }
  return { ok: true, tier: tierFromViews(views), name: sum.title, src: 'wiki' };
}

async function evaluate(raw, q) {
  const n = norm(raw);
  if (!n) return { ok: false, reason: 'Empty transmission.' };
  let hit = q.idx.get(n);
  if (!hit && n.length > 4) {
    const tol = n.length > 9 ? 2 : 1;
    for (const [k, v] of q.idx) if (Math.abs(k.length - n.length) <= tol && lev(k, n) <= tol) { hit = v; break; }
  }
  if (hit) return { ok: true, tier: hit.tier, name: hit.name, src: 'archive' };
  try { return await wikiCheck(raw, q); }
  catch (e) { return { ok: false, net: true, reason: 'Sonar is offline, so unlisted answers cannot be verified. Check your connection or try a classic.' }; }
}

/* ---------- game state ---------- */
const G = {
  phase: 'idle', mode: 'daily', seedLabel: '', qs: [], qi: 0, air: START_AIR, used: new Set(),
  depth: 0, shown: 0, score: 0, log: [], events: [], busy: false, ev: null, intro: 0
};

const el = {
  cv: $('sea'), hud: $('hud'), start: $('start'), play: $('play'), end: $('end'), banner: $('banner'),
  ft: $('hdFt'), m: $('hdM'), fm: $('hdFm'), zone: $('hdZone'), air: $('hdAir'), qn: $('hdQ'), odds: $('hdOdds'),
  qtext: $('qtext'), input: $('answer'), go: $('goBtn'), skip: $('skipBtn'), msg: $('msg'), best: $('bestLine')
};

/* ---------- UI ---------- */
function show(which) { ['start', 'play', 'end'].forEach(k => el[k].hidden = k !== which); }
function setMsg(t, bad) { el.msg.textContent = t || ''; el.msg.className = bad ? 'bad' : ''; }
function updateHud() {
  const d = G.shown;
  el.ft.textContent = fmt(d); el.m.textContent = fmt(d * FT_M); el.fm.textContent = fmt(d / FT_FM);
  const zi = zoneIdx(d); el.zone.textContent = ZONES[zi].name;
  const o = ODDS[zi];
  el.odds.textContent = zi === 0 ? 'Loot odds here: 0%' : `Odds per descent: 💰 ${Math.round(o[0] * 100)}%  🚢 ${Math.round(o[1] * 100)}%  🐙 ${Math.round(o[2] * 100)}%`;
}
function updateStatic() {
  el.air.textContent = '🫧'.repeat(G.air) + '·'.repeat(START_AIR - G.air);
  el.qn.textContent = `Q ${Math.min(G.qi + 1, PER_DIVE)}/${PER_DIVE}`;
}
function banner(text, kind) {
  el.banner.textContent = text; el.banner.className = 'show ' + (kind || '');
  return sleep(2800).then(() => { el.banner.className = ''; });
}

function buildQuestions(seedStr) {
  const rnd = mulberry(hashStr(seedStr));
  return shuffle(BANK, rnd).slice(0, PER_DIVE).map(prepare);
}

async function startDive(mode) {
  G.mode = mode;
  G.seedLabel = mode === 'daily' ? todayKey() : 'random-' + Math.random().toString(36).slice(2, 8);
  G.qs = buildQuestions(G.seedLabel);
  Object.assign(G, { qi: 0, air: START_AIR, used: new Set(), depth: 0, shown: 0, score: 0, log: [], events: [], busy: false, ev: null, phase: 'intro', intro: 0 });
  el.hud.hidden = false; show('none'); setMsg('');
  updateHud(); updateStatic();
  const t0 = performance.now();
  await new Promise(res => { const tick = () => { G.intro = Math.min(1, (performance.now() - t0) / 2200); if (G.intro < 1) requestAnimationFrame(tick); else res(); }; tick(); });
  G.phase = 'play';
  nextQuestion();
}

function nextQuestion() {
  if (G.qi >= PER_DIVE || G.air <= 0) return endDive();
  updateStatic();
  el.qtext.textContent = G.qs[G.qi].q;
  el.input.value = ''; setMsg(''); show('play');
  el.go.disabled = el.skip.disabled = false;
  setTimeout(() => el.input.focus({ preventScroll: true }), 50);
}

function loseAir(why) {
  G.air--; updateStatic();
  if (G.air <= 0) { setMsg(why + ' Oxygen depleted. Surfacing.', true); el.go.disabled = el.skip.disabled = true; setTimeout(endDive, 1800); return true; }
  setMsg(why + ` Oxygen left: ${G.air}.`, true); return false;
}

async function submit() {
  if (G.busy || G.phase !== 'play') return;
  const raw = el.input.value.trim(); if (!raw) return;
  G.busy = true; el.go.disabled = el.skip.disabled = true; setMsg('Sonar pinging...');
  const q = G.qs[G.qi];
  const r = await evaluate(raw, q);
  G.busy = false;
  if (!r.ok) {
    el.go.disabled = el.skip.disabled = false;
    if (r.net) { setMsg(r.reason, true); return; }
    loseAir(r.reason); return;
  }
  const key = norm(r.name);
  if (G.used.has(key)) { el.go.disabled = el.skip.disabled = false; loseAir('Already used that one. Dead air.'); return; }
  G.used.add(key);
  await descend(r);
}

function skip() {
  if (G.busy || G.phase !== 'play') return;
  G.log.push({ name: null, tier: 0 }); G.qi++;
  if (!loseAir('Question skipped, air burned.')) setTimeout(nextQuestion, 600);
}

async function descend(r) {
  G.phase = 'descending'; show('none');
  const gain = stepFt(r.tier);
  G.depth = Math.min(MAX_FT, G.depth + gain);
  G.log.push({ name: r.name, tier: r.tier });
  await banner(`${r.name}: depth rating ${r.tier}/10, +${fmt(gain)} ft`, r.tier >= 7 ? 'gold' : '');
  await waitFor(() => Math.abs(G.shown - G.depth) < 60, 6000);
  const zi = zoneIdx(G.depth), o = ODDS[zi], roll = Math.random();
  let ev = null;
  if (roll < o[2]) ev = { type: 'monster', text: pick(MONSTERS) };
  else if (roll < o[2] + o[1]) ev = { type: 'wreck', text: pick(WRECKS) };
  else if (roll < o[2] + o[1] + o[0]) ev = { type: 'treasure', text: pick(TREASURE) };
  if (ev) {
    G.events.push(ev.type); G.score += BONUS[ev.type]; G.ev = { ...ev, t0: performance.now() };
    const msg = ev.type === 'monster' ? `SEA MONSTER! You spot ${ev.text} and live to tell it. +${fmt(BONUS.monster)}`
      : ev.type === 'wreck' ? `SHIPWRECK! You find the remains of ${ev.text}. +${fmt(BONUS.wreck)}`
      : `TREASURE! You uncover ${ev.text}. +${fmt(BONUS.treasure)}`;
    await banner(msg, ev.type);
    G.ev = null;
  }
  G.qi++; G.phase = 'play'; nextQuestion();
}

function waitFor(fn, max) { return new Promise(res => { const t0 = performance.now(); (function chk() { if (fn() || performance.now() - t0 > max) res(); else setTimeout(chk, 60); })(); }); }

/* ---------- end screen & sharing ---------- */
const RANKS = [[0, 'Pool Floaty Enthusiast'], [660, 'Snorkel Tourist'], [3300, 'Scuba Regular'], [13100, 'Deep Diver'], [19700, 'Abyssal Explorer'], [30000, 'Challenger Legend']];
const rankFor = d => RANKS.filter(r => d >= r[0]).pop()[1];
const totalScore = () => Math.round(G.depth + G.score);

function glyphs() {
  const g = G.log.map(l => !l.name ? '🟥' : l.tier <= 3 ? '🟦' : l.tier <= 6 ? '🟪' : '⬛').join('');
  const ev = [...new Set(G.events)].map(e => ({ treasure: '💰', wreck: '🚢', monster: '🐙' }[e])).join('');
  return g + (ev ? ' ' + ev : '');
}
function shareText() {
  const label = G.mode === 'daily' ? `Daily Dive ${G.seedLabel}` : 'Random Dive';
  return `🤿 Deep Dive ${label}\n${fmt(G.depth)} ft / ${fmt(G.depth * FT_M)} m / ${fmt(G.depth / FT_FM)} fathoms\n${ZONES[zoneIdx(G.depth)].name} - ${rankFor(G.depth)}\n${glyphs()}\nScore ${fmt(totalScore())}\nHow deep can you go?`;
}

function endDive() {
  G.phase = 'end'; el.hud.hidden = true;
  const best = Math.max(+localStorage.getItem('dd_best') || 0, totalScore());
  try { localStorage.setItem('dd_best', best); } catch (e) {}
  $('endDepth').textContent = fmt(G.depth) + ' ft';
  $('endAlt').textContent = `${fmt(G.depth * FT_M)} m  |  ${fmt(G.depth / FT_FM)} fathoms`;
  $('endZone').textContent = `${ZONES[zoneIdx(G.depth)].name} - ${rankFor(G.depth)}`;
  $('endGlyphs').textContent = glyphs();
  $('endScore').textContent = `Score ${fmt(totalScore())}  (best ${fmt(best)})`;
  $('endLog').innerHTML = G.log.map((l, i) => `<li><span>${G.qs[i] ? G.qs[i].q : ''}</span><b>${l.name ? l.name + ' (' + l.tier + ')' : 'skipped / out of air'}</b></li>`).join('');
  $('shareStatus').textContent = '';
  show('end');
}

function cardCanvas() {
  const c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
  const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 1350);
  g.addColorStop(0, rgb(SURFACE_COL)); g.addColorStop(.35, rgb(colAt(Math.min(G.depth, 3300))));
  g.addColorStop(1, rgb(colAt(G.depth)));
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.fillStyle = 'rgba(255,255,255,.85)'; x.textAlign = 'center';
  x.font = 'bold 72px system-ui, sans-serif'; x.fillText('🤿 DEEP DIVE', 540, 150);
  x.font = '36px system-ui, sans-serif'; x.fillText(G.mode === 'daily' ? 'Daily Dive ' + G.seedLabel : 'Random Dive', 540, 210);
  x.fillStyle = '#fff'; x.font = 'bold 190px system-ui, sans-serif'; x.fillText(fmt(G.depth), 540, 560);
  x.font = 'bold 60px system-ui, sans-serif'; x.fillText('FEET DOWN', 540, 640);
  x.font = '44px system-ui, sans-serif'; x.fillText(`${fmt(G.depth * FT_M)} m  |  ${fmt(G.depth / FT_FM)} fathoms`, 540, 720);
  x.fillStyle = '#ffd166'; x.font = 'bold 56px system-ui, sans-serif'; x.fillText(ZONES[zoneIdx(G.depth)].name, 540, 850);
  x.fillStyle = '#fff'; x.font = '44px system-ui, sans-serif'; x.fillText(rankFor(G.depth), 540, 920);
  x.font = '64px system-ui, sans-serif'; x.fillText(glyphs(), 540, 1040);
  x.font = 'bold 56px system-ui, sans-serif'; x.fillText('Score ' + fmt(totalScore()), 540, 1140);
  x.fillStyle = 'rgba(255,255,255,.7)'; x.font = '34px system-ui, sans-serif'; x.fillText(location.host || 'Deep Dive', 540, 1270);
  return c;
}
const cardBlob = () => new Promise(res => cardCanvas().toBlob(res, 'image/png'));

async function doShare() {
  const text = shareText(), url = location.href.split('#')[0];
  try {
    const blob = await cardBlob(), file = new File([blob], 'deep-dive.png', { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ text, url, files: [file] }); return; }
    if (navigator.share) { await navigator.share({ text, url }); return; }
  } catch (e) { if (e && e.name === 'AbortError') return; }
  await doCopy();
}
async function doCopy() {
  const text = shareText() + '\n' + location.href.split('#')[0];
  try { await navigator.clipboard.writeText(text); $('shareStatus').textContent = 'Copied to clipboard.'; }
  catch (e) { window.prompt('Copy your result:', text); }
}
async function doImage() {
  const blob = await cardBlob(), a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = 'deep-dive.png'; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

/* ---------- rendering ---------- */
const ctx = el.cv.getContext('2d');
let W = 0, H = 0, DPR = 1;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1); W = innerWidth; H = innerHeight;
  el.cv.width = W * DPR; el.cv.height = H * DPR; el.cv.style.width = W + 'px'; el.cv.style.height = H + 'px';
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
}
addEventListener('resize', resize); resize();

const snow = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), s: .5 + Math.random() * 2, p: .3 + Math.random() * .9 }));
let bubbles = [], splash = [], camY = 0, lastT = 0, vel = 0;

function drawBoat(x, y, t) {
  ctx.save(); ctx.translate(x, y + Math.sin(t * 1.4) * 3); ctx.rotate(Math.sin(t * 1.1) * .02);
  ctx.fillStyle = '#7a3b1d'; ctx.beginPath(); ctx.moveTo(-150, -30); ctx.lineTo(150, -30); ctx.lineTo(115, 28); ctx.lineTo(-115, 28); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#f1efe6'; ctx.fillRect(-60, -70, 70, 40); ctx.fillStyle = '#5a8fb3'; ctx.fillRect(-48, -62, 18, 14); ctx.fillRect(-22, -62, 18, 14);
  ctx.fillStyle = '#d94b3d'; ctx.fillRect(-60, -76, 70, 6);
  ctx.strokeStyle = '#ddd'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(90, -30); ctx.lineTo(90, -110); ctx.stroke();
  ctx.fillStyle = '#ffd166'; ctx.beginPath(); ctx.moveTo(90, -110); ctx.lineTo(125, -98); ctx.lineTo(90, -86); ctx.fill();
  ctx.restore();
}

function drawDiver(x, y, t, tilt, kick) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI + tilt);
  const k = Math.sin(t * (4 + kick * 6)) * (5 + kick * 7);
  ctx.strokeStyle = '#1b1f2a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-4, 16); ctx.lineTo(-4 + k, 40); ctx.moveTo(4, 16); ctx.lineTo(4 - k, 40); ctx.stroke();
  ctx.fillStyle = '#f5a623';
  ctx.beginPath(); ctx.moveTo(-4 + k - 7, 40); ctx.lineTo(-4 + k + 7, 40); ctx.lineTo(-4 + k, 54); ctx.fill();
  ctx.beginPath(); ctx.moveTo(4 - k - 7, 40); ctx.lineTo(4 - k + 7, 40); ctx.lineTo(4 - k, 54); ctx.fill();
  ctx.fillStyle = '#9aa5b1'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(8, -16, 8, 28, 4) : ctx.rect(8, -16, 8, 28); ctx.fill();
  ctx.fillStyle = '#1b1f2a'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(-8, -18, 16, 36, 6) : ctx.rect(-8, -18, 16, 36); ctx.fill();
  ctx.fillStyle = '#f5a623'; ctx.fillRect(-8, -18, 16, 10);
  ctx.strokeStyle = '#1b1f2a'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(-8, -12); ctx.lineTo(-17, 2 + k * .3); ctx.moveTo(8, -12); ctx.lineTo(16, 0 - k * .3); ctx.stroke();
  ctx.fillStyle = '#e8b896'; ctx.beginPath(); ctx.arc(0, -27, 8, 0, 7); ctx.fill();
  ctx.fillStyle = '#9fe3ff'; ctx.fillRect(-7, -31, 14, 7); ctx.strokeStyle = '#222'; ctx.lineWidth = 2; ctx.strokeRect(-7, -31, 14, 7);
  ctx.restore();
}

function drawEvent(ev, x, y, t) {
  const age = (performance.now() - ev.t0) / 1000, a = Math.min(1, age * 1.5);
  ctx.save(); ctx.globalAlpha = a; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const side = x > W / 2 ? -1 : 1, ex = x + side * Math.min(150, W * .28), ey = y + 190;
  const glow = ctx.createRadialGradient(ex, ey, 10, ex, ey, 140);
  glow.addColorStop(0, ev.type === 'treasure' ? 'rgba(255,214,102,.55)' : ev.type === 'wreck' ? 'rgba(160,200,255,.35)' : 'rgba(255,80,80,.35)');
  glow.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = glow; ctx.fillRect(ex - 150, ey - 150, 300, 300);
  ctx.translate(ex, ey);
  if (ev.type === 'monster') { ctx.rotate(Math.sin(t * 3) * .12); const s = 1 + Math.sin(t * 2) * .06; ctx.scale(s, s); ctx.font = '130px serif'; ctx.fillText('🦑', 0, 0); }
  else if (ev.type === 'wreck') { ctx.rotate(.5); ctx.font = '120px serif'; ctx.fillText('🚢', 0, 0); ctx.globalAlpha = a * .35; ctx.fillStyle = '#021'; ctx.fillRect(-70, -60, 140, 120); }
  else { ctx.font = '90px serif'; ctx.fillText('💰', -30, 0); ctx.font = '60px serif'; ctx.fillText('💎', 40, 10); ctx.fillText('🪙', 5, 50 + Math.sin(t * 4) * 4); }
  ctx.restore();
}

function frame(ts) {
  const t = ts / 1000, dt = Math.min(.05, (ts - lastT) / 1000 || .016); lastT = ts;
  // depth animation
  const prev = G.shown;
  G.shown += (G.depth - G.shown) * Math.min(1, dt * 1.4);
  if (Math.abs(G.depth - G.shown) < .5) G.shown = G.depth;
  vel = (G.shown - prev) / Math.max(dt, .001);
  if (!el.hud.hidden) updateHud();

  const intro = G.phase === 'intro' ? G.intro : 1;
  const bx = W / 2, boatY = SURFACE_Y - 6;
  let dx = bx, dy;
  if (G.phase === 'idle' || G.phase === 'end') { dy = SURFACE_Y - 70; dx = bx - 60; }
  else if (intro < 1) {
    const e = intro;
    dx = bx - 60 + 60 * Math.min(1, e * 1.3);
    dy = e < .55 ? SURFACE_Y - 70 - Math.sin(e / .55 * Math.PI) * 70 + (e / .55) * 70 : SURFACE_Y + 20 + (e - .55) / .45 * 60;
    if (e > .52 && e < .56 && splash.length < 5) for (let i = 0; i < 18; i++) splash.push({ x: dx, y: SURFACE_Y, vx: (Math.random() - .5) * 220, vy: -Math.random() * 260, l: 1 });
  } else dy = SURFACE_Y + 60 + pxAt(G.shown);
  const swayX = dx + (intro >= 1 ? Math.sin(t * 1.2) * 10 : 0);

  const targetCam = Math.max(0, dy - H * .4);
  camY += (targetCam - camY) * Math.min(1, dt * 3);

  // background
  const topFt = ftAtWorldY(camY), botFt = ftAtWorldY(camY + H);
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgb(colAt(topFt))); g.addColorStop(1, rgb(colAt(botFt)));
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const surfS = SURFACE_Y - camY;
  if (surfS > 0) {
    const sg = ctx.createLinearGradient(0, 0, 0, surfS);
    sg.addColorStop(0, '#ff9a5a'); sg.addColorStop(.6, '#ffd9a0'); sg.addColorStop(1, '#9fe0f5');
    ctx.fillStyle = sg; ctx.fillRect(0, 0, W, Math.min(H, surfS));
    ctx.fillStyle = 'rgba(255,240,200,.9)'; ctx.beginPath(); ctx.arc(W * .8, Math.max(60, surfS - 170) , 40, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)';
    for (let i = 0; i < 3; i++) { const cx = ((i * 330 + t * 12) % (W + 300)) - 150, cy = 70 + i * 40 - camY * .2; ctx.beginPath(); ctx.ellipse(cx, cy, 90, 20, 0, 0, 7); ctx.fill(); }
    // waves
    ctx.fillStyle = 'rgba(160,230,250,.55)'; ctx.beginPath(); ctx.moveTo(0, surfS + 10);
    for (let x = 0; x <= W; x += 20) ctx.lineTo(x, surfS + Math.sin(x * .03 + t * 2) * 4);
    ctx.lineTo(W, surfS + 14); ctx.lineTo(0, surfS + 14); ctx.fill();
    // light rays
    ctx.fillStyle = 'rgba(255,255,220,.07)';
    for (let i = 0; i < 5; i++) { const rx = W * (.1 + i * .2) + Math.sin(t * .4 + i) * 30; ctx.beginPath(); ctx.moveTo(rx, surfS); ctx.lineTo(rx + 60, surfS); ctx.lineTo(rx + 220, surfS + 700); ctx.lineTo(rx + 100, surfS + 700); ctx.fill(); }
    drawBoat(bx, boatY - camY, t);
  }
  // seabed
  const floorS = SURFACE_Y + 60 + cumPx + 120 - camY;
  if (floorS < H + 50) {
    ctx.fillStyle = '#05070c'; ctx.beginPath(); ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 30) ctx.lineTo(x, floorS + Math.sin(x * .02) * 14 + Math.sin(x * .07) * 6);
    ctx.lineTo(W, H); ctx.fill();
  }
  // marine snow
  ctx.fillStyle = 'rgba(220,240,255,.45)';
  for (const s of snow) {
    const yy = ((s.y * H * 1.4 - camY * s.p + t * 6 * s.s) % (H * 1.4) + H * 1.4) % (H * 1.4) - H * .2;
    ctx.globalAlpha = Math.min(.6, .15 + s.s * .12); ctx.fillRect(s.x * W + Math.sin(t + s.y * 9) * 6, yy, s.s, s.s);
  }
  ctx.globalAlpha = 1;
  // ambient fish silhouettes in lit zones
  if (topFt < 3500) for (let i = 0; i < 4; i++) {
    const fy = SURFACE_Y + 160 + i * 380 - camY, fx = ((t * (20 + i * 9) + i * 260) % (W + 200)) - 100;
    if (fy > -30 && fy < H + 30) { ctx.fillStyle = 'rgba(10,50,80,.35)'; ctx.beginPath(); ctx.ellipse(fx, fy, 16, 6, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(fx - 14, fy); ctx.lineTo(fx - 26, fy - 7); ctx.lineTo(fx - 26, fy + 7); ctx.fill(); }
  }
  // splash + bubbles
  splash = splash.filter(p => (p.l -= dt * 1.6) > 0);
  ctx.fillStyle = 'rgba(255,255,255,.8)';
  for (const p of splash) { p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 600 * dt; ctx.fillRect(p.x, p.y - camY, 3, 3); }
  if (G.phase !== 'idle' && G.phase !== 'end' && intro >= 1 && Math.random() < .35) bubbles.push({ x: swayX + (Math.random() - .5) * 10, y: dy - 30, r: 1.5 + Math.random() * 3, l: 1 });
  bubbles = bubbles.filter(b => (b.l -= dt * .35) > 0);
  ctx.strokeStyle = 'rgba(210,240,255,.7)'; ctx.lineWidth = 1;
  for (const b of bubbles) { b.y -= (40 + b.r * 15) * dt; b.x += Math.sin(t * 3 + b.r * 7) * .4; ctx.beginPath(); ctx.arc(b.x, b.y - camY, b.r, 0, 7); ctx.stroke(); }
  // flashlight
  const deep = Math.max(0, Math.min(1, (G.shown - 400) / 3000));
  const sy = dy - camY;
  if (deep > 0 && intro >= 1) {
    const bg = ctx.createLinearGradient(0, sy, 0, sy + 320); bg.addColorStop(0, `rgba(255,250,210,${.28 * deep})`); bg.addColorStop(1, 'rgba(255,250,210,0)');
    ctx.fillStyle = bg; ctx.beginPath(); ctx.moveTo(swayX - 8, sy + 30); ctx.lineTo(swayX + 8, sy + 30); ctx.lineTo(swayX + 120, sy + 320); ctx.lineTo(swayX - 120, sy + 320); ctx.fill();
  }
  // event creature
  if (G.ev) drawEvent(G.ev, swayX, sy, t);
  // diver
  const moving = Math.min(1, Math.abs(vel) / 800);
  drawDiver(swayX, sy, t, Math.sin(t * 1.5) * .12, moving);
  // vignette
  const vig = ctx.createRadialGradient(W / 2, sy, 60, W / 2, sy, Math.max(W, H) * .75);
  vig.addColorStop(0, 'rgba(0,0,0,0)'); vig.addColorStop(1, `rgba(0,0,0,${.15 + deep * .45})`);
  ctx.fillStyle = vig; ctx.fillRect(0, 0, W, H);
  requestAnimationFrame(frame);
}

/* ---------- wiring ---------- */
$('dailyBtn').onclick = () => startDive('daily');
$('randomBtn').onclick = () => startDive('random');
$('againBtn').onclick = () => { el.hud.hidden = true; G.phase = 'idle'; G.depth = 0; G.shown = 0; camY = 0; show('start'); refreshBest(); };
$('shareBtn').onclick = doShare; $('copyBtn').onclick = doCopy; $('imgBtn').onclick = doImage;
el.go.onclick = submit; el.skip.onclick = skip;
el.input.addEventListener('keydown', e => { if (e.key === 'Enter') submit(); });
function refreshBest() {
  const b = +localStorage.getItem('dd_best') || 0;
  el.best.textContent = b ? `Personal best score: ${fmt(b)}` : 'No dives logged yet.';
}
$('dayLine').textContent = `Today's dive: ${todayKey()}. Same seven questions for everyone. Hit Random for a fresh set.`;
$('bankLine').textContent = `${BANK.length} questions in the bank`;
refreshBest(); show('start');
requestAnimationFrame(frame);
})();
