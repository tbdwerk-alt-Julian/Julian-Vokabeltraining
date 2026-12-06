// Vokabel-Speicher mit Sterne-System (Konzept Abschnitt 14):
// 1 Stern = einmal richtig · 2 = dreimal richtig an verschiedenen Tagen · 3 = fünfmal richtig, davon einmal nach über einer Woche Pause.
// Schwache Wörter kommen öfter dran. Alles liegt im Browser (localStorage).
// Dazu: Units zum Üben an-/abwählen, eingebaute Wortpakete, tolerante Antwortprüfung, Lückentext und Auswahl-Antworten.

import { PACKS, SEED_EX } from './packs.js';
export { PACKS };

const KEY = 'vocabquest.vocab.v1';
const DAY = 86400000;

export const SEED = [
  ['der Wald', 'forest'], ['gefährlich', 'dangerous'], ['die Umwelt', 'environment'], ['verantwortlich', 'responsible'],
  ['die Erfahrung', 'experience'], ['entscheiden', 'decide'], ['die Zukunft', 'future'], ['erfolgreich', 'successful'],
  ['der Nachbar', 'neighbour'], ['verbessern', 'improve'], ['die Freiheit', 'freedom'], ['überraschend', 'surprising'],
  ['die Gesellschaft', 'society'], ['die Regierung', 'government'], ['die Meinung', 'opinion'], ['vorschlagen', 'suggest'],
  ['die Möglichkeit', 'opportunity'], ['vermeiden', 'avoid'], ['der Vorteil', 'advantage'], ['der Nachteil', 'disadvantage'],
  ['die Verantwortung', 'responsibility'], ['die Wissenschaft', 'science'], ['die Erfindung', 'invention'], ['entwickeln', 'develop'],
  ['die Bevölkerung', 'population'], ['das Jahrhundert', 'century'], ['die Bedeutung', 'meaning'], ['die Beziehung', 'relationship'],
  ['sich beschweren', 'complain'], ['überzeugen', 'convince'], ['die Werbung', 'advertisement'], ['der Zweck', 'purpose'],
  ['die Nachrichten', 'news'], ['die Herausforderung', 'challenge'], ['unterstützen', 'support'], ['der Unterschied', 'difference'],
  ['die Gewohnheit', 'habit'], ['vertrauen', 'trust'], ['die Sicherheit', 'safety'], ['die Erinnerung', 'memory']
].map(([de, en]) => ({ de, en, unit: 'Beispiel-Unit', ex: SEED_EX[en] || '' }));

let words = [];
let nextId = 1;
let off = []; // Units, die gerade nicht geübt werden
let zoneOf = {}; // Unit → Gebiet, in dem sie drankommt (ohne Eintrag: überall)
let curZone = ''; // aktuelles Gebiet des Spiels

function today() { return Math.floor(Date.now() / DAY); }

export function load() {
  words = []; nextId = 1; off = []; zoneOf = {};
  try { const raw = localStorage.getItem(KEY); if (raw) { const d = JSON.parse(raw); words = d.words || []; nextId = d.nextId || (words.length + 1); off = Array.isArray(d.off) ? d.off : []; zoneOf = d.zoneOf && typeof d.zoneOf === 'object' ? d.zoneOf : {}; } } catch (e) { words = []; off = []; zoneOf = {}; }
  if (!words.length) { SEED.forEach(w => add(w.de, w.en, w.unit, w.ex, true)); save(); }
  // Ältere Speicherstände: den Start-Wörtern die Beispielsätze nachtragen (für den Lückentext)
  let fixed = false; words.forEach(w => { if (!w.ex && w.unit === 'Beispiel-Unit' && SEED_EX[w.en]) { w.ex = SEED_EX[w.en]; fixed = true; } }); if (fixed) save();
  return words;
}
// Felder, die mit „__“ beginnen, sind nur Merker für die laufende Sitzung und werden nicht gespeichert
export function save() { try { localStorage.setItem(KEY, JSON.stringify({ words, nextId, off, zoneOf }, (k, val) => (k[0] === '_' && k[1] === '_') ? undefined : val)); } catch (e) { /* privater Modus o. ä. */ } }
export function all() { return words; }
export function units() { return [...new Set(words.map(w => w.unit))]; }
export function byUnit(u) { return words.filter(w => !u || w.unit === u); }

