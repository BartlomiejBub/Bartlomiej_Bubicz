// Klasa 3 (liceum i technikum) · rozdział 5 „Geometria płaska – pole czworokąta” – Matematyka 3, zakres podstawowy (Pazdro).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** Trójki pitagorejskie (a, b, c) w najprostszej postaci. */
const TROJKI = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29]];

/** Liczba całkowita w LaTeX: od 5 cyfr z cienką spacją tysięcy (12\,500). */
const lc = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : String(n));

/** Liczba wymierna jako liczba dziesiętna z przecinkiem (tylko mianowniki 2, 4, 5, 10), inaczej ułamek. */
const dz = (v) => {
  if (v.calkowita) return lc(v.n);
  if (![2, 4, 5, 10].includes(v.d)) return v.tex();
  return String(v.n / v.d).replace(".", "{,}");
};

/** Skala mapy 1:n w LaTeX. */
const skala = (n) => `1:${lc(n)}`;

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 5.1
    {
      id: "prostokat",
      nazwa: "Pole prostokąta. Pole kwadratu",
      sciaga: [
        {
          nazwa: "Pole prostokąta",
          slownie: "Pole prostokąta to iloczyn długości dwóch sąsiednich boków (boków, które mają wspólny wierzchołek). Obwód to suma długości wszystkich boków.",
          tex: "P=ab\\qquad O=2a+2b",
          rysunek: `<svg viewBox="0 0 300 150"><path class="w" d="M52 126L248 126L248 14L52 14Z"/><path class="l" d="M52 126L248 126L248 14L52 14Z"/><path class="l" d="M240 126L240 118L248 118"/><text class="t" x="150" y="143" text-anchor="middle">7</text><text class="t" x="262" y="75" text-anchor="middle">4</text><text class="ta" x="150" y="75" text-anchor="middle">P = 28</text></svg>`,
          litery: "$a$, $b$ – długości sąsiednich boków prostokąta.",
          przyklad: "Dla boków $7$ i $4$: $P = 7\\cdot 4 = 28$, $O = 2\\cdot 7 + 2\\cdot 4 = 22$.",
          uwaga: "Pole mierzymy w jednostkach kwadratowych ($\\text{cm}^2$, $\\text{m}^2$), obwód w zwykłych ($\\text{cm}$, $\\text{m}$). Przed mnożeniem zamień boki na tę samą jednostkę.",
        },
        {
          nazwa: "Pole kwadratu",
          slownie: "Pole kwadratu to kwadrat długości boku. Przekątna to odcinek łączący dwa przeciwległe wierzchołki. Gdy znasz przekątną, pole jest równe połowie jej kwadratu.",
          tex: "P=a^2\\qquad P=\\frac{d^2}{2}",
          rysunek: `<svg viewBox="0 0 300 175"><path class="l" d="M95 124L205 124L205 14L95 14Z"/><path class="a" d="M95 124L205 14"/><path class="l" d="M197 124L197 116L205 116"/><path class="l" d="M150 119L150 129"/><path class="l" d="M200 69L210 69"/><path class="l" d="M150 19L150 9"/><path class="l" d="M100 69L90 69"/><text class="t" x="150" y="141" text-anchor="middle">a = 6</text><text class="ta" x="128" y="62" text-anchor="middle">d</text><text class="tm" x="150" y="168" text-anchor="middle">przekątna d = 6√2 ≈ 8,5</text></svg>`,
          litery: "$a$ – bok kwadratu, $d$ – jego przekątna ($d = a\\sqrt{2}$).",
          przyklad: "Dla $d = 6\\sqrt{2}$: $P = \\frac{(6\\sqrt{2})^2}{2} = \\frac{72}{2} = 36$, więc bok ma długość $6$.",
          uwaga: "Przekątna kwadratu ma długość $a\\sqrt{2}$, a nie $2a$.",
        },
        {
          nazwa: "Przekątna prostokąta",
          slownie: "Przekątna prostokąta jest przeciwprostokątną trójkąta o przyprostokątnych $a$ i $b$, więc liczymy ją z twierdzenia Pitagorasa.",
          tex: "d^2=a^2+b^2",
          rysunek: `<svg viewBox="0 0 300 172"><path class="l" d="M66 138L234 138L234 12L66 12Z"/><path class="a" d="M66 138L234 12"/><path class="l" d="M226 138L226 130L234 130"/><text class="t" x="150" y="155" text-anchor="middle">12</text><text class="t" x="248" y="80" text-anchor="middle">9</text><text class="ta" x="138" y="61" text-anchor="middle">d = 15</text></svg>`,
          litery: "$a$, $b$ – boki prostokąta, $d$ – jego przekątna.",
          przyklad: "Dla boków $9$ i $12$: $d = \\sqrt{81 + 144} = 15$, a pole to $9\\cdot 12 = 108$.",
          uwaga: "Przekątna nie jest sumą boków: $d \\neq a + b$.",
        },
        {
          nazwa: "Jednostki pola",
          slownie: "Jednostka pola to kwadrat o boku równym jednostce długości, dlatego przelicznik jest podniesiony do kwadratu.",
          tex: "1\\,\\text{m}^2=10\\,000\\,\\text{cm}^2\\qquad 1\\,\\text{ha}=10\\,000\\,\\text{m}^2\\qquad 1\\,\\text{km}^2=100\\,\\text{ha}",
          rysunek: `<svg viewBox="0 0 300 190"><path class="w" d="M90 28L102 28L102 148L90 148Z"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M102 28L102 148M114 28L114 148M126 28L126 148M138 28L138 148M150 28L150 148M162 28L162 148M174 28L174 148M186 28L186 148M198 28L198 148"/><path class="l" d="M90 28L210 28L210 148L90 148Z"/><text class="t" x="150" y="20" text-anchor="middle">1 m = 100 cm</text><text class="t" x="234" y="93" text-anchor="middle">1 m</text><text class="tm" x="150" y="170" text-anchor="middle">jeden pas: 100 cm · 10 cm = 1000 cm²</text><text class="tm" x="150" y="184" text-anchor="middle">10 pasów: 1 m² = 10 000 cm²</text></svg>`,
          przyklad: "$2{,}5\\ \\text{m}^2 = 2{,}5\\cdot 10\\,000\\ \\text{cm}^2 = 25\\,000\\ \\text{cm}^2$.",
          uwaga: "$1\\ \\text{m}^2$ to $100\\cdot 100 = 10\\,000\\ \\text{cm}^2$, a nie $100\\ \\text{cm}^2$.",
        },
        {
          nazwa: "Ar i hektar",
          slownie: "Ar i hektar to jednostki pola, których używamy dla działek i pól uprawnych. Ar to kwadrat o boku $10$ m, hektar to kwadrat o boku $100$ m.",
          tex: "1\\,\\text{a}=100\\,\\text{m}^2\\qquad 1\\,\\text{ha}=100\\,\\text{a}=10\\,000\\,\\text{m}^2",
          rysunek: `<svg viewBox="0 0 300 190"><path class="w" d="M90 28L102 28L102 40L90 40Z"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M102 28L102 148M90 40L210 40M114 28L114 148M90 52L210 52M126 28L126 148M90 64L210 64M138 28L138 148M90 76L210 76M150 28L150 148M90 88L210 88M162 28L162 148M90 100L210 100M174 28L174 148M90 112L210 112M186 28L186 148M90 124L210 124M198 28L198 148M90 136L210 136"/><path class="l" d="M90 28L210 28L210 148L90 148Z"/><text class="t" x="150" y="20" text-anchor="middle">100 m</text><text class="t" x="238" y="93" text-anchor="middle">100 m</text><text class="tm" x="150" y="170" text-anchor="middle">jedna kratka: 10 m · 10 m = 100 m² = 1 a</text><text class="tm" x="150" y="184" text-anchor="middle">100 kratek: 1 ha = 100 a = 10 000 m²</text></svg>`,
          litery: "$\\text{a}$ – ar (symbol jednostki), $\\text{ha}$ – hektar.",
          przyklad: "Działka $50\\ \\text{m}\\times 80\\ \\text{m}$ ma $4000\\ \\text{m}^2 = 40\\ \\text{a} = 0{,}4\\ \\text{ha}$.",
          uwaga: "Nie myl jednostek długości z jednostkami pola: w $1$ ha jest $10\\,000\\ \\text{m}^2$, a nie $100\\ \\text{m}^2$.",
        },
      ],
      jak: [
        "Zamień wszystkie długości na tę samą jednostkę.",
        "Jeśli brakuje boku, policz go z obwodu albo z twierdzenia Pitagorasa.",
        "Wstaw do wzoru $P = ab$ (dla kwadratu $P = a^2$) i sprawdź jednostkę wyniku.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Obwód prostokąta jest równy $30$, a jeden z jego boków ma długość $9$. Pole tego prostokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$135$", "$81$", "$54$", "$270$"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Przekątna kwadratu ma długość $10$. Pole tego kwadratu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$100$", "$50\\sqrt{2}$", "$25$", "$50$"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Prostokąt ma boki długości $8$ cm i $2{,}5$ dm. Pole tego prostokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$20\\ \\text{cm}^2$", "$200\\ \\text{cm}^2$", "$2000\\ \\text{cm}^2$", "$20{,}5\\ \\text{cm}^2$"],
          poprawna: 1,
        },
        {
          nr: "4",
          tresc: "Pole prostokąta jest równe $60$, a jeden z jego boków ma długość $12$. Przekątna tego prostokąta ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$17$", "$13$", "$\\sqrt{60}$", "$\\sqrt{119}$"],
          poprawna: 1,
        },
        {
          nr: "5",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Kwadrat o obwodzie $20$ ma pole $25$.", litery: "PF", poprawna: 0 },
            { tekst: "$1\\ \\text{m}^2 = 100\\ \\text{cm}^2$", litery: "PF", poprawna: 1 },
            { tekst: "Prostokąt o bokach $4$ i $9$ ma takie samo pole jak kwadrat o boku $6$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "6",
          tresc: "Prostokątna działka ma wymiary $50$ m i $80$ m. Wiedząc, że $1\\ \\text{a} = 100\\ \\text{m}^2$, oblicz pole tej działki w arach. **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$ a", "$40$ a", "$400$ a", "$4000$ a"],
          poprawna: 1,
        },
        {
          nr: "7",
          tresc: "Pole pola uprawnego jest równe $2{,}4$ ha. Wiedząc, że $1\\ \\text{ha} = 10\\,000\\ \\text{m}^2$, wyraź to pole w metrach kwadratowych. **Wybierz właściwą odpowiedź.**",
          opcje: ["$240\\ \\text{m}^2$", "$2400\\ \\text{m}^2$", "$24\\,000\\ \\text{m}^2$", "$240\\,000\\ \\text{m}^2$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "8",
          punkty: 3,
          tresc: "Jeden bok prostokąta jest o $4$ dłuższy od drugiego, a pole prostokąta jest równe $60$. Oblicz obwód tego prostokąta. **Zapisz obliczenia.**",
          rozwiazanie: "Niech $x$ będzie długością krótszego boku. Wtedy drugi bok ma długość $x + 4$ i $x(x + 4) = 60$.\n\nPo przekształceniu: $x^2 + 4x - 60 = 0$, $\\Delta = 16 + 240 = 256$, $\\sqrt{\\Delta} = 16$.\n\n$x = \\frac{-4 - 16}{2} = -10$ (odpada, bo długość jest dodatnia) albo $x = \\frac{-4 + 16}{2} = 6$.\n\nBoki mają długości $6$ i $10$, więc $O = 2\\cdot(6 + 10) = 32$.\n\nOdpowiedź: obwód prostokąta jest równy $32$.",
        },
        {
          nr: "9",
          punkty: 2,
          tresc: "Pole kwadratu jest równe $50$. Oblicz długość przekątnej i obwód tego kwadratu. **Zapisz obliczenia.**",
          rozwiazanie: "Z $a^2 = 50$ dostajemy bok $a = \\sqrt{50} = 5\\sqrt{2}$.\n\nPrzekątna: $d = a\\sqrt{2} = 5\\sqrt{2}\\cdot\\sqrt{2} = 10$ (albo ze wzoru $P = \\frac{d^2}{2}$: $d^2 = 100$).\n\nObwód: $O = 4a = 4\\cdot 5\\sqrt{2} = 20\\sqrt{2}$.\n\nOdpowiedź: przekątna ma długość $10$, a obwód jest równy $20\\sqrt{2}$.",
        },
        {
          nr: "10",
          punkty: 2,
          tresc: "Podłoga ma kształt prostokąta o wymiarach $6$ m i $4{,}5$ m. Wykładamy ją kwadratowymi płytkami o boku $30$ cm. Ile potrzeba płytek? **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy wymiary na centymetry: $6\\ \\text{m} = 600\\ \\text{cm}$ i $4{,}5\\ \\text{m} = 450\\ \\text{cm}$.\n\nPole podłogi: $600\\cdot 450 = 270\\,000\\ \\text{cm}^2$.\n\nPole jednej płytki: $30\\cdot 30 = 900\\ \\text{cm}^2$.\n\nLiczba płytek: $270\\,000 : 900 = 300$.\n\nOdpowiedź: potrzeba $300$ płytek.",
        },
      ],
      generatory: [
        {
          id: "prostokat-pole",
          nazwa: "Pole prostokąta i kwadratu",
          opis: "Oblicz pole prostokąta lub kwadratu z obwodu, przekątnej albo z boku i przekątnej; przekątną kwadratu z jego pola.",
          generuj(r) {
            const tryb = r.int(0, 4);
            const pole = (v) => ({ pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }], odpowiedz: { p: q(v) }, wynik: `$P = ${v}$` });
            if (tryb === 4) {
              const a = r.int(2, 9);
              return {
                tresc: `Pole kwadratu jest równe $${2 * a * a}$. Oblicz długość przekątnej tego kwadratu.`,
                pola: [{ id: "d", typ: "liczba", etykieta: "$d =$" }],
                odpowiedz: { d: q(2 * a) },
                wynik: `$d = ${2 * a}$`,
                rozwiazanie: [
                  "Pole kwadratu o przekątnej $d$ jest równe $P = \\frac{d^2}{2}$, więc $d^2 = 2P$.",
                  `$d^2 = 2\\cdot ${2 * a * a} = ${4 * a * a}$.`,
                  `$d = \\sqrt{${4 * a * a}} = ${2 * a}$.`,
                ],
              };
            }
            if (tryb === 0) {
              const a = r.int(3, 15);
              const b = r.intBez(2, 12, a);
              const o = 2 * (a + b);
              return {
                tresc: `Obwód prostokąta jest równy $${o}$, a jeden z jego boków ma długość $${a}$. Oblicz pole tego prostokąta.`,
                ...pole(a * b),
                rozwiazanie: [
                  `Suma długości dwóch sąsiednich boków to połowa obwodu: $${o} : 2 = ${a + b}$.`,
                  `Drugi bok ma długość $${a + b} - ${a} = ${b}$.`,
                  `Pole: $P = ${a}\\cdot ${b} = ${a * b}$.`,
                ],
              };
            }
            if (tryb === 1) {
              const a = r.int(2, 12);
              return {
                tresc: `Przekątna kwadratu ma długość $${a}\\sqrt{2}$. Oblicz pole tego kwadratu.`,
                ...pole(a * a),
                rozwiazanie: [
                  "Pole kwadratu o przekątnej $d$ jest równe $P = \\frac{d^2}{2}$.",
                  `$d^2 = (${a}\\sqrt{2})^2 = ${a * a}\\cdot 2 = ${2 * a * a}$.`,
                  `$P = \\frac{${2 * a * a}}{2} = ${a * a}$.`,
                ],
              };
            }
            if (tryb === 2) {
              const [p, s, c0] = r.pick(TROJKI);
              const k = r.int(1, 3);
              const [x, y] = r.chance() ? [p * k, s * k] : [s * k, p * k];
              const d = c0 * k;
              return {
                tresc: `W prostokącie jeden z boków ma długość $${x}$, a przekątna ma długość $${d}$. Oblicz pole tego prostokąta.`,
                ...pole(x * y),
                rozwiazanie: [
                  `Przekątna i dwa boki tworzą trójkąt prostokątny. Drugi bok: $\\sqrt{${d}^2 - ${x}^2} = ${y}$.`,
                  `Pole: $P = ${x}\\cdot ${y} = ${x * y}$.`,
                ],
              };
            }
            const a = r.int(3, 15);
            return {
              tresc: `Obwód kwadratu jest równy $${4 * a}$. Oblicz pole tego kwadratu.`,
              ...pole(a * a),
              rozwiazanie: [
                `Kwadrat ma cztery równe boki, więc $a = ${4 * a} : 4 = ${a}$.`,
                `Pole: $P = a^2 = ${a}^2 = ${a * a}$.`,
              ],
            };
          },
        },
        {
          id: "prostokat-jednostki",
          nazwa: "Jednostki pola",
          opis: "Zamień jednostki pola: $\\text{m}^2$ na $\\text{cm}^2$, ha na $\\text{m}^2$, $\\text{km}^2$ na ha i z powrotem.",
          generuj(r) {
            const J = [
              { z: "\\text{m}^2", do: "\\text{cm}^2", f: 10000 },
              { z: "\\text{ha}", do: "\\text{m}^2", f: 10000 },
              { z: "\\text{km}^2", do: "\\text{ha}", f: 100 },
            ];
            const W = [q(1, 2), q(1), q(3, 2), q(2), q(5, 2), q(3), q(4), q(5), q(6), q(7), q(8), q(9)];
            const j = r.pick(J);
            const w = r.pick(W);
            const przelicznik = `$1\\ ${j.z} = ${lc(j.f)}\\ ${j.do}$`;
            if (r.chance()) {
              const wynik = w.mul(j.f);
              return {
                tresc: `Wyraź $${dz(w)}\\ ${j.z}$ w jednostkach $${j.do}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Liczba $${j.do}$` }],
                odpowiedz: { w: wynik },
                wynik: `$${dz(w)}\\ ${j.z} = ${dz(wynik)}\\ ${j.do}$`,
                rozwiazanie: [
                  `Przelicznik: ${przelicznik}.`,
                  `Mnożymy: $${dz(w)}\\cdot ${lc(j.f)} = ${dz(wynik)}$.`,
                ],
              };
            }
            const razem = w.mul(j.f);
            return {
              tresc: `Wyraź $${dz(razem)}\\ ${j.do}$ w jednostkach $${j.z}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Liczba $${j.z}$` }],
              odpowiedz: { w },
              wynik: `$${dz(razem)}\\ ${j.do} = ${dz(w)}\\ ${j.z}$`,
              rozwiazanie: [
                `Przelicznik: ${przelicznik}.`,
                `Dzielimy: $${dz(razem)} : ${lc(j.f)} = ${dz(w)}$.`,
              ],
            };
          },
        },
        {
          id: "dzialka-ar-ha",
          nazwa: "Działka w arach i hektarach",
          opis: "Oblicz pole prostokątnej działki w arach ($1\\ \\text{a} = 100\\ \\text{m}^2$) albo w hektarach.",
          generuj(r) {
            if (r.chance()) {
              const a = r.pick([20, 25, 30, 40, 50, 60, 80]), b = r.pick([20, 25, 30, 40, 50, 60, 80]);
              const ar = q(a * b, 100);
              return {
                tresc: `Prostokątna działka ma wymiary $${a}$ m i $${b}$ m. Oblicz jej pole w arach ($1\\ \\text{a} = 100\\ \\text{m}^2$).`,
                pola: [{ id: "p", typ: "liczba", etykieta: "Pole w arach" }],
                odpowiedz: { p: ar },
                wynik: `$${dz(ar)}$ a`,
                rozwiazanie: [`Pole w metrach kwadratowych: $${a}\\cdot ${b} = ${lc(a * b)}\\ \\text{m}^2$.`, `Zamieniamy na ary: $${lc(a * b)} : 100 = ${dz(ar)}$ a.`],
              };
            }
            const a = r.pick([100, 200, 250, 400, 500, 600]), b = r.pick([100, 200, 250, 400, 500, 800]);
            const ha = q(a * b, 10000);
            return {
              tresc: `Prostokątne pole uprawne ma wymiary $${a}$ m i $${b}$ m. Oblicz jego pole w hektarach ($1\\ \\text{ha} = 10\\,000\\ \\text{m}^2$).`,
              pola: [{ id: "p", typ: "liczba", etykieta: "Pole w hektarach" }],
              odpowiedz: { p: ha },
              wynik: `$${dz(ha)}$ ha`,
              rozwiazanie: [`Pole w metrach kwadratowych: $${a}\\cdot ${b} = ${lc(a * b)}\\ \\text{m}^2$.`, `Zamieniamy na hektary: $${lc(a * b)} : 10\\,000 = ${dz(ha)}$ ha.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5.2
    {
      id: "rownoleglobok",
      nazwa: "Pole równoległoboku. Pole rombu",
      sciaga: [
        {
          nazwa: "Pole równoległoboku",
          slownie: "Pole równoległoboku to iloczyn boku i wysokości opuszczonej na ten bok. Wysokość to odcinek prostopadły do tego boku, poprowadzony z przeciwległego boku.",
          tex: "P=a\\cdot h",
          rysunek: `<svg viewBox="0 0 300 140"><path class="w" d="M35 115L235 115L275 35L75 35Z"/><path class="l" d="M35 115L235 115L275 35L75 35Z"/><path class="a" d="M75 35L75 115"/><path class="l" d="M83 115L83 107L75 107"/><text class="t" x="135" y="133" text-anchor="middle">a = 10</text><text class="ta" x="100" y="80" text-anchor="middle">h = 4</text><text class="tm" x="175" y="24" text-anchor="middle">P = 10 · 4 = 40</text></svg>`,
          litery: "$a$ – bok, $h$ – wysokość opuszczona na bok $a$.",
          przyklad: "Dla $a = 10$, $h = 4$: $P = 10\\cdot 4 = 40$.",
          uwaga: "Wysokość nie jest sąsiednim bokiem: $P \\neq ab$, chyba że równoległobok jest prostokątem.",
        },
        {
          nazwa: "Pole równoległoboku z kątem",
          slownie: "Gdy znasz dwa sąsiednie boki i kąt między nimi, pomnóż boki przez sinus tego kąta. Wysokość opuszczona na bok $a$ ma długość $b\\sin\\alpha$.",
          tex: "P=ab\\sin\\alpha\\qquad h=b\\sin\\alpha",
          rysunek: `<svg viewBox="0 0 300 150"><path class="w" d="M18 112L178 112L281.9 52L121.9 52Z"/><path class="l" d="M18 112L178 112L281.9 52L121.9 52Z"/><path class="p" d="M121.9 52L121.9 112"/><path class="l" d="M114.9 112L114.9 105L121.9 105"/><path class="a" d="M44 112A26 26 0 0 0 40.5 99"/><text class="ta" x="62" y="106" text-anchor="middle">α</text><text class="t" x="98" y="130" text-anchor="middle">a = 8</text><text class="t" x="52" y="66" text-anchor="middle">b = 6</text><text class="tm" x="143.9" y="80" text-anchor="middle">h</text><text class="tm" x="150" y="146" text-anchor="middle">h = b · sin α = 6 · ½ = 3</text></svg>`,
          litery: "$a$, $b$ – sąsiednie boki, $\\alpha$ – kąt między nimi, $h$ – wysokość opuszczona na bok $a$.",
          przyklad: "Dla boków $6$ i $8$ i kąta $30^\\circ$: $P = 6\\cdot 8\\cdot\\frac{1}{2} = 24$.",
          uwaga: "Kąty $\\alpha$ i $180^\\circ - \\alpha$ mają ten sam sinus, więc kąt $150^\\circ$ daje to samo pole co $30^\\circ$.",
        },
        {
          nazwa: "Dwie wysokości",
          slownie: "Pole równoległoboku można policzyć z każdego z dwóch boków. Dłuższy bok ma krótszą wysokość. Wysokość nie jest dłuższa od sąsiedniego boku.",
          tex: "P=a\\cdot h_a=b\\cdot h_b",
          rysunek: `<svg viewBox="0 0 300 156"><path class="w" d="M12 132L192 132L287.2 24L107.2 24Z"/><path class="l" d="M12 132L192 132L287.2 24L107.2 24Z"/><path class="a" d="M107.2 24L107.2 132"/><path class="l" d="M114.2 132L114.2 125L107.2 125"/><path class="a" d="M192 132L90.8 42.7"/><path class="l" d="M86.1 48L91.4 52.6L96 47.3"/><text class="t" x="102" y="150" text-anchor="middle">a = 10</text><text class="t" x="40" y="68" text-anchor="middle">b = 8</text><text class="ta" x="77" y="100" text-anchor="middle">h<tspan dy="3" font-size="10">a</tspan><tspan dy="-3"> = 6</tspan></text><text class="ta" x="163" y="76" text-anchor="middle">h<tspan dy="3" font-size="10">b</tspan><tspan dy="-3"> = 7,5</tspan></text></svg>`,
          litery: "$h_a$, $h_b$ – wysokości opuszczone na boki $a$ i $b$.",
          przyklad: "Dla boków $10$ i $8$ i wysokości $h_a = 6$ na bok $10$: $P = 60$, więc $h_b = 60 : 8 = 7{,}5$.",
          uwaga: "Wysokość opuszczona na bok $a$ nie jest dłuższa niż bok $b$ (i odwrotnie). Jeśli z danych wychodzi dłuższa, takiego równoległoboku nie ma.",
        },
        {
          nazwa: "Pole rombu",
          slownie: "Romb jest równoległobokiem o równych bokach, więc ma wzór równoległoboku. Dodatkowo pole to połowa iloczynu przekątnych.",
          tex: "P=a\\cdot h\\qquad P=a^2\\sin\\alpha\\qquad P=\\frac{ef}{2}",
          rysunek: `<svg viewBox="0 0 300 140"><path class="w" d="M18 66L150 11L282 66L150 121Z"/><path class="l" d="M18 66L150 11L282 66L150 121Z"/><path class="a" d="M18 66L282 66"/><path class="a" d="M150 11L150 121"/><path class="l" d="M158 66L158 58L150 58"/><text class="ta" x="90" y="83" text-anchor="middle">f = 24</text><text class="ta" x="176" y="52" text-anchor="middle">e = 10</text><text class="t" x="225" y="118" text-anchor="middle">a = 13</text></svg>`,
          litery: "$a$ – bok rombu, $h$ – wysokość, $\\alpha$ – kąt rombu, $e$, $f$ – przekątne (odcinki łączące przeciwległe wierzchołki).",
          przyklad: "Dla przekątnych $10$ i $24$: $P = \\frac{10\\cdot 24}{2} = 120$ (bok ma wtedy $\\sqrt{5^2 + 12^2} = 13$). Dla boku $12$ i kąta $150^\\circ$: $P = 12^2\\cdot\\frac{1}{2} = 72$.",
          uwaga: "Wzór $P = \\frac{ef}{2}$ nie obowiązuje dla każdego równoległoboku, tylko dla rombu (i innych czworokątów o prostopadłych przekątnych).",
        },
        {
          nazwa: "Bok rombu z przekątnych",
          slownie: "Przekątne rombu są prostopadłe i dzielą się na połowy. Bok rombu jest więc przeciwprostokątną trójkąta o przyprostokątnych $\\frac{e}{2}$ i $\\frac{f}{2}$.",
          tex: "a^2=\\left(\\frac{e}{2}\\right)^2+\\left(\\frac{f}{2}\\right)^2",
          rysunek: `<svg viewBox="0 0 300 190"><path class="w" d="M150 95L262 95L150 11Z"/><path class="l" d="M38 95L150 11L262 95L150 179Z"/><path class="p" d="M38 95L262 95"/><path class="p" d="M150 11L150 179"/><path class="a" d="M150 95L262 95"/><path class="a" d="M150 95L150 11"/><path class="l" d="M159 95L159 86L150 86"/><path class="l" d="M91 49L97 57"/><path class="l" d="M209 49L203 57"/><path class="l" d="M209 141L203 133"/><path class="l" d="M91 141L97 133"/><text class="ta" x="192" y="112" text-anchor="middle">f/2 = 4</text><text class="ta" x="118" y="76" text-anchor="middle">e/2 = 3</text><text class="t" x="219" y="35" text-anchor="middle">a = 5</text></svg>`,
          litery: "$a$ – bok rombu, $e$, $f$ – jego przekątne.",
          przyklad: "Dla przekątnych $6$ i $8$: $a = \\sqrt{3^2 + 4^2} = 5$.",
          uwaga: "Do wzoru wstawiamy połowy przekątnych, a nie całe przekątne.",
        },
      ],
      jak: [
        "Sprawdź, co jest dane: bok i wysokość, dwa boki i kąt, czy przekątne.",
        "Wybierz wzór: $P = ah$, $P = ab\\sin\\alpha$ albo $P = \\frac{ef}{2}$ (tylko romb).",
        "Brakującą przekątną rombu lub wysokość policz z twierdzenia Pitagorasa albo z równości pól.",
        "Podstaw dane i sprawdź, czy wynik jest sensowny (np. wysokość nie jest dłuższa od boku).",
      ],
      zadania: [
        {
          nr: "11",
          tresc: "Dwa boki równoległoboku mają długości $12$ i $5$, a kąt między nimi ma miarę $30^\\circ$. Pole tego równoległoboku jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$60$", "$15$", "$30\\sqrt{3}$"],
          poprawna: 0,
        },
        {
          nr: "12",
          tresc: "Przekątne rombu mają długości $14$ i $9$. Pole tego rombu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$126$", "$63$", "$23$", "$31{,}5$"],
          poprawna: 1,
        },
        {
          nr: "13",
          tresc: "Pole rombu jest równe $96$, a jedna z jego przekątnych ma długość $12$. Druga przekątna ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$8$", "$32$", "$16$", "$84$"],
          poprawna: 2,
        },
        {
          nr: "14",
          tresc: "W równoległoboku o bokach $15$ i $9$ wysokość opuszczona na dłuższy bok ma długość $6$. Wysokość opuszczona na krótszy bok jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3{,}6$", "$9$", "$15$", "$10$"],
          poprawna: 3,
        },
        {
          nr: "15",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Romb o boku $10$ i kącie ostrym $30^\\circ$ ma pole równe $50$.", litery: "PF", poprawna: 0 },
            { tekst: "Równoległobok o bokach $6$ i $7$ zawsze ma pole równe $42$.", litery: "PF", poprawna: 1 },
            { tekst: "Romb o przekątnych $6$ i $8$ ma bok długości $5$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "16",
          tresc: "Romb ma bok długości $12$ i kąt rozwarty $150^\\circ$. Pole tego rombu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$144$", "$72\\sqrt{3}$", "$36$", "$72$"],
          poprawna: 3,
        },
        {
          nr: "17",
          tresc: "Boki równoległoboku mają długości $8$ i $5$, a kąt ostry między nimi ma miarę $30^\\circ$. Wysokość opuszczona na dłuższy bok jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$2{,}5$", "$\\frac{5\\sqrt{3}}{2}$", "$4\\sqrt{3}$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "18",
          punkty: 2,
          tresc: "W równoległoboku wysokość opuszczona na bok długości $9$ jest równa $4$, a wysokość opuszczona na drugi bok jest równa $4{,}5$. Oblicz pole tego równoległoboku i długość drugiego boku. **Zapisz obliczenia.**",
          rozwiazanie: "Pole: $P = 9\\cdot 4 = 36$.\n\nPole policzone z drugiego boku $b$: $P = b\\cdot 4{,}5$, więc $36 = 4{,}5\\cdot b$ i $b = 36 : 4{,}5 = 8$.\n\nSprawdzenie: wysokość $4$ nie jest dłuższa niż bok $8$, a wysokość $4{,}5$ nie jest dłuższa niż bok $9$, więc taki równoległobok istnieje.\n\nOdpowiedź: pole jest równe $36$, a drugi bok ma długość $8$.",
        },
        {
          nr: "19",
          punkty: 3,
          tresc: "Bok rombu ma długość $13$, a jedna z jego przekątnych ma długość $10$. Oblicz pole tego rombu i jego wysokość. **Zapisz obliczenia.**",
          rozwiazanie: "Przekątne rombu są prostopadłe i dzielą się na połowy. Połowa danej przekątnej ma długość $5$.\n\nPołowa drugiej przekątnej: $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$, więc druga przekątna ma długość $24$.\n\nPole: $P = \\frac{10\\cdot 24}{2} = 120$.\n\nZ $P = a\\cdot h$ dostajemy $h = \\frac{120}{13}$.\n\nOdpowiedź: pole rombu jest równe $120$, a wysokość $\\frac{120}{13}$.",
        },
        {
          nr: "20",
          punkty: 3,
          tresc: "Boki równoległoboku mają długości $8$ i $12$, a jego kąt ostry ma miarę $60^\\circ$. Oblicz pole tego równoległoboku oraz długości obu wysokości. **Zapisz obliczenia.**",
          rozwiazanie: "Pole: $P = 8\\cdot 12\\cdot\\sin 60^\\circ = 96\\cdot\\frac{\\sqrt{3}}{2} = 48\\sqrt{3}$.\n\nWysokość opuszczona na bok $12$: $h_{12} = \\frac{48\\sqrt{3}}{12} = 4\\sqrt{3}$.\n\nWysokość opuszczona na bok $8$: $h_8 = \\frac{48\\sqrt{3}}{8} = 6\\sqrt{3}$.\n\nOdpowiedź: $P = 48\\sqrt{3}$, wysokości mają długości $4\\sqrt{3}$ i $6\\sqrt{3}$.",
        },
      ],
      generatory: [
        {
          id: "rownoleglobok-pole",
          nazwa: "Pole równoległoboku",
          opis: "Pole równoległoboku z boku i wysokości, z boków i kąta, wysokość z pola, z drugiej wysokości albo z kąta.",
          generuj(r) {
            const tryb = r.int(0, 5);
            const lit = { id: "p", typ: "liczba", etykieta: "$P =$" };
            if (tryb === 0) {
              const a = r.int(4, 16), h = r.int(2, 12);
              return {
                tresc: `Jeden z boków równoległoboku ma długość $${a}$, a wysokość opuszczona na ten bok ma długość $${h}$. Oblicz pole tego równoległoboku.`,
                pola: [lit],
                odpowiedz: { p: q(a * h) },
                wynik: `$P = ${a * h}$`,
                rozwiazanie: ["Pole równoległoboku to iloczyn boku i wysokości na niego opuszczonej.", `$P = ${a}\\cdot ${h} = ${a * h}$.`],
              };
            }
            if (tryb === 1) {
              const a = r.int(4, 16), b = r.int(3, 14), kat = r.pick([30, 150]);
              const p = q(a * b, 2);
              return {
                tresc: `Boki równoległoboku mają długości $${a}$ i $${b}$, a kąt między nimi ma miarę $${kat}^\\circ$. Oblicz pole tego równoległoboku.`,
                pola: [lit],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: [
                  "Pole równoległoboku: $P = ab\\sin\\alpha$.",
                  kat === 30 ? "$\\sin 30^\\circ = \\frac{1}{2}$." : "$\\sin 150^\\circ = \\sin(180^\\circ - 150^\\circ) = \\sin 30^\\circ = \\frac{1}{2}$.",
                  `$P = ${a}\\cdot ${b}\\cdot\\frac{1}{2} = ${dz(p)}$.`,
                ],
              };
            }
            if (tryb === 2) {
              const a = r.int(4, 16), b = r.int(3, 14), kat = r.pick([60, 120]);
              const k = q(a * b, 2);
              return {
                tresc: `Boki równoległoboku mają długości $${a}$ i $${b}$, a kąt między nimi ma miarę $${kat}^\\circ$. Pole tego równoległoboku jest równe $k\\sqrt{3}$. Oblicz $k$.`,
                pola: [{ id: "k", typ: "liczba", etykieta: "$k =$" }],
                odpowiedz: { k },
                wynik: `$k = ${dz(k)}$`,
                rozwiazanie: [
                  "Pole równoległoboku: $P = ab\\sin\\alpha$.",
                  kat === 60 ? "$\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$." : "$\\sin 120^\\circ = \\sin(180^\\circ - 120^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.",
                  `$P = ${a}\\cdot ${b}\\cdot\\frac{\\sqrt{3}}{2} = ${dz(k)}\\sqrt{3}$.`,
                ],
              };
            }
            if (tryb === 3) {
              const a = r.int(4, 14), h = r.int(2, 12);
              return {
                tresc: `Pole równoległoboku jest równe $${a * h}$, a jeden z jego boków ma długość $${a}$. Oblicz wysokość opuszczoną na ten bok.`,
                pola: [{ id: "h", typ: "liczba", etykieta: "$h =$" }],
                odpowiedz: { h: q(h) },
                wynik: `$h = ${h}$`,
                rozwiazanie: ["Ze wzoru $P = a\\cdot h$ mamy $h = \\frac{P}{a}$.", `$h = ${a * h} : ${a} = ${h}$.`],
              };
            }
            if (tryb === 5) {
              const a = r.int(4, 16), b = r.intBez(3, 14, a), kat = r.pick([30, 150]);
              const h = q(b, 2);
              return {
                tresc: `Boki równoległoboku mają długości $${a}$ i $${b}$, a jeden z jego kątów ma miarę $${kat}^\\circ$. Oblicz wysokość opuszczoną na bok o długości $${a}$.`,
                pola: [{ id: "h", typ: "liczba", etykieta: "$h =$" }],
                odpowiedz: { h },
                wynik: `$h = ${dz(h)}$`,
                rozwiazanie: [
                  `Wysokość opuszczona na bok $${a}$ to przyprostokątna trójkąta prostokątnego o przeciwprostokątnej $${b}$: $h = ${b}\\sin ${kat}^\\circ$.`,
                  kat === 30 ? "$\\sin 30^\\circ = \\frac{1}{2}$." : "$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.",
                  `$h = ${b}\\cdot\\frac{1}{2} = ${dz(h)}$.`,
                ],
              };
            }
            for (;;) {
              const b = r.int(4, 14), hb = r.int(3, 12), P = b * hb;
              const dziel = [];
              // wysokość nie może być dłuższa od sąsiedniego boku: ha < b oraz hb < a
              for (let a = 4; a <= 20; a++) if (a !== b && P % a === 0 && P / a < b && hb < a) dziel.push(a);
              if (!dziel.length) continue;
              const a = r.pick(dziel), ha = P / a;
              return {
                tresc: `W równoległoboku wysokość opuszczona na bok o długości $${a}$ ma długość $${ha}$. Drugi bok ma długość $${b}$. Oblicz wysokość opuszczoną na ten drugi bok.`,
                pola: [{ id: "h", typ: "liczba", etykieta: "$h =$" }],
                odpowiedz: { h: q(hb) },
                wynik: `$h = ${hb}$`,
                rozwiazanie: [
                  `Pole: $P = ${a}\\cdot ${ha} = ${P}$.`,
                  `To samo pole to $b\\cdot h$, czyli $${P} = ${b}\\cdot h$.`,
                  `$h = ${P} : ${b} = ${hb}$.`,
                ],
              };
            }
          },
        },
        {
          id: "romb-pole",
          nazwa: "Romb – pole i bok",
          opis: "Pole rombu z przekątnych lub z boku i kąta, bok rombu z przekątnych albo brakująca przekątna.",
          generuj(r) {
            const tryb = r.int(0, 4);
            if (tryb === 4) {
              const a = r.int(3, 16), kat = r.pick([30, 150]);
              const p = q(a * a, 2);
              return {
                tresc: `Bok rombu ma długość $${a}$, a jeden z jego kątów ma miarę $${kat}^\\circ$. Oblicz pole tego rombu.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: [
                  "Romb jest równoległobokiem o równych bokach, więc $P = a^2\\sin\\alpha$.",
                  kat === 30 ? "$\\sin 30^\\circ = \\frac{1}{2}$." : "$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.",
                  `$P = ${a}^2\\cdot\\frac{1}{2} = ${dz(p)}$.`,
                ],
              };
            }
            if (tryb === 0) {
              const e = r.int(4, 20), f = r.int(3, 18);
              const p = q(e * f, 2);
              return {
                tresc: `Przekątne rombu mają długości $${e}$ i $${f}$. Oblicz pole tego rombu.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: ["Pole rombu to połowa iloczynu przekątnych: $P = \\frac{ef}{2}$.", `$P = \\frac{${e}\\cdot ${f}}{2} = ${dz(p)}$.`],
              };
            }
            if (tryb === 1) {
              const [p0, s0, c0] = r.pick(TROJKI);
              const [p, s] = r.chance() ? [p0, s0] : [s0, p0];
              const k = r.int(1, 3);
              return {
                tresc: `Przekątne rombu mają długości $${2 * p * k}$ i $${2 * s * k}$. Oblicz długość boku tego rombu.`,
                pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }],
                odpowiedz: { a: q(c0 * k) },
                wynik: `$a = ${c0 * k}$`,
                rozwiazanie: [
                  `Przekątne rombu są prostopadłe i dzielą się na połowy, więc ich połowy mają długości $${p * k}$ i $${s * k}$.`,
                  "Bok rombu jest przeciwprostokątną trójkąta o tych przyprostokątnych.",
                  `$a = \\sqrt{${p * k}^2 + ${s * k}^2} = ${c0 * k}$.`,
                ],
              };
            }
            if (tryb === 2) {
              const e = r.int(4, 16), f = r.int(4, 16);
              if ((e * f) % 2) return this.generuj(r);
              const P = (e * f) / 2;
              return {
                tresc: `Pole rombu jest równe $${P}$, a jedna z jego przekątnych ma długość $${e}$. Oblicz długość drugiej przekątnej.`,
                pola: [{ id: "f", typ: "liczba", etykieta: "$f =$" }],
                odpowiedz: { f: q(f) },
                wynik: `$f = ${f}$`,
                rozwiazanie: [`Ze wzoru $P = \\frac{ef}{2}$ mamy $f = \\frac{2P}{e}$.`, `$f = \\frac{2\\cdot ${P}}{${e}} = ${f}$.`],
              };
            }
            const [p0, s0, c0] = r.pick(TROJKI);
            const [p, s] = r.chance() ? [p0, s0] : [s0, p0];
            const k = r.int(1, 3);
            const P = 2 * p * s * k * k;
            return {
              tresc: `Bok rombu ma długość $${c0 * k}$, a jedna z jego przekątnych ma długość $${2 * p * k}$. Oblicz pole tego rombu.`,
              pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
              odpowiedz: { p: q(P) },
              wynik: `$P = ${P}$`,
              rozwiazanie: [
                `Połowa danej przekątnej ma długość $${p * k}$.`,
                `Połowa drugiej przekątnej: $\\sqrt{${c0 * k}^2 - ${p * k}^2} = ${s * k}$, więc druga przekątna ma długość $${2 * s * k}$.`,
                `$P = \\frac{${2 * p * k}\\cdot ${2 * s * k}}{2} = ${P}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5.3
    {
      id: "trapez",
      nazwa: "Pole trapezu",
      sciaga: [
        {
          nazwa: "Pole trapezu",
          slownie: "Pole trapezu to połowa sumy długości podstaw razy wysokość, czyli odległość między podstawami.",
          tex: "P=\\frac{a+b}{2}\\cdot h",
          rysunek: `<svg viewBox="0 0 300 156"><path class="w" d="M40 134L260 134L220 24L88 24Z"/><path class="l" d="M40 134L260 134L220 24L88 24Z"/><path class="a" d="M88 24L88 134"/><path class="l" d="M96 134L96 126L88 126"/><text class="t" x="150" y="152" text-anchor="middle">a = 10</text><text class="t" x="154" y="17" text-anchor="middle">b = 6</text><text class="ta" x="114" y="84" text-anchor="middle">h = 5</text></svg>`,
          litery: "$a$, $b$ – podstawy trapezu (boki równoległe), $h$ – wysokość.",
          przyklad: "Dla $a = 10$, $b = 6$, $h = 5$: $P = \\frac{10 + 6}{2}\\cdot 5 = 40$.",
          uwaga: "Wysokość to odległość między podstawami, a nie długość ramienia (chyba że ramię jest prostopadłe do podstaw).",
        },
        {
          nazwa: "Odcinek środkowy",
          slownie: "Odcinek łączący środki ramion ma długość równą połowie sumy podstaw. Dlatego pole trapezu to iloczyn tego odcinka i wysokości.",
          tex: "m=\\frac{a+b}{2}\\qquad P=m\\cdot h",
          rysunek: `<svg viewBox="0 0 300 160"><path class="w" d="M30 136L264 136L210 32L80 32Z"/><path class="l" d="M30 136L264 136L210 32L80 32Z"/><path class="a" d="M55 84L237 84"/><path class="l" d="M38 107.8L47 112.2"/><path class="l" d="M63 55.8L72 60.2"/><path class="l" d="M246.1 112.3L254.9 107.7"/><path class="l" d="M219.1 60.3L227.9 55.7"/><path class="p" d="M80 32L80 136"/><path class="l" d="M87 136L87 129L80 129"/><text class="t" x="147" y="154" text-anchor="middle">a = 9</text><text class="t" x="145" y="24" text-anchor="middle">b = 5</text><text class="ta" x="146" y="70" text-anchor="middle">m = 7</text><text class="tm" x="110" y="114" text-anchor="middle">h = 4</text></svg>`,
          litery: "$m$ – odcinek łączący środki ramion, $a$, $b$ – podstawy, $h$ – wysokość.",
          przyklad: "Dla podstaw $9$ i $5$: $m = \\frac{9 + 5}{2} = 7$. Dla $m = 7$ i $h = 4$: $P = 28$.",
        },
        {
          nazwa: "Wysokość trapezu równoramiennego",
          slownie: "Wysokości poprowadzone z końców krótszej podstawy odcinają dwa przystające trójkąty prostokątne. Ich przyprostokątna na dłuższej podstawie to połowa różnicy podstaw.",
          tex: "h=\\sqrt{c^2-\\left(\\frac{a-b}{2}\\right)^2}",
          rysunek: `<svg viewBox="0 0 300 130"><path class="w" d="M24 100L276 100L222 28L78 28Z"/><path class="l" d="M24 100L276 100L222 28L78 28Z"/><path class="a" d="M78 28L78 100"/><path class="l" d="M85 100L85 93L78 93"/><path class="l" d="M47 61L55 67"/><path class="l" d="M245 67L253 61"/><text class="t" x="51" y="118" text-anchor="middle">x = 3</text><text class="t" x="190" y="118" text-anchor="middle">a = 14</text><text class="t" x="150" y="20" text-anchor="middle">b = 8</text><text class="t" x="30" y="56" text-anchor="middle">c = 5</text><text class="ta" x="108" y="70" text-anchor="middle">h = 4</text></svg>`,
          litery: "$a$, $b$ – podstawy ($a > b$), $c$ – ramię, $h$ – wysokość.",
          przyklad: "Dla $a = 14$, $b = 8$, $c = 5$: $\\frac{a - b}{2} = 3$, $h = \\sqrt{25 - 9} = 4$, $P = \\frac{22}{2}\\cdot 4 = 44$.",
          uwaga: "Odcinek $\\frac{a-b}{2}$, a nie całą różnicę $a - b$, wstawiamy do wzoru na wysokość.",
        },
        {
          nazwa: "Wysokość z ramienia i kąta",
          slownie: "Ramię, wysokość i odcinek na dłuższej podstawie tworzą trójkąt prostokątny. Gdy znasz ramię i kąt ostry przy podstawie, wysokość liczysz z sinusa.",
          tex: "h=c\\sin\\alpha\\qquad x=c\\cos\\alpha",
          rysunek: `<svg viewBox="0 0 300 140"><path class="w" d="M24 112L272 112L243.8 44L141.8 44Z"/><path class="l" d="M24 112L272 112L243.8 44L141.8 44Z"/><path class="a" d="M141.8 44L141.8 112"/><path class="l" d="M148.8 112L148.8 105L141.8 105"/><path class="a" d="M52 112A28 28 0 0 0 48.2 98"/><text class="ta" x="70" y="105" text-anchor="middle">α</text><text class="t" x="85" y="130" text-anchor="middle">x = 4√3</text><text class="t" x="40" y="60" text-anchor="middle">c = 8</text><text class="ta" x="169.8" y="84" text-anchor="middle">h = 4</text><text class="t" x="218" y="130" text-anchor="middle">a</text><text class="t" x="182" y="22" text-anchor="middle">b</text></svg>`,
          litery: "$c$ – ramię, $\\alpha$ – kąt ostry przy podstawie, $h$ – wysokość, $x$ – odcinek podstawy odcięty wysokością.",
          przyklad: "Dla $c = 8$ i $\\alpha = 30^\\circ$: $h = 8\\cdot\\frac{1}{2} = 4$, $x = 8\\cdot\\frac{\\sqrt{3}}{2} = 4\\sqrt{3}$.",
          uwaga: "W trapezie prostokątnym krótsze ramię jest wysokością, a dłuższe jest przeciwprostokątnym trójkąta o przyprostokątnych $h$ i $a - b$.",
        },
      ],
      jak: [
        "Wypisz podstawy i wysokość. Jeśli wysokości brakuje, narysuj ją i znajdź trójkąt prostokątny.",
        "Wysokość policz z twierdzenia Pitagorasa albo z $h = c\\sin\\alpha$.",
        "Wstaw dane do wzoru $P = \\frac{a+b}{2}\\cdot h$.",
        "Gdy znasz pole, wyznacz niewiadomą z równania, np. $h = \\frac{2P}{a+b}$.",
      ],
      zadania: [
        {
          nr: "21",
          tresc: "Trapez ma podstawy długości $12$ i $8$ oraz wysokość $5$. Pole tego trapezu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$100$", "$60$", "$40$", "$50$"],
          poprawna: 3,
        },
        {
          nr: "22",
          tresc: "Pole trapezu jest równe $54$, a jego podstawy mają długości $7$ i $11$. Wysokość tego trapezu jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$12$", "$6$", "$9$"],
          poprawna: 2,
        },
        {
          nr: "23",
          tresc: "Trapez równoramienny ma podstawy długości $20$ i $10$ oraz ramię długości $13$. Pole tego trapezu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$180$", "$195$", "$360$", "$150$"],
          poprawna: 0,
        },
        {
          nr: "24",
          tresc: "W trapezie prostokątnym podstawy mają długości $9$ i $4$, a krótsze ramię ma długość $12$. Dłuższe ramię tego trapezu ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$13$", "$\\sqrt{119}$", "$5$"],
          poprawna: 1,
        },
        {
          nr: "25",
          tresc: "Ramię trapezu ma długość $10$ i tworzy z dłuższą podstawą kąt $30^\\circ$. Podstawy trapezu mają długości $14$ i $6$. Pole tego trapezu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$100$", "$50$", "$50\\sqrt{3}$", "$25$"],
          poprawna: 1,
        },
        {
          nr: "26",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Trapez równoramienny o podstawach $8$ i $2$ i wysokości $4$ ma pole $20$.", litery: "PF", poprawna: 0 },
            { tekst: "Trapez o podstawach $6$ i $10$ i wysokości $3$ ma pole $48$.", litery: "PF", poprawna: 1 },
            { tekst: "Trapez, w którym odcinek łączący środki ramion ma długość $7$, a wysokość $4$, ma pole $28$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "27",
          tresc: "Odcinek łączący środki ramion trapezu ma długość $9$, a jedna z podstaw trapezu ma długość $12$. Druga podstawa ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$6$", "$10{,}5$", "$15$"],
          poprawna: 1,
        },
        {
          nr: "28",
          tresc: "Trapez równoramienny ma podstawy długości $12$ i $6$ oraz kąt ostry $45^\\circ$. Pole tego trapezu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$54$", "$18$", "$27\\sqrt{2}$", "$27$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "29",
          punkty: 2,
          tresc: "Trapez równoramienny ma podstawy długości $18$ i $8$ oraz ramię długości $13$. Oblicz pole tego trapezu. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokości poprowadzone z końców krótszej podstawy odcinają na dłuższej podstawie odcinki długości $\\frac{18 - 8}{2} = 5$.\n\nWysokość: $h = \\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.\n\nPole: $P = \\frac{18 + 8}{2}\\cdot 12 = 13\\cdot 12 = 156$.\n\nOdpowiedź: pole trapezu jest równe $156$.",
        },
        {
          nr: "30",
          punkty: 3,
          tresc: "W trapezie prostokątnym dłuższe ramię ma długość $8$ i tworzy z dłuższą podstawą kąt $60^\\circ$. Krótsza podstawa ma długość $5$. Oblicz pole tego trapezu. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokość trapezu: $h = 8\\sin 60^\\circ = 8\\cdot\\frac{\\sqrt{3}}{2} = 4\\sqrt{3}$.\n\nOdcinek dłuższej podstawy wystający poza krótszą: $8\\cos 60^\\circ = 8\\cdot\\frac{1}{2} = 4$, więc dłuższa podstawa ma długość $5 + 4 = 9$.\n\nPole: $P = \\frac{9 + 5}{2}\\cdot 4\\sqrt{3} = 7\\cdot 4\\sqrt{3} = 28\\sqrt{3}$.\n\nOdpowiedź: pole trapezu jest równe $28\\sqrt{3}$.",
        },
        {
          nr: "31",
          punkty: 3,
          tresc: "Trapez równoramienny ma krótszą podstawę długości $6$, ramię długości $8$ i kąt ostry $60^\\circ$. Oblicz pole i obwód tego trapezu. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokość trapezu: $h = 8\\sin 60^\\circ = 8\\cdot\\frac{\\sqrt{3}}{2} = 4\\sqrt{3}$.\n\nWysokość odcina na dłuższej podstawie odcinek $x = 8\\cos 60^\\circ = 8\\cdot\\frac{1}{2} = 4$. Trapez jest równoramienny, więc po obu stronach odcinamy po $4$.\n\nDłuższa podstawa: $6 + 2\\cdot 4 = 14$.\n\nPole: $P = \\frac{14 + 6}{2}\\cdot 4\\sqrt{3} = 10\\cdot 4\\sqrt{3} = 40\\sqrt{3}$.\n\nObwód: $O = 14 + 6 + 2\\cdot 8 = 36$.\n\nOdpowiedź: pole trapezu jest równe $40\\sqrt{3}$, a obwód $36$.",
        },
      ],
      generatory: [
        {
          id: "trapez-pole",
          nazwa: "Pole trapezu",
          opis: "Pole trapezu z podstaw i wysokości albo brakująca wysokość lub podstawa z pola.",
          generuj(r) {
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              const a = r.int(6, 20), b = r.int(2, a - 2), h = r.int(2, 12);
              const p = q((a + b) * h, 2);
              return {
                tresc: `Trapez ma podstawy długości $${a}$ i $${b}$ oraz wysokość $${h}$. Oblicz pole tego trapezu.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: ["Pole trapezu: $P = \\frac{a+b}{2}\\cdot h$.", `$P = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${dz(p)}$.`],
              };
            }
            if (tryb === 1) {
              for (;;) {
                const a = r.int(6, 20), b = r.int(2, a - 2), h = r.int(2, 12);
                if (((a + b) * h) % 2) continue;
                const P = ((a + b) * h) / 2;
                return {
                  tresc: `Pole trapezu jest równe $${P}$, a jego podstawy mają długości $${a}$ i $${b}$. Oblicz wysokość tego trapezu.`,
                  pola: [{ id: "h", typ: "liczba", etykieta: "$h =$" }],
                  odpowiedz: { h: q(h) },
                  wynik: `$h = ${h}$`,
                  rozwiazanie: ["Ze wzoru $P = \\frac{a+b}{2}\\cdot h$ mamy $h = \\frac{2P}{a+b}$.", `$h = \\frac{2\\cdot ${P}}{${a} + ${b}} = \\frac{${2 * P}}{${a + b}} = ${h}$.`],
                };
              }
            }
            if (tryb === 2) {
              const m = r.int(3, 15), h = r.int(2, 12);
              return {
                tresc: `Odcinek łączący środki ramion trapezu ma długość $${m}$, a wysokość trapezu jest równa $${h}$. Oblicz pole tego trapezu.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p: q(m * h) },
                wynik: `$P = ${m * h}$`,
                rozwiazanie: ["Odcinek łączący środki ramion ma długość $\\frac{a+b}{2}$, więc $P = m\\cdot h$.", `$P = ${m}\\cdot ${h} = ${m * h}$.`],
              };
            }
            for (;;) {
              const a = r.int(6, 20), b = r.int(2, a - 2), h = r.int(2, 12);
              if (((a + b) * h) % 2) continue;
              const P = ((a + b) * h) / 2;
              return {
                tresc: `Pole trapezu jest równe $${P}$, wysokość tego trapezu ma długość $${h}$, a jedna z podstaw ma długość $${a}$. Oblicz długość drugiej podstawy.`,
                pola: [{ id: "b", typ: "liczba", etykieta: "$b =$" }],
                odpowiedz: { b: q(b) },
                wynik: `$b = ${b}$`,
                rozwiazanie: [
                  `Z równania $${P} = \\frac{${a} + b}{2}\\cdot ${h}$ mamy $${a} + b = \\frac{2\\cdot ${P}}{${h}} = ${a + b}$.`,
                  `$b = ${a + b} - ${a} = ${b}$.`,
                ],
              };
            }
          },
        },
        {
          id: "trapez-ramie",
          nazwa: "Trapez z ramieniem",
          opis: "Pole trapezu równoramiennego (z ramienia albo z kąta 45° lub 60°), dłuższe ramię trapezu prostokątnego albo pole z ramienia i kąta 30°.",
          generuj(r) {
            const tryb = r.int(0, 4);
            if (tryb === 3) {
              const m = r.int(1, 6), b = r.int(2, 12);
              const k = (b + m) * m, hs = m === 1 ? "\\sqrt{3}" : `${m}\\sqrt{3}`;
              return {
                tresc: `Trapez równoramienny ma krótszą podstawę długości $${b}$, ramię długości $${2 * m}$ i kąt ostry $60^\\circ$. Pole tego trapezu jest równe $k\\sqrt{3}$. Oblicz $k$.`,
                pola: [{ id: "k", typ: "liczba", etykieta: "$k =$" }],
                odpowiedz: { k: q(k) },
                wynik: `$k = ${k}$`,
                rozwiazanie: [
                  `Wysokość: $h = ${2 * m}\\sin 60^\\circ = ${hs}$. Wysokość odcina na dłuższej podstawie odcinki $${2 * m}\\cos 60^\\circ = ${m}$.`,
                  `Dłuższa podstawa: $${b} + 2\\cdot ${m} = ${b + 2 * m}$.`,
                  `$P = \\frac{${b + 2 * m} + ${b}}{2}\\cdot ${hs} = ${b + m}\\cdot ${hs} = ${k}\\sqrt{3}$.`,
                ],
              };
            }
            if (tryb === 4) {
              const x = r.int(1, 8), b = r.int(2, 12), a = b + 2 * x;
              return {
                tresc: `Trapez równoramienny ma podstawy długości $${a}$ i $${b}$, a kąt ostry przy dłuższej podstawie ma miarę $45^\\circ$. Oblicz pole tego trapezu.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p: q(a + b, 2).mul(x) },
                wynik: `$P = ${dz(q(a + b, 2).mul(x))}$`,
                rozwiazanie: [
                  `Wysokości odcinają na dłuższej podstawie odcinki długości $\\frac{${a} - ${b}}{2} = ${x}$.`,
                  `Trójkąt prostokątny z kątem $45^\\circ$ jest równoramienny, więc $h = ${x}$.`,
                  `$P = \\frac{${a} + ${b}}{2}\\cdot ${x} = ${dz(q(a + b, 2).mul(x))}$.`,
                ],
              };
            }
            const [p0, s0, c0] = r.pick(TROJKI);
            const [p, s] = r.chance() ? [p0, s0] : [s0, p0];
            const k = r.int(1, 2);
            const b = r.int(2, 10);
            if (tryb === 0) {
              const x = s * k, h = p * k, a = b + 2 * x, c = c0 * k;
              const P = ((a + b) * h) / 2;
              return {
                tresc: `Trapez równoramienny ma podstawy długości $${a}$ i $${b}$ oraz ramię długości $${c}$. Oblicz pole tego trapezu.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p: q(P) },
                wynik: `$P = ${P}$`,
                rozwiazanie: [
                  `Wysokości odcinają na dłuższej podstawie odcinki długości $\\frac{${a} - ${b}}{2} = ${x}$.`,
                  `Wysokość: $h = \\sqrt{${c}^2 - ${x}^2} = ${h}$.`,
                  `$P = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${P}$.`,
                ],
              };
            }
            if (tryb === 1) {
              const x = s * k, h = p * k, a = b + x, c = c0 * k;
              return {
                tresc: `W trapezie prostokątnym podstawy mają długości $${a}$ i $${b}$, a krótsze ramię (prostopadłe do podstaw) ma długość $${h}$. Oblicz długość dłuższego ramienia.`,
                pola: [{ id: "c", typ: "liczba", etykieta: "$c =$" }],
                odpowiedz: { c: q(c) },
                wynik: `$c = ${c}$`,
                rozwiazanie: [
                  `Krótsze ramię jest wysokością trapezu. Dłuższe ramię jest przeciwprostokątną trójkąta o przyprostokątnych $${h}$ i $${a} - ${b} = ${x}$.`,
                  `$c = \\sqrt{${h}^2 + ${x}^2} = ${c}$.`,
                ],
              };
            }
            const c = 2 * r.int(2, 8), bb = r.int(3, 10), a = bb + r.int(2, 10);
            const P = q((a + bb) * c, 4);
            return {
              tresc: `W trapezie ramię o długości $${c}$ tworzy z dłuższą podstawą kąt $30^\\circ$. Podstawy trapezu mają długości $${a}$ i $${bb}$. Oblicz pole tego trapezu.`,
              pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
              odpowiedz: { p: P },
              wynik: `$P = ${dz(P)}$`,
              rozwiazanie: [
                `Wysokość trapezu: $h = ${c}\\sin 30^\\circ = ${c}\\cdot\\frac{1}{2} = ${c / 2}$.`,
                `$P = \\frac{${a} + ${bb}}{2}\\cdot ${c / 2} = ${dz(P)}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5.4
    {
      id: "zadania-rozne",
      nazwa: "Pole czworokąta – zadania różne",
      sciaga: [
        {
          nazwa: "Podział na trójkąty",
          slownie: "Przekątna dzieli czworokąt wypukły na dwa trójkąty. Pole czworokąta to suma pól tych trójkątów.",
          tex: "P=\\frac{1}{2}d\\,(h_1+h_2)",
          rysunek: `<svg viewBox="0 0 300 196"><path class="w" d="M30 90L95 18L270 90Z"/><path class="w2" d="M30 90L270 90L185 186Z"/><path class="l" d="M30 90L95 18L270 90L185 186Z"/><path class="a" d="M30 90L270 90"/><path class="p" d="M95 18L95 90"/><path class="p" d="M185 186L185 90"/><path class="l" d="M102 90L102 83L95 83"/><path class="l" d="M192 90L192 97L185 97"/><text class="ta" x="130" y="108" text-anchor="middle">d = 10</text><text class="t" x="125" y="58" text-anchor="middle">h₁ = 3</text><text class="t" x="150" y="128" text-anchor="middle">h₂ = 4</text></svg>`,
          litery: "$d$ – przekątna, $h_1$, $h_2$ – odległości pozostałych wierzchołków od prostej, w której leży przekątna.",
          przyklad: "Dla $d = 10$, $h_1 = 3$, $h_2 = 4$: $P = \\frac{1}{2}\\cdot 10\\cdot 3 + \\frac{1}{2}\\cdot 10\\cdot 4 = 35$.",
        },
        {
          nazwa: "Pole z przekątnych",
          slownie: "Pole czworokąta wypukłego można policzyć z przekątnych i kąta między nimi. Gdy przekątne są prostopadłe, sinus jest równy $1$. Wzór z sinusem kąta między przekątnymi jest poza wymaganiami matury podstawowej, a wzór dla przekątnych prostopadłych – nie.",
          tex: "P=\\frac{1}{2}ef\\sin\\varphi\\qquad P=\\frac{ef}{2}\\ (\\varphi=90^\\circ)",
          rysunek: `<svg viewBox="0 0 300 150"><path class="w" d="M28 62L186.4 26L268 62L20.1 122Z"/><path class="l" d="M28 62L186.4 26L268 62L20.1 122Z"/><path class="a" d="M28 62L268 62"/><path class="a" d="M186.4 26L20.1 122"/><path class="a" d="M158 62A34 34 0 0 0 153.4 45"/><text class="ta" x="178" y="50" text-anchor="middle">φ</text><text class="t" x="203" y="53" text-anchor="middle">f</text><text class="t" x="82" y="102" text-anchor="middle">e</text><text class="tm" x="150" y="144" text-anchor="middle">e = 8, f = 10, φ = 30°, P = ½ · 8 · 10 · ½ = 20</text></svg>`,
          litery: "$e$, $f$ – przekątne, $\\varphi$ – kąt między nimi.",
          przyklad: "Dla $e = 8$, $f = 10$, $\\varphi = 30^\\circ$: $P = \\frac{1}{2}\\cdot 8\\cdot 10\\cdot\\frac{1}{2} = 20$ (poza wymaganiami matury podstawowej). Dla przekątnych prostopadłych: $P = 40$.",
          uwaga: "Wzór $\\frac{ef}{2}$ bez sinusa działa tylko dla przekątnych prostopadłych (romb, kwadrat, deltoid).",
        },
        {
          nazwa: "Pole deltoidu",
          slownie: "Deltoid to czworokąt, który ma dwie pary sąsiednich boków równych. Jego przekątne są prostopadłe, więc pole liczysz jak dla rombu: połowa iloczynu przekątnych.",
          tex: "P=\\frac{ef}{2}",
          rysunek: `<svg viewBox="0 0 300 192"><path class="w" d="M150 14L206 78L150 174L94 78Z"/><path class="l" d="M150 14L206 78L150 174L94 78Z"/><path class="a" d="M150 14L150 174"/><path class="a" d="M94 78L206 78"/><path class="l" d="M158 78L158 70L150 70"/><path class="l" d="M125.8 49.3L118.2 42.7"/><path class="l" d="M181.8 42.7L174.2 49.3"/><path class="l" d="M118.4 129.8L127.1 124.8"/><path class="l" d="M116.9 127.2L125.6 122.2"/><path class="l" d="M172.9 124.8L181.6 129.8"/><path class="l" d="M174.4 122.2L183.1 127.2"/><text class="ta" x="163" y="140" text-anchor="middle">e</text><text class="ta" x="186" y="70" text-anchor="middle">f</text><text class="tm" x="150" y="188" text-anchor="middle">e = 10, f = 7, P = ½ · 10 · 7 = 35</text></svg>`,
          litery: "$e$ – przekątna, która jest osią symetrii, $f$ – druga przekątna.",
          przyklad: "Dla $e = 10$ i $f = 7$: $P = \\frac{10\\cdot 7}{2} = 35$. Gdy znasz boki: dla $|AB| = |AD| = 10$, $|CB| = |CD| = 17$ i $|BD| = 16$ połowa przekątnej $BD$ to $8$, a przekątna $AC$ ma długość $\\sqrt{10^2 - 8^2} + \\sqrt{17^2 - 8^2} = 6 + 15 = 21$.",
          uwaga: "W deltoidzie (inaczej niż w rombie) tylko jedna przekątna dzieli drugą na połowy. Romb jest szczególnym deltoidem.",
        },
        {
          nazwa: "Pole wielokąta",
          slownie: "Wielokąt dziel na prostokąty, trójkąty i trapezy albo dopełnij do prostokąta i odejmij pola części, których w wielokącie nie ma.",
          rysunek: `<svg viewBox="0 0 300 224"><path class="w" d="M50 24L170 24L170 84L250 84L250 184L50 184Z"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M50 24L50 184M70 24L70 184M90 24L90 184M110 24L110 184M130 24L130 184M150 24L150 184M170 24L170 184M190 84L190 184M210 84L210 184M230 84L230 184M250 84L250 184M50 24L170 24M50 44L170 44M50 64L170 64M50 84L250 84M50 104L250 104M50 124L250 124M50 144L250 144M50 164L250 164M50 184L250 184"/><path class="l" d="M50 24L170 24L170 84L250 84L250 184L50 184Z"/><path class="p" d="M170 24L250 24L250 84"/><text class="t" x="150" y="201" text-anchor="middle">10</text><text class="t" x="36" y="109" text-anchor="middle">8</text><text class="t" x="210" y="17" text-anchor="middle">4</text><text class="t" x="262" y="59" text-anchor="middle">3</text><text class="tm" x="150" y="220" text-anchor="middle">pole: 10 · 8 − 4 · 3 = 80 − 12 = 68 kratek</text></svg>`,
          przyklad: "Z prostokąta $10\\times 8$ odcięto narożnik $4\\times 3$: $P = 80 - 12 = 68$.",
          uwaga: "Przy odcinaniu prostokątnego narożnika obwód się nie zmienia, ale pole maleje.",
        },
        {
          nazwa: "Przypomnienie: pole trójkąta",
          slownie: "Pole trójkąta liczysz z boku i wysokości albo z dwóch boków i kąta między nimi. Trójkąt równoboczny ma gotowy wzór.",
          tex: "P=\\frac{1}{2}ah\\qquad P=\\frac{1}{2}ab\\sin\\gamma\\qquad P=\\frac{a^2\\sqrt{3}}{4}",
          litery: "$a$, $b$ – boki, $h$ – wysokość opuszczona na bok $a$, $\\gamma$ – kąt między bokami $a$ i $b$.",
          przyklad: "Dla $a = 6$ i $h = 4$: $P = 12$. Dla boków $6$ i $5$ i kąta $30^\\circ$: $P = \\frac{1}{2}\\cdot 6\\cdot 5\\cdot\\frac{1}{2} = 7{,}5$. Trójkąt równoboczny o boku $4$: $P = 4\\sqrt{3}$.",
        },
        {
          nazwa: "Pole sześciokąta foremnego",
          slownie: "Sześciokąt foremny ma sześć równych boków i równe kąty. Dzieli się na $6$ trójkątów równobocznych o boku takim samym jak bok sześciokąta.",
          tex: "P=6\\cdot\\frac{a^2\\sqrt{3}}{4}=\\frac{3a^2\\sqrt{3}}{2}",
          rysunek: `<svg viewBox="0 0 300 190"><path class="w" d="M150 84L218 84L184 25.1Z"/><path class="l" d="M218 84L184 25.1L116 25.1L82 84L116 142.9L184 142.9Z"/><path class="p" d="M150 84L218 84"/><path class="p" d="M150 84L184 25.1"/><path class="p" d="M150 84L116 25.1"/><path class="p" d="M150 84L82 84"/><path class="p" d="M150 84L116 142.9"/><path class="p" d="M150 84L184 142.9"/><path class="l" d="M150 137.9L150 147.9"/><text class="t" x="150" y="159.9" text-anchor="middle">a = 4</text><text class="tm" x="150" y="184" text-anchor="middle">6 trójkątów równobocznych: P = 6 · 4²√3/4 = 24√3</text></svg>`,
          litery: "$a$ – bok sześciokąta.",
          przyklad: "Dla $a = 4$: $P = 6\\cdot\\frac{4^2\\sqrt{3}}{4} = 24\\sqrt{3}$.",
          uwaga: "Nie zapomnij o mnożeniu przez $6$: wzór $\\frac{a^2\\sqrt{3}}{4}$ to pole tylko jednego trójkąta.",
        },
      ],
      jak: [
        "Naszkicuj czworokąt (lub wielokąt) i zaznacz wszystkie dane.",
        "Wybierz sposób: podział na trójkąty, wzór z przekątnych albo dopełnienie do prostokąta.",
        "Brakujące długości policz z twierdzenia Pitagorasa lub funkcji trygonometrycznych.",
        "Dodaj albo odejmij pola części i zapisz odpowiedź z jednostką.",
      ],
      zadania: [
        {
          nr: "32",
          tresc: "(poza wymaganiami matury podstawowej) Przekątne czworokąta wypukłego mają długości $12$ i $10$ i przecinają się pod kątem $30^\\circ$. Pole tego czworokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$60$", "$30$", "$15$", "$30\\sqrt{3}$"],
          poprawna: 1,
        },
        {
          nr: "33",
          tresc: "Przekątne deltoidu mają długości $10$ i $7$ i są prostopadłe. Pole tego deltoidu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$70$", "$17$", "$17{,}5$", "$35$"],
          poprawna: 3,
        },
        {
          nr: "34",
          tresc: "Sześciokąt foremny ma bok długości $4$. Pole tego sześciokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$16\\sqrt{3}$", "$48$", "$24\\sqrt{3}$", "$12\\sqrt{3}$"],
          poprawna: 2,
        },
        {
          nr: "35",
          tresc: "W czworokącie wypukłym $ABCD$ przekątna $AC$ ma długość $14$. Wierzchołek $B$ leży w odległości $3$ od prostej $AC$, a wierzchołek $D$ – w odległości $5$ od tej prostej, po przeciwnej stronie. Pole czworokąta $ABCD$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$56$", "$112$", "$42$", "$70$"],
          poprawna: 0,
        },
        {
          nr: "36",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Czworokąt o przekątnych $6$ i $8$ zawsze ma pole $24$.", litery: "PF", poprawna: 1 },
            { tekst: "Każdy czworokąt wypukły można podzielić przekątną na dwa trójkąty.", litery: "PF", poprawna: 0 },
            { tekst: "Czworokąt o prostopadłych przekątnych $5$ i $12$ ma pole $30$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "37",
          tresc: "Z prostokąta o bokach $12$ i $9$ odcięto w narożniku trójkąt prostokątny o przyprostokątnych $4$ i $3$. Pole powstałego pięciokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$96$", "$102$", "$105$", "$104$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "38",
          punkty: 3,
          tresc: "Działka ma kształt wielokąta powstałego z prostokąta o bokach $20$ m i $12$ m po odcięciu z jednego rogu prostokąta o bokach $8$ m i $5$ m. Oblicz pole i obwód tej działki. **Zapisz obliczenia.**",
          rozwiazanie: "Pole prostokąta: $20\\cdot 12 = 240\\ \\text{m}^2$. Pole odciętego prostokąta: $8\\cdot 5 = 40\\ \\text{m}^2$.\n\nPole działki: $240 - 40 = 200\\ \\text{m}^2$.\n\nBoki działki mają długości (m): $20$, $12$, $20 - 8 = 12$, $5$, $8$, $12 - 5 = 7$.\n\nObwód: $20 + 12 + 12 + 5 + 8 + 7 = 64\\ \\text{m}$ (tyle samo co obwód dużego prostokąta: $2\\cdot(20 + 12) = 64$).\n\nOdpowiedź: pole działki jest równe $200\\ \\text{m}^2$, a obwód $64\\ \\text{m}$.",
        },
        {
          nr: "39",
          punkty: 3,
          tresc: "W czworokącie wypukłym $ABCD$ kąt $ABC$ jest prosty, $|AB| = 6$, $|BC| = 8$. Kąt $ACD$ też jest prosty i $|CD| = 24$. Oblicz pole czworokąta $ABCD$. **Zapisz obliczenia.**",
          rozwiazanie: "Czworokąt dzielimy przekątną $AC$ na dwa trójkąty prostokątne $ABC$ i $ACD$.\n\nZ twierdzenia Pitagorasa w trójkącie $ABC$: $|AC| = \\sqrt{6^2 + 8^2} = 10$.\n\nPole trójkąta $ABC$: $\\frac{1}{2}\\cdot 6\\cdot 8 = 24$.\n\nPole trójkąta $ACD$ (kąt prosty przy $C$): $\\frac{1}{2}\\cdot 10\\cdot 24 = 120$.\n\nPole czworokąta: $24 + 120 = 144$.\n\nOdpowiedź: pole czworokąta $ABCD$ jest równe $144$.",
        },
        {
          nr: "40",
          punkty: 3,
          tresc: "Deltoid $ABCD$ (czworokąt wypukły) ma boki $|AB| = |AD| = 10$ i $|CB| = |CD| = 17$ oraz przekątną $|BD| = 16$. Oblicz pole tego deltoidu. **Zapisz obliczenia.**",
          rozwiazanie: "Przekątna $AC$ jest osią symetrii deltoidu, więc jest prostopadła do $BD$ i przecina ją w jej środku $S$. Wtedy $|BS| = 8$.\n\nW trójkącie prostokątnym $ABS$: $|AS| = \\sqrt{10^2 - 8^2} = 6$.\n\nW trójkącie prostokątnym $CBS$: $|CS| = \\sqrt{17^2 - 8^2} = 15$.\n\nPunkty $A$ i $C$ leżą po przeciwnych stronach prostej $BD$, więc $|AC| = 6 + 15 = 21$.\n\nPole: $P = \\frac{1}{2}\\cdot 21\\cdot 16 = 168$.\n\nOdpowiedź: pole deltoidu jest równe $168$.",
        },
      ],
      generatory: [
        {
          id: "przekatne-pole",
          nazwa: "Pole z przekątnych",
          opis: "Pole czworokąta o przekątnych prostopadłych albo (poza wymaganiami matury podstawowej) przecinających się pod kątem 30° lub 150°.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const e = r.int(4, 20), f = r.int(3, 18);
              const p = q(e * f, 2);
              return {
                tresc: `Przekątne czworokąta wypukłego mają długości $${e}$ i $${f}$ i są prostopadłe. Oblicz pole tego czworokąta.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: ["Dla przekątnych prostopadłych $\\sin\\varphi = 1$, więc $P = \\frac{ef}{2}$.", `$P = \\frac{${e}\\cdot ${f}}{2} = ${dz(p)}$.`],
              };
            }
            if (tryb === 1) {
              const e = r.int(4, 20), f = r.int(3, 18), kat = r.pick([30, 150]);
              const p = q(e * f, 4);
              return {
                tresc: `(poza wymaganiami matury podstawowej) Przekątne czworokąta wypukłego mają długości $${e}$ i $${f}$ i przecinają się pod kątem $${kat}^\\circ$. Oblicz pole tego czworokąta.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: [
                  "Pole czworokąta wypukłego: $P = \\frac{1}{2}ef\\sin\\varphi$.",
                  kat === 30 ? "$\\sin 30^\\circ = \\frac{1}{2}$." : "$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$.",
                  `$P = \\frac{1}{2}\\cdot ${e}\\cdot ${f}\\cdot\\frac{1}{2} = ${dz(p)}$.`,
                ],
              };
            }
            for (;;) {
              const e = r.int(4, 16), f = r.int(4, 16);
              if ((e * f) % 2) continue;
              const P = (e * f) / 2;
              return {
                tresc: `Pole czworokąta o prostopadłych przekątnych jest równe $${P}$, a jedna z przekątnych ma długość $${e}$. Oblicz długość drugiej przekątnej.`,
                pola: [{ id: "f", typ: "liczba", etykieta: "$f =$" }],
                odpowiedz: { f: q(f) },
                wynik: `$f = ${f}$`,
                rozwiazanie: ["Dla przekątnych prostopadłych $P = \\frac{ef}{2}$, więc $f = \\frac{2P}{e}$.", `$f = \\frac{2\\cdot ${P}}{${e}} = ${f}$.`],
              };
            }
          },
        },
        {
          id: "pole-wielokata",
          nazwa: "Pole wielokąta",
          opis: "Pole czworokąta z przekątnej i wysokości, prostokąta z wyciętym narożnikiem lub trójkątem, pięciokąta „domku”, sześciokąta foremnego i czworokąta z dwoma kątami prostymi.",
          generuj(r) {
            const tryb = r.int(0, 5);
            if (tryb === 4) {
              const A = r.int(10, 20), B = r.int(6, 16);
              const c = 2 * r.int(1, 4), d = r.int(2, 5);
              const P = q(2 * A * B - c * d, 2);
              return {
                tresc: `Z prostokąta o bokach $${A}$ i $${B}$ odcięto w narożniku trójkąt prostokątny o przyprostokątnych $${c}$ i $${d}$ (leżących na bokach prostokąta). Oblicz pole powstałego pięciokąta.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p: P },
                wynik: `$P = ${dz(P)}$`,
                rozwiazanie: [
                  `Pole prostokąta: $${A}\\cdot ${B} = ${A * B}$.`,
                  `Pole odciętego trójkąta: $\\frac{1}{2}\\cdot ${c}\\cdot ${d} = ${(c * d) / 2}$.`,
                  `$P = ${A * B} - ${(c * d) / 2} = ${dz(P)}$.`,
                ],
              };
            }
            if (tryb === 5) {
              const a = 2 * r.int(2, 8), b = r.int(3, 12), h = r.int(2, 9);
              const P = a * b + (a * h) / 2;
              return {
                tresc: `Pięciokąt „domek” składa się z prostokąta o bokach $${a}$ i $${b}$ oraz trójkąta równoramiennego, którego podstawą jest bok prostokąta o długości $${a}$. Wysokość trójkąta opuszczona na tę podstawę ma długość $${h}$. Oblicz pole tego pięciokąta.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p: q(P) },
                wynik: `$P = ${P}$`,
                rozwiazanie: [
                  `Pole prostokąta: $${a}\\cdot ${b} = ${a * b}$.`,
                  `Pole trójkąta: $\\frac{1}{2}\\cdot ${a}\\cdot ${h} = ${(a * h) / 2}$.`,
                  `$P = ${a * b} + ${(a * h) / 2} = ${P}$.`,
                ],
              };
            }
            if (tryb === 0) {
              const d = r.int(4, 20), h1 = r.int(2, 9), h2 = r.int(2, 9);
              const p = q(d * (h1 + h2), 2);
              return {
                tresc: `W czworokącie wypukłym $ABCD$ przekątna $AC$ ma długość $${d}$. Wierzchołek $B$ leży w odległości $${h1}$ od prostej $AC$, a wierzchołek $D$ – w odległości $${h2}$ od tej prostej, po przeciwnej stronie. Oblicz pole czworokąta $ABCD$.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: [
                  "Przekątna $AC$ dzieli czworokąt na trójkąty $ABC$ i $ACD$ o wspólnej podstawie $AC$.",
                  `$P = \\frac{1}{2}\\cdot ${d}\\cdot ${h1} + \\frac{1}{2}\\cdot ${d}\\cdot ${h2} = \\frac{1}{2}\\cdot ${d}\\cdot ${h1 + h2}$.`,
                  `$P = ${dz(p)}$.`,
                ],
              };
            }
            if (tryb === 1) {
              const A = r.int(8, 24), B = r.int(6, 18), c = r.int(2, A - 3), d = r.int(2, B - 3);
              const P = A * B - c * d;
              return {
                tresc: `Z prostokąta o bokach $${A}$ i $${B}$ odcięto jeden narożnik – prostokąt o bokach $${c}$ i $${d}$. Oblicz pole powstałego wielokąta.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { p: q(P) },
                wynik: `$P = ${P}$`,
                rozwiazanie: [
                  `Pole całego prostokąta: $${A}\\cdot ${B} = ${A * B}$.`,
                  `Pole odciętego prostokąta: $${c}\\cdot ${d} = ${c * d}$.`,
                  `$P = ${A * B} - ${c * d} = ${P}$.`,
                ],
              };
            }
            if (tryb === 2) {
              const a = r.int(2, 8);
              const k = q(3 * a * a, 2);
              return {
                tresc: `Sześciokąt foremny ma bok długości $${a}$. Jego pole jest równe $k\\sqrt{3}$. Oblicz $k$.`,
                pola: [{ id: "k", typ: "liczba", etykieta: "$k =$" }],
                odpowiedz: { k },
                wynik: `$k = ${dz(k)}$`,
                rozwiazanie: [
                  "Sześciokąt foremny składa się z sześciu trójkątów równobocznych o boku $a$.",
                  `Pole jednego trójkąta: $\\frac{${a}^2\\sqrt{3}}{4} = \\frac{${a * a}\\sqrt{3}}{4}$.`,
                  `$P = 6\\cdot\\frac{${a * a}\\sqrt{3}}{4} = ${dz(k)}\\sqrt{3}$.`,
                ],
              };
            }
            const [p0, s0, c0] = r.pick(TROJKI);
            const [p, s] = r.chance() ? [p0, s0] : [s0, p0];
            const k = r.int(1, 2);
            const x = p * k, y = s * k, ac = c0 * k, m = r.int(2, 14);
            const P = q(x * y + ac * m, 2);
            return {
              tresc: `W czworokącie wypukłym $ABCD$ kąt $ABC$ jest prosty, $|AB| = ${x}$ i $|BC| = ${y}$. Kąt $ACD$ też jest prosty i $|CD| = ${m}$. Oblicz pole czworokąta $ABCD$.`,
              pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }],
              odpowiedz: { p: P },
              wynik: `$P = ${dz(P)}$`,
              rozwiazanie: [
                `Z twierdzenia Pitagorasa: $|AC| = \\sqrt{${x}^2 + ${y}^2} = ${ac}$.`,
                `Pole trójkąta $ABC$: $\\frac{1}{2}\\cdot ${x}\\cdot ${y} = ${dz(q(x * y, 2))}$. Pole trójkąta $ACD$: $\\frac{1}{2}\\cdot ${ac}\\cdot ${m} = ${dz(q(ac * m, 2))}$.`,
                `$P = ${dz(P)}$.`,
              ],
            };
          },
        },
        {
          id: "deltoid-pole",
          nazwa: "Pole deltoidu",
          opis: "Pole deltoidu z przekątnych, brakująca przekątna albo pole deltoidu z długości boków i jednej przekątnej.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const lit = { id: "p", typ: "liczba", etykieta: "$P =$" };
            if (tryb === 0) {
              const e = r.int(4, 20), f = r.int(3, 18);
              const p = q(e * f, 2);
              return {
                tresc: `Przekątne deltoidu mają długości $${e}$ i $${f}$. Oblicz pole tego deltoidu.`,
                pola: [lit],
                odpowiedz: { p },
                wynik: `$P = ${dz(p)}$`,
                rozwiazanie: ["Przekątne deltoidu są prostopadłe, więc $P = \\frac{ef}{2}$.", `$P = \\frac{${e}\\cdot ${f}}{2} = ${dz(p)}$.`],
              };
            }
            if (tryb === 1) {
              for (;;) {
                const e = r.int(4, 16), f = r.int(4, 16);
                if ((e * f) % 2) continue;
                const P = (e * f) / 2;
                return {
                  tresc: `Pole deltoidu jest równe $${P}$, a jedna z jego przekątnych ma długość $${e}$. Oblicz długość drugiej przekątnej.`,
                  pola: [{ id: "f", typ: "liczba", etykieta: "$f =$" }],
                  odpowiedz: { f: q(f) },
                  wynik: `$f = ${f}$`,
                  rozwiazanie: ["Ze wzoru $P = \\frac{ef}{2}$ mamy $f = \\frac{2P}{e}$.", `$f = \\frac{2\\cdot ${P}}{${e}} = ${f}$.`],
                };
              }
            }
            // boki: wspólna przyprostokątna s, dwie przeciwprostokątne z różnych trójek
            const T = [[6, [[8, 10]]], [8, [[6, 10], [15, 17]]], [12, [[5, 13], [9, 15], [16, 20]]], [15, [[8, 17], [20, 25]]], [20, [[15, 25], [21, 29]]]];
            const [s, lista] = r.pick(T.filter((t) => t[1].length > 1));
            const i = r.int(0, lista.length - 1);
            const j = r.intBez(0, lista.length - 1, i);
            const [u, c1] = lista[i], [v, c2] = lista[j];
            const P = s * (u + v);
            return {
              tresc: `Deltoid $ABCD$ (czworokąt wypukły) ma boki $|AB| = |AD| = ${c1}$ i $|CB| = |CD| = ${c2}$ oraz przekątną $|BD| = ${2 * s}$. Oblicz pole tego deltoidu.`,
              pola: [lit],
              odpowiedz: { p: q(P) },
              wynik: `$P = ${P}$`,
              rozwiazanie: [
                `Przekątna $AC$ jest prostopadła do $BD$ i przecina ją w środku $S$, więc $|BS| = ${s}$.`,
                `$|AS| = \\sqrt{${c1}^2 - ${s}^2} = ${u}$ oraz $|CS| = \\sqrt{${c2}^2 - ${s}^2} = ${v}$, więc $|AC| = ${u} + ${v} = ${u + v}$.`,
                `$P = \\frac{1}{2}\\cdot ${u + v}\\cdot ${2 * s} = ${P}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5.5
    {
      id: "pola-podobne",
      nazwa: "Pola figur podobnych",
      sciaga: [
        {
          nazwa: "Skala podobieństwa",
          slownie: "Dwie figury są podobne, gdy jedna jest powiększeniem (lub pomniejszeniem) drugiej. Skala podobieństwa to stosunek długości odpowiednich odcinków figury drugiej do pierwszej. Wszystkie odpowiednie odcinki (boki, przekątne, wysokości, obwody) zmieniają się w tej samej skali.",
          tex: "k=\\frac{|EF|}{|AB|}=\\frac{L_2}{L_1}",
          rysunek: `<svg viewBox="0 0 300 150"><path class="w" d="M14 112L102 112L102 46L14 46Z"/><path class="l" d="M14 112L102 112L102 46L14 46Z"/><path class="w2" d="M126 112L258 112L258 13L126 13Z"/><path class="l" d="M126 112L258 112L258 13L126 13Z"/><text class="t" x="58" y="128" text-anchor="middle">4</text><text class="t" x="114" y="84" text-anchor="middle">3</text><text class="ta" x="192" y="128" text-anchor="middle">6</text><text class="ta" x="270" y="67.5" text-anchor="middle">4,5</text><text class="tm" x="150" y="146" text-anchor="middle">k = 6 : 4 = 3/2 (też 4,5 : 3 = 3/2)</text></svg>`,
          litery: "$|AB|$, $|EF|$ – odpowiednie boki figur, $L_1$, $L_2$ – ich obwody.",
          przyklad: "Gdy bok $4$ odpowiada bokowi $6$, to $k = \\frac{6}{4} = \\frac{3}{2}$.",
          uwaga: "Przy $k > 1$ figura drugiej jest większa od pierwszej, przy $k < 1$ – mniejsza.",
        },
        {
          nazwa: "Stosunek pól",
          slownie: "Pola figur podobnych mają się do siebie jak kwadrat skali podobieństwa.",
          tex: "\\frac{P_2}{P_1}=k^2",
          rysunek: `<svg viewBox="0 0 300 160"><path class="w2" d="M30 120L60 120L60 90L30 90Z"/><path class="l" d="M30 120L60 120L60 90L30 90Z"/><path class="w" d="M120 120L210 120L210 30L120 30Z"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M150 120L150 30M120 90L210 90M180 120L180 30M120 60L210 60"/><path class="l" d="M120 120L210 120L210 30L120 30Z"/><text class="t" x="45" y="137" text-anchor="middle">a</text><text class="ta" x="165" y="137" text-anchor="middle">3a</text><text class="t" x="45" y="110" text-anchor="middle">P₁</text><text class="ta" x="165" y="82" text-anchor="middle">P₂ = 9P₁</text><text class="tm" x="150" y="154" text-anchor="middle">k = 3: pole rośnie 3² = 9 razy</text></svg>`,
          litery: "$P_1$, $P_2$ – pola figur, $k$ – skala podobieństwa figury drugiej do pierwszej.",
          przyklad: "Dla $k = 3$ i $P_1 = 5$: $P_2 = 3^2\\cdot 5 = 45$.",
          uwaga: "Pole rośnie $k^2$ razy, a nie $k$ razy. Powiększenie boków $2$ razy daje pole $4$ razy większe.",
        },
        {
          nazwa: "Skala z pól",
          slownie: "Gdy znasz oba pola, skalę podobieństwa wyznacz z pierwiastka ze stosunku pól. Skala jest dodatnia.",
          tex: "k=\\sqrt{\\frac{P_2}{P_1}}",
          przyklad: "Dla pól $18$ i $50$: $k = \\sqrt{\\frac{50}{18}} = \\sqrt{\\frac{25}{9}} = \\frac{5}{3}$.",
          uwaga: "Stosunek pól to $k^2$, więc nie zapomnij o pierwiastku.",
        },
        {
          nazwa: "Obwód i pole",
          slownie: "Obwody figur podobnych mają się do siebie jak $k$, a pola jak $k^2$. Z obwodów możesz więc znaleźć skalę, a z niej stosunek pól.",
          przyklad: "Dla obwodów $12$ i $36$: $k = 3$, więc pole większej figury jest $9$ razy większe.",
        },
        {
          nazwa: "Zmiana boku o procent",
          slownie: "Gdy każdy bok figury zwiększysz o $p\\%$, skala podobieństwa to $k = 1 + \\frac{p}{100}$, a pole zmienia się $k^2$ razy.",
          tex: "k=1+\\frac{p}{100}\\qquad P_2=k^2\\cdot P_1",
          przyklad: "Bok kwadratu zwiększono o $20\\%$: $k = 1{,}2$, $k^2 = 1{,}44$. Pole wzrosło o $44\\%$, a nie o $20\\%$.",
          uwaga: "Procenty nie dodają się w ten sposób: bok o $20\\%$ dłuższy daje pole o $44\\%$ większe.",
        },
      ],
      jak: [
        "Ustal, która figura jest pierwsza, a która druga, i zapisz skalę $k = \\frac{\\text{druga}}{\\text{pierwsza}}$.",
        "Skalę policz z odpowiednich boków, obwodów albo z pierwiastka ze stosunku pól.",
        "Pole zmienia się w skali $k^2$: $P_2 = k^2\\cdot P_1$.",
        "Sprawdź sensowność: dla $k > 1$ pole musi wzrosnąć.",
      ],
      zadania: [
        {
          nr: "41",
          tresc: "Prostokąty $K$ i $L$ są podobne, a skala podobieństwa prostokąta $L$ do prostokąta $K$ jest równa $3$. Pole prostokąta $K$ jest równe $8$. Pole prostokąta $L$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$11$", "$24$", "$72$", "$216$"],
          poprawna: 2,
        },
        {
          nr: "42",
          tresc: "Obwody dwóch podobnych czworokątów mają się do siebie jak $2:5$. Stosunek pola mniejszego czworokąta do pola większego jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{4}{25}$", "$\\frac{2}{5}$", "$\\frac{8}{125}$", "$\\frac{4}{5}$"],
          poprawna: 0,
        },
        {
          nr: "43",
          tresc: "Pola dwóch podobnych rombów są równe $20$ i $45$. Skala podobieństwa większego rombu do mniejszego jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{9}{4}$", "$\\frac{2}{3}$", "$\\frac{5}{4}$", "$\\frac{3}{2}$"],
          poprawna: 3,
        },
        {
          nr: "44",
          tresc: "Prostokąt o bokach $6$ i $10$ powiększono w pewnej skali tak, że jego krótszy bok ma teraz długość $9$. Pole powiększonego prostokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$90$", "$135$", "$81$", "$225$"],
          poprawna: 1,
        },
        {
          nr: "45",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Dwa prostokąty są zawsze podobne.", litery: "PF", poprawna: 1 },
            { tekst: "Dwa kwadraty są zawsze podobne.", litery: "PF", poprawna: 0 },
            { tekst: "Gdy skala podobieństwa wynosi $\\frac{1}{2}$, to pole figury zmniejsza się $2$ razy.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "46",
          tresc: "Bok kwadratu zwiększono o $20\\%$. Pole tego kwadratu zwiększyło się o: **Wybierz właściwą odpowiedź.**",
          opcje: ["$20\\%$", "$40\\%$", "$44\\%$", "$144\\%$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "47",
          punkty: 2,
          tresc: "Trapezy $T_1$ i $T_2$ są podobne. Obwód trapezu $T_1$ jest równy $18$, a obwód trapezu $T_2$ jest równy $27$. Pole trapezu $T_1$ jest równe $12$. Oblicz pole trapezu $T_2$. **Zapisz obliczenia.**",
          rozwiazanie: "Skala podobieństwa trapezu $T_2$ do $T_1$ jest równa stosunkowi obwodów: $k = \\frac{27}{18} = \\frac{3}{2}$.\n\nPola mają się do siebie jak $k^2 = \\frac{9}{4}$.\n\n$P_2 = \\frac{9}{4}\\cdot 12 = 27$.\n\nOdpowiedź: pole trapezu $T_2$ jest równe $27$.",
        },
        {
          nr: "48",
          punkty: 3,
          tresc: "Romb o przekątnych $6$ i $8$ jest podobny do rombu, którego bok ma długość $15$. Oblicz pole większego rombu. **Zapisz obliczenia.**",
          rozwiazanie: "Bok mniejszego rombu: $\\sqrt{3^2 + 4^2} = 5$.\n\nSkala podobieństwa większego rombu do mniejszego: $k = \\frac{15}{5} = 3$.\n\nPole mniejszego rombu: $\\frac{6\\cdot 8}{2} = 24$.\n\nPole większego rombu: $P = k^2\\cdot 24 = 9\\cdot 24 = 216$.\n\nOdpowiedź: pole większego rombu jest równe $216$.",
        },
        {
          nr: "49",
          punkty: 2,
          tresc: "Dwa trapezy są podobne. Wysokość mniejszego trapezu jest równa $6$, a wysokość większego $9$. Pole mniejszego trapezu jest równe $40$. Oblicz pole większego trapezu. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokości są odpowiednimi odcinkami, więc skala podobieństwa większego trapezu do mniejszego jest równa $k = \\frac{9}{6} = \\frac{3}{2}$.\n\nPola mają się do siebie jak $k^2 = \\frac{9}{4}$.\n\n$P_2 = \\frac{9}{4}\\cdot 40 = 90$.\n\nOdpowiedź: pole większego trapezu jest równe $90$.",
        },
      ],
      generatory: [
        {
          id: "podobne-pole",
          nazwa: "Pole figury podobnej",
          opis: "Oblicz pole figury podobnej, gdy znasz skalę (z boków albo z obwodów) i pole drugiej figury.",
          generuj(r) {
            const RAT = [[2, 1], [3, 1], [3, 2], [4, 3], [5, 2], [5, 3], [4, 1], [1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [1, 4], [3, 5]];
            const [p, s] = r.pick(RAT);
            const k = q(p, s);
            const u = r.int(1, 4), m = r.int(1, 6);
            const P1 = m * s * s, P2 = m * p * p;
            const tryb = r.int(0, 2);
            const pole = (v) => ({ pola: [{ id: "p", typ: "liczba", etykieta: "$P =$" }], odpowiedz: { p: q(v) }, wynik: `$P = ${v}$` });
            if (tryb === 0) {
              return {
                tresc: `Czworokąty $ABCD$ i $EFGH$ są podobne. Bok $AB$ ma długość $${u * s}$, a odpowiadający mu bok $EF$ ma długość $${u * p}$. Pole czworokąta $ABCD$ jest równe $${P1}$. Oblicz pole czworokąta $EFGH$.`,
                ...pole(P2),
                rozwiazanie: [
                  `Skala podobieństwa: $k = \\frac{${u * p}}{${u * s}} = ${k.tex()}$.`,
                  `Pola mają się do siebie jak $k^2 = ${k.pow(2).tex()}$.`,
                  `$P = ${k.pow(2).tex()}\\cdot ${P1} = ${P2}$.`,
                ],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `Czworokąty $ABCD$ i $EFGH$ są podobne. Obwód czworokąta $ABCD$ jest równy $${u * s}$, a obwód czworokąta $EFGH$ jest równy $${u * p}$. Pole czworokąta $ABCD$ jest równe $${P1}$. Oblicz pole czworokąta $EFGH$.`,
                ...pole(P2),
                rozwiazanie: [
                  `Skala podobieństwa jest równa stosunkowi obwodów: $k = \\frac{${u * p}}{${u * s}} = ${k.tex()}$.`,
                  `Pola mają się do siebie jak $k^2 = ${k.pow(2).tex()}$.`,
                  `$P = ${k.pow(2).tex()}\\cdot ${P1} = ${P2}$.`,
                ],
              };
            }
            return {
              tresc: `Czworokąty $ABCD$ i $EFGH$ są podobne w skali $k = ${k.tex()}$ (czworokąta $EFGH$ do czworokąta $ABCD$). Pole czworokąta $EFGH$ jest równe $${P2}$. Oblicz pole czworokąta $ABCD$.`,
              ...pole(P1),
              rozwiazanie: [
                `Pola mają się do siebie jak $k^2 = ${k.pow(2).tex()}$, czyli $P_{EFGH} = ${k.pow(2).tex()}\\cdot P_{ABCD}$.`,
                `$${P2} = ${k.pow(2).tex()}\\cdot P_{ABCD}$.`,
                `$P_{ABCD} = ${P2} : ${k.pow(2).tex()} = ${P1}$.`,
              ],
            };
          },
        },
        {
          id: "podobne-skala",
          nazwa: "Skala z pól",
          opis: "Oblicz skalę podobieństwa z pól dwóch figur albo długość boku figury podobnej.",
          generuj(r) {
            const RAT = [[2, 1], [3, 1], [3, 2], [4, 3], [5, 2], [5, 3], [4, 1], [1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [1, 4], [3, 5]];
            const [p, s] = r.pick(RAT);
            const k = q(p, s);
            const m = r.int(1, 6);
            const P1 = m * s * s, P2 = m * p * p;
            if (r.chance()) {
              return {
                tresc: `Pola dwóch podobnych czworokątów są równe $${P1}$ i $${P2}$. Oblicz skalę podobieństwa czworokąta o polu $${P2}$ do czworokąta o polu $${P1}$.`,
                pola: [{ id: "k", typ: "liczba", etykieta: "$k =$" }],
                odpowiedz: { k },
                wynik: `$k = ${k.tex()}$`,
                rozwiazanie: [
                  `Pola mają się do siebie jak $k^2$: $k^2 = \\frac{${P2}}{${P1}} = ${k.pow(2).tex()}$.`,
                  `$k = \\sqrt{${k.pow(2).tex()}} = ${k.tex()}$ (skala jest dodatnia).`,
                ],
              };
            }
            const u = r.int(1, 4);
            const x1 = u * s, x2 = u * p;
            return {
              tresc: `Dwa podobne prostokąty mają pola $${P1}$ i $${P2}$. Krótszy bok prostokąta o polu $${P1}$ ma długość $${x1}$. Oblicz długość odpowiadającego mu boku prostokąta o polu $${P2}$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "Długość boku" }],
              odpowiedz: { x: q(x2) },
              wynik: `$${x2}$`,
              rozwiazanie: [
                `Skala podobieństwa: $k = \\sqrt{\\frac{${P2}}{${P1}}} = \\sqrt{${k.pow(2).tex()}} = ${k.tex()}$.`,
                `Odpowiedni bok drugiego prostokąta: $${x1}\\cdot ${k.tex()} = ${x2}$.`,
              ],
            };
          },
        },
        {
          id: "podobne-procent",
          nazwa: "Pole przy zmianie boku o procent",
          opis: "O ile procent zmieni się pole kwadratu albo prostokąta, gdy każdy bok zwiększymy lub zmniejszymy o dany procent.",
          generuj(r) {
            const fig = r.pick(["kwadratu", "trójkąta równobocznego", "sześciokąta foremnego"]);
            const rosnie = r.chance();
            const p = rosnie ? r.pick([10, 20, 30, 40, 50, 60]) : r.pick([10, 20, 30, 40, 50]);
            const k100 = rosnie ? 100 + p : 100 - p;
            const pole100 = k100 * k100 / 100;
            const zm = Math.abs(pole100 - 100);
            const bok = fig === "kwadratu" ? "Bok kwadratu" : fig === "trójkąta równobocznego" ? "Bok trójkąta równobocznego" : "Bok sześciokąta foremnego";
            if (r.chance()) {
              // odwrotnie: znamy zmianę pola, szukamy zmiany boku
              return {
                tresc: `Pole ${fig} ${rosnie ? "zwiększono" : "zmniejszono"} o $${zm}\\%$, zachowując kształt figury. O ile procent ${rosnie ? "zwiększono" : "zmniejszono"} bok tej figury?`,
                pola: [{ id: "p", typ: "liczba", etykieta: "O ile procent" }],
                odpowiedz: { p: q(p) },
                wynik: `$${p}\\%$`,
                rozwiazanie: [
                  `Nowe pole to $${pole100}\\%$ starego, czyli $k^2 = ${String(pole100 / 100).replace(".", "{,}")}$.`,
                  `$k = \\sqrt{${String(pole100 / 100).replace(".", "{,}")}} = ${String(k100 / 100).replace(".", "{,}")}$.`,
                  `Bok ${rosnie ? "wzrósł" : "zmalał"} o $${p}\\%$.`,
                ],
              };
            }
            return {
              tresc: `${bok} ${rosnie ? "zwiększono" : "zmniejszono"} o $${p}\\%$. O ile procent ${rosnie ? "zwiększyło" : "zmniejszyło"} się pole tego ${fig}?`,
              pola: [{ id: "p", typ: "liczba", etykieta: "O ile procent" }],
              odpowiedz: { p: q(zm) },
              wynik: `$${zm}\\%$`,
              rozwiazanie: [
                `Skala podobieństwa: $k = ${k100 / 100 === Math.round(k100 / 10) / 10 ? String(k100 / 100).replace(".", "{,}") : k100 / 100}$.`,
                `Pole zmienia się $k^2$ razy: $k^2 = ${String(pole100 / 100).replace(".", "{,}")}$, czyli nowe pole to $${pole100}\\%$ starego.`,
                `Pole ${rosnie ? "wzrosło" : "zmalało"} o $${zm}\\%$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5.6
    {
      id: "mapa",
      nazwa: "Mapa. Skala mapy",
      sciaga: [
        {
          nazwa: "Skala mapy",
          slownie: "Skala $1:n$ oznacza, że $1$ cm na mapie odpowiada $n$ cm w terenie. Mapa jest figurą podobną do terenu, a skala podobieństwa to $\\frac{1}{n}$.",
          tex: "\\text{skala}=\\frac{1}{n}=1:n",
          litery: "$n$ – ile razy odległości w terenie są większe niż na mapie.",
          przyklad: "W skali $1:50\\,000$ odcinek $4$ cm na mapie ma w terenie $4\\cdot 50\\,000 = 200\\,000$ cm $= 2000$ m $= 2$ km.",
          uwaga: "Zamiana jednostek: $100$ cm $= 1$ m, $1000$ m $= 1$ km, więc $100\\,000$ cm $= 1$ km.",
        },
        {
          nazwa: "Długość na mapie i w terenie",
          slownie: "Aby z mapy poznać odległość w terenie, mnożymy długość na mapie przez $n$. Aby przenieść odległość z terenu na mapę, dzielimy przez $n$.",
          tex: "d_{\\text{teren}}=d_{\\text{mapa}}\\cdot n\\qquad d_{\\text{mapa}}=\\frac{d_{\\text{teren}}}{n}",
          przyklad: "Odległość $12$ km w skali $1:300\\,000$: $1\\,200\\,000 : 300\\,000 = 4$ cm na mapie.",
          uwaga: "Przed dzieleniem zamień obie długości na centymetry.",
        },
        {
          nazwa: "Skala z odległości",
          slownie: "Gdy znasz odległość na mapie i w terenie (w tych samych jednostkach), skala to ich iloraz. Zapisz ją w postaci $1:n$.",
          tex: "n=\\frac{d_{\\text{teren}}}{d_{\\text{mapa}}}",
          przyklad: "Gdy $1$ cm na mapie odpowiada $2$ km w terenie: $2\\ \\text{km} = 200\\,000$ cm, więc skala to $1:200\\,000$.",
        },
        {
          nazwa: "Skala mianowana i podziałka liniowa",
          slownie: "Skalę można zapisać na trzy sposoby: jako $1:n$, słowami („$1$ cm – $500$ m”, to skala mianowana) albo jako podziałkę liniową, czyli odcinek z podpisanymi długościami w terenie. Odległość na mapie mierzysz linijką i porównujesz z podziałką.",
          tex: "1:50\\,000\\ \\Leftrightarrow\\ 1\\ \\text{cm}-500\\ \\text{m}",
          rysunek: `<svg viewBox="0 0 300 178"><rect class="w" x="14" y="10" width="272" height="100"/><path class="l" d="M14 10L286 10L286 110L14 110Z"/><path class="a" d="M50 70L210 70"/><path class="l" d="M50 66L50 74"/><path class="l" d="M90 66L90 74"/><path class="l" d="M130 66L130 74"/><path class="l" d="M170 66L170 74"/><path class="l" d="M210 66L210 74"/><circle class="k" cx="50" cy="70" r="3"/><circle class="k" cx="210" cy="70" r="3"/><text class="t" x="50" y="92" text-anchor="middle">A</text><text class="t" x="210" y="92" text-anchor="middle">B</text><text class="ta" x="130" y="56" text-anchor="middle">4 cm na mapie</text><text class="tm" x="150" y="28" text-anchor="middle">skala 1 : 50 000</text><path class="l" d="M50 140L210 140"/><path class="l" d="M50 135L50 145"/><path class="l" d="M130 135L130 145"/><path class="l" d="M210 135L210 145"/><text class="tm" x="50" y="158" text-anchor="middle">0</text><text class="tm" x="130" y="158" text-anchor="middle">1</text><text class="tm" x="210" y="158" text-anchor="middle">2 km</text><text class="tm" x="262" y="144" text-anchor="middle">podziałka</text></svg>`,
          przyklad: "Skala $1:50\\,000$ to $1$ cm – $500$ m, bo $50\\,000$ cm $= 500$ m. Odcinek $4$ cm ma w terenie $4\\cdot 500\\ \\text{m} = 2$ km.",
          uwaga: "Podziałka liniowa zmienia się razem z mapą. Gdy mapę powiększysz lub zmniejszysz na kopiarce, skala w postaci $1:n$ przestaje być prawdziwa, a podziałka dalej działa.",
        },
        {
          nazwa: "Pole na mapie i w terenie",
          slownie: "Pola figur podobnych mają się do siebie jak kwadrat skali. W skali $1:n$ pole w terenie jest $n^2$ razy większe niż na mapie.",
          tex: "P_{\\text{teren}}=P_{\\text{mapa}}\\cdot n^2",
          rysunek: `<svg viewBox="0 0 300 170"><path class="w2" d="M30 38L110 38L110 118L30 118Z"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M70 38L70 118M30 78L110 78"/><path class="l" d="M30 38L110 38L110 118L30 118Z"/><path class="w" d="M190 38L270 38L270 118L190 118Z"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M230 38L230 118M190 78L270 78"/><path class="l" d="M190 38L270 38L270 118L190 118Z"/><text class="ta" x="70" y="20" text-anchor="middle">mapa</text><text class="ta" x="230" y="20" text-anchor="middle">teren</text><text class="tm" x="50" y="68" text-anchor="middle">1 cm²</text><text class="tm" x="210" y="68" text-anchor="middle">100 m²</text><text class="t" x="70" y="135" text-anchor="middle">2 cm</text><text class="t" x="230" y="135" text-anchor="middle">20 m</text><text class="tm" x="150" y="70" text-anchor="middle">1 : 1000</text><text class="tm" x="150" y="158" text-anchor="middle">4 cm² na mapie = 400 m² w terenie</text></svg>`,
          litery: "$n$ – mianownik skali $1:n$. Rysunek: ta sama kratka ma na mapie $1$ cm $\\times$ $1$ cm, a w terenie $10$ m $\\times$ $10$ m (nie jest narysowana w skali).",
          przyklad: "W skali $1:1000$ działka ma na mapie $4\\ \\text{cm}^2$. W terenie: $4\\cdot 1000^2 = 4\\,000\\,000\\ \\text{cm}^2 = 400\\ \\text{m}^2$.",
          uwaga: "Pole mnożysz przez $n^2$, a nie przez $n$. Wynik w $\\text{cm}^2$ zamień na $\\text{m}^2$, dzieląc przez $10\\,000$.",
        },
        {
          nazwa: "Pole działki z mapy w hektarach",
          slownie: "Najłatwiej policzyć wymiary działki w terenie (w metrach), pomnożyć je i zamienić wynik na hektary. Możesz też przemnożyć pole na mapie przez $n^2$.",
          przyklad: "Skala $1:10\\,000$, działka na mapie ma wymiary $3\\ \\text{cm}\\times 2\\ \\text{cm}$. W terenie to $300\\ \\text{m}\\times 200\\ \\text{m} = 60\\,000\\ \\text{m}^2 = 6$ ha.",
          uwaga: "W skali $1:10\\,000$ jeden centymetr to $100$ m, a nie $10\\,000$ m. Pomyłka o czynnik $100$ w długości daje pomyłkę o $10\\,000$ w polu.",
        },
      ],
      jak: [
        "Zapisz skalę jako $1:n$ i zamień wszystkie długości na centymetry.",
        "Długości: z mapy do terenu mnóż przez $n$, z terenu na mapę dziel przez $n$.",
        "Pola: mnóż albo dziel przez $n^2$.",
        "Zamień wynik na wygodną jednostkę (m, km, $\\text{m}^2$, ha).",
      ],
      zadania: [
        {
          nr: "50",
          tresc: "Na mapie w skali $1:25\\,000$ odległość między dwiema wsiami wynosi $6$ cm. W rzeczywistości te wsie dzieli odległość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$150$ m", "$15$ km", "$150$ km", "$1{,}5$ km"],
          poprawna: 3,
        },
        {
          nr: "51",
          tresc: "Odległość między dwoma miastami w terenie jest równa $18$ km. Na mapie w skali $1:600\\,000$ ta odległość ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$ cm", "$0{,}3$ cm", "$3$ cm", "$108$ cm"],
          poprawna: 2,
        },
        {
          nr: "52",
          tresc: "Na mapie $1$ cm odpowiada w terenie $2$ km. Skala tej mapy jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$1:200\\,000$", "$1:2000$", "$1:20\\,000$", "$1:2\\,000\\,000$"],
          poprawna: 0,
        },
        {
          nr: "53",
          tresc: "Na mapie w skali $1:2000$ pole parku jest równe $3\\ \\text{cm}^2$. Rzeczywiste pole parku jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}6\\ \\text{m}^2$", "$12\\,000\\ \\text{m}^2$", "$1200\\ \\text{m}^2$", "$120\\ \\text{m}^2$"],
          poprawna: 2,
        },
        {
          nr: "54",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "W skali $1:100$ odcinek o długości $3$ cm na mapie odpowiada w rzeczywistości $3$ m.", litery: "PF", poprawna: 0 },
            { tekst: "W skali $1:1000$ odcinek o długości $2$ cm na mapie odpowiada w rzeczywistości $200$ m.", litery: "PF", poprawna: 1 },
            { tekst: "Jeśli długości na mapie zwiększymy dwukrotnie (przy tym samym terenie), to pola na mapie zwiększą się czterokrotnie.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "55",
          tresc: "Skala mapy jest podana jako „$1$ cm – $500$ m”. Ta skala ma postać: **Wybierz właściwą odpowiedź.**",
          opcje: ["$1:500$", "$1:5000$", "$1:50\\,000$", "$1:500\\,000$"],
          poprawna: 2,
        },
        {
          nr: "56",
          tresc: "Na mapie w skali $1:10\\,000$ działka ma kształt prostokąta o wymiarach $3$ cm i $2$ cm. Rzeczywiste pole tej działki jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}6$ ha", "$6$ ha", "$60$ ha", "$600$ ha"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "57",
          punkty: 2,
          tresc: "Odległość w terenie między schroniskiem a szczytem jest równa $4{,}5$ km, a na mapie ta odległość ma długość $9$ cm. Oblicz skalę tej mapy i zapisz ją w postaci $1:n$. **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy odległość w terenie na centymetry: $4{,}5\\ \\text{km} = 4500\\ \\text{m} = 450\\,000\\ \\text{cm}$.\n\nSkala to stosunek odległości na mapie do odległości w terenie: $\\frac{9}{450\\,000} = \\frac{1}{50\\,000}$.\n\nOdpowiedź: skala mapy jest równa $1:50\\,000$.",
        },
        {
          nr: "58",
          punkty: 3,
          tresc: "Na mapie w skali $1:20\\,000$ jezioro ma kształt prostokąta o wymiarach $2{,}5$ cm i $1{,}2$ cm. Oblicz rzeczywiste pole jeziora w hektarach. **Zapisz obliczenia.**",
          rozwiazanie: "Rzeczywiste wymiary: $2{,}5\\cdot 20\\,000 = 50\\,000$ cm $= 500$ m oraz $1{,}2\\cdot 20\\,000 = 24\\,000$ cm $= 240$ m.\n\nPole: $500\\cdot 240 = 120\\,000\\ \\text{m}^2$.\n\nZamiana: $1\\ \\text{ha} = 10\\,000\\ \\text{m}^2$, więc $120\\,000 : 10\\,000 = 12$ ha.\n\nOdpowiedź: rzeczywiste pole jeziora jest równe $12$ ha.",
        },
        {
          nr: "59",
          punkty: 3,
          tresc: "Prostokątna działka ma pole $3$ ha, a jeden z jej boków ma długość $150$ m. Oblicz wymiary i pole tej działki na planie w skali $1:5000$. **Zapisz obliczenia.**",
          rozwiazanie: "Pole działki: $3\\ \\text{ha} = 30\\,000\\ \\text{m}^2$.\n\nDrugi bok: $30\\,000 : 150 = 200$ m.\n\nW skali $1:5000$ długość $150$ m $= 15\\,000$ cm odpowiada na planie odcinkowi $15\\,000 : 5000 = 3$ cm, a $200$ m $= 20\\,000$ cm – odcinkowi $20\\,000 : 5000 = 4$ cm.\n\nPole na planie: $3\\cdot 4 = 12\\ \\text{cm}^2$ (sprawdzenie: $30\\,000\\ \\text{m}^2 = 300\\,000\\,000\\ \\text{cm}^2$ i $300\\,000\\,000 : 5000^2 = 12$).\n\nOdpowiedź: na planie działka ma wymiary $3$ cm i $4$ cm, a jej pole to $12\\ \\text{cm}^2$.",
        },
      ],
      generatory: [
        {
          id: "mapa-odleglosc",
          nazwa: "Odległość i skala",
          opis: "Przelicz odległość z mapy na teren (w km), z terenu na mapę (w cm) albo wyznacz skalę mapy.",
          generuj(r) {
            const tryb = r.int(0, 3);
            if (tryb === 0) {
              const n = r.pick([10000, 20000, 25000, 50000, 100000, 200000, 500000]);
              const d = r.int(2, 12);
              const km = q(d * n, 100000);
              return {
                tresc: `Na mapie w skali $${skala(n)}$ odległość między dwiema miejscowościami wynosi $${d}$ cm. Ile kilometrów dzieli te miejscowości w rzeczywistości?`,
                pola: [{ id: "d", typ: "liczba", etykieta: "Odległość w km" }],
                odpowiedz: { d: km },
                wynik: `$${dz(km)}$ km`,
                rozwiazanie: [
                  `W terenie odległość jest $${lc(n)}$ razy większa: $${d}\\cdot ${lc(n)} = ${lc(d * n)}$ cm.`,
                  `Zamieniamy na kilometry ($100\\,000$ cm $= 1$ km): $${lc(d * n)} : 100\\,000 = ${dz(km)}$ km.`,
                ],
              };
            }
            if (tryb === 1) {
              const n = r.pick([10000, 20000, 25000, 50000, 100000, 200000, 500000]);
              const mapa = q(1).mul(r.int(2, 12));
              const D = mapa.mul(n).div(100000);
              if (D.d > 10 || D.n > 100) return this.generuj(r);
              return {
                tresc: `Odległość między dwoma miejscami w terenie jest równa $${dz(D)}$ km. Jaką długość ma ta odległość na mapie w skali $${skala(n)}$? Podaj wynik w centymetrach.`,
                pola: [{ id: "d", typ: "liczba", etykieta: "Długość na mapie w cm" }],
                odpowiedz: { d: mapa },
                wynik: `$${dz(mapa)}$ cm`,
                rozwiazanie: [
                  `Zamieniamy na centymetry: $${dz(D)}$ km $= ${dz(D.mul(100000))}$ cm.`,
                  `Na mapie odległość jest $${lc(n)}$ razy mniejsza: $${dz(D.mul(100000))} : ${lc(n)} = ${dz(mapa)}$ cm.`,
                ],
              };
            }
            if (tryb === 2) {
              const n = r.pick([10000, 20000, 25000, 50000, 100000]);
              const d = r.int(2, 10);
              const D = q(d * n, 100000);
              return {
                tresc: `Odległość $${d}$ cm na mapie odpowiada w terenie odległości $${dz(D)}$ km. Skala tej mapy ma postać $1:n$. Oblicz $n$.`,
                pola: [{ id: "n", typ: "liczba", etykieta: "$n =$" }],
                odpowiedz: { n: q(n) },
                wynik: `$n = ${lc(n)}$`,
                rozwiazanie: [
                  `Zamieniamy odległość w terenie na centymetry: $${dz(D)}$ km $= ${lc(d * n)}$ cm.`,
                  `$n = \\frac{${lc(d * n)}}{${d}} = ${lc(n)}$, czyli skala to $${skala(n)}$.`,
                ],
              };
            }
            const n = r.pick([5000, 10000, 20000, 25000, 50000, 100000]);
            const m = n / 100;
            const jedn = m >= 1000 ? `${dz(q(m, 1000))} km` : `${m} m`;
            return {
              tresc: `Na mapie $1$ cm odpowiada w terenie ${jedn.replace(/^(\d[\d{},]*) /, "$$$1$ ")}. Skala tej mapy ma postać $1:n$. Oblicz $n$.`,
              pola: [{ id: "n", typ: "liczba", etykieta: "$n =$" }],
              odpowiedz: { n: q(n) },
              wynik: `$n = ${lc(n)}$`,
              rozwiazanie: [
                `Zamieniamy na centymetry: ${jedn.replace(/^(\d[\d{},]*) /, "$$$1$ ")} $= ${lc(n)}$ cm.`,
                `$1$ cm na mapie odpowiada $${lc(n)}$ cm w terenie, więc skala to $${skala(n)}$.`,
              ],
            };
          },
        },
        {
          id: "mapa-pole",
          nazwa: "Pole na mapie",
          opis: "Przelicz pole z mapy na teren (m² lub ha), z terenu na mapę albo wyznacz skalę z pól.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const MALE = [500, 1000, 2000, 5000];
            const DUZE = [10000, 20000, 50000];
            if (tryb === 0) {
              const duza = r.chance();
              const n = r.pick(duza ? DUZE : MALE);
              const P = r.int(1, duza ? 8 : 9);
              const m2 = (P * n * n) / 10000;
              const ha = m2 / 10000;
              const wynik = duza ? ha : m2;
              return {
                tresc: `Na mapie w skali $${skala(n)}$ pole lasu jest równe $${P}\\ \\text{cm}^2$. Jakie jest rzeczywiste pole lasu (w ${duza ? "hektarach" : "metrach kwadratowych"})?`,
                pola: [{ id: "p", typ: "liczba", etykieta: duza ? "Pole w ha" : "Pole w $\\text{m}^2$" }],
                odpowiedz: { p: q(wynik) },
                wynik: duza ? `$${lc(wynik)}$ ha` : `$${lc(wynik)}\\ \\text{m}^2$`,
                rozwiazanie: [
                  `Pola mają się do siebie jak kwadrat skali, więc w terenie pole jest $${lc(n)}^2$ razy większe.`,
                  `$${P}\\cdot ${lc(n)}^2 = ${lc(P * n * n)}\\ \\text{cm}^2 = ${lc(m2)}\\ \\text{m}^2$.`,
                  ...(duza ? [`$${lc(m2)}\\ \\text{m}^2 = ${lc(ha)}$ ha.`] : []),
                ],
              };
            }
            if (tryb === 1) {
              const duza = r.chance();
              const n = r.pick(duza ? DUZE : MALE);
              const P = r.int(1, duza ? 8 : 9);
              const m2 = (P * n * n) / 10000;
              const ha = m2 / 10000;
              return {
                tresc: `Rzeczywiste pole jeziora jest równe $${duza ? `${lc(ha)}$ ha` : `${lc(m2)}\\ \\text{m}^2$`}. Jakie pole (w $\\text{cm}^2$) ma to jezioro na mapie w skali $${skala(n)}$?`,
                pola: [{ id: "p", typ: "liczba", etykieta: "Pole na mapie w $\\text{cm}^2$" }],
                odpowiedz: { p: q(P) },
                wynik: `$${P}\\ \\text{cm}^2$`,
                rozwiazanie: [
                  duza ? `Zamieniamy na $\\text{m}^2$ i $\\text{cm}^2$: $${lc(ha)}$ ha $= ${lc(m2)}\\ \\text{m}^2 = ${lc(m2 * 10000)}\\ \\text{cm}^2$.` : `Zamieniamy na $\\text{cm}^2$: $${lc(m2)}\\ \\text{m}^2 = ${lc(m2 * 10000)}\\ \\text{cm}^2$.`,
                  `Na mapie pole jest $${lc(n)}^2$ razy mniejsze: $${lc(m2 * 10000)} : ${lc(n)}^2 = ${P}\\ \\text{cm}^2$.`,
                ],
              };
            }
            const n = r.pick(MALE);
            const P = r.int(1, 9);
            const m2 = (P * n * n) / 10000;
            return {
              tresc: `Działka o rzeczywistym polu $${lc(m2)}\\ \\text{m}^2$ ma na mapie pole $${P}\\ \\text{cm}^2$. Skala tej mapy ma postać $1:n$. Oblicz $n$.`,
              pola: [{ id: "n", typ: "liczba", etykieta: "$n =$" }],
              odpowiedz: { n: q(n) },
              wynik: `$n = ${lc(n)}$`,
              rozwiazanie: [
                `Pole w terenie w $\\text{cm}^2$: $${lc(m2)}\\ \\text{m}^2 = ${lc(m2 * 10000)}\\ \\text{cm}^2$.`,
                `Pola mają się do siebie jak $n^2$: $n^2 = \\frac{${lc(m2 * 10000)}}{${P}} = ${lc(n * n)}$.`,
                `$n = \\sqrt{${lc(n * n)}} = ${lc(n)}$, czyli skala to $${skala(n)}$.`,
              ],
            };
          },
        },
        {
          id: "mapa-dzialka",
          nazwa: "Działka na mapie",
          opis: "Oblicz rzeczywiste pole prostokątnej działki z jej wymiarów na mapie: w hektarach albo w arach.",
          generuj(r) {
            if (r.chance()) {
              const n = r.pick([5000, 10000, 20000, 25000, 50000]);
              const a = r.int(2, 9), b = r.intBez(2, 9, a);
              const ha = q(a * b * n * n, 100000000);
              const wa = (a * n) / 100, wb = (b * n) / 100;
              return {
                tresc: `Na mapie w skali $${skala(n)}$ działka ma kształt prostokąta o wymiarach $${a}$ cm i $${b}$ cm. Oblicz rzeczywiste pole tej działki w hektarach.`,
                pola: [{ id: "p", typ: "liczba", etykieta: "Pole w hektarach" }],
                odpowiedz: { p: ha },
                wynik: `$${dz(ha)}$ ha`,
                rozwiazanie: [
                  `Wymiary w terenie: $${a}\\cdot ${lc(n)} = ${lc(a * n)}$ cm $= ${lc(wa)}$ m oraz $${b}\\cdot ${lc(n)} = ${lc(b * n)}$ cm $= ${lc(wb)}$ m.`,
                  `Pole: $${lc(wa)}\\cdot ${lc(wb)} = ${lc(wa * wb)}\\ \\text{m}^2$.`,
                  `Zamieniamy na hektary: $${lc(wa * wb)} : 10\\,000 = ${dz(ha)}$ ha.`,
                ],
              };
            }
            const n = r.pick([500, 1000, 2000]);
            const a = r.int(2, 9), b = r.intBez(2, 9, a);
            const wa = (a * n) / 100, wb = (b * n) / 100;
            const ar = q(wa * wb, 100);
            return {
              tresc: `Na planie w skali $${skala(n)}$ działka ma kształt prostokąta o wymiarach $${a}$ cm i $${b}$ cm. Oblicz rzeczywiste pole tej działki w arach ($1\\ \\text{a} = 100\\ \\text{m}^2$).`,
              pola: [{ id: "p", typ: "liczba", etykieta: "Pole w arach" }],
              odpowiedz: { p: ar },
              wynik: `$${dz(ar)}$ a`,
              rozwiazanie: [
                `Wymiary w terenie: $${a}\\cdot ${lc(n)} = ${lc(a * n)}$ cm $= ${lc(wa)}$ m oraz $${b}\\cdot ${lc(n)} = ${lc(b * n)}$ cm $= ${lc(wb)}$ m.`,
                `Pole: $${lc(wa)}\\cdot ${lc(wb)} = ${lc(wa * wb)}\\ \\text{m}^2$.`,
                `Zamieniamy na ary: $${lc(wa * wb)} : 100 = ${dz(ar)}$ a.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
