// Klasa 4 (szkoła podstawowa) · rozdział V „Więcej o liczbach i działaniach” – Klucz do matematyki 4 (Nowa Era, 2026).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).

// --- Pomocnicze (tylko dla tego pliku)

/** Zdanie zaczynamy wielką literą. */
const wielka = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * Rzeczy i miejsca do zadań o dzieleniu z resztą (bez liczebników przy rzeczach, żeby nie mylić „5 ołówków” z „3 ołówki”).
 * rz – dopełniacz („ołówków”), bie – biernik („ołówki”), gen – „pudełek”, kazde – „w każdym pudełku”.
 */
const SCENARIUSZE = [
  { rz: "ołówków", bie: "ołówki", gen: "pudełek", kazde: "każdym pudełku" },
  { rz: "cukierków", bie: "cukierki", gen: "torebek", kazde: "każdej torebce" },
  { rz: "jabłek", bie: "jabłka", gen: "koszyków", kazde: "każdym koszyku" },
  { rz: "gruszek", bie: "gruszki", gen: "skrzynek", kazde: "każdej skrzynce" },
  { rz: "zeszytów", bie: "zeszyty", gen: "paczek", kazde: "każdej paczce" },
  { rz: "tulipanów", bie: "tulipany", gen: "wazonów", kazde: "każdym wazonie" },
  { rz: "skarpetek", bie: "skarpetki", gen: "szuflad", kazde: "każdej szufladzie" },
  { rz: "naklejek", bie: "naklejki", gen: "kopert", kazde: "każdej kopercie" },
];

/** Cechy podzielności, krótko (do rozwiązań generatorów). */
const CECHY = {
  2: "Liczba jest podzielna przez $2$, gdy kończy się cyfrą $0$, $2$, $4$, $6$ albo $8$.",
  3: "Liczba jest podzielna przez $3$, gdy suma jej cyfr dzieli się przez $3$.",
  5: "Liczba jest podzielna przez $5$, gdy kończy się cyfrą $0$ albo $5$.",
  9: "Liczba jest podzielna przez $9$, gdy suma jej cyfr dzieli się przez $9$.",
  10: "Liczba jest podzielna przez $10$, gdy kończy się cyfrą $0$.",
  100: "Liczba jest podzielna przez $100$, gdy kończy się dwoma zerami.",
};

const cyfry = (n) => String(n).split("").map(Number);
const sumaCyfr = (n) => cyfry(n).reduce((a, b) => a + b, 0);

/** Jedno zdanie: czy liczba n jest podzielna przez d i dlaczego. */
function uzasadnij(n, d) {
  const ok = n % d === 0;
  const jest = ok ? "jest" : "nie jest";
  if (d === 3 || d === 9) {
    const s = sumaCyfr(n);
    return `Suma cyfr: $${cyfry(n).join(" + ")} = ${s}$. Liczba $${s}$ ${s % d === 0 ? "dzieli się" : "nie dzieli się"} przez $${d}$, więc liczba $${n}$ ${jest} podzielna przez $${d}$.`;
  }
  if (d === 100) {
    const dd = String(n % 100).padStart(2, "0");
    return `Dwie ostatnie cyfry liczby $${n}$ to $${dd}$, więc liczba ${jest} podzielna przez $100$.`;
  }
  return `Liczba $${n}$ kończy się cyfrą $${n % 10}$, więc ${jest} podzielna przez $${d}$.`;
}

/** Liczba z przedziału [lo, hi] spełniająca warunek. */
function losuj(r, lo, hi, ok) {
  for (;;) {
    const x = r.int(lo, hi);
    if (ok(x)) return x;
  }
}

/** Wyrażenie do zadań o kolejności działań: zapis w TeX, kroki rozwiązania i wynik. */
const W = (tex, kroki, wynik) => ({ tex, kroki, wynik });

/** Wyrażenia bez nawiasów i potęg. */
const SZABLONY_PROSTE = [
  (r) => {
    const a = r.int(2, 30), b = r.int(2, 9), c = r.int(2, 9);
    return W(`${a} + ${b} \\cdot ${c}`, [`Najpierw mnożenie: $${b} \\cdot ${c} = ${b * c}$.`, `Potem dodawanie: $${a} + ${b * c} = ${a + b * c}$.`], a + b * c);
  },
  (r) => {
    const a = r.int(2, 9), b = r.int(2, 9);
    const c = r.int(1, Math.min(30, a * b - 1));
    return W(`${a} \\cdot ${b} - ${c}`, [`Najpierw mnożenie: $${a} \\cdot ${b} = ${a * b}$.`, `Potem odejmowanie: $${a * b} - ${c} = ${a * b - c}$.`], a * b - c);
  },
  (r) => {
    const b = r.int(2, 9), c = r.int(2, 9);
    const a = b * c + r.int(1, 25);
    return W(`${a} - ${b} \\cdot ${c}`, [`Najpierw mnożenie: $${b} \\cdot ${c} = ${b * c}$.`, `Potem odejmowanie: $${a} - ${b * c} = ${a - b * c}$.`], a - b * c);
  },
  (r) => {
    const c = r.int(2, 9), k = r.int(2, 9), a = r.int(2, 30);
    const b = c * k;
    return W(`${a} + ${b} : ${c}`, [`Najpierw dzielenie: $${b} : ${c} = ${k}$.`, `Potem dodawanie: $${a} + ${k} = ${a + k}$.`], a + k);
  },
  (r) => {
    const c = r.int(2, 9), k = r.int(2, 9);
    const b = c * k;
    const a = k + r.int(1, 30);
    return W(`${a} - ${b} : ${c}`, [`Najpierw dzielenie: $${b} : ${c} = ${k}$.`, `Potem odejmowanie: $${a} - ${k} = ${a - k}$.`], a - k);
  },
  (r) => {
    const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), d = r.int(2, 9);
    return W(`${a} \\cdot ${b} + ${c} \\cdot ${d}`, [`Najpierw oba mnożenia: $${a} \\cdot ${b} = ${a * b}$ oraz $${c} \\cdot ${d} = ${c * d}$.`, `Potem dodawanie: $${a * b} + ${c * d} = ${a * b + c * d}$.`], a * b + c * d);
  },
  (r) => {
    let a, b, c, d;
    do {
      a = r.int(3, 9); b = r.int(3, 9); c = r.int(2, 9); d = r.int(2, 9);
    } while (a * b <= c * d);
    return W(`${a} \\cdot ${b} - ${c} \\cdot ${d}`, [`Najpierw oba mnożenia: $${a} \\cdot ${b} = ${a * b}$ oraz $${c} \\cdot ${d} = ${c * d}$.`, `Potem odejmowanie: $${a * b} - ${c * d} = ${a * b - c * d}$.`], a * b - c * d);
  },
  (r) => {
    const b = r.int(2, 25), a = b + r.int(1, 30), c = r.int(2, 30);
    return W(`${a} - ${b} + ${c}`, [`Są tylko dodawanie i odejmowanie, więc liczymy od lewej do prawej.`, `$${a} - ${b} = ${a - b}$, a potem $${a - b} + ${c} = ${a - b + c}$.`], a - b + c);
  },
  (r) => {
    const b = r.int(2, 25), c = r.int(2, 25), a = b + c + r.int(0, 20);
    return W(`${a} - ${b} - ${c}`, [`Są tylko odejmowania, więc liczymy od lewej do prawej.`, `$${a} - ${b} = ${a - b}$, a potem $${a - b} - ${c} = ${a - b - c}$.`], a - b - c);
  },
  (r) => {
    const b = r.int(2, 9), k = r.int(2, 9), c = r.int(2, 9);
    const a = b * k;
    return W(`${a} : ${b} \\cdot ${c}`, [`Są tylko dzielenie i mnożenie, więc liczymy od lewej do prawej.`, `$${a} : ${b} = ${k}$, a potem $${k} \\cdot ${c} = ${k * c}$.`], k * c);
  },
];

/** Wyrażenia z nawiasami i potęgami. */
const SZABLONY_NAWIAS = [
  (r) => {
    const a = r.int(1, 12), b = r.int(1, 12), c = r.int(2, 9);
    return W(`(${a} + ${b}) \\cdot ${c}`, [`Najpierw nawias: $${a} + ${b} = ${a + b}$.`, `Potem mnożenie: $${a + b} \\cdot ${c} = ${(a + b) * c}$.`], (a + b) * c);
  },
  (r) => {
    const b = r.int(1, 12), a = b + r.int(1, 12), c = r.int(2, 9);
    return W(`(${a} - ${b}) \\cdot ${c}`, [`Najpierw nawias: $${a} - ${b} = ${a - b}$.`, `Potem mnożenie: $${a - b} \\cdot ${c} = ${(a - b) * c}$.`], (a - b) * c);
  },
  (r) => {
    const c = r.int(2, 9), k = r.int(2, 9), s = c * k;
    const a = r.int(1, s - 1), b = s - a;
    return W(`(${a} + ${b}) : ${c}`, [`Najpierw nawias: $${a} + ${b} = ${s}$.`, `Potem dzielenie: $${s} : ${c} = ${k}$.`], k);
  },
  (r) => {
    const c = r.int(1, 12), b = c + r.int(1, 12), a = r.int(2, 9);
    return W(`${a} \\cdot (${b} - ${c})`, [`Najpierw nawias: $${b} - ${c} = ${b - c}$.`, `Potem mnożenie: $${a} \\cdot ${b - c} = ${a * (b - c)}$.`], a * (b - c));
  },
  (r) => {
    const a = r.int(2, 30), b = r.int(2, 9);
    return W(`${a} + ${b}^2`, [`Najpierw potęga: $${b}^2 = ${b} \\cdot ${b} = ${b * b}$.`, `Potem dodawanie: $${a} + ${b * b} = ${a + b * b}$.`], a + b * b);
  },
  (r) => {
    let a, b, c;
    do {
      a = r.int(4, 10); b = r.int(2, 9); c = r.int(2, 9);
    } while (b * c >= a * a);
    return W(`${a}^2 - ${b} \\cdot ${c}`, [`Najpierw potęga: $${a}^2 = ${a} \\cdot ${a} = ${a * a}$.`, `Potem mnożenie: $${b} \\cdot ${c} = ${b * c}$.`, `Na końcu odejmowanie: $${a * a} - ${b * c} = ${a * a - b * c}$.`], a * a - b * c);
  },
  (r) => {
    const a = r.int(1, 5), b = r.int(1, 5);
    const s = a + b;
    return W(`(${a} + ${b})^2`, [`Najpierw nawias: $${a} + ${b} = ${s}$.`, `Potem potęga: $${s}^2 = ${s} \\cdot ${s} = ${s * s}$.`], s * s);
  },
  (r) => {
    const c = r.int(2, 5), a = r.int(2, 6), b = r.int(2, 20);
    return W(`${c} \\cdot ${a}^2 + ${b}`, [`Najpierw potęga: $${a}^2 = ${a * a}$.`, `Potem mnożenie: $${c} \\cdot ${a * a} = ${c * a * a}$.`, `Na końcu dodawanie: $${c * a * a} + ${b} = ${c * a * a + b}$.`], c * a * a + b);
  },
  (r) => {
    const a = r.int(2, 4), a3 = a * a * a, b = r.int(1, a3 - 1);
    return W(`${a}^3 - ${b}`, [`Najpierw potęga: $${a}^3 = ${a} \\cdot ${a} \\cdot ${a} = ${a3}$.`, `Potem odejmowanie: $${a3} - ${b} = ${a3 - b}$.`], a3 - b);
  },
];

const TRESCI_WYRAZENIA = [(t) => `Oblicz $${t}$.`, (t) => `Oblicz wartość wyrażenia $${t}$.`, (t) => `Ile jest równe $${t}$?`];

/** Odmiana rzeczownika po liczebniku: dwa – dla 2–4 (bez 12–14), piec – dla pozostałych. */
const licz = (n, [dwa, piec]) => (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? dwa : piec);

// --- Rysunki: współrzędne liczymy ze wzorów (równe odstępy, kwadraty naprawdę kwadratowe, liczby kropek i kratek jak w tekście).
const r1 = (x) => Math.round(x * 10) / 10;

/** Kropki w `rz` rzędach po `kol` kropek; środek lewej górnej kropki w (x0, y0), odstęp d. */
function kropki(x0, y0, rz, kol, d, r = 4) {
  let s = "";
  for (let i = 0; i < rz; i++) for (let j = 0; j < kol; j++) s += `<circle class="k" cx="${r1(x0 + j * d)}" cy="${r1(y0 + i * d)}" r="${r}"/>`;
  return s;
}

/**
 * Oś liczbowa od `od` do `koniec`: kreski co `krok`, podpisane co `duze`.
 * punkty: [{ n, lit, wyr }] – kropka na liczbie n z podpisem nad nią (wyr: dodatkowe kółko);
 * klamry: [{ a, b, tekst, kreskowa }] – klamra pod osią z podpisem.
 */