// Units an- und abwählen: geübt wird nur, was aktiv ist (ist alles abgewählt, zählen wieder alle Wörter)
export function isActive(u) { return !off.includes(u); }
export function setActive(u, on) { off = off.filter(x => x !== u); if (!on) off.push(u); save(); }
// Zusätzlich lässt sich eine Unit einem Gebiet zuordnen: Dann kommt sie nur dort dran (Konzept: „Vokabel-Sets pro Unit, Gebieten zuordenbar“)
export function setZone(z) { curZone = z || ''; }
export function unitZone(u) { return zoneOf[u] || ''; }
export function setUnitZone(u, z) { if (z) zoneOf[u] = z; else delete zoneOf[u]; save(); }
export function activeWords() {
  const a = words.filter(w => !off.includes(w.unit)); const base = a.length ? a : words; if (!curZone) return base;
  const z = base.filter(w => !zoneOf[w.unit] || zoneOf[w.unit] === curZone); return z.length ? z : base;
}
export function activeUnits() { return units().filter(isActive); }

export function add(de, en, unit, ex, silent) {
  de = (de || '').trim(); en = (en || '').trim(); unit = (unit || 'Unit 1').trim(); ex = (ex || '').trim();
  if (!de || !en) return null;
  // Doppelt ist ein Wort nur innerhalb derselben Unit: gleiche deutsche Seite und mindestens eine gemeinsame englische Schreibweise.
  // Über Units hinweg darf es doppelt sein, sonst fehlt es, wenn vor der Arbeit nur diese eine Unit aktiv ist.
  const alts = alternatives(en); const dup = words.find(w => w.unit === unit && w.de.toLowerCase() === de.toLowerCase() && (w.en.toLowerCase() === en.toLowerCase() || alternatives(w.en).some(a => alts.includes(a))));
  if (dup) return dup;
  const w = { id: nextId++, de, en, unit, ex, seen: false, correct: 0, wrong: 0, days: [], lastDay: null, stars: 0, created: today() };
  words.push(w); if (!silent) save(); return w;
}
export function update(id, patch) { const w = words.find(x => x.id === id); if (w) { Object.assign(w, patch); save(); } return w; }
export function remove(id) { words = words.filter(w => w.id !== id); save(); }
export function removeUnit(u) { words = words.filter(w => w.unit !== u); off = off.filter(x => x !== u); delete zoneOf[u]; save(); }

// Zeilen wie "der Hund - dog", "der Hund = dog", "der Hund; dog; The dog sleeps.", "der Hund<TAB>dog", "der Hund: dog".
// Nur die ersten beiden Trenner zählen – ein Beispielsatz darf also selbst Doppelpunkte oder Gedankenstriche enthalten.
const SEP = /\s*(?:\t|;|=|\|| - | – | — |:)\s*/;
export function parseLine(line, swap) {
  line = String(line || '').trim().replace(/^\d+[.)]\s+/, ''); if (!line) return null;
  const m1 = SEP.exec(line); if (!m1 || m1.index === 0) return null;
  let a = line.slice(0, m1.index).trim(); const rest = line.slice(m1.index + m1[0].length);
  const m2 = SEP.exec(rest); let b = (m2 ? rest.slice(0, m2.index) : rest).trim(); const ex = m2 ? rest.slice(m2.index + m2[0].length).trim() : '';
  if (!a || !b) return null; if (swap) [a, b] = [b, a];
  return { de: a, en: b, ex };
}
export function parseList(text, swap) { return String(text || '').split(/\r?\n/).map(l => parseLine(l, swap)).filter(Boolean); }
// Einfügen mit Bericht: neu, schon vorhanden, nicht erkannte Zeilen (die bleiben zum Korrigieren stehen)
export function importReport(text, unit, swap) {
  let added = 0, dup = 0; const badLines = [];
  String(text || '').split(/\r?\n/).forEach(line => { if (!line.trim()) return; const w = parseLine(line, swap); if (!w) { badLines.push(line.trim()); return; } const before = words.length; add(w.de, w.en, unit, w.ex, true); if (words.length > before) added++; else dup++; });
  save(); return { added, dup, bad: badLines.length, badLines };
}
export function importList(text, unit, swap) { return importReport(text, unit, swap).added; }
// Steht in der Liste das Englische vorne? Erkennt deutsche Artikel, Umlaute und „sich“ auf der linken oder rechten Seite
const GERMANISH = /(^|\s)(der|die|das|ein|eine|sich|nicht|und)(\s|$)|[äöüß]/i;
export function guessSwap(text) { let left = 0, right = 0; parseList(text, false).forEach(w => { if (GERMANISH.test(w.de)) left++; if (GERMANISH.test(w.en)) right++; }); return right > left && right >= 2; }

