// Spis rozdziału „Do szkoły” z numerami linii – żeby nie czytać całego pliku, tylko potrzebne fragmenty.
//   node tools/spis-rozdzialu.mjs lo4-statystyka        (id rozdziału z assets/szkola.js)
//   node tools/spis-rozdzialu.mjs klasy/lo4/statystyka.js
// Wypisuje tematy (zakres linii), karty ściągi, zadania i zadania otwarte (nr, typ, początek treści) i generatory, każde z numerem linii.
// Numery linii zmieniają się po każdej edycji – wtedy uruchom spis jeszcze raz albo szukaj po nazwie/nr.
import { readFileSync } from "node:fs";
import { KLASY } from "../assets/szkola.js";

const arg = process.argv[2];
if (!arg) { console.error("Podaj id rozdziału (np. lo4-statystyka) albo ścieżkę klasy/<klasa>/<plik>.js"); process.exit(1); }
let plik = arg.endsWith(".js") ? arg.replace(/^(assets\/)?/, "") : null;
if (!plik) {
  const szukaj = (o) => { if (!o || typeof o !== "object") return null; if (o.id === arg && o.plik) return o.plik; for (const v of Object.values(o)) { const w = szukaj(v); if (w) return w; } return null; };
  const p = szukaj(KLASY);
  if (!p) { console.error(`Nie ma rozdziału o id „${arg}”`); process.exit(1); }
  plik = `klasy/${p}`;
}
const url = new URL(`../assets/${plik}`, import.meta.url);
const linie = readFileSync(url, "utf8").split(/\r?\n/);
const N = (await import(url)).default;

// szuka kolejnej linii z `klucz: "<wartość>` od pozycji od (wartość jak w źródle: JSON.stringify, pierwsze 30 znaków)
const znajdz = (klucz, wartosc, od) => {
  const wzor = `${klucz}: ${JSON.stringify(String(wartosc)).slice(0, 31)}`;
  for (let i = od; i < linie.length; i++) if (linie[i].includes(wzor)) return i;
  return -1;
};
const krotko = (s, n = 90) => { const t = String(s ?? "").replace(/\*\*/g, "").replace(/\s+/g, " ").trim(); return t.length > n ? t.slice(0, n - 1) + "…" : t; };
const L = (i) => (i >= 0 ? `L${i + 1}` : "L?");

const starty = [];
let poz = 0;
for (const t of N.tematy) { const i = znajdz("nazwa", t.nazwa, poz); starty.push(i); if (i >= 0) poz = i + 1; }
console.log(`${arg} – assets/${plik}, ${linie.length} linii, tematów ${N.tematy.length}`);
const ile = { karty: 0, zadania: 0, zamkniete: 0, otwarte: 0, generatory: 0, wykresy: 0, rysunki: 0 };
N.tematy.forEach((t, k) => {
  const od = starty[k], doo = (starty.slice(k + 1).find((x) => x >= 0) ?? linie.length) - 1;
  console.log(`\nTEMAT ${k + 1} „${t.nazwa}” (linie ${od + 1}–${doo + 1})`);
  let p = Math.max(od, 0);
  for (const w of t.sciaga ?? []) {
    const i = znajdz("nazwa", w.nazwa, p); if (i >= 0) p = i + 1;
    ile.karty++; if (w.wykres) ile.wykresy++; if (w.rysunek) ile.rysunki++;
    console.log(`  karta ${L(i)} „${w.nazwa}”${w.wykres ? " [wykres]" : ""}${w.rysunek ? " [rysunek]" : ""}${/poza wymaganiami/.test(JSON.stringify(w)) ? " [poza podstawą]" : ""}`);
  }
  p = Math.max(od, 0);
  for (const z of [...(t.zadania ?? []), ...(t.otwarte ?? []).map((o) => ({ ...o, otwarte: true }))]) {
    const i = znajdz("nr", z.nr, p); if (i >= 0) p = i + 1;
    ile.zadania++; if (z.opcje) ile.zamkniete++; if (z.otwarte) ile.otwarte++;
    const typ = z.opcje ? `zamkn., poprawna ${"ABCDEFGH"[z.poprawna] ?? "?"}` : z.otwarte ? `otwarte${z.punkty ? `, ${z.punkty} pkt` : ""}` : "P/F albo inne";
    console.log(`  zad. ${L(i)} nr ${z.nr} [${typ}${z.rysunek ? ", rysunek" : ""}${/poza wymaganiami/.test(z.tresc ?? "") ? ", poza podstawą" : ""}] ${krotko(z.tresc)}`);
  }
  p = Math.max(od, 0);
  for (const g of t.generatory ?? []) {
    const i = znajdz("id", g.id, p); if (i >= 0) p = i + 1;
    ile.generatory++;
    console.log(`  gen. ${L(i)} ${g.id} „${g.nazwa}”`);
  }
});
console.log(`\nRazem: kart ${ile.karty} (wykresy ${ile.wykresy}, rysunki ${ile.rysunki}), zadań ${ile.zadania} (zamkniętych ${ile.zamkniete}, otwartych ${ile.otwarte}), generatorów ${ile.generatory}`);
