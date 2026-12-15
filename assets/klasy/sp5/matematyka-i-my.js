// Klasa 5 (szkoła podstawowa) · rozdział VI „Matematyka i my” – Matematyka z kluczem 5 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** Poprawna forma rzeczownika po liczbie: 1 dzień, 2 dni, 5 dni. */
function mn(n, a, b, c) {
  const m10 = n % 10, m100 = n % 100;
  if (n === 1) return a;
  return m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14) ? b : c;
}
const lw = (n, a, b, c) => `${n} ${mn(n, a, b, c)}`;

/** Liczba (Q) z przecinkiem dziesiętnym do zapisu w $…$: -2{,}5, 12, 0{,}75. */
function zap(x) {
  const v = Q.z(x);
  let k = 0;
  while (k <= 4 && 10 ** k % v.d !== 0) k++;
  if (k > 4) throw new Error(`Liczba nie ma skończonego rozwinięcia: ${v}`);
  const n = (v.n * 10 ** k) / v.d;
  const s = String(Math.abs(n)).padStart(k + 1, "0");
  const cal = k ? s.slice(0, -k) : s;
  const ulam = k ? s.slice(-k) : "";
  return `${n < 0 ? "-" : ""}${ulam ? `${cal}{,}${ulam}` : cal}`;
}

/** To samo, ale liczba ujemna w nawiasie: (-5), (-2{,}5). */
const nw = (x) => (Q.z(x).n < 0 ? `(${zap(x)})` : zap(x));

/** Kwota w złotych: 4{,}50 (dwa miejsca po przecinku), a liczba całkowita bez przecinka: 12. */
function zl(x) {
  const v = Q.z(x);
  const n = (v.n * 100) / v.d;
  if (!Number.isInteger(n)) throw new Error(`Kwota nie jest w groszach: ${v}`);
  if (n % 100 === 0) return String(n / 100);
  return `${Math.floor(n / 100)}{,}${String(n % 100).padStart(2, "0")}`;
}

/** Godzina z minut od północy: 485 -> "8:05". */
const hm = (t) => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;

const MIES_DOP = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const MIES_MIA = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
const DNI_MIES = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

const IMIONA = [["Ola", "kupiła", "zapłaciła"], ["Kuba", "kupił", "zapłacił"], ["Ania", "kupiła", "zapłaciła"], ["Tomek", "kupił", "zapłacił"]];

/** Godzina w zapisie $8{:}05$ z minut od północy (po północy liczymy od nowa: 1470 -> $0{:}30$). */
const T = (t) => {
  const x = ((t % 1440) + 1440) % 1440;
  return `$${Math.floor(x / 60)}{:}${String(x % 60).padStart(2, "0")}$`;
};

// Dni tygodnia: 0 = poniedziałek … 6 = niedziela (prawdziwy kalendarz z obiektu Date).
const DNI_TYG_W = ["poniedziałek", "wtorek", "środę", "czwartek", "piątek", "sobotę", "niedzielę"];
const DNI_TYG_D = ["poniedziałku", "wtorku", "środy", "czwartku", "piątku", "soboty", "niedzieli"];
const DNI_TYG_L = ["w poniedziałek", "we wtorek", "w środę", "w czwartek", "w piątek", "w sobotę", "w niedzielę"];
const dzienTyg = (rok, m, d) => (new Date(Date.UTC(rok, m, d)).getUTCDay() + 6) % 7;
const dniMies = (rok, m) => (m === 1 && rok % 4 === 0 && (rok % 100 !== 0 || rok % 400 === 0) ? 29 : DNI_MIES[m]);

// Cyfry rzymskie
const JEDN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
const DZIES = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"];
const SETKI = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"];
const rzymska = (n) => "M".repeat(Math.floor(n / 1000)) + SETKI[Math.floor(n / 100) % 10] + DZIES[Math.floor(n / 10) % 10] + JEDN[n % 10];
/** 34 -> [["XXX", 30], ["IV", 4]] */
const rozklad = (n) => [
  ["M".repeat(Math.floor(n / 1000)), Math.floor(n / 1000) * 1000],
  [SETKI[Math.floor(n / 100) % 10], (Math.floor(n / 100) % 10) * 100],
  [DZIES[Math.floor(n / 10) % 10], (Math.floor(n / 10) % 10) * 10],
  [JEDN[n % 10], n % 10],
].filter(([, v]) => v > 0);
/** Zapis „po kolei” bez odejmowania (4 -> IIII, 19 -> XVIIII) – typowy błąd. */
const dodawana = (n) => "M".repeat(Math.floor(n / 1000)) + ["", "C", "CC", "CCC", "CCCC", "D", "DC", "DCC", "DCCC", "DCCCC"][Math.floor(n / 100) % 10]
  + ["", "X", "XX", "XXX", "XXXX", "L", "LX", "LXX", "LXXX", "LXXXX"][Math.floor(n / 10) % 10] + ["", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "VIIII"][n % 10];
/** Pary odejmowane zamienione miejscami (IV -> VI) – typowy błąd. */
const odwrocona = (s) => s.replace(/IV|IX|XL|XC|CD|CM/g, (p) => p[1] + p[0]);
const WART = { I: 1, V: 5, X: 10, L: 50, C: 100, D: 500, M: 1000 };
/** Suma wartości wszystkich liter bez odejmowania (XIV -> 16) – typowy błąd. */
const sumaLiter = (s) => [...s].reduce((a, c) => a + WART[c], 0);

// --- Rysunki na kartach (współrzędne liczone w kodzie; klasy stylów jak w assets/rysunki.js)

const zaok = (x) => Math.round(x * 10) / 10;
const napis = (x, y, kl, t, kotwica = "middle") => `<text${kl ? ` class="${kl}"` : ""} x="${zaok(x)}" y="${zaok(y)}" text-anchor="${kotwica}">${t}</text>`;
const kreska = (x1, y1, x2, y2, kl = "l") => `<line class="${kl}" x1="${zaok(x1)}" y1="${zaok(y1)}" x2="${zaok(x2)}" y2="${zaok(y2)}"/>`;
const kropka = (x, y) => `<circle class="k" cx="${zaok(x)}" cy="${zaok(y)}" r="3.5"/>`;
const prost = (kl, x, y, w, h) => `<rect class="${kl}" x="${zaok(x)}" y="${zaok(y)}" width="${zaok(w)}" height="${zaok(h)}"/>`;
const um = (n) => String(n).replace("-", "−");

const biegun = (cx, cy, d, st) => [zaok(cx + d * Math.sin((st * Math.PI) / 180)), zaok(cy - d * Math.cos((st * Math.PI) / 180))];

/** Tarcza zegara o środku (cx, cy) i promieniu R z godziną g:m. Kąty liczone od dwunastki: minutowa 6° na minutę, godzinowa 30° na godzinę i 0,5° na minutę. */
function tarcza(cx, cy, R, g, m) {
  const kr = [], dl = [];
  for (let i = 0; i < 60; i++) {
    const [x1, y1] = biegun(cx, cy, R, i * 6);
    const [x2, y2] = biegun(cx, cy, R - (i % 5 ? 3 : 7), i * 6);
    (i % 5 ? kr : dl).push(`M${x1} ${y1}L${x2} ${y2}`);
  }
  const liczby = [];
  for (let k = 1; k <= 12; k++) {
    const [x, y] = biegun(cx, cy, R - 16, k * 30);
    liczby.push(`<text class="tm" x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central">${k}</text>`);
  }
  const [mx, my] = biegun(cx, cy, R - 9, m * 6);
  const kat = (g % 12) * 30 + m * 0.5;
  const [hx, hy] = biegun(cx, cy, R * 0.5, kat);
  const px = Math.cos((kat * Math.PI) / 180), py = Math.sin((kat * Math.PI) / 180);
  const pt = (x, y, w) => `${zaok(x + w * px)},${zaok(y + w * py)} `;
  return `<circle class="w" cx="${cx}" cy="${cy}" r="${R}"/><circle class="l" cx="${cx}" cy="${cy}" r="${R}"/>`
    + `<path class="os" d="${kr.join("")}"/><path class="l" d="${dl.join("")}"/>`
    + `<line class="a" x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}"/>`
    + `<polygon class="k" points="${pt(cx, cy, 3.2)}${pt(hx, hy, 1.4)}${pt(hx, hy, -1.4)}${pt(cx, cy, -3.2)}"/>`
    + `<circle class="k" cx="${cx}" cy="${cy}" r="3"/>${liczby.join("")}`;
}

/** Kartka kalendarza jednego miesiąca (mies od 0 do 11); kolumna 0–6 (poniedziałek = 0) jest zacieniowana. */
function kartkaKalendarza(rok, mies, kolumna) {
  const pierwszy = dzienTyg(rok, mies, 1);
  const ile = dniMies(rok, mies);
  const wiersze = Math.ceil((pierwszy + ile) / 7);
  const x0 = 10, szer = 40, y0 = 44, wys = 20;
  let s = `<text class="ta" x="150" y="14" text-anchor="middle">${MIES_MIA[mies]} ${rok}</text>`;
  s += `<rect class="w" x="${x0 + kolumna * szer}" y="${y0}" width="${szer}" height="${wiersze * wys}"/>`;
  ["Pn", "Wt", "Śr", "Cz", "Pt", "So", "Nd"].forEach((n, j) => {
    s += `<text class="${j > 4 ? "ta" : "tm"}" x="${x0 + j * szer + szer / 2}" y="38" text-anchor="middle">${n}</text>`;
  });
  let d = "";
  for (let i = 0; i <= wiersze; i++) d += `M${x0} ${y0 + i * wys}H${x0 + 7 * szer}`;
  for (let j = 0; j <= 7; j++) d += `M${x0 + j * szer} ${y0}V${y0 + wiersze * wys}`;
  s += `<path class="os" d="${d}"/>`;
  for (let dz = 1; dz <= ile; dz++) {
    const poz = pierwszy + dz - 1;
    s += `<text x="${x0 + (poz % 7) * szer + szer / 2}" y="${y0 + Math.floor(poz / 7) * wys + 15}" text-anchor="middle">${dz}</text>`;
  }
  return `<svg viewBox="0 0 300 ${y0 + wiersze * wys + 6}">${s}</svg>`;
}

/** Łuk ze strzałką nad linią y od x1 do x2 (wys – wysokość łuku), z podpisem nad łukiem. */
function luk(x1, x2, y, wys, podpis) {
  const m = (x1 + x2) / 2, dx = x2 - m, dy = 2 * wys, d = Math.hypot(dx, dy);
  const ux = dx / d, uy = dy / d, bx = x2 - 7 * ux, by = y - 7 * uy;
  const p1 = `${zaok(bx - 4 * uy)},${zaok(by + 4 * ux)}`, p2 = `${zaok(bx + 4 * uy)},${zaok(by - 4 * ux)}`;
  return `<path class="a" d="M ${zaok(x1)} ${y} Q ${zaok(m)} ${y - 2 * wys} ${zaok(x2)} ${y}"/><polyline class="a" points="${p1} ${zaok(x2)},${y} ${p2}"/>`
    + `${kropka(x1, y)}${napis(m, y - wys - 4, "ta", podpis)}`;
}

// Oś liczbowa z zerem w środku, 22 punkty na jedną liczbę.
const OX = 150, SK = 22;
const ox = (v) => OX + v * SK;

/** Oś liczbowa z kreskami i podpisami od `od` do `dop` na wysokości y. */
function osRzad(y, od = -6, dop = 6) {
  let s = `<line class="l" x1="${ox(od) - 10}" y1="${y}" x2="${ox(dop) + 12}" y2="${y}"/>`;
  s += `<polyline class="l" points="${ox(dop) + 6},${y - 4} ${ox(dop) + 12},${y} ${ox(dop) + 6},${y + 4}"/>`;
  for (let v = od; v <= dop; v++) {
    s += `<line class="l" x1="${ox(v)}" y1="${y - 4}" x2="${ox(v)}" y2="${y + 4}"/>`;
    s += `<text class="${v === 0 ? "ta" : "tm"}" x="${ox(v)}" y="${y + 17}" text-anchor="middle">${um(v)}</text>`;
  }
  return s;
}
const skok = (a, b, y, wys, podpis) => luk(ox(a), ox(b), y, wys, podpis);

const RYS_TARCZA = `<svg viewBox="0 0 300 140">${tarcza(75, 70, 62, 7, 25)}<text class="ta" x="160" y="42">7:25</text><text class="tm" x="160" y="68">krótka, gruba: godziny</text><text class="tm" x="160" y="86">długa, cienka: minuty</text><text class="tm" x="160" y="106">5 · 5 = 25 min</text></svg>`;

const RYS_ILE_CZASU = `<svg viewBox="0 0 300 140">${tarcza(55, 60, 48, 8, 45)}${tarcza(245, 60, 48, 11, 20)}<text class="ta" x="150" y="48" text-anchor="middle">2 h 35 min</text><line class="a" x1="112" y1="60" x2="188" y2="60"/><polyline class="a" points="181,54 188,60 181,66"/><text class="tm" x="150" y="82" text-anchor="middle">tyle minęło</text><text class="t" x="55" y="128" text-anchor="middle">8:45</text><text class="t" x="245" y="128" text-anchor="middle">11:20</text></svg>`;

/** Oś czasu 22:40 → 0:00 → 1:15 (80 min do północy i 75 min po północy; 240 px na 155 min). */
const RYS_POLNOC = (() => {
  const x0 = 30, k = 240 / 155, y = 74;
  const X = (min) => x0 + min * k;
  let s = `<svg viewBox="0 0 300 120">${napis(150, 14, "tm", "22:40 + 2 h 35 min = 1:15")}`;
  s += kreska(x0 - 10, y, X(155) + 14, y) + `<polyline class="l" points="${zaok(X(155) + 8)},${y - 4} ${zaok(X(155) + 14)},${y} ${zaok(X(155) + 8)},${y + 4}"/>`;
  for (const m of [0, 80, 155]) s += kreska(X(m), y - 5, X(m), y + 5) + kropka(X(m), y);
  s += luk(X(0), X(80), y, 20, "1 h 20 min") + luk(X(80), X(155), y, 20, "1 h 15 min");
  s += napis(X(0), y + 22, "t", "22:40") + napis(X(80), y + 22, "ta", "0:00") + napis(X(155), y + 22, "t", "1:15") + napis(X(80), y + 38, "tm", "północ");
  return `${s}</svg>`;
})();