// Eingebaute Wortpakete: als eigene Unit „Paket: …“ hinzufügen oder wieder entfernen
export function packUnit(p) { return 'Paket: ' + p.name; }
export function packInstalled(id) { const p = PACKS.find(x => x.id === id); return !!p && words.some(w => w.unit === packUnit(p)); }
export function installPack(id) { const p = PACKS.find(x => x.id === id); if (!p) return 0; let n = 0; p.words.forEach(([de, en, ex]) => { const before = words.length; add(de, en, packUnit(p), ex, true); if (words.length > before) n++; }); off = off.filter(x => x !== packUnit(p)); save(); return n; }
export function removePack(id) { const p = PACKS.find(x => x.id === id); if (p) removeUnit(packUnit(p)); }

// Ergebnis eintragen → Sterne neu berechnen. Rückgabe: Sterne vorher/nachher (für Bonus-XP beim Aufstieg)
// weak = Auswahl-Antwort (Grundkurs): zählt als richtig, aber für den dritten Stern braucht es mindestens zwei getippte Treffer
export function record(id, ok, weak) {
  const w = words.find(x => x.id === id); if (!w) return null;
  const t = today(); w.seen = true; const before = w.stars;
  if (w.typed === undefined) w.typed = w.correct; // ältere Einträge: bisher wurde alles getippt
  if (ok) {
    w.correct++; if (!weak) w.typed++;
    const pauseOk = w.lastDay !== null && t - w.lastDay > 7;
    if (!w.days.includes(t)) w.days.push(t);
    if (pauseOk) w.pauseHit = true;
    w.lastDay = t;
    const distinctDays = w.days.length;
    if (w.correct >= 5 && w.pauseHit) w.stars = 3;
    else if (w.correct >= 3 && distinctDays >= 3) w.stars = Math.max(w.stars, 2);
    else if (w.correct >= 1) w.stars = Math.max(w.stars, 1);
    // Vorschau/Alltag: 3 Sterne auch ohne Wochenpause ab 8 Treffern an 4 Tagen
    if (w.correct >= 8 && distinctDays >= 4) w.stars = 3;
    if (w.stars === 3 && w.typed < 2) w.stars = 2;
  } else {
    w.wrong++; w.lastDay = t; if (w.stars > 0) w.stars--; w.pauseHit = false;
  }
  // „up“ nur beim ersten Erreichen einer Sternstufe (kein Bonus fürs absichtliche Verlieren und Zurückholen)
  const best = w.best || 0; const up = w.stars > best; if (up) w.best = w.stars;
  save();
  return { before, stars: w.stars, up };
}

// Gewichtete Auswahl: schwache und neue Wörter häufiger, 3-Sterne-Wörter selten
function weight(w) { const base = [8, 5, 2.5, .6][w.stars] || 1; const miss = 1 + Math.min(3, w.wrong) * .5; const fresh = w.seen ? 1 : 1.3; return base * miss * fresh; }
export function pick(n, unit, onlyWeak) {
  let pool = unit ? byUnit(unit) : activeWords(); if (onlyWeak) pool = pool.filter(w => w.stars < 3); if (!pool.length) pool = activeWords().slice();
  const out = [], used = new Set();
  for (let k = 0; k < n && used.size < pool.length; k++) {
    const cand = pool.filter(w => !used.has(w.id)); const total = cand.reduce((s, w) => s + weight(w), 0); let r = Math.random() * total;
    for (const w of cand) { r -= weight(w); if (r <= 0) { out.push(w); used.add(w.id); break; } }
    if (out.length < k + 1) { const w = cand[0]; out.push(w); used.add(w.id); }
  }
  return out;
}
export function stats(unit) { const l = byUnit(unit); const s = [0, 0, 0, 0]; l.forEach(w => s[w.stars]++); return { total: l.length, stars: s, unseen: l.filter(w => !w.seen).length }; }
// Übersicht je Unit für das Vokabel-Menü
export function unitInfo() { return units().map(u => ({ unit: u, ...stats(u), active: isActive(u), zone: unitZone(u) })); }
// Wiederholen: schon gesehene Wörter, die noch keine drei Sterne haben (Konzept: Wiederholungs-Station)
export function weakWords(unit) { return (unit ? byUnit(unit) : activeWords()).filter(w => w.seen && w.stars < 3); }
// Als Text zum Kopieren (Semikolon als Trenner, damit Wörter mit Bindestrich heil bleiben)
export function exportText(unit) { return byUnit(unit).map(w => `${w.de}; ${w.en}${w.ex ? '; ' + w.ex : ''}`).join('\n'); }