function osLiczbowa({ od, koniec, krok, duze, punkty = [], klamry = [] }) {
  const x0 = 24, x1 = 276, Y = 56, Yk = 98;
  const sx = (n) => r1(x0 + ((n - od) / (koniec - od)) * (x1 - x0));
  const duzeKr = [], maleKr = [], liczby = [];
  for (let n = od; n <= koniec; n += krok) {
    const x = sx(n);
    if (n % duze === 0) {
      duzeKr.push(`M${x} ${Y - 7}V${Y + 7}`);
      liczby.push(`<text x="${x}" y="${Y + 26}" text-anchor="middle">${n}</text>`);
    } else maleKr.push(`M${x} ${Y - 4}V${Y + 4}`);
  }
  let s = `<svg viewBox="0 0 300 ${klamry.length ? Yk + 28 : 92}"><line class="l" x1="${x0 - 12}" y1="${Y}" x2="${x1 + 12}" y2="${Y}"/>`;
  if (maleKr.length) s += `<path class="os" d="${maleKr.join("")}"/>`;
  s += `<path class="l" d="${duzeKr.join("")}"/>${liczby.join("")}`;
  for (const p of punkty) {
    const x = sx(p.n);
    if (p.wyr) s += `<circle class="a" cx="${x}" cy="${Y}" r="8"/>`;
    s += `<circle class="k" cx="${x}" cy="${Y}" r="4.5"/>`;
    if (p.lit) s += `<text class="${p.wyr ? "ta" : "t"}" x="${x}" y="${Y - 18}" text-anchor="middle">${p.lit}</text>`;
  }
  for (const k of klamry) {
    const a = r1(sx(k.a) + 2), b = r1(sx(k.b) - 2);
    s += `<path class="${k.kreskowa ? "p" : "a"}" d="M${a} ${Yk - 7}V${Yk}H${b}V${Yk - 7}"/>`
      + `<text class="${k.kreskowa ? "tm" : "ta"}" x="${r1((a + b) / 2)}" y="${Yk + 20}" text-anchor="middle">${k.tekst}</text>`;
  }
  return s + "</svg>";
}

/** Rysunek: 17 cukierków dla 5 dzieci – 5 grup po 3 kropki i 2 kropki reszty (z kółkami). */
function rysReszta() {
  const szer = 2 * 14 + 16;
  let s = `<svg viewBox="0 0 300 150"><text class="tm" x="24" y="16">5 dzieci, każde dostaje 3 cukierki</text>`;
  for (let g = 0; g < 5; g++) {
    const x = 24 + g * (szer + 8);
    s += `<rect class="w" x="${x}" y="24" width="${szer}" height="28"/>` + kropki(x + 8, 38, 1, 3, 14, 4);
  }
  s += `<rect class="w2" x="24" y="78" width="30" height="28"/>` + kropki(32, 92, 1, 2, 14, 4);
  s += `<circle class="a" cx="32" cy="92" r="7"/><circle class="a" cx="46" cy="92" r="7"/>`;
  s += `<text class="ta" x="64" y="97">zostają 2 cukierki (reszta)</text>`;
  return s + `<text x="150" y="136" text-anchor="middle">17 : 5 = 3 reszta 2</text></svg>`;
}

/** Rysunek: oś liczbowa 0–30 z wielokrotnościami szóstki; 29 = 4 · 6 + 5. */
function rysOsReszta() {
  return osLiczbowa({
    od: 0, koniec: 30, krok: 1, duze: 6,
    punkty: [{ n: 29, lit: "29", wyr: true }],
    klamry: [{ a: 0, b: 24, tekst: "4 · 6 = 24" }, { a: 24, b: 29, tekst: "reszta 5" }],
  });
}

/** Rysunek: 23 osoby w samochodach po 4 osoby – 5 pełnych samochodów i szósty z 3 osobami. */
function rysSamochody() {
  const szer = 3 * 12 + 16;
  let s = `<svg viewBox="0 0 300 130">`;
  for (let i = 0; i < 6; i++) {
    const x = 14 + (i % 3) * (szer + 10), y = 12 + Math.floor(i / 3) * 40;
    s += `<rect class="${i < 5 ? "w" : "w2"}" x="${x}" y="${y}" width="${szer}" height="28"/>` + kropki(x + 8, y + 14, 1, i < 5 ? 4 : 3, 12, 3.5);
  }
  s += `<text x="204" y="36">23 : 4</text><text class="ta" x="204" y="56">= 5 reszta 3</text>`;
  s += `<text x="14" y="104">5 pełnych samochodów po 4 osoby</text><text class="ta" x="14" y="124">1 niepełny samochód: 3 osoby</text>`;
  return s + "</svg>";
}

/** Rysunek: dzielniki liczby 20 jako prostokąty z kropek: 1 · 20, 2 · 10, 4 · 5 (po 20 kropek). */
function rysDzielniki20() {
  const d = 12;
  const blok = (rz, kol, y, kl) => {
    const cy = y + 8;
    const wys = (rz - 1) * d + 16, szer = (kol - 1) * d + 16;
    return `<rect class="${kl}" x="52" y="${y}" width="${szer}" height="${wys}"/>` + kropki(60, cy, rz, kol, d, 3.5)
      + `<text x="8" y="${r1(cy + ((rz - 1) * d) / 2 + 4)}">${rz} · ${kol}</text>`;
  };
  return `<svg viewBox="0 0 300 158">` + blok(1, 20, 6, "w") + blok(2, 10, 34, "w2") + blok(4, 5, 72, "w")
    + `<text class="ta" x="150" y="148" text-anchor="middle">dzielniki: 1, 2, 4, 5, 10, 20</text></svg>`;
}

/** Rysunek: kwadrat 7 × 7 z kratek (49 kratek, kratka 16 × 16). */
function rysKwadrat7() {
  const c = 16, n = 7, x0 = 28, y0 = 22;
  let kr = "";
  for (let i = 0; i <= n; i++) kr += `M${x0 + i * c} ${y0}V${y0 + n * c}M${x0} ${y0 + i * c}H${x0 + n * c}`;
  return `<svg viewBox="0 0 300 146"><rect class="w" x="${x0}" y="${y0}" width="${n * c}" height="${n * c}"/><path class="l" d="${kr}"/>`
    + `<text class="tm" x="${x0 + (n * c) / 2}" y="14" text-anchor="middle">7</text><text class="tm" x="14" y="${y0 + (n * c) / 2 + 4}" text-anchor="middle">7</text>`
    + `<text x="160" y="60">7 rzędów</text><text x="160" y="80">po 7 kratek</text><text class="ta" x="160" y="108">7² = 7 · 7 = 49</text></svg>`;
}

/** Rysunek: sześcian 2 × 2 × 2 z klocków w rzucie ukośnym (widać 3 ściany po 4 kratki; razem 8 klocków). */
function rysSzescian2() {
  const s = 34, u = 15, v = -15, fx = 24, fy = 44;
  const P = (i, j, k) => `${r1(fx + i * s + k * u)} ${r1(fy + j * s + k * v)}`;
  const wielokat = (kl, a, b, c, d) => `<polygon class="${kl}" points="${[a, b, c, d].map((p) => p.replace(" ", ",")).join(" ")}"/>`;
  let t = wielokat("w", P(0, 0, 0), P(2, 0, 0), P(2, 2, 0), P(0, 2, 0));
  t += wielokat("w2", P(0, 0, 0), P(2, 0, 0), P(2, 0, 2), P(0, 0, 2));
  t += wielokat("w", P(2, 0, 0), P(2, 0, 2), P(2, 2, 2), P(2, 2, 0));
  let kr = "";
  for (let a = 0; a <= 2; a++) {
    kr += `M${P(a, 0, 0)}L${P(a, 2, 0)}M${P(0, a, 0)}L${P(2, a, 0)}`; // przód
    kr += `M${P(a, 0, 0)}L${P(a, 0, 2)}M${P(0, 0, a)}L${P(2, 0, a)}`; // góra
    kr += `M${P(2, a, 0)}L${P(2, a, 2)}M${P(2, 0, a)}L${P(2, 2, a)}`; // bok
  }
  return `<svg viewBox="0 0 300 130">${t}<path class="l" d="${kr}"/>`
    + `<text x="148" y="40">2 klocki na długość</text><text x="148" y="62">2 klocki na szerokość</text><text x="148" y="84">2 klocki na wysokość</text>`
    + `<text class="ta" x="148" y="112">2 · 2 · 2 = 8 klocków</text></svg>`;
}

/** Rysunek: kolejne kroki liczenia wyrażenia 2 + (7 − 3) · 2² (każdy krok skraca zapis). */
function rysKolejnosc() {
  const wiersze = [
    ["2 + (7 − 3) · 2²", "", "całe wyrażenie"],
    ["2 + <tspan class=\"ta\">4</tspan> · 2²", "1", "nawias: 7 − 3 = 4"],
    ["2 + 4 · <tspan class=\"ta\">4</tspan>", "2", "potęga: 2² = 4"],
    ["2 + <tspan class=\"ta\">16</tspan>", "3", "mnożenie: 4 · 4 = 16"],
    ["<tspan class=\"ta\">18</tspan>", "4", "dodawanie: 2 + 16 = 18"],
  ];
  let s = `<svg viewBox="0 0 300 142">`;
  wiersze.forEach(([tekst, nr, opis], i) => {
    const y = 22 + i * 28;
    if (nr) s += `<circle class="a" cx="18" cy="${y - 4}" r="9"/><text class="tm" x="18" y="${y}" text-anchor="middle">${nr}</text>`;
    s += `<text x="44" y="${y}">${tekst}</text><text class="tm" x="164" y="${y}">${opis}</text>`;
  });
  return s + "</svg>";
}

/**
 * Zadania z życia o dzieleniu z resztą. n – liczba rzeczy (zakres), k – ile w jednym pojemniku,
 * f – odmiana „po k …”, wstep(N, k) – początek zadania, pytania: pelne / zostaje / trzeba.
 */
