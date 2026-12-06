// Klasa 4 (szkoła podstawowa) · rozdział I „Zaczynamy przygodę z matematyką” – Klucz do matematyki 4 (Nowa Era, 2026).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** Godzina z minut od północy: 505 -> "8:25". */
const hm = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, "0")}`;

/** Polska odmiana po liczebniku: 1 godzinę, 2 godziny, 5 godzin. */
const forma = (n, jedna, kilka, wiele) =>
  n === 1 ? jedna : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? kilka : wiele;
const godz = (n) => `${n} ${forma(n, "godzinę", "godziny", "godzin")}`;
const minut = (n) => `${n} ${forma(n, "minutę", "minuty", "minut")}`;
const dni = (n) => `${n} ${n === 1 ? "dzień" : "dni"}`;

const MIESIAC = ["styczeń", "luty", "marzec", "kwiecień", "maj", "czerwiec", "lipiec", "sierpień", "wrzesień", "październik", "listopad", "grudzień"];
const MIESIAC_D = ["stycznia", "lutego", "marca", "kwietnia", "maja", "czerwca", "lipca", "sierpnia", "września", "października", "listopada", "grudnia"];
const DNI_TYG = ["poniedziałek", "wtorek", "środa", "czwartek", "piątek", "sobota", "niedziela"];
const DNI_TYG_D = ["poniedziałku", "wtorku", "środy", "czwartku", "piątku", "soboty", "niedzieli"];
const DNI_TYG_DOP = ["poniedziałków", "wtorków", "śród", "czwartków", "piątków", "sobót", "niedziel"];
const PIERWSZY = ["pierwszy poniedziałek", "pierwszy wtorek", "pierwsza środa", "pierwszy czwartek", "pierwszy piątek", "pierwsza sobota", "pierwsza niedziela"];
const MIESIAC_M = ["styczniu", "lutym", "marcu", "kwietniu", "maju", "czerwcu", "lipcu", "sierpniu", "wrześniu", "październiku", "listopadzie", "grudniu"];

const przestepny = (rok) => rok % 4 === 0;
const dniMiesiaca = (rok, m) => [31, przestepny(rok) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m];

// Cyfry rzymskie
const JEDN = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"];
const DZIES = ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"];
const SETKI = ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"];
const TYS = ["", "M", "MM", "MMM"];

/** Zapis rzymski liczby 1–3999. */
const rzymska = (n) => TYS[Math.floor(n / 1000)] + SETKI[Math.floor(n / 100) % 10] + DZIES[Math.floor(n / 10) % 10] + JEDN[n % 10];

/** Części zapisu rzymskiego z wartościami: 1944 -> [["M", 1000], ["CM", 900], ["XL", 40], ["IV", 4]]. */
function rozklad(n) {
  const cz = [
    [TYS[Math.floor(n / 1000)], Math.floor(n / 1000) * 1000],
    [SETKI[Math.floor(n / 100) % 10], (Math.floor(n / 100) % 10) * 100],
    [DZIES[Math.floor(n / 10) % 10], (Math.floor(n / 10) % 10) * 10],
    [JEDN[n % 10], n % 10],
  ];
  return cz.filter(([, v]) => v > 0);
}

/** Zapis „po kolei” bez odejmowania (4 -> IIII) – typowy błąd. */
function dodawana(n) {
  const cz = [
    "M".repeat(Math.floor(n / 1000)),
    ["", "C", "CC", "CCC", "CCCC", "D", "DC", "DCC", "DCCC", "DCCCC"][Math.floor(n / 100) % 10],
    ["", "X", "XX", "XXX", "XXXX", "L", "LX", "LXX", "LXXX", "LXXXX"][Math.floor(n / 10) % 10],
    ["", "I", "II", "III", "IIII", "V", "VI", "VII", "VIII", "VIIII"][n % 10],
  ];
  return cz.join("");
}

/** Zamienione miejscami pary odejmowane (IV -> VI) – typowy błąd. */
const odwrocona = (s) => s.replace(/IV|IX|XL|XC|CD|CM/g, (p) => p[1] + p[0]);

// Rysunki: współrzędne liczymy ze wzorów (kąty wskazówek, kreski linijki, dni miesiąca), a nie „na oko”.
const r1 = (x) => Math.round(x * 10) / 10;
const biegun = (cx, cy, d, st) => [r1(cx + d * Math.sin((st * Math.PI) / 180)), r1(cy - d * Math.cos((st * Math.PI) / 180))];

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
  const pt = (x, y, w) => `${r1(x + w * px)},${r1(y + w * py)} `;
  return `<circle class="w" cx="${cx}" cy="${cy}" r="${R}"/><circle class="l" cx="${cx}" cy="${cy}" r="${R}"/>`
    + `<path class="os" d="${kr.join("")}"/><path class="l" d="${dl.join("")}"/>`
    + `<line class="a" x1="${cx}" y1="${cy}" x2="${mx}" y2="${my}"/>`
    + `<polygon class="k" points="${pt(cx, cy, 3.2)}${pt(hx, hy, 1.4)}${pt(hx, hy, -1.4)}${pt(cx, cy, -3.2)}"/>`
    + `<circle class="k" cx="${cx}" cy="${cy}" r="3"/>${liczby.join("")}`;
}

/** Kartka kalendarza jednego miesiąca (mies od 0 do 11); kolumna 0–6 (poniedziałek = 0) jest zacieniowana. */
function kartkaKalendarza(rok, mies, kolumna) {
  const pierwszy = (new Date(Date.UTC(rok, mies, 1)).getUTCDay() + 6) % 7;
  const ile = dniMiesiaca(rok, mies);
  const wiersze = Math.ceil((pierwszy + ile) / 7);
  const x0 = 10, szer = 40, y0 = 44, wys = 20;
  let s = `<text class="ta" x="150" y="14" text-anchor="middle">${MIESIAC[mies]} ${rok}</text>`;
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

/** Linijka z odcinkiem od zera do kreski o numerze mm (3,2 px na milimetr). */
function linijka(mm) {
  const x0 = 22, k = 3.2;
  const mmk = [], cmk = [], liczby = [];
  for (let i = 0; i <= 80; i++) {
    const x = r1(x0 + i * k);
    if (i % 10 === 0) {
      cmk.push(`M${x} 36V51`);
      liczby.push(`<text class="tm" x="${x}" y="64" text-anchor="middle">${i / 10}</text>`);
    } else mmk.push(`M${x} 36V${i % 5 === 0 ? 46 : 42}`);
  }
  const xk = r1(x0 + mm * k);
  return `<svg viewBox="0 0 300 96"><rect class="w" x="12" y="36" width="276" height="38"/>`
    + `<path class="os" d="${mmk.join("")}"/><path class="l" d="${cmk.join("")}"/>${liczby.join("")}`
    + `<line class="a" x1="${x0}" y1="22" x2="${xk}" y2="22"/>`
    + `<line class="p" x1="${x0}" y1="22" x2="${x0}" y2="36"/><line class="p" x1="${xk}" y1="22" x2="${xk}" y2="36"/>`
    + `<text class="ta" x="${r1((x0 + xk) / 2)}" y="12" text-anchor="middle">${Math.floor(mm / 10)} cm ${mm % 10} mm = ${mm} mm</text>`
    + `<text class="tm" x="150" y="90" text-anchor="middle">${Math.floor(mm / 10)} cm i jeszcze ${mm % 10} kresek (mm)</text></svg>`;
}

// Jednostki długości: ile milimetrów ma dana jednostka
const DLUG = { mm: 1, cm: 10, dm: 100, m: 1000, km: 1000000 };
const DLUG_D = { km: "kilometrów", m: "metrów", dm: "decymetrów", cm: "centymetrów", mm: "milimetrów" };

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 2. Zegary
    {
      id: "zegary",
      nazwa: "Zegary",
      sciaga: [
        {
          nazwa: "Jednostki czasu",
          slownie: "Doba to dzień i noc razem. Doba ma 24 godziny, godzina ma 60 minut, a minuta ma 60 sekund.",
          tex: "1\\text{ doba}=24\\text{ h}\\qquad1\\text{ h}=60\\text{ min}\\qquad1\\text{ min}=60\\text{ s}",
          litery: "h – godzina, min – minuta, s – sekunda.",
          przyklad: "Pół godziny to $30$ min. Dwie minuty to $2 \\cdot 60 = 120$ s.",
          uwaga: "Czasu nie liczymy po sto: godzina ma $60$ minut, a nie $100$.",
        },
        {
          nazwa: "Zegar 12- i 24-godzinny",
          slownie: "Na tarczy zegara jest 12 godzin, a doba ma ich 24. Godziny po południu zapisujemy, dodając do godziny z tarczy 12.",
          przyklad: "Godzina 19:30 to wpół do ósmej wieczorem, bo $19 - 12 = 7$.",
          uwaga: "Południe to 12:00, a północ to 24:00 (albo 0:00).",
        },
        {
          nazwa: "Kwadrans i pół godziny",
          slownie: "Kwadrans to 15 minut, a pół godziny to 30 minut. Dlatego mówimy „kwadrans po”, „wpół do” i „za kwadrans”.",
          przyklad: "3:15 to kwadrans po trzeciej, 3:30 to wpół do czwartej, 3:45 to za kwadrans czwarta.",
          uwaga: "Wpół do czwartej to 3:30, a nie 4:30.",
        },
        {
          nazwa: "Godzina z tarczy zegara",
          slownie: "Krótka, gruba wskazówka pokazuje godziny. Długa, cienka wskazówka pokazuje minuty. Gdy długa wskazówka stoi na liczbie, pomnóż tę liczbę przez 5 i masz minuty.",
          przyklad: "Na tarczy jest 2:40. Długa wskazówka stoi na $8$, a $8 \\cdot 5 = 40$ minut. Krótka wskazówka jest między $2$ a $3$, więc jest druga godzina.",
          uwaga: "Gdy krótka wskazówka jest blisko trójki, to jeszcze nie jest trzecia: o 2:40 trwa godzina druga.",
          rysunek: `<svg viewBox="0 0 300 140">${tarcza(75, 70, 62, 2, 40)}<text class="ta" x="160" y="42">2:40</text><text class="tm" x="160" y="68">krótka, gruba: godziny</text><text class="tm" x="160" y="86">długa, cienka: minuty</text><text class="tm" x="160" y="106">8 · 5 = 40 min</text></svg>`,
        },
        {
          nazwa: "Zamiana jednostek czasu",
          slownie: "Z większej jednostki na mniejszą mnożymy przez 60, a z mniejszej na większą dzielimy przez 60.",
          tex: "\\text{godz.}\\cdot60=\\text{min}\\qquad\\text{min}\\cdot60=\\text{s}\\qquad\\text{min}:60=\\text{godz.}",
          przyklad: "$2$ h $15$ min $= 2 \\cdot 60 + 15 = 135$ min.",
          uwaga: "Dodajemy na końcu pozostałe minuty: $2$ h $15$ min to nie $2 \\cdot 60$ min.",
        },
        {
          nazwa: "Sekundy i stoper",
          slownie: "Stoper mierzy czas bardzo dokładnie, w minutach i sekundach. Minuty zamieniamy na sekundy, mnożąc przez 60.",
          przyklad: "Bieg trwał $2$ min $15$ s, czyli $2 \\cdot 60 + 15 = 135$ s.",
          uwaga: "Minuta ma $60$ sekund, a nie $100$: $1$ min $40$ s to $100$ s, a nie $140$ s.",
        },
        {
          nazwa: "Ile czasu minęło",
          slownie: "Czas między dwiema godzinami liczymy „schodkami”: najpierw do najbliższej pełnej godziny, potem pełnymi godzinami, na końcu minuty.",
          przyklad: "Od 8:45 do 11:20: do 9:00 jest $15$ min, do 11:00 jeszcze $2$ h, do 11:20 jeszcze $20$ min. Razem $2$ h $35$ min, bo $15 + 20 = 35$.",
          uwaga: "Gdy minut wyjdzie $60$ albo więcej, zamień je na godziny: $75$ min to $1$ h $15$ min.",
          rysunek: `<svg viewBox="0 0 300 140">${tarcza(55, 60, 48, 8, 45)}${tarcza(245, 60, 48, 11, 20)}<text class="ta" x="150" y="48" text-anchor="middle">2 h 35 min</text><line class="a" x1="112" y1="60" x2="188" y2="60"/><polyline class="a" points="181,54 188,60 181,66"/><text class="tm" x="150" y="82" text-anchor="middle">tyle minęło</text><text class="t" x="55" y="128" text-anchor="middle">8:45</text><text class="t" x="245" y="128" text-anchor="middle">11:20</text></svg>`,
        },
        {
          nazwa: "Przez północ",
          slownie: "O północy kończy się doba i zaczyna następna. Po 24:00 godziny liczymy od nowa, od 0:00.",
          przyklad: "Pociąg odjechał o 22:40 i jedzie $2$ h $35$ min. Do północy jest $1$ h $20$ min, zostaje $1$ h $15$ min. Pociąg przyjedzie o 1:15 następnego dnia.",
          uwaga: "Nie piszemy 25:15. Po 24:00 zaczynamy od 0:00.",
        },
      ],
      jak: [
        "Zapisz godzinę początku i to, co się zmienia: ile godzin i minut dodajesz, albo godzinę końca.",
        "Dodawaj albo odejmuj najpierw pełne godziny, potem minuty.",
        "Gdy przekraczasz pełną godzinę, policz, ile minut brakuje do niej, a ile zostaje.",
        "Sprawdź, czy minuty są mniejsze niż $60$, i czy wynik ma sens.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Film zaczął się o 18:25 i trwał 1 godzinę i 50 minut. O której godzinie się skończył? **Wybierz właściwą odpowiedź.**",
          opcje: ["19:75", "20:15", "20:05", "19:15"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Ile sekund mają 3 minuty i 20 sekund? **Wybierz właściwą odpowiedź.**",
          opcje: ["80", "180", "200", "320"],
          poprawna: 2,
        },
        {
          nr: "3",
          tresc: "Zegar pokazuje wpół do ósmej wieczorem. Jak zapisać tę godzinę w systemie 24-godzinnym? **Wybierz właściwą odpowiedź.**",
          opcje: ["19:30", "20:30", "7:30", "19:15"],
          poprawna: 0,
        },
        {
          nr: "4",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$3$ minuty to $180$ sekund.", litery: "PF", poprawna: 0 },
            { tekst: "$2$ godziny to $200$ minut.", litery: "PF", poprawna: 1 },
            { tekst: "Za kwadrans szósta to 6:15.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "5",
          tresc: "Lekcja zaczyna się o 9:50, a kończy o 10:35. Ile minut trwa? **Wybierz właściwą odpowiedź.**",
          opcje: ["35", "55", "85", "45"],
          poprawna: 3,
        },
        {
          nr: "6",
          tresc: "Krótka wskazówka zegara jest między 4 a 5, a długa wskazówka stoi na liczbie 6. Która jest godzina? **Wybierz właściwą odpowiedź.**",
          opcje: ["5:30", "6:04", "4:30", "4:06"],
          poprawna: 2,
        },
        {
          nr: "7",
          tresc: "Pociąg odjechał o 22:40 i jechał 2 godziny i 35 minut. O której godzinie przyjechał? **Wybierz właściwą odpowiedź.**",
          opcje: ["1:15", "0:15", "25:15", "1:25"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "8",
          punkty: 2,
          tresc: "Mecz zaczął się o 15:40. Pierwsza połowa trwała 45 minut, przerwa 15 minut, a druga połowa 45 minut. O której godzinie skończył się mecz? **Zapisz obliczenia.**",
          rozwiazanie: "Cały czas: $45 + 15 + 45 = 105$ min, czyli $1$ h $45$ min.\n\nDodajemy godzinę: 15:40 + 1 h = 16:40.\n\nDodajemy $45$ min: do 17:00 brakuje $20$ min, zostaje $25$ min, więc jest 17:25.\n\nOdpowiedź: Mecz skończył się o 17:25.",
        },
        {
          nr: "9",
          punkty: 3,
          tresc: "Pociąg jedzie 2 godziny i 45 minut i przyjeżdża o 13:10. O której godzinie odjechał? Ile minut trwała podróż? **Zapisz obliczenia.**",
          rozwiazanie: "Cofamy się o $2$ h: 13:10 − 2 h = 11:10.\n\nCofamy się o $45$ min: 11:10 − $10$ min = 11:00, a potem jeszcze $35$ min, więc jest 10:25.\n\nPodróż: $2$ h $45$ min $= 2 \\cdot 60 + 45 = 165$ min.\n\nOdpowiedź: Pociąg odjechał o 10:25, a podróż trwała $165$ min.",
        },
        {
          nr: "10",
          punkty: 3,
          tresc: "Autokar wyjechał z obozu o 21:30 i jechał 3 godziny i 50 minut. O której godzinie dojechał? Ile minut trwała jazda? **Zapisz obliczenia.**",
          rozwiazanie: "Dodajemy $3$ h: 21:30 + 3 h = 24:30, czyli 0:30 następnego dnia.\n\nDodajemy $50$ min: do 1:00 brakuje $30$ min, zostaje $20$ min, więc jest 1:20.\n\nJazda: $3$ h $50$ min $= 3 \\cdot 60 + 50 = 230$ min.\n\nOdpowiedź: Autokar dojechał o 1:20 w nocy, a jazda trwała $230$ min.",
        },
      ],
      generatory: [
        {
          id: "zegary-koniec",
          nazwa: "Godzina końca",
          opis: "Znasz godzinę rozpoczęcia i czas trwania – podaj godzinę zakończenia.",
          generuj(r) {
            for (;;) {
              const [co, hMin, hMax] = r.pick([["Film", 1, 3], ["Mecz", 1, 2], ["Koncert", 1, 3], ["Spektakl", 1, 3], ["Turniej", 2, 4], ["Występ", 0, 1], ["Kurs", 1, 4]]);
              const start = r.int(8, 19) * 60 + 5 * r.int(0, 11);
              const dh = r.int(hMin, hMax);
              const dm = dh === 0 ? 5 * r.int(3, 11) : 5 * r.int(0, 11);
              const koniec = start + dh * 60 + dm;
              if (koniec > 23 * 60 + 55 || dh * 60 + dm === 0) continue;
              const trwa = [dh ? godz(dh) : "", dm ? minut(dm) : ""].filter(Boolean).join(" i ");
              const sm = start % 60;
              const rozwiazanie = [];
              let teraz = start;
              if (dh) {
                teraz += dh * 60;
                rozwiazanie.push(`Najpierw dodajemy godziny: ${hm(start)} + ${dh} h = ${hm(teraz)}.`);
              }
              if (dm) {
                const wstep = dh ? "Potem minuty" : "Dodajemy minuty";
                if (teraz % 60 + dm > 60) {
                  const brak = 60 - (teraz % 60);
                  rozwiazanie.push(`${wstep}: do pełnej godziny brakuje ${brak} min, zostaje ${dm - brak} min, więc jest ${hm(koniec)}.`);
                } else {
                  rozwiazanie.push(`${wstep}: ${hm(teraz)} + ${dm} min = ${hm(koniec)}.`);
                }
              }
              return {
                tresc: `${co} zaczyna się o ${hm(start)} i trwa ${trwa}. O której godzinie się skończy? Podaj godzinę i minuty.`,
                pola: [
                  { id: "g", typ: "liczba", etykieta: "Godzina" },
                  { id: "m", typ: "liczba", etykieta: "Minuty" },
                ],
                odpowiedz: { g: q(Math.floor(koniec / 60)), m: q(koniec % 60) },
                wynik: `godz. ${hm(koniec)}`,
                rozwiazanie,
              };
            }
          },
        },
        {
          id: "zegary-czas",
          nazwa: "Ile minut, ile sekund",
          opis: "Czas między dwiema godzinami albo zamiana jednostek czasu (godziny, minuty, sekundy, doby).",
          generuj(r) {
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              for (;;) {
                const [kto, dMin, dMax] = r.pick([["Lekcja", 40, 90], ["Trening", 45, 120], ["Film", 75, 180], ["Spacer", 20, 120], ["Mecz", 60, 150], ["Zajęcia", 45, 150]]);
                const s = r.int(8, 16) * 60 + 5 * r.int(0, 11);
                const k = s + 5 * r.int(dMin / 5, dMax / 5);
                if (k > 23 * 60 + 55) continue;
                const sh = Math.floor(s / 60), sm = s % 60, kh = Math.floor(k / 60), km = k % 60;
                const rozwiazanie = [];
                if (sh === kh) {
                  rozwiazanie.push(`Obie chwile są między ${sh}:00 a ${sh + 1}:00, więc od minut końca odejmujemy minuty początku: ${km} − ${sm} = ${km - sm} min.`);
                } else {
                  const czesci = [];
                  if (sm > 0) {
                    czesci.push(60 - sm);
                    rozwiazanie.push(`Od ${hm(s)} do ${sh + 1}:00 mija ${60 - sm} min.`);
                  }
                  const pelne = kh - (sm > 0 ? sh + 1 : sh);
                  if (pelne > 0) {
                    czesci.push(pelne * 60);
                    rozwiazanie.push(`Od ${sm > 0 ? sh + 1 : sh}:00 do ${kh}:00 mija ${pelne} h, czyli ${pelne * 60} min.`);
                  }
                  if (km > 0) {
                    czesci.push(km);
                    rozwiazanie.push(`Od ${kh}:00 do ${hm(k)} mija ${km} min.`);
                  }
                  if (czesci.length > 1) rozwiazanie.push(`Razem: ${czesci.join(" + ")} = ${k - s} min.`);
                }
                return {
                  tresc: `${kto} zaczyna się o ${hm(s)} i kończy o ${hm(k)}. Ile minut trwa?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Minuty" }],
                  odpowiedz: { w: q(k - s) },
                  wynik: `$${k - s}$ min`,
                  rozwiazanie,
                };
              }
            }
            if (tryb === 1) {
              const h = r.int(1, 9), m = r.int(1, 59);
              const w = h * 60 + m;
              return {
                tresc: `Ile minut ${forma(h, "ma", "mają", "ma")} ${h} ${forma(h, "godzina", "godziny", "godzin")} i ${m} ${forma(m, "minuta", "minuty", "minut")}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Minuty" }],
                odpowiedz: { w: q(w) },
                wynik: `$${w}$ min`,
                rozwiazanie: [h === 1 ? "Godzina ma $60$ min." : `Godzina ma $60$ min, więc $${h}$ h to $${h} \\cdot 60 = ${h * 60}$ min.`, `Dodajemy minuty: $${h * 60} + ${m} = ${w}$ min.`],
              };
            }
            if (tryb === 2) {
              const a = r.int(1, 12), b = r.int(1, 59);
              const w = a * 60 + b;
              return {
                tresc: `Ile sekund ${forma(a, "ma", "mają", "ma")} ${a} ${forma(a, "minuta", "minuty", "minut")} i ${b} ${forma(b, "sekunda", "sekundy", "sekund")}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Sekundy" }],
                odpowiedz: { w: q(w) },
                wynik: `$${w}$ s`,
                rozwiazanie: [a === 1 ? "Minuta ma $60$ s." : `Minuta ma $60$ s, więc $${a}$ min to $${a} \\cdot 60 = ${a * 60}$ s.`, `Dodajemy sekundy: $${a * 60} + ${b} = ${w}$ s.`],
              };
            }
            const a = r.int(2, 9), b = r.int(1, 23);
            const w = a * 24 + b;
            return {
              tresc: `Ile godzin ma ${a} ${forma(a, "doba", "doby", "dób")} i ${b} ${forma(b, "godzina", "godziny", "godzin")}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Godziny" }],
              odpowiedz: { w: q(w) },
              wynik: `$${w}$ h`,
              rozwiazanie: [`Doba ma $24$ h, więc $${a}$ ${forma(a, "doba", "doby", "dób")} to $${a} \\cdot 24 = ${a * 24}$ h.`, `Dodajemy godziny: $${a * 24} + ${b} = ${w}$ h.`],
            };
          },
        },
        {
          id: "zegary-tarcza",
          nazwa: "Godzina z tarczy zegara",
          opis: "Na podstawie położenia wskazówek (krótkiej i długiej) odczytaj godzinę i minuty.",
          generuj(r) {
            const g = r.int(1, 12), m = 5 * r.int(0, 11);
            const n = m / 5 === 0 ? 12 : m / 5;
            const nast = g === 12 ? 1 : g + 1;
            const krotka = m === 0 ? `Krótka wskazówka stoi na liczbie ${g}` : `Krótka wskazówka jest między ${g} a ${nast}`;
            const rozwiazanie = [
              m === 0 ? "Długa wskazówka stoi na 12, czyli są równe godziny: $0$ minut." : `Długa wskazówka stoi na ${n}, więc minut jest $${n} \\cdot 5 = ${m}$.`,
              m === 0 ? `Krótka wskazówka stoi na ${g}, więc jest godzina ${g}.` : `Krótka wskazówka minęła już liczbę ${g}, a nie doszła do ${nast}, więc jest godzina ${g}.`,
              `Zegar pokazuje ${g}:${String(m).padStart(2, "0")}.`,
            ];
            return {
              tresc: `${krotka}, a długa wskazówka stoi na liczbie ${n}. Którą godzinę pokazuje zegar? Podaj godzinę i minuty.`,
              pola: [
                { id: "g", typ: "liczba", etykieta: "Godzina" },
                { id: "m", typ: "liczba", etykieta: "Minuty" },
              ],
              odpowiedz: { g: q(g), m: q(m) },
              wynik: `godz. ${g}:${String(m).padStart(2, "0")}`,
              rozwiazanie,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3. Kalendarz
    {
      id: "kalendarz",
      nazwa: "Kalendarz",
      sciaga: [
        {
          nazwa: "Dni w miesiącach",
          slownie: "Rok ma 12 miesięcy. Większość miesięcy ma 30 albo 31 dni, a luty 28 albo 29.",
          litery: "31 dni mają: styczeń, marzec, maj, lipiec, sierpień, październik, grudzień. 30 dni mają: kwiecień, czerwiec, wrzesień, listopad.",
          przyklad: "Można to sprawdzić na zaciśniętej pięści: kostki to miesiące po $31$ dni, a zagłębienia między nimi po $30$ dni (luty jest wyjątkiem).",
          uwaga: "Lipiec i sierpień następują po sobie i oba mają po $31$ dni.",
        },
        {
          nazwa: "Rok zwykły i przestępny",
          slownie: "Rok zwykły ma 365 dni. Rok przestępny ma 366 dni, bo luty ma wtedy 29 dni. Rok przestępny jest co 4 lata: jego numer dzieli się przez 4.",
          przyklad: "$2028 : 4 = 507$, więc rok 2028 jest przestępny. Rok 2027 nie dzieli się przez $4$, więc jest zwykły.",
          uwaga: "Lata kończące się na 00 mają osobną regułę (rok 1900 nie był przestępny, a 2000 był). W tym rozdziale ich nie używamy.",
        },
        {
          nazwa: "Tydzień i rok",
          slownie: "Tydzień ma 7 dni, rok ma 12 miesięcy, a wiek to 100 lat.",
          tex: "1\\text{ tydzień}=7\\text{ dni}\\qquad1\\text{ rok}=12\\text{ miesięcy}\\qquad1\\text{ wiek}=100\\text{ lat}",
          przyklad: "$3$ tygodnie to $3 \\cdot 7 = 21$ dni.",
          uwaga: "W kalendarzu tydzień zaczyna się w poniedziałek, a kończy w niedzielę.",
        },
        {
          nazwa: "Kartka kalendarza",
          slownie: "Na kartce kalendarza dni są w rzędach po 7, od poniedziałku do niedzieli. W jednej kolumnie jest zawsze ten sam dzień tygodnia, a dni pod sobą różnią się o 7.",
          przyklad: "Wrzesień 2026: 1 września to wtorek. Zaznaczona kolumna to wtorki: $1$, $8$, $15$, $22$ i $29$ września.",
          uwaga: "Pierwszy dzień miesiąca nie zawsze jest poniedziałkiem. Puste pola na początku nie są dniami tego miesiąca.",
          rysunek: kartkaKalendarza(2026, 8, 1),
        },
        {
          nazwa: "Ile dni między datami",
          slownie: "Liczymy dni do końca pierwszego miesiąca, dodajemy dni pełnych miesięcy po drodze i na końcu dni z ostatniego miesiąca.",
          przyklad: "Od 12 marca do 3 kwietnia: do końca marca $31 - 12 = 19$ dni, do tego $3$ dni kwietnia: $19 + 3 = 22$ dni.",
          uwaga: "Dnia, od którego liczymy, nie doliczamy: od 5 do 8 maja mijają $3$ dni, a nie $4$.",
        },
        {
          nazwa: "Dzień tygodnia po kilku dniach",
          slownie: "Po 7 dniach znów jest ten sam dzień tygodnia. Odejmij więc pełne tygodnie i policz tylko dni, które zostały.",
          przyklad: "Dziś jest wtorek. Za $17$ dni: $17 = 2 \\cdot 7 + 3$. Po dwóch tygodniach znów wtorek, a trzy dni dalej to piątek.",
          uwaga: "Gdy nie zostaje żaden dzień, dzień tygodnia jest ten sam: za $14$ dni wypada znów wtorek.",
        },
      ],
      jak: [
        "Zapisz, od której daty do której liczysz, i w którym roku (ważne dla lutego).",
        "Policz dni do końca pierwszego miesiąca: długość miesiąca minus dzień początkowy.",
        "Dodaj pełne miesiące po drodze i dni ostatniego miesiąca.",
        "Przy dniach tygodnia odejmij pełne tygodnie (po $7$ dni) i przesuń się o to, co zostało.",
      ],
      zadania: [
        {
          nr: "11",
          tresc: "Który z podanych miesięcy ma 31 dni? **Wybierz właściwą odpowiedź.**",
          opcje: ["sierpień", "kwiecień", "czerwiec", "wrzesień"],
          poprawna: 0,
        },
        {
          nr: "12",
          tresc: "Który z podanych lat jest rokiem przestępnym? **Wybierz właściwą odpowiedź.**",
          opcje: ["2062", "2074", "2082", "2084"],
          poprawna: 3,
        },
        {
          nr: "13",
          tresc: "Dziś jest piątek. Jaki dzień tygodnia będzie za 10 dni? **Wybierz właściwą odpowiedź.**",
          opcje: ["sobota", "poniedziałek", "niedziela", "wtorek"],
          poprawna: 1,
        },
        {
          nr: "14",
          tresc: "Ile dni mija od 20 stycznia do 5 lutego w roku 2027? **Wybierz właściwą odpowiedź.**",
          opcje: ["15", "17", "16", "26"],
          poprawna: 2,
        },
        {
          nr: "15",
          tresc: "We wrześniu 2026 roku 1 września to wtorek. Którego dnia września wypada pierwsza niedziela? **Wybierz właściwą odpowiedź.**",
          opcje: ["5 września", "6 września", "7 września", "8 września"],
          poprawna: 1,
        },
        {
          nr: "16",
          tresc: "Obóz trwa 17 dni. Ile to pełnych tygodni i ile dni zostaje? **Wybierz właściwą odpowiedź.**",
          opcje: ["1 tydzień i 10 dni", "3 tygodnie i 2 dni", "2 tygodnie i 1 dzień", "2 tygodnie i 3 dni"],
          poprawna: 3,
        },
        {
          nr: "17",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Rok przestępny ma $366$ dni.", litery: "PF", poprawna: 0 },
            { tekst: "Luty w roku 2030 ma $29$ dni.", litery: "PF", poprawna: 1 },
            { tekst: "$3$ tygodnie to $21$ dni.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "18",
          punkty: 2,
          tresc: "Mama kupiła bilet na koncert 18 lutego 2028 roku. Koncert odbędzie się 7 marca tego samego roku. Ile dni minie od kupienia biletu do koncertu? **Zapisz obliczenia.**",
          rozwiazanie: "Rok $2028$ dzieli się przez $4$ ($2028 : 4 = 507$), więc jest przestępny i luty ma $29$ dni.\n\nDo końca lutego mija $29 - 18 = 11$ dni.\n\nDo tego dochodzi $7$ dni marca: $11 + 7 = 18$.\n\nOdpowiedź: Do koncertu minie $18$ dni.",
        },
        {
          nr: "19",
          punkty: 3,
          tresc: "Dziś jest środa, 14 września. Ile dni zostało do 3 listopada tego samego roku? Jaki dzień tygodnia będzie 3 listopada? **Zapisz obliczenia.**",
          rozwiazanie: "Wrzesień ma $30$ dni, więc do końca września mija $30 - 14 = 16$ dni.\n\nPaździernik ma $31$ dni, a w listopadzie dochodzą $3$ dni.\n\nRazem: $16 + 31 + 3 = 50$ dni.\n\n$50 = 7 \\cdot 7 + 1$, czyli po $7$ tygodniach (po $49$ dniach) znów jest środa, a jeden dzień dalej to czwartek.\n\nOdpowiedź: Zostało $50$ dni, a 3 listopada będzie czwartek.",
        },
        {
          nr: "20",
          punkty: 2,
          tresc: "W marcu 2027 roku 1 marca to poniedziałek. Zapisz daty wszystkich sobót w tym miesiącu. Ile jest takich sobót? **Zapisz obliczenia.**",
          rozwiazanie: "Od poniedziałku do soboty jest $5$ dni, więc pierwsza sobota to $1 + 5 = 6$ marca.\n\nKolejne soboty są co $7$ dni: $6 + 7 = 13$, $13 + 7 = 20$, $20 + 7 = 27$.\n\nNastępna byłaby $27 + 7 = 34$, a marzec ma tylko $31$ dni.\n\nOdpowiedź: Soboty wypadają 6, 13, 20 i 27 marca. Są $4$ soboty.",
        },
      ],
      generatory: [
        {
          id: "kalendarz-dni-miedzy",
          nazwa: "Dni między datami",
          opis: "Ile dni mija od jednej daty do drugiej – z uwzględnieniem długości miesięcy i roku przestępnego.",
          generuj(r) {
            const rok = r.int(2025, 2034);
            const m1 = r.int(0, 9);
            const m2 = m1 + r.int(1, 2);
            const L1 = dniMiesiaca(rok, m1);
            const d1 = r.int(1, L1 - 1);
            const d2 = r.int(1, dniMiesiaca(rok, m2));
            const posrodku = m2 - m1 === 2 ? m1 + 1 : null;
            const reszta1 = L1 - d1;
            const Lm = posrodku === null ? 0 : dniMiesiaca(rok, posrodku);
            const wynik = reszta1 + Lm + d2;
            const [poczatek, koniec, pytanie] = r.pick([
              ["Książkę wypożyczono", "oddano ją", "wypożyczenia do oddania książki"],
              ["Remont rozpoczął się", "zakończył się", "rozpoczęcia do zakończenia remontu"],
              ["Bilet na koncert kupiono", "koncert odbędzie się", "kupienia biletu do koncertu"],
              ["Fasolę posiano", "zebrano ją", "posiania do zebrania fasoli"],
            ]);
            const rozwiazanie = [];
            if (m1 === 1 || posrodku === 1 || m2 === 1) {
              rozwiazanie.push(przestepny(rok) ? `Rok ${rok} jest przestępny (${rok} dzieli się przez 4), więc luty ma 29 dni.` : `Rok ${rok} jest zwykły (${rok} nie dzieli się przez 4), więc luty ma 28 dni.`);
            }
            rozwiazanie.push(`${MIESIAC[m1][0].toUpperCase()}${MIESIAC[m1].slice(1)} ma ${L1} dni, więc do końca miesiąca mija $${L1} - ${d1} = ${reszta1}$ ${reszta1 === 1 ? "dzień" : "dni"}.`);
            if (posrodku !== null) rozwiazanie.push(`Cały ${MIESIAC[posrodku]} to ${Lm} dni.`);
            rozwiazanie.push(`Dochodzi ${dni(d2)} ${MIESIAC_D[m2]}: $${[reszta1, posrodku !== null ? Lm : null, d2].filter((x) => x !== null).join(" + ")} = ${wynik}$.`);
            return {
              tresc: `${poczatek} ${d1} ${MIESIAC_D[m1]} ${rok} roku, a ${koniec} ${d2} ${MIESIAC_D[m2]}. Ile dni mija od ${pytanie}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba dni" }],
              odpowiedz: { w: q(wynik) },
              wynik: `$${wynik}$ ${wynik === 1 ? "dzień" : "dni"}`,
              rozwiazanie,
            };
          },
        },
        {
          id: "kalendarz-dzien-tygodnia",
          nazwa: "Dzień tygodnia",
          opis: "Jaki dzień tygodnia będzie za kilka dni (albo był kilka dni temu).",
          generuj(r) {
            const dzis = r.int(0, 6);
            const n = r.int(8, 60);
            const wstecz = r.chance(0.3);
            const tygodnie = Math.floor(n / 7);
            const zostaje = n % 7;
            const idx = wstecz ? (dzis - zostaje + 7) % 7 : (dzis + zostaje) % 7;
            const rozwiazanie = [
              `Tydzień ma $7$ dni: $${n} = ${tygodnie} \\cdot 7 + ${zostaje}$.`,
              wstecz
                ? `${tygodnie} ${forma(tygodnie, "tydzień", "tygodnie", "tygodni")} temu był ten sam dzień tygodnia co dziś: ${DNI_TYG[dzis]}.`
                : `Po ${tygodnie} ${forma(tygodnie, "tygodniu", "tygodniach", "tygodniach")} jest znów ${DNI_TYG[dzis]}.`,
            ];
            if (zostaje === 0) {
              rozwiazanie.push(`Żaden dzień nie zostaje, więc to ${DNI_TYG[idx]}.`);
            } else {
              rozwiazanie.push(`${wstecz ? "Cofamy się" : "Przesuwamy się"} jeszcze o ${dni(zostaje)}: ${DNI_TYG[idx]}.`);
            }
            return {
              tresc: wstecz
                ? `Dziś jest ${DNI_TYG[dzis]}. Jaki dzień tygodnia był ${n} dni temu?`
                : `Dziś jest ${DNI_TYG[dzis]}. Jaki dzień tygodnia będzie za ${n} dni?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Dzień tygodnia", opcje: DNI_TYG }],
              odpowiedz: { w: idx },
              wynik: DNI_TYG[idx],
              rozwiazanie,
            };
          },
        },
        {
          id: "kalendarz-kartka",
          nazwa: "Kartka kalendarza",
          opis: "Znasz dzień tygodnia pierwszego dnia miesiąca – odczytaj z kalendarza dzień tygodnia, datę albo policz takie same dni.",
          generuj(r) {
            const rok = r.int(2025, 2034), mies = r.int(0, 11);
            const ile = dniMiesiaca(rok, mies);
            const pierwszy = (new Date(Date.UTC(rok, mies, 1)).getUTCDay() + 6) % 7;
            const M = MIESIAC_D[mies];
            const wstep = `W ${MIESIAC_M[mies]} ${rok} roku 1 ${M} to ${DNI_TYG[pierwszy]}.`;
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const d = r.int(9, ile);
              const idx = (pierwszy + d - 1) % 7;
              return {
                tresc: `${wstep} Jaki dzień tygodnia wypada ${d} ${M}?`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Dzień tygodnia", opcje: DNI_TYG }],
                odpowiedz: { w: idx },
                wynik: DNI_TYG[idx],
                rozwiazanie: [
                  `Od $1$ do $${d}$ ${M} mija $${d} - 1 = ${d - 1}$ ${d - 1 === 1 ? "dzień" : "dni"}. $${d - 1} = ${Math.floor((d - 1) / 7)} \\cdot 7 + ${(d - 1) % 7}$.`,
                  (d - 1) % 7 === 0 ? `Pełne tygodnie nie zmieniają dnia tygodnia, więc to ${DNI_TYG[idx]}.` : `Po pełnych tygodniach jest ${DNI_TYG[pierwszy]}, a ${dni((d - 1) % 7)} dalej to ${DNI_TYG[idx]}.`,
                ],
              };
            }
            const cel = r.int(0, 6);
            const pierwsza = 1 + ((cel - pierwszy + 7) % 7);
            if (tryb === 1) {
              const lista = [];
              for (let d = pierwsza; d <= ile; d += 7) lista.push(d);
              return {
                tresc: `${wstep} Ile jest ${DNI_TYG_DOP[cel]} w tym miesiącu?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba dni" }],
                odpowiedz: { w: q(lista.length) },
                wynik: `$${lista.length}$`,
                rozwiazanie: [
                  `Pierwszy taki dzień to $${pierwsza}$ ${M}. Kolejne są co $7$ dni: $${lista.join(", ")}$.`,
                  `Miesiąc ma $${ile}$ dni, więc takich dni jest $${lista.length}$.`,
                ],
              };
            }
            return {
              tresc: `${wstep} Którego dnia ${M} wypada ${PIERWSZY[cel]}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Dzień ${M}` }],
              odpowiedz: { w: q(pierwsza) },
              wynik: `$${pierwsza}$ ${M}`,
              rozwiazanie: (cel - pierwszy + 7) % 7 === 0
                ? [`Już 1 ${M} to ${DNI_TYG[cel]}, więc ${PIERWSZY[cel]} wypada $1$ ${M}.`]
                : [`Od ${DNI_TYG_D[pierwszy]} do ${DNI_TYG_D[cel]} jest ${dni((cel - pierwszy + 7) % 7)}.`, `${PIERWSZY[cel][0].toUpperCase()}${PIERWSZY[cel].slice(1)} wypada $1 + ${(cel - pierwszy + 7) % 7} = ${pierwsza}$ ${M}.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4. Cyfry rzymskie
    {
      id: "rzymskie",
      nazwa: "Cyfry rzymskie",
      sciaga: [
        {
          nazwa: "Siedem znaków",
          slownie: "Liczby rzymskie zapisujemy siedmioma znakami: I, V, X, L, C, D, M.",
          tex: "\\text{I}=1\\qquad\\text{V}=5\\qquad\\text{X}=10\\qquad\\text{L}=50\\qquad\\text{C}=100\\qquad\\text{D}=500\\qquad\\text{M}=1000",
          przyklad: "XXX to $10 + 10 + 10 = 30$.",
          uwaga: "W systemie rzymskim nie ma zera.",
        },
        {
          nazwa: "Dodajemy znaki po kolei",
          slownie: "Znaki piszemy od największego do najmniejszego i dodajemy ich wartości. Znaków I, X, C, M nie piszemy więcej niż trzy razy z rzędu.",
          przyklad: "XVII to $10 + 5 + 1 + 1 = 17$. MMXXVI to $1000 + 1000 + 10 + 10 + 5 + 1 = 2026$.",
          uwaga: "Znaków V, L, D się nie powtarza: dziesięć to X, a nie VV.",
        },
        {
          nazwa: "Odejmujemy przed większym",
          slownie: "Gdy mniejszy znak stoi przed większym, jego wartość odejmujemy. Tak można tylko z I, X i C: IV = 4, IX = 9, XL = 40, XC = 90, CD = 400, CM = 900.",
          przyklad: "XLIV to XL + IV, czyli $40 + 4 = 44$.",
          uwaga: "Odejmujemy tylko jeden znak: 49 to XLIX, a nie IL.",
        },
        {
          nazwa: "Zapis liczby po kolei",
          slownie: "Rozłóż liczbę na tysiące, setki, dziesiątki i jedności i każdą z tych części zapisz osobno, od największej.",
          przyklad: "$1984 = 1000 + 900 + 80 + 4$, więc: M, CM, LXXX, IV, razem MCMLXXXIV.",
          uwaga: "Zero w danym rzędzie po prostu pomijamy: 2005 to MMV.",
        },
        {
          nazwa: "Wieki",
          slownie: "Wiek to 100 lat. Numery wieków zapisujemy cyframi rzymskimi: wiek I to lata 1–100, wiek II to lata 101–200 i tak dalej.",
          przyklad: "W roku 1410 minęło $14$ pełnych wieków, więc trwa piętnasty wiek, czyli wiek XV (lata 1401–1500).",
          uwaga: "Rok 2000 jeszcze należy do XX wieku, a XXI wiek zaczyna się w roku 2001.",
          rysunek: `<svg viewBox="0 0 300 100"><rect class="w" x="20" y="34" width="130" height="26"/><rect class="w2" x="150" y="34" width="130" height="26"/><text class="t" x="85" y="52" text-anchor="middle">wiek XV</text><text class="t" x="215" y="52" text-anchor="middle">wiek XVI</text><circle class="k" cx="33" cy="34" r="3.5"/><text class="ta" x="33" y="22" text-anchor="middle">1410</text><text class="tm" x="20" y="80">1401</text><text class="tm" x="148" y="80" text-anchor="end">1500</text><text class="tm" x="152" y="80">1501</text><text class="tm" x="280" y="80" text-anchor="end">1600</text></svg>`,
        },
        {
          nazwa: "Miesiące w zapisie daty",
          slownie: "W datach miesiąc często zapisujemy cyfrą rzymską. To numer miesiąca w roku: styczeń to I, a grudzień to XII.",
          litery: "I – styczeń, II – luty, III – marzec, IV – kwiecień, V – maj, VI – czerwiec, VII – lipiec, VIII – sierpień, IX – wrzesień, X – październik, XI – listopad, XII – grudzień.",
          przyklad: "Data 15.V.2026 to 15 maja 2026. Data 3.XII.2026 to 3 grudnia 2026.",
          uwaga: "Rzymska cyfra w środku daty to miesiąc, a nie dzień: w dacie 7.IV.2026 miesiąc IV to kwiecień.",
        },
      ],
      jak: [
        "Rozłóż liczbę na tysiące, setki, dziesiątki i jedności.",
        "Każdą część zapisz cyframi rzymskimi: pamiętaj o IV, IX, XL, XC, CD, CM.",
        "Połącz części od największej do najmniejszej.",
        "Przy odczytywaniu zrób odwrotnie: podziel zapis na części i dodaj ich wartości.",
      ],
      zadania: [
        {
          nr: "21",
          tresc: "Jaką liczbę zapisano cyframi rzymskimi XLIV? **Wybierz właściwą odpowiedź.**",
          opcje: ["64", "66", "46", "44"],
          poprawna: 3,
        },
        {
          nr: "22",
          tresc: "W dzienniku zapisano datę 9.XI.2026. Który to miesiąc? **Wybierz właściwą odpowiedź.**",
          opcje: ["listopad", "wrzesień", "grudzień", "styczeń"],
          poprawna: 0,
        },
        {
          nr: "23",
          tresc: "Do którego wieku należy rok 2026? **Wybierz właściwą odpowiedź.**",
          opcje: ["XX", "XXI", "XXII", "XIX"],
          poprawna: 1,
        },
        {
          nr: "24",
          tresc: "Jak zapisać liczbę 1994 cyframi rzymskimi? **Wybierz właściwą odpowiedź.**",
          opcje: ["MCMXCIV", "MXMIV", "MCMXCVI", "MCDXCIV"],
          poprawna: 0,
        },
        {
          nr: "25",
          tresc: "Który z zapisów jest poprawnym zapisem liczby 49 cyframi rzymskimi? **Wybierz właściwą odpowiedź.**",
          opcje: ["IL", "XXXXIX", "XLIX", "VLIV"],
          poprawna: 2,
        },
        {
          nr: "26",
          tresc: "Które lata należą do wieku XVIII? **Wybierz właściwą odpowiedź.**",
          opcje: ["1801–1900", "1701–1800", "1700–1799", "1601–1700"],
          poprawna: 1,
        },
        {
          nr: "27",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "CXL to liczba $140$.", litery: "PF", poprawna: 0 },
            { tekst: "XIX to liczba $21$.", litery: "PF", poprawna: 1 },
            { tekst: "Rok 1500 należy do wieku XV.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "28",
          punkty: 2,
          tresc: "Zapisz cyframi rzymskimi liczby 2049 i 1478. **Zapisz obliczenia.**",
          rozwiazanie: "$2049 = 2000 + 40 + 9$, czyli MM, XL, IX, razem MMXLIX.\n\n$1478 = 1000 + 400 + 70 + 8$, czyli M, CD, LXX, VIII, razem MCDLXXVIII.\n\nOdpowiedź: $2049$ to MMXLIX, a $1478$ to MCDLXXVIII.",
        },
        {
          nr: "29",
          punkty: 3,
          tresc: "Na pomniku wyryto rok MDCCCLXXXIX. Jaki to rok zapisany zwykłymi cyframi? Do którego wieku należy? Wiek zapisz cyframi rzymskimi. **Zapisz obliczenia.**",
          rozwiazanie: "Dzielimy zapis na części: M, DCCC, LXXX, IX.\n\nWartości: $1000$, $800$, $80$, $9$.\n\nSuma: $1000 + 800 + 80 + 9 = 1889$.\n\nRok $1889$ leży między $1801$ a $1900$, czyli w dziewiętnastym wieku, który zapisujemy XIX.\n\nOdpowiedź: To rok $1889$, wiek XIX.",
        },
        {
          nr: "30",
          punkty: 2,
          tresc: "Zapisz datę 24 grudnia 2026 roku z miesiącem zapisanym cyfrą rzymską. Zapisz też cyframi rzymskimi numer wieku, do którego należy rok 1683. **Zapisz obliczenia.**",
          rozwiazanie: "Grudzień jest dwunastym miesiącem, a $12$ to XII. Data: 24.XII.2026.\n\nRok $1683$ leży między $1601$ a $1700$, czyli w siedemnastym wieku. Siedemnaście to $10 + 5 + 1 + 1$, czyli XVII.\n\nOdpowiedź: Data to 24.XII.2026, a rok $1683$ należy do wieku XVII.",
        },
      ],
      generatory: [
        {
          id: "rzymskie-na-zwykle",
          nazwa: "Rzymskie na zwykłe",
          opis: "Odczytaj liczbę zapisaną cyframi rzymskimi i zapisz ją zwykłymi cyframi.",
          generuj(r) {
            const [a, b] = r.pick([[4, 49], [20, 399], [100, 1999], [400, 3000]]);
            const n = r.int(a, b);
            const rz = rzymska(n);
            const cz = rozklad(n);
            return {
              tresc: r.pick([
                `Jaką liczbę przedstawia zapis ${rz}?`,
                `Zapisz zwykłymi cyframi liczbę rzymską ${rz}.`,
                `Odczytaj liczbę ${rz} i zapisz ją zwykłymi cyframi.`,
              ]),
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: q(n) },
              wynik: `$${n}$`,
              rozwiazanie: [
                `Dzielimy zapis na części, od największej: ${cz.map(([s]) => s).join(", ")}.`,
                `Wartości tych części: ${cz.map(([, v]) => `$${v}$`).join(", ")}.`,
                `Dodajemy: $${cz.map(([, v]) => v).join(" + ")} = ${n}$.`,
              ],
            };
          },
        },
        {
          id: "rzymskie-zapis",
          nazwa: "Zapis rzymski",
          opis: "Wybierz poprawny zapis danej liczby cyframi rzymskimi (wśród typowych błędów).",
          generuj(r) {
            const [a, b] = r.pick([[4, 49], [20, 399], [100, 1999], [400, 3000]]);
            const n = r.int(a, b);
            const rz = rzymska(n);
            const cz = rozklad(n);
            const kandydaci = r.shuffle([dodawana(n), odwrocona(rz)]).filter((s) => s !== rz);
            const inne = r.shuffle([1, -1, 10, -10, 5, -5, 100, -100, 50, -50, 4, -4, 9, -9]).map((d) => n + d).filter((x) => x >= 1 && x <= 3000).map(rzymska);
            const zle = [];
            for (const s of [...kandydaci, ...inne]) {
              if (s !== rz && !zle.includes(s)) zle.push(s);
              if (zle.length === 3) break;
            }
            const opcje = r.shuffle([rz, ...zle]);
            return {
              tresc: `Wskaż poprawny zapis liczby ${n} cyframi rzymskimi (zgodnie z zasadami zapisu).`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Zapis rzymski", opcje }],
              odpowiedz: { w: opcje.indexOf(rz) },
              wynik: rz,
              rozwiazanie: [
                `Rozkładamy liczbę: $${n} = ${cz.map(([, v]) => v).join(" + ")}$.`,
                `Zapisujemy każdą część: ${cz.map(([s, v]) => `$${v}$ → ${s}`).join(", ")}.`,
                `Łączymy od największej: ${rz}.`,
              ],
            };
          },
        },
        {
          id: "rzymskie-miesiac",
          nazwa: "Miesiąc w dacie",
          opis: "Data z miesiącem zapisanym cyfrą rzymską – podaj nazwę miesiąca.",
          generuj(r) {
            const mies = r.int(0, 11), dz = r.int(1, 28), rok = r.int(2020, 2035);
            return {
              tresc: `W dzienniku zapisano datę ${dz}.${rzymska(mies + 1)}.${rok}. Który to miesiąc?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Miesiąc", opcje: MIESIAC }],
              odpowiedz: { w: mies },
              wynik: MIESIAC[mies],
              rozwiazanie: [
                `Rzymska cyfra w środku daty to numer miesiąca: ${rzymska(mies + 1)} to $${mies + 1}$.`,
                `Miesiąc numer $${mies + 1}$ w roku to ${MIESIAC[mies]}.`,
              ],
            };
          },
        },
        {
          id: "rzymskie-wiek",
          nazwa: "Numer wieku",
          opis: "Podany rok – wybierz wiek zapisany cyframi rzymskimi.",
          generuj(r) {
            const rok = r.int(101, 2090);
            const w = Math.ceil(rok / 100);
            const zle = [];
            for (const x of r.shuffle([w - 1, w + 1, w - 2, w + 2])) if (x >= 1 && zle.length < 3) zle.push(x);
            const opcje = r.shuffle([w, ...zle]).map(rzymska);
            const pelne = Math.floor(rok / 100);
            return {
              tresc: `Do którego wieku należy rok ${rok}? Wiek jest zapisany cyframi rzymskimi.`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Wiek", opcje }],
              odpowiedz: { w: opcje.indexOf(rzymska(w)) },
              wynik: rzymska(w),
              rozwiazanie: [
                rok % 100 === 0
                  ? `Rok ${rok} to ostatni rok wieku: lata ${rok - 99}–${rok}. To wiek numer $${w}$.`
                  : `W roku ${rok} minęło $${pelne}$ pełnych wieków, więc trwa wiek numer $${w}$ (lata ${pelne * 100 + 1}–${pelne * 100 + 100}).`,
                `Liczbę $${w}$ zapisujemy cyframi rzymskimi: ${rzymska(w)}.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5. Wzdłuż i wszerz
    {
      id: "dlugosc",
      nazwa: "Wzdłuż i wszerz – mierzenie i długości",
      sciaga: [
        {
          nazwa: "Jednostki długości",
          slownie: "Długość mierzymy w milimetrach, centymetrach, decymetrach, metrach i kilometrach.",
          tex: "1\\text{ cm}=10\\text{ mm}\\qquad1\\text{ dm}=10\\text{ cm}\\qquad1\\text{ m}=100\\text{ cm}\\qquad1\\text{ km}=1000\\text{ m}",
          litery: "mm – milimetr, cm – centymetr, dm – decymetr, m – metr, km – kilometr.",
          przyklad: "Grubość monety mierzymy w mm, długość ołówka w cm, długość pokoju w m, a drogę do miasta w km.",
          uwaga: "W $1$ m jest $100$ cm, ale w $1$ dm tylko $10$ cm.",
        },
        {
          nazwa: "Na mniejszą jednostkę",
          slownie: "Gdy zamieniamy na mniejszą jednostkę, mnożymy – liczba wychodzi większa. Przy długości z dwóch jednostek zamieniamy większą i dodajemy mniejszą.",
          przyklad: "$3$ km $450$ m $= 3 \\cdot 1000 + 450 = 3450$ m.",
          uwaga: "$2$ m $5$ cm to $205$ cm, a nie $25$ cm – pamiętaj o zerze.",
        },
        {
          nazwa: "Na większą jednostkę",
          slownie: "Gdy zamieniamy na większą jednostkę, dzielimy. To, co nie wystarcza na całą większą jednostkę, zostaje w mniejszej.",
          przyklad: "$2350$ m: $2000$ m to $2$ km, zostaje $350$ m, czyli $2$ km $350$ m.",
          uwaga: "$245$ cm to $2$ m $45$ cm, a nie $2$ m $450$ cm.",
        },
        {
          nazwa: "Porównywanie długości",
          slownie: "Przed porównaniem zamień obie długości na tę samą jednostkę. Dopiero wtedy większa liczba oznacza dłuższy odcinek.",
          przyklad: "$3$ m $5$ cm to $305$ cm, więc jest krótsze niż $350$ cm.",
          uwaga: "$80$ cm jest dłuższe niż $700$ mm, choć $700$ to większa liczba, bo $700$ mm to tylko $70$ cm.",
        },
        {
          nazwa: "Mierzenie linijką",
          slownie: "Początek odcinka przykładamy do zera linijki i odczytujemy wynik na jego końcu. Gdy początek leży na innej kresce, od odczytu odejmujemy tę kreskę.",
          przyklad: "Odcinek od kreski $3$ cm do kreski $11$ cm ma $11 - 3 = 8$ cm.",
          uwaga: "Sprawdź, czy linijka zaczyna się dokładnie od zera. Nie licz kresek, tylko odstępy między nimi.",
        },
        {
          nazwa: "Centymetry i milimetry na linijce",
          slownie: "Między dwiema liczbami na linijce jest 10 małych odstępów. Każdy z nich to 1 milimetr. Najpierw odczytaj pełne centymetry, potem policz milimetry za nimi.",
          przyklad: "Odcinek kończy się 7 kresek za liczbą $4$, więc ma $4$ cm $7$ mm $= 4 \\cdot 10 + 7 = 47$ mm.",
          uwaga: "$4$ cm $7$ mm to $47$ mm, a nie $74$ mm.",
          rysunek: linijka(47),
        },
        {
          nazwa: "Jaka to długość mniej więcej?",
          slownie: "Długość możemy oszacować, czyli ocenić na oko. Porównujemy ją z czymś, co znamy, i wybieramy sensowną jednostkę.",
          przyklad: "Szerokość kciuka to około $2$ cm, ołówek ma około $15$ cm, drzwi mają około $2$ m wysokości, a do sklepu jest około $500$ m.",
          uwaga: "Wybieraj sensowną jednostkę: zeszyt ma około $20$ cm długości, a nie $20$ m.",
        },
      ],
      jak: [
        "Zapisz, w jakich jednostkach są dane i w jakiej jednostce ma być wynik.",
        "Zamień wszystkie długości na tę samą jednostkę (zwykle na najmniejszą).",
        "Wykonaj działanie: dodaj, odejmij albo porównaj.",
        "Jeśli trzeba, zapisz wynik w większych jednostkach, np. w km i m.",
      ],
      zadania: [
        {
          nr: "31",
          tresc: "Odcinek ma długość 5 cm 7 mm. Ile to milimetrów? **Wybierz właściwą odpowiedź.**",
          opcje: ["12", "57", "507", "570"],
          poprawna: 1,
        },
        {
          nr: "32",
          tresc: "Zamień 3 km 40 m na metry. **Wybierz właściwą odpowiedź.**",
          opcje: ["3400", "340", "3040", "30040"],
          poprawna: 2,
        },
        {
          nr: "33",
          tresc: "Który z podanych odcinków jest najdłuższy? **Wybierz właściwą odpowiedź.**",
          opcje: ["1 m 80 cm", "1790 mm", "17 dm", "1 m 7 cm"],
          poprawna: 0,
        },
        {
          nr: "34",
          tresc: "Droga ma 2350 m. Jak zapisać jej długość w kilometrach i metrach? **Wybierz właściwą odpowiedź.**",
          opcje: ["2 km 35 m", "23 km 50 m", "235 km", "2 km 350 m"],
          poprawna: 3,
        },
        {
          nr: "35",
          tresc: "Droga z domu Mai do szkoły ma 1 km 250 m. Maja idzie do szkoły i z powrotem tą samą drogą. Ile metrów przechodzi w ciągu jednego dnia? **Wybierz właściwą odpowiedź.**",
          opcje: ["1250 m", "2250 m", "2500 m", "12500 m"],
          poprawna: 2,
        },
        {
          nr: "36",
          tresc: "Jaka jest najbardziej prawdopodobna długość ołówka? **Wybierz właściwą odpowiedź.**",
          opcje: ["15 mm", "15 m", "15 km", "15 cm"],
          poprawna: 3,
        },
        {
          nr: "37",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$3$ dm to $30$ cm.", litery: "PF", poprawna: 0 },
            { tekst: "$2$ km to $200$ m.", litery: "PF", poprawna: 1 },
            { tekst: "$450$ mm to $45$ cm.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "38",
          punkty: 2,
          tresc: "Kasia miała wstążkę o długości 2 m. Odcięła 65 cm, a potem jeszcze 8 dm. Ile centymetrów wstążki zostało? **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy na centymetry: $2$ m $= 200$ cm, $8$ dm $= 80$ cm.\n\nOdcięto razem: $65 + 80 = 145$ cm.\n\nZostało: $200 - 145 = 55$ cm.\n\nOdpowiedź: Zostało $55$ cm wstążki.",
        },
        {
          nr: "39",
          punkty: 3,
          tresc: "Ścieżka składa się z trzech odcinków: 1 km 200 m, 850 m i 2 km 50 m. Ile metrów ma cała ścieżka? Zapisz tę długość w kilometrach i metrach. **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy na metry: $1$ km $200$ m $= 1200$ m, $2$ km $50$ m $= 2050$ m.\n\nSuma: $1200 + 850 + 2050 = 4100$ m.\n\n$4100$ m to $4000$ m i $100$ m, czyli $4$ km $100$ m.\n\nOdpowiedź: Ścieżka ma $4100$ m, czyli $4$ km $100$ m.",
        },
        {
          nr: "40",
          punkty: 2,
          tresc: "Antek idzie do szkoły drogą długości 1 km 150 m. Wraca dłuższą drogą, która ma 1 km 400 m. Ile metrów przechodzi w obie strony? Zapisz tę długość w kilometrach i metrach. **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy na metry: $1$ km $150$ m $= 1150$ m, $1$ km $400$ m $= 1400$ m.\n\nSuma: $1150 + 1400 = 2550$ m.\n\n$2550$ m to $2000$ m i $550$ m, czyli $2$ km $550$ m.\n\nOdpowiedź: Antek przechodzi $2550$ m, czyli $2$ km $550$ m.",
        },
      ],
      generatory: [
        {
          id: "dlugosc-zamiana",
          nazwa: "Zamiana jednostek",
          opis: "Zamień długość na mniejszą albo większą jednostkę (mm, cm, dm, m, km).",
          generuj(r) {
            const PARY = [["km", "m", 1000], ["m", "cm", 100], ["cm", "mm", 10], ["dm", "cm", 10], ["m", "dm", 10]];
            const [duza, mala, f] = r.pick(PARY);
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              const a = r.int(2, 9), b = r.int(1, f - 1);
              const w = a * f + b;
              return {
                tresc: `Zamień ${a} ${duza} ${b} ${mala} na ${mala}.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Liczba: ${mala}` }],
                odpowiedz: { w: q(w) },
                wynik: `$${w}$ ${mala}`,
                rozwiazanie: [`W $1$ ${duza} jest $${f}$ ${mala}, więc $${a}$ ${duza} to $${a} \\cdot ${f} = ${a * f}$ ${mala}.`, `Dodajemy resztę: $${a * f} + ${b} = ${w}$ ${mala}.`],
              };
            }
            if (tryb === 1) {
              const a = r.int(2, 40);
              return {
                tresc: `Ile ${DLUG_D[mala]} ma ${a} ${duza}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Liczba: ${mala}` }],
                odpowiedz: { w: q(a * f) },
                wynik: `$${a * f}$ ${mala}`,
                rozwiazanie: [`W $1$ ${duza} jest $${f}$ ${mala}.`, `$${a} \\cdot ${f} = ${a * f}$ ${mala}.`],
              };
            }
            if (tryb === 2) {
              const a = r.int(2, 9), b = r.int(1, f - 1);
              const razem = a * f + b;
              return {
                tresc: `Zapisz ${razem} ${mala} w ${duza} i ${mala}. Ile pełnych ${DLUG_D[duza]}, a ile ${DLUG_D[mala]} zostaje?`,
                pola: [
                  { id: "a", typ: "liczba", etykieta: `Pełne ${duza}` },
                  { id: "b", typ: "liczba", etykieta: `Zostaje ${mala}` },
                ],
                odpowiedz: { a: q(a), b: q(b) },
                wynik: `$${a}$ ${duza} $${b}$ ${mala}`,
                rozwiazanie: [`W $1$ ${duza} jest $${f}$ ${mala}. Z $${razem}$ ${mala} bierzemy $${a}$ pełnych ${duza}: $${a} \\cdot ${f} = ${a * f}$ ${mala}.`, `Zostaje $${razem} - ${a * f} = ${b}$ ${mala}.`, `Zapis: $${a}$ ${duza} $${b}$ ${mala}.`],
              };
            }
            const a = r.int(2, 40);
            return {
              tresc: `Ile ${DLUG_D[duza]} ma ${a * f} ${mala}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Liczba: ${duza}` }],
              odpowiedz: { w: q(a) },
              wynik: `$${a}$ ${duza}`,
              rozwiazanie: [`W $1$ ${duza} jest $${f}$ ${mala}.`, `$${a * f} : ${f} = ${a}$ ${duza}.`],
            };
          },
        },
        {
          id: "dlugosc-odcinki",
          nazwa: "Długości w różnych jednostkach",
          opis: "Dodaj albo odejmij długości podane w różnych jednostkach i podaj wynik w jednej jednostce.",
          generuj(r) {
            const ZESTAWY = [
              { koniec: "cm", jedn: { m: [1, 9], dm: [1, 30], cm: [5, 90] } },
              { koniec: "m", jedn: { km: [1, 6], m: [20, 900] } },
              { koniec: "mm", jedn: { cm: [1, 30], dm: [1, 2], mm: [5, 90] } },
            ];
            const z = r.pick(ZESTAWY);
            const nazwy = Object.keys(z.jedn);
            const f = (u) => DLUG[u] / DLUG[z.koniec];
            const czesci = [];
            for (let i = 0; i < 3; i++) {
              const u = nazwy[i % nazwy.length];
              czesci.push([u, r.int(...z.jedn[u])]);
            }
            const tryb = r.chance(0.5) ? "suma" : "reszta";
            const sumaCzesci = czesci.reduce((s, [u, v]) => s + v * f(u), 0);
            const zamiana = (tab) => tab.map(([u, v]) => (f(u) === 1 ? `$${v}$ ${u}` : v === 1 ? `$1$ ${u} $= ${f(u)}$ ${z.koniec}` : `$${v}$ ${u} $= ${v} \\cdot ${f(u)} = ${v * f(u)}$ ${z.koniec}`));
            if (tryb === "suma") {
              const ods = r.shuffle(czesci);
              return {
                tresc: z.koniec === "m"
                  ? `Ścieżka składa się z trzech odcinków o długościach ${ods.map(([u, v]) => `${v} ${u}`).join(", ")}. Ile metrów ma cała ścieżka?`
                  : z.koniec === "cm"
                    ? `Tata zmierzył trzy deski o długościach ${ods.map(([u, v]) => `${v} ${u}`).join(", ")}. Ile centymetrów mają razem?`
                    : `Ola narysowała trzy odcinki o długościach ${ods.map(([u, v]) => `${v} ${u}`).join(", ")}. Ile milimetrów mają razem?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Długość: ${z.koniec}` }],
                odpowiedz: { w: q(sumaCzesci) },
                wynik: `$${sumaCzesci}$ ${z.koniec}`,
                rozwiazanie: [
                  `Zamieniamy wszystkie długości na ${z.koniec}: ${zamiana(ods).join("; ")}.`,
                  `Dodajemy: $${ods.map(([u, v]) => v * f(u)).join(" + ")} = ${sumaCzesci}$ ${z.koniec}.`,
                ],
              };
            }
            const zostalo = r.int(5, 99);
            const calosc = sumaCzesci + zostalo;
            const ods = czesci.slice(0, 2);
            const razemOdc = ods.reduce((s, [u, v]) => s + v * f(u), 0);
            return {
              tresc: z.koniec === "m"
                ? `Trasa rajdu ma ${calosc} m. Rowerzyści przejechali już odcinki: ${ods.map(([u, v]) => `${v} ${u}`).join(" i ")}. Ile metrów trasy im zostało?`
                : `Z taśmy o długości ${calosc} ${z.koniec} odcięto kawałki: ${ods.map(([u, v]) => `${v} ${u}`).join(" i ")}. Ile ${DLUG_D[z.koniec]} taśmy zostało?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Zostało: ${z.koniec}` }],
              odpowiedz: { w: q(calosc - razemOdc) },
              wynik: `$${calosc - razemOdc}$ ${z.koniec}`,
              rozwiazanie: [
                `Zamieniamy ${z.koniec === "m" ? "przejechane odcinki" : "odcięte kawałki"} na ${z.koniec}: ${zamiana(ods).join("; ")}.`,
                `${z.koniec === "m" ? "Razem przejechali" : "Razem odcięto"} $${ods.map(([u, v]) => v * f(u)).join(" + ")} = ${razemOdc}$ ${z.koniec}.`,
                `Zostało $${calosc} - ${razemOdc} = ${calosc - razemOdc}$ ${z.koniec}.`,
              ],
            };
          },
        },
        {
          id: "dlugosc-linijka",
          nazwa: "Odcinek na linijce",
          opis: "Początek i koniec odcinka leżą na kreskach linijki – ile milimetrów ma odcinek.",
          generuj(r) {
            const p = r.int(5, 60), d = r.int(20, 75), k = p + d;
            const zapis = (mm) => [mm >= 10 ? `${Math.floor(mm / 10)} cm` : "", mm % 10 ? `${mm % 10} mm` : ""].filter(Boolean).join(" ");
            return {
              tresc: `Początek odcinka leży na kresce ${zapis(p)} linijki, a koniec na kresce ${zapis(k)}. Ile milimetrów ma ten odcinek?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Długość: mm" }],
              odpowiedz: { w: q(d) },
              wynik: `$${d}$ mm`,
              rozwiazanie: [
                `Zamieniamy na milimetry: ${zapis(p)} to $${p}$ mm, a ${zapis(k)} to $${k}$ mm.`,
                `Odejmujemy: $${k} - ${p} = ${d}$ mm.`,
              ],
            };
          },
        },
        {
          id: "dlugosc-trasa",
          nazwa: "Droga do szkoły",
          opis: "Droga do szkoły w obie strony przez kilka dni – zapisz wynik w kilometrach i metrach.",
          generuj(r) {
            for (;;) {
              const droga = 50 * r.int(3, 18), dni_ = r.int(2, 5);
              const razem = droga * 2 * dni_;
              if (razem < 1000) continue;
              const a = Math.floor(razem / 1000), b = razem % 1000;
              return {
                tresc: `Droga z domu do szkoły ma ${droga} m. Przez ${dni_} dni chodzisz do szkoły i wracasz tą samą drogą. Ile kilometrów i metrów przejdziesz?`,
                pola: [
                  { id: "a", typ: "liczba", etykieta: "Pełne km" },
                  { id: "b", typ: "liczba", etykieta: "Zostaje m" },
                ],
                odpowiedz: { a: q(a), b: q(b) },
                wynik: `$${a}$ km $${b}$ m`,
                rozwiazanie: [
                  `Jednego dnia: $2 \\cdot ${droga} = ${2 * droga}$ m.`,
                  `Przez ${dni_} dni: $${dni_} \\cdot ${2 * droga} = ${razem}$ m.`,
                  `${razem} m to $${a}$ km $${b}$ m.`,
                ],
              };
            }
          },
        },
      ],
    },
  ],
};
