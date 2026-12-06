// Reine Spielregeln ohne Browser-Abhängigkeiten – in Node testbar (node tests/run.mjs).

export const MAX_LEVEL = 100;

// Erfahrung bis zum nächsten Level. Sanft wachsende Kurve: Level 10 nach gut einer Stunde,
// Level 25/50/75/100 bleiben erreichbar (die alte Kurve „+25 % pro Level“ brauchte für Level 50 über 20 Millionen XP).
export function xpNeedFor(level) {
  const n = Math.max(0, Math.min(MAX_LEVEL, Math.floor(level) || 1) - 1);
  return Math.round(100 + 25 * n + 0.15 * n * n);
}

// Gesamte Erfahrung, die man bis zu einem Level gesammelt haben muss
export function xpTotalFor(level) { let s = 0; for (let l = 1; l < level; l++) s += xpNeedFor(l); return s; }

// Alten Spielstand auf die neue Kurve umrechnen: überschüssige XP werden zu Levels
export function normalizeXp(level, xp) {
  level = Math.max(1, Math.min(MAX_LEVEL, Math.floor(level) || 1)); xp = Math.max(0, Math.floor(xp) || 0);
  while (level < MAX_LEVEL && xp >= xpNeedFor(level)) { xp -= xpNeedFor(level); level++; }
  if (level >= MAX_LEVEL) xp = Math.min(xp, xpNeedFor(level));
  return { level, xp, xpNeed: xpNeedFor(level) };
}

// Zeit pro Wort in Sekunden: Grundzeit je Kurs, lange Wörter und Touch-Tastatur bekommen einen Zuschlag
export function wordTime(base, en, touch) {
  const len = String(en || '').length;
  return Math.round((base + Math.max(0, len - 8) * 0.35 + (touch ? 4 : 0)) * 10) / 10;
}

// Boss-Beute: Chance pro Sieg, spätestens beim n-ten Sieg garantiert (Konzept Abschnitt 6)
export const BOSS_PITY = { forest: 6, desert: 8, cherry: 10, volcano: 12, shadow: 4 };
export function bossDrops(zone, wins, chance, owned, rnd) {
  if (owned) return false;
  return rnd < chance || wins >= (BOSS_PITY[zone] || 6);
}

// Tages- und Wochenzähler in Ortszeit (Truhen füllen sich um Mitternacht, goldene Truhen montags)
export function dayIndex(now, tzOffsetMin) { return Math.floor((now - tzOffsetMin * 60000) / 86400000); }
export function weekIndex(day) { return Math.floor((day + 3) / 7); } // Tag 0 (1.1.1970) war ein Donnerstag → Wochen beginnen montags

// ---------- Fähigkeitsbaum ----------
// Ein Punkt je Level-Aufstieg. Zusammen genau 99 Stufen: Auf Level 100 ist alles ausgebaut, vorher muss man wählen.
export const PERKS = [
  { k: 'blade', icon: '🗡️', name: 'Klinge', desc: 'Jede Stufe +8 % Schaden auf alle Treffer', max: 5 },
  { k: 'armor', icon: '🛡️', name: 'Panzer', desc: 'Jede Stufe −6 % Schaden im Kampf und +10 HP', max: 5 },
  { k: 'mind', icon: '🧠', name: 'Verstand', desc: 'Jede Stufe +1 s Zeit pro Wort · ab Stufe 3: Revanche-Wörter +50 % Schaden', max: 5 },
  { k: 'edge', icon: '🎯', name: 'Präzision', desc: 'Jede Stufe +6 % Schaden bei kritischen Treffern', max: 5 },
  { k: 'loot', icon: '💰', name: 'Beutezug', desc: 'Jede Stufe +10 % Münzen aus Kämpfen', max: 5 },
  { k: 'vigor', icon: '🫁', name: 'Ausdauer', desc: 'Jede Stufe: Ausdauer erholt sich 15 % schneller', max: 5 },
  { k: 'mend', icon: '🩹', name: 'Wundheilung', desc: 'Jede Stufe: 20 % schnellere Heilung außerhalb des Kampfes', max: 5 },
  { k: 'sense', icon: '🔮', name: 'Spürsinn', desc: 'Jede Stufe: Lumi wittert Runensplitter 12 Schritte früher', max: 5 },
  { k: 'tough', icon: '❤️', name: 'Zähigkeit', desc: 'Jede Stufe +4 maximale HP', max: 30 },
  { k: 'master', icon: '👑', name: 'Meisterschaft', desc: 'Jede Stufe +1 % Schaden auf alle Treffer', max: 29 }
];
export function perkSpent(perks) { return PERKS.reduce((s, p) => { const n = Math.floor(Number(perks && perks[p.k])); return s + (Number.isFinite(n) ? Math.max(0, Math.min(p.max, n)) : 0); }, 0); }

// ---------- Runensplitter: zehn versteckte Fundstücke je Gebiet ----------
export const SHARDS = 10;
export function shardCount(mask) { let n = 0; for (let i = 0; i < SHARDS; i++) if ((mask >> i) & 1) n++; return n; }
function seedOf(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
function rngOf(seed) { let a = seed; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
// Feste Fundorte: je Gebiet immer dieselben. Jeder Splitter bekommt einen Kreissektor, damit sie sich über die Karte verteilen.
// ok(x, z) sagt, ob dort Land ist; anchor ist ein fester erster Fundort (das Wahrzeichen des Gebiets).
export function shardSpots(zone, ok, anchor) {
  const r = rngOf(seedOf('shards:' + zone)); const out = []; const far = (x, z) => out.every(p => Math.hypot(p[0] - x, p[1] - z) >= 32);
  if (anchor) out.push([Math.round(anchor[0]), Math.round(anchor[1])]);
  for (let i = out.length; i < SHARDS; i++) {
    let spot = null;
    for (let t = 0; t < 400 && !spot; t++) {
      const ang = (t < 80 ? (i + r()) / SHARDS : r()) * Math.PI * 2, rad = 42 + r() * 150;
      const x = Math.round(Math.cos(ang) * rad), z = Math.round(Math.sin(ang) * rad);
      if (far(x, z) && (!ok || ok(x, z))) spot = [x, z];
    }
    if (!spot) { const ang = i / SHARDS * Math.PI * 2; spot = [Math.round(Math.cos(ang) * 48), Math.round(Math.sin(ang) * 48)]; }
    out.push(spot);
  }
  return out;
}
// Felle fürs Reittier: Belohnung für alle zehn Splitter eines Gebiets
export const SKINS = {
  forest: { name: 'Moosfell', icon: '🌲', tint: 0x5fae4a, mix: .62, glow: 0 },
  desert: { name: 'Sandfell', icon: '🏜️', tint: 0xe9c46a, mix: .6, glow: 0 },
  cherry: { name: 'Blütenfell', icon: '🌸', tint: 0xff8fc7, mix: .62, glow: 0 },
  volcano: { name: 'Glutfell', icon: '🌋', tint: 0xff5a2a, mix: .7, glow: 0x7a1c00 },
  shadow: { name: 'Schattenfell', icon: '👑', tint: 0x6a4cff, mix: .72, glow: 0x24106a }
};