/** Słupki 4, 6, 8 wyrównane do średniej 6 (jednostka: 10 px). */
const RYS_SLUPKI = (() => {
  const baza = 104, j = 10;
  let s = `<svg viewBox="0 0 300 128">${kreska(10, baza, 290, baza)}`;
  [[14, 4], [50, 6], [86, 8]].forEach(([x, v]) => (s += prost("w", x, baza - v * j, 28, v * j) + prost("l", x, baza - v * j, 28, v * j) + napis(x + 14, baza - v * j - 5, "", v)));
  [186, 222, 258].forEach((x) => (s += prost("w2", x, baza - 60, 28, 60) + prost("l", x, baza - 60, 28, 60) + napis(x + 14, baza - 65, "", 6)));
  s += kreska(10, baza - 60, 118, baza - 60, "p");
  s += kreska(126, 64, 174, 64, "a") + `<polyline class="a" points="167,58 174,64 167,70"/>` + napis(150, 54, "tm", "po równo");
  s += napis(64, 120, "tm", "4, 6 i 8 jabłek") + napis(236, 120, "tm", "po 6 jabłek (średnia)");
  return `${s}</svg>`;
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

const RYS_OS = `<svg viewBox="0 0 300 78">${osRzad(36)}${skok(0, -3, 36, 16, "3 kroki")}${skok(0, 4, 36, 16, "4 kroki")}${kropka(ox(-3), 36)}${kropka(ox(4), 36)}`
  + `${napis(8, 72, "tm", "← liczby ujemne", "start")}${napis(292, 72, "tm", "liczby dodatnie →", "end")}</svg>`;

/** Termometr: płyn sięga do −3°C (7,5 px na stopień). */
const RYS_TERMOMETR = (() => {
  const ty = (v) => 90 - 7.5 * v;
  let s = `<rect class="w" x="55" y="${ty(-3)}" width="10" height="${zaok(172 - ty(-3))}"/><circle class="w" cx="60" cy="178" r="11"/>`
    + `<path class="l" d="M 54 168.8 L 54 12 Q 54 6 60 6 Q 66 6 66 12 L 66 168.8 A 11 11 0 1 1 54 168.8"/>`;
  for (const v of [10, 5, 0, -5, -10]) {
    s += kreska(66, ty(v), 74, ty(v)) + napis(80, ty(v) + 5, v === 0 ? "ta" : "tm", `${um(v)}°C`, "start");
  }
  s += kreska(66, ty(-3), 140, ty(-3), "p") + kropka(60, ty(-3))
    + kreska(80, ty(0), 290, ty(0), "p")
    + napis(150, ty(5) + 4, "t", "cieplej: dodatnie", "start")
    + napis(150, ty(0) - 5, "tm", "zero: woda zamarza", "start")
    + napis(150, ty(-3) + 17, "ta", "−3°C", "start")
    + napis(150, ty(-3) + 33, "tm", "3 stopnie poniżej zera", "start");
  return `<svg viewBox="0 0 300 192">${s}</svg>`;
})();

const RYS_DODAWANIE = `<svg viewBox="0 0 300 168">${napis(150, 12, "ta", "3 + (−5) = −2")}${osRzad(60)}${skok(3, -2, 60, 20, "−5")}`
  + `${napis(150, 100, "ta", "−2 + 6 = 4")}${osRzad(148)}${skok(-2, 4, 148, 20, "+6")}</svg>`;

const RYS_ROZNICA = `<svg viewBox="0 0 300 80">${napis(150, 12, "ta", "od −3 do 5: 3 + 5 = 8")}${osRzad(60)}${skok(-3, 5, 60, 20, "8 kroków")}</svg>`;

export default {
  tematy: [
    // ------------------------------------------------------------------------------------------------
    {
      id: "kalendarz-zegar",
      nazwa: "Kalendarz i zegar",
      sciaga: [
        {
          nazwa: "Jednostki czasu",
          slownie: "Godzina ma $60$ minut, a minuta ma $60$ sekund. Doba ma $24$ godziny, tydzień ma $7$ dni, a rok ma $12$ miesięcy.",
          tex: "1\\text{ h}=60\\text{ min}\\qquad 1\\text{ min}=60\\text{ s}\\qquad 1\\text{ doba}=24\\text{ h}",
          przyklad: "$2$ h $15$ min $= 2 \\cdot 60 + 15 = 135$ min. Dalej: $3$ min $20$ s $= 3 \\cdot 60 + 20 = 200$ s.",
          uwaga: "W godzinie jest $60$ minut, a nie $100$. Dlatego $1$ h $45$ min to $105$ min, a nie $145$ min.",
        },
        {
          nazwa: "Kwadrans, pół godziny i doba",
          slownie: "Kwadrans to $15$ minut, czyli ćwierć godziny. Pół godziny to $30$ minut. Doba to jeden dzień i jedna noc, czyli $24$ godziny. Po $23{:}59$ zaczyna się nowa doba: $0{:}00$.",
          tex: "\\text{kwadrans}=15\\text{ min}\\qquad \\frac{1}{2}\\text{ h}=30\\text{ min}\\qquad 1\\text{ doba}=24\\text{ h}",
          przyklad: "Za kwadrans będzie $9{:}00$, więc teraz jest $8{:}45$. Trzy doby to $3 \\cdot 24 = 72$ godziny.",
          uwaga: "Minuty piszemy zawsze dwiema cyframi: $7{:}05$. Zapis $7{:}5$ jest błędny.",
        },
        {
          nazwa: "Godzina z tarczy zegara",
          slownie: "Krótka, gruba wskazówka pokazuje godziny. Długa, cienka wskazówka pokazuje minuty. Gdy długa wskazówka stoi na liczbie, pomnóż tę liczbę przez $5$ i masz minuty.",
          przyklad: "Na tarczy jest $7{:}25$. Długa wskazówka stoi na $5$, a $5 \\cdot 5 = 25$ minut. Krótka wskazówka jest między $7$ a $8$, więc trwa siódma godzina.",
          uwaga: "Najpierw sprawdź, która wskazówka jest która. Jeśli długa stoi na $5$, to jest $25$ minut, a nie $5$ minut.",
          rysunek: RYS_TARCZA,
        },
        {
          nazwa: "Miesiące i rok przestępny",
          slownie: "Po $31$ dni mają: styczeń, marzec, maj, lipiec, sierpień, październik i grudzień. Po $30$ dni mają: kwiecień, czerwiec, wrzesień i listopad. Luty ma $28$ dni, a w roku przestępnym $29$ dni.",
          przyklad: "Od $25$ maja do $3$ czerwca: do końca maja zostało $31 - 25 = 6$ dni, a potem jeszcze $3$ dni. Razem $6 + 3 = 9$ dni.",
          uwaga: "Rok przestępny wypada co $4$ lata: jego numer dzieli się przez $4$, np. $2028$. Wtedy tylko luty jest dłuższy, ma $29$ dni.",
        },
        {
          nazwa: "Ile czasu minęło?",
          slownie: "Liczymy schodkami: najpierw do najbliższej pełnej godziny, potem pełne godziny, a na końcu reszta minut. Na koniec wszystko dodajemy.",
          tex: "8{:}45\\to 9{:}00\\to 11{:}00\\to 11{:}20",
          przyklad: "Od $8{:}45$ do $11{:}20$: do $9{:}00$ jest $15$ min, do $11{:}00$ jest $2$ h, czyli $120$ min, a potem $20$ min. Razem $15 + 120 + 20 = 155$ min, czyli $2$ h $35$ min.",
          uwaga: "Nie odejmuj godzin jak ułamków dziesiętnych. Od $8{:}45$ do $11{:}20$ nie liczymy $11{,}20 - 8{,}45$, bo w godzinie jest $60$ minut, a nie $100$.",
          rysunek: RYS_ILE_CZASU,
        },
        {
          nazwa: "Przez północ",
          slownie: "O północy kończy się doba i zaczyna następna. Po $24{:}00$ nie piszemy $25{:}15$, tylko liczymy od nowa, od $0{:}00$.",
          tex: "22{:}40\\to 0{:}00\\to 1{:}15",
          przyklad: "Pociąg odjechał o $22{:}40$ i jedzie $2$ h $35$ min. Do północy jest $1$ h $20$ min, a po północy jeszcze $1$ h $15$ min. Przyjedzie o $1{:}15$ następnego dnia.",
          uwaga: "Nie pisz $24{:}30$ ani $25{:}15$. Po północy godziny zaczynają się od $0{:}00$, więc będzie $0{:}30$ albo $1{:}15$.",
          rysunek: RYS_POLNOC,
        },
        {
          nazwa: "Dni tygodnia w kalendarzu",
          slownie: "Na kartce kalendarza dni są w rzędach po $7$, od poniedziałku do niedzieli. W jednej kolumnie jest zawsze ten sam dzień tygodnia, a dni pod sobą różnią się o $7$. Pełny tydzień ($7$ dni) nie zmienia dnia tygodnia. Liczy się tylko reszta dni.",
          przyklad: "Marzec $2027$: $1$ marca to poniedziałek. Jaki dzień jest $20$ marca? Od $1$ do $20$ marca mija $19$ dni, a $19 = 2 \\cdot 7 + 5$. To dwa tygodnie i jeszcze $5$ dni po poniedziałku: wtorek, środa, czwartek, piątek, sobota. Jest sobota.",
          uwaga: "Pierwszy dzień miesiąca nie zawsze jest poniedziałkiem. Puste pola na początku kartki nie są dniami tego miesiąca.",
          rysunek: kartkaKalendarza(2027, 2, 0),
        },
        {
          nazwa: "Wiek i cyfry rzymskie",
          slownie: "Wiek to $100$ lat. Numery wieków piszemy cyframi rzymskimi. Na przykład XXI wiek to lata od $2001$ do $2100$.",
          przyklad: "Rok $1410$: bierzemy $14$ i dodajemy $1$, wychodzi $15$, czyli XV wiek. Rok $1999$ to XX wiek, a rok $2000$ też jeszcze XX wiek.",
          uwaga: "Rok $1900$ to jeszcze XIX wiek, bo XX wiek zaczął się w roku $1901$. Rok kończący się na $00$ jest ostatnim rokiem wieku.",
        },
        {
          nazwa: "Cyfry rzymskie",
          slownie: "Cyfry rzymskie to litery: I to $1$, V to $5$, X to $10$, L to $50$, C to $100$. Gdy mniejsza cyfra stoi po większej, dodajemy. Gdy mniejsza stoi przed większą, odejmujemy: IV to $5 - 1 = 4$, IX to $10 - 1 = 9$.",
          tex: "\\text{IV}=4\\qquad \\text{IX}=9\\qquad \\text{XL}=40\\qquad \\text{XC}=90",
          przyklad: "XXIV $= 10 + 10 + 4 = 24$. XIX $= 10 + 9 = 19$. XVI $= 10 + 5 + 1 = 16$.",
          uwaga: "Cztery to IV, a nie IIII. Dziewiętnaście to XIX, a nie XVIIII. Tej samej cyfry nie piszemy więcej niż trzy razy z rzędu, a V, L i D nie powtarzamy.",
        },
        {
          nazwa: "Ile lat minęło",
          slownie: "Żeby policzyć, ile lat minęło między dwoma rokami, odejmij mniejszy rok od większego. Wiek osoby to różnica lat, ale tylko wtedy, gdy urodziny w tym roku już były.",
          przyklad: "Szkoła powstała w roku $1998$. W roku $2026$ ma $2026 - 1998 = 28$ lat. Ola urodziła się w $2015$ roku. Gdy w roku $2026$ ma już urodziny, ma $2026 - 2015 = 11$ lat.",
          uwaga: "Przed urodzinami w danym roku wiek jest o $1$ mniejszy niż różnica lat.",
        },
      ],
      jak: [
        "Zapisz, co jest dane: godziny, daty albo czas trwania.",
        "Czas liczymy schodkami: do pełnej godziny, pełne godziny, reszta minut. Potem dodajemy.",
        "Przy datach policz dni do końca miesiąca i dodaj dni z następnego miesiąca. Pamiętaj, ile dni ma ten miesiąc.",
        "Zamieniając jednostki, pamiętaj: $1$ h $= 60$ min i $1$ min $= 60$ s.",
        "Gdy czas przechodzi przez północ, policz najpierw minuty do $0{:}00$, a potem to, co zostaje po północy.",
        "Dzień tygodnia: policz dni między datami, podziel je przez $7$ i przejdź tylko o resztę dni.",
        "Numer wieku: weź setki z numeru roku i dodaj $1$. Rok kończący się na $00$ to ostatni rok wieku, więc rok $2000$ to jeszcze XX wiek.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Film trwa $1$ godzinę i $45$ minut. Ile to minut? **Wybierz właściwą odpowiedź.**",
          opcje: ["$145$ min", "$165$ min", "$105$ min", "$95$ min"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Lekcja zaczęła się o $8{:}50$, a skończyła o $9{:}35$. Ile minut trwała lekcja? **Wybierz właściwą odpowiedź.**",
          opcje: ["$85$ min", "$55$ min", "$75$ min", "$45$ min"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Ile dni minęło od $28$ lutego do $5$ marca w roku przestępnym, na przykład w roku $2028$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5$", "$7$", "$6$", "$8$"],
          poprawna: 2,
        },
        {
          nr: "4",
          tresc: "W którym wieku wypada rok $1789$? **Wybierz właściwą odpowiedź.**",
          opcje: ["w XVII wieku", "w XVIII wieku", "w XIX wieku", "w XVI wieku"],
          poprawna: 1,
        },
        {
          nr: "5",
          tresc: "Krótka wskazówka zegara jest między $4$ a $5$, a długa stoi na $9$. Która jest godzina? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4{:}45$", "$5{:}45$", "$4{:}09$", "$9{:}04$"],
          poprawna: 0,
        },
        {
          nr: "6",
          tresc: "Film w telewizji zaczął się o $22{:}40$ i trwał $1$ godzinę $50$ minut. O której godzinie się skończył? **Wybierz właściwą odpowiedź.**",
          opcje: ["$23{:}30$", "$0{:}30$", "$24{:}30$", "$1{:}30$"],
          poprawna: 1,
        },
        {
          nr: "7",
          tresc: "W $2027$ roku $1$ marca wypada w poniedziałek. W jaki dzień tygodnia wypadnie $20$ marca $2027$ roku? **Wybierz właściwą odpowiedź.**",
          opcje: ["w piątek", "w niedzielę", "w sobotę", "w czwartek"],
          poprawna: 2,
        },
        {
          nr: "8",
          tresc: "Którą liczbę zapisano cyframi rzymskimi jako XIX? **Wybierz właściwą odpowiedź.**",
          opcje: ["$11$", "$21$", "$9$", "$19$"],
          poprawna: 3,
        },
        {
          nr: "9",
          tresc: "Do którego wieku należy rok $2000$? **Wybierz właściwą odpowiedź.**",
          opcje: ["do XX wieku", "do XXI wieku", "do XIX wieku", "do XXII wieku"],
          poprawna: 0,
        },
        {
          nr: "10",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$2$ h $20$ min $= 140$ min", litery: "PF", poprawna: 0 },
            { tekst: "Rok $2030$ jest rokiem przestępnym.", litery: "PF", poprawna: 1 },
            { tekst: "Od $9{:}40$ do $11{:}10$ mija $2$ h $30$ min.", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "11",
          punkty: 2,
          tresc: "Obóz sportowy zaczął się $27$ czerwca, a skończył $8$ lipca. Ile dni minęło od początku do końca obozu? Ile dni trwał obóz, jeśli liczymy też pierwszy i ostatni dzień? **Zapisz obliczenia.**",
          rozwiazanie: "Czerwiec ma $30$ dni. Do końca czerwca od $27$ czerwca mija $30 - 27 = 3$ dni.\n\nPotem jeszcze $8$ dni lipca: $3 + 8 = 11$ dni.\n\nJeśli liczymy też pierwszy dzień obozu, dodajemy jeszcze $1$ dzień: $11 + 1 = 12$.\n\nOdpowiedź: Od początku do końca obozu minęło $11$ dni, a obóz trwał $12$ dni.",
        },
        {
          nr: "12",
          punkty: 2,
          tresc: "Pociąg odjeżdża o $14{:}40$ i jedzie $2$ godziny $35$ minut. O której godzinie przyjedzie? Ile to minut jazdy? **Zapisz obliczenia.**",
          rozwiazanie: "Do czasu odjazdu dodajemy $2$ godziny: $14{:}40 + 2$ h $= 16{:}40$.\n\nDo następnej pełnej godziny brakuje $20$ min, więc po $20$ min jest $17{:}00$. Zostało jeszcze $35 - 20 = 15$ min, więc pociąg przyjedzie o $17{:}15$.\n\nMinuty jazdy: $2 \\cdot 60 + 35 = 120 + 35 = 155$.\n\nOdpowiedź: Pociąg przyjedzie o $17{:}15$. Jazda trwa $155$ min.",
        },
        {
          nr: "13",
          punkty: 2,
          tresc: "Pociąg odjeżdża o $23{:}15$, a przyjeżdża o $1{:}40$ następnego dnia. Ile minut trwa podróż? Ile to godzin i minut? **Zapisz obliczenia.**",
          rozwiazanie: "Od $23{:}15$ do północy ($24{:}00$) mija $60 - 15 = 45$ min.\n\nOd $0{:}00$ do $1{:}40$ mija $1$ h $40$ min $= 60 + 40 = 100$ min.\n\nRazem: $45 + 100 = 145$ min.\n\nZamieniamy na godziny: $145 = 2 \\cdot 60 + 25$, czyli $2$ h $25$ min.\n\nOdpowiedź: Podróż trwa $145$ min, czyli $2$ h $25$ min.",
        },
        {
          nr: "14",
          punkty: 2,
          tresc: "Rok szkolny $2026/2027$ kończy się w piątek $25$ czerwca $2027$ roku. Ile dni minie od $25$ czerwca do $1$ lipca? W jaki dzień tygodnia wypadnie $1$ lipca $2027$ roku? **Zapisz obliczenia.**",
          rozwiazanie: "Czerwiec ma $30$ dni. Do końca czerwca od $25$ czerwca mija $30 - 25 = 5$ dni, a potem jeszcze $1$ dzień lipca: $5 + 1 = 6$ dni.\n\nPełny tydzień ma $7$ dni, a mamy tylko $6$ dni, więc idziemy $6$ dni po piątku: sobota, niedziela, poniedziałek, wtorek, środa, czwartek.\n\nOdpowiedź: Minie $6$ dni. $1$ lipca $2027$ roku wypadnie w czwartek.",
        },
      ],
      generatory: [
        {
          id: "ile-minut",
          nazwa: "Ile minut",
          opis: "Ile minut trwa wydarzenie od jednej godziny do drugiej albo ile minut to podany czas w godzinach i minutach.",
          generuj(r) {
            if (r.chance(0.3)) {
              const h = r.int(1, 4), m = r.pick([5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
              const co = r.pick(["Film trwa", "Lot trwał", "Trening trwał", "Spacer trwa", "Koncert trwa"]);
              return {
                tresc: `${co} $${h}$ ${mn(h, "godzinę", "godziny", "godzin")} i $${m}$ minut. Ile to minut?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba minut" }],
                odpowiedz: { w: h * 60 + m },
                wynik: `$${h * 60 + m}$ min`,
                rozwiazanie: [
                  h === 1 ? `W jednej godzinie jest $60$ minut.` : `W jednej godzinie jest $60$ minut, więc $${h}$ h to $${h} \\cdot 60 = ${h * 60}$ min.`,
                  `Dodajemy minuty: $${h * 60} + ${m} = ${h * 60 + m}$ min.`,
                ],
              };
            }
            const RODZAJE = [
              { godz: [9, 19], min: 80, max: 170, tr: (S, E) => `Film w kinie zaczął się o ${S} i skończył o ${E}. Ile minut trwał film?` },
              { godz: [9, 19], min: 60, max: 150, tr: (S, E) => `Mecz siatkówki zaczął się o ${S}, a skończył o ${E}. Ile minut trwał mecz?` },
              { godz: [6, 19], min: 30, max: 230, tr: (S, E) => `Pociąg odjechał ze stacji o ${S} i dojechał na miejsce o ${E}. Ile minut trwała podróż?` },
              { godz: [8, 14], min: 90, max: 240, tr: (S, E) => `Wycieczka do zoo zaczęła się o ${S}, a skończyła o ${E}. Ile minut trwała wycieczka?` },
            ];
            const rodz = r.pick(RODZAJE);
            const h1 = r.int(rodz.godz[0], rodz.godz[1]), m1 = r.pick([0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]);
            const dur = 5 * r.int(rodz.min / 5, rodz.max / 5);
            const start = h1 * 60 + m1, end = start + dur;
            const S = T(start), E = T(end);
            const h2 = Math.floor(end / 60), m2 = end % 60;
            const tresc = rodz.tr(S, E);
            const kroki = [];
            if (h2 === h1) {
              kroki.push(`Godzina jest ta sama, więc odejmujemy minuty: $${m2} - ${m1} = ${dur}$ min.`);
            } else {
              const czesci = [];
              if (m1 > 0) {
                czesci.push(60 - m1);
                kroki.push(`Od ${S} do ${T((h1 + 1) * 60)} mija $${60 - m1}$ min.`);
              }
              const pelne = h2 - h1 - (m1 > 0 ? 1 : 0);
              if (pelne > 0) {
                czesci.push(pelne * 60);
                kroki.push(`Od ${m1 > 0 ? T((h1 + 1) * 60) : S} do ${T(h2 * 60)} mija $${pelne}$ ${mn(pelne, "godzina", "godziny", "godzin")}, czyli $${pelne * 60}$ min.`);
              }
              if (m2 > 0) {
                czesci.push(m2);
                kroki.push(`Od ${T(h2 * 60)} do ${E} mija $${m2}$ min.`);
              }
              kroki.push(czesci.length > 1 ? `Dodajemy: $${czesci.join(" + ")} = ${dur}$ min.` : `Razem: $${dur}$ min.`);
            }
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba minut" }],
              odpowiedz: { w: dur },
              wynik: `$${dur}$ min`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "ile-dni",
          nazwa: "Ile dni minęło",
          opis: "Ile dni mija od jednej daty do drugiej (czasem w roku przestępnym).",
          generuj(r) {
            const m1 = r.int(0, 10);
            const m2 = Math.min(11, m1 + r.pick([0, 1, 1, 1, 2]));
            const dotykaLutego = m1 <= 1 && m2 >= 1;
            const przestepny = dotykaLutego && r.chance(0.5);
            const L = [...DNI_MIES];
            if (przestepny) L[1] = 29;
            let d1, d2;
            if (m1 === m2) {
              d1 = r.int(1, L[m1] - 1);
              d2 = r.int(d1 + 1, L[m1]);
            } else {
              d1 = r.int(1, L[m1]);
              d2 = r.int(1, L[m2]);
            }
            const czesci = [];
            const kroki = [];
            const dni = (n) => mn(n, "dzień", "dni", "dni");
            if (dotykaLutego) kroki.push(przestepny ? "Rok jest przestępny, więc luty ma $29$ dni." : "Rok jest zwykły, więc luty ma $28$ dni.");
            let ile;
            if (m1 === m2) {
              ile = d2 - d1;
              kroki.push(`Obie daty są w tym samym miesiącu, więc odejmujemy: $${d2} - ${d1} = ${ile}$ ${dni(ile)}.`);
            } else {
              czesci.push(L[m1] - d1);
              kroki.push(`Do końca miesiąca (${MIES_MIA[m1]} ma $${L[m1]}$ dni): $${L[m1]} - ${d1} = ${L[m1] - d1}$ ${dni(L[m1] - d1)}.`);
              for (let m = m1 + 1; m < m2; m++) {
                czesci.push(L[m]);
                kroki.push(`Cały miesiąc (${MIES_MIA[m]}) to $${L[m]}$ dni.`);
              }
              czesci.push(d2);
              kroki.push(`W ostatnim miesiącu dochodzi $${d2}$ ${dni(d2)}.`);
              ile = czesci.reduce((a, b) => a + b, 0);
              kroki.push(`Dodajemy: $${czesci.join(" + ")} = ${ile}$ ${dni(ile)}.`);
            }
            const rok = dotykaLutego ? (przestepny ? " To rok przestępny." : " To rok nieprzestępny.") : "";
            const tresc = r.pick([
              `Obóz sportowy zaczyna się ${d1} ${MIES_DOP[m1]}, a kończy ${d2} ${MIES_DOP[m2]}. Ile dni minie od początku do końca obozu? Pierwszego dnia nie liczymy.${rok}`,
              `Ola wyjechała nad morze ${d1} ${MIES_DOP[m1]}, a wróciła ${d2} ${MIES_DOP[m2]}. Ile dni minęło od wyjazdu do powrotu? Dnia wyjazdu nie liczymy.${rok}`,
              `Remont szkoły rozpoczął się ${d1} ${MIES_DOP[m1]}, a zakończył ${d2} ${MIES_DOP[m2]}. Ile dni minęło od początku do końca remontu? Pierwszego dnia nie liczymy.${rok}`,
            ]);
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba dni" }],
              odpowiedz: { w: ile },
              wynik: `$${ile}$ ${mn(ile, "dzień", "dni", "dni")}`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "godzina-przyjazdu",
          nazwa: "O której godzinie",
          opis: "Do godziny odjazdu albo początku dodaj czas trwania i wybierz godzinę końca (czasem po północy).",
          generuj(r) {
            const rodzaj = r.pick(["pociag", "pociag", "autokar", "film"]);
            const noc = rodzaj !== "film" && r.chance(0.3);
            let start, dur;
            if (noc) {
              start = 5 * r.int(21 * 12, 23 * 12 + 11);
              dur = 1440 - start + 5 * r.int(1, 36);
            } else if (rodzaj === "film") {
              start = 5 * r.int(9 * 12, 19 * 12 + 11);
              dur = 5 * r.int(16, 36);
            } else {
              start = 5 * r.int(6 * 12, 19 * 12 + 11);
              dur = 5 * r.int(6, 40);
            }
            const koniec = start + dur;
            const h = Math.floor(dur / 60), m = dur % 60;
            const Tr = (t) => T(t).slice(1, -1);
            const D = [h > 0 ? `$${h}$ ${mn(h, "godzinę", "godziny", "godzin")}` : "", m > 0 ? `$${m}$ ${mn(m, "minutę", "minuty", "minut")}` : ""].filter(Boolean).join(" ");
            const tresc = rodzaj === "film"
              ? `Film zaczął się o ${T(start)} i trwał ${D}. O której godzinie się skończył?`
              : rodzaj === "autokar"
                ? `Autokar wyjechał z wycieczką o ${T(start)}, a podróż trwa ${D}. O której godzinie dojedzie na miejsce?`
                : `Pociąg odjeżdża ze stacji o ${T(start)} i jedzie ${D}. O której godzinie przyjedzie?`;
            const poprawna = T(koniec);
            const m1 = start % 60, hh = Math.floor(start / 60) + h;
            const kand = [];
            if (m1 + m >= 60 && m1 + m < 100 && hh < 24) kand.push(`$${hh}{:}${m1 + m}$`);
            if (koniec >= 1440) kand.push(`$${Math.floor(koniec / 60)}{:}${String(koniec % 60).padStart(2, "0")}$`);
            for (const d of [60, -60, 10, -10, 30, -30]) kand.push(T(koniec + d));
            const zle = [...new Set(kand)].filter((s) => s !== poprawna).slice(0, 3);
            const opcje = r.shuffle([poprawna, ...zle]);
            const kroki = [];
            let t = start;
            if (h > 0) {
              t += h * 60;
              kroki.push(`Najpierw dodajemy pełne godziny: $${Tr(start)} + ${h}$ h $= ${Tr(t)}$.`);
            }
            if (m > 0) {
              const mm = t % 60;
              if (mm + m >= 60) kroki.push(`Do następnej pełnej godziny brakuje $${60 - mm}$ min, a z $${m}$ min zostaje jeszcze $${m - (60 - mm)}$ min. Wychodzi ${poprawna}.`);
              else kroki.push(`Dodajemy minuty: $${mm} + ${m} = ${mm + m}$. Wychodzi ${poprawna}.`);
            }
            if (koniec >= 1440) kroki.push(`To już następny dzień, bo po północy godziny liczymy od nowa, od $0{:}00$.`);
            return {
              tresc,
              pola: [{ id: "w", typ: "wybor", etykieta: "Godzina", opcje }],
              odpowiedz: { w: opcje.indexOf(poprawna) },
              wynik: poprawna,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "cyfry-rzymskie",
          nazwa: "Cyfry rzymskie",
          opis: "Zapisz liczbę cyframi rzymskimi albo odczytaj liczbę zapisaną cyframi rzymskimi.",
          generuj(r) {
            const n = r.chance(0.3) ? r.int(100, 399) : r.int(4, 99);
            const rz = rzymska(n);
            const cz = rozklad(n);
            const rozk = cz.map(([s, v]) => `${s} to $${v}$`).join(", ");
            const suma = cz.map(([, v]) => v).join(" + ");
            if (r.chance(0.5)) {
              const zle = [...new Set([dodawana(n), odwrocona(rz), rzymska(n + 1), rzymska(n - 1), rzymska(n + 10)])].filter((s) => s !== rz).slice(0, 3);
              const opcje = r.shuffle([rz, ...zle]);
              const kroki = cz.length > 1
                ? [`Rozkładamy liczbę: $${n} = ${suma}$.`, `Zapisujemy każdy składnik: ${rozk}.`, `Łączymy po kolei: ${rz}.`]
                : [`Liczba $${n}$ to w zapisie rzymskim ${rz}.`];
              if (rz !== dodawana(n)) kroki.push(`Pamiętaj: $4$ to IV, $9$ to IX, $40$ to XL, $90$ to XC. Nie piszemy tej samej cyfry cztery razy z rzędu.`);
              return {
                tresc: `Jak zapisać liczbę $${n}$ cyframi rzymskimi?`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Zapis rzymski", opcje }],
                odpowiedz: { w: opcje.indexOf(rz) },
                wynik: rz,
                rozwiazanie: kroki,
              };
            }
            const zle = [...new Set([sumaLiter(rz), n + 1, n - 1, n + 10, n - 10, n + 2])].filter((v) => v !== n && v > 0).slice(0, 3);
            const opcje = r.shuffle([`$${n}$`, ...zle.map((v) => `$${v}$`)]);
            return {
              tresc: `Jaką liczbę zapisano cyframi rzymskimi jako ${rz}?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Liczba", opcje }],
              odpowiedz: { w: opcje.indexOf(`$${n}$`) },
              wynik: `$${n}$`,
              rozwiazanie: cz.length > 1
                ? [`Dzielimy zapis na części: ${rozk}.`, `Dodajemy: $${suma} = ${n}$.`]
                : [`${rz} to $${n}$.`],
            };
          },
        },
        {
          id: "ktory-wiek",
          nazwa: "Który to wiek",
          opis: "Podaj, w którym wieku (cyfrą rzymską) wypadł dany rok.",
          generuj(r) {
            const y = r.chance(0.25) ? 100 * r.int(5, 21) : r.int(501, 2025);
            const c = Math.ceil(y / 100);
            const zle = [c - 1, c + 1, c + 2, c - 2].filter((v) => v >= 1 && v <= 22).slice(0, 3);
            const opcje = r.shuffle([c, ...zle].map((v) => `w ${rzymska(v)} wieku`));
            const poprawna = `w ${rzymska(c)} wieku`;
            return {
              tresc: `W którym wieku wypadł rok $${y}$?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Wiek", opcje }],
              odpowiedz: { w: opcje.indexOf(poprawna) },
              wynik: poprawna,
              rozwiazanie: y % 100 === 0
                ? [`Rok $${y}$ kończy się na $00$, więc jest ostatnim rokiem wieku.`, `Dzielimy: $${y} : 100 = ${c}$, czyli ${rzymska(c)} wiek.`]
                : [`Z numeru roku bierzemy setki: $${Math.floor(y / 100)}$.`, `Dodajemy $1$: $${Math.floor(y / 100)} + 1 = ${c}$, czyli ${rzymska(c)} wiek.`],
            };
          },
        },
        {
          id: "dzien-tygodnia",
          nazwa: "Dzień tygodnia",
          opis: "Znasz dzień tygodnia jednej daty. Podaj dzień tygodnia drugiej daty z tego samego roku.",
          generuj(r) {
            const rok = r.pick([2026, 2027, 2028]);
            const m1 = r.int(0, 9), d1 = r.int(1, 28), k = r.int(8, 40);
            const t2 = new Date(Date.UTC(rok, m1, d1 + k));
            const m2 = t2.getUTCMonth(), d2 = t2.getUTCDate();
            const w1 = dzienTyg(rok, m1, d1), c = dzienTyg(rok, m2, d2);
            const dni = (n) => mn(n, "dzień", "dni", "dni");
            const L = (m) => dniMies(rok, m);
            const inne = [(c + 1) % 7, (c + 6) % 7, r.pick([2, 3, 4, 5].map((x) => (c + x) % 7))];
            const opcje = r.shuffle([c, ...inne].map((v) => DNI_TYG_L[v]));
            const kroki = [];
            if (m1 <= 1 && m2 >= 2) kroki.push(rok % 4 === 0 ? `Rok ${rok} jest przestępny, więc luty ma $29$ dni.` : `Rok ${rok} jest zwykły, więc luty ma $28$ dni.`);
            if (m1 === m2) {
              kroki.push(`Obie daty są w tym samym miesiącu, więc odejmujemy: $${d2} - ${d1} = ${k}$ ${dni(k)}.`);
            } else {
              const cz = [L(m1) - d1];
              kroki.push(`Do końca miesiąca (${MIES_MIA[m1]} ma $${L(m1)}$ ${dni(L(m1))}): $${L(m1)} - ${d1} = ${L(m1) - d1}$ ${dni(L(m1) - d1)}.`);
              for (let m = m1 + 1; m < m2; m++) {
                cz.push(L(m));
                kroki.push(`Cały miesiąc (${MIES_MIA[m]}) to $${L(m)}$ dni.`);
              }
              cz.push(d2);
              kroki.push(`W ostatnim miesiącu dochodzi $${d2}$ ${dni(d2)}.`);
              kroki.push(`Razem: $${cz.join(" + ")} = ${k}$ ${dni(k)}.`);
            }
            kroki.push(k < 7
              ? "Tydzień ma $7$ dni, a tu mija mniej niż tydzień, więc liczymy dzień po dniu."
              : `Tydzień ma $7$ dni: $${k} = ${k < 14 ? "7" : `${Math.floor(k / 7)} \\cdot 7`}${k % 7 ? ` + ${k % 7}` : ""}$. Pełne tygodnie nie zmieniają dnia tygodnia.`);
            kroki.push(k % 7 === 0
              ? `Wychodzi dokładnie $${k / 7}$ ${mn(k / 7, "tydzień", "tygodnie", "tygodni")}, więc dzień tygodnia jest ten sam: ${DNI_TYG_L[c]}.`
              : `Od ${DNI_TYG_D[w1]} idziemy jeszcze o $${k % 7}$ ${dni(k % 7)} do przodu: ${DNI_TYG_L[c]}.`);
            return {
              tresc: `W ${rok} roku ${d1} ${MIES_DOP[m1]} wypada ${DNI_TYG_L[w1]}. W jaki dzień tygodnia wypadnie ${d2} ${MIES_DOP[m2]} tego samego roku?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Dzień tygodnia", opcje }],
              odpowiedz: { w: opcje.indexOf(DNI_TYG_L[c]) },
              wynik: DNI_TYG_L[c],
              rozwiazanie: kroki,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "miary-pieniadze",
      nazwa: "Miary, wagi i pieniądze",
      sciaga: [
        {
          nazwa: "Jednostki długości i masy",
          slownie: "Długość mierzymy w milimetrach, centymetrach, metrach i kilometrach. Masę (wagę) mierzymy w gramach, kilogramach i tonach.",
          tex: "1\\text{ km}=1000\\text{ m}\\qquad 1\\text{ m}=100\\text{ cm}\\qquad 1\\text{ cm}=10\\text{ mm}\\qquad 1\\text{ t}=1000\\text{ kg}\\qquad 1\\text{ kg}=1000\\text{ g}",
          przyklad: "$2{,}5$ km to $2500$ m. A $3400$ g to $3{,}4$ kg. Dalej: $1$ m $20$ cm $= 120$ cm.",
          uwaga: "Nie myl $1$ m $5$ cm z $1{,}5$ m. Pięć centymetrów to $0{,}05$ m, więc $1$ m $5$ cm $= 1{,}05$ m.",
        },
        {
          nazwa: "Zamiana jednostek",
          slownie: "Gdy zamieniasz na mniejszą jednostkę, liczba wychodzi większa, więc mnożymy. Gdy zamieniasz na większą jednostkę, liczba wychodzi mniejsza, więc dzielimy.",
          tex: "3{,}2\\text{ kg}=3200\\text{ g}",
          przyklad: "$450$ cm na metry: metr jest większą jednostką, więc dzielimy przez $100$. Wychodzi $4{,}5$ m. Mnożenie i dzielenie przez $10$, $100$ i $1000$ to przesuwanie przecinka.",
          uwaga: "Najpierw pomyśl: czy liczba ma wyjść większa, czy mniejsza? Jeśli $2$ kg zamieniasz na gramy, nie może wyjść $0{,}002$.",
          rysunek: RYS_SCHEMAT_JEDNOSTEK,
        },
        {
          nazwa: "Dwie jednostki w jednym zapisie",
          slownie: "Czasem długość albo masę zapisujemy dwiema jednostkami, na przykład $3$ km $40$ m. Zamień większą jednostkę na mniejszą i dodaj resztę.",
          przyklad: "$3$ km $40$ m: $3$ km to $3000$ m, więc $3000 + 40 = 3040$ m. Dalej: $1$ m $5$ cm $= 100 + 5 = 105$ cm.",
          uwaga: "$3$ km $40$ m to nie $340$ m. W kilometrze jest $1000$ m, więc $40$ m to tylko $0{,}04$ km.",
        },
        {
          nazwa: "Pieniądze i reszta",
          slownie: "Złoty ma $100$ groszy. Ceny zapisujemy z dwoma miejscami po przecinku. Reszta to pieniądze, które oddaje sprzedawca. Liczymy ją tak: zapłata minus cena zakupów.",
          tex: "1\\text{ zł}=100\\text{ gr}\\qquad \\text{reszta}=\\text{zapłata}-\\text{cena}",
          przyklad: "$3$ bułki po $0{,}80$ zł kosztują $3 \\cdot 0{,}80 = 2{,}40$ zł. Płacę $5$ zł, więc reszta to $5 - 2{,}40 = 2{,}60$ zł.",
          uwaga: "$4{,}5$ zł to $4$ zł $50$ gr, a nie $4$ zł $5$ gr. Pięć groszy to $0{,}05$ zł.",
        },
        {
          nazwa: "Cena i ilość towaru",
          slownie: "Gdy znasz cenę jednego kilograma, to cenę kilku kilogramów liczysz mnożeniem. Żeby porównać dwa sklepy, policz, ile kosztuje taka sama ilość towaru, na przykład $1$ kg.",
          tex: "\\text{koszt}=\\text{ilość}\\cdot\\text{cena}",
          przyklad: "$2{,}5$ kg jabłek po $4$ zł za kilogram kosztuje $2{,}5 \\cdot 4 = 10$ zł. Dalej: $2$ kg za $9$ zł to $4{,}50$ zł za $1$ kg, więc taniej niż $5$ zł za $1$ kg.",
          uwaga: "Nie porównuj cen paczek o różnej masie. Najpierw policz cenę $1$ kg (albo $100$ g) w obu sklepach.",
        },
      ],
      jak: [
        "Sprawdź, w jakich jednostkach są dane i w jakich ma być wynik.",
        "Zamieniając jednostki, mnóż (na mniejszą jednostkę) albo dziel (na większą) przez $10$, $100$ lub $1000$.",
        "Przy zakupach policz najpierw cenę wszystkich towarów, a potem reszta $=$ zapłata $-$ cena.",
        "Porównując sklepy, policz cenę tej samej ilości, np. $1$ kg.",
      ],
      zadania: [
        {
          nr: "15",
          tresc: "Ile gramów to $2{,}35$ kg? **Wybierz właściwą odpowiedź.**",
          opcje: ["$235$ g", "$23\\,500$ g", "$2035$ g", "$2350$ g"],
          poprawna: 3,
        },
        {
          nr: "16",
          tresc: "Ola kupiła $3$ bułki po $0{,}90$ zł i sok za $3{,}40$ zł. Zapłaciła $10$ zł. Ile zł reszty dostała? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}90$ zł", "$5{,}70$ zł", "$6{,}10$ zł", "$7{,}30$ zł"],
          poprawna: 0,
        },
        {
          nr: "17",
          tresc: "Mama kupiła $2{,}5$ kg jabłek po $4{,}80$ zł za kilogram. Ile zapłaciła? **Wybierz właściwą odpowiedź.**",
          opcje: ["$7{,}30$ zł", "$12$ zł", "$120$ zł", "$1{,}92$ zł"],
          poprawna: 1,
        },
        {
          nr: "18",
          tresc: "Która długość jest równa $3$ km $40$ m? **Wybierz właściwą odpowiedź.**",
          opcje: ["$340$ m", "$3400$ m", "$3040$ m", "$3{,}4$ km"],
          poprawna: 2,
        },
        {
          nr: "19",
          tresc: "Ile centymetrów to $1$ m $5$ cm? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$ cm", "$150$ cm", "$1005$ cm", "$105$ cm"],
          poprawna: 3,
        },
        {
          nr: "20",
          tresc: "Za $3$ kg ziemniaków zapłacono $13{,}50$ zł. Ile kosztuje $1$ kg tych ziemniaków? **Wybierz właściwą odpowiedź.**",
          opcje: ["$40{,}50$ zł", "$10{,}50$ zł", "$4{,}50$ zł", "$0{,}22$ zł"],
          poprawna: 2,
        },
        {
          nr: "21",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$4500$ g $= 4{,}5$ kg", litery: "PF", poprawna: 0 },
            { tekst: "$0{,}6$ m $= 6$ cm", litery: "PF", poprawna: 1 },
            { tekst: "$7$ zł $5$ gr $= 7{,}50$ zł", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "22",
          punkty: 2,
          tresc: "W sklepie A paczka sera o masie $250$ g kosztuje $6$ zł. W sklepie B paczka sera o masie $0{,}5$ kg kosztuje $11{,}50$ zł. W którym sklepie ser jest tańszy? Policz, ile kosztuje $1$ kg sera w każdym sklepie. **Zapisz obliczenia.**",
          rozwiazanie: "W sklepie A: $1$ kg to $1000$ g, czyli $4$ paczki po $250$ g, bo $4 \\cdot 250 = 1000$. Cena: $4 \\cdot 6 = 24$ zł za $1$ kg.\n\nW sklepie B: $1$ kg to $2$ paczki po $0{,}5$ kg. Cena: $2 \\cdot 11{,}50 = 23$ zł za $1$ kg.\n\nPorównujemy: $23 < 24$.\n\nOdpowiedź: Taniej jest w sklepie B ($23$ zł za $1$ kg, a w sklepie A $24$ zł).",
        },
        {
          nr: "23",
          punkty: 2,
          tresc: "Droga do szkoły ma $1$ km $250$ m. Ola idzie nią rano do szkoły i po lekcjach z powrotem. Ile kilometrów Ola przejdzie w ciągu $5$ dni nauki? **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy na metry: $1$ km $250$ m $= 1000 + 250 = 1250$ m.\n\nW jednym dniu Ola idzie tam i z powrotem: $2 \\cdot 1250 = 2500$ m.\n\nW $5$ dni: $5 \\cdot 2500 = 12\\,500$ m.\n\nZamieniamy na kilometry (dzielimy przez $1000$): $12\\,500$ m $= 12{,}5$ km.\n\nOdpowiedź: Ola przejdzie $12{,}5$ km.",
        },
        {
          nr: "24",
          punkty: 2,
          tresc: "Kuba kupił $3$ bułki po $90$ gr i butelkę wody za $3{,}50$ zł. Zapłacił banknotem $10$ zł. Ile groszy reszty dostał? **Zapisz obliczenia.**",
          rozwiazanie: "Bułki kosztują: $3 \\cdot 90 = 270$ gr.\n\nWoda: $3{,}50$ zł $= 350$ gr.\n\nRazem: $270 + 350 = 620$ gr.\n\nBanknot $10$ zł to $1000$ gr. Reszta: $1000 - 620 = 380$ gr.\n\nOdpowiedź: Kuba dostał $380$ gr reszty, czyli $3{,}80$ zł.",
        },
      ],
      generatory: [
        {
          id: "zamiana-jednostek",
          nazwa: "Zamiana jednostek",
          opis: "Zamień długość, masę, czas albo pieniądze na inną jednostkę.",
          generuj(r) {
            const TYPY = [
              { a: "kg", b: "g", f: 1000, nazA: "kilogramy", nazB: "gramy", dec: 2 },
              { a: "m", b: "cm", f: 100, nazA: "metry", nazB: "centymetry", dec: 2 },
              { a: "km", b: "m", f: 1000, nazA: "kilometry", nazB: "metry", dec: 2 },
              { a: "t", b: "kg", f: 1000, nazA: "tony", nazB: "kilogramy", dec: 2 },
              { a: "cm", b: "mm", f: 10, nazA: "centymetry", nazB: "milimetry", dec: 1 },
              { a: "zł", b: "gr", f: 100, nazA: "złote", nazB: "grosze", dec: 2 },
              { a: "h", b: "min", f: 60, nazA: "godziny", nazB: "minuty", dec: 0 },
            ];
            const t = r.pick(TYPY);
            const wDol = r.chance(0.55);
            let zrodlo, wynik;
            if (t.a === "h") {
              if (wDol) {
                zrodlo = q(r.intBez(1, 19, 4), 4);
                wynik = zrodlo.mul(60);
              } else {
                wynik = q(15 * r.int(1, 40), 60);
                zrodlo = wynik.mul(60);
              }
            } else if (wDol) {
              const n = r.intBez(11, t.dec === 1 ? 199 : 999, 10 ** t.dec);
              zrodlo = q(n, 10 ** t.dec);
              wynik = zrodlo.mul(t.f);
            } else {
              zrodlo = q(r.int(15, 9999));
              wynik = zrodlo.div(t.f);
            }
            const z = wDol ? t.a : t.b, doJ = wDol ? t.b : t.a;
            const nazDo = wDol ? t.nazB : t.nazA;
            const kroki = [];
            if (t.a === "h") {
              kroki.push(`W jednej godzinie jest $60$ minut: $1$ h $= 60$ min.`);
              kroki.push(wDol ? `Zamieniamy na mniejszą jednostkę (minuty), więc mnożymy: $${zap(zrodlo)} \\cdot 60 = ${zap(wynik)}$.` : `Zamieniamy na większą jednostkę (godziny), więc dzielimy: $${zap(zrodlo)} : 60 = ${zap(wynik)}$.`);
            } else {
              kroki.push(`Wiemy, że $1$ ${t.a} $= ${t.f}$ ${t.b}.`);
              const zera = String(t.f).length - 1;
              kroki.push(wDol ? `Zamieniamy na mniejszą jednostkę (${t.b}), więc mnożymy przez $${t.f}$. Przecinek przesuwamy o ${zera} ${mn(zera, "miejsce", "miejsca", "miejsc")} w prawo: $${zap(zrodlo)} \\cdot ${t.f} = ${zap(wynik)}$.` : `Zamieniamy na większą jednostkę (${t.a}), więc dzielimy przez $${t.f}$. Przecinek przesuwamy o ${zera} ${mn(zera, "miejsce", "miejsca", "miejsc")} w lewo: $${zap(zrodlo)} : ${t.f} = ${zap(wynik)}$.`);
            }
            const tz = zap;
            return {
              tresc: `Zamień $${tz(zrodlo)}$ ${z} na ${nazDo}. Ile to ${doJ}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Wynik w ${doJ}` }],
              odpowiedz: { w: wynik },
              wynik: `$${tz(wynik)}$ ${doJ}`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "zakupy-reszta",
          nazwa: "Zakupy i reszta",
          opis: "Policz, ile reszty dostaniemy po zakupach: kilka sztuk po tej samej cenie albo towar na wagę.",
          generuj(r) {
            const [imie, kupil, zaplacil] = r.pick(IMIONA);
            if (r.chance(0.5)) {
              const TOW = [
                { f: ["zeszyt", "zeszyty", "zeszytów"], lo: 40, hi: 160 }, { f: ["długopis", "długopisy", "długopisów"], lo: 30, hi: 100 },
                { f: ["bułka", "bułki", "bułek"], lo: 14, hi: 30 }, { f: ["batonik", "batoniki", "batoników"], lo: 40, hi: 80 },
                { f: ["naklejka", "naklejki", "naklejek"], lo: 20, hi: 60 },
              ];
              const tow1 = r.pick(TOW);
              const [t1, t2, t5] = tow1.f;
              const k = r.int(2, 5);
              const cena = q(5 * r.int(tow1.lo, tow1.hi), 100);
              const inna = q(5 * r.int(60, 120), 100);
              const razem = cena.mul(k).add(inna);
              const banknoty = [10, 20, 50, 100].filter((b) => b > razem.n / razem.d);
              const b = r.chance(0.6) ? banknoty[0] : banknoty[Math.min(1, banknoty.length - 1)];
              const reszta = q(b).sub(razem);
              return {
                tresc: `${imie} ${kupil} $${k}$ ${mn(k, t1, t2, t5)} po $${zl(cena)}$ zł oraz sok za $${zl(inna)}$ zł. ${imie} ${zaplacil} banknotem $${b}$ zł. Ile złotych reszty ${imie === "Kuba" || imie === "Tomek" ? "dostał" : "dostała"}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Reszta w złotych" }],
                odpowiedz: { w: reszta },
                wynik: `$${zl(reszta)}$ zł`,
                rozwiazanie: [
                  `Za ${k} ${mn(k, t1, t2, t5)} płacimy: $${k} \\cdot ${zl(cena)} = ${zl(cena.mul(k))}$ zł.`,
                  `Razem z sokiem: $${zl(cena.mul(k))} + ${zl(inna)} = ${zl(razem)}$ zł.`,
                  `Reszta to zapłata minus cena: $${b} - ${zl(razem)} = ${zl(reszta)}$ zł.`,
                ],
              };
            }
            const tow = r.pick(["jabłek", "marchewki", "pomarańczy", "ziemniaków", "gruszek"]);
            const kg = q(r.pick([1, 3, 4, 5, 7, 9]), 2);
            const cena = q(r.int(30, 90), 10);
            const razem = kg.mul(cena);
            const banknoty = [10, 20, 50, 100].filter((b) => b > razem.n / razem.d);
            const b = banknoty[r.int(0, Math.min(1, banknoty.length - 1))];
            const reszta = q(b).sub(razem);
            return {
              tresc: `${imie} ${kupil} $${zap(kg)}$ kg ${tow} po $${zl(cena)}$ zł za kilogram i ${zaplacil} banknotem $${b}$ zł. Ile złotych reszty ${imie === "Kuba" || imie === "Tomek" ? "dostał" : "dostała"}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Reszta w złotych" }],
              odpowiedz: { w: reszta },
              wynik: `$${zl(reszta)}$ zł`,
              rozwiazanie: [
                `Cena zakupów to masa razy cena $1$ kg: $${zap(kg)} \\cdot ${zl(cena)} = ${zl(razem)}$ zł.`,
                `Reszta to zapłata minus cena: $${b} - ${zl(razem)} = ${zl(reszta)}$ zł.`,
              ],
            };
          },
        },
        {
          id: "dwie-jednostki",
          nazwa: "Dwie jednostki w jednym zapisie",
          opis: "Zamień zapis z dwiema jednostkami (np. 3 km 40 m) na jedną, mniejszą jednostkę.",
          generuj(r) {
            const TYPY = [
              { wiel: "km", mal: "m", f: 1000, naz: "metrów", bMax: 9, male: [5, 20, 40, 50, 75, 120, 250, 305, 450, 600, 900] },
              { wiel: "m", mal: "cm", f: 100, naz: "centymetrów", bMax: 4, male: [5, 8, 15, 20, 35, 40, 60, 75, 90] },
              { wiel: "kg", mal: "g", f: 1000, naz: "gramów", bMax: 5, male: [5, 20, 50, 75, 120, 250, 400, 500, 800] },
              { wiel: "zł", mal: "gr", f: 100, naz: "groszy", bMax: 40, male: [5, 10, 20, 25, 40, 50, 60, 75, 90, 99] },
            ];
            const t = r.pick(TYPY);
            const b = r.int(1, t.bMax), s = r.pick(t.male);
            const w = b * t.f + s;
            return {
              tresc: `Ile ${t.naz} to $${b}$ ${t.wiel} $${s}$ ${t.mal}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Wynik w ${t.mal}` }],
              odpowiedz: { w },
              wynik: `$${w}$ ${t.mal}`,
              rozwiazanie: [
                b === 1 ? `$1$ ${t.wiel} to $${t.f}$ ${t.mal}.` : `$1$ ${t.wiel} to $${t.f}$ ${t.mal}, więc $${b}$ ${t.wiel} to $${b} \\cdot ${t.f} = ${b * t.f}$ ${t.mal}.`,
                `Dodajemy resztę: $${b * t.f} + ${s} = ${w}$ ${t.mal}.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "srednia",
      nazwa: "Średnia arytmetyczna",
      sciaga: [
        {
          nazwa: "Średnia arytmetyczna",
          slownie: "Dodaj wszystkie liczby i podziel sumę przez to, ile ich jest. Średnia to taka liczba, jaką miałby każdy, gdyby wszystko podzielić po równo.",
          tex: "\\text{średnia}=\\frac{\\text{suma liczb}}{\\text{ile jest liczb}}",
          przyklad: "Oceny: $3$, $4$, $5$, $4$. Suma: $3 + 4 + 5 + 4 = 16$. Liczb jest $4$, więc średnia to $16 : 4 = 4$.",
          uwaga: "Dziel przez to, ile jest liczb, a nie przez największą liczbę. Zero też jest liczbą, więc liczy się do średniej.",
        },
        {
          nazwa: "Dzielenie po równo",
          slownie: "Średnia pokazuje, ile dostanie każdy, gdy wszystko połączymy i podzielimy po równo. Średnia nie jest mniejsza od najmniejszej liczby ani większa od największej.",
          przyklad: "W trzech koszykach jest $4$, $6$ i $8$ jabłek. Razem $18$ jabłek. Po równo to $18 : 3 = 6$ jabłek w koszyku. Średnia $6$ leży między $4$ a $8$.",
          uwaga: "Średnia nie musi być liczbą z listy. Średnia z liczb $3$ i $4$ to $3{,}5$.",
          rysunek: RYS_SLUPKI,
        },
        {
          nazwa: "Średnia ocen",
          slownie: "Średnią ocen liczysz tak samo: dodajesz wszystkie oceny i dzielisz przez to, ile ich jest. Oceny w szkole to $1$, $2$, $3$, $4$, $5$ i $6$.",
          przyklad: "Oceny z kartkówek: $6$, $4$, $5$, $3$. Suma: $6 + 4 + 5 + 3 = 18$. Ocen jest $4$, więc średnia to $18 : 4 = 4{,}5$.",
          uwaga: "Średnia to nie ocena, która pojawiła się najczęściej, ani ta ze środka. Dodaj wszystkie oceny i podziel.",
        },
        {
          nazwa: "Średnia z ułamków dziesiętnych",
          slownie: "Liczymy tak samo: dodajemy i dzielimy. Średnia z dwóch liczb leży dokładnie w połowie między nimi.",
          tex: "\\frac{12{,}4+12{,}6}{2}=\\frac{25}{2}=12{,}5",
          przyklad: "Czasy biegu: $12{,}4$ s i $12{,}6$ s. Suma to $25$, a średnia $25 : 2 = 12{,}5$ s.",
          uwaga: "Pilnuj przecinka przy dodawaniu: przecinek pod przecinkiem. Wynik dzielenia też może mieć przecinek.",
        },
        {
          nazwa: "Brakująca liczba",
          slownie: "Gdy znasz średnią i to, ile jest liczb, policz sumę: średnia razy liczba liczb. Od sumy odejmij liczby, które już znasz. Zostanie ta brakująca.",
          tex: "\\text{suma}=\\text{średnia}\\cdot\\text{ile jest liczb}",
          przyklad: "Cztery sprawdziany mają dać średnią $5$. Suma ma być $4 \\cdot 5 = 20$. Trzy oceny to $4$, $5$ i $6$, razem $15$. Czwarta to $20 - 15 = 5$.",
          uwaga: "Nie dodawaj średniej do znanych liczb. Najpierw policz, jaka ma być cała suma.",
        },
      ],
      jak: [
        "Dodaj wszystkie liczby.",
        "Policz, ile jest liczb. Zero też liczysz.",
        "Podziel sumę przez to, ile jest liczb.",
        "Gdy brakuje jednej liczby: suma $=$ średnia $\\cdot$ ile jest liczb. Potem odejmij znane liczby.",
      ],
      zadania: [
        {
          nr: "25",
          tresc: "Jaka jest średnia arytmetyczna liczb $6$, $9$, $4$ i $5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$24$", "$8$", "$6$", "$5$"],
          poprawna: 2,
        },
        {
          nr: "26",
          tresc: "Przez cztery dni temperatura w południe wynosiła $12$°C, $15$°C, $14$°C i $11$°C. Jaka była średnia temperatura w południe? **Wybierz właściwą odpowiedź.**",
          opcje: ["$13$°C", "$52$°C", "$12{,}5$°C", "$14$°C"],
          poprawna: 0,
        },
        {
          nr: "27",
          tresc: "Jaka jest średnia arytmetyczna liczb $2{,}4$ i $3{,}6$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$1{,}2$", "$3{,}2$", "$3$"],
          poprawna: 3,
        },
        {
          nr: "28",
          tresc: "Średni wiek trójki rodzeństwa to $10$ lat. Dwoje dzieci ma $8$ i $9$ lat. Ile lat ma trzecie dziecko? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$ lat", "$13$ lat", "$12$ lat", "$17$ lat"],
          poprawna: 1,
        },
        {
          nr: "29",
          tresc: "Marta dostała z matematyki oceny: $5$, $3$, $4$, $4$, $2$ i $6$. Jaka jest średnia jej ocen? **Wybierz właściwą odpowiedź.**",
          opcje: ["$24$", "$4$", "$6$", "$3{,}5$"],
          poprawna: 1,
        },
        {
          nr: "30",
          tresc: "Średnia z trzech sprawdzianów wynosi $7$ punktów. Ile wynosi suma punktów ze wszystkich trzech sprawdzianów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$21$", "$10$", "$7$", "$4$"],
          poprawna: 0,
        },
        {
          nr: "31",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Średnia arytmetyczna liczb $2$ i $5$ to $3{,}5$.", litery: "PF", poprawna: 0 },
            { tekst: "Średnia arytmetyczna liczb $4$, $4$ i $4$ to $12$.", litery: "PF", poprawna: 1 },
            { tekst: "Średnia z kilku liczb może być większa od największej z nich.", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "32",
          punkty: 3,
          tresc: "W pięciu konkursach Ewa zdobyła $18$, $21$, $20$, $19$ i $22$ punkty. Jaka jest średnia liczba jej punktów? Ile punktów musi zdobyć w szóstym konkursie, żeby średnia z sześciu konkursów wyniosła $21$? **Zapisz obliczenia.**",
          rozwiazanie: "Suma punktów z pięciu konkursów: $18 + 21 + 20 + 19 + 22 = 100$.\n\nŚrednia: $100 : 5 = 20$.\n\nŚrednia z sześciu konkursów ma być $21$, więc suma ma być $6 \\cdot 21 = 126$.\n\nW szóstym konkursie potrzeba: $126 - 100 = 26$ punktów.\n\nOdpowiedź: Średnia z pięciu konkursów to $20$ punktów. W szóstym konkursie Ewa musi zdobyć $26$ punktów.",
        },
        {
          nr: "33",
          punkty: 2,
          tresc: "Trzy plecaki ważą $4{,}2$ kg, $5{,}1$ kg i $4{,}8$ kg. Jaka jest średnia masa plecaka? O ile kilogramów najcięższy plecak jest cięższy od tej średniej? **Zapisz obliczenia.**",
          rozwiazanie: "Suma mas: $4{,}2 + 5{,}1 + 4{,}8 = 14{,}1$ kg.\n\nŚrednia: $14{,}1 : 3 = 4{,}7$ kg.\n\nNajcięższy plecak waży $5{,}1$ kg, więc różnica to $5{,}1 - 4{,}7 = 0{,}4$ kg.\n\nOdpowiedź: Średnia masa to $4{,}7$ kg. Najcięższy plecak jest cięższy od średniej o $0{,}4$ kg.",
        },
        {
          nr: "34",
          punkty: 2,
          tresc: "Ania ma z matematyki oceny: $4$, $5$, $3$, $4$ i $5$. Jaka jest średnia jej ocen? Jaką ocenę musi dostać następnym razem, żeby średnia z sześciu ocen wyniosła $4{,}5$? **Zapisz obliczenia.**",
          rozwiazanie: "Suma pięciu ocen: $4 + 5 + 3 + 4 + 5 = 21$.\n\nŚrednia: $21 : 5 = 4{,}2$.\n\nŚrednia z sześciu ocen ma być $4{,}5$, więc suma ma być $6 \\cdot 4{,}5 = 27$.\n\nSzósta ocena: $27 - 21 = 6$.\n\nOdpowiedź: Średnia pięciu ocen to $4{,}2$. Ania musi dostać szóstkę.",
        },
      ],
      generatory: [
        {
          id: "srednia-liczb",
          nazwa: "Średnia liczb",
          opis: "Policz średnią arytmetyczną kilku liczb (czasem z ułamkami dziesiętnymi).",
          generuj(r) {
            if (r.chance(0.35)) {
              const c = r.pick([2, 3, 4, 4, 5]);
              let n;
              for (;;) {
                n = Array.from({ length: c }, () => r.int(100, 190));
                const s = n.reduce((a, b) => a + b, 0);
                if ((s * 10) % c === 0) break;
              }
              const s = n.reduce((a, b) => a + b, 0);
              const sr = q(s, 10 * c);
              const lista = n.map((x) => `$${zap(q(x, 10))}$ s`).join(", ");
              return {
                tresc: `W biegu na krótkim dystansie zawodnik uzyskał w ${c} próbach czasy: ${lista}. Jaki był jego średni czas w sekundach?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Średni czas w sekundach" }],
                odpowiedz: { w: sr },
                wynik: `$${zap(sr)}$ s`,
                rozwiazanie: [
                  `Dodajemy czasy (przecinek pod przecinkiem): $${n.map((x) => zap(q(x, 10))).join(" + ")} = ${zap(q(s, 10))}$.`,
                  `Prób było ${c}, więc dzielimy: $${zap(q(s, 10))} : ${c} = ${zap(sr)}$.`,
                ],
              };
            }
            const KONTEKST = [
              { lo: 2, hi: 6, tresc: (c, l) => `Z ${c} sprawdzianów Ania dostała oceny: ${l}. Jaka jest średnia jej ocen?`, jedn: "" },
              { lo: 5, hi: 30, tresc: (c, l) => `W ${c} meczach koszykarz rzucił kolejno punkty: ${l}. Ile punktów rzucał średnio w jednym meczu?`, jedn: "" },
              { lo: 5, hi: 40, tresc: (c, l) => `Kuba przez ${c} dni czytał książkę. Kolejno czytał (w minutach): ${l}. Ile minut czytał średnio dziennie?`, jedn: "" },
              { lo: 4, hi: 25, tresc: (c, l) => `W ${c} kolejnych dniach w południe temperatura wynosiła (w °C): ${l}. Jaka była średnia temperatura w południe?`, jedn: "" },
            ];
            const k = r.pick(KONTEKST);
            const c = r.pick([3, 4, 4, 5]);
            let n;
            for (;;) {
              n = Array.from({ length: c }, () => r.int(k.lo, k.hi));
              const s = n.reduce((a, b) => a + b, 0);
              if (c !== 3 || s % 3 === 0) break;
            }
            const s = n.reduce((a, b) => a + b, 0);
            const sr = q(s, c);
            return {
              tresc: k.tresc(c, n.map((x) => `$${x}$`).join(", ")),
              pola: [{ id: "w", typ: "liczba", etykieta: "Średnia" }],
              odpowiedz: { w: sr },
              wynik: `$${zap(sr)}$`,
              rozwiazanie: [
                `Dodajemy wszystkie liczby: $${n.join(" + ")} = ${s}$.`,
                `Liczb jest ${c}, więc dzielimy sumę przez ${c}: $${s} : ${c} = ${zap(sr)}$.`,
              ],
            };
          },
        },
        {
          id: "brakujaca-liczba",
          nazwa: "Brakująca liczba",
          opis: "Znamy średnią i kilka liczb. Znajdź ostatnią liczbę.",
          generuj(r) {
            const c = r.pick([3, 4, 4, 5]);
            const polowa = c === 4 && r.chance(0.35);
            const srednia = polowa ? q(2 * r.int(3, 9) + 1, 2) : q(r.int(3, 12));
            const suma = srednia.mul(c);
            let znane, x;
            for (;;) {
              znane = Array.from({ length: c - 1 }, () => Math.max(1, Math.round(srednia.n / srednia.d) + r.int(-3, 3)));
              x = suma.n / suma.d - znane.reduce((a, b) => a + b, 0);
              if (x >= 1 && x <= 2 * Math.round(srednia.n / srednia.d) + 4) break;
            }
            const tresc = r.pick([
              `Ala zagrała ${lw(c, "rundę", "rundy", "rund")} w grze planszowej. W pierwszych ${c - 1} ${mn(c - 1, "rundzie", "rundach", "rundach")} zdobyła kolejno (w punktach): ${znane.map((v) => `$${v}$`).join(", ")}. Ile punktów musi zdobyć w ostatniej rundzie, żeby średnia z ${c} rund wyniosła $${zap(srednia)}$?`,
              `Z ${c - 1} sprawdzianów Tomek ma wyniki (w punktach): ${znane.map((v) => `$${v}$`).join(", ")}. Ile punktów musi dostać z ostatniego sprawdzianu, żeby średnia z ${c} sprawdzianów wyniosła $${zap(srednia)}$?`,
            ]);
            const sz = znane.reduce((a, b) => a + b, 0);
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Brakująca liczba punktów" }],
              odpowiedz: { w: x },
              wynik: `$${x}$`,
              rozwiazanie: [
                `Cała suma ma być równa średniej razy liczba liczb: $${zap(srednia)} \\cdot ${c} = ${zap(suma)}$.`,
                `Znane liczby dają razem: $${znane.join(" + ")} = ${sz}$.`,
                `Brakująca liczba to: $${zap(suma)} - ${sz} = ${x}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "liczby-ujemne",
      nazwa: "Liczby dodatnie i ujemne",
      sciaga: [
        {
          nazwa: "Liczby dodatnie i ujemne",
          slownie: "Na termometrze temperatura powyżej zera to liczba dodatnia, a poniżej zera to liczba ujemna. Liczby ujemne mają przed sobą minus. Zero nie jest ani dodatnie, ani ujemne.",
          tex: "-5<0<3",
          przyklad: "$-3$°C to trzy stopnie poniżej zera. Piętro $-2$ to drugi poziom garażu pod ziemią. Dług $15$ zł można zapisać jako $-15$ zł.",
          uwaga: "$-3$ i $3$ to dwie różne liczby. Minus mówi, że liczba leży po drugiej stronie zera.",
          rysunek: RYS_TERMOMETR,
        },
        {
          nazwa: "Oś liczbowa",
          slownie: "Na osi liczbowej liczby dodatnie leżą na prawo od zera, a ujemne na lewo. Im dalej w prawo, tym liczba jest większa.",
          tex: "\\ldots<-2<-1<0<1<2<\\ldots",
          przyklad: "Liczba $-3$ leży na lewo od zera, w odległości $3$ kroków. Liczba $4$ leży na prawo od zera, w odległości $4$ kroków.",
          uwaga: "Ujemne liczby rosną w prawo, ku zeru: $-5$ jest bliżej zera niż $-8$.",
          rysunek: RYS_OS,
        },
        {
          nazwa: "Porównywanie liczb",
          slownie: "Każda liczba ujemna jest mniejsza od zera, a zero jest mniejsze od każdej dodatniej. Z dwóch liczb ujemnych większa jest ta, która leży bliżej zera.",
          tex: "-8<-2\\qquad -1<0\\qquad -3<4",
          przyklad: "$-2 > -7$, bo temperatura $-2$°C jest cieplejsza niż $-7$°C. Dalej: $-0{,}5 > -0{,}8$, bo $-0{,}5$ jest bliżej zera.",
          uwaga: "$-9$ nie jest większe od $-2$ tylko dlatego, że $9 > 2$. Bliżej zera jest $-2$, więc $-2 > -9$.",
        },
        {
          nazwa: "Liczby przeciwne i całkowite",
          slownie: "Liczby przeciwne leżą w takiej samej odległości od zera, ale po różnych stronach. Liczby całkowite to liczby naturalne, zero i liczby przeciwne do naturalnych: $\\ldots, -2, -1, 0, 1, 2, \\ldots$",
          tex: "7\\text{ i }-7\\qquad -4\\text{ i }4",
          przyklad: "Przeciwna do $7$ to $-7$. Przeciwna do $-4$ to $4$. Przeciwna do $0$ to $0$. Liczba $-2{,}5$ nie jest całkowita, bo leży między $-3$ a $-2$.",
          uwaga: "Liczba przeciwna nie musi być ujemna. Przeciwna do $-4$ to $4$, czyli liczba dodatnia.",
        },
        {
          nazwa: "Piętra i winda",
          slownie: "Piętra pod ziemią (garaż, piwnica) oznaczamy liczbami ujemnymi: $-1$, $-2$. Parter to $0$. Piętra nad ziemią to $1$, $2$, $3$ i dalej.",
          przyklad: "Winda jedzie z piętra $-2$ na piętro $1$. Do parteru są $2$ piętra, a stamtąd jeszcze $1$ piętro w górę. Razem $2 + 1 = 3$ piętra.",
          uwaga: "Piętro $-2$ jest niżej niż piętro $-1$. Im większy minus, tym głębiej pod ziemią.",
        },
      ],
      jak: [
        "Wyobraź sobie termometr albo oś liczbową. Liczba ujemna jest po lewej stronie zera.",
        "Porównując, szukaj liczby bardziej na prawo. Ta jest większa. Ujemne bliżej zera są większe.",
        "Liczbę przeciwną dostajesz, zmieniając znak liczby. To tak, jakbyś odbił liczbę przez zero.",
        "Zadanie o piętrach lub temperaturach: narysuj małą oś albo termometr i zaznacz punkty.",
      ],
      zadania: [
        {
          nr: "35",
          tresc: "Rano zmierzono temperaturę: w Zakopanem $-6$°C, w Gdańsku $-2$°C, w Poznaniu $0$°C, w Krakowie $1$°C. Gdzie było najzimniej? **Wybierz właściwą odpowiedź.**",
          opcje: ["w Gdańsku", "w Poznaniu", "w Zakopanem", "w Krakowie"],
          poprawna: 2,
        },
        {
          nr: "36",
          tresc: "Jaka liczba jest przeciwna do liczby $-8$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-8$", "$0$", "$-16$", "$8$"],
          poprawna: 3,
        },
        {
          nr: "37",
          tresc: "Która nierówność jest prawdziwa? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-7<-4$", "$-3>-1$", "$-5<-8$", "$0<-1$"],
          poprawna: 0,
        },
        {
          nr: "38",
          tresc: "Ile liczb całkowitych leży na osi liczbowej między $-3$ a $2$ (bez tych dwóch liczb)? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$4$", "$5$", "$6$"],
          poprawna: 1,
        },
        {
          nr: "39",
          tresc: "Która z tych temperatur jest niższa niż $-6$°C? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-4$°C", "$0$°C", "$-9$°C", "$-6$°C"],
          poprawna: 2,
        },
        {
          nr: "40",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$-0{,}5 < -0{,}8$", litery: "PF", poprawna: 1 },
            { tekst: "Liczba przeciwna do $-2{,}5$ to $2{,}5$.", litery: "PF", poprawna: 0 },
            { tekst: "Zero jest liczbą dodatnią.", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "41",
          punkty: 2,
          tresc: "Rano w sześciu miastach było: $-3$°C, $2$°C, $-7$°C, $0$°C, $-1$°C i $5$°C. Ustaw te temperatury od najniższej do najwyższej. W ilu miastach było poniżej zera? **Zapisz obliczenia.**",
          rozwiazanie: "Ujemne temperatury to $-3$, $-7$ i $-1$. Z ujemnych najmniejsza jest ta, która jest najdalej od zera: $-7 < -3 < -1$.\n\nPotem zero, a potem dodatnie: $0 < 2 < 5$.\n\nUstawiamy wszystkie: $-7 < -3 < -1 < 0 < 2 < 5$.\n\nPoniżej zera były $3$ temperatury.\n\nOdpowiedź: Od najniższej: $-7$°C, $-3$°C, $-1$°C, $0$°C, $2$°C, $5$°C. Poniżej zera było w $3$ miastach.",
        },
        {
          nr: "42",
          punkty: 2,
          tresc: "Winda w centrum handlowym jeździ między piętrami od $-3$ do $4$. Piętra $-3$, $-2$ i $-1$ to parkingi pod ziemią, a $0$ to parter. Ile pięter jest pod ziemią? Ile pięter jest nad parterem? Na ilu różnych piętrach może zatrzymać się winda? **Zapisz obliczenia.**",
          rozwiazanie: "Pod ziemią są piętra $-3$, $-2$ i $-1$, czyli $3$ piętra.\n\nNad parterem są piętra $1$, $2$, $3$ i $4$, czyli $4$ piętra.\n\nWinda zatrzymuje się na wszystkich piętrach od $-3$ do $4$: $3$ pod ziemią, parter i $4$ nad ziemią. Razem $3 + 1 + 4 = 8$.\n\nOdpowiedź: Pod ziemią są $3$ piętra, nad parterem $4$ piętra, a winda może się zatrzymać na $8$ piętrach.",
        },
      ],
      generatory: [
        {
          id: "liczba-przeciwna",
          nazwa: "Liczba przeciwna",
          opis: "Podaj liczbę przeciwną do podanej liczby (całkowitej albo z ułamkiem dziesiętnym).",
          generuj(r) {
            const dz = r.chance(0.35);
            const x = dz ? q(r.int(1, 99) * (r.chance(0.5) ? 1 : -1), 10) : q(r.int(1, 60) * r.znak());
            const odp = x.neg();
            const tresc = r.pick([
              `Podaj liczbę przeciwną do liczby $${zap(x)}$.`,
              `Jaka liczba leży w tej samej odległości od zera co $${zap(x)}$, ale po drugiej stronie zera?`,
              `Wpisz liczbę przeciwną do $${zap(x)}$.`,
            ]);
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba przeciwna" }],
              odpowiedz: { w: odp },
              wynik: `$${zap(odp)}$`,
              rozwiazanie: [
                `Liczba $${zap(x)}$ leży ${x.n < 0 ? "na lewo" : "na prawo"} od zera, w odległości $${zap(x.n < 0 ? x.neg() : x)}$.`,
                `Liczba przeciwna leży tyle samo kroków od zera, ale po drugiej stronie, czyli ${odp.n < 0 ? "na lewo" : "na prawo"}: $${zap(odp)}$.`,
              ],
            };
          },
        },
        {
          id: "porownaj-ujemne",
          nazwa: "Porównaj liczby",
          opis: "Wstaw znak $<$, $=$ lub $>$ między dwiema liczbami, z których przynajmniej jedna jest ujemna.",
          generuj(r) {
            const typ = r.int(0, 4);
            let a, b;
            if (typ === 0) {
              a = q(-r.int(1, 40));
              b = q(-r.int(1, 40));
            } else if (typ === 1) {
              a = q(-r.int(1, 30));
              b = q(r.int(0, 30));
            } else if (typ === 2) {
              const c = r.int(1, 9);
              a = q(-(c * 10 + r.int(1, 9)), 10);
              b = q(-(c * 10 + r.int(1, 9)), 10);
            } else if (typ === 3) {
              a = q(-r.int(1, 20));
              b = q(r.int(1, 20) * -10 + r.int(0, 9), 10);
            } else {
              const k = r.int(1, 25);
              a = q(-k);
              b = q(k);
            }
            if (r.chance(0.5)) [a, b] = [b, a];
            const c = a.cmp(b);
            const wyn = c < 0 ? 0 : c === 0 ? 1 : 2;
            const ZN = ["<", "=", ">"];
            const kroki = [];
            if (c === 0) {
              kroki.push(`Obie liczby leżą w tym samym miejscu osi liczbowej, więc są równe.`);
            } else if (a.n < 0 && b.n < 0) {
              const blizej = c > 0 ? a : b;
              kroki.push(`Obie liczby są ujemne. Większa jest ta, która leży bliżej zera.`);
              kroki.push(`Liczba $${zap(blizej)}$ jest bliżej zera, więc jest większa od drugiej.`);
            } else if (a.n < 0 || b.n < 0) {
              kroki.push(`Jedna liczba jest ujemna, a druga nie jest. Liczba ujemna leży na osi na lewo od zera, więc jest mniejsza.`);
            }
            kroki.push(`Zatem $${zap(a)} ${ZN[wyn]} ${zap(b)}$.`);
            return {
              tresc: r.pick([`Jaki znak ($<$, $=$ albo $>$) trzeba wstawić między $${zap(a)}$ i $${zap(b)}$?`, `Porównaj liczby $${zap(a)}$ i $${zap(b)}$. Jaki znak należy wstawić między nie?`]),
              pola: [{ id: "w", typ: "wybor", etykieta: "Znak", opcje: ["$<$", "$=$", "$>$"] }],
              odpowiedz: { w: wyn },
              wynik: `$${zap(a)} ${ZN[wyn]} ${zap(b)}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "ile-liczb-calkowitych",
          nazwa: "Ile liczb całkowitych",
          opis: "Policz liczby całkowite leżące na osi liczbowej między dwiema liczbami (bez tych dwóch liczb).",
          generuj(r) {
            const x = r.int(-9, 6);
            const y = x + r.int(2, 12);
            const lista = [];
            for (let v = x + 1; v < y; v++) lista.push(v);
            return {
              tresc: `Ile liczb całkowitych leży na osi liczbowej między $${x}$ a $${y}$ (bez tych dwóch liczb)?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba liczb" }],
              odpowiedz: { w: lista.length },
              wynik: `$${lista.length}$`,
              rozwiazanie: [
                `Wypisujemy liczby całkowite leżące między nimi: ${lista.map((v) => `$${v}$`).join(", ")}.`,
                `Nie zapominamy o zerze, jeśli leży między tymi liczbami. Razem: $${lista.length}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "dodawanie-calkowitych",
      nazwa: "Dodawanie liczb całkowitych",
      sciaga: [
        {
          nazwa: "Dodawanie na osi liczbowej",
          slownie: "Zaczynamy w miejscu pierwszej liczby. Gdy dodajemy liczbę dodatnią, idziemy w prawo. Gdy dodajemy liczbę ujemną, idziemy w lewo.",
          tex: "3+(-5)=-2",
          przyklad: "$-2 + 6$: zaczynamy w $-2$ i idziemy $6$ kroków w prawo. Dochodzimy do $4$. Dalej: $3 + (-5)$: zaczynamy w $3$ i idziemy $5$ kroków w lewo, dochodzimy do $-2$.",
          uwaga: "Liczbę ujemną w działaniu zapisujemy w nawiasie, np. $3 + (-5)$. Bez nawiasu dwa znaki stoją obok siebie i łatwo się pomylić.",
          rysunek: RYS_DODAWANIE,
        },
        {
          nazwa: "Liczby o tych samych znakach",
          slownie: "Gdy obie liczby są ujemne, dodajemy ich odległości od zera i przed wynikiem piszemy minus. Gdy obie są dodatnie, po prostu dodajemy.",
          tex: "-3+(-4)=-7",
          przyklad: "$-12 + (-5)$: odległości od zera to $12$ i $5$, razem $17$. Obie liczby były ujemne, więc wynik to $-17$.",
          uwaga: "$-3 + (-4)$ nie jest równe $1$. Dwa spadki temperatury razem dają większy spadek.",
        },
        {
          nazwa: "Liczby o różnych znakach",
          slownie: "Odejmij mniejszą odległość od zera od większej. Wynik ma taki znak, jaki ma liczba leżąca dalej od zera.",
          tex: "-9+4=-5\\qquad 9+(-4)=5",
          przyklad: "$-7 + 10$: odległości od zera to $7$ i $10$. Dalej od zera jest $10$ i jest dodatnia, więc wynik jest dodatni: $10 - 7 = 3$.",
          uwaga: "$-9 + 4$ nie daje $5$. Liczba $-9$ jest dalej od zera niż $4$, więc wynik jest ujemny: $-5$.",
        },
        {
          nazwa: "Liczby przeciwne i temperatura",
          slownie: "Suma liczb przeciwnych jest równa zero. Spadek temperatury o $4$ stopnie to dodanie liczby $-4$. Wzrost o $4$ stopnie to dodanie $4$.",
          tex: "5+(-5)=0",
          przyklad: "Rano $-2$°C. Do południa wzrost o $7$ stopni: $-2 + 7 = 5$°C. Wieczorem spadek o $8$ stopni: $5 + (-8) = -3$°C.",
          uwaga: "Wzrost temperatury dodaje liczbę dodatnią, a spadek dodaje liczbę ujemną. Nie pomyl kierunku.",
        },
        {
          nazwa: "Średnia temperatura z kilku dni",
          slownie: "Średnią temperaturę liczysz jak każdą średnią: dodajesz wszystkie temperatury i dzielisz sumę przez liczbę dni. Liczby dodawaj po kolei, dwie naraz.",
          tex: "\\text{średnia}=\\frac{\\text{suma temperatur}}{\\text{liczba dni}}",
          przyklad: "Temperatury: $-3$°C, $2$°C, $-5$°C, $4$°C i $7$°C. Dodajemy po kolei: $-3 + 2 = -1$, potem $-1 + (-5) = -6$, potem $-6 + 4 = -2$, potem $-2 + 7 = 5$. Dni jest $5$, więc średnia to $5 : 5 = 1$°C.",
          uwaga: "Nie pomijaj temperatur ujemnych. Zmniejszają one sumę, więc wynik może być mniejszy, niż się spodziewasz.",
        },
      ],
      jak: [
        "Sprawdź znaki obu liczb.",
        "Takie same znaki: dodaj odległości od zera, wynik ma ten sam znak.",
        "Różne znaki: odejmij mniejszą odległość od większej. Znak wyniku jest taki jak znak liczby, która leży dalej od zera.",
        "Gdy się pogubisz, narysuj oś liczbową i policz kroki w prawo albo w lewo.",
      ],
      zadania: [
        {
          nr: "43",
          tresc: "Ile to jest $-6 + 10$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-4$", "$16$", "$4$", "$-16$"],
          poprawna: 2,
        },
        {
          nr: "44",
          tresc: "Ile to jest $-5 + (-8)$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-3$", "$3$", "$13$", "$-13$"],
          poprawna: 3,
        },
        {
          nr: "45",
          tresc: "Rano temperatura wynosiła $-3$°C. Do południa wzrosła o $9$ stopni. Ile stopni było w południe? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$°C", "$-12$°C", "$12$°C", "$-6$°C"],
          poprawna: 0,
        },
        {
          nr: "46",
          tresc: "Winda stała na piętrze $-2$ (garaż pod ziemią). Pojechała o $5$ pięter w górę, a potem o $4$ piętra w dół. Na którym piętrze jest teraz? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$1$", "$-1$", "$-7$"],
          poprawna: 2,
        },
        {
          nr: "47",
          tresc: "Która z sum jest równa zero? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-4 + (-4)$", "$4 + 4$", "$-4 + 0$", "$-4 + 4$"],
          poprawna: 3,
        },
        {
          nr: "48",
          tresc: "Ile to jest $8 + (-13)$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5$", "$-21$", "$21$", "$-5$"],
          poprawna: 3,
        },
        {
          nr: "49",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$-3 + (-3) = -6$", litery: "PF", poprawna: 0 },
            { tekst: "$5 + (-8) = 3$", litery: "PF", poprawna: 1 },
            { tekst: "$-9 + 12 = 3$", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "50",
          punkty: 2,
          tresc: "Zosia ma w grze komputerowej wynik $-12$ punktów (jest „na minusie”). Najpierw zdobyła $20$ punktów, a potem straciła $15$ punktów. Jaki jest teraz jej wynik? **Zapisz obliczenia.**",
          rozwiazanie: "Po zdobyciu punktów: $-12 + 20$. Liczby mają różne znaki, odległości od zera to $12$ i $20$. Dalej od zera jest $20$ (dodatnia), więc wynik jest dodatni: $20 - 12 = 8$.\n\nStrata $15$ punktów to dodanie liczby $-15$: $8 + (-15)$.\n\nOdległości od zera to $8$ i $15$. Dalej jest $-15$, więc wynik jest ujemny: $15 - 8 = 7$, czyli $-7$.\n\nOdpowiedź: Wynik Zosi to $-7$ punktów.",
        },
        {
          nr: "51",
          punkty: 2,
          tresc: "Wieczorem było $-4$°C. W nocy temperatura spadła o $6$ stopni, a rano wzrosła o $9$ stopni. Ile stopni było rano? Czy rano było cieplej niż wieczorem? **Zapisz obliczenia.**",
          rozwiazanie: "Spadek o $6$ stopni to dodanie $-6$: $-4 + (-6) = -10$ (obie liczby ujemne, więc dodajemy odległości $4 + 6 = 10$ i piszemy minus).\n\nWzrost o $9$ stopni: $-10 + 9$. Dalej od zera jest $-10$, więc wynik jest ujemny: $10 - 9 = 1$, czyli $-1$.\n\nPorównujemy: $-1 > -4$, bo $-1$ leży bliżej zera.\n\nOdpowiedź: Rano było $-1$°C. Tak, rano było cieplej niż wieczorem.",
        },
        {
          nr: "52",
          punkty: 2,
          tresc: "W pięciu kolejnych dniach o ósmej rano termometr pokazywał: $-5$°C, $1$°C, $-3$°C, $8$°C i $9$°C. Jaka była średnia temperatura? Czy była wyższa od $0$°C? **Zapisz obliczenia.**",
          rozwiazanie: "Dodajemy po kolei: $-5 + 1 = -4$, potem $-4 + (-3) = -7$, potem $-7 + 8 = 1$, potem $1 + 9 = 10$.\n\nDni jest $5$, więc średnia to $10 : 5 = 2$.\n\nPorównujemy: $2 > 0$.\n\nOdpowiedź: Średnia temperatura wynosiła $2$°C. Tak, była wyższa od $0$°C.",
        },
      ],
      generatory: [
        {
          id: "dodaj-calkowite",
          nazwa: "Dodaj liczby",
          opis: "Dodaj dwie liczby całkowite (dodatnie i ujemne).",
          generuj(r) {
            let a = r.intBez(-20, 20, 0);
            let b = r.intBez(-20, 20, 0);
            if (r.chance(0.1)) b = -a;
            const w = a + b;
            const pa = Math.abs(a), pb = Math.abs(b);
            const kroki = [];
            if (w === 0 && a === -b) {
              kroki.push(`Liczby $${a}$ i $${b}$ są przeciwne: leżą tyle samo kroków od zera, po różnych stronach.`);
              kroki.push(`Suma liczb przeciwnych to $0$.`);
            } else if (a > 0 && b > 0) {
              kroki.push(`Obie liczby są dodatnie, więc po prostu dodajemy: $${a} + ${b} = ${w}$.`);
            } else if (a < 0 && b < 0) {
              kroki.push(`Obie liczby są ujemne. Dodajemy ich odległości od zera: $${pa} + ${pb} = ${pa + pb}$.`);
              kroki.push(`Wynik jest ujemny: $${w}$.`);
            } else {
              const dalej = pa > pb ? a : b;
              kroki.push(`Liczby mają różne znaki. Odległości od zera to $${pa}$ i $${pb}$.`);
              kroki.push(`Odejmujemy mniejszą od większej: $${Math.max(pa, pb)} - ${Math.min(pa, pb)} = ${Math.abs(w)}$.`);
              kroki.push(`Dalej od zera leży $${dalej}$ (liczba ${dalej < 0 ? "ujemna" : "dodatnia"}), więc wynik jest ${dalej < 0 ? "ujemny" : "dodatni"}: $${w}$.`);
            }
            return {
              tresc: r.pick([`Oblicz $${zap(a)} + ${nw(b)}$.`, `Ile to jest $${zap(a)} + ${nw(b)}$?`, `Podaj wynik działania $${zap(a)} + ${nw(b)}$.`]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "temperatura-winda",
          nazwa: "Temperatura i winda",
          opis: "Dwie zmiany po sobie: temperatura na termometrze albo piętro windy. Policz wynik końcowy.",
          generuj(r) {
            const winda = r.chance(0.45);
            let s, c1, c2, m, f;
            for (;;) {
              if (winda) {
                s = r.int(-3, 6);
                c1 = r.intBez(-8, 8, 0);
                c2 = r.intBez(-8, 8, 0);
              } else {
                s = r.int(-10, 10);
                c1 = r.intBez(-9, 9, 0);
                c2 = r.intBez(-9, 9, 0);
              }
              m = s + c1;
              f = m + c2;
              if (winda ? m >= -3 && f >= -3 && m <= 10 && f <= 10 : Math.abs(m) <= 15 && Math.abs(f) <= 15) break;
            }
            const kroki = [
              `${winda ? (c1 > 0 ? "Jazda w górę" : "Jazda w dół") : (c1 > 0 ? "Wzrost" : "Spadek")} to dodanie liczby $${c1}$: $${zap(s)} + ${nw(c1)} = ${m}$.`,
              `${winda ? (c2 > 0 ? "Jazda w górę" : "Jazda w dół") : (c2 > 0 ? "Wzrost" : "Spadek")} to dodanie liczby $${c2}$: $${m} + ${nw(c2)} = ${f}$.`,
            ];
            if (winda) {
              const op = (c) => `${c > 0 ? "w górę" : "w dół"} o ${lw(Math.abs(c), "piętro", "piętra", "pięter")}`;
              return {
                tresc: `Winda stała na piętrze $${s}$ (piętra ujemne są pod ziemią). Pojechała ${op(c1)}, a potem ${op(c2)}. Na którym piętrze jest teraz?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Numer piętra" }],
                odpowiedz: { w: f },
                wynik: `$${f}$`,
                rozwiazanie: kroki,
              };
            }
            const op = (c) => `${c > 0 ? "wzrosła" : "spadła"} o ${lw(Math.abs(c), "stopień", "stopnie", "stopni")}`;
            return {
              tresc: `Rano temperatura wynosiła $${s}$°C. Do południa ${op(c1)}, a wieczorem ${op(c2)}. Ile stopni było wieczorem?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Temperatura wieczorem w °C" }],
              odpowiedz: { w: f },
              wynik: `$${f}$°C`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "srednia-temperatur",
          nazwa: "Średnia temperatura",
          opis: "Dodaj kilka temperatur (także ujemnych) i podziel sumę przez liczbę dni.",
          generuj(r) {
            const c = r.pick([3, 4, 5]);
            let t, s;
            for (;;) {
              t = Array.from({ length: c }, () => r.intBez(-8, 10, 0));
              s = t.reduce((a, b) => a + b, 0);
              if (s >= 0 && s % c === 0 && t.some((v) => v < 0) && t.some((v) => v > 0)) break;
            }
            const sr = s / c;
            const kroki = [];
            let bieg = t[0];
            for (let i = 1; i < c; i++) {
              kroki.push(`Dodajemy kolejną temperaturę: $${bieg} + ${nw(t[i])} = ${bieg + t[i]}$.`);
              bieg += t[i];
            }
            kroki.push(`Dni jest ${c}, więc dzielimy sumę przez ${c}: $${s} : ${c} = ${sr}$.`);
            return {
              tresc: `W ${c} kolejnych dniach o ósmej rano temperatura wynosiła: ${t.map((v) => `$${v}$°C`).join(", ")}. Jaka była średnia temperatura?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Średnia temperatura w °C" }],
              odpowiedz: { w: sr },
              wynik: `$${sr}$°C`,
              rozwiazanie: kroki,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "o-ile-roznia-sie",
      nazwa: "O ile różnią się liczby",
      sciaga: [
        {
          nazwa: "O ile różnią się liczby",
          slownie: "Żeby sprawdzić, o ile jedna liczba jest większa od drugiej, policz kroki na osi liczbowej od mniejszej do większej. Liczba kroków to odpowiedź.",
          tex: "3\\to 8:\\ 8-3=5",
          przyklad: "$3$ i $8$ różnią się o $5$, bo od $3$ do $8$ jest $5$ kroków. Dalej: od $-9$ do $-4$ jest $5$ kroków, bo odległości od zera to $9$ i $4$, a $9 - 4 = 5$.",
          uwaga: "Liczba kroków jest zawsze dodatnia. Mówimy „o $5$”, a nie „o $-5$”.",
        },
        {
          nazwa: "Liczby po różnych stronach zera",
          slownie: "Gdy jedna liczba jest ujemna, a druga dodatnia, droga prowadzi przez zero. Dodajemy odległości obu liczb od zera.",
          tex: "-3\\to 5:\\ 3+5=8",
          przyklad: "Rano było $-6$°C, a w południe $4$°C. Od $-6$ do zera jest $6$ kroków, od zera do $4$ jeszcze $4$ kroki. Razem $6 + 4 = 10$ stopni.",
          uwaga: "$-3$ i $5$ nie różnią się o $2$. Trzeba przejść przez zero, więc $3 + 5 = 8$.",
          rysunek: RYS_ROZNICA,
        },
        {
          nazwa: "Liczba o tyle większa lub mniejsza",
          slownie: "Liczba o kilka większa leży tyle samo kroków na prawo. Liczba o kilka mniejsza leży tyle samo kroków na lewo. Możemy zapisać to dodawaniem.",
          tex: "-8+5=-3\\qquad 1+(-4)=-3",
          przyklad: "O $5$ większa od $-8$ to $-8 + 5 = -3$. O $4$ mniejsza od $1$: idziemy $4$ kroki w lewo ($0$, $-1$, $-2$, $-3$), więc $1 + (-4) = -3$.",
          uwaga: "O $3$ mniejsza od $-2$ to $-5$, a nie $-1$. Mniejsza liczba leży po lewej.",
        },
        {
          nazwa: "Najwyższa i najniższa wartość",
          slownie: "Gdy chcesz wiedzieć, jak bardzo różnią się wszystkie wyniki, znajdź najmniejszą i największą liczbę. Potem policz, o ile się różnią.",
          przyklad: "Temperatury w tygodniu: $-4$°C, $2$°C, $-1$°C, $5$°C. Najzimniej było $-4$°C, a najcieplej $5$°C. Różnica: $4 + 5 = 9$ stopni.",
          uwaga: "Najmniejsza liczba to ta najbardziej na lewo, a nie ta z najmniejszą cyfrą. Wśród $-4$ i $2$ najmniejsza jest $-4$.",
        },
      ],
      jak: [
        "Znajdź na osi obie liczby. Mniejsza leży bardziej na lewo.",
        "Ta sama strona zera: odejmij mniejszą odległość od zera od większej.",
        "Różne strony zera: dodaj odległości obu liczb od zera.",
        "„O ile większa” to kroki w prawo, a „o ile mniejsza” to kroki w lewo.",
      ],
      zadania: [
        {
          nr: "53",
          tresc: "O ile liczba $9$ jest większa od liczby $-3$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$11$", "$12$", "$-6$"],
          poprawna: 2,
        },
        {
          nr: "54",
          tresc: "Rano temperatura wynosiła $-8$°C, a w południe $-2$°C. O ile stopni wzrosła temperatura? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$", "$6$", "$-6$", "$-10$"],
          poprawna: 1,
        },
        {
          nr: "55",
          tresc: "Jaka liczba jest o $5$ mniejsza od liczby $-2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-3$", "$3$", "$7$", "$-7$"],
          poprawna: 3,
        },
        {
          nr: "56",
          tresc: "Winda jedzie z piętra $-3$ na piętro $4$. O ile pięter jedzie w górę? **Wybierz właściwą odpowiedź.**",
          opcje: ["$7$", "$1$", "$12$", "$-7$"],
          poprawna: 0,
        },
        {
          nr: "57",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Liczby $-7$ i $2$ różnią się o $5$.", litery: "PF", poprawna: 1 },
            { tekst: "Liczby $-7$ i $-2$ różnią się o $5$.", litery: "PF", poprawna: 0 },
            { tekst: "Liczba o $3$ większa od $-1$ to $2$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "58",
          tresc: "W pewnym tygodniu najcieplej było $6$°C, a najzimniej $-5$°C. Ile stopni wynosi różnica między najwyższą i najniższą temperaturą? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$ stopień", "$11$ stopni", "$-11$ stopni", "$30$ stopni"],
          poprawna: 1,
        },
        {
          nr: "59",
          tresc: "W południe było $4$°C, a wieczorem $-5$°C. O ile stopni spadła temperatura? **Wybierz właściwą odpowiedź.**",
          opcje: ["$9$", "$1$", "$-9$", "$20$"],
          poprawna: 0,
        },
        {
          nr: "60",
          tresc: "Temperatury w pięciu dniach: poniedziałek $-2$°C, wtorek $3$°C, środa $-6$°C, czwartek $0$°C, piątek $5$°C. Ile stopni wynosi różnica między najwyższą i najniższą temperaturą? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$11$", "$9$", "$-11$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "61",
          punkty: 2,
          tresc: "W nocy było $-9$°C, w południe $6$°C, a wieczorem $-2$°C. O ile stopni wzrosła temperatura od nocy do południa? O ile stopni spadła od południa do wieczora? **Zapisz obliczenia.**",
          rozwiazanie: "Od nocy do południa: liczby $-9$ i $6$ leżą po różnych stronach zera, więc dodajemy odległości od zera: $9 + 6 = 15$.\n\nOd południa do wieczora: liczby $6$ i $-2$ też leżą po różnych stronach zera: $6 + 2 = 8$.\n\nOdpowiedź: Temperatura wzrosła o $15$ stopni, a potem spadła o $8$ stopni.",
        },
        {
          nr: "62",
          punkty: 2,
          tresc: "Na osi liczbowej zaznaczono liczby $-5$ i $9$. Jaka liczba leży dokładnie w połowie drogi między nimi? **Zapisz obliczenia.**",
          rozwiazanie: "Liczby leżą po różnych stronach zera, więc odległość między nimi to $5 + 9 = 14$.\n\nPołowa tej odległości to $14 : 2 = 7$.\n\nIdziemy od $-5$ o $7$ kroków w prawo: $-5 + 7 = 2$.\n\nSprawdzenie: od $2$ do $9$ też jest $9 - 2 = 7$ kroków.\n\nOdpowiedź: Szukana liczba to $2$.",
        },
      ],
      generatory: [
        {
          id: "o-ile-wieksza",
          nazwa: "O ile większa",
          opis: "Policz, o ile jedna liczba jest większa od drugiej, albo o ile zmieniła się temperatura.",
          generuj(r) {
            const typ = r.int(0, 3);
            let a, b;
            do {
              a = typ === 3 ? r.int(-3, 9) : typ === 0 ? r.int(-20, 20) : r.int(-12, 15);
              b = typ === 3 ? r.int(-3, 10) : typ === 0 ? r.int(-20, 20) : r.int(-12, 15);
            } while (a >= b || (typ === 1 || typ === 2) && b - a > 12); // zmiana temperatury w ciągu kilku godzin – najwyżej 12 stopni
            const pa = Math.abs(a), pb = Math.abs(b);
            const roznica = b - a;
            const kroki = [];
            if (a >= 0) {
              kroki.push(`Obie liczby leżą po tej samej stronie zera (są dodatnie lub zero). Odejmujemy odległości od zera: $${b} - ${a} = ${roznica}$.`);
            } else if (b <= 0) {
              kroki.push(`Obie liczby leżą po tej samej stronie zera (są ujemne lub zero). Odległości od zera to $${pa}$ i $${pb}$.`);
              kroki.push(`Odejmujemy mniejszą od większej: $${pa} - ${pb} = ${roznica}$.`);
            } else {
              kroki.push(`Liczby leżą po różnych stronach zera, więc droga prowadzi przez zero. Odległości od zera to $${pa}$ i $${pb}$.`);
              kroki.push(`Dodajemy je: $${pa} + ${pb} = ${roznica}$.`);
            }
            let tresc;
            if (typ === 0) {
              tresc = `O ile liczba $${b}$ jest większa od liczby $${a}$?`;
            } else if (typ === 1) {
              tresc = `O ile stopni wzrosła temperatura, jeśli rano było $${a}$°C, a w południe $${b}$°C?`;
            } else if (typ === 2) {
              tresc = `O ile stopni spadła temperatura, jeśli w południe było $${b}$°C, a wieczorem $${a}$°C?`;
            } else {
              tresc = `Winda jechała z piętra $${a}$ na piętro $${b}$. O ile pięter pojechała w górę?`;
            }
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "O ile" }],
              odpowiedz: { w: roznica },
              wynik: `$${roznica}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "liczba-o-k",
          nazwa: "Liczba o k więcej lub mniej",
          opis: "Znajdź liczbę o kilka większą albo mniejszą od danej (na osi liczbowej).",
          generuj(r) {
            const x = r.int(-15, 15);
            const k = r.int(1, 12);
            const wiekszy = r.chance(0.5);
            const w = wiekszy ? x + k : x - k;
            const kroki = wiekszy
              ? [`Liczba o $${k}$ większa leży $${k}$ ${mn(k, "krok", "kroki", "kroków")} na prawo od $${x}$.`, `Zapisujemy dodawaniem: $${zap(x)} + ${k} = ${w}$.`]
              : [`Liczba o $${k}$ mniejsza leży $${k}$ ${mn(k, "krok", "kroki", "kroków")} na lewo od $${x}$.`, `Zapisujemy dodawaniem liczby ujemnej: $${zap(x)} + (-${k}) = ${w}$.`];
            return {
              tresc: r.pick([
                `Jaka liczba jest o $${k}$ ${wiekszy ? "większa" : "mniejsza"} od liczby $${x}$?`,
                `Znajdź liczbę, która jest o $${k}$ ${wiekszy ? "większa" : "mniejsza"} od $${x}$.`,
              ]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Szukana liczba" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "najwyzsza-najnizsza",
          nazwa: "Najwyższa i najniższa temperatura",
          opis: "Z kilku temperatur znajdź najwyższą i najniższą i policz, o ile stopni się różnią.",
          generuj(r) {
            const c = r.pick([4, 5]);
            let t;
            for (;;) {
              t = Array.from({ length: c }, () => r.int(-10, 8));
              if (new Set(t).size === c && Math.min(...t) < 0) break;
            }
            const lo = Math.min(...t), hi = Math.max(...t), roznica = hi - lo;
            const plo = Math.abs(lo), phi = Math.abs(hi);
            const kroki = [`Najniższa temperatura to $${lo}$°C (najbardziej na lewo na osi), a najwyższa to $${hi}$°C (najbardziej na prawo).`];
            if (hi > 0) {
              kroki.push(`Liczby leżą po różnych stronach zera, więc dodajemy odległości od zera: $${plo} + ${phi} = ${roznica}$.`);
            } else {
              kroki.push(`Obie liczby są ujemne albo równe zero. Odejmujemy mniejszą odległość od zera od większej: $${plo} - ${phi} = ${roznica}$.`);
            }
            return {
              tresc: `W ${c} kolejnych dniach w południe temperatura wynosiła: ${t.map((v) => `$${v}$°C`).join(", ")}. O ile stopni najwyższa temperatura była wyższa od najniższej?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Różnica w stopniach" }],
              odpowiedz: { w: roznica },
              wynik: `$${roznica}$`,
              rozwiazanie: kroki,
            };
          },
        },
      ],
    },
  ],
};
