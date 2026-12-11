// Klasa 5 (szkoła podstawowa) · rozdział IV „Ułamki dziesiętne” – Matematyka z kluczem 5 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)
// Ułamek dziesiętny trzymamy jako liczbę całkowitą n i liczbę miejsc po przecinku p: wartość to n / 10^p.

/** Liczba całkowita do zapisu w $…$: od pięciu cyfr z małą spacją między tysiącami (12\,345). */
const T = (n) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : String(n));

const cyfry = (n) => String(n).split("").map(Number);

/** n/10^p z przecinkiem i wszystkimi p miejscami po przecinku (np. fixed(305, 2) = "3{,}05", fixed(370, 2) = "3{,}70"). */
function fixed(n, p) {
  const s = String(n).padStart(p + 1, "0");
  const cal = Number(p ? s.slice(0, -p) : s);
  return p ? `${T(cal)}{,}${s.slice(-p)}` : T(cal);
}

/** To samo, ale bez zer na końcu części ułamkowej (ds(370, 2) = "3{,}7", ds(300, 2) = "3"). */
function ds(n, p) {
  while (p > 0 && n % 10 === 0) {
    n /= 10;
    p--;
  }
  return fixed(n, p);
}

/** Liczba miejsc po przecinku po skreśleniu zer na końcu. */
function miejscaPo(n, p) {
  while (p > 0 && n % 10 === 0) {
    n /= 10;
    p--;
  }
  return p;
}

const qd = (n, p) => q(n, 10 ** p);

const MIEJSCE = { "-4": "dziesięciotysięczne", "-3": "tysięczne", "-2": "setne", "-1": "dziesiąte", 0: "jedności", 1: "dziesiątki", 2: "setki", 3: "tysiące", 4: "dziesiątki tysięcy" };
/** Nazwa miejsca dla kolumny i (od prawej), gdy po przecinku jest p miejsc: „Setne”, „Jedności”… */
function miejsce(i, p) {
  const s = MIEJSCE[i - p];
  return s[0].toUpperCase() + s.slice(1);
}

/** „jedno miejsce”, „dwa miejsca”… */
const miejsc = (k) => ["zero miejsc", "jedno miejsce", "dwa miejsca", "trzy miejsca", "cztery miejsca"][k];

/** Liczba z p miejscami po przecinku, nie więcej niż `cyfr` cyfr, ostatnia cyfra po przecinku różna od zera. */
function los(r, p, cyfr, min = 2, max = 10 ** cyfr - 1) {
  for (;;) {
    const n = r.int(min, max);
    if (p === 0 || n % 10 !== 0) return n;
  }
}

/** Wyrównanie liczb do wspólnej liczby miejsc po przecinku; zwraca { A, B, p, opis }. */
function rownaj(a, b) {
  const p = Math.max(a.p, b.p);
  const A = a.n * 10 ** (p - a.p), B = b.n * 10 ** (p - b.p);
  const zera = [];
  if (a.p < p) zera.push(`$${ds(a.n, a.p)} = ${fixed(A, p)}$`);
  if (b.p < p) zera.push(`$${ds(b.n, b.p)} = ${fixed(B, p)}$`);
  const opis = `Piszemy liczby jedna pod drugą, przecinek pod przecinkiem.${zera.length ? ` Dopisujemy zera, żeby obie liczby miały tyle samo miejsc po przecinku: ${zera.join(" i ")}.` : ""}`;
  return { A, B, p, opis };
}

/** Dodawanie pisemne kolumnami: kroki rozwiązania (A i B mają tyle samo miejsc po przecinku p). */
function krokiDodaj(A, B, p, zl = false) {
  const a = cyfry(A).reverse(), b = cyfry(B).reverse();
  const len = Math.max(a.length, b.length);
  const kroki = [];
  let c = 0;
  for (let i = 0; i < len; i++) {
    const x = a[i] ?? 0, y = b[i] ?? 0, s = x + y + c;
    kroki.push(`${miejsce(i, p)}: $${x} + ${y}${c ? ` + ${c}` : ""} = ${s}$, piszę $${s % 10}$${s >= 10 ? " i pamiętam $1$" : ""}.`);
    c = s >= 10 ? 1 : 0;
  }
  if (c) kroki[kroki.length - 1] += " Zapamiętaną $1$ piszę w następnej kolumnie.";
  const wyn = fixed(A + B, p), sk = ds(A + B, p);
  kroki[kroki.length - 1] += ` Wynik: $${wyn}$${!zl && sk !== wyn ? `, czyli $${sk}$` : ""} (przecinek stawiamy pod przecinkami).`;
  return kroki;
}

/** Odejmowanie pisemne kolumnami (A > B, ta sama liczba miejsc po przecinku p). */
function krokiOdejmij(A, B, p, zl = false) {
  const a = cyfry(A).reverse(), b = cyfry(B).reverse();
  const kroki = [];
  let poz = 0;
  for (let i = 0; i < a.length; i++) {
    const x = a[i], y = b[i] ?? 0;
    const pozycz = x - poz < y ? 1 : 0;
    const gora = x + 10 * pozycz;
    const wyn = gora - poz - y;
    kroki.push(`${miejsce(i, p)}: $${gora}${poz ? " - 1" : ""} - ${y} = ${wyn}$${poz ? " (minus $1$, bo wcześniej pożyczyliśmy)" : ""}${pozycz ? ", pożyczam $1$ z kolumny po lewej" : ""}.`);
    poz = pozycz;
  }
  const f = zl ? (n) => fixed(n, p) : (n) => ds(n, p);
  const wyn = fixed(A - B, p);
  kroki[kroki.length - 1] += ` Wynik: $${wyn}$${!zl && ds(A - B, p) !== wyn ? `, czyli $${ds(A - B, p)}$` : ""}. Sprawdzenie: $${f(A - B)} + ${f(B)} = ${f(A)}$.`;
  return kroki;
}

/** Mnożenie liczb a = {n, p} i b = {n, p}: kroki i wynik {n, p}. */
function krokiMnoz(a, b) {
  const N = a.n * b.n, P = a.p + b.p;
  const wynik = fixed(N, P);
  const sk = ds(N, P);
  return {
    kroki: [
      `Mnożymy tak, jakby nie było przecinków: $${a.n} \\cdot ${b.n} = ${T(N)}$.`,
      `Liczymy miejsca po przecinku w obu czynnikach: $${a.p} + ${b.p} = ${P}$.`,
      `Wynik ma mieć ${miejsc(P)} po przecinku${String(N).length <= P ? " (brakujące cyfry uzupełniamy zerami z przodu)" : ""}: $${wynik}$${sk !== wynik ? `, czyli $${sk}$` : ""}.`,
    ],
    n: N,
    p: P,
  };
}

const IMIONA = [["Ola", "kupiła", "zapłaciła"], ["Kuba", "kupił", "zapłacił"], ["Ania", "kupiła", "zapłaciła"], ["Tomek", "kupił", "zapłacił"]];

// --- Rysunki na kartach (współrzędne liczone w kodzie; klasy stylów jak w assets/rysunki.js)

const zaok = (x) => Math.round(x * 10) / 10;
const napis = (x, y, kl, t, kotwica = "middle") => `<text${kl ? ` class="${kl}"` : ""} x="${zaok(x)}" y="${zaok(y)}" text-anchor="${kotwica}">${t}</text>`;
const kreska = (x1, y1, x2, y2, kl = "l") => `<line class="${kl}" x1="${zaok(x1)}" y1="${zaok(y1)}" x2="${zaok(x2)}" y2="${zaok(y2)}"/>`;
const kropka = (x, y) => `<circle class="k" cx="${zaok(x)}" cy="${zaok(y)}" r="3.5"/>`;
const prost = (kl, x, y, w, h) => `<rect class="${kl}" x="${zaok(x)}" y="${zaok(y)}" width="${zaok(w)}" height="${zaok(h)}"/>`;

/** Kratka 10 × 10 (100 równych kratek, bok kratki `b`): kratki z listy `zam` ([wiersz, kolumna, klasa]) są zamalowane. */
function kratka(x, y, b, zam) {
  let s = "";
  for (const [w, k, kl] of zam) s += prost(kl, x + k * b, y + w * b, b, b);
  for (let i = 1; i < 10; i++) s += kreska(x + i * b, y, x + i * b, y + 10 * b, "p") + kreska(x, y + i * b, x + 10 * b, y + i * b, "p");
  return s + prost("l", x, y, 10 * b, 10 * b);
}

/** Tabelka miejsc liczby 12,845: dziesiątki, jedności, przecinek, dziesiąte, setne, tysięczne. */
const RYS_TABELA = (() => {
  const x0 = 9, w = 58, y = 30, h = 40, przec = 12;
  const lewo = (i) => x0 + i * w, prawo = (i) => x0 + 2 * w + przec + (i - 2) * w;
  const xk = (i) => (i < 2 ? lewo(i) : prawo(i));
  const naglowki = ["dziesiątki", "jedności", "dziesiąte", "setne", "tysięczne"];
  const wartosci = ["10", "1", "1/10", "1/100", "1/1000"];
  const cyfry5 = ["1", "2", "8", "4", "5"];
  let s = `<svg viewBox="0 0 320 120">`;
  for (let i = 0; i < 5; i++) {
    s += prost(i < 2 ? "w" : "w2", xk(i), y, w, h) + prost("l", xk(i), y, w, h);
    s += napis(xk(i) + w / 2, y - 8, "tm", naglowki[i]) + napis(xk(i) + w / 2, y + h / 2 + 5, "", cyfry5[i]) + napis(xk(i) + w / 2, y + h + 15, "tm", wartosci[i]);
  }
  s += napis(x0 + 2 * w + przec / 2, y + h / 2 + 10, "", ",");
  return `${s}${napis(160, 112, "tm", "po przecinku: 8 dziesiątych, 4 setne, 5 tysięcznych")}</svg>`;
})();

/** 0,25 = 25/100 = 1/4: kratka 10 × 10, zamalowane 25 setnych. */
const RYS_KRATKA_025 = (() => {
  const zam = [];
  for (let n = 0; n < 25; n++) zam.push([n % 10, Math.floor(n / 10), "w"]);
  return `<svg viewBox="0 0 300 150">${kratka(20, 14, 12, zam)}`
    + napis(220, 52, "ta", "25 z 100 kratek") + napis(220, 76, "", "0,25 = 25/100")
    + napis(220, 100, "", "25/100 = 1/4") + napis(220, 124, "tm", "ćwiartka całej kratki") + "</svg>";
})();

/** Oś liczbowa od 0 do 1 z podziałką co 0,1 i punktami 0,3 oraz 0,8. */
const RYS_OS_01 = (() => {
  const X = (v) => 20 + 28 * v, y = 50;
  let s = `<svg viewBox="0 0 320 100">${kreska(12, y, 308, y)}`;
  for (let i = 0; i <= 10; i++) s += kreska(X(i), y - (i % 5 === 0 ? 8 : 5), X(i), y + (i % 5 === 0 ? 8 : 5)) + napis(X(i), y + 24, "tm", i === 0 ? "0" : i === 10 ? "1" : `0,${i}`);
  for (const i of [3, 8]) s += kropka(X(i), y) + napis(X(i), y - 16, "ta", `0,${i}`);
  return `${s}${napis(160, 94, "tm", "od 0 do 1 jest 10 równych części, każda to 0,1")}</svg>`;
})();

/** Działanie pisemne: wiersze to napisy z przecinkiem ("12,45"), cyfry stoją w kolumnach; przecinek pod przecinkiem. */
function slupek({ wiersze, znak, kreskaPo, male = [], opis }) {
  const cx = { lewo: [150, 175], przec: 196, prawo: [217, 242] }; // kolumny: dziesiątki, jedności, przecinek, dziesiąte, setne
  const wstaw = (t, y, kl) => {
    const [c, u = ""] = t.split(",");
    let s = "";
    [...c].reverse().forEach((ch, i) => (s += napis(cx.lewo[1] - i * 25, y, kl, ch)));
    if (u) s += napis(cx.przec, y, kl, ",");
    [...u].forEach((ch, i) => (s += napis(cx.prawo[0] + i * 25, y, kl, ch)));
    return s;
  };
  const ys = [44, 72, 104];
  let s = `<svg viewBox="0 0 300 176">`;
  wiersze.forEach((t, i) => (s += wstaw(t, ys[i], i === 2 ? "ta" : "")));
  s += napis(125, ys[1], "", znak) + kreska(120, kreskaPo, 262, kreskaPo);
  for (const [x, t] of male) s += napis(x, 28, "tm", t);
  opis.forEach((o, i) => (s += napis(20, 134 + i * 16, "tm", o, "start")));
  return `${s}</svg>`;
}

/** 12,45 + 3,70 = 16,15 (dopisane zero, przeniesienie z dziesiątych). */
const RYS_DODAWANIE = slupek({
  wiersze: ["12,45", "3,70", "16,15"], znak: "+", kreskaPo: 82, male: [[175, "1"]],
  opis: ["setne: 5 + 0 = 5", "dziesiąte: 4 + 7 = 11, piszę 1 i pamiętam 1", "jedności: 2 + 3 + 1 = 6, dziesiątki: 1"],
});

