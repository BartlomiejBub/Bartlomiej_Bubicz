// Klasa 3 (liceum i technikum) · rozdział 4 „Geometria płaska – czworokąty” – Matematyka 3, zakres podstawowy (Pazdro).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** „Ładna” odpowiedź: mianownik co najwyżej 12. */
const ladna = (v) => Math.abs(v.n) <= 100000 && v.d <= 12;

/** Trójki pitagorejskie (a, b, c) w najprostszej postaci. */
const TROJKI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];

/** Nazwy wierzchołków czworokątów. */
const NAZWY4 = [["A", "B", "C", "D"], ["K", "L", "M", "N"], ["P", "Q", "R", "S"]];

/** Współczynnik przed literą: 1 się pomija. */
const wsp = (n) => (n === 1 ? "" : String(n));

/** Liczba w tekście zadania z przecinkiem dziesiętnym: 21/2 -> "10{,}5". */
const dec = (v) => (v.d === 1 ? String(v.n) : String(v.n / v.d).replace(".", "{,}"));

const nwd = (a, b) => (b ? nwd(b, a % b) : a);

/** Nazwy wielokątów (dopełniacz bez końcówki „a”): ośmiokąt -> „ośmiokąta”. */
const WIELOKAT = { 5: "pięciokąt", 6: "sześciokąt", 7: "siedmiokąt", 8: "ośmiokąt", 9: "dziewięciokąt", 10: "dziesięciokąt", 11: "jedenastokąt", 12: "dwunastokąt", 13: "trzynastokąt", 14: "czternastokąt", 15: "piętnastokąt", 16: "szesnastokąt" };

/** Wysokości z dwoma różnymi trójkątami prostokątnymi: h -> pary [x, a], gdzie x² + h² = a². */
const WYSOKOSCI = {
  8: [[6, 10], [15, 17]],
  12: [[5, 13], [9, 15], [16, 20], [35, 37]],
  15: [[8, 17], [20, 25]],
  20: [[15, 25], [21, 29]],
  24: [[7, 25], [10, 26], [32, 40]],
};

