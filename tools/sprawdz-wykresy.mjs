// Sprawdza podpisy na wykresach (pole „wykres”) – rzeczy, których assets/rysunki.js sam nie omija:
// podpis funkcji albo punktu na innym napisie, na osi, na prostej przerywanej, a podpis punktu także na krzywej.
//   node tools/sprawdz-wykresy.mjs klasy/lo4/wykladnicza.js [wzory/funkcje.js ...]
//   node tools/sprawdz-wykresy.mjs lo4-wykladnicza
// Wypisuje tylko wykresy z kolizjami (karta, co z czym). Naprawa: zmień zakres osi (x, y), wysokosc, gdzie punktu
// albo skróć podpis – potem uruchom jeszcze raz. Liczby przy osiach przykryte podpisem rysunki.js sam pomija.
import { KLASY } from "../assets/szkola.js";
import { svgWykresu } from "../assets/rysunki.js";

const PAD = 1.5;
const prostokat = (x, y, t, k, kl) => {
  // jak w rysunki.js: podpis (t) 7,2 px na znak, wysokość od y − 11 do y + 3; mały napis (tm) 6 px na znak, od y − 8 do y + 1
  const w = (kl === "tm" ? 6 : 7.2) * [...t].length, g = kl === "tm" ? 8 : 11, d = kl === "tm" ? 1 : 3;
  return k === "start" ? [x, y - g, x + w, y + d] : k === "middle" ? [x - w / 2, y - g, x + w / 2, y + d] : [x - w, y - g, x, y + d];
};
const nachodzi = (a, b) => a[0] < b[2] + PAD && a[2] > b[0] - PAD && a[1] < b[3] + PAD && a[3] > b[1] - PAD;

/** Lista kolizji podpisów na jednym wykresie (pusta, gdy wszystko w porządku). */
export function kolizjeWykresu(opis) {
  const svg = svgWykresu(opis);
  const teksty = [...svg.matchAll(/<text class="(\w+)"[^>]*?x="([^"]+)" y="([^"]+)"(?: text-anchor="(\w+)")?[^>]*>([^<]*)<\/text>/g)]
    .map((m) => ({ kl: m[1], x: +m[2], y: +m[3], k: m[4] ?? "start", t: m[5].replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&") }));
  const podpisy = new Set([...(opis.funkcje ?? []).map((f) => f.podpis), ...(opis.punkty ?? []).map((p) => p.podpis)].filter(Boolean));
  const podpisyPunktow = new Set((opis.punkty ?? []).map((p) => p.podpis).filter(Boolean));
  const linieY = [...svg.matchAll(/<path class="p" d="M[\d.]+ ([\d.]+)H/g)].map((m) => +m[1]);
  const linieX = [...svg.matchAll(/<path class="p" d="M([\d.]+) [\d.]+V/g)].map((m) => +m[1]);
  const [, osX, osY] = svg.match(/<path class="os" d="M[\d.]+ ([\d.]+)H[\d.]+M([\d.]+) /).map(Number);
  // punkty krzywych zagęszczone co ok. 1 px (tylko w obrębie jednego odcinka ścieżki)
  const krzywe = [...svg.matchAll(/<path class="wykres"[^>]* d="([^"]+)"/g)].flatMap((m) => {
    const p = [...m[1].matchAll(/([ML])(-?[\d.]+) (-?[\d.]+)/g)].map((q) => [+q[2], +q[3], q[1]]);
    const gesto = [];
    for (let i = 0; i < p.length; i++) {
      gesto.push(p[i]);
      if (i + 1 < p.length && p[i + 1][2] === "L") {
        const n = Math.ceil(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]));
        for (let j = 1; j < n && n < 400; j++) gesto.push([p[i][0] + ((p[i + 1][0] - p[i][0]) * j) / n, p[i][1] + ((p[i + 1][1] - p[i][1]) * j) / n]);
      }
    }
    return gesto;
  });
  const kol = [];
  const nasze = teksty.filter((t) => t.kl === "t" && podpisy.has(t.t));
  nasze.forEach((f, i) => {
    const b = prostokat(f.x, f.y, f.t, f.k, f.kl);
    for (const o of teksty) if (o !== f && !nasze.slice(0, i).includes(o) && nachodzi(b, prostokat(o.x, o.y, o.t, o.k, o.kl))) kol.push(`„${f.t}” na „${o.t}”`);
    for (const ly of linieY) if (ly > b[1] && ly < b[3]) kol.push(`„${f.t}” na prostej przerywanej`);
    for (const lx of linieX) if (lx > b[0] && lx < b[2]) kol.push(`„${f.t}” na prostej przerywanej`);
    if (osX > b[1] && osX < b[3]) kol.push(`„${f.t}” na osi x`);
    if (osY > b[0] && osY < b[2]) kol.push(`„${f.t}” na osi y`);
    if (podpisyPunktow.has(f.t) && krzywe.some(([x, y]) => x > b[0] + 2 && x < b[2] - 2 && y > b[1] + 2 && y < b[3] - 2)) kol.push(`„${f.t}” na krzywej`);
  });
  return [...new Set(kol)];
}

if (import.meta.url === new URL(process.argv[1], "file:").href || process.argv[1]?.endsWith("sprawdz-wykresy.mjs")) {
  const args = process.argv.slice(2);
  if (!args.length) { console.error("Podaj plik (np. klasy/lo4/wykladnicza.js) albo id rozdziału"); process.exit(1); }
  const szukajId = (o, id) => { if (!o || typeof o !== "object") return null; if (o.id === id && o.plik) return o.plik; for (const v of Object.values(o)) { const w = szukajId(v, id); if (w) return w; } return null; };
  const wykresy = (o, wynik) => { if (!o || typeof o !== "object") return; if (o.wykres && Array.isArray(o.wykres.x)) wynik.push(o); for (const [k, v] of Object.entries(o)) if (k !== "wykres") wykresy(v, wynik); };
  let ile = 0, zle = 0;
  for (const a of args) {
    const plik = a.endsWith(".js") ? a.replace(/^(assets\/)?/, "") : `klasy/${szukajId(KLASY, a) ?? "?"}`;
    const lista = [];
    wykresy(await import(new URL(`../assets/${plik}`, import.meta.url)), lista);
    for (const w of lista) {
      ile++;
      const k = kolizjeWykresu(w.wykres);
      if (k.length) { zle++; console.log(`${plik} | „${w.nazwa ?? "?"}”: ${k.join("; ")}`); }
    }
  }
  console.log(zle ? `\nWykresów: ${ile}, z kolizjami: ${zle}.` : `Wykresów: ${ile}. Wszystko w porządku.`);
  process.exitCode = zle ? 1 : 0;
}