const ZYCIE = [
  {
    N: [25, 95], k: [6, 10], f: ["jajka", "jajek"], poj: "wytłaczanek", lok: "wytłaczankach", potrzeba: "Ile wytłaczanek potrzeba na wszystkie jajka?", jeszcze: "jeszcze jednej wytłaczanki",
    wstep: (N, k) => `W sklepie jest $${N}$ ${licz(N, ["jajka", "jajek"])}. Sprzedawca układa je w wytłaczankach po $${k}$ ${licz(k, ["jajka", "jajek"])}.`,
    rz: "jajek",
  },
  {
    N: [21, 34], k: [4, 5, 6], f: ["osoby", "osób"], poj: "drużyn", lok: "drużynach", potrzeba: "Ile będzie drużyn, jeśli ostatnia może być niepełna?", jeszcze: "jeszcze jednej drużyny",
    wstep: (N, k) => `W klasie jest $${N}$ ${licz(N, ["uczniów", "uczniów"])}. Nauczyciel dzieli ich na drużyny po $${k}$ ${licz(k, ["osoby", "osób"])}.`,
    rz: "osób",
  },
  {
    N: [17, 48], k: [4, 5], f: ["osoby", "osób"], poj: "samochodów", lok: "samochodach", potrzeba: "Ile samochodów potrzeba, żeby zabrać wszystkich?", jeszcze: "jeszcze jednego samochodu",
    wstep: (N, k) => `Na wycieczkę ${licz(N, ["jadą", "jedzie"])} $${N}$ ${licz(N, ["osoby", "osób"])}. W jednym samochodzie ${licz(k, ["mieszczą", "mieści"])} się $${k}$ ${licz(k, ["osoby", "osób"])}.`,
    rz: "osób",
  },
  {
    N: [21, 31], k: [2, 2], f: ["osoby", "osób"], poj: "ławek", lok: "ławkach", potrzeba: "Ile ławek potrzeba, żeby wszyscy usiedli?", jeszcze: "jeszcze jednej ławki",
    wstep: (N, k) => `W sali jest $${N}$ ${licz(N, ["uczniów", "uczniów"])}. Siadają w ławkach po $${k}$ ${licz(k, ["osoby", "osób"])}.`,
    rz: "uczniów",
  },
  {
    N: [30, 100], k: [8, 12], f: ["ciastka", "ciastek"], poj: "pudełek", lok: "pudełkach", potrzeba: "Ile pudełek potrzeba na wszystkie ciastka?", jeszcze: "jeszcze jednego pudełka",
    wstep: (N, k) => `W cukierni upieczono $${N}$ ${licz(N, ["ciastka", "ciastek"])}. Pakuje się je do pudełek po $${k}$ ${licz(k, ["ciastka", "ciastek"])}.`,
    rz: "ciastek",
  },
  {
    N: [110, 290], k: [50, 50], f: ["osoby", "osób"], poj: "autokarów", lok: "autokarach", potrzeba: "Ile autokarów potrzeba, żeby zabrać wszystkich?", jeszcze: "jeszcze jednego autokaru",
    wstep: (N, k) => `Na zawody ${licz(N, ["jadą", "jedzie"])} $${N}$ ${licz(N, ["osoby", "osób"])}. W jednym autokarze jest $${k}$ miejsc.`,
    rz: "osób",
  },
];

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 1. Dzielenie z resztą
    {
      id: "dzielenie-z-reszta",
      nazwa: "Dzielenie z resztą",
      sciaga: [
        {
          nazwa: "Nazwy liczb w dzieleniu",
          slownie: "Każda liczba w dzieleniu ma swoją nazwę. Dzielna to liczba, którą dzielimy. Dzielnik to liczba, przez którą dzielimy. Iloraz to wynik dzielenia.",
          tex: "24:6=4",
          litery: "$24$ to dzielna, $6$ to dzielnik, $4$ to iloraz.",
          przyklad: "W dzieleniu $24 : 6 = 4$ liczba $24$ to dzielna, $6$ to dzielnik, a $4$ to iloraz. Gdy dzielenie nie wychodzi równo, oprócz ilorazu jest jeszcze reszta.",
          uwaga: "Nie myl dzielnej z dzielnikiem. W dzieleniu $24 : 6$ dzielnik to $6$, a nie $24$.",
        },
        {
          nazwa: "Co to jest reszta",
          slownie: "Gdy nie da się podzielić po równo, część rzeczy zostaje. To, co zostaje, nazywamy resztą.",
          tex: "17:5=3\\text{ reszta }2",
          przyklad: "$17$ cukierków dzielimy po równo między $5$ dzieci. Każde dostaje $3$ cukierki i zostają $2$ cukierki. Zapisujemy: $17 : 5 = 3$ reszta $2$.",
          uwaga: "Reszta to nie iloraz. Iloraz to $3$ (tyle dostaje każde dziecko), a reszta to $2$ (tyle zostało).",
          rysunek: rysReszta(),
        },
        {
          nazwa: "Gdy reszta jest zerem",
          slownie: "Czasem dzielenie wychodzi równo i nic nie zostaje. Wtedy reszta jest równa $0$. Mówimy, że dzielenie wykonuje się bez reszty.",
          tex: "20:5=4",
          przyklad: "$20 : 5 = 4$, bo $4 \\cdot 5 = 20$. Nic nie zostaje, więc reszta to $0$. Zapisujemy po prostu $20 : 5 = 4$.",
          uwaga: "Gdy reszta to $0$, nie dodawaj $1$ do ilorazu. Wszystkie grupy są pełne, więc potrzeba ich tyle, ile wynosi iloraz.",
        },
        {
          nazwa: "Reszta jest mniejsza od dzielnika",
          slownie: "Reszta jest zawsze mniejsza od dzielnika. Gdyby była równa dzielnikowi albo większa, dałoby się jeszcze raz podzielić.",
          tex: "\\text{reszta}<\\text{dzielnik}",
          przyklad: "Dzieląc przez $4$, możemy dostać resztę $0$, $1$, $2$ albo $3$. Reszta $4$ jest niemożliwa, bo wtedy da się jeszcze raz wziąć $4$.",
          uwaga: "Jeśli wyszła reszta równa dzielnikowi albo większa, iloraz jest za mały. Zwiększ go i policz resztę jeszcze raz.",
        },
        {
          nazwa: "Jak dzielić z resztą",
          slownie: "Wielokrotności liczby dostajesz, mnożąc ją przez $1$, $2$, $3$ i dalej. Szukamy największej wielokrotności dzielnika, która nie jest większa od dzielnej. Tyle razy dzielnik się mieści. Resztę liczymy odejmowaniem.",
          tex: "29:6=4\\text{ reszta }5",
          przyklad: "$29 : 6$. Wielokrotności szóstki to $6$, $12$, $18$, $24$, $30$. Liczba $30$ jest już za duża, więc bierzemy $24 = 4 \\cdot 6$. Iloraz to $4$, a reszta to $29 - 24 = 5$.",
          uwaga: "Wielokrotność nie może być większa od dzielnej, bo nie dałoby się odjąć. Bierz największą, która jeszcze się mieści.",
          rysunek: rysOsReszta(),
        },
        {
          nazwa: "Sprawdzanie dzielenia z resztą",
          slownie: "Wynik sprawdzamy mnożeniem i dodawaniem: iloraz razy dzielnik plus reszta musi dać dzielną.",
          tex: "3\\cdot 5+2=17",
          przyklad: "$29 : 6 = 4$ reszta $5$. Sprawdzenie: $4 \\cdot 6 + 5 = 24 + 5 = 29$. Zgadza się.",
          uwaga: "Nie zapomnij dodać reszty. Samo $4 \\cdot 6 = 24$ to jeszcze nie $29$.",
        },
        {
          nazwa: "Jaką liczbę dzielono",
          slownie: "Gdy znasz iloraz, dzielnik i resztę, odtworzysz dzielną. Mnożysz iloraz przez dzielnik i dodajesz resztę.",
          tex: "7\\cdot 6+4=46",
          przyklad: "Iloraz to $7$, dzielnik to $6$, a reszta to $4$. Dzielna: $7 \\cdot 6 + 4 = 42 + 4 = 46$. Sprawdzamy: $46 : 6 = 7$ reszta $4$.",
          uwaga: "Nie zapomnij dodać reszty. Samo $7 \\cdot 6 = 42$ to jeszcze nie dzielna.",
        },
        {
          nazwa: "Reszta w zadaniach",
          slownie: "W zadaniu sprawdź, o co pytają: o pełne grupy, o to, co zostało, czy o to, ile grup trzeba, żeby zmieściło się wszystko.",
          przyklad: "$23$ osoby jadą samochodami po $4$ osoby. $23 : 4 = 5$ reszta $3$. Pełnych samochodów jest $5$, a $3$ osoby zostają. Żeby zabrać wszystkich, potrzeba $6$ samochodów.",
          uwaga: "Gdy reszta jest większa od $0$, to na pytanie „ile grup potrzeba” odpowiedź to iloraz plus $1$. Gdy reszta to $0$, odpowiedź to sam iloraz.",
          rysunek: rysSamochody(),
        },
      ],
      jak: [
        "Zapisz dzielenie i wypisz kolejne wielokrotności dzielnika, aż dojdziesz do liczby tuż przed dzielną albo równej dzielnej.",
        "Weź największą wielokrotność, która nie jest większa od dzielnej. Ile razy dzielnik się w niej mieści, to jest iloraz.",
        "Odejmij tę wielokrotność od dzielnej. Wynik to reszta. Sprawdź, że jest mniejsza od dzielnika.",
        "Sprawdź mnożeniem i dodawaniem: iloraz razy dzielnik plus reszta. W zadaniu przeczytaj pytanie: czy chodzi o iloraz, o resztę, czy o iloraz plus $1$.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Oblicz $23 : 5$ z resztą. **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$, reszta $4$", "$4$, reszta $2$", "$4$, reszta $3$", "$5$, reszta $3$"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Która z liczb **może** być resztą z dzielenia przez $6$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$5$", "$7$", "$12$"],
          poprawna: 1,
        },
        {
          nr: "3",
          tresc: "Dzieląc pewną liczbę przez $7$, otrzymano iloraz $4$ i resztę $3$. Jaką liczbę dzielono? **Wybierz właściwą odpowiedź.**",
          opcje: ["$14$", "$28$", "$25$", "$31$"],
          poprawna: 3,
        },
        {
          nr: "4",
          tresc: "Na wycieczkę jedzie $38$ osób. W jednym samochodzie mieści się $5$ osób. Ile samochodów potrzeba, żeby zabrać wszystkich? **Wybierz właściwą odpowiedź.**",
          opcje: ["$8$", "$7$", "$3$", "$190$"],
          poprawna: 0,
        },
        {
          nr: "5",
          tresc: "Wiadomo, że $47 : 6 = 7$ reszta $5$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$7 \\cdot 6 + 5 = 47$", litery: "PF", poprawna: 0 },
            { tekst: "Reszta $5$ jest mniejsza od dzielnika $6$.", litery: "PF", poprawna: 0 },
            { tekst: "Dzieląc $47$ przez $6$, dostajemy iloraz $8$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "6",
          tresc: "Oblicz $52 : 9$ z resztą. **Wybierz właściwą odpowiedź.**",
          opcje: ["$5$, reszta $7$", "$4$, reszta $16$", "$7$, reszta $5$", "$6$, reszta $2$"],
          poprawna: 0,
        },
        {
          nr: "7",
          tresc: "W jednym pudełku mieści się $6$ jajek. Ile pudełek potrzeba, żeby zapakować $50$ jajek? **Wybierz właściwą odpowiedź.**",
          opcje: ["$8$", "$7$", "$9$", "$300$"],
          poprawna: 2,
        },
        {
          nr: "8",
          tresc: "Rozdajemy $34$ cukierki po równo między $5$ dzieci. Ile cukierków zostanie? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$3$", "$5$", "$4$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "9",
          punkty: 2,
          tresc: "Z wstążki o długości $50$ cm odcinamy kawałki po $6$ cm. Ile takich kawałków można uciąć? Ile centymetrów wstążki zostanie? **Zapisz obliczenia.**",
          rozwiazanie: "Dzielimy z resztą: $50 : 6$. Wielokrotności szóstki: $6 \\cdot 8 = 48$, a $6 \\cdot 9 = 54$ jest już za dużo.\n\nIloraz to $8$, a reszta to $50 - 48 = 2$.\n\nSprawdzenie: $8 \\cdot 6 + 2 = 48 + 2 = 50$.\n\nOdpowiedź: Można uciąć $8$ kawałków i zostanie $2$ cm wstążki.",
        },
        {
          nr: "10",
          punkty: 2,
          tresc: "W klasie jest $29$ uczniów. Nauczyciel ustawia ich w rzędy po $4$ osoby. Ile jest pełnych rzędów? Ile osób stanie w ostatnim, niepełnym rzędzie? Ile rzędów trzeba w sumie? **Zapisz obliczenia.**",
          rozwiazanie: "Dzielimy z resztą: $29 : 4$. Mamy $4 \\cdot 7 = 28$, a $4 \\cdot 8 = 32$ to za dużo.\n\nIloraz to $7$, a reszta to $29 - 28 = 1$.\n\nPełnych rzędów jest $7$, a w ostatnim rzędzie stoi $1$ osoba. Żeby ustawić wszystkich, potrzeba jeszcze jednego rzędu: $7 + 1 = 8$ rzędów.\n\nOdpowiedź: Pełnych rzędów jest $7$, w ostatnim rzędzie stoi $1$ osoba, a w sumie trzeba $8$ rzędów.",
        },
        {
          nr: "11",
          punkty: 2,
          tresc: "Dzieląc pewną liczbę przez $8$, otrzymano iloraz $9$ i resztę $5$. Jaką liczbę dzielono? Sprawdź wynik dzieleniem. **Zapisz obliczenia.**",
          rozwiazanie: "Dzielna to iloraz razy dzielnik plus reszta.\n\n$9 \\cdot 8 = 72$, a potem $72 + 5 = 77$.\n\nSprawdzenie: $77 : 8$. Mamy $8 \\cdot 9 = 72$, a $77 - 72 = 5$. Reszta $5$ jest mniejsza od $8$, więc dzielenie jest dobre.\n\nOdpowiedź: Dzielono liczbę $77$.",
        },
        {
          nr: "12",
          punkty: 2,
          tresc: "Wypisz wszystkie liczby od $30$ do $40$, które przy dzieleniu przez $7$ dają resztę $3$. **Zapisz obliczenia.**",
          rozwiazanie: "Liczba z resztą $3$ to wielokrotność siódemki plus $3$.\n\n$7 \\cdot 4 = 28$, więc $28 + 3 = 31$. To liczba z przedziału.\n\n$7 \\cdot 5 = 35$, więc $35 + 3 = 38$. To też liczba z przedziału.\n\n$7 \\cdot 6 = 42$, więc $42 + 3 = 45$. To już za dużo.\n\nSprawdzenie: $31 : 7 = 4$ reszta $3$ oraz $38 : 7 = 5$ reszta $3$.\n\nOdpowiedź: Są to liczby $31$ i $38$.",
        },
      ],
      generatory: [
        {
          id: "dzielenie-reszta",
          nazwa: "Iloraz i reszta",
          opis: "Podziel liczbę z resztą i wpisz iloraz oraz resztę albo odtwórz liczbę, którą dzielono.",
          generuj(r) {
            const b = r.int(3, 9);
            const k = r.int(2, 12);
            if (r.chance(0.8)) {
              const reszta = r.chance(0.15) ? 0 : r.int(1, b - 1);
              const N = b * k + reszta;
              const tresc = r.pick([
                `Podziel z resztą $${N} : ${b}$. Wpisz iloraz i resztę.`,
                `Oblicz $${N} : ${b}$ z resztą.`,
                `Jaki jest iloraz, a jaka reszta w dzieleniu $${N}$ przez $${b}$?`,
              ]);
              return {
                tresc,
                pola: [
                  { id: "i", typ: "liczba", etykieta: "Iloraz" },
                  { id: "r", typ: "liczba", etykieta: "Reszta" },
                ],
                odpowiedz: { i: k, r: reszta },
                wynik: `$${N} : ${b} = ${k}$ reszta $${reszta}$`,
                rozwiazanie: [
                  `Szukamy największej wielokrotności liczby $${b}$, która nie jest większa od $${N}$: $${b} \\cdot ${k} = ${b * k}$.`,
                  `Następna wielokrotność, $${b} \\cdot ${k + 1} = ${b * (k + 1)}$, jest już za duża, więc iloraz to $${k}$.`,
                  reszta === 0
                    ? `Reszta: $${N} - ${b * k} = 0$. Nic nie zostaje, bo liczba $${N}$ dzieli się przez $${b}$ bez reszty.`
                    : `Reszta: $${N} - ${b * k} = ${reszta}$.`,
                  reszta === 0 ? `Sprawdzenie: $${k} \\cdot ${b} = ${N}$.` : `Sprawdzenie: $${k} \\cdot ${b} + ${reszta} = ${N}$.`,
                ],
              };
            }
            const reszta = r.int(1, b - 1);
            const N = b * k + reszta;
            return {
              tresc: `Dzieląc pewną liczbę przez $${b}$, otrzymano iloraz $${k}$ i resztę $${reszta}$. Jaką liczbę dzielono?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Dzielna" }],
              odpowiedz: { w: N },
              wynik: `$${N}$`,
              rozwiazanie: [
                `Dzielną sprawdzamy tak: iloraz razy dzielnik plus reszta.`,
                `$${k} \\cdot ${b} = ${k * b}$.`,
                `$${k * b} + ${reszta} = ${N}$.`,
              ],
            };
          },
        },
        {
          id: "dzielenie-reszta-zadanie",
          nazwa: "Zadanie z resztą",
          opis: "Rzeczy wkładamy do pojemników po tyle samo: ile pojemników zapełnimy, ile rzeczy zostanie albo ile pojemników trzeba.",
          generuj(r) {
            const c = r.pick(SCENARIUSZE);
            const tryb = r.int(0, 2);
            const k = r.int(3, 9);
            const q = r.int(2, 9);
            const reszta = r.int(1, k - 1);
            const N = k * q + reszta;
            const wstep = `${wielka(c.rz)} jest razem $${N}$. Wkładamy je do ${c.gen}, po $${k}$ w ${c.kazde}.`;
            const dziel = `$${N} : ${k} = ${q}$ reszta $${reszta}$`;
            const sprawdzenie = `Sprawdzenie: $${q} \\cdot ${k} + ${reszta} = ${N}$.`;
            if (tryb === 0) {
              return {
                tresc: `${wstep} Ile ${c.gen} będzie pełnych?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pełnych" }],
                odpowiedz: { w: q },
                wynik: `$${q}$`,
                rozwiazanie: [`Dzielimy z resztą: ${dziel}.`, `Iloraz mówi, ile jest pełnych grup po $${k}$: $${q}$.`, sprawdzenie],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `${wstep} Ile ${c.rz} zostanie, gdy zapełnimy tyle ${c.gen}, ile się da?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Zostanie" }],
                odpowiedz: { w: reszta },
                wynik: `$${reszta}$`,
                rozwiazanie: [`Dzielimy z resztą: ${dziel}.`, `Reszta mówi, ile zostało: $${reszta}$.`, sprawdzenie],
              };
            }
            return {
              tresc: `${wstep} Ile ${c.gen} potrzeba, żeby zmieścić wszystkie ${c.bie}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Potrzeba" }],
              odpowiedz: { w: q + 1 },
              wynik: `$${q + 1}$`,
              rozwiazanie: [
                `Dzielimy z resztą: ${dziel}.`,
                `${licz(q, ["Pełne są", "Pełnych jest"])} $${q}$. Reszta to $${reszta}$, więc nie wszystko się zmieściło. Trzeba jeszcze jednej, niepełnej grupy.`,
                `$${q} + 1 = ${q + 1}$.`,
              ],
            };
          },
        },
        {
          id: "dzielenie-reszta-zycie",
          nazwa: "Zadanie z życia",
          opis: "Jajka w wytłaczankach, uczniowie w drużynach, ludzie w samochodach: ile pełnych grup, ile zostanie, ile grup trzeba (także gdy nic nie zostaje).",
          generuj(r) {
            const nr = r.int(0, ZYCIE.length);
            if (nr === ZYCIE.length) {
              // cukierki dzielone po równo między dzieci
              const k = r.int(3, 8), q = r.int(3, 12);
              const reszta = r.chance(0.2) ? 0 : r.int(1, k - 1);
              const N = k * q + reszta;
              const wstep = `Rozdajemy $${N}$ ${licz(N, ["cukierki", "cukierków"])} po równo między $${k}$ ${licz(k, ["dzieci", "dzieci"])}.`;
              const dziel = `$${N} : ${k} = ${q}$${reszta ? ` reszta $${reszta}$` : ""}`;
              if (r.chance(0.5)) {
                return {
                  tresc: `${wstep} Ile cukierków dostanie każde dziecko?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Każde dostanie" }],
                  odpowiedz: { w: q },
                  wynik: `$${q}$`,
                  rozwiazanie: [`Dzielimy z resztą: ${dziel}.`, `Iloraz mówi, ile dostaje każde dziecko: $${q}$.`],
                };
              }
              return {
                tresc: `${wstep} Ile cukierków zostanie?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Zostanie" }],
                odpowiedz: { w: reszta },
                wynik: `$${reszta}$`,
                rozwiazanie: [
                  `Dzielimy z resztą: ${dziel}.`,
                  reszta === 0
                    ? `Reszta to $0$. Dzielenie wychodzi bez reszty, więc nie zostaje żaden cukierek.`
                    : `Reszta mówi, ile zostało: $${reszta}$.`,
                  reszta === 0 ? `Sprawdzenie: $${q} \\cdot ${k} = ${N}$.` : `Sprawdzenie: $${q} \\cdot ${k} + ${reszta} = ${N}$.`,
                ],
              };
            }
            const c = ZYCIE[nr];
            const k = r.pick(c.k);
            const q = r.int(Math.ceil(c.N[0] / k), Math.floor(c.N[1] / k));
            const reszta = r.chance(0.2) ? 0 : r.int(1, k - 1);
            const N = k * q + reszta;
            const dziel = `$${N} : ${k} = ${q}$${reszta ? ` reszta $${reszta}$` : ""}`;
            const spr = reszta === 0 ? `Sprawdzenie: $${q} \\cdot ${k} = ${N}$.` : `Sprawdzenie: $${q} \\cdot ${k} + ${reszta} = ${N}$.`;
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              return {
                tresc: `${c.wstep(N, k)} Ile jest pełnych ${c.poj}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pełnych" }],
                odpowiedz: { w: q },
                wynik: `$${q}$`,
                rozwiazanie: [`Dzielimy z resztą: ${dziel}.`, `Iloraz mówi, ile jest pełnych grup po $${k}$: $${q}$.`, spr],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `${c.wstep(N, k)} ${c.rz === "uczniów" ? "Ilu" : "Ile"} ${c.rz} nie zmieści się w pełnych ${c.lok}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Nie zmieści się" }],
                odpowiedz: { w: reszta },
                wynik: `$${reszta}$`,
                rozwiazanie: [
                  `Dzielimy z resztą: ${dziel}.`,
                  reszta === 0 ? `Reszta to $0$. Dzielenie wychodzi bez reszty, więc wszystko się mieści.` : `Reszta mówi, ile zostało: $${reszta}$.`,
                  spr,
                ],
              };
            }
            return {
              tresc: `${c.wstep(N, k)} ${c.potrzeba}`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Potrzeba" }],
              odpowiedz: { w: reszta === 0 ? q : q + 1 },
              wynik: `$${reszta === 0 ? q : q + 1}$`,
              rozwiazanie: [
                `Dzielimy z resztą: ${dziel}.`,
                reszta === 0
                  ? `Reszta to $0$, więc wszystkie grupy są pełne. Potrzeba tylu, ile wynosi iloraz: $${q}$.`
                  : `${licz(q, ["Pełne są", "Pełnych jest"])} $${q}$. Reszta jest większa od $0$, więc potrzeba ${c.jeszcze}: $${q} + 1 = ${q + 1}$.`,
                spr,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 2. Podzielność
    {
      id: "podzielnosc",
      nazwa: "Podzielność",
      sciaga: [
        {
          nazwa: "Dzielnik i wielokrotność",
          slownie: "Gdy jedna liczba dzieli się przez drugą bez reszty, mówimy, że jest przez nią podzielna. Liczba, przez którą dzielimy, to dzielnik. Liczba, która dzieli się przez dzielnik, to wielokrotność.",
          tex: "24:6=4\\text{ reszta }0",
          przyklad: "$24 : 6 = 4$ bez reszty. Liczba $24$ jest podzielna przez $6$. Liczba $6$ jest dzielnikiem liczby $24$, a $24$ jest wielokrotnością liczby $6$. Wielokrotności szóstki to $6$, $12$, $18$, $24$, $30$.",
          uwaga: "Dzielnik nie jest większy od liczby, a wielokrotność nie jest mniejsza. $6$ jest dzielnikiem liczby $24$, a nie odwrotnie.",
        },
        {
          nazwa: "Wielokrotności liczby",
          slownie: "Wielokrotności liczby dostajesz, gdy mnożysz ją przez $1$, $2$, $3$, $4$ i dalej. Każda wielokrotność dzieli się przez tę liczbę bez reszty.",
          tex: "7\\cdot1=7\\qquad 7\\cdot2=14\\qquad 7\\cdot3=21",
          przyklad: "Wielokrotności siódemki: $7$, $14$, $21$, $28$, $35$, $42$. Szósta wielokrotność to $6 \\cdot 7 = 42$. Najmniejsza wielokrotność liczby $7$ większa od $30$ to $35$.",
          uwaga: "Wielokrotności rosną i nie mają końca. Dzielników jest za to tylko kilka.",
        },
        {
          nazwa: "Podzielność przez 2, 5 i 10",
          slownie: "Zasady, po których poznasz podzielność bez dzielenia, nazywamy cechami podzielności. Tu patrzymy na ostatnią cyfrę. Liczba jest podzielna przez $2$, gdy kończy się cyfrą $0$, $2$, $4$, $6$ albo $8$ (jest parzysta). Przez $5$, gdy kończy się cyfrą $0$ albo $5$. Przez $10$, gdy kończy się cyfrą $0$.",
          tex: "\\text{przez }2:\\ 0,2,4,6,8\\qquad\\text{przez }5:\\ 0,5\\qquad\\text{przez }10:\\ 0",
          przyklad: "$340$ jest podzielna przez $2$, $5$ i $10$. $275$ jest podzielna tylko przez $5$. $128$ jest podzielna tylko przez $2$.",
          uwaga: "Liczba podzielna przez $10$ dzieli się też przez $2$ i przez $5$, ale nie odwrotnie: $15$ dzieli się przez $5$, a przez $10$ już nie.",
        },
        {
          nazwa: "Podzielność przez 100",
          slownie: "Liczba jest podzielna przez $100$, gdy kończy się dwoma zerami.",
          tex: "4500:100=45",
          przyklad: "$4500$ i $300$ są podzielne przez $100$. $4050$ nie jest, bo kończy się cyframi $50$, a nie $00$.",
          uwaga: "Jedno zero na końcu nie wystarcza. $4050$ dzieli się przez $10$, ale nie dzieli się przez $100$.",
        },
        {
          nazwa: "Podzielność przez 3 i 9",
          slownie: "Dodajemy wszystkie cyfry liczby. Jeśli suma dzieli się przez $3$, to cała liczba dzieli się przez $3$. Jeśli suma dzieli się przez $9$, to cała liczba dzieli się przez $9$.",
          tex: "4+6+2=12\\qquad 12:3=4",
          przyklad: "$462$: $4 + 6 + 2 = 12$. Liczba $12$ dzieli się przez $3$, ale nie przez $9$, więc $462$ jest podzielna przez $3$, a przez $9$ nie. $729$: $7 + 2 + 9 = 18$, a $18$ dzieli się przez $9$, więc $729$ dzieli się przez $9$ (i przez $3$).",
          uwaga: "Tu nie patrzymy na ostatnią cyfrę, tylko na sumę wszystkich cyfr. Liczba $21$ kończy się jedynką, a dzieli się przez $3$.",
        },
        {
          nazwa: "Brakująca cyfra",
          slownie: "Gdy w liczbie brakuje cyfry, użyj cechy podzielności. Dla $2$, $5$ i $10$ patrz na ostatnią cyfrę. Dla $3$ i $9$ dodaj znane cyfry i sprawdź, jakiej cyfry brakuje do sumy, która dzieli się przez $3$ albo przez $9$.",
          przyklad: "Liczba $4\\square 5$ ma być podzielna przez $3$. Suma znanych cyfr to $4 + 5 = 9$. Dodajemy cyfrę, żeby suma dzieliła się przez $3$: $9 + 0 = 9$, $9 + 3 = 12$, $9 + 6 = 15$, $9 + 9 = 18$. Pasują cyfry $0$, $3$, $6$ i $9$.",
          uwaga: "Wypróbuj wszystkie cyfry od $0$ do $9$. Często pasuje więcej niż jedna, a cyfra $0$ też jest cyfrą.",
        },
        {
          nazwa: "Jak znaleźć dzielniki",
          slownie: "Sprawdzamy po kolei liczby $1$, $2$, $3$ i dalej. Jeśli liczba dzieli się bez reszty, zapisujemy ją razem z jej parą. Kończymy, gdy pary zaczynają się powtarzać.",
          przyklad: "Dzielniki liczby $20$: $20 : 1 = 20$, więc $1$ i $20$. $20 : 2 = 10$, więc $2$ i $10$. Przez $3$ się nie dzieli. $20 : 4 = 5$, więc $4$ i $5$. Dalej pary się powtarzają. Dzielniki to $1$, $2$, $4$, $5$, $10$, $20$.",
          uwaga: "Pamiętaj o $1$ i o samej liczbie. Zawsze są jej dzielnikami.",
          rysunek: rysDzielniki20(),
        },
      ],
      jak: [
        "Zobacz, przez jaką liczbę pytają: przez $2$, $5$, $10$ i $100$ patrzymy na koniec liczby, a przez $3$ i $9$ liczymy sumę cyfr.",
        "Przy $3$ i $9$ dodaj wszystkie cyfry i sprawdź, czy suma dzieli się przez $3$ albo przez $9$.",
        "Gdy brakuje cyfry w liczbie, wypróbuj kolejne cyfry albo policz, ile brakuje do sumy podzielnej przez $3$ lub $9$.",
        "Szukając dzielników, sprawdzaj kolejne liczby od $1$ i zapisuj pary.",
      ],
      zadania: [
        {
          nr: "13",
          tresc: "Która z liczb jest podzielna przez $5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$512$", "$253$", "$405$", "$154$"],
          poprawna: 2,
        },
        {
          nr: "14",
          tresc: "Która z liczb jest podzielna przez $9$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$57$", "$126$", "$236$", "$145$"],
          poprawna: 1,
        },
        {
          nr: "15",
          tresc: "Jaką cyfrę trzeba wpisać w miejsce $\\square$ w liczbie $5\\square$, żeby liczba była podzielna przez $9$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$", "$5$", "$6$", "$4$"],
          poprawna: 3,
        },
        {
          nr: "16",
          tresc: "Rozważamy liczbę $7230$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Liczba $7230$ jest podzielna przez $10$.", litery: "PF", poprawna: 0 },
            { tekst: "Liczba $7230$ jest podzielna przez $100$.", litery: "PF", poprawna: 1 },
            { tekst: "Liczba $7230$ jest podzielna przez $3$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "17",
          tresc: "Która z liczb **nie** jest dzielnikiem liczby $20$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$8$", "$5$", "$10$"],
          poprawna: 1,
        },
        {
          nr: "18",
          tresc: "Która z liczb jest wielokrotnością liczby $7$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$56$", "$27$", "$17$", "$75$"],
          poprawna: 0,
        },
        {
          nr: "19",
          tresc: "Ile dzielników ma liczba $12$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$6$", "$5$", "$12$"],
          poprawna: 1,
        },
        {
          nr: "20",
          tresc: "Jaką cyfrę trzeba wpisać w miejsce $\\square$ w liczbie $3\\square 0$, żeby liczba była podzielna przez $9$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$9$", "$6$", "$0$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "21",
          punkty: 2,
          tresc: "Czy liczba $4230$ jest podzielna przez $2$, $3$, $5$, $9$, $10$ i $100$? Sprawdź każdą podzielność. **Zapisz obliczenia.**",
          rozwiazanie: "Liczba $4230$ kończy się cyfrą $0$, więc jest podzielna przez $2$, przez $5$ i przez $10$.\n\nKończy się cyframi $30$, a nie $00$, więc nie jest podzielna przez $100$.\n\nSuma cyfr: $4 + 2 + 3 + 0 = 9$. Liczba $9$ dzieli się przez $3$ i przez $9$, więc $4230$ jest podzielna przez $3$ i przez $9$.\n\nOdpowiedź: Liczba $4230$ jest podzielna przez $2$, $3$, $5$, $9$ i $10$, a nie jest podzielna przez $100$.",
        },
        {
          nr: "22",
          punkty: 2,
          tresc: "W klasie jest $24$ uczniów. Nauczycielka chce podzielić ich na równe grupy, w których jest więcej niż $1$ osoba i mniej niż $24$ osoby. Ile osób może być w jednej grupie? Wypisz wszystkie możliwości. **Zapisz obliczenia.**",
          rozwiazanie: "Szukamy dzielników liczby $24$, więc sprawdzamy kolejne liczby i zapisujemy pary.\n\n$24 : 1 = 24$, więc $1$ i $24$. Tych dwóch nie bierzemy, bo grupa ma mieć więcej niż $1$ osobę i mniej niż $24$ osoby.\n\n$24 : 2 = 12$, więc para $2$ i $12$. $24 : 3 = 8$, więc para $3$ i $8$. Przez $4$: $24 : 4 = 6$, więc para $4$ i $6$.\n\nPrzez $5$ się nie dzieli (reszta $4$). Dalej pary zaczęłyby się powtarzać.\n\nOdpowiedź: W grupie może być $2$, $3$, $4$, $6$, $8$ albo $12$ osób.",
        },
        {
          nr: "23",
          punkty: 2,
          tresc: "Wypisz wszystkie wielokrotności liczby $8$ mniejsze od $50$. Które z nich są podzielne także przez $3$? **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy $8$ przez kolejne liczby: $8 \\cdot 1 = 8$, $8 \\cdot 2 = 16$, $8 \\cdot 3 = 24$, $8 \\cdot 4 = 32$, $8 \\cdot 5 = 40$, $8 \\cdot 6 = 48$. Następna to $56$, czyli za dużo.\n\nSprawdzamy podzielność przez $3$ (suma cyfr): $8$ – suma $8$, nie. $16$ – suma $7$, nie. $24$ – suma $6$, tak. $32$ – suma $5$, nie. $40$ – suma $4$, nie. $48$ – suma $12$, tak.\n\nOdpowiedź: Wielokrotności to $8$, $16$, $24$, $32$, $40$, $48$. Przez $3$ dzielą się $24$ i $48$.",
        },
        {
          nr: "24",
          punkty: 2,
          tresc: "W liczbie $6\\square 4$ brakuje cyfry. Wpisz wszystkie cyfry, dla których liczba jest podzielna przez $3$. **Zapisz obliczenia.**",
          rozwiazanie: "Suma znanych cyfr: $6 + 4 = 10$.\n\nSzukamy cyfry, po której dodaniu suma dzieli się przez $3$. Możliwe sumy: $12$, $15$, $18$.\n\n$10 + 2 = 12$, $10 + 5 = 15$, $10 + 8 = 18$. Następna suma, $21$, wymagałaby cyfry $11$, której nie ma.\n\nSprawdzenie: $624$ ma sumę cyfr $12$, $654$ ma $15$, $684$ ma $18$. Wszystkie dzielą się przez $3$.\n\nOdpowiedź: Pasują cyfry $2$, $5$ i $8$.",
        },
      ],
      generatory: [
        {
          id: "podzielnosc-wybor",
          nazwa: "Czy się dzieli",
          opis: "Wybierz liczbę podzielną przez $2$, $3$, $5$, $9$, $10$ lub $100$ albo odpowiedz, czy podana liczba jest podzielna.",
          generuj(r) {
            const d = r.pick([2, 3, 5, 9, 10, 100]);
            const lo = d === 100 ? 200 : 100;
            const hi = d === 100 ? 9900 : r.chance(0.6) ? 999 : 2999;
            const dobra = () => (d === 100 ? r.int(2, 99) * 100 : losuj(r, lo, hi, (x) => x % d === 0));
            const zla = (pulapka) => {
              if (d === 2) return losuj(r, lo, hi, (x) => x % 2 === 1);
              if (d === 3) return losuj(r, lo, hi, (x) => x % 3 !== 0);
              if (d === 5) return losuj(r, lo, hi, (x) => x % 5 !== 0);
              if (d === 9) return pulapka ? losuj(r, lo, hi, (x) => x % 3 === 0 && x % 9 !== 0) : losuj(r, lo, hi, (x) => x % 3 !== 0);
              if (d === 10) return pulapka ? losuj(r, lo, hi, (x) => x % 10 === 5) : losuj(r, lo, hi, (x) => x % 10 !== 0);
              return pulapka ? losuj(r, lo, hi, (x) => x % 100 !== 0 && x % 10 === 0) : losuj(r, lo, hi, (x) => x % 100 !== 0);
            };
            if (r.chance(0.65)) {
              const g = dobra();
              const liczby = [g];
              while (liczby.length < 4) {
                const z = zla(liczby.length === 1);
                if (!liczby.includes(z)) liczby.push(z);
              }
              const opcje = r.shuffle(liczby);
              return {
                tresc: `Która z liczb jest podzielna przez $${d}$?`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Liczba", opcje: opcje.map((x) => `$${x}$`) }],
                odpowiedz: { w: opcje.indexOf(g) },
                wynik: `$${g}$`,
                rozwiazanie: [CECHY[d], uzasadnij(g, d), `Pozostałe liczby nie spełniają tej cechy.`],
              };
            }
            const tak = r.chance(0.5);
            const n = tak ? dobra() : zla(r.chance(0.5));
            return {
              tresc: `Czy liczba $${n}$ jest podzielna przez $${d}$?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Odpowiedź", opcje: ["tak", "nie"] }],
              odpowiedz: { w: tak ? 0 : 1 },
              wynik: tak ? "tak" : "nie",
              rozwiazanie: [CECHY[d], uzasadnij(n, d)],
            };
          },
        },
        {
          id: "podzielnosc-cyfra",
          nazwa: "Brakująca cyfra",
          opis: "Wpisz cyfrę w miejsce kwadracika tak, żeby liczba była podzielna przez $3$ albo przez $9$.",
          generuj(r) {
            const d = r.pick([3, 3, 9, 9]);
            const len = r.int(3, 4);
            const poz = r.int(1, len - 1);
            let cyf, reszta;
            do {
              cyf = Array.from({ length: len }, (_, i) => (i === 0 ? r.int(1, 9) : r.int(0, 9)));
              reszta = cyf.reduce((s, x, i) => s + (i === poz ? 0 : x), 0);
            } while (d === 9 && reszta % 9 === 0);
            const pasuje = [];
            for (let x = 0; x <= 9; x++) if ((reszta + x) % d === 0) pasuje.push(x);
            const pozostale = cyf.filter((_, i) => i !== poz);
            const numer = cyf.map((x, i) => (i === poz ? "\\square" : String(x))).join("");
            const sumaBez = `Suma pozostałych cyfr: $${pozostale.join(" + ")} = ${reszta}$.`;
            const lista = pasuje.map((x) => `$${x}$`).join(", ");
            let tryb = "jedyna";
            if (d === 3) tryb = r.pick(["najmniejsza", "największa", "ile"]);
            let odp, pytanie, opisOdp;
            if (tryb === "jedyna") {
              odp = pasuje[0];
              pytanie = `Jaka cyfra pasuje w miejsce $\\square$ w liczbie $${numer}$, aby liczba była podzielna przez $9$?`;
              opisOdp = `Pasuje tylko cyfra $${odp}$.`;
            } else if (tryb === "najmniejsza") {
              odp = pasuje[0];
              pytanie = `Jaka jest najmniejsza cyfra, którą można wpisać w miejsce $\\square$ w liczbie $${numer}$, aby liczba była podzielna przez $3$?`;
              opisOdp = `Najmniejsza z nich to $${odp}$.`;
            } else if (tryb === "największa") {
              odp = pasuje[pasuje.length - 1];
              pytanie = `Jaka jest największa cyfra, którą można wpisać w miejsce $\\square$ w liczbie $${numer}$, aby liczba była podzielna przez $3$?`;
              opisOdp = `Największa z nich to $${odp}$.`;
            } else {
              odp = pasuje.length;
              pytanie = `Ile różnych cyfr można wpisać w miejsce $\\square$ w liczbie $${numer}$, aby liczba była podzielna przez $3$?`;
              opisOdp = `${licz(odp, ["Są", "Jest"])} $${odp}$ ${odp === 1 ? "taka cyfra" : licz(odp, ["takie cyfry", "takich cyfr"])}.`;
            }
            const rozw = [sumaBez, `Do $${reszta}$ trzeba dodać taką cyfrę, żeby suma dzieliła się przez $${d}$. Pasują cyfry: ${lista}.`, opisOdp];
            if (tryb !== "ile") {
              const s = reszta + odp;
              rozw.push(`Sprawdzenie: suma cyfr to $${s}$, a $${s}$ dzieli się przez $${d}$.`);
            }
            return {
              tresc: pytanie,
              pola: [{ id: "w", typ: "liczba", etykieta: tryb === "ile" ? "Ile cyfr" : "Cyfra" }],
              odpowiedz: { w: odp },
              wynik: `$${odp}$`,
              rozwiazanie: rozw,
            };
          },
        },
        {
          id: "podzielnosc-dzielniki",
          nazwa: "Dzielniki liczby",
          opis: "Znajdź wszystkie dzielniki liczby: ile ich jest, jaki jest największy mniejszy od liczby albo ile wynosi ich suma.",
          generuj(r) {
            const n = r.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 24, 25, 27, 28, 30, 32, 35, 36, 40, 42, 45, 48, 49, 50, 56, 60]);
            const dz = [];
            for (let i = 1; i <= n; i++) if (n % i === 0) dz.push(i);
            const pary = [];
            for (let i = 1; i * i <= n; i++) if (n % i === 0) pary.push([i, n / i]);
            const opisPar = pary.map(([a, b]) => (a === b ? `$${a} \\cdot ${a}$ (ta sama liczba, liczymy ją raz)` : `$${a} \\cdot ${b}$`)).join(", ");
            const lista = dz.map((x) => `$${x}$`).join(", ");
            const baza = [`Szukamy par liczb, których iloczyn to $${n}$: ${opisPar}.`, `Dzielniki liczby $${n}$: ${lista}.`];
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              return {
                tresc: `Ile dzielników ma liczba $${n}$? Pamiętaj o $1$ i o samej liczbie.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Ile dzielników" }],
                odpowiedz: { w: dz.length },
                wynik: `$${dz.length}$`,
                rozwiazanie: [...baza, `Razem jest ich $${dz.length}$.`],
              };
            }
            if (tryb === 1) {
              const w = dz[dz.length - 2];
              return {
                tresc: `Jaki jest największy dzielnik liczby $${n}$, który jest od niej mniejszy?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Dzielnik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [...baza, `Największy to sama liczba $${n}$, a tuż przed nią jest $${w}$.`],
              };
            }
            const S = dz.reduce((a, b) => a + b, 0);
            return {
              tresc: `Dodaj wszystkie dzielniki liczby $${n}$. Ile wynosi ta suma?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Suma" }],
              odpowiedz: { w: S },
              wynik: `$${S}$`,
              rozwiazanie: [...baza, `Suma: $${dz.join(" + ")} = ${S}$.`],
            };
          },
        },
        {
          id: "podzielnosc-wielokrotnosc",
          nazwa: "Wielokrotności liczby",
          opis: "Znajdź wielokrotność liczby: którą z kolei, najmniejszą większą od podanej liczby albo ile ich jest mniejszych od podanej liczby.",
          generuj(r) {
            const d = r.int(4, 12);
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const porzadkowe = ["piąta", "szósta", "siódma", "ósma", "dziewiąta", "dziesiąta"];
              const i = r.int(0, porzadkowe.length - 1);
              const k = i + 5;
              return {
                tresc: `Wielokrotności liczby $${d}$ to $${d}$, $${2 * d}$, $${3 * d}$ i dalej. Jaka jest ${porzadkowe[i]} z nich?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wielokrotność" }],
                odpowiedz: { w: k * d },
                wynik: `$${k * d}$`,
                rozwiazanie: [`Wielokrotności dostajemy, mnożąc $${d}$ przez $1$, $2$, $3$ i dalej.`, `${wielka(porzadkowe[i])} wielokrotność to $${k} \\cdot ${d} = ${k * d}$.`],
              };
            }
            if (tryb === 1) {
              const N = r.int(20, 90);
              const q = Math.floor(N / d);
              return {
                tresc: `Jaka jest najmniejsza wielokrotność liczby $${d}$, która jest większa od $${N}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wielokrotność" }],
                odpowiedz: { w: (q + 1) * d },
                wynik: `$${(q + 1) * d}$`,
                rozwiazanie: [
                  `Dzielimy: $${N} : ${d} = ${q}$${N % d ? ` reszta $${N % d}$` : ""}.`,
                  `${q === 1 ? `$${d}$` : `$${q} \\cdot ${d} = ${q * d}$`} nie jest większe od $${N}$.`,
                  `Następna wielokrotność: $${q + 1} \\cdot ${d} = ${(q + 1) * d}$. Jest większa od $${N}$.`,
                ],
              };
            }
            const N = r.int(20, 100);
            const m = Math.floor((N - 1) / d);
            return {
              tresc: `Wielokrotności liczby $${d}$ to $${d}$, $${2 * d}$, $${3 * d}$ i dalej. Ile z nich jest mniejszych od $${N}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Ile wielokrotności" }],
              odpowiedz: { w: m },
              wynik: `$${m}$`,
              rozwiazanie: [
                `Mnożymy $${d}$ przez $1$, $2$, $3$ i dalej, aż wynik przestanie być mniejszy od $${N}$.`,
                `${m === 1 ? `$${d}$` : `$${m} \\cdot ${d} = ${m * d}$`} jest mniejsze od $${N}$, a $${m + 1} \\cdot ${d} = ${(m + 1) * d}$ już nie jest.`,
                m <= 6
                  ? `Te wielokrotności to ${Array.from({ length: m }, (_, i) => `$${(i + 1) * d}$`).join(", ")}. Jest ich $${m}$.`
                  : `Mnożyliśmy przez $1$, $2$ i dalej aż do $${m}$, więc takich wielokrotności ${licz(m, ["są", "jest"])} $${m}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3. Druga i trzecia potęga
    {
      id: "druga-i-trzecia-potega",
      nazwa: "Druga i trzecia potęga",
      sciaga: [
        {
          nazwa: "Druga potęga",
          slownie: "Potęga to krótki zapis mnożenia takich samych liczb. Druga potęga liczby to ta liczba pomnożona przez siebie. Nazywamy ją też kwadratem liczby i mówimy: liczba do kwadratu. Nazwa jest stąd, że taka liczba mówi, ile kratek ma kwadrat.",
          tex: "5^2=5\\cdot 5=25",
          przyklad: "$7^2 = 7 \\cdot 7 = 49$. Tyle kafelków ma kwadrat z $7$ rzędów po $7$ kafelków.",
          uwaga: "$5^2$ to nie $5 \\cdot 2$. Mały numerek mówi, ile razy piszemy liczbę w mnożeniu.",
          rysunek: rysKwadrat7(),
        },
        {
          nazwa: "Trzecia potęga",
          slownie: "Trzecia potęga liczby to trzy takie same liczby pomnożone przez siebie. Nazywamy ją też sześcianem liczby i mówimy: liczba do sześcianu. Nazwa jest stąd, że taka liczba mówi, ile klocków ma sześcian.",
          tex: "4^3=4\\cdot 4\\cdot 4=64",
          przyklad: "$2^3 = 2 \\cdot 2 \\cdot 2 = 4 \\cdot 2 = 8$. Tyle klocków ma kostka, która ma $2$ klocki na długość, $2$ na szerokość i $2$ na wysokość.",
          uwaga: "$4^3$ to nie $4 \\cdot 3 = 12$. Mnożymy trzy czwórki: najpierw $4 \\cdot 4 = 16$, potem $16 \\cdot 4 = 64$.",
          rysunek: rysSzescian2(),
        },
        {
          nazwa: "Jak czytać potęgi",
          slownie: "Potęgę z wykładnikiem $2$ czytamy „do kwadratu” albo „do drugiej”. Potęgę z wykładnikiem $3$ czytamy „do sześcianu” albo „do trzeciej”.",
          tex: "3^2\\text{ – trzy do kwadratu}",
          przyklad: "$3^2$ czytamy: trzy do kwadratu. $2^3$ czytamy: dwa do sześcianu. Kwadrat liczby $3$ to $9$, a sześcian liczby $2$ to $8$.",
          uwaga: "Kwadrat liczby to nie to samo co sześcian liczby. Kwadrat liczby $2$ to $4$, a sześcian liczby $2$ to $8$.",
        },
        {
          nazwa: "Podstawa i wykładnik",
          slownie: "W zapisie potęgi duża liczba to podstawa, a mały numerek u góry to wykładnik. Podstawa mówi, co mnożymy, a wykładnik mówi, ile razy.",
          tex: "5^3=5\\cdot 5\\cdot 5",
          litery: "$5$ to podstawa (liczba, którą mnożymy), $3$ to wykładnik (ile razy ją piszemy).",
          przyklad: "W potędze $6^2$ podstawa to $6$, a wykładnik to $2$. Zapis $6^2$ oznacza $6 \\cdot 6 = 36$.",
          uwaga: "Nie mnóż podstawy przez wykładnik. $2^3 = 8$, a nie $6$.",
        },
        {
          nazwa: "Potęgi liczb 0, 1 i 10",
          slownie: "Zero i jedynka w każdej potędze zostają takie same. Potęga liczby $10$ to jedynka z zerami: tyle zer, ile wynosi wykładnik.",
          tex: "1^3=1\\qquad 10^2=100\\qquad 10^3=1000",
          przyklad: "$0^2 = 0 \\cdot 0 = 0$. $1^3 = 1 \\cdot 1 \\cdot 1 = 1$. $10^2 = 100$, a $10^3 = 1000$.",
          uwaga: "$10^2$ to nie $20$. To $10 \\cdot 10 = 100$.",
        },
        {
          nazwa: "Kwadraty i sześciany do zapamiętania",
          slownie: "Warto znać na pamięć kwadraty liczb od $1$ do $10$ oraz kilka sześcianów.",
          przyklad: "Kwadraty: $1$, $4$, $9$, $16$, $25$, $36$, $49$, $64$, $81$, $100$. Sześciany liczb $1$, $2$, $3$, $4$, $5$, $10$: $1$, $8$, $27$, $64$, $125$, $1000$.",
          uwaga: "Liczba $64$ jest i kwadratem ($8^2$), i sześcianem ($4^3$). Patrz, o którą potęgę pytają.",
        },
      ],
      jak: [
        "Znajdź podstawę (duża liczba) i wykładnik (mały numerek u góry).",
        "Zapisz mnożenie: przy wykładniku $2$ dwie takie same liczby, przy wykładniku $3$ trzy takie same liczby.",
        "Mnóż po kolei. Przy trzeciej potędze najpierw pierwsze dwie liczby, potem wynik razy trzecia.",
        "Sprawdź, czy podstawa nie została pomnożona przez wykładnik: $4^3$ to $64$, a nie $12$.",
      ],
      zadania: [
        {
          nr: "25",
          tresc: "Oblicz $6^2$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$36$", "$12$", "$8$", "$216$"],
          poprawna: 0,
        },
        {
          nr: "26",
          tresc: "Oblicz $3^3$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$27$", "$9$", "$81$"],
          poprawna: 1,
        },
        {
          nr: "27",
          tresc: "Iloczyn $4 \\cdot 4 \\cdot 4$ zapisujemy w postaci potęgi. Jak? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3^4$", "$4 \\cdot 3$", "$4^3$", "$4^2$"],
          poprawna: 2,
        },
        {
          nr: "28",
          tresc: "Rozważamy potęgę $5^3$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Liczba $5$ jest podstawą tej potęgi.", litery: "PF", poprawna: 0 },
            { tekst: "$5^3 = 15$", litery: "PF", poprawna: 1 },
            { tekst: "$5^3 = 125$", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "29",
          tresc: "Która z liczb jest największa? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2^3$", "$3^2$", "$10$", "$4^2$"],
          poprawna: 3,
        },
        {
          nr: "30",
          tresc: "Kwadratowa podłoga ma $8$ rzędów po $8$ kafelków. Ile kafelków trzeba na całą podłogę? **Wybierz właściwą odpowiedź.**",
          opcje: ["$64$", "$16$", "$24$", "$512$"],
          poprawna: 0,
        },
        {
          nr: "31",
          tresc: "Jak zapisujemy liczbę $1000$ w postaci potęgi liczby $10$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10^2$", "$10 \\cdot 3$", "$3^3$", "$10^3$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "32",
          punkty: 2,
          tresc: "Pan Adam układa kwadrat z płytek: $9$ rzędów po $9$ płytek. Ile płytek potrzebuje? Ile płytek potrzeba na kwadrat, w którym jest $10$ rzędów po $10$ płytek? O ile więcej? Użyj potęg. **Zapisz obliczenia.**",
          rozwiazanie: "Mniejszy kwadrat: $9^2 = 9 \\cdot 9 = 81$ płytek.\n\nWiększy kwadrat: $10^2 = 10 \\cdot 10 = 100$ płytek.\n\nRóżnica: $100 - 81 = 19$.\n\nOdpowiedź: Na mniejszy kwadrat potrzeba $81$ płytek, na większy $100$ płytek, czyli o $19$ więcej.",
        },
        {
          nr: "33",
          punkty: 2,
          tresc: "Kostka zbudowana z klocków ma $4$ klocki na długość, $4$ klocki na szerokość i $4$ klocki na wysokość. Ile klocków ma ta kostka? Ile klocków potrzeba na dwie takie kostki? **Zapisz obliczenia.**",
          rozwiazanie: "Jedna kostka: $4^3 = 4 \\cdot 4 \\cdot 4$. Najpierw $4 \\cdot 4 = 16$, potem $16 \\cdot 4 = 64$.\n\nDwie kostki: $2 \\cdot 64 = 128$.\n\nOdpowiedź: Jedna kostka ma $64$ klocki, a dwie kostki to $128$ klocków.",
        },
        {
          nr: "34",
          punkty: 2,
          tresc: "Oblicz $2^3$, $3^2$ i $10^2$. Ustaw te liczby od najmniejszej do największej. Pamiętaj, że $2^3$ to nie $2 \\cdot 3$. **Zapisz obliczenia.**",
          rozwiazanie: "$2^3 = 2 \\cdot 2 \\cdot 2 = 4 \\cdot 2 = 8$.\n\n$3^2 = 3 \\cdot 3 = 9$.\n\n$10^2 = 10 \\cdot 10 = 100$.\n\nPorównujemy: $8 < 9 < 100$.\n\nOdpowiedź: Od najmniejszej do największej: $2^3$, $3^2$, $10^2$, czyli $8$, $9$, $100$.",
        },
      ],
      generatory: [
        {
          id: "potega-oblicz",
          nazwa: "Oblicz potęgę",
          opis: "Oblicz drugą albo trzecią potęgę liczby, także potęgę liczby $10$.",
          generuj(r) {
            const rodzaj = r.pick(["kw", "kw", "szes", "szes", "dziesiec"]);
            if (rodzaj === "kw") {
              const a = r.int(2, 10);
              const w = a * a;
              const tresc = r.pick([`Oblicz $${a}^2$.`, `Oblicz drugą potęgę liczby $${a}$.`, `Podnieś liczbę $${a}$ do kwadratu.`]);
              return {
                tresc,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [`Druga potęga to liczba pomnożona przez siebie: $${a}^2 = ${a} \\cdot ${a}$.`, `$${a} \\cdot ${a} = ${w}$.`],
              };
            }
            if (rodzaj === "szes") {
              const a = r.int(2, 6);
              const w = a * a * a;
              const tresc = r.pick([`Oblicz $${a}^3$.`, `Oblicz trzecią potęgę liczby $${a}$.`, `Podnieś liczbę $${a}$ do sześcianu.`]);
              return {
                tresc,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [
                  `Trzecia potęga to liczba pomnożona trzy razy: $${a}^3 = ${a} \\cdot ${a} \\cdot ${a}$.`,
                  `Najpierw $${a} \\cdot ${a} = ${a * a}$.`,
                  `Potem $${a * a} \\cdot ${a} = ${w}$.`,
                ],
              };
            }
            const k = r.int(2, 3);
            const w = 10 ** k;
            const iloczyn = k === 2 ? "10 \\cdot 10" : "10 \\cdot 10 \\cdot 10";
            return {
              tresc: `Oblicz $10^${k}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [`Potęga liczby $10$ to jedynka z zerami. Zapisujemy: $10^${k} = ${iloczyn}$.`, `$10^${k} = ${w}$.`],
            };
          },
        },
        {
          id: "potega-dzialania",
          nazwa: "Potęgi w działaniach",
          opis: "Oblicz sumę, różnicę albo iloczyn z potęgami, albo znajdź liczbę, której kwadrat jest podany.",
          generuj(r) {
            const tryb = r.int(0, 4);
            if (tryb === 0) {
              const a = r.int(1, 9), b = r.int(1, 9);
              const w = a * a + b * b;
              return {
                tresc: `Oblicz $${a}^2 + ${b}^2$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [`Najpierw potęgi: $${a}^2 = ${a * a}$ oraz $${b}^2 = ${b * b}$.`, `Potem dodawanie: $${a * a} + ${b * b} = ${w}$.`],
              };
            }
            if (tryb === 1) {
              const a = r.int(3, 10), b = r.int(1, a - 1);
              const w = a * a - b * b;
              return {
                tresc: `Oblicz $${a}^2 - ${b}^2$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [`Najpierw potęgi: $${a}^2 = ${a * a}$ oraz $${b}^2 = ${b * b}$.`, `Potem odejmowanie: $${a * a} - ${b * b} = ${w}$.`],
              };
            }
            if (tryb === 2) {
              const a = r.int(2, 4), b = r.int(2, 9);
              const w = a * a * a + b * b;
              return {
                tresc: `Oblicz $${a}^3 + ${b}^2$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [
                  `Najpierw potęgi: $${a}^3 = ${a} \\cdot ${a} \\cdot ${a} = ${a * a * a}$ oraz $${b}^2 = ${b * b}$.`,
                  `Potem dodawanie: $${a * a * a} + ${b * b} = ${w}$.`,
                ],
              };
            }
            if (tryb === 3) {
              const c = r.int(2, 5), a = r.int(2, 6);
              const w = c * a * a;
              return {
                tresc: `Oblicz $${c} \\cdot ${a}^2$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [`Najpierw potęga: $${a}^2 = ${a * a}$.`, `Potem mnożenie: $${c} \\cdot ${a * a} = ${w}$.`],
              };
            }
            const a = r.int(2, 10);
            const P = a * a;
            return {
              tresc: r.pick([`Jaka liczba pomnożona przez siebie daje $${P}$?`, `Jaka liczba spełnia równość $\\square^2 = ${P}$?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: a },
              wynik: `$${a}$`,
              rozwiazanie: [`Szukamy liczby, której druga potęga jest równa $${P}$. Sprawdzamy kwadraty kolejnych liczb.`, `$${a}^2 = ${a} \\cdot ${a} = ${P}$, więc szukana liczba to $${a}$.`],
            };
          },
        },
        {
          id: "potega-zapis",
          nazwa: "Zapis potęgi, kafelki i klocki",
          opis: "Podaj podstawę albo wykładnik potęgi zapisanej jako iloczyn albo policz kafelki na kwadratowej podłodze lub klocki w kostce.",
          generuj(r) {
            const tryb = r.int(0, 3);
            if (tryb === 0 || tryb === 1) {
              const a = r.int(2, 9), n = r.int(2, 3);
              const iloczyn = Array(n).fill(a).join(" \\cdot ");
              const pyt = tryb === 0 ? "wykładnik" : "podstawę";
              const w = tryb === 0 ? n : a;
              return {
                tresc: `Iloczyn $${iloczyn}$ zapisano w postaci potęgi. ${tryb === 0 ? "Jaki jest wykładnik" : "Jaka jest podstawa"} tej potęgi?`,
                pola: [{ id: "w", typ: "liczba", etykieta: tryb === 0 ? "Wykładnik" : "Podstawa" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [
                  `W iloczynie jest ${n === 2 ? "dwa razy" : "trzy razy"} ta sama liczba $${a}$, więc zapisujemy $${a}^${n}$.`,
                  `Podstawa to liczba, którą mnożymy: $${a}$. Wykładnik mówi, ile razy ją piszemy: $${n}$.`,
                  `Szukamy: ${pyt}. To $${w}$.`,
                ],
              };
            }
            if (tryb === 2) {
              const k = r.int(3, 12), w = k * k;
              return {
                tresc: `Kwadratowa podłoga ma $${k}$ ${licz(k, ["rzędy", "rzędów"])} po $${k}$ ${licz(k, ["kafelki", "kafelków"])}. Ile kafelków trzeba na całą podłogę?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Kafelków" }],
                odpowiedz: { w },
                wynik: `$${w}$`,
                rozwiazanie: [`Kafelków jest tyle, ile wynosi kwadrat liczby $${k}$: $${k}^2 = ${k} \\cdot ${k} = ${w}$.`],
              };
            }
            const k = r.int(2, 5), w = k * k * k;
            return {
              tresc: `Kostka ma $${k}$ ${licz(k, ["klocki", "klocków"])} na długość, $${k}$ na szerokość i $${k}$ na wysokość. Z ilu klocków jest zbudowana?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Klocków" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [
                `Klocków jest tyle, ile wynosi sześcian liczby $${k}$: $${k}^3 = ${k} \\cdot ${k} \\cdot ${k}$.`,
                `Najpierw $${k} \\cdot ${k} = ${k * k}$, potem $${k * k} \\cdot ${k} = ${w}$.`,
              ],
            };
          },
        },
        {
          id: "potega-porownanie",
          nazwa: "Która potęga większa",
          opis: "Porównaj sześcian jednej liczby z kwadratem drugiej: która jest większa albo czy są równe.",
          generuj(r) {
            let a = r.int(2, 5), b = r.int(2, 11);
            if (r.chance(0.12)) { a = 4; b = 8; }
            const A = a ** 3, B = b * b;
            const opcje = r.shuffle([`$${a}^3$`, `$${b}^2$`, "są równe"]);
            const poprawna = A === B ? "są równe" : A > B ? `$${a}^3$` : `$${b}^2$`;
            return {
              tresc: `Która z liczb jest większa: $${a}^3$ czy $${b}^2$?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Odpowiedź", opcje }],
              odpowiedz: { w: opcje.indexOf(poprawna) },
              wynik: poprawna,
              rozwiazanie: [
                `$${a}^3 = ${a} \\cdot ${a} \\cdot ${a} = ${A}$.`,
                `$${b}^2 = ${b} \\cdot ${b} = ${B}$.`,
                A === B ? `Obie liczby to $${A}$, więc są równe.` : `Porównujemy: $${A}$ i $${B}$. Większa jest ${A > B ? `liczba $${a}^3$` : `liczba $${b}^2$`}.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4. Kolejność wykonywania działań
    {
      id: "kolejnosc-dzialan",
      nazwa: "Kolejność wykonywania działań",
      sciaga: [
        {
          nazwa: "Kolejność działań",
          slownie: "Wyrażenie to zapis liczb i działań, na przykład $4 + 6 \\cdot 3$. Gdy w jednym wyrażeniu jest kilka działań, liczymy w stałej kolejności: najpierw nawiasy, potem potęgi, potem mnożenie i dzielenie, a na końcu dodawanie i odejmowanie.",
          tex: "\\text{1. nawiasy}\\qquad\\text{2. potęgi}\\qquad\\text{3. mnożenie, dzielenie}\\qquad\\text{4. dodawanie, odejmowanie}",
          przyklad: "$2 + (7 - 3) \\cdot 2^2$. Nawias: $7 - 3 = 4$. Potęga: $2^2 = 4$. Mnożenie: $4 \\cdot 4 = 16$. Dodawanie: $2 + 16 = 18$.",
          uwaga: "Mnożenie i dzielenie są równorzędne, tak samo dodawanie i odejmowanie. Wśród nich liczymy od lewej do prawej.",
          rysunek: rysKolejnosc(),
        },
        {
          nazwa: "Mnożenie przed dodawaniem",
          slownie: "Mnożenie i dzielenie liczymy wcześniej niż dodawanie i odejmowanie.",
          tex: "3+4\\cdot 5=3+20=23",
          przyklad: "$10 - 2 \\cdot 4 = 10 - 8 = 2$. Najpierw $2 \\cdot 4 = 8$, potem odejmujemy.",
          uwaga: "Nie liczymy po prostu od lewej do prawej. Wtedy $3 + 4 \\cdot 5$ dałoby $7 \\cdot 5 = 35$, a poprawny wynik to $23$.",
        },
        {
          nazwa: "Od lewej do prawej",
          slownie: "Gdy są same dodawania i odejmowania albo same mnożenia i dzielenia, liczymy po kolei od lewej do prawej.",
          tex: "20-8+3=12+3=15\\qquad 24:6\\cdot 2=4\\cdot 2=8",
          przyklad: "$20 - 8 + 3$: najpierw $20 - 8 = 12$, potem $12 + 3 = 15$. $24 : 6 \\cdot 2$: najpierw $24 : 6 = 4$, potem $4 \\cdot 2 = 8$.",
          uwaga: "Nie wolno zacząć od prawej strony. $20 - 8 + 3 = 15$, a nie $20 - 11 = 9$.",
        },
        {
          nazwa: "Nawiasy",
          slownie: "To, co jest w nawiasie, liczymy jako pierwsze. Nawias może zmienić kolejność działań.",
          tex: "(3+4)\\cdot 5=7\\cdot 5=35",
          przyklad: "$18 : (2 + 1) = 18 : 3 = 6$. A bez nawiasu: $18 : 2 + 1 = 9 + 1 = 10$.",
          uwaga: "Nawias nie znika. Najpierw policz w nawiasie, a dopiero potem mnóż albo dziel.",
        },
        {
          nazwa: "Potęgi w wyrażeniu",
          slownie: "Potęgi liczymy przed mnożeniem i dzieleniem. Jeśli potęgujemy nawias, najpierw liczymy w nawiasie.",
          tex: "2+3^2=2+9=11\\qquad (2+3)^2=5^2=25",
          przyklad: "$2 \\cdot 3^2 = 2 \\cdot 9 = 18$. Najpierw potęga $3^2 = 9$, potem mnożenie.",
          uwaga: "Potęga dotyczy tylko liczby tuż przed wykładnikiem. W $2 \\cdot 3^2$ podnosimy do kwadratu liczbę $3$, a nie $6$.",
        },
        {
          nazwa: "Wstawianie nawiasów",
          slownie: "Nawias zmienia kolejność liczenia, więc może zmienić wynik. Żeby dopasować wynik, sprawdź, wokół których dwóch liczb obok siebie można dać nawias.",
          tex: "(2+3)\\cdot 4=5\\cdot 4=20",
          przyklad: "Wyrażenie $2 + 3 \\cdot 4$ ma wartość $14$. Żeby dostać $20$, dajemy nawias wokół dodawania: $(2 + 3) \\cdot 4 = 5 \\cdot 4 = 20$.",
          uwaga: "Nie zmieniaj liczb ani znaków działań, tylko dodaj nawias. Po wstawieniu nawiasu policz wynik jeszcze raz.",
        },
        {
          nazwa: "Wyrażenie do zadania z tekstem",
          slownie: "Zadanie z tekstem można zapisać jednym wyrażeniem. Każdą grupę rzeczy zapisz mnożeniem: ile razy po ile. Potem połącz grupy dodawaniem albo odejmowaniem. To, co trzeba policzyć najpierw, daj w nawias.",
          tex: "50-(3\\cdot 6+2\\cdot 4)",
          przyklad: "Kasia kupiła $3$ zeszyty po $6$ zł i $2$ długopisy po $4$ zł. Za zakupy zapłaciła $3 \\cdot 6 + 2 \\cdot 4 = 18 + 8 = 26$ zł. Z banknotu $50$ zł dostanie $50 - (3 \\cdot 6 + 2 \\cdot 4) = 50 - 26 = 24$ zł reszty.",
          uwaga: "Cenę zakupów odejmuj w nawiasie. Zapis $50 - 3 \\cdot 6 + 2 \\cdot 4$ znaczy coś innego i daje $40$.",
        },
      ],
      jak: [
        "Przeczytaj całe wyrażenie i zaznacz w myślach nawiasy, potęgi, mnożenia i dzielenia.",
        "Policz najpierw nawiasy, potem potęgi.",
        "Policz mnożenia i dzielenia od lewej do prawej, a na końcu dodawania i odejmowania, także od lewej do prawej.",
        "Zapisuj wyrażenie po każdym kroku, tak żeby zostawało coraz krótsze.",
      ],
      zadania: [
        {
          nr: "35",
          tresc: "Oblicz $4 + 6 \\cdot 3$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$22$", "$13$", "$18$"],
          poprawna: 1,
        },
        {
          nr: "36",
          tresc: "Oblicz $36 : 6 \\cdot 2$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$6$", "$12$", "$24$"],
          poprawna: 2,
        },
        {
          nr: "37",
          tresc: "Oblicz $(14 - 4) \\cdot 3$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$2$", "$13$", "$42$"],
          poprawna: 0,
        },
        {
          nr: "38",
          tresc: "Oblicz $2 \\cdot 3^2$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$36$", "$12$", "$8$", "$18$"],
          poprawna: 3,
        },
        {
          nr: "39",
          tresc: "Sprawdzamy obliczenia. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$8 + 2 \\cdot 5 = 18$", litery: "PF", poprawna: 0 },
            { tekst: "$20 - 6 + 4 = 10$", litery: "PF", poprawna: 1 },
            { tekst: "$2 + 3^2 = 11$", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "40",
          tresc: "W pudełkach jest po $6$ ciastek. Są $3$ takie pudełka i dołożono jeszcze $4$ ciastka. Które wyrażenie opisuje liczbę ciastek? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3 \\cdot 6 + 4$", "$3 \\cdot (6 + 4)$", "$3 + 6 + 4$", "$(3 + 6) \\cdot 4$"],
          poprawna: 0,
        },
        {
          nr: "41",
          tresc: "Które z wyrażeń ma wartość $27$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5 + 4 \\cdot 3$", "$5 \\cdot 4 + 3$", "$5 + 4 + 3$", "$(5 + 4) \\cdot 3$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "42",
          punkty: 2,
          tresc: "Ania kupiła $3$ bułki po $2$ zł i $2$ jogurty po $4$ zł. Zapłaciła banknotem $20$ zł. Ile reszty dostała? Zapisz jedno wyrażenie z nawiasem i oblicz jego wartość. **Zapisz obliczenia.**",
          rozwiazanie: "Za zakupy zapłaciła $3 \\cdot 2 + 2 \\cdot 4$ zł, a reszta to $20$ zł minus ta kwota. Zapisujemy: $20 - (3 \\cdot 2 + 2 \\cdot 4)$.\n\nNajpierw nawias. W nawiasie najpierw mnożenia: $3 \\cdot 2 = 6$ oraz $2 \\cdot 4 = 8$. Potem $6 + 8 = 14$.\n\nNa końcu odejmowanie: $20 - 14 = 6$.\n\nOdpowiedź: Ania dostała $6$ zł reszty.",
        },
        {
          nr: "43",
          punkty: 2,
          tresc: "Oblicz wartości wyrażeń i zapisz kolejne kroki: $48 : 6 + 2 \\cdot 5$, $3 + (20 - 8) : 4$ oraz $2^3 + 3^2$. **Zapisz obliczenia.**",
          rozwiazanie: "Pierwsze wyrażenie: najpierw dzielenie i mnożenie, $48 : 6 = 8$ oraz $2 \\cdot 5 = 10$. Potem dodawanie: $8 + 10 = 18$.\n\nDrugie wyrażenie: najpierw nawias, $20 - 8 = 12$. Potem dzielenie, $12 : 4 = 3$. Na końcu dodawanie: $3 + 3 = 6$.\n\nTrzecie wyrażenie: najpierw potęgi, $2^3 = 8$ oraz $3^2 = 9$. Potem dodawanie: $8 + 9 = 17$.\n\nOdpowiedź: Wartości wyrażeń to $18$, $6$ i $17$.",
        },
        {
          nr: "44",
          punkty: 2,
          tresc: "Wstaw nawiasy tak, żeby równości były prawdziwe: $2 + 3 \\cdot 4 = 20$ oraz $30 - 6 : 2 = 12$. Nie zmieniaj liczb ani znaków działań. **Zapisz obliczenia.**",
          rozwiazanie: "Pierwsza równość. Bez nawiasu mamy $2 + 3 \\cdot 4 = 2 + 12 = 14$. Żeby wyszło $20$, najpierw dodajemy: $(2 + 3) \\cdot 4 = 5 \\cdot 4 = 20$.\n\nDruga równość. Bez nawiasu mamy $30 - 6 : 2 = 30 - 3 = 27$. Żeby wyszło $12$, najpierw odejmujemy: $(30 - 6) : 2 = 24 : 2 = 12$.\n\nOdpowiedź: $(2 + 3) \\cdot 4 = 20$ oraz $(30 - 6) : 2 = 12$.",
        },
        {
          nr: "45",
          punkty: 2,
          tresc: "Tomek kupił $4$ zeszyty po $5$ zł i $3$ długopisy po $2$ zł. Zapłacił banknotem $50$ zł. Zapisz jedno wyrażenie, które opisuje, ile reszty dostał, i oblicz jego wartość. **Zapisz obliczenia.**",
          rozwiazanie: "Za zeszyty zapłacił $4 \\cdot 5$ zł, a za długopisy $3 \\cdot 2$ zł. Reszta to $50$ zł minus cena zakupów, więc cenę dajemy w nawias: $50 - (4 \\cdot 5 + 3 \\cdot 2)$.\n\nNajpierw mnożenia w nawiasie: $4 \\cdot 5 = 20$ oraz $3 \\cdot 2 = 6$. Potem dodawanie: $20 + 6 = 26$.\n\nNa końcu odejmowanie: $50 - 26 = 24$.\n\nOdpowiedź: Tomek dostał $24$ zł reszty.",
        },
      ],
      generatory: [
        {
          id: "kolejnosc-proste",
          nazwa: "Kolejność działań",
          opis: "Oblicz wyrażenie z dodawaniem, odejmowaniem, mnożeniem i dzieleniem bez nawiasów.",
          generuj(r) {
            const w = r.pick(SZABLONY_PROSTE)(r);
            return {
              tresc: r.pick(TRESCI_WYRAZENIA)(w.tex),
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w: w.wynik },
              wynik: `$${w.wynik}$`,
              rozwiazanie: w.kroki,
            };
          },
        },
        {
          id: "kolejnosc-nawias-potega",
          nazwa: "Nawiasy i potęgi",
          opis: "Oblicz wyrażenie z nawiasem albo z drugą lub trzecią potęgą.",
          generuj(r) {
            const w = r.pick(SZABLONY_NAWIAS)(r);
            return {
              tresc: r.pick(TRESCI_WYRAZENIA)(w.tex),
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w: w.wynik },
              wynik: `$${w.wynik}$`,
              rozwiazanie: w.kroki,
            };
          },
        },
        {
          id: "kolejnosc-nawias-wstaw",
          nazwa: "Gdzie wstawić nawias",
          opis: "Wybierz, wokół których liczb trzeba wstawić nawias, żeby wyrażenie miało podaną wartość.",
          generuj(r) {
            const f = r.int(0, 3);
            let tex, dobre, zle, V, V0, krokDobry, krokZly;
            if (f === 0) {
              const a = r.int(1, 9), b = r.int(2, 9), c = r.int(2, 9);
              tex = `${a} + ${b} \\cdot ${c}`; dobre = `(${a} + ${b}) \\cdot ${c}`; zle = `${a} + (${b} \\cdot ${c})`;
              V = (a + b) * c; V0 = a + b * c;
              krokDobry = `$(${a} + ${b}) \\cdot ${c} = ${a + b} \\cdot ${c} = ${V}$`;
              krokZly = `$${a} + (${b} \\cdot ${c}) = ${a} + ${b * c} = ${V0}$`;
            } else if (f === 1) {
              const a = r.int(2, 9), b = r.int(2, 9), c = r.int(1, 9);
              tex = `${a} \\cdot ${b} + ${c}`; dobre = `${a} \\cdot (${b} + ${c})`; zle = `(${a} \\cdot ${b}) + ${c}`;
              V = a * (b + c); V0 = a * b + c;
              krokDobry = `$${a} \\cdot (${b} + ${c}) = ${a} \\cdot ${b + c} = ${V}$`;
              krokZly = `$(${a} \\cdot ${b}) + ${c} = ${a * b} + ${c} = ${V0}$`;
            } else if (f === 2) {
              const b = r.int(2, 5), c = r.int(2, 5), a = b * c + r.int(1, 10);
              tex = `${a} - ${b} \\cdot ${c}`; dobre = `(${a} - ${b}) \\cdot ${c}`; zle = `${a} - (${b} \\cdot ${c})`;
              V = (a - b) * c; V0 = a - b * c;
              krokDobry = `$(${a} - ${b}) \\cdot ${c} = ${a - b} \\cdot ${c} = ${V}$`;
              krokZly = `$${a} - (${b} \\cdot ${c}) = ${a} - ${b * c} = ${V0}$`;
            } else {
              const c = r.int(2, 5), m = r.int(1, 8), n = r.int(1, 8);
              const a = c * m, b = c * n;
              tex = `${a} + ${b} : ${c}`; dobre = `(${a} + ${b}) : ${c}`; zle = `${a} + (${b} : ${c})`;
              V = m + n; V0 = a + n;
              krokDobry = `$(${a} + ${b}) : ${c} = ${a + b} : ${c} = ${V}$`;
              krokZly = `$${a} + (${b} : ${c}) = ${a} + ${n} = ${V0}$`;
            }
            const opcje = r.shuffle([`$${dobre}$`, `$${zle}$`]);
            return {
              tresc: `Gdzie wstawić nawias w wyrażeniu $${tex}$, żeby jego wartość wynosiła $${V}$? Wybierz zapis z nawiasem, który daje $${V}$.`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Wyrażenie", opcje }],
              odpowiedz: { w: opcje.indexOf(`$${dobre}$`) },
              wynik: `$${dobre} = ${V}$`,
              rozwiazanie: [
                `Sprawdzamy oba zapisy. ${krokDobry}.`,
                `${krokZly}.`,
                `Wartość $${V}$ ma zapis $${dobre}$.`,
              ],
            };
          },
        },
        {
          id: "kolejnosc-zadanie-tekst",
          nazwa: "Wyrażenie do zadania z tekstem",
          opis: "Zakupy w sklepie zapisz jednym wyrażeniem i oblicz, ile wynosi cena albo reszta z banknotu.",
          generuj(r) {
            const TOWARY = [
              { f: ["zeszyty", "zeszytów"], cena: [3, 4, 5, 6, 7, 8] },
              { f: ["długopisy", "długopisów"], cena: [2, 3, 4, 5] },
              { f: ["bułki", "bułek"], cena: [2, 3] },
              { f: ["jogurty", "jogurtów"], cena: [3, 4, 5] },
              { f: ["soki", "soków"], cena: [3, 4, 5, 6] },
              { f: ["lizaki", "lizaków"], cena: [2, 3] },
              { f: ["naklejki", "naklejek"], cena: [2, 3, 4, 5] },
              { f: ["gumki", "gumek"], cena: [2, 3] },
            ];
            const OSOBY = [["Ania", true], ["Kasia", true], ["Ola", true], ["Tomek", false], ["Marek", false], ["Jaś", false]];
            let t1, t2, n1, n2, c1, c2, S;
            do {
              t1 = r.pick(TOWARY);
              do t2 = r.pick(TOWARY); while (t2 === t1);
              n1 = r.int(2, 9); n2 = r.int(2, 9);
              c1 = r.pick(t1.cena); c2 = r.pick(t2.cena);
              S = n1 * c1 + n2 * c2;
            } while (S >= 100);
            const [imie, k] = r.pick(OSOBY);
            const kupil = k ? "kupiła" : "kupił", zaplacil = k ? "zapłaciła" : "zapłacił", dostal = k ? "dostała" : "dostał";
            const opis = `${imie} ${kupil} $${n1}$ ${licz(n1, t1.f)} po $${c1}$ zł i $${n2}$ ${licz(n2, t2.f)} po $${c2}$ zł.`;
            const cena = `${n1} \\cdot ${c1} + ${n2} \\cdot ${c2}`;
            const x = n1 * c1, y = n2 * c2;
            if (r.chance(0.5)) {
              return {
                tresc: `${opis} Ile złotych ${zaplacil} za wszystko?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Zł" }],
                odpowiedz: { w: S },
                wynik: `$${S}$ zł`,
                rozwiazanie: [
                  `Zapisujemy jedno wyrażenie: $${cena}$.`,
                  `Najpierw mnożenia: $${n1} \\cdot ${c1} = ${x}$ oraz $${n2} \\cdot ${c2} = ${y}$.`,
                  `Potem dodawanie: $${x} + ${y} = ${S}$.`,
                ],
              };
            }
            const B = [20, 50, 100].find((b) => b > S);
            return {
              tresc: `${opis} ${wielka(zaplacil)} banknotem $${B}$ zł. Ile złotych reszty ${dostal}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Reszta w zł" }],
              odpowiedz: { w: B - S },
              wynik: `$${B - S}$ zł`,
              rozwiazanie: [
                `Cena zakupów to $${cena}$. Resztę dostajemy, odejmując cenę od $${B}$, więc cenę dajemy w nawias: $${B} - (${cena})$.`,
                `Najpierw mnożenia w nawiasie: $${n1} \\cdot ${c1} = ${x}$ oraz $${n2} \\cdot ${c2} = ${y}$.`,
                `Potem dodawanie w nawiasie: $${x} + ${y} = ${S}$.`,
                `Na końcu odejmowanie: $${B} - ${S} = ${B - S}$.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