/** Trójki (x, h, c) dla trapezu równoramiennego: x = (a − b)/2, h – wysokość, c – ramię. */
const TRAPEZ = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [9, 12, 15], [12, 16, 20], [8, 15, 17], [15, 8, 17], [7, 24, 25]];

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 4.1
    {
      id: "podzial",
      nazwa: "Podział czworokątów. Trapezoidy",
      sciaga: [
        {
          nazwa: "Rodzaje czworokątów",
          slownie: "Trapez ma co najmniej jedną parę boków równoległych, równoległobok – dwie pary. Romb to równoległobok o równych bokach, prostokąt – o równych kątach (wszystkie są proste), a kwadrat jest jednocześnie rombem i prostokątem. Czworokąt bez boków równoległych to trapezoid. Deltoid to czworokąt z dwiema parami sąsiednich boków równych; romb i kwadrat też są deltoidami.",
          przyklad: "Czworokąt o czterech równych bokach i kątach prostych jest kwadratem, a więc także rombem, prostokątem, równoległobokiem i trapezem.",
          uwaga: "Zależność działa tylko w jedną stronę: każdy kwadrat jest rombem, ale nie każdy romb jest kwadratem.",
        },
        {
          nazwa: "Suma kątów czworokąta",
          slownie: "Przekątna to odcinek łączący dwa wierzchołki, które nie sąsiadują ze sobą. W czworokącie wypukłym (takim, w którym obie przekątne leżą w środku figury) dzieli ona czworokąt na dwa trójkąty, z których każdy ma sumę kątów $180^\\circ$. Dlatego cztery kąty czworokąta dają razem $360^\\circ$.",
          tex: "\\alpha+\\beta+\\gamma+\\delta=360^\\circ",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M78.4 171.6L213.4 171.6L221.6 79L104.4 24.4Z"/><path class="l" d="M78.4 171.6L213.4 171.6L221.6 79L104.4 24.4Z"/><path class="l" d="M98.4 171.6A20 20 0 0 0 81.9 151.9"/><text class="t" x="109.8" y="151.9" text-anchor="middle">80°</text><path class="l" d="M215.2 151.7A20 20 0 0 0 193.4 171.6"/><text class="t" x="185.4" y="148.2" text-anchor="middle">95°</text><path class="l" d="M203.4 70.5A20 20 0 0 0 219.8 98.9"/><text class="t" x="175.4" y="97.2" text-anchor="middle">110°</text><path class="a" d="M100.9 44.1A20 20 0 0 0 122.5 32.8"/><text class="ta" x="124.3" y="64.1" text-anchor="middle">75°</text><text class="t" x="68.2" y="184.7" text-anchor="middle">A</text><text class="t" x="222.6" y="185.9" text-anchor="middle">B</text><text class="t" x="233.2" y="78.3" text-anchor="middle">C</text><text class="t" x="97.9" y="18.1" text-anchor="middle">D</text></svg>`,
          litery: "$\\alpha$, $\\beta$, $\\gamma$, $\\delta$ – kąty wewnętrzne czworokąta.",
          przyklad: "Kąty $80^\\circ$, $95^\\circ$ i $110^\\circ$ mają sumę $285^\\circ$, więc czwarty kąt ma $360^\\circ - 285^\\circ = 75^\\circ$.",
          uwaga: "W trójkącie suma kątów to $180^\\circ$, w czworokącie $360^\\circ$ – nie mieszaj tych liczb.",
        },
        {
          nazwa: "Deltoid",
          slownie: "Deltoid to czworokąt, który ma dwie pary sąsiednich boków równych. Jego przekątne są prostopadłe. Jedna z nich jest osią symetrii (po złożeniu figury wzdłuż niej obie połowy się pokrywają) i dzieli drugą przekątną na połowy.",
          tex: "|AB|=|AD|\\qquad|CB|=|CD|",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M150 24L99.6 72.6L150 172.6L200.4 72.6Z"/><path class="l" d="M150 24L99.6 72.6L150 172.6L200.4 72.6Z"/><path class="a" d="M150 24L150 172.6"/><path class="p" d="M99.6 72.6L200.4 72.6"/><path class="l" d="M150 63.6L159 63.6L159 72.6"/><circle class="k" cx="150" cy="72.6" r="3"/><path class="l" d="M122.4 45.8L127.2 50.8"/><path class="l" d="M172.8 50.8L177.6 45.8"/><path class="l" d="M128.9 123L122.7 126.2"/><path class="l" d="M126.9 119L120.7 122.2"/><path class="l" d="M177.3 126.2L171.1 123"/><path class="l" d="M179.3 122.2L173.1 119"/><path class="l" d="M120.8 76.1L120.8 69.1"/><path class="l" d="M124.8 76.1L124.8 69.1"/><path class="l" d="M128.8 76.1L128.8 69.1"/><path class="l" d="M171.2 76.1L171.2 69.1"/><path class="l" d="M175.2 76.1L175.2 69.1"/><path class="l" d="M179.2 76.1L179.2 69.1"/><text class="t" x="150" y="16" text-anchor="middle">A</text><text class="t" x="150" y="190.6" text-anchor="middle">C</text><text class="t" x="86.6" y="77.6" text-anchor="middle">B</text><text class="t" x="213.4" y="77.6" text-anchor="middle">D</text><text class="t" x="161" y="89.6" text-anchor="middle">E</text><text class="t" x="117.2" y="45.4" text-anchor="middle">5</text><text class="t" x="115" y="132.6" text-anchor="middle">8</text></svg>`,
          litery: "Przekątna $AC$ jest osią symetrii, a $BD$ jest do niej prostopadła. $E$ – punkt przecięcia przekątnych.",
          przyklad: "Dla $|AB|=|AD|=5$ i $|CB|=|CD|=8$ obwód to $2\\cdot5+2\\cdot8=26$.",
          uwaga: "W deltoidzie tylko jedna przekątna dzieli drugą na połowy (w równoległoboku – każda).",
        },
      ],
      jak: [
        "Zapisz, co wiadomo o bokach (równe? równoległe?) i o kątach (proste? równe?).",
        "Porównaj z definicjami: od najbardziej szczegółowej (kwadrat) do najogólniejszej (trapezoid).",
        "Gdy w zadaniu występują kąty czworokąta, wykorzystaj sumę $360^\\circ$.",
        "Gdy brakuje długości w deltoidzie lub rombie, narysuj przekątne i szukaj trójkątów prostokątnych.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Czworokąt ma wszystkie boki równej długości, jego przeciwległe boki są równoległe, ale kąty nie są proste. Ten czworokąt to: **Wybierz właściwą odpowiedź.**",
          opcje: ["prostokąt", "romb", "kwadrat", "trapez równoramienny"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Kąty czworokąta pozostają w stosunku $1 : 2 : 3 : 4$. Miara największego z nich jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$36^\\circ$", "$72^\\circ$", "$144^\\circ$", "$160^\\circ$"],
          poprawna: 2,
        },
        {
          nr: "3",
          tresc: "Trzy kąty czworokąta mają miary $100^\\circ$, $90^\\circ$ i $60^\\circ$. Czwarty kąt ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$170^\\circ$", "$250^\\circ$", "$70^\\circ$", "$110^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "4",
          tresc: "Przyjmij, że trapez to czworokąt, który ma co najmniej jedną parę boków równoległych. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Każdy kwadrat jest rombem.", litery: "PF", poprawna: 0 },
            { tekst: "Każdy romb jest prostokątem.", litery: "PF", poprawna: 1 },
            { tekst: "Każdy równoległobok jest trapezem.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "5",
          tresc: "Deltoid $ABCD$ ma boki $|AB| = |AD| = 6$ i $|CB| = |CD| = 9$. Obwód tego deltoidu jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$15$", "$21$", "$36$"],
          poprawna: 0,
        },
        {
          nr: "6",
          tresc: "Deltoid $ABCD$ ma $|AB| = |AD|$ i $|CB| = |CD|$. Kąt $A$ ma miarę $100^\\circ$, a kąt $C$ miarę $60^\\circ$. Kąt $B$ ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$100^\\circ$", "$80^\\circ$", "$160^\\circ$", "$200^\\circ$"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "7",
          punkty: 2,
          tresc: "Kąty wewnętrzne czworokąta mają miary $x$, $x + 20^\\circ$, $2x$ i $3x - 10^\\circ$. Oblicz miary tych kątów. **Zapisz obliczenia.**",
          rozwiazanie: "Suma kątów czworokąta jest równa $360^\\circ$, więc $x + (x + 20^\\circ) + 2x + (3x - 10^\\circ) = 360^\\circ$.\n\nPo uproszczeniu: $7x + 10^\\circ = 360^\\circ$, czyli $7x = 350^\\circ$ i $x = 50^\\circ$.\n\nKąty: $50^\\circ$, $50^\\circ + 20^\\circ = 70^\\circ$, $2\\cdot50^\\circ = 100^\\circ$, $3\\cdot50^\\circ - 10^\\circ = 140^\\circ$. Ich suma to $360^\\circ$.\n\nOdpowiedź: $50^\\circ$, $70^\\circ$, $100^\\circ$, $140^\\circ$.",
        },
        {
          nr: "8",
          punkty: 3,
          tresc: "Deltoid $ABCD$ ma boki $|AB| = |AD| = 10$ i $|CB| = |CD| = 17$, a jego przekątna $AC$ ma długość $21$. Oblicz długość drugiej przekątnej $BD$. **Zapisz obliczenia.**",
          rozwiazanie: "Przekątne deltoidu są prostopadłe, a $AC$ dzieli $BD$ na połowy. Niech $E$ będzie punktem przecięcia przekątnych oraz $|AE| = x$, więc $|EC| = 21 - x$.\n\nBok $BE$ jest wspólną przyprostokątną trójkątów $ABE$ i $CBE$: $10^2 - x^2 = 17^2 - (21 - x)^2$.\n\nStąd $100 - x^2 = 289 - 441 + 42x - x^2$, czyli $252 = 42x$ i $x = 6$.\n\n$|BE| = \\sqrt{10^2 - 6^2} = \\sqrt{64} = 8$, więc $|BD| = 2\\cdot8 = 16$.\n\nOdpowiedź: $|BD| = 16$.",
        },
        {
          nr: "9",
          punkty: 2,
          tresc: "W deltoidzie $ABCD$ mamy $|AB| = |AD|$ i $|CB| = |CD|$. Kąt $B$ ma miarę $105^\\circ$, a kąt $C$ jest dwa razy większy od kąta $A$. Oblicz miary wszystkich kątów deltoidu. **Zapisz obliczenia.**",
          rozwiazanie: "W deltoidzie kąty przy wierzchołkach $B$ i $D$ są równe, więc $\\angle D = \\angle B = 105^\\circ$.\n\nSuma kątów czworokąta jest równa $360^\\circ$, więc $\\angle A + \\angle C = 360^\\circ - 2\\cdot105^\\circ = 150^\\circ$.\n\nNiech $\\angle A = x$. Wtedy $\\angle C = 2x$ i $x + 2x = 150^\\circ$, czyli $x = 50^\\circ$.\n\nOdpowiedź: $\\angle A = 50^\\circ$, $\\angle B = 105^\\circ$, $\\angle C = 100^\\circ$, $\\angle D = 105^\\circ$.",
        },
      ],
      generatory: [
        {
          id: "podzial-kat",
          nazwa: "Kąt czworokąta",
          opis: "Oblicz kąt czworokąta z sumy kątów $360^\\circ$: brakujący kąt, kąty w stosunku albo kąty z niewiadomą.",
          generuj(r) {
            const [A, B, C, D] = r.pick(NAZWY4);
            const kw = `$${A}${B}${C}${D}$`;
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              for (;;) {
                const k1 = r.int(50, 140), k2 = r.int(50, 140), k3 = r.int(50, 140);
                const k4 = 360 - k1 - k2 - k3;
                if (k4 < 40 || k4 > 150) continue;
                return {
                  tresc: `Trzy kąty czworokąta ${kw} mają miary $${k1}^\\circ$, $${k2}^\\circ$ i $${k3}^\\circ$. Ile stopni ma czwarty kąt?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Czwarty kąt (w stopniach)" }],
                  odpowiedz: { w: q(k4) },
                  wynik: `$${k4}^\\circ$`,
                  rozwiazanie: [
                    "Suma kątów czworokąta jest równa $360^\\circ$.",
                    `Suma trzech danych kątów: $${k1}^\\circ + ${k2}^\\circ + ${k3}^\\circ = ${k1 + k2 + k3}^\\circ$.`,
                    `Czwarty kąt: $360^\\circ - ${k1 + k2 + k3}^\\circ = ${k4}^\\circ$.`,
                  ],
                };
              }
            }
            if (tryb === 1) {
              for (;;) {
                const p = [r.int(1, 6), r.int(1, 6), r.int(1, 6), r.int(1, 6)];
                const s = p[0] + p[1] + p[2] + p[3];
                const najw = Math.max(...p), najm = Math.min(...p);
                if (360 % s || najw === najm || (360 / s) * najw >= 170) continue;
                const u = 360 / s;
                const duzy = r.chance();
                const cel = duzy ? najw : najm;
                return {
                  tresc: `Kąty czworokąta ${kw} pozostają w stosunku $${p.join(" : ")}$. Ile stopni ma ${duzy ? "największy" : "najmniejszy"} z tych kątów?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: `${duzy ? "Największy" : "Najmniejszy"} kąt (w stopniach)` }],
                  odpowiedz: { w: q(cel * u) },
                  wynik: `$${cel * u}^\\circ$`,
                  rozwiazanie: [
                    `Kąty mają miary $${p.map((x) => `${wsp(x)}x`).join("$, $")}$, a ich suma jest równa $360^\\circ$.`,
                    `$${p.map((x) => `${wsp(x)}x`).join(" + ")} = ${s}x = 360^\\circ$, więc $x = ${u}^\\circ$.`,
                    `${duzy ? "Największy" : "Najmniejszy"} kąt: $${cel}\\cdot${u}^\\circ = ${cel * u}^\\circ$.`,
                  ],
                };
              }
            }
            for (;;) {
              const x = r.int(40, 80);
              const a = r.int(5, 50), b = r.int(5, 50);
              const c = 360 - 4 * x - a - b;
              if (c < 5 || c > 60) continue;
              const dod = [a, b, c].sort((u, v) => u - v);
              const najw = x + dod[2];
              return {
                tresc: `Kąty czworokąta ${kw} mają miary $x$, $x + ${dod[0]}^\\circ$, $x + ${dod[1]}^\\circ$ i $x + ${dod[2]}^\\circ$. Ile stopni ma największy kąt?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Największy kąt (w stopniach)" }],
                odpowiedz: { w: q(najw) },
                wynik: `$${najw}^\\circ$`,
                rozwiazanie: [
                  `Suma kątów jest równa $360^\\circ$: $x + (x + ${dod[0]}^\\circ) + (x + ${dod[1]}^\\circ) + (x + ${dod[2]}^\\circ) = 360^\\circ$.`,
                  `$4x + ${dod[0] + dod[1] + dod[2]}^\\circ = 360^\\circ$, więc $4x = ${360 - dod[0] - dod[1] - dod[2]}^\\circ$ i $x = ${x}^\\circ$.`,
                  `Największy kąt: $${x}^\\circ + ${dod[2]}^\\circ = ${najw}^\\circ$.`,
                ],
              };
            }
          },
        },
        {
          id: "podzial-deltoid",
          nazwa: "Przekątna deltoidu",
          opis: "Znasz boki deltoidu i jedną przekątną – oblicz drugą przekątną.",
          generuj(r) {
            const [A, B, C, D] = r.pick(NAZWY4);
            const h = r.pick([12, 15, 20, 24, 8]);
            const lista = WYSOKOSCI[h];
            const i = r.int(0, lista.length - 1);
            const j = r.intBez(0, lista.length - 1, i);
            const [x, a] = lista[i], [y, b] = lista[j];
            const e = x + y;
            return {
              tresc: `Deltoid $${A}${B}${C}${D}$ ma boki $|${A}${B}| = |${A}${D}| = ${a}$ i $|${C}${B}| = |${C}${D}| = ${b}$, a jego przekątna $${A}${C}$ ma długość $${e}$. Oblicz długość przekątnej $${B}${D}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: `$|${B}${D}| =$` }],
              odpowiedz: { w: q(2 * h) },
              wynik: `$|${B}${D}| = ${2 * h}$`,
              rozwiazanie: [
                `Przekątne deltoidu są prostopadłe, a $${A}${C}$ dzieli $${B}${D}$ na połowy. Niech $E$ będzie punktem ich przecięcia i $|${A}E| = x$.`,
                `Bok $${B}E$ jest wspólny dla trójkątów $${A}${B}E$ i $${C}${B}E$: $${a}^2 - x^2 = ${b}^2 - (${e} - x)^2$, skąd $x = ${x}$.`,
                `$|${B}E| = \\sqrt{${a}^2 - ${x}^2} = ${h}$.`,
                `$|${B}${D}| = 2\\cdot${h} = ${2 * h}$.`,
              ],
            };
          },
        },
        {
          id: "podzial-deltoid-kat",
          nazwa: "Kąty deltoidu",
          opis: "W deltoidzie kąty przy wierzchołkach poza osią symetrii są równe – oblicz jeden z nich z sumy kątów $360^\\circ$.",
          generuj(r) {
            const [A, B, C, D] = r.pick(NAZWY4);
            for (;;) {
              const a = r.int(50, 140), c = r.int(30, 120);
              const b = (360 - a - c) / 2;
              if (!Number.isInteger(b) || b < 40 || b > 150) continue;
              return {
                tresc: `Deltoid $${A}${B}${C}${D}$ ma $|${A}${B}| = |${A}${D}|$ i $|${C}${B}| = |${C}${D}|$. Kąt $${A}$ ma miarę $${a}^\\circ$, a kąt $${C}$ miarę $${c}^\\circ$. Ile stopni ma kąt $${B}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt $${B}$ (w stopniach)` }],
                odpowiedz: { w: q(b) },
                wynik: `$${b}^\\circ$`,
                rozwiazanie: [
                  `W deltoidzie kąty przy wierzchołkach $${B}$ i $${D}$ są równe: $\\angle ${B} = \\angle ${D}$.`,
                  `Suma kątów czworokąta jest równa $360^\\circ$, więc $2\\cdot\\angle ${B} = 360^\\circ - ${a}^\\circ - ${c}^\\circ = ${360 - a - c}^\\circ$.`,
                  `$\\angle ${B} = ${360 - a - c}^\\circ : 2 = ${b}^\\circ$.`,
                ],
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4.2
    {
      id: "trapezy",
      nazwa: "Trapezy",
      sciaga: [
        {
          nazwa: "Trapez i jego elementy",
          slownie: "Równoległe boki trapezu to podstawy, pozostałe dwa – ramiona. Wysokość to odległość między podstawami. Kąty leżące przy tym samym ramieniu dają razem $180^\\circ$.",
          tex: "\\alpha+\\delta=180^\\circ\\qquad\\beta+\\gamma=180^\\circ",
          rysunek: `<svg viewBox="0 0 300 188"><path class="w" d="M38 140L258 140L216.5 40.3L84.5 40.3Z"/><path class="l" d="M38 140L258 140L216.5 40.3L84.5 40.3Z"/><path class="a" d="M216.5 40.3L216.5 140"/><path class="l" d="M225.5 140L225.5 131L216.5 131"/><path class="a" d="M58 140A20 20 0 0 0 46.5 121.9"/><text class="ta" x="67.1" y="123.9" text-anchor="middle">α</text><path class="a" d="M76.9 56.6A18 18 0 0 0 102.5 40.3"/><text class="ta" x="104.2" y="70.6" text-anchor="middle">δ</text><path class="l" d="M251.1 123.4A18 18 0 0 0 240 140"/><text class="t" x="229.6" y="122.9" text-anchor="middle">β</text><path class="l" d="M222.6 55.1A16 16 0 0 1 200.5 40.3"/><text class="t" x="199.3" y="69.9" text-anchor="middle">γ</text><text class="t" x="148" y="161" text-anchor="middle">a</text><text class="t" x="150.5" y="31.3" text-anchor="middle">b</text><text class="t" x="50.4" y="90.1" text-anchor="middle">c</text><text class="t" x="248.3" y="90.6" text-anchor="middle">d</text><text class="ta" x="204.5" y="95.2" text-anchor="middle">h</text><text class="t" x="26.1" y="150.4" text-anchor="middle">A</text><text class="t" x="269.8" y="150.5" text-anchor="middle">B</text><text class="t" x="226.9" y="37.6" text-anchor="middle">C</text><text class="t" x="74.2" y="37.4" text-anchor="middle">D</text></svg>`,
          litery: "W trapezie $ABCD$ z $AB \\parallel CD$: $a$, $b$ – podstawy, $c$, $d$ – ramiona, $h$ – wysokość, $\\alpha$, $\\beta$, $\\gamma$, $\\delta$ – kąty przy wierzchołkach $A$, $B$, $C$, $D$.",
          przyklad: "Jeśli $\\angle A = 65^\\circ$, to $\\angle D = 180^\\circ - 65^\\circ = 115^\\circ$.",
          uwaga: "Sumę $180^\\circ$ mają kąty przy tym samym ramieniu, a nie przy tej samej podstawie.",
        },
        {
          nazwa: "Odcinek łączący środki ramion",
          slownie: "Odcinek łączący środki ramion trapezu jest równoległy do podstaw, a jego długość to średnia arytmetyczna długości podstaw.",
          tex: "|MN|=\\frac{a+b}{2}",
          rysunek: `<svg viewBox="0 0 300 166"><path class="w" d="M30 140L268 140L166 38L64 38Z"/><path class="l" d="M30 140L268 140L166 38L64 38Z"/><path class="a" d="M47 89L217 89"/><circle class="k" cx="47" cy="89" r="3"/><circle class="k" cx="217" cy="89" r="3"/><path class="l" d="M41.8 115.6L35.2 113.4"/><path class="l" d="M58.8 64.6L52.2 62.4"/><path class="l" d="M246.6 113.6L241.6 118.6"/><path class="l" d="M243.4 110.4L238.4 115.4"/><path class="l" d="M195.6 62.6L190.6 67.6"/><path class="l" d="M192.4 59.4L187.4 64.4"/><text class="t" x="149" y="159" text-anchor="middle">a = 14</text><text class="t" x="115" y="29" text-anchor="middle">b = 6</text><text class="ta" x="132" y="81" text-anchor="middle">10</text><text class="ta" x="33" y="94" text-anchor="middle">M</text><text class="ta" x="231" y="94" text-anchor="middle">N</text></svg>`,
          litery: "$a$, $b$ – długości podstaw, $M$, $N$ – środki ramion.",
          przyklad: "Dla podstaw $14$ i $6$: $|MN| = \\frac{14+6}{2} = 10$.",
          uwaga: "To średnia, a nie różnica podstaw. Gdy znasz $|MN|$ i jedną podstawę, drugą policz z $a + b = 2|MN|$.",
        },
        {
          nazwa: "Trapez równoramienny",
          slownie: "Ma równe ramiona, równe kąty przy każdej podstawie i równe przekątne. Wysokości poprowadzone z końców krótszej podstawy odcinają na dłuższej dwa jednakowe odcinki o długości $x$.",
          tex: "x=\\frac{a-b}{2}\\qquad h^2=c^2-x^2",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M70 150L230 150L180 30L120 30Z"/><path class="l" d="M70 150L230 150L180 30L120 30Z"/><path class="a" d="M120 30L120 150"/><path class="a" d="M180 30L180 150"/><path class="l" d="M111 150L111 141L120 141"/><path class="l" d="M189 150L189 141L180 141"/><path class="l" d="M98.2 91.3L91.8 88.7"/><path class="l" d="M208.2 88.7L201.8 91.3"/><text class="t" x="150" y="22" text-anchor="middle">b = 6</text><text class="t" x="61" y="90" text-anchor="middle">c = 13</text><text class="ta" x="150" y="93" text-anchor="middle">h = 12</text><text class="ta" x="95" y="170" text-anchor="middle">x = 5</text><text class="ta" x="205" y="170" text-anchor="middle">x = 5</text><text class="t" x="150" y="188" text-anchor="middle">a = 16</text></svg>`,
          litery: "$a$ – dłuższa podstawa, $b$ – krótsza podstawa, $c$ – ramię, $h$ – wysokość, $x$ – odcinek dłuższej podstawy odcięty przez wysokość.",
          przyklad: "Dla $a=16$, $b=6$, $c=13$: $x = 5$, $h = \\sqrt{13^2 - 5^2} = 12$.",
          uwaga: "Odcinki $x$ są równe tylko w trapezie równoramiennym.",
        },
        {
          nazwa: "Kąty w trapezie równoramiennym",
          slownie: "Kąty przy dłuższej podstawie są równe i ostre. Kąty przy krótszej podstawie też są równe i są rozwarte. Kąt przy dłuższej podstawie i kąt przy krótszej, leżące przy tym samym ramieniu, dają razem $180^\\circ$.",
          tex: "\\angle A=\\angle B=\\alpha\\qquad\\angle C=\\angle D=\\beta\\qquad\\alpha+\\beta=180^\\circ",
          rysunek: `<svg viewBox="0 0 300 168"><path class="w" d="M50 140L270 140L224.4 42.1L95.6 42.1Z"/><path class="l" d="M50 140L270 140L224.4 42.1L95.6 42.1Z"/><path class="l" d="M76 92.5L69.6 89.6"/><path class="l" d="M250.4 89.6L244 92.5"/><path class="a" d="M70 140A20 20 0 0 0 58.5 121.9"/><text class="ta" x="85.2" y="122.2" text-anchor="middle">65°</text><path class="a" d="M250 140A20 20 0 0 1 261.5 121.9"/><text class="ta" x="234.8" y="122.2" text-anchor="middle">65°</text><path class="l" d="M232 58.4A18 18 0 0 1 206.4 42.1"/><text class="t" x="212.7" y="79.1" text-anchor="middle">115°</text><path class="l" d="M113.6 42.1A18 18 0 0 1 88 58.4"/><text class="t" x="107.3" y="79.1" text-anchor="middle">115°</text><text class="t" x="38.1" y="150.3" text-anchor="middle">A</text><text class="t" x="281.9" y="150.3" text-anchor="middle">B</text><text class="t" x="234.7" y="39.3" text-anchor="middle">C</text><text class="t" x="85.3" y="39.3" text-anchor="middle">D</text></svg>`,
          litery: "W trapezie $ABCD$ z $AB \\parallel CD$ i $|AB| > |CD|$: $\\alpha$ – kąt przy dłuższej podstawie $AB$, $\\beta$ – kąt przy krótszej podstawie $CD$.",
          przyklad: "Dla $\\alpha = 65^\\circ$ kąty przy krótszej podstawie mają po $180^\\circ - 65^\\circ = 115^\\circ$. Kontrola: $2\\cdot65^\\circ + 2\\cdot115^\\circ = 360^\\circ$.",
          uwaga: "Kąty $A$ i $B$ leżą przy tej samej podstawie, więc są równe – nie dają razem $180^\\circ$.",
        },
        {
          nazwa: "Trapez prostokątny",
          slownie: "Jedno z ramion jest prostopadłe do podstaw i jest wysokością. Drugie ramię jest przeciwprostokątną trójkąta prostokątnego o przyprostokątnych $h$ i $a - b$.",
          tex: "c^2=h^2+(a-b)^2",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M90 150L210 150L160 30L90 30Z"/><path class="l" d="M90 150L210 150L160 30L90 30Z"/><path class="p" d="M160 30L160 150"/><path class="l" d="M99 150L99 141L90 141"/><path class="l" d="M90 39L99 39L99 30"/><path class="l" d="M169 150L169 141L160 141"/><path class="a" d="M160 150L210 150"/><text class="t" x="125" y="22" text-anchor="middle">b = 7</text><text class="t" x="63" y="95" text-anchor="middle">h = 12</text><text class="t" x="212.9" y="89.7" text-anchor="middle">c = 13</text><text class="ta" x="185" y="170" text-anchor="middle">a − b = 5</text><text class="t" x="130" y="188" text-anchor="middle">a = 12</text></svg>`,
          litery: "$a$, $b$ – podstawy, $h$ – krótsze ramię (wysokość), $c$ – dłuższe ramię.",
          przyklad: "Dla $a=12$, $b=7$, $h=12$: $c = \\sqrt{12^2 + 5^2} = 13$.",
        },
      ],
      jak: [
        "Zaznacz podstawy (boki równoległe) i ramiona.",
        "Poprowadź wysokości z końców krótszej podstawy – dostajesz prostokąt i trójkąty prostokątne.",
        "W trapezie równoramiennym odcinki na dłuższej podstawie mają długość $\\frac{a-b}{2}$ każdy.",
        "Brakujący bok oblicz z twierdzenia Pitagorasa, a gdy dany jest kąt – z funkcji trygonometrycznych.",
      ],
      zadania: [
        {
          nr: "10",
          tresc: "W trapezie $ABCD$ boki $AB$ i $CD$ są równoległe. Kąt $A$ ma miarę $72^\\circ$, a kąt $C$ miarę $115^\\circ$. Kąt $D$ ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$108^\\circ$", "$115^\\circ$", "$72^\\circ$", "$65^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "11",
          tresc: "Podstawy trapezu mają długości $18$ i $10$. Odcinek łączący środki ramion tego trapezu ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$14$", "$8$", "$28$"],
          poprawna: 1,
        },
        {
          nr: "12",
          tresc: "Odcinek łączący środki ramion trapezu ma długość $9$, a jedna z podstaw ma długość $12$. Druga podstawa ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$10{,}5$", "$3$", "$21$", "$6$"],
          poprawna: 3,
        },
        {
          nr: "13",
          tresc: "Podstawy trapezu równoramiennego mają długości $18$ i $8$, a ramię ma długość $13$. Wysokość tego trapezu jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$5$", "$\\sqrt{69}$", "$12$", "$\\sqrt{105}$"],
          poprawna: 2,
        },
        {
          nr: "14",
          tresc: "Rozważ trapez równoramienny, który nie jest prostokątem. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Kąty przy tej samej podstawie mają równe miary.", litery: "PF", poprawna: 0 },
            { tekst: "Przekątne mają równe długości.", litery: "PF", poprawna: 0 },
            { tekst: "Kąty przy tym samym ramieniu mają równe miary.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "15",
          tresc: "W trapezie równoramiennym kąt przy dłuższej podstawie ma miarę $65^\\circ$. Kąt przy krótszej podstawie ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$115^\\circ$", "$65^\\circ$", "$25^\\circ$", "$130^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "16",
          tresc: "W trapezie prostokątnym $ABCD$ podstawy $AB$ i $CD$ są równoległe, a ramię $AD$ jest do nich prostopadłe. Wiadomo, że $|AB| = 15$, $|CD| = 6$ i $|AD| = 12$. Ramię $BC$ ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$3\\sqrt{7}$", "$\\sqrt{117}$", "$21$"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "17",
          punkty: 3,
          tresc: "W trapezie równoramiennym $ABCD$ ($AB \\parallel CD$) mamy $|AB| = 21$, $|CD| = 9$, a wysokość trapezu jest równa $8$. Oblicz obwód trapezu i długość jego przekątnej $AC$. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokości poprowadzone z końców krótszej podstawy odcinają na dłuższej podstawie odcinki długości $\\frac{21 - 9}{2} = 6$.\n\nRamię: $c = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$. Obwód: $21 + 9 + 2\\cdot10 = 50$.\n\nSpodek wysokości poprowadzonej z $C$ leży na $AB$ w odległości $6 + 9 = 15$ od punktu $A$.\n\nPrzekątna: $|AC| = \\sqrt{15^2 + 8^2} = \\sqrt{289} = 17$.\n\nOdpowiedź: obwód jest równy $50$, a $|AC| = 17$.",
        },
        {
          nr: "18",
          punkty: 3,
          tresc: "W trapezie prostokątnym $ABCD$ podstawy $AB$ i $CD$ są równoległe, kąt $A$ jest prosty, $|AB| = 14$, $|CD| = 8$ oraz $\\angle B = 60^\\circ$. Oblicz wysokość trapezu i długość ramienia $BC$. **Zapisz obliczenia.**",
          rozwiazanie: "Niech $E$ będzie spodkiem wysokości poprowadzonej z wierzchołka $C$ na bok $AB$. Wtedy $|AE| = |CD| = 8$, więc $|EB| = 14 - 8 = 6$.\n\nW trójkącie prostokątnym $EBC$ kąt przy $B$ ma $60^\\circ$, a przyprostokątna $EB$ jest do niego przyległa.\n\n$|BC| = \\frac{|EB|}{\\cos 60^\\circ} = 6 : \\frac{1}{2} = 12$.\n\nWysokość: $|CE| = |EB|\\cdot\\operatorname{tg}60^\\circ = 6\\sqrt{3}$.\n\nOdpowiedź: wysokość jest równa $6\\sqrt{3}$, a $|BC| = 12$.",
        },
        {
          nr: "19",
          punkty: 2,
          tresc: "W trapezie $ABCD$ podstawy $AB$ i $CD$ są równoległe, a kąty $A$ i $D$ (przy ramieniu $AD$) pozostają w stosunku $2 : 3$. Oblicz miary kątów $A$ i $D$. **Zapisz obliczenia.**",
          rozwiazanie: "Kąty przy tym samym ramieniu trapezu dają razem $180^\\circ$. Niech $\\angle A = 2x$ i $\\angle D = 3x$.\n\nWtedy $2x + 3x = 180^\\circ$, więc $5x = 180^\\circ$ i $x = 36^\\circ$.\n\n$\\angle A = 2\\cdot36^\\circ = 72^\\circ$, $\\angle D = 3\\cdot36^\\circ = 108^\\circ$.\n\nOdpowiedź: $\\angle A = 72^\\circ$, $\\angle D = 108^\\circ$.",
        },
        {
          nr: "20",
          punkty: 2,
          tresc: "Odcinek łączący środki ramion trapezu ma długość $12$. Podstawy tego trapezu pozostają w stosunku $1 : 3$. Oblicz długości podstaw. **Zapisz obliczenia.**",
          rozwiazanie: "Odcinek łączący środki ramion ma długość $\\frac{a + b}{2}$, więc $a + b = 2\\cdot12 = 24$.\n\nNiech podstawy mają długości $x$ i $3x$. Wtedy $x + 3x = 24$, czyli $4x = 24$ i $x = 6$.\n\nPodstawy: $6$ i $3\\cdot6 = 18$. Kontrola: $\\frac{6 + 18}{2} = 12$.\n\nOdpowiedź: podstawy mają długości $6$ i $18$.",
        },
      ],
      generatory: [
        {
          id: "trapezy-linia",
          nazwa: "Środki ramion",
          opis: "Odcinek łączący środki ramion trapezu: oblicz jego długość albo długość drugiej podstawy.",
          generuj(r) {
            if (r.chance()) {
              const a = r.int(6, 30), b = r.intBez(2, 28, a);
              const mn = q(a + b, 2);
              return {
                tresc: `Podstawy trapezu mają długości $${a}$ i $${b}$. Oblicz długość odcinka łączącego środki ramion tego trapezu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$|MN| =$" }],
                odpowiedz: { w: mn },
                wynik: `$|MN| = ${mn.tex()}$`,
                rozwiazanie: [
                  "Odcinek łączący środki ramion ma długość równą średniej arytmetycznej podstaw.",
                  `$|MN| = \\frac{${a} + ${b}}{2} = \\frac{${a + b}}{2}$.`,
                  `$|MN| = ${mn.tex()}$.`,
                ],
              };
            }
            for (;;) {
              const a = r.int(6, 30), m = r.int(5, 25);
              const b = 2 * m - a;
              if (b < 2 || b === a) continue;
              return {
                tresc: `Odcinek łączący środki ramion trapezu ma długość $${m}$, a jedna z podstaw ma długość $${a}$. Oblicz długość drugiej podstawy.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Druga podstawa" }],
                odpowiedz: { w: q(b) },
                wynik: `$${b}$`,
                rozwiazanie: [
                  "Odcinek łączący środki ramion ma długość $\\frac{a + b}{2}$, więc $a + b = 2\\cdot|MN|$.",
                  `$${a} + b = 2\\cdot${m} = ${2 * m}$.`,
                  `$b = ${2 * m} - ${a} = ${b}$.`,
                ],
              };
            }
          },
        },
        {
          id: "trapezy-rownoramienny",
          nazwa: "Trapez równoramienny",
          opis: "Trapez równoramienny: oblicz wysokość, obwód albo długość dłuższej podstawy z twierdzenia Pitagorasa.",
          generuj(r) {
            const [x, h, c] = r.pick(TRAPEZ);
            const b = r.int(3, 12);
            const a = b + 2 * x;
            const tryb = r.int(0, 2);
            const odc = `Wysokości poprowadzone z końców krótszej podstawy odcinają na dłuższej podstawie odcinki długości $\\frac{${a} - ${b}}{2} = ${x}$.`;
            if (tryb === 0) {
              return {
                tresc: `W trapezie równoramiennym $ABCD$ ($AB \\parallel CD$) mamy $|AB| = ${a}$, $|CD| = ${b}$ i $|BC| = |AD| = ${c}$. Oblicz wysokość tego trapezu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wysokość" }],
                odpowiedz: { w: q(h) },
                wynik: `$${h}$`,
                rozwiazanie: [odc, `Wysokość jest przyprostokątną trójkąta o przeciwprostokątnej $${c}$ i przyprostokątnej $${x}$.`, `$h = \\sqrt{${c}^2 - ${x}^2} = ${h}$.`],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `W trapezie równoramiennym $ABCD$ ($AB \\parallel CD$) mamy $|AB| = ${a}$, $|CD| = ${b}$, a wysokość trapezu jest równa $${h}$. Oblicz obwód tego trapezu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Obwód" }],
                odpowiedz: { w: q(a + b + 2 * c) },
                wynik: `$${a + b + 2 * c}$`,
                rozwiazanie: [odc, `Ramię: $c = \\sqrt{${x}^2 + ${h}^2} = ${c}$.`, `Obwód: $${a} + ${b} + 2\\cdot${c} = ${a + b + 2 * c}$.`],
              };
            }
            return {
              tresc: `W trapezie równoramiennym $ABCD$ ($AB \\parallel CD$) mamy $|CD| = ${b}$, $|BC| = |AD| = ${c}$, a wysokość trapezu jest równa $${h}$. Oblicz długość podstawy $AB$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "$|AB| =$" }],
              odpowiedz: { w: q(a) },
              wynik: `$|AB| = ${a}$`,
              rozwiazanie: [
                `Wysokości poprowadzone z końców krótszej podstawy odcinają na $AB$ odcinki o długości $x = \\sqrt{${c}^2 - ${h}^2} = ${x}$.`,
                `$|AB| = |CD| + 2x = ${b} + 2\\cdot${x}$.`,
                `$|AB| = ${a}$.`,
              ],
            };
          },
        },
        {
          id: "trapezy-katy",
          nazwa: "Kąty trapezu",
          opis: "Kąty przy jednym ramieniu trapezu dają razem $180^\\circ$; w trapezie równoramiennym kąty przy tej samej podstawie są równe.",
          generuj(r) {
            const [A, B, C, D] = r.pick(NAZWY4);
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const a = r.intBez(40, 140, 90);
              const [p, z] = r.chance() ? [A, D] : [B, C];
              return {
                tresc: `W trapezie $${A}${B}${C}${D}$ podstawy $${A}${B}$ i $${C}${D}$ są równoległe, a kąt $${p}$ ma miarę $${a}^\\circ$. Ile stopni ma kąt $${z}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt $${z}$ (w stopniach)` }],
                odpowiedz: { w: q(180 - a) },
                wynik: `$${180 - a}^\\circ$`,
                rozwiazanie: [`Kąty $${p}$ i $${z}$ leżą przy tym samym ramieniu, a podstawy są równoległe, więc dają razem $180^\\circ$.`, `$\\angle ${z} = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$.`],
              };
            }
            if (tryb === 1) {
              const a = r.int(50, 85);
              const z = r.chance() ? C : D;
              return {
                tresc: `W trapezie równoramiennym $${A}${B}${C}${D}$ ($${A}${B} \\parallel ${C}${D}$, $|${A}${B}| > |${C}${D}|$) kąt przy dłuższej podstawie ma miarę $${a}^\\circ$. Ile stopni ma kąt $${z}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt $${z}$ (w stopniach)` }],
                odpowiedz: { w: q(180 - a) },
                wynik: `$${180 - a}^\\circ$`,
                rozwiazanie: [`Kąt przy dłuższej podstawie i kąt przy krótszej, leżące przy tym samym ramieniu, dają razem $180^\\circ$.`, `$180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$. Kąty przy krótszej podstawie są równe, więc oba mają $${180 - a}^\\circ$.`],
              };
            }
            {
              for (;;) {
                const s = r.pick([3, 4, 5, 6, 9, 10, 12, 15]);
                const p = r.int(1, s - 1);
                if (nwd(p, s) !== 1 || 2 * p >= s) continue;
                const u = 180 / s, duzy = r.chance();
                return {
                  tresc: `W trapezie $${A}${B}${C}${D}$ podstawy $${A}${B}$ i $${C}${D}$ są równoległe, a kąty $${A}$ i $${D}$ pozostają w stosunku $${p} : ${s - p}$. Ile stopni ma ${duzy ? "większy" : "mniejszy"} z tych kątów?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: `${duzy ? "Większy" : "Mniejszy"} kąt (w stopniach)` }],
                  odpowiedz: { w: q((duzy ? s - p : p) * u) },
                  wynik: `$${(duzy ? s - p : p) * u}^\\circ$`,
                  rozwiazanie: [
                    `Kąty $${A}$ i $${D}$ leżą przy tym samym ramieniu, więc dają razem $180^\\circ$. Mają miary $${wsp(p)}x$ i $${wsp(s - p)}x$.`,
                    `$${wsp(p)}x + ${wsp(s - p)}x = ${s}x = 180^\\circ$, więc $x = ${u}^\\circ$.`,
                    `${duzy ? "Większy" : "Mniejszy"} kąt: $${duzy ? s - p : p}\\cdot${u}^\\circ = ${(duzy ? s - p : p) * u}^\\circ$.`,
                  ],
                };
              }
            }
          },
        },
        {
          id: "trapezy-prostokatny",
          nazwa: "Trapez prostokątny",
          opis: "Trapez prostokątny: z twierdzenia Pitagorasa oblicz dłuższe ramię, wysokość albo długość dłuższej podstawy.",
          generuj(r) {
            for (;;) {
              const [p, s, c0] = r.pick(TROJKI);
              const k = r.int(1, 2);
              const [u, h] = r.chance() ? [p * k, s * k] : [s * k, p * k];
              const c = c0 * k;
              if (c > 40) continue;
              const b = r.int(3, 12), a = b + u;
              const wstep = `W trapezie prostokątnym $ABCD$ podstawy $AB$ i $CD$ są równoległe, a ramię $AD$ jest do nich prostopadłe.`;
              const roznica = `Poprowadź z wierzchołka $C$ wysokość $CE$ na podstawę $AB$. Wtedy $|AE| = |CD| = ${b}$, więc $|EB| = ${a} - ${b} = ${u}$, a $|CE| = |AD| = ${h}$.`;
              const tryb = r.int(0, 2);
              if (tryb === 0) {
                return {
                  tresc: `${wstep} Wiadomo, że $|AB| = ${a}$, $|CD| = ${b}$ i $|AD| = ${h}$. Oblicz długość ramienia $BC$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "$|BC| =$" }],
                  odpowiedz: { w: q(c) },
                  wynik: `$|BC| = ${c}$`,
                  rozwiazanie: [roznica, `Trójkąt $EBC$ jest prostokątny, a $BC$ jest jego przeciwprostokątną.`, `$|BC| = \\sqrt{${u}^2 + ${h}^2} = ${c}$.`],
                };
              }
              if (tryb === 1) {
                return {
                  tresc: `${wstep} Wiadomo, że $|AB| = ${a}$, $|CD| = ${b}$ i $|BC| = ${c}$. Oblicz wysokość trapezu, czyli długość ramienia $AD$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "$|AD| =$" }],
                  odpowiedz: { w: q(h) },
                  wynik: `$|AD| = ${h}$`,
                  rozwiazanie: [`Poprowadź z wierzchołka $C$ wysokość $CE$ na podstawę $AB$. Wtedy $|EB| = ${a} - ${b} = ${u}$, a $|CE| = |AD|$.`, `W trójkącie prostokątnym $EBC$ przeciwprostokątna $BC$ ma długość $${c}$.`, `$|AD| = |CE| = \\sqrt{${c}^2 - ${u}^2} = ${h}$.`],
                };
              }
              return {
                tresc: `${wstep} Wiadomo, że $|CD| = ${b}$, $|AD| = ${h}$ i $|BC| = ${c}$. Oblicz długość podstawy $AB$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$|AB| =$" }],
                odpowiedz: { w: q(a) },
                wynik: `$|AB| = ${a}$`,
                rozwiazanie: [`Poprowadź z wierzchołka $C$ wysokość $CE$ na podstawę $AB$. Wtedy $|CE| = |AD| = ${h}$ i $|AE| = |CD| = ${b}$.`, `$|EB| = \\sqrt{${c}^2 - ${h}^2} = ${u}$.`, `$|AB| = |AE| + |EB| = ${b} + ${u} = ${a}$.`],
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4.3
    {
      id: "rownolegloboki",
      nazwa: "Równoległoboki",
      sciaga: [
        {
          nazwa: "Własności równoległoboku",
          slownie: "Przeciwległe boki są równe i równoległe, przeciwległe kąty są równe, a kąty przy tym samym boku dają razem $180^\\circ$. Przekątne dzielą się na połowy.",
          tex: "|AB|=|CD|\\qquad|BC|=|AD|\\qquad\\alpha=\\gamma\\qquad\\alpha+\\beta=180^\\circ",
          rysunek: `<svg viewBox="0 0 300 168"><path class="w" d="M24 146L204 146L239.9 47.3L59.9 47.3Z"/><path class="l" d="M24 146L204 146L239.9 47.3L59.9 47.3Z"/><path class="p" d="M24 146L239.9 47.3"/><path class="p" d="M204 146L59.9 47.3"/><circle class="k" cx="132" cy="96.7" r="3.5"/><path class="l" d="M114 149.5L114 142.5"/><path class="l" d="M149.9 50.8L149.9 43.8"/><path class="l" d="M44.5 100L37.9 97.6"/><path class="l" d="M46 95.7L39.4 93.4"/><path class="l" d="M224.5 100L217.9 97.6"/><path class="l" d="M226 95.7L219.4 93.4"/><path class="a" d="M79.6 125L76.3 117.7"/><path class="a" d="M187.6 75.6L184.3 68.4"/><path class="a" d="M172.1 119.3L167.6 125.9"/><path class="a" d="M168.4 116.8L163.9 123.4"/><path class="a" d="M100.1 70L95.5 76.6"/><path class="a" d="M96.3 67.4L91.8 74"/><path class="a" d="M44 146A20 20 0 0 0 30.8 127.2"/><path class="a" d="M219.9 47.3A20 20 0 0 0 233.1 66.1"/><path class="l" d="M210.2 129.1A18 18 0 0 0 186 146"/><text class="t" x="187.5" y="110.2" text-anchor="middle">110°</text><path class="l" d="M53.8 64.2A18 18 0 0 0 77.9 47.3"/><text class="t" x="76.4" y="93.2" text-anchor="middle">110°</text><text class="t" x="12.2" y="156.4" text-anchor="middle">A</text><text class="t" x="214.7" y="158.4" text-anchor="middle">B</text><text class="t" x="251.7" y="47" text-anchor="middle">C</text><text class="t" x="49.2" y="45" text-anchor="middle">D</text><text class="t" x="136" y="88.7" text-anchor="middle">S</text><text class="ta" x="58.7" y="115.1" text-anchor="middle">70°</text><text class="ta" x="205.2" y="88.3" text-anchor="middle">70°</text></svg>`,
          litery: "$\\alpha$, $\\beta$, $\\gamma$ – kąty przy wierzchołkach $A$, $B$, $C$ równoległoboku $ABCD$; $S$ – punkt przecięcia przekątnych, $|AS|=|SC|$, $|BS|=|SD|$.",
          przyklad: "Jeśli $\\alpha = 70^\\circ$, to $\\gamma = 70^\\circ$ oraz $\\beta = \\angle D = 180^\\circ - 70^\\circ = 110^\\circ$.",
          uwaga: "Przekątne równoległoboku na ogół nie są równe ani prostopadłe.",
        },
        {
          nazwa: "Prostokąt i kwadrat",
          slownie: "W prostokącie wszystkie kąty są proste, a przekątne są równe i dzielą się na połowy. Przekątną liczymy z twierdzenia Pitagorasa. Kwadrat to prostokąt o równych bokach; jego przekątne są dodatkowo prostopadłe i tworzą z bokami kąty $45^\\circ$.",
          tex: "d=\\sqrt{a^2+b^2}\\qquad d=a\\sqrt{2}",
          rysunek: `<svg viewBox="0 0 300 140"><path class="w" d="M16 112L128 112L128 28L16 28Z"/><path class="l" d="M16 112L128 112L128 28L16 28Z"/><path class="a" d="M16 112L128 28"/><path class="p" d="M128 112L16 28"/><path class="l" d="M119 112L119 103L128 103"/><text class="t" x="72" y="130" text-anchor="middle">8</text><text class="t" x="141" y="75" text-anchor="middle">6</text><text class="ta" x="86.9" y="44.9" text-anchor="middle">10</text><path class="w" d="M186 112L256 112L256 42L186 42Z"/><path class="l" d="M186 112L256 112L256 42L186 42Z"/><path class="a" d="M186 112L256 42"/><path class="p" d="M256 112L186 42"/><path class="l" d="M247 112L247 103L256 103"/><path class="l" d="M221 115.5L221 108.5"/><path class="l" d="M259.5 77L252.5 77"/><path class="l" d="M221 38.5L221 45.5"/><path class="l" d="M182.5 77L189.5 77"/><text class="t" x="221" y="130" text-anchor="middle">5</text><text class="ta" x="274" y="35" text-anchor="middle">5√2</text></svg>`,
          litery: "$a$, $b$ – boki prostokąta, $d$ – przekątna; drugi wzór dotyczy kwadratu o boku $a$.",
          przyklad: "Dla boków $6$ i $8$: $d = \\sqrt{36 + 64} = 10$. Dla kwadratu o boku $5$: $d = 5\\sqrt{2}$.",
        },
        {
          nazwa: "Romb",
          slownie: "Romb ma cztery równe boki. Jego przekątne są prostopadłe, dzielą się na połowy i są dwusiecznymi kątów. Bok jest przeciwprostokątną trójkąta o przyprostokątnych równych połowom przekątnych.",
          tex: "a^2=\\left(\\frac{e}{2}\\right)^2+\\left(\\frac{f}{2}\\right)^2",
          rysunek: `<svg viewBox="0 0 300 168"><path class="w" d="M54 86L150 158L246 86L150 14Z"/><path class="l" d="M54 86L150 158L246 86L150 14Z"/><path class="p" d="M54 86L246 86"/><path class="p" d="M150 158L150 14"/><path class="l" d="M159 86L159 77L150 77"/><path class="l" d="M99.9 124.8L104.1 119.2"/><path class="l" d="M200.1 124.8L195.9 119.2"/><path class="l" d="M200.1 47.2L195.9 52.8"/><path class="l" d="M99.9 47.2L104.1 52.8"/><path class="a" d="M150 86L246 86"/><path class="a" d="M150 86L150 14"/><text class="ta" x="198" y="104" text-anchor="middle">8</text><text class="ta" x="161" y="55" text-anchor="middle">6</text><text class="t" x="228" y="147" text-anchor="middle">a = 10</text></svg>`,
          litery: "$a$ – bok rombu, $e$, $f$ – jego przekątne. Na rysunku liczby $8$ i $6$ to połowy przekątnych ($e = 16$, $f = 12$).",
          przyklad: "Dla $e = 16$ i $f = 12$: $a = \\sqrt{8^2 + 6^2} = 10$.",
          uwaga: "W trójkącie prostokątnym liczą się połowy przekątnych, a nie całe przekątne.",
        },
        {
          nazwa: "Wysokość równoległoboku",
          slownie: "Wysokość opuszczona na bok $a$ jest prostopadła do tego boku. Razem z drugim bokiem $b$ tworzy trójkąt prostokątny, w którym $b$ jest przeciwprostokątną, a kąt ostry równoległoboku leży naprzeciw wysokości. Wysokość opuszczona na bok $b$ liczy się tak samo, tylko z bokiem $a$.",
          tex: "h_a=b\\sin\\alpha\\qquad h_b=a\\sin\\alpha",
          rysunek: `<svg viewBox="0 0 300 172"><path class="w" d="M22 146L192 146L260 28.2L90 28.2Z"/><path class="l" d="M22 146L192 146L260 28.2L90 28.2Z"/><path class="a" d="M90 28.2L90 146"/><path class="l" d="M99 146L99 137L90 137"/><path class="a" d="M192 146L64.5 72.4"/><path class="l" d="M60 80.2L67.8 84.7L72.3 76.9"/><path class="l" d="M46 146A24 24 0 0 0 34 125.2"/><text class="t" x="59.1" y="136.1" text-anchor="middle">α</text><text class="t" x="107" y="166" text-anchor="middle">a</text><text class="t" x="45.6" y="86.2" text-anchor="middle">b</text><text class="ta" x="103" y="59.2" text-anchor="middle">h<tspan dy="3" font-size="10">a</tspan></text><text class="ta" x="130.3" y="131.2" text-anchor="middle">h<tspan dy="3" font-size="10">b</tspan></text><text class="t" x="10.3" y="156.8" text-anchor="middle">A</text><text class="t" x="200.5" y="160.9" text-anchor="middle">B</text><text class="t" x="271.7" y="27.5" text-anchor="middle">C</text><text class="t" x="81.5" y="23.4" text-anchor="middle">D</text></svg>`,
          litery: "$a$, $b$ – sąsiednie boki, $h_a$ – wysokość opuszczona na bok $a$, $h_b$ – wysokość opuszczona na bok $b$, $\\alpha$ – kąt ostry równoległoboku.",
          przyklad: "Dla $a = 10$, $b = 8$ i $\\alpha = 60^\\circ$: $h_a = 8\\cdot\\sin60^\\circ = 4\\sqrt{3}$ oraz $h_b = 10\\cdot\\sin60^\\circ = 5\\sqrt{3}$.",
          uwaga: "Wysokość opuszczona na bok $a$ zależy od drugiego boku $b$, a nie od $a$. Jest zawsze krótsza od tego drugiego boku (bo to przeciwprostokątna).",
        },
      ],
      jak: [
        "Narysuj figurę i zaznacz dane. Rozpoznaj, czy to równoległobok, romb czy prostokąt.",
        "Dla kątów użyj własności: przeciwległe są równe, sąsiednie dają razem $180^\\circ$.",
        "Gdy w zadaniu są przekątne rombu albo prostokąta, wyróżnij trójkąt prostokątny i użyj twierdzenia Pitagorasa.",
        "Wysokość równoległoboku znajdź z trójkąta prostokątnego, używając sinusa kąta ostrego.",
      ],
      zadania: [
        {
          nr: "21",
          tresc: "W równoległoboku $ABCD$ kąt $A$ ma miarę $68^\\circ$. Kąt $B$ ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$68^\\circ$", "$112^\\circ$", "$22^\\circ$", "$292^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "22",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "W każdym prostokącie przekątne są prostopadłe.", litery: "PF", poprawna: 1 },
            { tekst: "W każdym rombie przekątne są prostopadłe.", litery: "PF", poprawna: 0 },
            { tekst: "W każdym równoległoboku przekątne dzielą się na połowy.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "23",
          tresc: "Przekątne rombu mają długości $10$ i $24$. Bok tego rombu ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$17$", "$26$", "$34$", "$13$"],
          poprawna: 3,
        },
        {
          nr: "24",
          tresc: "Boki prostokąta mają długości $9$ i $12$. Przekątna tego prostokąta ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$21$", "$3\\sqrt{7}$", "$108$"],
          poprawna: 0,
        },
        {
          nr: "25",
          tresc: "Boki równoległoboku mają długości $12$ i $8$, a jego kąt ostry ma miarę $30^\\circ$. Wysokość opuszczona na dłuższy bok jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$4\\sqrt{3}$", "$4$", "$8$"],
          poprawna: 2,
        },
        {
          nr: "26",
          tresc: "W równoległoboku $ABCD$ kąt $A$ jest trzy razy większy od kąta $B$. Kąt $C$ ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$45^\\circ$", "$135^\\circ$", "$60^\\circ$", "$120^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "27",
          tresc: "Przekątna rombu tworzy z jego bokiem kąt $25^\\circ$. Kąt rozwarty tego rombu ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$130^\\circ$", "$50^\\circ$", "$155^\\circ$", "$65^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "28",
          tresc: "Bok kwadratu ma długość $5$. Przekątna tego kwadratu ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$", "$25$", "$5\\sqrt{2}$", "$\\frac{5\\sqrt{2}}{2}$"],
          poprawna: 2,
        },
        {
          nr: "29",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "W każdym prostokącie przekątne mają równe długości.", litery: "PF", poprawna: 0 },
            { tekst: "W każdym równoległoboku przekątne mają równe długości.", litery: "PF", poprawna: 1 },
            { tekst: "W każdym rombie przekątna dzieli kąt rombu na dwa równe kąty.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "30",
          punkty: 2,
          tresc: "Bok rombu ma długość $17$, a jedna z jego przekątnych ma długość $30$. Oblicz długość drugiej przekątnej. **Zapisz obliczenia.**",
          rozwiazanie: "Przekątne rombu są prostopadłe i dzielą się na połowy. Bok rombu jest więc przeciwprostokątną trójkąta, którego przyprostokątnymi są połowy przekątnych.\n\nPołowa danej przekątnej ma długość $15$, a połowa drugiej: $\\sqrt{17^2 - 15^2} = \\sqrt{64} = 8$.\n\nDruga przekątna ma więc długość $2\\cdot8 = 16$.\n\nOdpowiedź: $16$.",
        },
        {
          nr: "31",
          punkty: 3,
          tresc: "W równoległoboku $ABCD$ mamy $|AB| = 14$, $|AD| = 6\\sqrt{2}$ i $\\angle DAB = 45^\\circ$. Oblicz długość wysokości poprowadzonej z wierzchołka $D$ na bok $AB$ oraz długość krótszej przekątnej. **Zapisz obliczenia.**",
          rozwiazanie: "Niech $E$ będzie spodkiem wysokości z wierzchołka $D$ na bok $AB$. W trójkącie prostokątnym $AED$ przeciwprostokątna ma długość $6\\sqrt{2}$, a kąt przy $A$ ma $45^\\circ$.\n\n$|DE| = 6\\sqrt{2}\\cdot\\sin45^\\circ = 6\\sqrt{2}\\cdot\\frac{\\sqrt{2}}{2} = 6$ oraz $|AE| = 6\\sqrt{2}\\cdot\\cos45^\\circ = 6$.\n\nPunkt $E$ leży między $A$ i $B$, $|EB| = 14 - 6 = 8$, więc $|BD| = \\sqrt{8^2 + 6^2} = 10$.\n\nDrugą przekątną liczymy podobnie: spodek wysokości z $C$ leży w odległości $14 + 6 = 20$ od $A$, więc $|AC| = \\sqrt{20^2 + 6^2} = \\sqrt{436}$, a $\\sqrt{436} > 10$.\n\nOdpowiedź: wysokość jest równa $6$, a krótsza przekątna to $BD$ i $|BD| = 10$.",
        },
        {
          nr: "32",
          punkty: 2,
          tresc: "Przekątna prostokąta ma długość $20$, a jego boki pozostają w stosunku $3 : 4$. Oblicz długości boków tego prostokąta. **Zapisz obliczenia.**",
          rozwiazanie: "Niech boki mają długości $3x$ i $4x$. Przekątna jest przeciwprostokątną trójkąta o przyprostokątnych $3x$ i $4x$.\n\n$(3x)^2 + (4x)^2 = 20^2$, czyli $25x^2 = 400$, więc $x^2 = 16$ i $x = 4$.\n\nBoki: $3\\cdot4 = 12$ i $4\\cdot4 = 16$. Kontrola: $12^2 + 16^2 = 144 + 256 = 400 = 20^2$.\n\nOdpowiedź: boki mają długości $12$ i $16$.",
        },
        {
          nr: "33",
          punkty: 3,
          tresc: "Romb ma bok długości $8$, a jego kąt ostry ma miarę $60^\\circ$. Oblicz długości przekątnych tego rombu. **Zapisz obliczenia.**",
          rozwiazanie: "Niech $ABCD$ będzie rombem, $\\angle DAB = 60^\\circ$ i $|AB| = |AD| = 8$. Trójkąt $ABD$ ma dwa równe boki i kąt $60^\\circ$ między nimi, więc jest równoboczny: $|BD| = 8$.\n\nPrzekątne rombu przecinają się w punkcie $S$ pod kątem prostym i dzielą się na połowy, więc $|BS| = 4$.\n\nW trójkącie prostokątnym $ABS$: $|AS| = \\sqrt{8^2 - 4^2} = \\sqrt{48} = 4\\sqrt{3}$, więc $|AC| = 2\\cdot4\\sqrt{3} = 8\\sqrt{3}$.\n\nOdpowiedź: krótsza przekątna ma długość $8$, a dłuższa $8\\sqrt{3}$.",
        },
      ],
      generatory: [
        {
          id: "rownolegloboki-przekatne",
          nazwa: "Romb i prostokąt",
          opis: "Oblicz bok lub przekątną rombu albo prostokąta, korzystając z twierdzenia Pitagorasa.",
          generuj(r) {
            for (;;) {
              const [p, s, c0] = r.pick(TROJKI);
              const k = r.int(1, 2);
              const [u, v] = r.chance() ? [p * k, s * k] : [s * k, p * k];
              const c = c0 * k;
              if (c > 40) continue;
              const [A, B, C, D] = r.pick(NAZWY4);
              const tryb = r.int(0, 3);
              if (tryb === 0) {
                return {
                  tresc: `Przekątne rombu $${A}${B}${C}${D}$ mają długości $|${A}${C}| = ${2 * u}$ i $|${B}${D}| = ${2 * v}$. Oblicz długość boku tego rombu.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: `$|${A}${B}| =$` }],
                  odpowiedz: { w: q(c) },
                  wynik: `$|${A}${B}| = ${c}$`,
                  rozwiazanie: [
                    `Przekątne rombu są prostopadłe i dzielą się na połowy: połowy mają długości $${u}$ i $${v}$.`,
                    `Bok jest przeciwprostokątną trójkąta o przyprostokątnych $${u}$ i $${v}$.`,
                    `$|${A}${B}| = \\sqrt{${u}^2 + ${v}^2} = ${c}$.`,
                  ],
                };
              }
              if (tryb === 1) {
                return {
                  tresc: `Bok rombu $${A}${B}${C}${D}$ ma długość $${c}$, a jedna z przekątnych ma długość $|${A}${C}| = ${2 * u}$. Oblicz długość drugiej przekątnej $${B}${D}$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: `$|${B}${D}| =$` }],
                  odpowiedz: { w: q(2 * v) },
                  wynik: `$|${B}${D}| = ${2 * v}$`,
                  rozwiazanie: [
                    `Przekątne rombu są prostopadłe i dzielą się na połowy. Połowa przekątnej $${A}${C}$ ma długość $${u}$.`,
                    `Połowa drugiej przekątnej: $\\sqrt{${c}^2 - ${u}^2} = ${v}$.`,
                    `$|${B}${D}| = 2\\cdot${v} = ${2 * v}$.`,
                  ],
                };
              }
              if (tryb === 2) {
                return {
                  tresc: `Boki prostokąta $${A}${B}${C}${D}$ mają długości $|${A}${B}| = ${u}$ i $|${B}${C}| = ${v}$. Oblicz długość jego przekątnej.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: `$|${A}${C}| =$` }],
                  odpowiedz: { w: q(c) },
                  wynik: `$|${A}${C}| = ${c}$`,
                  rozwiazanie: [
                    `Przekątna jest przeciwprostokątną trójkąta prostokątnego $${A}${B}${C}$.`,
                    `$|${A}${C}| = \\sqrt{${u}^2 + ${v}^2} = ${c}$.`,
                  ],
                };
              }
              return {
                tresc: `Przekątna prostokąta $${A}${B}${C}${D}$ ma długość $${c}$, a bok $|${A}${B}| = ${u}$. Oblicz długość boku $${B}${C}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `$|${B}${C}| =$` }],
                odpowiedz: { w: q(v) },
                wynik: `$|${B}${C}| = ${v}$`,
                rozwiazanie: [
                  `Trójkąt $${A}${B}${C}$ jest prostokątny, a $${A}${C}$ jest jego przeciwprostokątną.`,
                  `$|${B}${C}| = \\sqrt{${c}^2 - ${u}^2} = ${v}$.`,
                ],
              };
            }
          },
        },
        {
          id: "rownolegloboki-wysokosc",
          nazwa: "Wysokość równoległoboku",
          opis: "Znasz kąt ostry (30°, 45° albo 60°) i bok równoległoboku – oblicz wysokość.",
          generuj(r) {
            const alfa = r.pick([30, 45, 60]);
            const [A, B, C, D] = r.pick(NAZWY4);
            const a = r.int(8, 24);
            let b, bTex, h, hTex, pole, krok;
            if (alfa === 30) {
              b = r.int(3, 20);
              bTex = String(b);
              h = q(b, 2);
              hTex = h.tex();
              pole = { id: "w", typ: "liczba", etykieta: "Wysokość" };
              krok = `$h_a = ${b}\\cdot\\sin30^\\circ = ${b}\\cdot\\frac{1}{2} = ${hTex}$.`;
            } else if (alfa === 45) {
              const t = r.int(2, 12);
              b = t;
              bTex = `${t}\\sqrt{2}`;
              h = q(t);
              hTex = String(t);
              pole = { id: "w", typ: "liczba", etykieta: "Wysokość" };
              krok = `$h_a = ${t}\\sqrt{2}\\cdot\\sin45^\\circ = ${t}\\sqrt{2}\\cdot\\frac{\\sqrt{2}}{2} = ${t}$.`;
            } else {
              const t = r.int(2, 10);
              b = 2 * t;
              bTex = String(2 * t);
              h = q(t);
              hTex = `${wsp(t)}\\sqrt{3}`;
              pole = { id: "w", typ: "liczba", etykieta: "$h_a = k\\sqrt{3}$, gdzie $k =$" };
              krok = `$h_a = ${2 * t}\\cdot\\sin60^\\circ = ${2 * t}\\cdot\\frac{\\sqrt{3}}{2} = ${hTex}$.`;
            }
            return {
              tresc: `W równoległoboku $${A}${B}${C}${D}$ mamy $|${A}${B}| = ${a}$, $|${A}${D}| = ${bTex}$ i $\\angle ${D}${A}${B} = ${alfa}^\\circ$. Oblicz wysokość poprowadzoną z wierzchołka $${D}$ na bok $${A}${B}$.${alfa === 60 ? ` Wynik zapisz w postaci $k\\sqrt{3}$.` : ""}`,
              pola: [pole],
              odpowiedz: { w: h },
              wynik: `$h_a = ${hTex}$`,
              rozwiazanie: [
                `Niech $E$ będzie spodkiem wysokości z wierzchołka $${D}$. Trójkąt $${A}E${D}$ jest prostokątny, a jego przeciwprostokątna $${A}${D}$ ma długość $${bTex}$.`,
                `Wysokość $${D}E$ leży naprzeciw kąta $${alfa}^\\circ$, więc $h_a = |${A}${D}|\\cdot\\sin${alfa}^\\circ$.`,
                krok,
              ],
            };
          },
        },
        {
          id: "rownolegloboki-katy",
          nazwa: "Kąty równoległoboku, rombu i prostokąta",
          opis: "Kąty równoległoboku (przeciwległe są równe, sąsiednie dają $180^\\circ$), rombu (przekątna dzieli kąt na pół) i prostokąta.",
          generuj(r) {
            const [A, B, C, D] = r.pick(NAZWY4);
            const kw = `$${A}${B}${C}${D}$`;
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              const a = r.intBez(40, 140, 90);
              const cel = r.pick([B, C, D]);
              const w = cel === C ? a : 180 - a;
              return {
                tresc: `W równoległoboku ${kw} kąt $${A}$ ma miarę $${a}^\\circ$. Ile stopni ma kąt $${cel}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt $${cel}$ (w stopniach)` }],
                odpowiedz: { w: q(w) },
                wynik: `$${w}^\\circ$`,
                rozwiazanie: cel === C
                  ? [`Kąty $${A}$ i $${C}$ leżą naprzeciw siebie, a w równoległoboku kąty przeciwległe są równe.`, `$\\angle ${C} = \\angle ${A} = ${a}^\\circ$.`]
                  : [`Kąty $${A}$ i $${cel}$ leżą przy tym samym boku, więc dają razem $180^\\circ$.`, `$\\angle ${cel} = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$.`],
              };
            }
            if (tryb === 1) {
              const d = r.int(1, 8) * 10;
              const rozw = (180 + d) / 2, ostry = (180 - d) / 2;
              return {
                tresc: `W równoległoboku ${kw} kąt rozwarty jest o $${d}^\\circ$ większy od kąta ostrego. Ile stopni ma kąt rozwarty?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Kąt rozwarty (w stopniach)" }],
                odpowiedz: { w: q(rozw) },
                wynik: `$${rozw}^\\circ$`,
                rozwiazanie: [
                  `Kąty sąsiednie dają razem $180^\\circ$. Niech kąt ostry ma $x$, wtedy kąt rozwarty ma $x + ${d}^\\circ$.`,
                  `$x + (x + ${d}^\\circ) = 180^\\circ$, więc $2x = ${180 - d}^\\circ$ i $x = ${ostry}^\\circ$.`,
                  `Kąt rozwarty: $${ostry}^\\circ + ${d}^\\circ = ${rozw}^\\circ$.`,
                ],
              };
            }
            if (tryb === 2) {
              const x = r.int(15, 44);
              const ostry = r.chance();
              const w = ostry ? 2 * x : 180 - 2 * x;
              const cel = ostry ? `${D}${A}${B}` : `${A}${B}${C}`;
              return {
                tresc: `W rombie ${kw} przekątna $${A}${C}$ tworzy z bokiem $${A}${B}$ kąt $${x}^\\circ$. Ile stopni ma kąt $${cel}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt $${cel}$ (w stopniach)` }],
                odpowiedz: { w: q(w) },
                wynik: `$${w}^\\circ$`,
                rozwiazanie: ostry
                  ? [`Przekątna rombu jest dwusieczną jego kąta, więc kąt $${D}${A}${B}$ jest dwa razy większy od kąta $${C}${A}${B}$.`, `$\\angle ${D}${A}${B} = 2\\cdot${x}^\\circ = ${w}^\\circ$.`]
                  : [`Przekątna jest dwusieczną kąta $${D}${A}${B}$, więc $\\angle ${D}${A}${B} = 2\\cdot${x}^\\circ = ${2 * x}^\\circ$.`, `Kąty sąsiednie rombu (równoległoboku) dają razem $180^\\circ$: $\\angle ${A}${B}${C} = 180^\\circ - ${2 * x}^\\circ = ${w}^\\circ$.`],
              };
            }
            const x = r.int(20, 70);
            return {
              tresc: `W prostokącie ${kw} przekątna $${A}${C}$ tworzy z bokiem $${A}${B}$ kąt $${x}^\\circ$. Ile stopni ma kąt między przekątną $${A}${C}$ a bokiem $${B}${C}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Kąt (w stopniach)" }],
              odpowiedz: { w: q(90 - x) },
              wynik: `$${90 - x}^\\circ$`,
              rozwiazanie: [`Trójkąt $${A}${B}${C}$ jest prostokątny, bo kąt $${B}$ jest prosty.`, `Kąty ostre trójkąta prostokątnego dają razem $90^\\circ$: $\\angle ${B}${C}${A} = 90^\\circ - ${x}^\\circ = ${90 - x}^\\circ$.`],
            };
          },
        },
        {
          id: "rownolegloboki-kwadrat",
          nazwa: "Przekątna kwadratu",
          opis: "Przekątna kwadratu ma długość $a\\sqrt{2}$ – oblicz przekątną, bok albo obwód kwadratu.",
          generuj(r) {
            const [A, B, C, D] = r.pick(NAZWY4);
            const kw = `$${A}${B}${C}${D}$`;
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const a = r.int(3, 15);
              return {
                tresc: `Bok kwadratu ${kw} ma długość $${a}$. Przekątna tego kwadratu ma długość $m\\sqrt{2}$. Ile wynosi $m$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$m =$" }],
                odpowiedz: { w: q(a) },
                wynik: `$m = ${a}$`,
                rozwiazanie: [`Przekątna kwadratu to przeciwprostokątna trójkąta o przyprostokątnych $${a}$ i $${a}$.`, `$|${A}${C}| = \\sqrt{${a}^2 + ${a}^2} = ${a}\\sqrt{2}$.`, `Zatem $m = ${a}$.`],
              };
            }
            if (tryb === 1) {
              const k = r.int(2, 12);
              return {
                tresc: `Przekątna kwadratu ${kw} ma długość $${2 * k}$. Bok tego kwadratu ma długość $m\\sqrt{2}$. Ile wynosi $m$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$m =$" }],
                odpowiedz: { w: q(k) },
                wynik: `$m = ${k}$`,
                rozwiazanie: [`Przekątna kwadratu o boku $a$ ma długość $a\\sqrt{2}$, więc $a\\sqrt{2} = ${2 * k}$.`, `$a = \\frac{${2 * k}}{\\sqrt{2}} = \\frac{${2 * k}\\sqrt{2}}{2} = ${k}\\sqrt{2}$.`, `Zatem $m = ${k}$.`],
              };
            }
            const m = r.int(2, 14);
            return {
              tresc: `Przekątna kwadratu ${kw} ma długość $${m}\\sqrt{2}$. Oblicz obwód tego kwadratu.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Obwód" }],
              odpowiedz: { w: q(4 * m) },
              wynik: `$${4 * m}$`,
              rozwiazanie: [`Przekątna kwadratu o boku $a$ ma długość $a\\sqrt{2}$, więc $a\\sqrt{2} = ${m}\\sqrt{2}$ i $a = ${m}$.`, `Obwód: $4\\cdot${m} = ${4 * m}$.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4.4
    {
      id: "wielokaty",
      nazwa: "Wielokąty. Wielokąt foremny",
      sciaga: [
        {
          nazwa: "Suma kątów wielokąta",
          slownie: "Wielokąt wypukły to taki, w którym każda przekątna leży wewnątrz figury. Przekątne wychodzące z jednego wierzchołka dzielą wielokąt wypukły o $n$ bokach na $n - 2$ trójkąty. Każdy ma sumę kątów $180^\\circ$.",
          tex: "S_n=(n-2)\\cdot180^\\circ",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M78 26L186 19.5L227 82.2Z"/><path class="w2" d="M78 26L227 82.2L181.7 142.6Z"/><path class="w" d="M78 26L181.7 142.6L93.1 147Z"/><path class="w2" d="M78 26L93.1 147L49.9 80Z"/><path class="l" d="M78 26L186 19.5L227 82.2L181.7 142.6L93.1 147L49.9 80Z"/><path class="p" d="M78 26L227 82.2"/><path class="p" d="M78 26L181.7 142.6"/><path class="p" d="M78 26L93.1 147"/><text class="t" x="68.7" y="21.9" text-anchor="middle">A</text><text class="t" x="194.1" y="14.4" text-anchor="middle">B</text><text class="t" x="240" y="87.1" text-anchor="middle">C</text><text class="t" x="189.6" y="158" text-anchor="middle">D</text><text class="t" x="85.9" y="162.8" text-anchor="middle">E</text><text class="t" x="36.9" y="84.6" text-anchor="middle">F</text><text class="tm" x="150" y="190" text-anchor="middle">4 trójkąty: 4 · 180° = 720°</text></svg>`,
          litery: "$n$ – liczba boków (i wierzchołków), $S_n$ – suma kątów wewnętrznych.",
          przyklad: "Dla sześciokąta: $S_6 = 4\\cdot180^\\circ = 720^\\circ$.",
          uwaga: "Dla $n = 3$ i $n = 4$ wzór daje znane sumy $180^\\circ$ i $360^\\circ$.",
        },
        {
          nazwa: "Wielokąt foremny",
          slownie: "Wielokąt foremny ma wszystkie boki równe i wszystkie kąty równe. Kąt wewnętrzny to suma kątów podzielona przez $n$. Kąt zewnętrzny powstaje po przedłużeniu boku: leży obok kąta wewnętrznego i razem z nim daje $180^\\circ$.",
          tex: "\\alpha=\\frac{(n-2)\\cdot180^\\circ}{n}\\qquad\\beta=\\frac{360^\\circ}{n}",
          rysunek: `<svg viewBox="0 0 300 190"><path class="w" d="M194.7 69.2L156.8 31.3L103.2 31.3L65.3 69.2L65.3 122.8L103.2 160.7L156.8 160.7L194.7 122.8Z"/><path class="l" d="M194.7 69.2L156.8 31.3L103.2 31.3L65.3 69.2L65.3 122.8L103.2 160.7L156.8 160.7L194.7 122.8Z"/><path class="p" d="M194.7 69.2L194.7 11.2"/><path class="l" d="M179.1 53.7A22 22 0 0 0 194.7 91.2"/><text class="t" x="154" y="91.1" text-anchor="middle">135°</text><path class="a" d="M174.9 49.4A28 28 0 0 1 194.7 41.2"/><text class="ta" x="175.5" y="28.1" text-anchor="middle">45°</text></svg>`,
          litery: "$\\alpha$ – kąt wewnętrzny, $\\beta$ – kąt zewnętrzny, $\\alpha + \\beta = 180^\\circ$.",
          przyklad: "Ośmiokąt foremny: $\\alpha = \\frac{6\\cdot180^\\circ}{8} = 135^\\circ$, $\\beta = \\frac{360^\\circ}{8} = 45^\\circ$.",
          uwaga: "Gdy dany jest kąt wewnętrzny, najłatwiej obliczyć kąt zewnętrzny $180^\\circ - \\alpha$ i podzielić $360^\\circ$ przez niego.",
        },
        {
          nazwa: "Liczba przekątnych",
          slownie: "Przekątna łączy dwa wierzchołki, które nie sąsiadują ze sobą. Z jednego wierzchołka wychodzi $n - 3$ przekątnych (nie liczymy dwóch sąsiednich wierzchołków i samego siebie). Każdą przekątną liczymy dwa razy, więc wynik dzielimy przez $2$.",
          tex: "\\frac{n(n-3)}{2}",
          rysunek: `<svg viewBox="0 0 300 200"><path class="w" d="M150 22L79.6 73.1L106.5 155.9L193.5 155.9L220.4 73.1Z"/><path class="a" d="M150 22L106.5 155.9"/><path class="a" d="M150 22L193.5 155.9"/><path class="p" d="M79.6 73.1L193.5 155.9"/><path class="p" d="M79.6 73.1L220.4 73.1"/><path class="p" d="M106.5 155.9L220.4 73.1"/><path class="l" d="M150 22L79.6 73.1L106.5 155.9L193.5 155.9L220.4 73.1Z"/><text class="t" x="150" y="14" text-anchor="middle">A</text><text class="t" x="67.3" y="74.2" text-anchor="middle">B</text><text class="t" x="98.9" y="171.4" text-anchor="middle">C</text><text class="t" x="201.1" y="171.4" text-anchor="middle">D</text><text class="t" x="232.7" y="74.2" text-anchor="middle">E</text><text class="tm" x="150" y="194" text-anchor="middle">5 przekątnych: 5 · 2 : 2 = 5</text></svg>`,
          litery: "$n$ – liczba wierzchołków.",
          przyklad: "Dziesięciokąt ma $\\frac{10\\cdot7}{2} = 35$ przekątnych. Pięciokąt ma $\\frac{5\\cdot2}{2} = 5$ przekątnych (są na rysunku).",
          uwaga: "Nie zapomnij o dzieleniu przez $2$.",
        },
        {
          nazwa: "Kąt środkowy",
          slownie: "Środek $O$ wielokąta foremnego jest jednakowo odległy od wszystkich wierzchołków. Kąt środkowy, oparty na jednym boku, mierzy $\\frac{360^\\circ}{n}$. W sześciokącie foremnym trójkąt $AOB$ jest równoboczny.",
          tex: "\\varphi=\\frac{360^\\circ}{n}",
          rysunek: `<svg viewBox="0 0 300 190"><path class="w" d="M150 96L226 96L188 30.2Z"/><path class="l" d="M226 96L188 30.2L112 30.2L74 96L112 161.8L188 161.8Z"/><path class="a" d="M150 96L226 96"/><path class="a" d="M150 96L188 30.2"/><path class="p" d="M150 96L74 96"/><path class="p" d="M150 96L112 30.2"/><path class="p" d="M150 96L112 161.8"/><path class="p" d="M150 96L188 161.8"/><circle class="k" cx="150" cy="96" r="3.5"/><path class="a" d="M176 96A26 26 0 0 0 163 73.5"/><text class="ta" x="188.1" y="79" text-anchor="middle">60°</text><path class="l" d="M188 99.5L188 92.5"/><path class="l" d="M172 64.8L166 61.3"/><path class="l" d="M210 61.3L204 64.8"/><text class="t" x="150" y="85" text-anchor="middle">O</text><text class="t" x="240" y="101" text-anchor="middle">A</text><text class="t" x="195" y="23.1" text-anchor="middle">B</text><text class="t" x="222.3" y="61.6" text-anchor="middle">4</text></svg>`,
          litery: "$\\varphi$ – kąt środkowy, $n$ – liczba boków.",
          przyklad: "Sześciokąt foremny o boku $4$: $\\varphi = 60^\\circ$, więc $|OA| = |OB| = |AB| = 4$.",
        },
        {
          nazwa: "Ile boków ma wielokąt?",
          slownie: "Liczbę boków $n$ znajdziesz z równania. Z sumy kątów wewnętrznych: $(n-2)\\cdot180^\\circ = S$. W wielokącie foremnym: z kąta zewnętrznego. Z liczby przekątnych: równanie kwadratowe, z którego bierzemy tylko dodatnie rozwiązanie.",
          tex: "n=\\frac{S}{180^\\circ}+2\\qquad n=\\frac{360^\\circ}{\\beta}\\qquad n^2-3n-2d=0",
          litery: "$S$ – suma kątów wewnętrznych, $\\beta$ – kąt zewnętrzny wielokąta foremnego, $d$ – liczba przekątnych.",
          przyklad: "Dla $d=20$: $n^2-3n-40=0$, $\\Delta=9+160=169$, $n=\\frac{3+13}{2}=8$ (drugie rozwiązanie, $-5$, odrzucamy). Kontrola: $\\frac{8\\cdot5}{2}=20$.",
          uwaga: "Liczba boków jest całkowita i nie mniejsza niż $3$, więc ujemny pierwiastek równania odpada.",
        },
      ],
      jak: [
        "Ustal liczbę boków $n$ (z nazwy wielokąta lub z treści zadania).",
        "Suma kątów to $(n-2)\\cdot180^\\circ$. Gdy wielokąt jest foremny, podziel ją przez $n$.",
        "Gdy szukasz $n$ z podanego kąta lub sumy, zapisz równanie i je rozwiąż.",
        "W zadaniach z długościami narysuj trójkąt równoramienny z kątem środkowym albo wewnętrznym i użyj trygonometrii.",
      ],
      zadania: [
        {
          nr: "34",
          tresc: "Suma kątów wewnętrznych ośmiokąta wypukłego jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$720^\\circ$", "$1080^\\circ$", "$1260^\\circ$", "$1440^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "35",
          tresc: "Kąt wewnętrzny dwunastokąta foremnego ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$150^\\circ$", "$30^\\circ$", "$135^\\circ$", "$120^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "36",
          tresc: "Liczba przekątnych dziewięciokąta wypukłego jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$18$", "$54$", "$27$", "$36$"],
          poprawna: 2,
        },
        {
          nr: "37",
          tresc: "Kąt wewnętrzny pewnego wielokąta foremnego ma miarę $140^\\circ$. Ten wielokąt ma: **Wybierz właściwą odpowiedź.**",
          opcje: ["$7$ boków", "$10$ boków", "$8$ boków", "$9$ boków"],
          poprawna: 3,
        },
        {
          nr: "38",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Suma kątów wewnętrznych każdego sześciokąta wypukłego jest równa $720^\\circ$.", litery: "PF", poprawna: 0 },
            { tekst: "Kąt wewnętrzny pięciokąta foremnego ma miarę $100^\\circ$.", litery: "PF", poprawna: 1 },
            { tekst: "Z jednego wierzchołka siedmiokąta wypukłego można poprowadzić $4$ przekątne.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "39",
          tresc: "Kąt zewnętrzny pewnego wielokąta foremnego ma miarę $36^\\circ$. Ten wielokąt ma: **Wybierz właściwą odpowiedź.**",
          opcje: ["$8$ boków", "$9$ boków", "$10$ boków", "$12$ boków"],
          poprawna: 2,
        },
        {
          nr: "40",
          tresc: "Kąt środkowy dziewięciokąta foremnego ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$40^\\circ$", "$20^\\circ$", "$140^\\circ$", "$80^\\circ$"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "41",
          punkty: 2,
          tresc: "Suma kątów wewnętrznych pewnego wielokąta wypukłego jest równa $2340^\\circ$. Ile boków i ile przekątnych ma ten wielokąt? **Zapisz obliczenia.**",
          rozwiazanie: "Suma kątów to $(n - 2)\\cdot180^\\circ = 2340^\\circ$, więc $n - 2 = 2340 : 180 = 13$ i $n = 15$.\n\nLiczba przekątnych: $\\frac{n(n-3)}{2} = \\frac{15\\cdot12}{2} = 90$.\n\nOdpowiedź: wielokąt ma $15$ boków i $90$ przekątnych.",
        },
        {
          nr: "42",
          punkty: 3,
          tresc: "Sześciokąt foremny $ABCDEF$ ma bok długości $6$. Oblicz miarę kąta $ABC$ oraz długości przekątnych $AC$ i $AD$. **Zapisz obliczenia.**",
          rozwiazanie: "Kąt wewnętrzny sześciokąta foremnego: $\\frac{(6-2)\\cdot180^\\circ}{6} = 120^\\circ$, więc $\\angle ABC = 120^\\circ$.\n\nTrójkąt $ABC$ jest równoramienny ($|AB| = |BC| = 6$), a jego kąty przy podstawie $AC$ mają po $\\frac{180^\\circ - 120^\\circ}{2} = 30^\\circ$.\n\nWysokość z $B$ dzieli $AC$ na połowy: $\\frac{|AC|}{2} = 6\\cdot\\cos30^\\circ = 3\\sqrt{3}$, więc $|AC| = 6\\sqrt{3}$.\n\nKąt środkowy ma $\\frac{360^\\circ}{6} = 60^\\circ$, więc trójkąt $AOB$ (gdzie $O$ jest środkiem sześciokąta) jest równoboczny i $|AO| = 6$. Przekątna $AD$ przechodzi przez $O$, więc $|AD| = 2\\cdot6 = 12$.\n\nOdpowiedź: $\\angle ABC = 120^\\circ$, $|AC| = 6\\sqrt{3}$, $|AD| = 12$.",
        },
        {
          nr: "43",
          punkty: 2,
          tresc: "Wielokąt wypukły ma $44$ przekątne. Ile boków ma ten wielokąt? **Zapisz obliczenia.**",
          rozwiazanie: "Wielokąt o $n$ bokach ma $\\frac{n(n-3)}{2}$ przekątnych, więc $\\frac{n(n-3)}{2} = 44$.\n\nStąd $n^2 - 3n = 88$, czyli $n^2 - 3n - 88 = 0$.\n\n$\\Delta = 9 + 4\\cdot88 = 361$, $\\sqrt{\\Delta} = 19$, więc $n = \\frac{3 - 19}{2} = -8$ albo $n = \\frac{3 + 19}{2} = 11$.\n\nLiczba boków jest dodatnia, więc $n = 11$. Kontrola: $\\frac{11\\cdot8}{2} = 44$.\n\nOdpowiedź: wielokąt ma $11$ boków.",
        },
      ],
      generatory: [
        {
          id: "wielokaty-suma",
          nazwa: "Suma kątów i przekątne",
          opis: "Suma kątów wewnętrznych i liczba przekątnych wielokąta wypukłego o $n$ bokach.",
          generuj(r) {
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              const n = r.int(5, 16);
              return {
                tresc: `Oblicz sumę kątów wewnętrznych ${WIELOKAT[n]}a wypukłego (w stopniach).`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Suma kątów (w stopniach)" }],
                odpowiedz: { w: q((n - 2) * 180) },
                wynik: `$${(n - 2) * 180}^\\circ$`,
                rozwiazanie: [`Wielokąt ma $${n}$ boków, więc suma kątów to $(n - 2)\\cdot180^\\circ$.`, `$(${n} - 2)\\cdot180^\\circ = ${n - 2}\\cdot180^\\circ = ${(n - 2) * 180}^\\circ$.`],
              };
            }
            if (tryb === 1) {
              const n = r.int(5, 20);
              const s = (n - 2) * 180;
              return {
                tresc: `Suma kątów wewnętrznych pewnego wielokąta wypukłego jest równa $${s}^\\circ$. Ile boków ma ten wielokąt?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków" }],
                odpowiedz: { w: q(n) },
                wynik: `$${n}$`,
                rozwiazanie: [`Suma kątów to $(n - 2)\\cdot180^\\circ = ${s}^\\circ$.`, `$n - 2 = ${s} : 180 = ${n - 2}$.`, `$n = ${n}$.`],
              };
            }
            if (tryb === 2) {
              const n = r.int(5, 20);
              const d = (n * (n - 3)) / 2;
              return {
                tresc: n <= 16
                  ? `Ile przekątnych ma ${WIELOKAT[n]} wypukły?`
                  : `Ile przekątnych ma wielokąt wypukły o $${n}$ bokach?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba przekątnych" }],
                odpowiedz: { w: q(d) },
                wynik: `$${d}$`,
                rozwiazanie: [`Z jednego wierzchołka wychodzi $n - 3 = ${n - 3}$ przekątnych.`, `Każdą przekątną policzyliśmy dwa razy: $\\frac{n(n-3)}{2} = \\frac{${n}\\cdot${n - 3}}{2}$.`, `Liczba przekątnych: $${d}$.`],
              };
            }
            const n = r.int(6, 16);
            const d = (n * (n - 3)) / 2;
            return {
              tresc: `Z jednego wierzchołka wielokąta wypukłego można poprowadzić $${n - 3}$ ${n - 3 < 5 ? "przekątne" : "przekątnych"}. Ile przekątnych ma ten wielokąt?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba przekątnych" }],
              odpowiedz: { w: q(d) },
              wynik: `$${d}$`,
              rozwiazanie: [`Z jednego wierzchołka wychodzi $n - 3$ przekątnych, więc $n - 3 = ${n - 3}$ i $n = ${n}$.`, `Liczba przekątnych: $\\frac{n(n-3)}{2} = \\frac{${n}\\cdot${n - 3}}{2} = ${d}$.`],
            };
          },
        },
        {
          id: "wielokaty-foremny",
          nazwa: "Wielokąt foremny",
          opis: "Kąt wewnętrzny, zewnętrzny albo środkowy wielokąta foremnego, a także liczba jego boków.",
          generuj(r) {
            const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
            const wew = 180 - 360 / n;
            const zew = 360 / n;
            const o = n <= 12 ? `${WIELOKAT[n]}a foremnego` : `wielokąta foremnego o $${n}$ bokach`;
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              return {
                tresc: `Ile stopni ma kąt wewnętrzny ${o}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Kąt wewnętrzny (w stopniach)" }],
                odpowiedz: { w: q(wew) },
                wynik: `$${wew}^\\circ$`,
                rozwiazanie: [`Suma kątów wewnętrznych: $(${n} - 2)\\cdot180^\\circ = ${(n - 2) * 180}^\\circ$.`, `Kąty są równe, więc jeden z nich ma $${(n - 2) * 180}^\\circ : ${n} = ${wew}^\\circ$.`],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `Kąt wewnętrzny pewnego wielokąta foremnego ma miarę $${wew}^\\circ$. Ile boków ma ten wielokąt?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków" }],
                odpowiedz: { w: q(n) },
                wynik: `$${n}$`,
                rozwiazanie: [`Kąt zewnętrzny: $180^\\circ - ${wew}^\\circ = ${zew}^\\circ$.`, `Kąty zewnętrzne dają razem $360^\\circ$, więc $n = 360 : ${zew} = ${n}$.`],
              };
            }
            if (tryb === 2) {
              return {
                tresc: `Kąt zewnętrzny pewnego wielokąta foremnego ma miarę $${zew}^\\circ$. Ile stopni ma kąt wewnętrzny tego wielokąta?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Kąt wewnętrzny (w stopniach)" }],
                odpowiedz: { w: q(wew) },
                wynik: `$${wew}^\\circ$`,
                rozwiazanie: [`Kąt wewnętrzny i zewnętrzny dają razem $180^\\circ$.`, `$180^\\circ - ${zew}^\\circ = ${wew}^\\circ$.`],
              };
            }
            return {
              tresc: `Ile stopni ma kąt środkowy ${o}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Kąt środkowy (w stopniach)" }],
              odpowiedz: { w: q(zew) },
              wynik: `$${zew}^\\circ$`,
              rozwiazanie: [`Kąty środkowe, oparte na kolejnych bokach, wypełniają pełny kąt $360^\\circ$.`, `$360^\\circ : ${n} = ${zew}^\\circ$.`],
            };
          },
        },
        {
          id: "wielokaty-ile-bokow",
          nazwa: "Ile boków ma wielokąt?",
          opis: "Znajdź liczbę boków wielokąta: z liczby przekątnych (równanie kwadratowe) albo z kąta zewnętrznego lub środkowego wielokąta foremnego.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const n = r.int(5, 15);
              const d = (n * (n - 3)) / 2;
              const s = 2 * n - 3;
              return {
                tresc: `Wielokąt wypukły ma $${d}$ ${d % 10 >= 2 && d % 10 <= 4 && (d < 10 || d > 20) ? "przekątne" : "przekątnych"}. Ile boków ma ten wielokąt?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków" }],
                odpowiedz: { w: q(n) },
                wynik: `$${n}$`,
                rozwiazanie: [
                  `Liczba przekątnych wielokąta o $n$ bokach to $\\frac{n(n-3)}{2}$, więc $\\frac{n(n-3)}{2} = ${d}$.`,
                  `$n^2 - 3n - ${2 * d} = 0$, $\\Delta = 9 + 4\\cdot${2 * d} = ${9 + 8 * d}$, $\\sqrt{\\Delta} = ${s}$.`,
                  `$n = \\frac{3 + ${s}}{2} = ${n}$ (drugie rozwiązanie, $\\frac{3 - ${s}}{2} = ${(3 - s) / 2}$, jest ujemne, więc odpada).`,
                ],
              };
            }
            const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36]);
            if (tryb === 1) {
              return {
                tresc: `Kąt zewnętrzny pewnego wielokąta foremnego ma miarę $${360 / n}^\\circ$. Ile boków ma ten wielokąt?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków" }],
                odpowiedz: { w: q(n) },
                wynik: `$${n}$`,
                rozwiazanie: [`Kąty zewnętrzne wielokąta foremnego dają razem $360^\\circ$, a każdy z nich ma $${360 / n}^\\circ$.`, `$n = 360 : ${360 / n} = ${n}$.`],
              };
            }
            return {
              tresc: `Kąt środkowy pewnego wielokąta foremnego ma miarę $${360 / n}^\\circ$. Ile boków ma ten wielokąt?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków" }],
              odpowiedz: { w: q(n) },
              wynik: `$${n}$`,
              rozwiazanie: [`Kąty środkowe oparte na kolejnych bokach wypełniają pełny kąt $360^\\circ$.`, `$n = 360 : ${360 / n} = ${n}$.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4.5
    {
      id: "podobienstwo",
      nazwa: "Podobieństwo. Czworokąty podobne",
      sciaga: [
        {
          nazwa: "Figury podobne",
          slownie: "Figura jest podobna do drugiej w skali $k$, gdy każdy jej odcinek jest $k$ razy dłuższy od odpowiedniego odcinka drugiej figury, a odpowiednie kąty są równe. Dla $k > 1$ figura jest powiększona, dla $k < 1$ – pomniejszona.",
          tex: "k=\\frac{|A'B'|}{|AB|}",
          litery: "$|AB|$ – odcinek figury wyjściowej, $|A'B'|$ – odpowiadający mu odcinek figury podobnej.",
          przyklad: "Odcinek $6$ zamieniony na $15$ daje skalę $k = \\frac{15}{6} = \\frac{5}{2}$.",
          uwaga: "Skalę liczymy jako stosunek odpowiadających sobie odcinków i pilnujemy kolejności: nowy do wyjściowego.",
        },
        {
          nazwa: "Czworokąty podobne",
          slownie: "Dwa czworokąty są podobne, gdy mają równe odpowiednie kąty i proporcjonalne odpowiednie boki. Same kąty ani same boki nie wystarczą.",
          tex: "\\frac{a'}{a}=\\frac{b'}{b}=k\\qquad\\frac{c'}{c}=\\frac{d'}{d}=k",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M24 176L96 176L48 112L24 144Z"/><path class="l" d="M24 176L96 176L48 112L24 144Z"/><path class="w2" d="M146 176L290 176L194 48L146 112Z"/><path class="a" d="M146 176L290 176L194 48L146 112Z"/><text class="t" x="60" y="194" text-anchor="middle">9</text><text class="ta" x="218" y="195" text-anchor="middle">18</text><text class="t" x="82.4" y="141.2" text-anchor="middle">10</text><text class="ta" x="253.2" y="108.6" text-anchor="middle">20</text><text class="t" x="25.6" y="125.2" text-anchor="middle">5</text><text class="ta" x="158.8" y="76.6" text-anchor="middle">10</text><text class="t" x="11" y="165" text-anchor="middle">4</text><text class="ta" x="132" y="149" text-anchor="middle">8</text></svg>`,
          litery: "$a, b, c, d$ – boki jednego czworokąta, $a', b', c', d'$ – odpowiadające im boki drugiego.",
          przyklad: "Czworokąty o bokach $9$, $10$, $5$, $4$ i $18$, $20$, $10$, $8$ (rysunek) są podobne w skali $k = 2$. Prostokąty $3\\times5$ i $6\\times9$ nie są podobne, bo $\\frac{6}{3} \\neq \\frac{9}{5}$.",
          uwaga: "Dwa prostokąty mają równe kąty, ale nie zawsze są podobne. Kwadrat i romb, który nie jest kwadratem, mają proporcjonalne boki, ale różne kąty – więc też nie są podobne.",
        },
        {
          nazwa: "Obwody figur podobnych",
          slownie: "Obwód to suma długości boków, więc w figurze podobnej w skali $k$ zmienia się tyle samo razy co każdy bok.",
          tex: "\\frac{L'}{L}=k",
          litery: "$L$ – obwód figury wyjściowej, $L'$ – obwód figury podobnej, $k$ – skala podobieństwa.",
          przyklad: "Kwadrat o boku $4$ i kwadrat o boku $10$: $k = \\frac{5}{2}$, obwody $16$ i $40$, bo $16\\cdot\\frac{5}{2} = 40$.",
        },
        {
          nazwa: "Trójkąty podobne w trapezie",
          slownie: "Przekątne trapezu $ABCD$ ($AB \\parallel CD$) przecinają się w punkcie $P$. Trójkąty $ABP$ i $CDP$ są podobne (mają równe kąty: naprzemianległe przy podstawach i wierzchołkowe przy $P$), a skalą jest stosunek podstaw.",
          tex: "\\frac{|AP|}{|PC|}=\\frac{|AB|}{|CD|}\\qquad\\frac{|BP|}{|PD|}=\\frac{|AB|}{|CD|}",
          rysunek: `<svg viewBox="0 0 300 188"><path class="w" d="M52 164L184 164L157.6 84.8Z"/><path class="w2" d="M228 32L140 32L157.6 84.8Z"/><path class="l" d="M52 164L184 164L228 32L140 32Z"/><path class="a" d="M52 164L228 32"/><path class="l" d="M184 164L140 32"/><circle class="k" cx="157.6" cy="84.8" r="3.5"/><text class="t" x="118" y="183" text-anchor="middle">12</text><text class="t" x="184" y="24" text-anchor="middle">8</text><text class="ta" x="120.6" y="143.8" text-anchor="middle">9</text><text class="ta" x="200.6" y="73.8" text-anchor="middle">6</text><text class="t" x="172.3" y="98.3" text-anchor="middle">P</text><text class="t" x="41.2" y="176.3" text-anchor="middle">A</text><text class="t" x="189.8" y="180.7" text-anchor="middle">B</text><text class="t" x="237.9" y="28.6" text-anchor="middle">C</text><text class="t" x="137.9" y="24.2" text-anchor="middle">D</text></svg>`,
          litery: "$P$ – punkt przecięcia przekątnych. Na rysunku liczby przy podstawach to $|AB|$ i $|CD|$, a liczby przy przekątnej $AC$ to $|AP|$ i $|PC|$.",
          przyklad: "Dla $|AB| = 12$, $|CD| = 8$ i $|AC| = 15$ stosunek $|AP| : |PC|$ to $12 : 8 = 3 : 2$. Przekątna dzieli się na $3 + 2 = 5$ równych części po $3$, więc $|AP| = 9$, $|PC| = 6$.",
          uwaga: "Dłuższy odcinek przekątnej leży po stronie dłuższej podstawy.",
        },
      ],
      jak: [
        "Ustal, które boki sobie odpowiadają (zwykle w tej samej kolejności wierzchołków).",
        "Oblicz skalę podobieństwa z pary boków, których długości znasz obie.",
        "Pozostałe długości (boki, obwód) przemnóż przez $k$. Jeśli figury zamieniają role, podziel przez $k$.",
        "Dla trapezu użyj podobnych trójkątów przy przekątnych: stosunek odcinków przekątnych to stosunek podstaw.",
      ],
      zadania: [
        {
          nr: "44",
          tresc: "Czworokąt o bokach $6$, $8$, $10$, $12$ jest podobny do czworokąta, którego najkrótszy bok ma długość $9$. Najdłuższy bok drugiego czworokąta ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$21$", "$24$", "$18$"],
          poprawna: 3,
        },
        {
          nr: "45",
          tresc: "Który z prostokątów jest podobny do prostokąta o bokach $4$ i $10$? **Wybierz właściwą odpowiedź.**",
          opcje: ["prostokąt o bokach $6$ i $12$", "prostokąt o bokach $6$ i $15$", "prostokąt o bokach $8$ i $14$", "prostokąt o bokach $5$ i $11$"],
          poprawna: 1,
        },
        {
          nr: "46",
          tresc: "Obwód czworokąta jest równy $36$. Czworokąt podobny do niego w skali $\\frac{2}{3}$ ma obwód równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$54$", "$12$", "$34$", "$24$"],
          poprawna: 3,
        },
        {
          nr: "47",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Każde dwa kwadraty są podobne.", litery: "PF", poprawna: 0 },
            { tekst: "Każde dwa prostokąty są podobne.", litery: "PF", poprawna: 1 },
            { tekst: "Każde dwa romby są podobne.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "48",
          tresc: "Przekątne trapezu $ABCD$ ($AB \\parallel CD$) przecinają się w punkcie $P$. Wiadomo, że $|AB| = 20$, $|CD| = 12$ i $|AP| = 15$. Długość odcinka $PC$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$9$", "$25$", "$8$", "$12$"],
          poprawna: 0,
        },
        {
          nr: "49",
          tresc: "Obwody dwóch czworokątów podobnych są równe $20$ i $50$. Skala podobieństwa czworokąta o obwodzie $50$ do czworokąta o obwodzie $20$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{2}{5}$", "$\\frac{5}{2}$", "$30$", "$\\frac{7}{2}$"],
          poprawna: 1,
        },
        {
          nr: "50",
          tresc: "Przekątne trapezu $ABCD$ ($AB \\parallel CD$) przecinają się w punkcie $P$. Wiadomo, że $|AB| = 18$, $|CD| = 6$ i $|BD| = 28$. Długość odcinka $PD$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$21$", "$7$", "$14$", "$10$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "51",
          punkty: 2,
          tresc: "Czworokąt $ABCD$ o bokach długości $4$, $6$, $8$ i $10$ jest podobny do czworokąta $A'B'C'D'$, którego obwód jest równy $70$. Oblicz długości boków czworokąta $A'B'C'D'$. **Zapisz obliczenia.**",
          rozwiazanie: "Obwód czworokąta $ABCD$: $4 + 6 + 8 + 10 = 28$.\n\nObwody figur podobnych mają się do siebie jak ich skala: $k = \\frac{70}{28} = \\frac{5}{2}$.\n\nBoki czworokąta $A'B'C'D'$: $4\\cdot\\frac{5}{2} = 10$, $6\\cdot\\frac{5}{2} = 15$, $8\\cdot\\frac{5}{2} = 20$, $10\\cdot\\frac{5}{2} = 25$ (suma $70$).\n\nOdpowiedź: $10$, $15$, $20$, $25$.",
        },
        {
          nr: "52",
          punkty: 3,
          tresc: "W trapezie $ABCD$ podstawy mają długości $|AB| = 24$ i $|CD| = 16$, a przekątne $|AC| = 30$ i $|BD| = 35$ przecinają się w punkcie $P$. Wykaż, że trójkąty $ABP$ i $CDP$ są podobne, i oblicz $|AP|$, $|PC|$, $|BP|$ i $|PD|$. **Zapisz obliczenia.**",
          rozwiazanie: "Proste $AB$ i $CD$ są równoległe, więc $\\angle BAP = \\angle DCP$ (kąty naprzemianległe przy siecznej $AC$) i $\\angle ABP = \\angle CDP$ (przy siecznej $BD$). Trójkąty $ABP$ i $CDP$ mają dwa równe kąty, więc są podobne.\n\nSkala: $k = \\frac{|AB|}{|CD|} = \\frac{24}{16} = \\frac{3}{2}$, więc $|AP| : |PC| = 3 : 2$ i $|BP| : |PD| = 3 : 2$.\n\nPrzekątna $AC = 30$ dzieli się na $5$ części: $|AP| = \\frac{3}{5}\\cdot30 = 18$, $|PC| = \\frac{2}{5}\\cdot30 = 12$.\n\nPrzekątna $BD = 35$: $|BP| = \\frac{3}{5}\\cdot35 = 21$, $|PD| = \\frac{2}{5}\\cdot35 = 14$.\n\nOdpowiedź: $|AP| = 18$, $|PC| = 12$, $|BP| = 21$, $|PD| = 14$.",
        },
        {
          nr: "53",
          punkty: 2,
          tresc: "Obwody dwóch podobnych czworokątów są równe $30$ i $45$. Najkrótszy bok większego czworokąta ma długość $6$. Oblicz długość najkrótszego boku mniejszego czworokąta. **Zapisz obliczenia.**",
          rozwiazanie: "Obwody figur podobnych mają się do siebie jak skala podobieństwa. Skala większego czworokąta do mniejszego: $k = \\frac{45}{30} = \\frac{3}{2}$.\n\nNajkrótszy bok większego czworokąta jest $\\frac{3}{2}$ razy dłuższy od odpowiadającego mu boku mniejszego: $\\frac{3}{2}\\cdot x = 6$.\n\n$x = 6 : \\frac{3}{2} = 6\\cdot\\frac{2}{3} = 4$.\n\nOdpowiedź: najkrótszy bok mniejszego czworokąta ma długość $4$.",
        },
      ],
      generatory: [
        {
          id: "podobienstwo-skala",
          nazwa: "Czworokąty podobne",
          opis: "Dwa podobne czworokąty: z jednej pary boków znajdź skalę, potem obwód albo bok drugiego czworokąta.",
          generuj(r) {
            for (;;) {
              const mian = r.pick([2, 3, 4, 5]);
              const licz = r.int(1, 8);
              if (licz === mian || nwd(licz, mian) !== 1) continue;
              const m = [r.int(1, 6), r.int(1, 6), r.int(1, 6), r.int(1, 6)];
              if (new Set(m).size < 3) continue;
              if (2 * Math.max(...m) >= m[0] + m[1] + m[2] + m[3]) continue;   // czworokąt istnieje, gdy najdłuższy bok jest krótszy od sumy pozostałych
              const [A, B, C, D] = r.pick(NAZWY4);
              const k = q(licz, mian);
              const bok = m.map((x) => x * mian);
              const nazwa = [`${A}${B}`, `${B}${C}`, `${C}${D}`, `${D}${A}`];
              const prim = (s) => s.split("").map((l) => `${l}'`).join("");
              const nowa = (i) => `|${prim(nazwa[i])}|`;
              const stara = (i) => `|${nazwa[i]}|`;
              const dane = `$${stara(0)} = ${bok[0]}$, $${stara(1)} = ${bok[1]}$, $${stara(2)} = ${bok[2]}$, $${stara(3)} = ${bok[3]}$`;
              const skala = `$k = \\frac{${nowa(0)}}{${stara(0)}} = \\frac{${licz * m[0]}}{${bok[0]}} = ${k.tex()}$`;
              const sumaStara = bok[0] + bok[1] + bok[2] + bok[3];
              const wstep = `Czworokąt $${A}${B}${C}${D}$ ma boki ${dane}. Czworokąt $${prim(A + B + C + D)}$ jest do niego podobny, a boki $${nowa(0)}$ i $${stara(0)}$ są odpowiadające, przy czym $${nowa(0)} = ${licz * m[0]}$.`;
              if (r.chance()) {
                const wynik = licz * (m[0] + m[1] + m[2] + m[3]);
                return {
                  tresc: `${wstep} Oblicz obwód czworokąta $${prim(A + B + C + D)}$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Obwód" }],
                  odpowiedz: { w: q(wynik) },
                  wynik: `$${wynik}$`,
                  rozwiazanie: [`Skala podobieństwa: ${skala}.`, `Obwód czworokąta $${A}${B}${C}${D}$: $${bok.join(" + ")} = ${sumaStara}$.`, `Obwód czworokąta $${prim(A + B + C + D)}$: $${k.tex()}\\cdot${sumaStara} = ${wynik}$.`],
                };
              }
              const i = r.pick([1, 2, 3]);
              const wynik = licz * m[i];
              return {
                tresc: `${wstep} Oblicz długość boku $${nowa(i)}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `$${nowa(i)} =$` }],
                odpowiedz: { w: q(wynik) },
                wynik: `$${nowa(i)} = ${wynik}$`,
                rozwiazanie: [`Skala podobieństwa: ${skala}.`, `Bok $${nowa(i)}$ odpowiada bokowi $${stara(i)} = ${bok[i]}$.`, `$${nowa(i)} = ${k.tex()}\\cdot${bok[i]} = ${wynik}$.`],
              };
            }
          },
        },
        {
          id: "podobienstwo-trapez",
          nazwa: "Przekątne trapezu",
          opis: "Przekątne trapezu przecinają się w punkcie P – z podobieństwa trójkątów oblicz brakujący odcinek.",
          generuj(r) {
            for (;;) {
              const p = r.int(1, 7), s = r.int(1, 7);
              if (p === s || nwd(p, s) !== 1) continue;
              const t = r.int(1, 6), u = r.int(1, 6);
              const L = { AB: p * t, CD: s * t, AP: p * u, PC: s * u };
              const szuk = r.pick(["AB", "CD", "AP", "PC"]);
              const wzor = {
                AB: ["CD", "AP", "PC"],   // |AB| = |CD|·|AP| / |PC|
                CD: ["AB", "PC", "AP"],
                AP: ["AB", "PC", "CD"],
                PC: ["CD", "AP", "AB"],
              }[szuk];
              const dane = ["AB", "CD", "AP", "PC"].filter((x) => x !== szuk);
              const [x1, x2, x3] = wzor;
              const podst = (n) => (n === szuk ? "x" : L[n]);
              return {
                tresc: `Przekątne trapezu $ABCD$ ($AB \\parallel CD$) przecinają się w punkcie $P$. Wiadomo, że ${dane.map((n) => `$|${n}| = ${L[n]}$`).join(", ").replace(/, ([^,]*)$/, " i $1")}. Oblicz $|${szuk}|$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `$|${szuk}| =$` }],
                odpowiedz: { w: q(L[szuk]) },
                wynik: `$|${szuk}| = ${L[szuk]}$`,
                rozwiazanie: [
                  "Trójkąty $ABP$ i $CDP$ są podobne (kąty naprzemianległe i wierzchołkowe), więc $\\frac{|AB|}{|CD|} = \\frac{|AP|}{|PC|}$.",
                  `Podstawiamy dane: $\\frac{${podst("AB")}}{${podst("CD")}} = \\frac{${podst("AP")}}{${podst("PC")}}$, gdzie $x = |${szuk}|$.`,
                  `Stąd $x = \\frac{${L[x1]}\\cdot${L[x2]}}{${L[x3]}} = ${L[szuk]}$.`,
                ],
              };
            }
          },
        },
        {
          id: "podobienstwo-obwody",
          nazwa: "Obwody czworokątów podobnych",
          opis: "Z obwodów dwóch podobnych czworokątów oblicz skalę podobieństwa albo długość odpowiadającego boku.",
          generuj(r) {
            for (;;) {
              const mian = r.pick([2, 3, 4, 5]);
              const licz = r.int(1, 8);
              if (licz === mian || nwd(licz, mian) !== 1) continue;
              const [A, B, C, D] = r.pick(NAZWY4);
              const prim = `${A}'${B}'${C}'${D}'`;
              if (r.chance()) {
                const t = r.int(2, 8);
                const k = q(licz, mian);
                return {
                  tresc: `Obwody czworokątów podobnych $${A}${B}${C}${D}$ i $${prim}$ są równe $${mian * t}$ i $${licz * t}$. Oblicz skalę podobieństwa czworokąta $${prim}$ do czworokąta $${A}${B}${C}${D}$ (podaj ułamek lub liczbę).`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Skala $k$" }],
                  odpowiedz: { w: k },
                  wynik: `$k = ${k.tex()}$`,
                  rozwiazanie: [`Obwody figur podobnych mają się do siebie jak skala podobieństwa.`, `$k = \\frac{${licz * t}}{${mian * t}} = ${k.tex()}$.`],
                };
              }
              const u = r.int(1, 3);
              const t = r.int(2 * u + 1, 4 * u);
              const s = mian * u;
              const k = q(licz, mian);
              return {
                tresc: `Obwody czworokątów podobnych $${A}${B}${C}${D}$ i $${prim}$ są równe $${mian * t}$ i $${licz * t}$. Najdłuższy bok czworokąta $${A}${B}${C}${D}$ ma długość $${s}$. Oblicz długość najdłuższego boku czworokąta $${prim}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Najdłuższy bok" }],
                odpowiedz: { w: q(licz * u) },
                wynik: `$${licz * u}$`,
                rozwiazanie: [`Skala podobieństwa: $k = \\frac{${licz * t}}{${mian * t}} = ${k.tex()}$.`, `Najdłuższe boki odpowiadają sobie, więc drugi z nich ma długość $${k.tex()}\\cdot${s} = ${licz * u}$.`],
              };
            }
          },
        },
      ],
    },
  ],
};