/** 5,00 − 2,35 = 2,65 (pożyczka: 4, 9 i 10 nad kolumnami). */
const RYS_ODEJMOWANIE = slupek({
  wiersze: ["5,00", "2,35", "2,65"], znak: "−", kreskaPo: 82, male: [[175, "4"], [217, "9"], [242, "10"]],
  opis: ["setne: 10 − 5 = 5 (pożyczka)", "dziesiąte: 9 − 3 = 6", "jedności: 4 − 2 = 2"],
});

/** 0,3 · 0,2 = 0,06: kratka 10 × 10, 3 kolumny i 2 wiersze, wspólna część to 6 kratek. */
const RYS_MNOZENIE_KRATKA = (() => {
  const zam = [];
  for (let w = 0; w < 10; w++) for (let k = 0; k < 10; k++) if (k < 3 || w < 2) zam.push([w, k, k < 3 && w < 2 ? "w2" : "w"]);
  const x = 44, y = 30, b = 12;
  return `<svg viewBox="0 0 300 170">${kratka(x, y, b, zam)}`
    + kreska(x, y - 6, x + 3 * b, y - 6, "a") + napis(x + 1.5 * b, y - 11, "ta", "0,3")
    + kreska(x - 6, y, x - 6, y + 2 * b, "a") + napis(x - 11, y + b + 5, "ta", "0,2", "end")
    + napis(232, 62, "tm", "część wspólna:") + napis(232, 80, "ta", "6 z 100 kratek") + napis(232, 104, "", "0,3 · 0,2 = 0,06")
    + napis(150, 164, "tm", "6 setnych to 0,06, a nie 0,6") + "</svg>";
})();

/** 3 : 0,25 = 12: oś od 0 do 3 m, 12 kawałków po 0,25 m. */
const RYS_ILE_RAZY = (() => {
  const x0 = 16, kaw = 24, y = 34, h = 26;
  let s = `<svg viewBox="0 0 320 110">`;
  for (let i = 0; i < 12; i++) s += prost(i % 2 ? "w2" : "w", x0 + i * kaw, y, kaw, h);
  s += prost("l", x0, y, 12 * kaw, h);
  for (let i = 1; i < 12; i++) s += kreska(x0 + i * kaw, y, x0 + i * kaw, y + h, i % 4 === 0 ? "l" : "p");
  for (let m = 0; m <= 3; m++) s += napis(x0 + m * 4 * kaw, y + h + 20, "", m === 3 ? "3 m" : String(m));
  return `${s}${napis(160, 20, "ta", "12 kawałków po 0,25 m")}${napis(160, 102, "tm", "3 : 0,25 = 12, bo 0,25 mieści się w 3 dwanaście razy")}</svg>`;
})();

/** Linijka od 0 do 6 cm z milimetrami; zaznaczone 4,5 cm = 45 mm. */
const RYS_LINIJKA = (() => {
  const x0 = 16, cm = 48, y = 34, h = 40;
  const X = (mm) => x0 + (mm * cm) / 10;
  let s = `<svg viewBox="0 0 320 110">` + prost("w", x0, y, 6 * cm, h) + prost("l", x0, y, 6 * cm, h);
  for (let mm = 1; mm < 60; mm++) if (mm % 10 !== 0) s += kreska(X(mm), y, X(mm), y + (mm % 5 === 0 ? 13 : 8));
  for (let c = 0; c <= 6; c++) s += kreska(X(c * 10), y, X(c * 10), y + 18) + napis(X(c * 10), y + h + 16, "", String(c));
  s += kreska(x0, y - 8, X(45), y - 8, "a") + kropka(X(45), y - 8) + napis(X(45) - 4, y - 16, "ta", "4,5 cm = 45 mm", "end");
  return `${s}${napis(160, 106, "tm", "1 cm to 10 mm, więc 0,1 cm to 1 mm")}</svg>`;
})();

/** Schemat zamiany jednostek długości: w prawo mnożymy (· 1000, · 100, · 10), w lewo dzielimy. */
const RYS_SCHEMAT_JEDNOSTEK = (() => {
  const nazwy = ["km", "m", "cm", "mm"], czynniki = ["1000", "100", "10"];
  const cx = [40, 120, 200, 280], yg = 52, yd = 82;
  let s = `<svg viewBox="0 0 320 148">`;
  nazwy.forEach((n, i) => (s += prost("w", cx[i] - 32, yg, 64, yd - yg) + prost("l", cx[i] - 32, yg, 64, yd - yg) + napis(cx[i], yg + 21, "ta", n)));
  const grot = (x, y, dx, dy) => {
    const d = Math.hypot(dx, dy), ux = dx / d, uy = dy / d, c = Math.cos(0.5), si = Math.sin(0.5);
    const a = [ux * c - uy * si, ux * si + uy * c], b = [ux * c + uy * si, -ux * si + uy * c];
    return `<path class="a" d="M ${zaok(x - 8 * a[0])} ${zaok(y - 8 * a[1])} L ${zaok(x)} ${zaok(y)} L ${zaok(x - 8 * b[0])} ${zaok(y - 8 * b[1])}"/>`;
  };
  for (let i = 0; i < 3; i++) {
    const m = (cx[i] + cx[i + 1]) / 2;
    s += `<path class="a" d="M ${cx[i]} ${yg - 2} Q ${m} ${yg - 40} ${cx[i + 1]} ${yg - 2}"/>` + grot(cx[i + 1], yg - 2, cx[i + 1] - m, 38) + napis(m, 22, "ta", `· ${czynniki[i]}`);
    s += `<path class="a" d="M ${cx[i + 1]} ${yd + 2} Q ${m} ${yd + 40} ${cx[i]} ${yd + 2}"/>` + grot(cx[i], yd + 2, cx[i] - m, -38) + napis(m, yd + 38, "ta", `: ${czynniki[i]}`);
  }
  return `${s}${napis(160, 142, "tm", "w prawo mnożymy, w lewo dzielimy")}</svg>`;
})();