// ---------- Antwortprüfung ----------
export function lev(a, b) { const m = []; for (let i = 0; i <= a.length; i++) m[i] = [i]; for (let j = 0; j <= b.length; j++) m[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) m[i][j] = Math.min(m[i - 1][j] + 1, m[i][j - 1] + 1, m[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); return m[a.length][b.length]; }
// Vergleichsform: klein, ohne Klammerzusätze, ohne führendes „to/a/an/the“, ohne Platzhalter wie „sb/sth“, Bindestrich = Leerzeichen
export function normAnswer(s) {
  let t = String(s || '').toLowerCase().replace(/[’‘`´]/g, "'").replace(/\([^)]*\)/g, ' ').replace(/-/g, ' ').replace(/[.!?,;:]+$/g, '').replace(/\s+/g, ' ').trim();
  const noPh = t.replace(/(^|\s)(sb|sth|s\.o|s\.th)\.?(?=\s|$)/g, ' ').replace(/\s+/g, ' ').trim(); if (noPh) t = noPh;
  const noArt = t.replace(/^(to|a|an|the) (?=\S)/, ''); if (noArt) t = noArt;
  return t.trim();
}
// Alle gültigen Schreibweisen eines Eintrags („mark/grade“, „autumn, fall“)
export function alternatives(en) { const all = normAnswer(en); const parts = String(en || '').split(/[\/;,]/).map(normAnswer).filter(Boolean); return [...new Set([all, ...parts].filter(Boolean))]; }
export function mainForm(en) { return String(en || '').split(/[\/;]/)[0].trim(); }
// 'exact' = richtig geschrieben · 'close' = kleiner Schreibfehler · 'wrong'
export function judge(answer, en) {
  const a = normAnswer(answer); if (!a) return 'wrong';
  const alts = alternatives(en); if (alts.includes(a)) return 'exact';
  const sq = s => s.replace(/\s/g, ''); if (alts.some(t => sq(t) === sq(a))) return 'close';
  for (const t of alts) { const tol = t.length <= 3 ? 0 : t.length <= 6 ? 1 : 2; if (tol && lev(a, t) <= tol) return 'close'; }
  return 'wrong';
}

// Lückentext: Beispielsatz mit Lücke an der Stelle des Wortes (nur wenn das Wort wörtlich im Satz steht)
export function cloze(w) {
  if (!w || !w.ex) return null;
  for (const t of String(w.en).split(/[\/;,]/).map(x => x.trim().replace(/\([^)]*\)/g, '').trim().replace(/^to /i, '')).filter(Boolean)) {
    const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/[\s-]+/g, '[\\s-]+');
    const m = new RegExp('(^|[^a-zA-Z])(' + esc + ')(?![a-zA-Z])', 'i').exec(w.ex);
    if (m) { const i = m.index + m[1].length; return w.ex.slice(0, i) + '_____' + w.ex.slice(i + m[2].length); }
  }
  return null;
}

// Auswahl-Antworten (Grundkurs): das richtige Wort plus Ablenker aus den aktiven Wörtern, gemischt
export function choices(w, n = 4) {
  const key = x => normAnswer(mainForm(x.en)); const target = key(w); const seen = new Set(alternatives(w.en));
  const scored = activeWords().filter(x => x.id !== w.id).map(x => ({ x, s: (x.unit === w.unit ? 0 : 2) + Math.abs(key(x).length - target.length) * .3 + Math.random() * 2 })).sort((p, q) => p.s - q.s);
  const out = [];
  for (const { x } of scored) { const k = key(x); if (!k || seen.has(k)) continue; seen.add(k); out.push(mainForm(x.en)); if (out.length >= n - 1) break; }
  for (const f of ['maybe', 'window', 'yesterday', 'quickly', 'garden', 'bridge']) { if (out.length >= n - 1) break; if (!seen.has(f)) { seen.add(f); out.push(f); } }
  out.push(mainForm(w.en));
  for (let i = out.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