export default {
  tematy: [
    // ------------------------------------------------------------------------------------------------
    {
      id: "ulamek-dziesietny",
      nazwa: "Ułamek dziesiętny",
      sciaga: [
        {
          nazwa: "Zapis ułamka dziesiętnego",
          slownie: "Cyfry przed przecinkiem to całości. Pierwsza cyfra po przecinku to dziesiąte części, druga to setne, a trzecia to tysięczne.",
          tex: "5{,}37=5+\\frac{3}{10}+\\frac{7}{100}",
          litery: "W liczbie $5{,}37$ cyfra $3$ to dziesiąte części, a cyfra $7$ to setne części.",
          przyklad: "W liczbie $12{,}845$ cyfra $8$ to dziesiąte, $4$ to setne, $5$ to tysięczne. Czytamy: dwanaście i osiemset czterdzieści pięć tysięcznych.",
          uwaga: "W liczbie $0{,}7$ cyfra $7$ oznacza siedem dziesiątych, a nie siedem całości.",
          rysunek: RYS_TABELA,
        },
        {
          nazwa: "Czytanie ułamków dziesiętnych",
          slownie: "Najpierw czytamy całości, potem słowo „i”, a na końcu cyfry po przecinku jako jedną liczbę. Ostatnie miejsce po przecinku mówi, jakie to części: dziesiąte, setne albo tysięczne.",
          przyklad: "$0{,}5$ czytamy: pięć dziesiątych. $2{,}5$ czytamy: dwa i pięć dziesiątych. $0{,}07$ czytamy: siedem setnych. $3{,}125$ czytamy: trzy i sto dwadzieścia pięć tysięcznych.",
          uwaga: "$0{,}07$ to siedem setnych, a nie siedem dziesiątych. Policz miejsca po przecinku: dwa miejsca to setne.",
        },
        {
          nazwa: "Ułamek dziesiętny i zwykły",
          slownie: "Ułamek dziesiętny to inny zapis ułamka zwykłego o mianowniku $10$, $100$ albo $1000$. Tyle miejsc po przecinku, ile zer w mianowniku.",
          tex: "0{,}7=\\frac{7}{10}\\qquad 0{,}25=\\frac{25}{100}\\qquad 0{,}045=\\frac{45}{1000}",
          przyklad: "$2{,}3 = 2\\frac{3}{10}$. Dalej: $0{,}25 = \\frac{25}{100} = \\frac{1}{4}$, bo skracamy przez $25$. Na kratce widać, że $25$ setnych to ćwiartka całości.",
          uwaga: "$0{,}05$ to $\\frac{5}{100}$, a nie $\\frac{5}{10}$. Dwa miejsca po przecinku, więc w mianowniku jest $100$.",
          rysunek: RYS_KRATKA_025,
        },
        {
          nazwa: "Ułamek zwykły na dziesiętny",
          slownie: "Rozszerz ułamek tak, żeby w mianowniku było $10$, $100$ albo $1000$. Potem zapisz go z przecinkiem. W liczbie mieszanej całości po prostu przepisz.",
          tex: "\\frac{3}{4}=\\frac{75}{100}=0{,}75",
          przyklad: "$\\frac{7}{20} = \\frac{35}{100} = 0{,}35$. Dalej: $\\frac{3}{8} = \\frac{375}{1000} = 0{,}375$ (rozszerzamy przez $125$) i $4\\frac{1}{2} = 4{,}5$. Warto pamiętać: $\\frac{1}{2} = 0{,}5$, $\\frac{1}{4} = 0{,}25$, $\\frac{3}{4} = 0{,}75$, $\\frac{1}{5} = 0{,}2$, $\\frac{1}{20} = 0{,}05$.",
          uwaga: "Nie każdy ułamek da się tak zapisać. Z $\\frac{1}{3}$ nie zrobimy mianownika $100$. Takimi ułamkami na razie się nie zajmujemy.",
        },
        {
          nazwa: "Ułamek dziesiętny na osi liczbowej",
          slownie: "Odcinek od $0$ do $1$ dzielimy na $10$ równych części. Każda część to jedna dziesiąta, czyli $0{,}1$. Liczba leży tyle kresek za zerem, ile dziesiątych ma jej zapis. Z dwóch liczb na osi większa leży po prawej stronie.",
          tex: "0<0{,}3<0{,}8<1",
          przyklad: "$0{,}3$ leży trzy kreski za zerem, a $0{,}8$ osiem kresek. Liczba $0{,}35$ leży w połowie drogi między $0{,}3$ a $0{,}4$. Liczba $1{,}7$ leży między $1$ a $2$, siedem kresek za jedynką.",
          uwaga: "Kreski liczymy od zera. Pierwsza kreska na lewo od $1$ to $0{,}9$, a nie $0{,}1$.",
          rysunek: RYS_OS_01,
        },
        {
          nazwa: "Porównywanie ułamków dziesiętnych",
          slownie: "Najpierw porównaj całości. Gdy są równe, porównuj cyfry po przecinku po kolei: dziesiąte, potem setne, potem tysięczne. Zera na końcu można dopisać i liczba się nie zmienia.",
          tex: "0{,}7=0{,}70=0{,}700",
          przyklad: "$3{,}49 < 3{,}5$, bo $3{,}5 = 3{,}50$, a $49$ setnych to mniej niż $50$ setnych. Od najmniejszej: $0{,}08 < 0{,}78 < 0{,}8$.",
          uwaga: "$0{,}25$ nie jest większe od $0{,}3$ tylko dlatego, że $25 > 3$. Dopisz zero: $0{,}25$ i $0{,}30$. Większe jest $0{,}30$.",
        },
      ],
      jak: [
        "Policz miejsca po przecinku. To mówi, jaki będzie mianownik: jedno miejsce to $10$, dwa miejsca to $100$, trzy to $1000$.",
        "Zamieniając ułamek zwykły na dziesiętny, rozszerz go do mianownika $10$, $100$ albo $1000$ i zapisz z przecinkiem.",
        "Porównując, dopisz zera, żeby obie liczby miały tyle samo miejsc po przecinku.",
        "Porównuj od lewej: najpierw całości, potem dziesiąte, setne i tysięczne.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Jaka cyfra stoi na miejscu setnych w liczbie $36{,}418$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$1$", "$8$", "$6$"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Jak zapisać ułamek $\\frac{9}{100}$ w postaci dziesiętnej? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}9$", "$0{,}009$", "$9{,}1$", "$0{,}09$"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Jak zapisać ułamek $\\frac{3}{4}$ w postaci dziesiętnej? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}75$", "$0{,}34$", "$0{,}25$", "$3{,}4$"],
          poprawna: 0,
        },
        {
          nr: "4",
          tresc: "Która z liczb jest największa? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}6$", "$0{,}59$", "$0{,}611$", "$0{,}06$"],
          poprawna: 2,
        },
        {
          nr: "5",
          tresc: "Który zapis oznacza „dwa i pięć dziesiątych”? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2{,}5$", "$0{,}25$", "$2{,}05$", "$2{,}005$"],
          poprawna: 0,
        },
        {
          nr: "6",
          tresc: "Na osi liczbowej odcinek od $0$ do $1$ podzielono na $10$ równych części. Punkt leży na siódmej kresce za zerem. Jaką liczbę oznacza ten punkt? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}07$", "$0{,}7$", "$7$", "$1{,}7$"],
          poprawna: 1,
        },
        {
          nr: "7",
          tresc: "Która z liczb jest równa $0{,}5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}05$", "$5{,}0$", "$0{,}50$", "$0{,}055$"],
          poprawna: 2,
        },
        {
          nr: "8",
          tresc: "Która nierówność jest prawdziwa? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}5 > 0{,}45$", "$0{,}5 < 0{,}45$", "$0{,}5 = 0{,}45$", "$0{,}05 > 0{,}45$"],
          poprawna: 0,
        },
        {
          nr: "9",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$4{,}5 = 4\\frac{1}{2}$", litery: "PF", poprawna: 0 },
            { tekst: "$0{,}07 = \\frac{7}{10}$", litery: "PF", poprawna: 1 },
            { tekst: "$1{,}3 < 1{,}29$", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "10",
          punkty: 2,
          tresc: "W konkursie skoku w dal Ala skoczyła $3{,}2$ m, Bartek $3{,}19$ m, Celina $3\\frac{1}{4}$ m, a Darek $3{,}205$ m. Ustaw uczestników od tego, kto skoczył najkrócej, do tego, kto skoczył najdalej. **Zapisz obliczenia.**",
          rozwiazanie: "Zapisujemy wynik Celiny jako ułamek dziesiętny: $3\\frac{1}{4} = 3\\frac{25}{100} = 3{,}25$.\n\nDopisujemy zera, żeby wszystkie liczby miały po trzy miejsca po przecinku: $3{,}200$, $3{,}190$, $3{,}250$, $3{,}205$.\n\nPorównujemy: $3{,}190 < 3{,}200 < 3{,}205 < 3{,}250$.\n\nOdpowiedź: Od najkrótszego skoku: Bartek, Ala, Darek, Celina.",
        },
        {
          nr: "11",
          punkty: 2,
          tresc: "Zapisz liczby $0{,}35$ i $2{,}04$ w postaci ułamka zwykłego albo liczby mieszanej. Skróć ułamki. **Zapisz obliczenia.**",
          rozwiazanie: "Liczba $0{,}35$ ma dwa miejsca po przecinku, więc mianownik to $100$: $0{,}35 = \\frac{35}{100}$.\n\nSkracamy przez $5$: $\\frac{35}{100} = \\frac{7}{20}$.\n\nLiczba $2{,}04$: całości zostają, a $0{,}04 = \\frac{4}{100} = \\frac{1}{25}$.\n\nOdpowiedź: $0{,}35 = \\frac{7}{20}$ oraz $2{,}04 = 2\\frac{1}{25}$.",
        },
        {
          nr: "12",
          punkty: 2,
          tresc: "Zapisz cyframi liczby: pięć setnych, dwa i trzy dziesiąte, osiem tysięcznych, jeden i dwadzieścia pięć setnych. Ustaw je od najmniejszej do największej. **Zapisz obliczenia.**",
          rozwiazanie: "Pięć setnych to $0{,}05$ (dwa miejsca po przecinku). Dwa i trzy dziesiąte to $2{,}3$. Osiem tysięcznych to $0{,}008$ (trzy miejsca po przecinku). Jeden i dwadzieścia pięć setnych to $1{,}25$.\n\nDopisujemy zera, żeby wszystkie liczby miały trzy miejsca po przecinku: $0{,}050$, $2{,}300$, $0{,}008$, $1{,}250$.\n\nPorównujemy: $0{,}008 < 0{,}050 < 1{,}250 < 2{,}300$.\n\nOdpowiedź: od najmniejszej do największej: $0{,}008$; $0{,}05$; $1{,}25$; $2{,}3$.",
        },
      ],
      generatory: [
        {
          id: "zamiana-ulamkow",
          nazwa: "Zamiana ułamków",
          opis: "Zamień ułamek dziesiętny na zwykły albo ułamek zwykły (też liczbę mieszaną) na dziesiętny.",
          generuj(r) {
            if (r.chance(0.45)) {
              const p = r.int(1, 3);
              const n = los(r, p, p, 1);
              const x = qd(n, p), mian = 10 ** p;
              const kroki = [
                `Liczba $${fixed(n, p)}$ ma ${miejsc(p)} po przecinku, więc w mianowniku piszemy $${mian}$.`,
                `W liczniku piszemy cyfry po przecinku: $${fixed(n, p)} = \\frac{${n}}{${mian}}$.`,
              ];
              if (x.d !== mian) kroki.push(`Skracamy ułamek: $\\frac{${n}}{${mian}} = ${x.tex()}$.`);
              return {
                tresc: r.pick([`Zapisz ułamek dziesiętny $${fixed(n, p)}$ w postaci ułamka zwykłego. Skróć go, jeśli się da.`, `Zamień $${fixed(n, p)}$ na ułamek zwykły i skróć go, jeśli to możliwe.`]),
                pola: [{ id: "w", typ: "liczba", etykieta: "Ułamek zwykły (wpisz jako licznik/mianownik)" }],
                odpowiedz: { w: x },
                wynik: `$${x.tex()}$`,
                rozwiazanie: kroki,
              };
            }
            const d = r.pick([2, 4, 5, 8, 20, 25, 50]);
            const n = r.int(1, d - 1);
            const w = r.chance(0.35) ? r.int(1, 9) : 0;
            let m = 1;
            while (10 ** m % d !== 0) m++;
            const mult = 10 ** m / d, N = n * mult, razem = w * 10 ** m + N;
            const zap = `${w ? w : ""}\\frac{${n}}{${d}}`;
            return {
              tresc: r.pick([`Zapisz $${zap}$ w postaci ułamka dziesiętnego.`, `Zamień $${zap}$ na ułamek dziesiętny.`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Ułamek dziesiętny" }],
              odpowiedz: { w: q(w * d + n, d) },
              wynik: `$${ds(razem, m)}$`,
              rozwiazanie: [
                `Szukamy liczby, przez którą pomnożymy mianownik, żeby dostać $${10 ** m}$: $${d} \\cdot ${mult} = ${10 ** m}$.`,
                `Tę samą liczbę mnożymy w liczniku: $\\frac{${n}}{${d}} = \\frac{${n} \\cdot ${mult}}{${d} \\cdot ${mult}} = \\frac{${N}}{${10 ** m}}$.`,
                `Zapisujemy z przecinkiem${w ? ` (całości $${w}$ po prostu przepisujemy)` : ""}: $${ds(razem, m)}$.`,
              ],
            };
          },
        },
        {
          id: "porownaj-dziesietne",
          nazwa: "Porównaj liczby",
          opis: "Wstaw znak $<$, $=$ lub $>$ między dwoma ułamkami dziesiętnymi albo między ułamkiem zwykłym a dziesiętnym.",
          generuj(r) {
            const ZN = ["<", "=", ">"];
            let A3, B3, TA, TB;
            let wstep = null;
            const typ = r.int(0, 4);
            if (typ === 0) {
              const k = r.int(1, 2), i = r.int(0, 9);
              const X = i * 10 ** k + los(r, k, k, 1);
              A3 = B3 = X * 10 ** (3 - k);
              TA = fixed(X, k);
              TB = fixed(X * 10, k + 1);
            } else if (typ === 1) {
              const i = r.int(0, 9), t = r.int(2, 9), u = r.int(5, 9);
              A3 = (i * 10 + t) * 100;
              B3 = (i * 100 + (t - 1) * 10 + u) * 10;
              TA = fixed(i * 10 + t, 1);
              TB = fixed(i * 100 + (t - 1) * 10 + u, 2);
            } else if (typ === 2) {
              A3 = los(r, 3, 4, 101);
              B3 = los(r, 3, 4, 101);
              TA = ds(A3, 3);
              TB = ds(B3, 3);
            } else if (typ === 3) {
              const i = r.int(0, 8);
              A3 = i * 1000 + los(r, 3, 3, 11);
              B3 = A3 + r.pick([-1, 1]) * r.pick([1, 10, 100]) * r.int(1, 9);
              if (B3 < 1000 * i || B3 % 10 === 0 && r.chance(0.5)) B3 = A3 + r.pick([1, 10, 100]);
              TA = ds(A3, 3);
              TB = ds(B3, 3);
            } else {
              const [fn, fd] = r.pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [7, 10], [1, 20], [3, 20], [9, 20], [3, 25], [7, 25]]);
              const n100 = (fn * 100) / fd;
              const b100 = Math.min(99, Math.max(1, n100 + r.pick([-10, -5, -1, 0, 0, 1, 5, 10])));
              A3 = n100 * 10;
              B3 = b100 * 10;
              TA = `\\frac{${fn}}{${fd}}`;
              TB = ds(B3, 3);
              wstep = `$${TA} = ${ds(A3, 3)}$ (rozszerzamy ułamek do mianownika $10$ albo $100$).`;
            }
            if (r.chance(0.5)) [A3, B3, TA, TB] = [B3, A3, TB, TA];
            const wyn = A3 < B3 ? 0 : A3 === B3 ? 1 : 2;
            const da = ds(A3, 3), db = ds(B3, 3);
            const P = Math.max(miejscaPo(A3, 3), miejscaPo(B3, 3), 1);
            const A1 = A3 / 10 ** (3 - P), B1 = B3 / 10 ** (3 - P);
            const sa = String(A1).padStart(P + 1, "0"), sb = String(B1).padStart(P + 1, "0");
            const kroki = [];
            if (wstep) kroki.push(wstep);
            if (miejscaPo(A3, 3) !== miejscaPo(B3, 3)) kroki.push(`Dopisujemy zera, żeby obie liczby miały po ${P === 1 ? "jednym miejscu" : `${P} miejsca`} po przecinku: $${fixed(A1, P)}$ i $${fixed(B1, P)}$.`);
            let j = 0;
            while (j < sa.length && sa[j] === sb[j]) j++;
            if (j === sa.length) {
              kroki.push(`Wszystkie cyfry są takie same, więc liczby są równe.`);
            } else {
              const nazwa = j === 0 ? "całości" : ["dziesiąte", "setne", "tysięczne"][j - 1];
              kroki.push(`Porównujemy cyfry od lewej. Pierwsza różnica jest na miejscu: ${nazwa}. Mamy tam $${sa[j]}$ i $${sb[j]}$, a $${sa[j]} ${sa[j] < sb[j] ? "<" : ">"} ${sb[j]}$.`);
            }
            kroki.push(`Zatem $${TA} ${ZN[wyn]} ${TB}$.`);
            return {
              tresc: r.pick([`Porównaj liczby $${TA}$ i $${TB}$. Jaki znak należy wstawić między nie?`, `Jaki znak ($<$, $=$ albo $>$) trzeba wstawić między $${TA}$ i $${TB}$?`]),
              pola: [{ id: "w", typ: "wybor", etykieta: "Znak", opcje: ["$<$", "$=$", "$>$"] }],
              odpowiedz: { w: wyn },
              wynik: `$${TA} ${ZN[wyn]} ${TB}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "cyfry-miejsca",
          nazwa: "Cyfry po przecinku",
          opis: "Jaka cyfra stoi na danym miejscu (dziesiąte, setne, tysięczne) albo jaki ułamek dziesiętny ma podane cyfry.",
          generuj(r) {
            const p = r.int(2, 3);
            const MIEJ = ["dziesiątych", "setnych", "tysięcznych"];
            const d = [];
            for (let i = 0; i < p; i++) d.push(i === p - 1 ? r.int(1, 9) : r.int(0, 9));
            const dd = d.reduce((s, x) => s * 10 + x, 0);
            const kolejnosc = `Pierwsza cyfra po przecinku to dziesiąte, druga to setne${p === 3 ? ", a trzecia to tysięczne" : ""}.`;
            if (r.chance(0.5)) {
              const n = r.int(0, 99) * 10 ** p + dd, m = r.int(0, p - 1);
              return {
                tresc: `Jaka cyfra stoi na miejscu ${MIEJ[m]} w liczbie $${fixed(n, p)}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Cyfra" }],
                odpowiedz: { w: d[m] },
                wynik: `$${d[m]}$`,
                rozwiazanie: [kolejnosc, `W liczbie $${fixed(n, p)}$ po przecinku stoją cyfry: ${d.map((x) => `$${x}$`).join(", ")}.`, `Na miejscu ${MIEJ[m]} stoi cyfra $${d[m]}$.`],
              };
            }
            const a = r.int(1, 9), n = a * 10 ** p + dd;
            const opisCyfr = d.map((x, i) => `cyfrę ${MIEJ[i]} $${x}$`);
            const czesci = `cyfrę jedności $${a}$, ${opisCyfr.slice(0, -1).join(", ")} i ${opisCyfr[p - 1]}`;
            return {
              tresc: `Liczba ma ${czesci}. Zapisz tę liczbę.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: qd(n, p) },
              wynik: `$${fixed(n, p)}$`,
              rozwiazanie: [`Cyfra jedności stoi przed przecinkiem: $${a}$.`, kolejnosc, `Piszemy kolejno: $${a}$, przecinek, ${d.map((x) => `$${x}$`).join(", ")}. Liczba to $${fixed(n, p)}$.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "dodawanie-odejmowanie",
      nazwa: "Dodawanie i odejmowanie ułamków dziesiętnych",
      sciaga: [
        {
          nazwa: "Dodawanie pisemne",
          slownie: "Piszemy liczby jedna pod drugą tak, żeby przecinek stał pod przecinkiem. Dodajemy kolumnami od prawej, jak liczby naturalne. Przecinek w wyniku piszemy pod przecinkami.",
          tex: "\\begin{array}{r}12{,}45\\\\ +\\ 3{,}70\\\\ \\hline 16{,}15\\end{array}",
          przyklad: "$12{,}45 + 3{,}7$: dopisuję zero, $3{,}7 = 3{,}70$. Setne: $5 + 0 = 5$. Dziesiąte: $4 + 7 = 11$, piszę $1$ i pamiętam $1$. Jedności: $2 + 3 + 1 = 6$. Dziesiątki: $1$. Wynik: $16{,}15$.",
          uwaga: "Dodajemy tylko cyfry z tej samej kolumny. W działaniu $12{,}45 + 3{,}7$ nie wolno dodać $7$ dziesiątych do $5$ setnych.",
          rysunek: RYS_DODAWANIE,
        },
        {
          nazwa: "Odejmowanie pisemne",
          slownie: "Też piszemy przecinek pod przecinkiem. Gdy na górze jest mniejsza cyfra niż na dole, pożyczamy $1$ z sąsiedniej kolumny po lewej. Wynik sprawdzamy dodawaniem.",
          tex: "\\begin{array}{r}5{,}00\\\\ -\\ 2{,}35\\\\ \\hline 2{,}65\\end{array}",
          przyklad: "$5 - 2{,}35$: zapisuję $5 = 5{,}00$. Setne: $10 - 5 = 5$ (pożyczka). Dziesiąte: po pożyczce zostało $9$, więc $9 - 3 = 6$. Jedności: zostały $4$, więc $4 - 2 = 2$. Wynik: $2{,}65$. Sprawdzenie: $2{,}65 + 2{,}35 = 5$.",
          uwaga: "Od większej liczby odejmujemy mniejszą. Nie zamieniaj miejscami cyfr w kolumnie, np. $4 - 9$ nie daje $5$.",
          rysunek: RYS_ODEJMOWANIE,
        },
        {
          nazwa: "Dopisywanie zer",
          slownie: "Zera na końcu części po przecinku nie zmieniają liczby. Dopisz je, żeby obie liczby miały tyle samo miejsc po przecinku. Liczbę naturalną zapisz z przecinkiem i zerami.",
          tex: "7=7{,}0=7{,}00\\qquad 2{,}5=2{,}50",
          przyklad: "$3{,}6 + 4{,}75$: zapisuję $3{,}6 = 3{,}60$. Wtedy $3{,}60 + 4{,}75 = 8{,}35$. Liczba naturalna: $10 - 3{,}45$, więc $10 = 10{,}00$.",
          uwaga: "Zera dopisujemy na końcu części po przecinku. $2{,}5$ to nie to samo co $2{,}05$.",
        },
        {
          nazwa: "Szacowanie i sprawdzanie",
          slownie: "Zaokrąglij liczby do całości i policz w pamięci. Wynik dokładny powinien być bliski oszacowaniu. Dodawanie sprawdzamy odejmowaniem, a odejmowanie dodawaniem.",
          tex: "4{,}8+5{,}15\\approx 5+5=10",
          przyklad: "Dokładnie $4{,}8 + 5{,}15 = 9{,}95$, a oszacowanie to $10$. Pasuje. Ceny w złotych mają dwa miejsca po przecinku: $4{,}50$ zł to $4$ zł $50$ gr.",
          uwaga: "Gdy wynik odejmowania wyszedł większy od liczby, od której odejmujemy, to gdzieś jest błąd.",
        },
        {
          nazwa: "Reszta z zakupów",
          slownie: "Najpierw dodaj ceny wszystkich rzeczy. Potem odejmij tę sumę od kwoty, którą zapłaciłeś. Kwoty w złotych zapisuj z dwoma miejscami po przecinku.",
          tex: "\\text{reszta}=\\text{zapłacone}-\\text{suma cen}",
          przyklad: "Chleb $3{,}80$ zł i masło $6{,}45$ zł: razem $10{,}25$ zł. Płacisz $20$ zł, więc reszta to $20 - 10{,}25 = 9{,}75$ zł. Sprawdzenie: $10{,}25 + 9{,}75 = 20$.",
          uwaga: "Nie odejmuj każdej ceny osobno od $20$ zł i nie dodawaj tych wyników. Najpierw zawsze dodaj ceny.",
        },
      ],
      jak: [
        "Zapisz liczby jedna pod drugą: przecinek pod przecinkiem.",
        "Dopisz zera, żeby obie liczby miały tyle samo miejsc po przecinku. Liczbę naturalną zapisz z przecinkiem.",
        "Licz kolumnami od prawej do lewej. Pamiętaj o zapamiętanej jedynce albo o pożyczce.",
        "Wpisz przecinek w wyniku pod przecinkami. Sprawdź wynik szacowaniem albo działaniem odwrotnym.",
      ],
      zadania: [
        {
          nr: "13",
          tresc: "Ile to jest $3{,}6 + 4{,}75$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$7{,}81$", "$8{,}35$", "$5{,}11$", "$7{,}35$"],
          poprawna: 1,
        },
        {
          nr: "14",
          tresc: "Ile to jest $10 - 3{,}45$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6{,}65$", "$7{,}45$", "$7{,}55$", "$6{,}55$"],
          poprawna: 3,
        },
        {
          nr: "15",
          tresc: "Ola kupiła chleb za $3{,}80$ zł i masło za $6{,}45$ zł. Zapłaciła banknotem $20$ zł. Ile reszty dostała? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10{,}25$ zł", "$9{,}25$ zł", "$9{,}75$ zł", "$16{,}20$ zł"],
          poprawna: 2,
        },
        {
          nr: "16",
          tresc: "Ile to jest $8{,}4 - 5{,}9$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}5$", "$3{,}1$", "$2{,}15$", "$2{,}5$"],
          poprawna: 3,
        },
        {
          nr: "17",
          tresc: "Oszacuj wynik działania $9{,}85 - 3{,}9$. Zaokrąglij każdą liczbę do całości. **Wybierz właściwą odpowiedź.**",
          opcje: ["$7$", "$6$", "$5$", "$14$"],
          poprawna: 1,
        },
        {
          nr: "18",
          tresc: "Ile to jest $5 - 2{,}37$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}37$", "$3{,}63$", "$2{,}63$", "$2{,}37$"],
          poprawna: 2,
        },
        {
          nr: "19",
          tresc: "Kuba kupił zeszyt za $3{,}50$ zł i długopis za $2{,}80$ zł. Zapłacił banknotem $10$ zł. Ile reszty dostał? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}70$ zł", "$4{,}30$ zł", "$3{,}30$ zł", "$6{,}30$ zł"],
          poprawna: 0,
        },
        {
          nr: "20",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$0{,}7 + 0{,}5 = 0{,}12$", litery: "PF", poprawna: 1 },
            { tekst: "$6 - 0{,}6 = 5{,}4$", litery: "PF", poprawna: 0 },
            { tekst: "$1{,}25 + 0{,}75 = 2$", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "21",
          punkty: 2,
          tresc: "Trasa rowerowa składa się z trzech odcinków o długościach $4{,}7$ km, $3{,}85$ km i $2{,}5$ km. Ile kilometrów ma cała trasa? **Zapisz obliczenia.**",
          rozwiazanie: "Zapisujemy liczby z dwoma miejscami po przecinku: $4{,}70$, $3{,}85$, $2{,}50$.\n\nDodajemy pierwsze dwie: $4{,}70 + 3{,}85 = 8{,}55$.\n\nDodajemy trzecią: $8{,}55 + 2{,}50 = 11{,}05$.\n\nOdpowiedź: Cała trasa ma $11{,}05$ km.",
        },
        {
          nr: "22",
          punkty: 3,
          tresc: "Tomek miał $50$ zł. Kupił piłkę za $27{,}90$ zł i skarpetki za $8{,}50$ zł. Ile pieniędzy mu zostało? Czy starczy mu jeszcze na koszulkę za $15$ zł? **Zapisz obliczenia.**",
          rozwiazanie: "Wydał: $27{,}90 + 8{,}50 = 36{,}40$ zł.\n\nZostało: $50 - 36{,}40 = 13{,}60$ zł.\n\nPorównujemy z ceną koszulki: $13{,}60 < 15$, więc Tomkowi brakuje $15 - 13{,}60 = 1{,}40$ zł.\n\nOdpowiedź: Zostało mu $13{,}60$ zł. Na koszulkę nie starczy, brakuje $1{,}40$ zł.",
        },
        {
          nr: "23",
          punkty: 3,
          tresc: "Basia miała $12$ zł. Kupiła bułki za $3{,}45$ zł, jogurt za $2{,}80$ zł i sok za $4{,}20$ zł. Ile złotych zostało Basi? Czy starczy jej jeszcze na lizak za $1{,}50$ zł? **Zapisz obliczenia.**",
          rozwiazanie: "Najpierw dodajemy ceny: $3{,}45 + 2{,}80 = 6{,}25$, potem $6{,}25 + 4{,}20 = 10{,}45$ zł.\n\nZostało: $12 - 10{,}45 = 1{,}55$ zł.\n\nPorównujemy z ceną lizaka: $1{,}55 > 1{,}50$, więc starczy.\n\nOdpowiedź: Basi zostało $1{,}55$ zł. Na lizak starczy.",
        },
      ],
      generatory: [
        {
          id: "dodaj-dziesietne",
          nazwa: "Dodaj pisemnie",
          opis: "Dodawanie pisemne ułamków dziesiętnych (także liczba naturalna plus ułamek) i ceny w złotych.",
          generuj(r) {
            const zakupy = r.chance(0.35);
            // towar 1, towar 2, ceny w groszach (od, do) – ceny z 2026 r.
            const [t1, t2, c1, c2] = r.pick([["chleb", "masło", [350, 750], [600, 1100]], ["bułki", "ser", [250, 700], [400, 1200]], ["zeszyt", "długopis", [250, 1200], [150, 800]], ["piłkę", "skakankę", [2500, 3500], [1500, 2900]], ["sok", "kanapkę", [300, 800], [400, 1000]]]);
            let a, b;
            for (;;) {
              if (zakupy) {
                a = { n: r.int(c1[0], c1[1]), p: 2 };
                b = { n: r.int(c2[0], c2[1]), p: 2 };
              } else {
                const pa = r.int(0, 2), pb = r.int(1, 2);
                a = { n: los(r, pa, r.int(pa + 1, 4), 10 ** pa), p: pa };
                b = { n: los(r, pb, r.int(pb, 3), 1), p: pb };
              }
              const { A, B } = rownaj(a, b);
              if (String(A).length <= 4 && String(B).length <= 4 && (zakupy || cyfry(a.n).length + cyfry(b.n).length <= 6)) break;
            }
            const { A, B, p, opis } = rownaj(a, b);
            const kroki = [opis, ...krokiDodaj(A, B, p, zakupy)];
            const sa = ds(a.n, a.p), sb = ds(b.n, b.p);
            const sum = A + B;
            if (zakupy) {
              const [im, kup, zap] = r.pick(IMIONA);
              return {
                tresc: `${im} ${kup} ${t1} za $${fixed(a.n, 2)}$ zł i ${t2} za $${fixed(b.n, 2)}$ zł. Ile złotych ${zap} za oba zakupy?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Razem (zł)" }],
                odpowiedz: { w: qd(sum, 2) },
                wynik: `$${fixed(sum, 2)}$ zł`,
                rozwiazanie: kroki,
              };
            }
            return {
              tresc: r.pick([`Oblicz pisemnie $${sa} + ${sb}$.`, `Dodaj pisemnie $${sa} + ${sb}$.`, `Ile to jest $${sa} + ${sb}$?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Suma" }],
              odpowiedz: { w: qd(sum, p) },
              wynik: `$${ds(sum, p)}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "odejmij-dziesietne",
          nazwa: "Odejmij pisemnie",
          opis: "Odejmowanie pisemne ułamków dziesiętnych, odejmowanie od liczby naturalnej i obliczanie reszty z banknotu.",
          generuj(r) {
            const typ = r.int(0, 2);
            let a, b, reszta = false, banknot = 0;
            for (;;) {
              if (typ === 0) {
                const pa = r.int(1, 2), pb = r.int(1, 2);
                a = { n: los(r, pa, r.int(pa + 1, 4), 10 ** pa), p: pa };
                b = { n: los(r, pb, r.int(pb, 3), 1), p: pb };
              } else if (typ === 1) {
                const pb = r.int(1, 2);
                a = { n: r.int(3, pb === 2 ? 99 : 120), p: 0 };
                b = { n: los(r, pb, r.int(pb + 1, 3), 10 ** pb), p: pb };
              } else {
                banknot = r.pick([10, 20, 50]);
                reszta = true;
                a = { n: banknot, p: 0 };
                b = { n: r.int(banknot * 40, banknot * 100 - 105), p: 2 };
              }
              const { A, B } = rownaj(a, b);
              if (A > B && String(A).length <= 4 && cyfry(a.n).length + cyfry(b.n).length <= 6) break;
            }
            const { A, B, p, opis } = rownaj(a, b);
            const kroki = [opis, ...krokiOdejmij(A, B, p, reszta)];
            const roz = A - B;
            if (reszta) {
              const [im, , zap] = r.pick(IMIONA);
              return {
                tresc: `${im} ${zap} banknotem $${banknot}$ zł za zakupy o wartości $${fixed(b.n, 2)}$ zł. Ile złotych reszty ${im === "Ola" || im === "Ania" ? "dostała" : "dostał"}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Reszta (zł)" }],
                odpowiedz: { w: qd(roz, 2) },
                wynik: `$${fixed(roz, 2)}$ zł`,
                rozwiazanie: kroki,
              };
            }
            const sa = ds(a.n, a.p), sb = ds(b.n, b.p);
            return {
              tresc: r.pick([`Oblicz pisemnie $${sa} - ${sb}$.`, `Odejmij pisemnie $${sa} - ${sb}$.`, `Ile to jest $${sa} - ${sb}$?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Różnica" }],
              odpowiedz: { w: qd(roz, p) },
              wynik: `$${ds(roz, p)}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "szacuj-wynik",
          nazwa: "Oszacuj wynik",
          opis: "Zaokrąglij liczby do całości i oszacuj sumę albo różnicę ułamków dziesiętnych.",
          generuj(r) {
            let a, b, ra, rb, odejmij;
            for (;;) {
              odejmij = r.chance(0.5);
              const pa = r.int(1, 2), pb = r.int(1, 2);
              a = { n: los(r, pa, pa + 2, 4 * 10 ** pa + 1, 40 * 10 ** pa), p: pa };
              b = { n: los(r, pb, pb + 2, 2 * 10 ** pb + 1, 30 * 10 ** pb), p: pb };
              // zaokrąglenie do całości: cyfra dziesiątych 5 albo więcej – w górę
              ra = Math.floor((2 * a.n + 10 ** a.p) / (2 * 10 ** a.p));
              rb = Math.floor((2 * b.n + 10 ** b.p) / (2 * 10 ** b.p));
              if (!odejmij || (a.n * 10 ** b.p > b.n * 10 ** a.p && ra > rb)) break;
            }
            const sa = ds(a.n, a.p), sb = ds(b.n, b.p), op = odejmij ? "-" : "+";
            const res = odejmij ? ra - rb : ra + rb;
            const dz = (x) => Math.floor(x.n / 10 ** (x.p - 1)) % 10;
            return {
              tresc: r.pick([`Oszacuj wynik działania $${sa} ${op} ${sb}$. Zaokrąglij każdą liczbę do całości.`, `Zaokrąglij obie liczby do całości i oszacuj $${sa} ${op} ${sb}$.`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Oszacowanie" }],
              odpowiedz: { w: res },
              wynik: `$${res}$`,
              rozwiazanie: [
                "Patrzymy na cyfrę dziesiątych. Gdy jest mniejsza niż $5$, całości zostają. Gdy jest równa $5$ albo większa, całości zwiększamy o $1$.",
                `W liczbie $${sa}$ cyfra dziesiątych to $${dz(a)}$, więc $${sa} \\approx ${ra}$. W liczbie $${sb}$ cyfra dziesiątych to $${dz(b)}$, więc $${sb} \\approx ${rb}$.`,
                `Liczymy w pamięci: $${ra} ${op} ${rb} = ${res}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "mnozenie-dziesietne",
      nazwa: "Mnożenie ułamków dziesiętnych",
      sciaga: [
        {
          nazwa: "Mnożenie ułamków dziesiętnych",
          slownie: "Mnożymy tak, jakby nie było przecinków. Potem w wyniku odliczamy od prawej tyle miejsc po przecinku, ile było ich razem w obu czynnikach.",
          tex: "24\\cdot 13=312\\qquad 2{,}4\\cdot 1{,}3=3{,}12",
          przyklad: "$0{,}6 \\cdot 0{,}07$: mnożymy $6 \\cdot 7 = 42$. Po przecinku są $1 + 2 = 3$ miejsca, więc wynik to $0{,}042$. Brakujące cyfry uzupełniamy zerami z przodu.",
          uwaga: "$0{,}3 \\cdot 0{,}2 = 0{,}06$, a nie $0{,}6$. Policz miejsca po przecinku w obu czynnikach. Na kratce widać, że to tylko $6$ setnych.",
          rysunek: RYS_MNOZENIE_KRATKA,
        },
        {
          nazwa: "Mnożenie przez liczbę naturalną",
          slownie: "Pomnóż jak liczby naturalne. W wyniku zostaw tyle miejsc po przecinku, ile miała liczba z przecinkiem.",
          tex: "3\\cdot 12{,}50=37{,}50",
          przyklad: "$3 \\cdot 12{,}50$: $3 \\cdot 1250 = 3750$, a po przecinku mają być dwa miejsca, więc wynik to $37{,}50$ zł. Dalej $4 \\cdot 2{,}5 = 10{,}0 = 10$.",
          uwaga: "Zera na końcu części po przecinku możesz skreślić: $10{,}0$ to $10$.",
        },
        {
          nazwa: "Mnożenie przez 10, 100, 1000",
          slownie: "Przesuwamy przecinek w prawo o tyle miejsc, ile zer ma mnożnik. Gdy zabraknie cyfr, dopisujemy zera.",
          tex: "3{,}45\\cdot 10=34{,}5\\qquad 3{,}45\\cdot 100=345\\qquad 0{,}7\\cdot 1000=700",
          przyklad: "$2{,}6 \\cdot 100 = 260$. Przecinek przesunęliśmy o dwa miejsca, więc po cyfrze $6$ dopisaliśmy zero.",
        },
        {
          nazwa: "Mnożenie przez 0,1; 0,01; 0,001",
          slownie: "Mnożenie przez $0{,}1$ daje to samo co dzielenie przez $10$. Przesuwamy przecinek w lewo: o jedno miejsce przy $0{,}1$, o dwa przy $0{,}01$, o trzy przy $0{,}001$.",
          tex: "45\\cdot 0{,}1=4{,}5\\qquad 45\\cdot 0{,}01=0{,}45",
          przyklad: "$3{,}6 \\cdot 0{,}1 = 0{,}36$ i $250 \\cdot 0{,}01 = 2{,}5$. Dalej $8 \\cdot 0{,}5 = 4$, bo $0{,}5$ to połowa.",
          uwaga: "Mnożenie przez liczbę mniejszą od $1$ zmniejsza wynik. Iloczyn $8 \\cdot 0{,}5$ jest mniejszy od $8$.",
        },
      ],
      jak: [
        "Zapisz działanie i policz, ile miejsc po przecinku mają oba czynniki razem.",
        "Pomnóż liczby tak, jakby nie miały przecinków (pisemnie albo w pamięci).",
        "Odlicz od prawej w wyniku tyle miejsc, ile miały razem czynniki, i wstaw przecinek. Gdy brakuje cyfr, dopisz zera z przodu.",
        "Sprawdź, czy wynik ma sens: $0{,}5 \\cdot 8$ to połowa z $8$, czyli $4$.",
      ],
      zadania: [
        {
          nr: "24",
          tresc: "Ile to jest $0{,}4 \\cdot 0{,}3$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1{,}2$", "$0{,}7$", "$0{,}12$", "$0{,}012$"],
          poprawna: 2,
        },
        {
          nr: "25",
          tresc: "Ile to jest $1{,}2 \\cdot 7$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$84$", "$8{,}4$", "$0{,}84$", "$8{,}2$"],
          poprawna: 1,
        },
        {
          nr: "26",
          tresc: "Jeden metr taśmy kosztuje $3{,}25$ zł. Ile kosztują $4$ metry tej taśmy? **Wybierz właściwą odpowiedź.**",
          opcje: ["$7{,}25$ zł", "$1{,}30$ zł", "$12{,}20$ zł", "$13$ zł"],
          poprawna: 3,
        },
        {
          nr: "27",
          tresc: "Ile to jest $3{,}7 \\cdot 0{,}01$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}37$", "$37$", "$0{,}0037$", "$0{,}037$"],
          poprawna: 3,
        },
        {
          nr: "28",
          tresc: "Ile to jest $0{,}25 \\cdot 4$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$0{,}16$", "$1{,}6$", "$0{,}1$"],
          poprawna: 0,
        },
        {
          nr: "29",
          tresc: "Ile to jest $0{,}3 \\cdot 0{,}2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}6$", "$0{,}06$", "$0{,}5$", "$0{,}006$"],
          poprawna: 1,
        },
        {
          nr: "30",
          tresc: "Ile to jest $4{,}72 \\cdot 100$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$47{,}2$", "$4720$", "$0{,}0472$", "$472$"],
          poprawna: 3,
        },
        {
          nr: "31",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$0{,}5 \\cdot 8 = 4$", litery: "PF", poprawna: 0 },
            { tekst: "$0{,}2 \\cdot 0{,}2 = 0{,}4$", litery: "PF", poprawna: 1 },
            { tekst: "$3{,}5 \\cdot 100 = 35$", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "32",
          punkty: 2,
          tresc: "Kilogram jabłek kosztuje $4{,}80$ zł. Ile zapłacimy za $2{,}5$ kg jabłek? **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy bez przecinków: $25 \\cdot 480 = 12\\,000$.\n\nPo przecinku mamy: $1 + 2 = 3$ miejsca.\n\nWstawiamy przecinek: $12{,}000 = 12$.\n\nSprawdzenie: $2{,}5$ kg to więcej niż $2$ kg, więc zapłacimy ponad $2 \\cdot 4{,}80 = 9{,}60$ zł. Wynik pasuje.\n\nOdpowiedź: Za jabłka zapłacimy $12$ zł.",
        },
        {
          nr: "33",
          punkty: 3,
          tresc: "Na prostej ścieżce ustawiono w jednej linii $6$ pachołków. Odległość między sąsiednimi pachołkami to $1{,}35$ m. Jaka jest odległość między pierwszym a ostatnim pachołkiem? **Zapisz obliczenia.**",
          rozwiazanie: "Między $6$ pachołkami jest o jeden odstęp mniej, czyli $6 - 1 = 5$ odstępów.\n\nDługość: $5 \\cdot 1{,}35$. Mnożymy bez przecinków: $5 \\cdot 135 = 675$.\n\nPo przecinku są dwa miejsca, więc wynik to $6{,}75$.\n\nOdpowiedź: Pierwszy i ostatni pachołek dzieli $6{,}75$ m.",
        },
        {
          nr: "34",
          punkty: 3,
          tresc: "Basia kupiła $0{,}75$ kg sera po $28$ zł za kilogram i $2{,}5$ kg jabłek po $5$ zł za kilogram. Ile złotych zapłaciła za zakupy? **Zapisz obliczenia.**",
          rozwiazanie: "Ser: $0{,}75 \\cdot 28$. Mnożymy bez przecinków: $75 \\cdot 28 = 2100$. Po przecinku są $2$ miejsca, więc $0{,}75 \\cdot 28 = 21{,}00 = 21$ zł.\n\nJabłka: $2{,}5 \\cdot 5$. Mnożymy bez przecinków: $25 \\cdot 5 = 125$. Po przecinku jest $1$ miejsce, więc $2{,}5 \\cdot 5 = 12{,}5$ zł.\n\nRazem: $21 + 12{,}5 = 33{,}50$ zł.\n\nOdpowiedź: Basia zapłaciła $33{,}50$ zł.",
        },
      ],
      generatory: [
        {
          id: "mnoz-dziesietne",
          nazwa: "Pomnóż ułamki",
          opis: "Mnożenie ułamków dziesiętnych, mnożenie przez liczbę naturalną i przesuwanie przecinka (przez $10$, $100$, $0{,}1$, $0{,}01$).",
          generuj(r) {
            const typ = r.int(0, 3);
            if (typ <= 1) {
              let a, b;
              if (typ === 0) {
                const pa = r.int(1, 2), pb = r.int(1, 3 - pa);
                a = { n: los(r, pa, r.int(pa, 3)), p: pa };
                b = { n: los(r, pb, r.int(pb, 2)), p: pb };
              } else {
                const pa = r.int(1, 2);
                a = { n: los(r, pa, r.int(pa, 3)), p: pa };
                b = { n: r.int(2, 12), p: 0 };
              }
              const w = krokiMnoz(a, b);
              const sa = ds(a.n, a.p), sb = ds(b.n, b.p);
              return {
                tresc: r.pick([`Oblicz $${sa} \\cdot ${sb}$.`, `Pomnóż $${sa}$ przez $${sb}$.`, `Ile to jest $${sa} \\cdot ${sb}$?`]),
                pola: [{ id: "w", typ: "liczba", etykieta: "Iloczyn" }],
                odpowiedz: { w: qd(w.n, w.p) },
                wynik: `$${ds(w.n, w.p)}$`,
                rozwiazanie: w.kroki,
              };
            }
            if (typ === 2) {
              const p = r.int(1, 3), k = r.int(1, 3);
              const n = los(r, p, r.int(p, 3));
              const wynN = n * 10 ** k;
              return {
                tresc: r.pick([`Oblicz $${fixed(n, p)} \\cdot ${10 ** k}$.`, `Ile to jest $${fixed(n, p)} \\cdot ${10 ** k}$?`]),
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w: qd(wynN, p) },
                wynik: `$${ds(wynN, p)}$`,
                rozwiazanie: [
                  `Mnożymy przez $${10 ** k}$ (jedynka i ${k === 1 ? "jedno zero" : k === 2 ? "dwa zera" : "trzy zera"}), więc przesuwamy przecinek w prawo o ${miejsc(k)}.`,
                  `Gdy brakuje cyfr, dopisujemy zera: $${fixed(n, p)} \\cdot ${10 ** k} = ${ds(wynN, p)}$.`,
                ],
              };
            }
            const j = r.int(1, 3);
            const p = r.int(0, Math.min(1, 4 - j));
            const n = p === 0 ? r.int(2, 600) : los(r, 1, 3);
            const mn = j === 1 ? "0{,}1" : j === 2 ? "0{,}01" : "0{,}001";
            return {
              tresc: r.pick([`Oblicz $${fixed(n, p)} \\cdot ${mn}$.`, `Ile to jest $${fixed(n, p)} \\cdot ${mn}$?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w: qd(n, p + j) },
              wynik: `$${ds(n, p + j)}$`,
              rozwiazanie: [
                `Mnożenie przez $${mn}$ daje to samo co dzielenie przez $${10 ** j}$.`,
                `Przesuwamy przecinek w lewo o ${miejsc(j)} (gdy brakuje cyfr, dopisujemy zera z przodu): $${fixed(n, p)} \\cdot ${mn} = ${ds(n, p + j)}$.`,
              ],
            };
          },
        },
        {
          id: "zakupy-mnozenie",
          nazwa: "Zadania z cenami",
          opis: "Zadania tekstowe: cena razy ilość, długość razy liczba okrążeń, odległość między przedmiotami ustawionymi w linii.",
          generuj(r) {
            const ctx = r.int(0, 3);
            let tresc, a, b, jednostka, kroki0 = [], etykieta;
            if (ctx === 0) {
              // towar, cena kilograma w złotych (od, do)
              const [towar, lo, hi] = r.pick([["jabłek", 3, 8], ["gruszek", 4, 9], ["wiśni", 8, 15], ["truskawek", 10, 20], ["ziemniaków", 2, 4], ["marchewki", 3, 5]]);
              a = { n: 10 * r.int(lo * 10, hi * 10), p: 2 };
              if (r.chance(0.5)) {
                b = { n: r.int(2, 6), p: 0 };
                tresc = `Kilogram ${towar} kosztuje $${fixed(a.n, 2)}$ zł. Ile złotych kosztuje $${b.n}$ kg?`;
              } else {
                b = { n: r.pick([5, 15, 25, 35, 12, 24, 32]), p: 1 };
                tresc = `Kilogram ${towar} kosztuje $${fixed(a.n, 2)}$ zł. Ile złotych kosztuje $${fixed(b.n, 1)}$ kg?`;
              }
              jednostka = "zł";
              etykieta = "Koszt (zł)";
            } else if (ctx === 1) {
              a = { n: 50 * r.int(24, 60), p: 2 };
              b = { n: r.int(3, 9), p: 0 };
              tresc = `Bilet do kina kosztuje $${fixed(a.n, 2)}$ zł. Ile złotych zapłacimy za $${b.n}$ takich biletów?`;
              jednostka = "zł";
              etykieta = "Koszt (zł)";
            } else if (ctx === 2) {
              const k = r.int(5, 9), pa = r.int(1, 2);
              a = { n: los(r, pa, pa + 1, 10 ** pa + 1, 4 * 10 ** pa - 1), p: pa };
              b = { n: k - 1, p: 0 };
              tresc = `W jednej linii ustawiono $${k}$ pachołków. Odległość między sąsiednimi pachołkami to $${fixed(a.n, a.p)}$ m. Jaka jest odległość między pierwszym a ostatnim pachołkiem?`;
              jednostka = "m";
              etykieta = "Odległość (m)";
              kroki0 = [`Między $${k}$ pachołkami jest o jeden odstęp mniej: $${k} - 1 = ${k - 1}$.`, `Mnożymy długość odstępu przez liczbę odstępów: $${ds(a.n, a.p)} \\cdot ${k - 1}$.`];
            } else {
              a = { n: los(r, 2, 2, 21), p: 2 };
              b = { n: r.int(3, 8), p: 0 };
              tresc = `Ścieżka wokół stawu ma długość $${fixed(a.n, 2)}$ km. Ile kilometrów przejdzie turysta, który obejdzie staw $${b.n}$ razy?`;
              jednostka = "km";
              etykieta = "Długość (km)";
            }
            const w = krokiMnoz(a, b);
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta }],
              odpowiedz: { w: qd(w.n, w.p) },
              wynik: jednostka === "zł" ? `$${fixed(w.p <= 2 ? w.n * 10 ** (2 - w.p) : w.n / 10 ** (w.p - 2), 2)}$ zł` : `$${ds(w.n, w.p)}$ ${jednostka}`,
              rozwiazanie: [...kroki0, ...w.kroki],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "dzielenie-dziesietne",
      nazwa: "Dzielenie ułamków dziesiętnych",
      sciaga: [
        {
          nazwa: "Dzielenie przez liczbę naturalną",
          slownie: "Dzielimy pisemnie jak liczby naturalne. Gdy w dzielnej przekroczymy przecinek, w wyniku też piszemy przecinek. Jeśli zabraknie cyfr, dopisujemy zera na końcu dzielnej.",
          tex: "9{,}6:3=3{,}2\\qquad 3:4=0{,}75",
          przyklad: "$13{,}5 : 5$: $13 : 5 = 2$ reszty $3$, piszę przecinek, $35 : 5 = 7$, wynik $2{,}7$. Dalej $3 : 4$: zapisuję $3{,}00 : 4$, a to daje $0{,}75$.",
          uwaga: "Nie zapomnij o przecinku w wyniku: $4{,}8 : 4 = 1{,}2$, a nie $12$. Mniejszą liczbę też można dzielić przez większą.",
        },
        {
          nazwa: "Dzielenie przez 10, 100, 1000",
          slownie: "Przesuwamy przecinek w lewo o tyle miejsc, ile zer ma dzielnik. Gdy zabraknie cyfr, dopisujemy zera z przodu.",
          tex: "45{,}6:10=4{,}56\\qquad 7:100=0{,}07",
          przyklad: "$382 : 100 = 3{,}82$, a $5{,}4 : 10 = 0{,}54$.",
        },
        {
          nazwa: "Dzielenie przez ułamek dziesiętny",
          slownie: "Dzielnik ma być liczbą naturalną. Przesuwamy przecinek w dzielnej i w dzielniku o tyle samo miejsc w prawo. Wynik się nie zmienia.",
          tex: "7{,}5:0{,}25=750:25=30",
          przyklad: "$4{,}8 : 0{,}6 = 48 : 6 = 8$. Dalej $1{,}2 : 0{,}04 = 120 : 4 = 30$.",
          uwaga: "Przesuń przecinek w obu liczbach. Zapis $2 : 0{,}5$ zamieniamy na $20 : 5 = 4$, a nie na $2 : 5$.",
        },
        {
          nazwa: "Ile razy się mieści",
          slownie: "Dzielenie odpowiada na pytanie, ile razy jedna liczba mieści się w drugiej. Gdy dzielnik jest mniejszy od $1$, wynik jest większy od dzielnej.",
          tex: "3:0{,}25=300:25=12",
          przyklad: "Ile kawałków sznurka po $0{,}25$ m utniemy z $3$ m? $3 : 0{,}25 = 12$ kawałków. Dalej $5 : 0{,}1 = 50$, bo w $5$ mieści się $50$ razy po $0{,}1$.",
          uwaga: "$6 : 0{,}5 = 12$, a nie $3$. Połowa z $6$ to $6 \\cdot 0{,}5 = 3$, a to inne działanie.",
          rysunek: RYS_ILE_RAZY,
        },
        {
          nazwa: "Cena jednego kilograma",
          slownie: "Gdy znasz cenę kilku kilogramów, podziel cenę przez liczbę kilogramów. Dostaniesz cenę jednego kilograma. Gdy masa jest ułamkiem dziesiętnym, przesuń przecinek w obu liczbach.",
          tex: "\\text{cena }1\\text{ kg}=\\text{cena}:\\text{masa}",
          przyklad: "Za $3$ kg gruszek zapłacono $13{,}50$ zł. Cena $1$ kg: $13{,}50 : 3 = 4{,}50$ zł. Za $0{,}5$ kg wiśni zapłacono $7$ zł. Cena $1$ kg: $7 : 0{,}5 = 70 : 5 = 14$ zł.",
          uwaga: "Gdy kupujemy mniej niż $1$ kg, cena kilograma jest większa od ceny zakupu. Połowa kilograma kosztuje $7$ zł, więc cały kilogram kosztuje $14$ zł.",
        },
      ],
      jak: [
        "Gdy dzielnik ma przecinek, przesuń przecinek w obu liczbach o tyle samo miejsc w prawo. Dzielnik ma zostać liczbą naturalną.",
        "Podziel jak liczby naturalne. Jeśli zabraknie cyfr w dzielnej, dopisz zera na jej końcu.",
        "W wyniku postaw przecinek w chwili, gdy w dzieleniu dojdziesz do przecinka w dzielnej.",
        "Sprawdź mnożeniem: wynik razy dzielnik ma dać dzielną.",
      ],
      zadania: [
        {
          nr: "35",
          tresc: "Ile to jest $8{,}4 : 4$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2{,}1$", "$21$", "$0{,}21$", "$2{,}01$"],
          poprawna: 0,
        },
        {
          nr: "36",
          tresc: "Ile to jest $6 : 8$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}68$", "$1{,}3$", "$0{,}75$", "$0{,}875$"],
          poprawna: 2,
        },
        {
          nr: "37",
          tresc: "Ile to jest $9{,}6 : 0{,}3$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}2$", "$32$", "$0{,}32$", "$320$"],
          poprawna: 1,
        },
        {
          nr: "38",
          tresc: "Ile to jest $45{,}7 : 100$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4{,}57$", "$457$", "$0{,}0457$", "$0{,}457$"],
          poprawna: 3,
        },
        {
          nr: "39",
          tresc: "Ile razy $0{,}25$ mieści się w $2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$8$", "$0{,}5$", "$80$", "$2{,}25$"],
          poprawna: 0,
        },
        {
          nr: "40",
          tresc: "Za $3$ kg gruszek zapłacono $13{,}50$ zł. Ile kosztuje $1$ kg gruszek? **Wybierz właściwą odpowiedź.**",
          opcje: ["$40{,}50$ zł", "$4{,}50$ zł", "$4{,}05$ zł", "$0{,}45$ zł"],
          poprawna: 1,
        },
        {
          nr: "41",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$5 : 0{,}5 = 10$", litery: "PF", poprawna: 0 },
            { tekst: "$3{,}6 : 9 = 4$", litery: "PF", poprawna: 1 },
            { tekst: "$0{,}9 : 10 = 0{,}09$", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "42",
          punkty: 2,
          tresc: "Z wstążki o długości $4{,}5$ m robimy kokardki. Na jedną kokardkę potrzeba $0{,}3$ m wstążki. Ile kokardek zrobimy? **Zapisz obliczenia.**",
          rozwiazanie: "Pytamy, ile razy $0{,}3$ mieści się w $4{,}5$, więc dzielimy: $4{,}5 : 0{,}3$.\n\nPrzesuwamy przecinek w obu liczbach o jedno miejsce w prawo: $4{,}5 : 0{,}3 = 45 : 3$.\n\n$45 : 3 = 15$.\n\nSprawdzenie: $15 \\cdot 0{,}3 = 4{,}5$.\n\nOdpowiedź: Zrobimy $15$ kokardek.",
        },
        {
          nr: "43",
          punkty: 3,
          tresc: "Cztery koleżanki kupiły wspólnie piłkę za $37{,}80$ zł i podzieliły koszt po równo. Potem każda dołożyła jeszcze $2{,}55$ zł na torbę. Ile złotych w sumie wydała każda z koleżanek? **Zapisz obliczenia.**",
          rozwiazanie: "Koszt piłki na jedną osobę: $37{,}80 : 4$.\n\nDzielimy pisemnie: $37 : 4 = 9$ reszty $1$, piszemy przecinek, $18 : 4 = 4$ reszty $2$, $20 : 4 = 5$. Zatem $37{,}80 : 4 = 9{,}45$.\n\nSprawdzenie: $4 \\cdot 9{,}45 = 37{,}80$.\n\nDodajemy dopłatę na torbę: $9{,}45 + 2{,}55 = 12{,}00$.\n\nOdpowiedź: Każda koleżanka wydała w sumie $12$ zł.",
        },
        {
          nr: "44",
          punkty: 3,
          tresc: "W baniaku jest $4{,}5$ litra soku. Nalewamy go do szklanek po $0{,}25$ l. Ile szklanek napełnimy? Ile kosztuje $1$ litr soku, jeśli cały sok kosztował $13{,}50$ zł? **Zapisz obliczenia.**",
          rozwiazanie: "Pytamy, ile razy $0{,}25$ mieści się w $4{,}5$, więc dzielimy: $4{,}5 : 0{,}25$.\n\nPrzesuwamy przecinek w obu liczbach o dwa miejsca w prawo: $4{,}5 : 0{,}25 = 450 : 25 = 18$.\n\nCena litra: $13{,}50 : 4{,}5 = 135 : 45 = 3$ zł.\n\nSprawdzenie: $18 \\cdot 0{,}25 = 4{,}5$ oraz $3 \\cdot 4{,}5 = 13{,}50$.\n\nOdpowiedź: Napełnimy $18$ szklanek. Litr soku kosztuje $3$ zł.",
        },
      ],
      generatory: [
        {
          id: "dziel-naturalna",
          nazwa: "Dziel przez liczbę",
          opis: "Dzielenie ułamka dziesiętnego lub liczby naturalnej przez liczbę naturalną, także z dopisywaniem zer.",
          generuj(r) {
            let P, n, d;
            if (r.chance(0.12)) {
              d = 8;
              P = 3;
              n = r.pick([125, 375, 625, 875]);
            } else {
              P = r.int(1, 2);
              n = los(r, P, P + 1, P === 1 ? 11 : 11);
              d = r.int(2, 9);
            }
            const Nfull = n * d;
            const sk = ds(Nfull, P);
            const pStrip = miejscaPo(Nfull, P);
            const kroki = [];
            if (pStrip < P) kroki.push(`Dopisujemy zera na końcu dzielnej, żeby miała ${miejsc(P)} po przecinku: $${sk} = ${fixed(Nfull, P)}$.`);
            kroki.push(`Dzielimy jak liczby naturalne, bez przecinka: $${Nfull} : ${d} = ${n}$.`);
            kroki.push(`W wyniku stawiamy przecinek tak, żeby miał tyle samo miejsc po przecinku co dzielna: $${ds(n, P)}$. Sprawdzenie: $${ds(n, P)} \\cdot ${d} = ${sk}$.`);
            if (P === 2 && Nfull % 10 !== 0 && d >= 5 && n >= 150 && n <= 899 && r.chance(0.6)) {
              const rzecz = r.pick(["batoników", "zeszytów", "długopisów", "soków", "pączków"]);
              return {
                tresc: `Zapłacono $${sk}$ zł za $${d}$ takich samych ${rzecz}. Ile złotych kosztuje jedna sztuka?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Cena jednego (zł)" }],
                odpowiedz: { w: qd(n, P) },
                wynik: `$${ds(n, P)}$ zł`,
                rozwiazanie: kroki,
              };
            }
            return {
              tresc: r.pick([`Oblicz $${sk} : ${d}$.`, `Podziel $${sk}$ przez $${d}$.`, `Ile to jest $${sk} : ${d}$?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Iloraz" }],
              odpowiedz: { w: qd(n, P) },
              wynik: `$${ds(n, P)}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "dziel-dziesietna",
          nazwa: "Dziel przez ułamek",
          opis: "Dzielenie przez ułamek dziesiętny (przesuwanie przecinka), przez $10$, $100$, $1000$ oraz przez $0{,}1$ i $0{,}01$.",
          generuj(r) {
            const typ = r.int(0, 3);
            if (typ <= 1) {
              // dzielnik z przecinkiem
              let b, k, dziel;
              for (;;) {
                const kdz = typ === 0;
                const [bn, pb] = kdz ? r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [12, 1], [15, 1], [25, 1], [4, 2], [5, 2], [8, 2], [25, 2]]) : r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [8, 1], [4, 2], [5, 2], [8, 2]]);
                b = { n: bn, p: pb };
                k = kdz ? { n: r.int(2, 30), p: 0 } : { n: los(r, 1, 2, 11), p: 1 };
                dziel = { n: b.n * k.n, p: b.p + k.p };
                const sd = ds(dziel.n, dziel.p);
                if (cyfry(dziel.n).length + cyfry(b.n).length <= 6 && miejscaPo(dziel.n, dziel.p) >= 1 && dziel.n % 10 !== 0) break;
              }
              const sd = ds(dziel.n, dziel.p), sb = ds(b.n, b.p);
              const pd = miejscaPo(dziel.n, dziel.p);
              const przesun = b.p;
              const nowaDziel = ds(dziel.n * 10 ** przesun, dziel.p);
              const nowyDziel = b.n;
              const kroki = [
                `Przesuwamy przecinek w obu liczbach o ${miejsc(przesun)} w prawo, żeby dzielnik był liczbą naturalną: $${sd} : ${sb} = ${nowaDziel} : ${nowyDziel}$.`,
                `Dzielimy: $${nowaDziel} : ${nowyDziel} = ${ds(k.n, k.p)}$.`,
                `Sprawdzenie: $${ds(k.n, k.p)} \\cdot ${sb} = ${sd}$.`,
              ];
              if (pd === 0) kroki.shift();
              if (typ === 0 && r.chance(0.5)) {
                return {
                  tresc: `Z drutu o długości $${sd}$ m odcinamy kawałki po $${sb}$ m. Ile kawałków otrzymamy?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Liczba kawałków" }],
                  odpowiedz: { w: k.n },
                  wynik: `$${k.n}$`,
                  rozwiazanie: kroki,
                };
              }
              return {
                tresc: r.pick([`Oblicz $${sd} : ${sb}$.`, `Podziel $${sd}$ przez $${sb}$.`, `Ile to jest $${sd} : ${sb}$?`]),
                pola: [{ id: "w", typ: "liczba", etykieta: "Iloraz" }],
                odpowiedz: { w: qd(k.n, k.p) },
                wynik: `$${ds(k.n, k.p)}$`,
                rozwiazanie: kroki,
              };
            }
            if (typ === 2) {
              // przez 10, 100, 1000
              const j = r.int(1, 3);
              const p = r.int(0, Math.min(2, 4 - j));
              const n = p === 0 ? r.int(2, 900) : los(r, p, 3);
              return {
                tresc: r.pick([`Oblicz $${fixed(n, p)} : ${10 ** j}$.`, `Ile to jest $${fixed(n, p)} : ${10 ** j}$?`]),
                pola: [{ id: "w", typ: "liczba", etykieta: "Iloraz" }],
                odpowiedz: { w: qd(n, p + j) },
                wynik: `$${ds(n, p + j)}$`,
                rozwiazanie: [
                  `Dzielimy przez $${10 ** j}$ (jedynka i ${j === 1 ? "jedno zero" : j === 2 ? "dwa zera" : "trzy zera"}), więc przesuwamy przecinek w lewo o ${miejsc(j)}.`,
                  `Gdy brakuje cyfr, dopisujemy zera z przodu: $${fixed(n, p)} : ${10 ** j} = ${ds(n, p + j)}$.`,
                ],
              };
            }
            // przez 0,1; 0,01
            const j = r.int(1, 2);
            const p = r.int(0, 1);
            const n = p === 0 ? r.int(2, 90) : los(r, 1, 3);
            const dz = j === 1 ? "0{,}1" : "0{,}01";
            const wynN = n * 10 ** j;
            return {
              tresc: r.pick([`Oblicz $${fixed(n, p)} : ${dz}$.`, `Ile to jest $${fixed(n, p)} : ${dz}$?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Iloraz" }],
              odpowiedz: { w: qd(wynN, p) },
              wynik: `$${ds(wynN, p)}$`,
              rozwiazanie: [
                `Dzielenie przez $${dz}$ daje to samo co mnożenie przez $${10 ** j}$.`,
                `Przesuwamy przecinek w prawo o ${miejsc(j)} (gdy brakuje cyfr, dopisujemy zera): $${fixed(n, p)} : ${dz} = ${ds(wynN, p)}$.`,
              ],
            };
          },
        },
        {
          id: "dzielenie-zadania",
          nazwa: "Zadania z dzielenia",
          opis: "Cena jednego kilograma (dzielenie ceny przez masę) oraz „ile razy się mieści”: ile pojemników da się napełnić.",
          generuj(r) {
            if (r.chance(0.5)) {
              // cena 1 kg: masa naturalna albo ułamek dziesiętny
              const [towar, lo, hi] = r.pick([["jabłek", 3, 8], ["gruszek", 4, 9], ["wiśni", 8, 15], ["truskawek", 10, 20], ["sera", 25, 40], ["ziemniaków", 2, 4]]);
              let c, masa, grosze;
              for (;;) {
                c = 10 * r.int(lo * 10, hi * 10); // cena kilograma w groszach
                masa = r.pick([{ n: 2, p: 0 }, { n: 3, p: 0 }, { n: 4, p: 0 }, { n: 5, p: 0 }, { n: 5, p: 1 }, { n: 15, p: 1 }, { n: 25, p: 1 }, { n: 12, p: 1 }, { n: 35, p: 1 }, { n: 4, p: 1 }, { n: 25, p: 2 }, { n: 75, p: 2 }]);
                if ((c * masa.n) % 10 ** masa.p === 0) break;
              }
              grosze = (c * masa.n) / 10 ** masa.p; // cena zakupu w groszach
              const ms = ds(masa.n, masa.p);
              const kroki = masa.p === 0
                ? [`Dzielimy cenę przez liczbę kilogramów: $${fixed(grosze, 2)} : ${ms}$.`, `Wynik: $${fixed(c, 2)}$ zł. Sprawdzenie: $${ms} \\cdot ${fixed(c, 2)} = ${fixed(grosze, 2)}$.`]
                : [`Dzielimy cenę przez masę: $${fixed(grosze, 2)} : ${ms}$.`, `Przesuwamy przecinek w obu liczbach o ${miejsc(masa.p)} w prawo, żeby dzielnik był liczbą naturalną: $${fixed(grosze, 2)} : ${ms} = ${ds(grosze * 10 ** masa.p, 2)} : ${masa.n}$.`, `Dzielimy: $${ds(grosze * 10 ** masa.p, 2)} : ${masa.n} = ${fixed(c, 2)}$. Sprawdzenie: $${ms} \\cdot ${fixed(c, 2)} = ${fixed(grosze, 2)}$.`];
              return {
                tresc: `Za $${ms}$ kg ${towar} zapłacono $${fixed(grosze, 2)}$ zł. Ile złotych kosztuje $1$ kg?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Cena kilograma (zł)" }],
                odpowiedz: { w: qd(c, 2) },
                wynik: `$${fixed(c, 2)}$ zł`,
                rozwiazanie: kroki,
              };
            }
            // ile razy się mieści: pojemność całego naczynia / pojemność małego
            const [cn, cp] = r.pick([[25, 2], [5, 1], [2, 1], [3, 1], [125, 3], [4, 1]]); // 0,25; 0,5; 0,2; 0,3; 0,125; 0,4
            const k = r.int(4, 24);
            const V = cn * k;
            const [naczynie, maly] = r.pick([["Z baniaka z sokiem", "szklanek"], ["Z kanistra z wodą", "butelek"], ["Z wiadra z kompotem", "kubków"]]);
            const sv = ds(V, cp), sc = ds(cn, cp);
            const kroki = [`Pytamy, ile razy $${sc}$ l mieści się w $${sv}$ l, więc dzielimy: $${sv} : ${sc}$.`, `Przesuwamy przecinek w obu liczbach o ${miejsc(cp)} w prawo: $${sv} : ${sc} = ${V} : ${cn}$.`, `Dzielimy: $${V} : ${cn} = ${k}$. Sprawdzenie: $${k} \\cdot ${sc} = ${sv}$.`];
            return {
              tresc: `${naczynie} o pojemności $${sv}$ l nalewamy do ${maly} po $${sc}$ l. Ile ${maly} napełnimy?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba naczyń" }],
              odpowiedz: { w: k },
              wynik: `$${k}$`,
              rozwiazanie: kroki,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "zamiana-jednostek",
      nazwa: "Zamiana jednostek",
      sciaga: [
        {
          nazwa: "Jednostki długości",
          slownie: "Przy zamianie jednostek ważne jest, ile razy mniejsza jednostka mieści się w większej. Warto znać te zależności na pamięć. Na linijce widać, że $1$ cm to $10$ mm.",
          tex: "1\\ \\text{km}=1000\\ \\text{m}\\qquad 1\\ \\text{m}=100\\ \\text{cm}\\qquad 1\\ \\text{cm}=10\\ \\text{mm}\\qquad 1\\ \\text{m}=1000\\ \\text{mm}",
          przyklad: "$2{,}35$ m $= 235$ cm, bo $2{,}35 \\cdot 100 = 235$. Dalej $1{,}2$ km $= 1200$ m i $45$ mm $= 4{,}5$ cm.",
          rysunek: RYS_LINIJKA,
        },
        {
          nazwa: "Jednostki masy i pieniądze",
          slownie: "Tona to $1000$ kg, a kilogram to $1000$ g albo $100$ dag. Złoty to $100$ groszy.",
          tex: "1\\ \\text{t}=1000\\ \\text{kg}\\qquad 1\\ \\text{kg}=1000\\ \\text{g}\\qquad 1\\ \\text{kg}=100\\ \\text{dag}\\qquad 1\\ \\text{dag}=10\\ \\text{g}\\qquad 1\\ \\text{zł}=100\\ \\text{gr}",
          przyklad: "$0{,}75$ kg $= 750$ g $= 75$ dag. Dalej $3250$ g $= 3{,}25$ kg i $2{,}4$ t $= 2400$ kg.",
        },
        {
          nazwa: "Jak zamieniać jednostki",
          slownie: "Z większej jednostki na mniejszą mnożymy (przecinek idzie w prawo). Z mniejszej na większą dzielimy (przecinek idzie w lewo). Mnożymy lub dzielimy przez $10$, $100$ albo $1000$.",
          przyklad: "Z metrów na centymetry mnożymy: $3{,}4$ m $= 3{,}4 \\cdot 100 = 340$ cm. Z gramów na kilogramy dzielimy: $2500$ g $= 2500 : 1000 = 2{,}5$ kg.",
          uwaga: "Im większa jednostka, tym mniejsza liczba. $2$ m to $200$ cm, a nie $0{,}02$ cm. Zawsze sprawdź, czy wynik ma sens.",
          rysunek: RYS_SCHEMAT_JEDNOSTEK,
        },
        {
          nazwa: "Kwoty w złotych i groszach",
          slownie: "Złoty ma $100$ groszy, więc kwotę zapisujemy z dwoma miejscami po przecinku. Pierwsza cyfra po przecinku to dziesiątki groszy, a druga to pojedyncze grosze.",
          tex: "1\\ \\text{gr}=0{,}01\\ \\text{zł}\\qquad 10\\ \\text{gr}=0{,}10\\ \\text{zł}",
          przyklad: "$4{,}50$ zł to $4$ zł $50$ gr. $0{,}05$ zł to $5$ gr. $12{,}30$ zł to $1230$ gr, bo $12{,}30 \\cdot 100 = 1230$.",
          uwaga: "Kwota $3{,}5$ zł to $3{,}50$ zł, czyli $3$ zł $50$ gr, a nie $3$ zł $5$ gr.",
        },
        {
          nazwa: "Zapis w dwóch jednostkach",
          slownie: "Zapis w dwóch jednostkach zamieniamy na ułamek dziesiętny tak: całości zostają, a mniejszą jednostkę zapisujemy jako część większej. W drugą stronę: całości zostają, a część po przecinku zamieniamy na mniejszą jednostkę.",
          tex: "3\\ \\text{m}\\ 25\\ \\text{cm}\\qquad=3{,}25\\ \\text{m}",
          przyklad: "$2$ kg $350$ g $= 2{,}35$ kg. Dalej $4$ zł $5$ gr $= 4{,}05$ zł. W drugą stronę $1{,}8$ m to $1$ m $80$ cm.",
          uwaga: "$5$ gr to $0{,}05$ zł, a nie $0{,}5$ zł. Zapis $4$ zł $5$ gr to $4{,}05$ zł, a nie $4{,}5$ zł.",
        },
      ],
      jak: [
        "Zapisz, jaką jednostkę masz i na jaką zamieniasz.",
        "Przypomnij sobie, ile mniejszych jednostek mieści się w większej: $10$, $100$ czy $1000$.",
        "Z większej na mniejszą: mnóż. Z mniejszej na większą: dziel. Przesuń przecinek.",
        "Sprawdź sens: w mniejszych jednostkach liczba ma być większa.",
      ],
      zadania: [
        {
          nr: "45",
          tresc: "Ile centymetrów ma $2{,}6$ m? **Wybierz właściwą odpowiedź.**",
          opcje: ["$26$", "$2600$", "$0{,}026$", "$260$"],
          poprawna: 3,
        },
        {
          nr: "46",
          tresc: "Ile kilogramów to $3500$ g? **Wybierz właściwą odpowiedź.**",
          opcje: ["$350$", "$3{,}5$", "$35$", "$0{,}35$"],
          poprawna: 1,
        },
        {
          nr: "47",
          tresc: "Jak zapisać $4$ zł $7$ gr w złotych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4{,}7$ zł", "$47$ zł", "$4{,}07$ zł", "$4{,}007$ zł"],
          poprawna: 2,
        },
        {
          nr: "48",
          tresc: "Paczka waży $2$ kg $60$ g. Ile to kilogramów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2{,}06$ kg", "$2{,}6$ kg", "$2{,}006$ kg", "$20{,}6$ kg"],
          poprawna: 0,
        },
        {
          nr: "49",
          tresc: "Ile gramów to $0{,}35$ kg? **Wybierz właściwą odpowiedź.**",
          opcje: ["$350$ g", "$35$ g", "$3500$ g", "$0{,}35$ g"],
          poprawna: 0,
        },
        {
          nr: "50",
          tresc: "Ile dekagramów to $1{,}2$ kg? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$ dag", "$120$ dag", "$1200$ dag", "$1{,}02$ dag"],
          poprawna: 1,
        },
        {
          nr: "51",
          tresc: "Jak zapisać $3$ m $5$ cm w metrach? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}05$ m", "$3{,}5$ m", "$3{,}005$ m", "$35$ m"],
          poprawna: 0,
        },
        {
          nr: "52",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$1{,}5$ km $= 1500$ m", litery: "PF", poprawna: 0 },
            { tekst: "$75$ dag $= 0{,}75$ kg", litery: "PF", poprawna: 0 },
            { tekst: "$0{,}4$ m $= 4$ cm", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "53",
          punkty: 2,
          tresc: "Ola kupiła $2$ kg $350$ g jabłek i $0{,}75$ kg gruszek. Ile gramów owoców kupiła Ola? **Zapisz obliczenia.**",
          rozwiazanie: "Jabłka: $2$ kg $350$ g $= 2000$ g $+ 350$ g $= 2350$ g.\n\nGruszki: $0{,}75$ kg $= 0{,}75 \\cdot 1000 = 750$ g.\n\nRazem: $2350 + 750 = 3100$ g.\n\nOdpowiedź: Ola kupiła $3100$ g owoców (czyli $3{,}1$ kg).",
        },
        {
          nr: "54",
          punkty: 3,
          tresc: "W skoku w dal Ania skoczyła $2{,}85$ m, Bartek $3$ m $12$ cm, a Ela $308$ cm. Zapisz wszystkie wyniki w metrach i ustaw je od najlepszego do najsłabszego. O ile centymetrów Bartek skoczył dalej niż Ela? **Zapisz obliczenia.**",
          rozwiazanie: "Wynik Bartka: $3$ m $12$ cm $= 3 + 0{,}12 = 3{,}12$ m.\n\nWynik Eli: $308$ cm $= 308 : 100 = 3{,}08$ m.\n\nPorównujemy: $3{,}12 > 3{,}08 > 2{,}85$, więc od najlepszego: Bartek, Ela, Ania.\n\nRóżnica: $3{,}12 - 3{,}08 = 0{,}04$ m, czyli $0{,}04 \\cdot 100 = 4$ cm.\n\nOdpowiedź: Kolejność: Bartek, Ela, Ania. Bartek skoczył dalej od Eli o $4$ cm.",
        },
        {
          nr: "55",
          punkty: 2,
          tresc: "Ela ma $1{,}45$ m wzrostu, a jej młodszy brat $98$ cm. O ile centymetrów Ela jest wyższa od brata? **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy wzrost Eli na centymetry: $1{,}45$ m $= 1{,}45 \\cdot 100 = 145$ cm.\n\nOdejmujemy: $145 - 98 = 47$ cm.\n\nOdpowiedź: Ela jest wyższa od brata o $47$ cm.",
        },
      ],
      generatory: [
        {
          id: "zamien-jednostki",
          nazwa: "Zamień jednostki",
          opis: "Zamiana jednostek długości, masy i pieniędzy: z większej na mniejszą (mnożenie) albo z mniejszej na większą (dzielenie).",
          generuj(r) {
            const [W, M, f] = r.pick([["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["m", "mm", 1000], ["t", "kg", 1000], ["kg", "g", 1000], ["kg", "dag", 100], ["dag", "g", 10], ["zł", "gr", 100]]);
            const k = String(f).length - 1;
            if (r.chance(0.5)) {
              const p = W === "zł" ? 2 : r.int(1, k);
              const n = los(r, p, p + 1, 1) + 10 ** p;
              const wyn = n * 10 ** (k - p);
              return {
                tresc: r.pick([`Zamień $${fixed(n, p)}$ ${W} na ${M}.`, `Ile ${M} to $${fixed(n, p)}$ ${W}?`]),
                pola: [{ id: "w", typ: "liczba", etykieta: `Wynik w ${M}` }],
                odpowiedz: { w: wyn },
                wynik: `$${T(wyn)}$ ${M}`,
                rozwiazanie: [
                  `$1$ ${W} $= ${f}$ ${M}.`,
                  `Zamieniamy na mniejszą jednostkę, więc mnożymy przez $${f}$ (przecinek przesuwamy w prawo o ${miejsc(k)}): $${fixed(n, p)} \\cdot ${f} = ${T(wyn)}$.`,
                ],
              };
            }
            let N;
            do N = r.int(11, 9999);
            while (N % 10 === 0);
            return {
              tresc: r.pick([`Zamień $${T(N)}$ ${M} na ${W}.`, `Ile ${W} to $${T(N)}$ ${M}?`]),
              pola: [{ id: "w", typ: "liczba", etykieta: `Wynik w ${W}` }],
              odpowiedz: { w: qd(N, k) },
              wynik: `$${ds(N, k)}$ ${W}`,
              rozwiazanie: [
                `$1$ ${W} $= ${f}$ ${M}.`,
                `Zamieniamy na większą jednostkę, więc dzielimy przez $${f}$ (przecinek przesuwamy w lewo o ${miejsc(k)}): $${T(N)} : ${f} = ${ds(N, k)}$.`,
              ],
            };
          },
        },
        {
          id: "zapis-dwoch-jednostek",
          nazwa: "Zapis w dwóch jednostkach",
          opis: "Zamień zapis w dwóch jednostkach (np. $3$ m $25$ cm) na ułamek dziesiętny albo odwrotnie.",
          generuj(r) {
            const [W, M, f] = r.pick([["m", "cm", 100], ["kg", "g", 1000], ["zł", "gr", 100], ["km", "m", 1000], ["cm", "mm", 10]]);
            const k = String(f).length - 1;
            const A = r.int(1, 9);
            let B;
            do B = r.int(1, f - 1);
            while (B % 10 === 0);
            const n = A * f + B;
            if (r.chance(0.5)) {
              return {
                tresc: r.pick([`Zapisz $${A}$ ${W} $${B}$ ${M} w ${W}, jako ułamek dziesiętny.`, `Ile ${W} to $${A}$ ${W} $${B}$ ${M}? Wpisz ułamek dziesiętny.`]),
                pola: [{ id: "w", typ: "liczba", etykieta: `Wynik w ${W}` }],
                odpowiedz: { w: qd(n, k) },
                wynik: `$${ds(n, k)}$ ${W}`,
                rozwiazanie: [
                  `$${B}$ ${M} to $${B} : ${f}$ ${W}, czyli $${fixed(B, k)}$ ${W}.`,
                  `Dodajemy całości: $${A} + ${fixed(B, k)} = ${ds(n, k)}$ ${W}.`,
                ],
              };
            }
            return {
              tresc: r.pick([`Zapisz $${ds(n, k)}$ ${W} w dwóch jednostkach: w ${W} i w ${M}.`, `Zamień $${ds(n, k)}$ ${W} na ${W} i ${M}.`]),
              pola: [{ id: "a", typ: "liczba", etykieta: `Ile ${W}` }, { id: "b", typ: "liczba", etykieta: `Ile ${M}` }],
              odpowiedz: { a: A, b: B },
              wynik: `$${A}$ ${W} $${B}$ ${M}`,
              rozwiazanie: [
                `Całości to $${A}$ ${W}.`,
                `Część po przecinku zamieniamy na ${M}: $${fixed(B, k)} \\cdot ${f} = ${B}$ ${M}.`,
              ],
            };
          },
        },
        {
          id: "dodaj-jednostki",
          nazwa: "Dodaj w różnych jednostkach",
          opis: "Zadania tekstowe: do długości, masy albo kwoty zapisanej ułamkiem dziesiętnym dodajemy liczbę zapisaną w mniejszej jednostce.",
          generuj(r) {
            const [W, M, f, a, b, tresc] = r.pick([
              ["m", "cm", 100, () => los(r, 2, 3, 101, 399), () => r.int(11, 95), (sa, sb) => `Kuba ma sznurek o długości $${sa}$ m. Dołożył do niego kawałek o długości $${sb}$ cm. Ile centymetrów sznurka ma teraz Kuba?`],
              ["kg", "g", 1000, () => los(r, 1, 2, 31, 69), () => 5 * r.int(30, 190), (sa, sb) => `Plecak waży $${sa}$ kg. Ola włożyła do niego książkę o masie $${sb}$ g. Ile gramów waży teraz plecak?`],
              ["zł", "gr", 100, () => r.int(105, 1999), () => r.int(11, 95), (sa, sb) => `Ania miała w skarbonce $${sa}$ zł. Wrzuciła do niej jeszcze $${sb}$ gr. Ile groszy jest teraz w skarbonce?`],
              ["km", "m", 1000, () => los(r, 1, 2, 12, 69), () => 10 * r.int(5, 95), (sa, sb) => `Bartek przebiegł $${sa}$ km, a potem jeszcze $${sb}$ m. Ile metrów przebiegł razem?`],
            ]);
            const k = String(f).length - 1, p = W === "zł" ? 2 : W === "m" ? 2 : 1;
            const n = a(), B = b();
            const sa = W === "zł" ? fixed(n, 2) : ds(n, p), sb = String(B);
            const wMniejszej = n * 10 ** (k - p), razem = wMniejszej + B;
            return {
              tresc: tresc(sa, sb),
              pola: [{ id: "w", typ: "liczba", etykieta: `Razem w ${M}` }],
              odpowiedz: { w: razem },
              wynik: `$${T(razem)}$ ${M}`,
              rozwiazanie: [
                `Zamieniamy na mniejszą jednostkę: $${sa}$ ${W} $= ${sa} \\cdot ${f} = ${T(wMniejszej)}$ ${M}.`,
                `Dodajemy: $${T(wMniejszej)} + ${B} = ${T(razem)}$ ${M}.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
