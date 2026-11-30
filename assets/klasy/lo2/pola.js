// Klasa 2 (liceum i technikum) · rozdział 7 „Rozwiązywanie trójkątów. Pole koła i trójkąta” – Matematyka 2, zakres podstawowy (Pazdro).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
// Bez twierdzenia sinusów (usunięte z podstawy w 2024 r.).
import { q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** „Ładna” odpowiedź: mianownik co najwyżej 12. */
const ladna = (v) => Math.abs(v.n) <= 100000 && v.d <= 12;

/** Nazwy wierzchołków trójkąta. */
const NAZWY = [["A", "B", "C"], ["K", "L", "M"], ["P", "Q", "R"]];

/** Liczba w·√s (s liczba naturalna) albo w·π (s = "pi") w LaTeX; w wymierne dodatnie, s = 1 – sama liczba w. */
function kpier(w, s) {
  if (s === 1) return w.tex();
  const sym = s === "pi" ? "\\pi" : `\\sqrt{${s}}`;
  if (w.calkowita) return w.n === 1 ? sym : `${w.n}${sym}`;
  return w.n === 1 ? `\\frac{${sym}}{${w.d}}` : `\\frac{${w.n}${sym}}{${w.d}}`;
}

/** Pole odpowiedzi i dopisek do treści dla wyniku w·√s albo w·π (litera – oznaczenie szukanej wielkości). */
function odp(w, s, lit = "P") {
  if (s === 1) return { pola: [{ id: "w", typ: "liczba", etykieta: `$${lit} =$` }], dopisek: "", wynik: `$${lit} = ${w.tex()}$` };
  const sym = s === "pi" ? "\\pi" : `\\sqrt{${s}}`;
  return {
    pola: [{ id: "w", typ: "liczba", etykieta: `$${lit} = k${sym}$, gdzie $k =$` }],
    dopisek: ` Wynik zapisz w postaci $k${sym}$.`,
    wynik: `$${lit} = ${kpier(w, s)}$`,
  };
}

/** Sinus kątów 30°, 45°, 60° (i kątów rozwartych 150°, 135°, 120°): sin α = ½·√s. */
const SIN_S = { 30: 1, 45: 2, 60: 3 };
const SIN_TEX = { 30: "\\frac{1}{2}", 45: "\\frac{\\sqrt{2}}{2}", 60: "\\frac{\\sqrt{3}}{2}" };
const ostry = (a) => (a > 90 ? 180 - a : a);
const krokSin = (a) => (a > 90
  ? `$\\sin ${a}^\\circ = \\sin(180^\\circ - ${180 - a}^\\circ) = \\sin ${180 - a}^\\circ = ${SIN_TEX[180 - a]}$`
  : `$\\sin ${a}^\\circ = ${SIN_TEX[a]}$`);

/** Boki całkowite trójkątów o całkowitym polu (wzór Herona daje liczbę całkowitą, a obwód jest parzysty). */
const TR3 = [[3, 4, 5], [5, 5, 6], [5, 5, 8], [5, 12, 13], [13, 14, 15], [10, 13, 13], [13, 13, 24], [8, 15, 17], [9, 10, 17], [7, 15, 20], [4, 13, 15], [6, 25, 29], [17, 25, 28]];

/** Losuje trójkąt z TR3 (czasem powiększony dwukrotnie) i miesza kolejność boków. */
function losujTrojkat(r) {
  const k = r.chance(0.3) ? 2 : 1;
  const [a, b, c] = r.shuffle(r.pick(TR3)).map((x) => x * k);
  const p = (a + b + c) / 2;
  const kwadrat = p * (p - a) * (p - b) * (p - c);
  return { a, b, c, p, kwadrat, pole: Math.round(Math.sqrt(kwadrat)) };
}

/** Pary (m, n) – stosunek podziału odcinka. */
const PARY = [[1, 2], [2, 3], [1, 3], [3, 4], [2, 5], [3, 5], [1, 4], [4, 5], [1, 5], [3, 7], [2, 7], [5, 6]];

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 7.2, 7.3
    {
      id: "cosinusow",
      nazwa: "Twierdzenie cosinusów. Rozwiązywanie trójkątów",
      sciaga: [
        {
          nazwa: "Twierdzenie cosinusów",
          rysunek: `<svg viewBox="0 0 305 120"><g transform="translate(2 -20.2)"><path class="w" d="M21 112L280 112L192.8 43.3Z"/><path class="l" d="M21 112L192.8 43.3"/><path class="l" d="M280 112L192.8 43.3"/><path class="a" d="M21 112L280 112"/><path class="a" d="M178.9 48.9A15 15 0 0 0 204.6 52.6"/><text class="t" x="101.7" y="69.8" text-anchor="middle">b</text><text class="t" x="245" y="71.8" text-anchor="middle">a</text><text class="ta" x="150.5" y="130" text-anchor="middle">c</text><text class="ta" x="192.8" y="76.4" text-anchor="middle">γ</text><text class="tm" x="9.1" y="117.8" text-anchor="middle">A</text><text class="tm" x="291.8" y="118.3" text-anchor="middle">B</text><text class="tm" x="198.6" y="37.9" text-anchor="middle">C</text></g></svg>`,
          slownie: "Kwadrat boku trójkąta jest równy sumie kwadratów dwóch pozostałych boków pomniejszonej o podwojony iloczyn tych boków i cosinusa kąta między nimi. To twierdzenie Pitagorasa dla każdego trójkąta, nie tylko prostokątnego.",
          tex: "c^2=a^2+b^2-2ab\\cos\\gamma",
          litery: "$a$, $b$, $c$ – boki trójkąta, $\\gamma$ – kąt między bokami $a$ i $b$, leżący naprzeciw boku $c$.",
          przyklad: "Dla $a=3$, $b=5$, $\\gamma=120^\\circ$: $c^2=9+25-2\\cdot3\\cdot5\\cdot\\left(-\\frac{1}{2}\\right)=34+15=49$, więc $c=7$.",
          uwaga: "Kąt $\\gamma$ musi leżeć między bokami $a$ i $b$. Dla $\\gamma=90^\\circ$ jest $\\cos\\gamma=0$ i dostajemy zwykłe twierdzenie Pitagorasa.",
        },
        {
          nazwa: "Znak cosinusa a rodzaj kąta",
          slownie: "Cosinus kąta ostrego jest dodatni, kąta prostego równy $0$, a kąta rozwartego ujemny: $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$. Dla kąta rozwartego trzeci bok jest dłuższy niż $\\sqrt{a^2+b^2}$.",
          tex: "\\cos60^\\circ=\\frac{1}{2}\\qquad\\cos120^\\circ=-\\frac{1}{2}\\qquad\\cos135^\\circ=-\\frac{\\sqrt{2}}{2}\\qquad\\cos150^\\circ=-\\frac{\\sqrt{3}}{2}",
          przyklad: "Boki $4$, $5$, $7$: $7^2=49>4^2+5^2=41$, więc kąt naprzeciw boku $7$ jest rozwarty.",
          uwaga: "Nie gub minusa: dla $120^\\circ$ jest $-2ab\\cos120^\\circ=+ab$.",
        },
        {
          nazwa: "Cosinus kąta z trzech boków",
          slownie: "Gdy znasz wszystkie boki, przekształć wzór i oblicz cosinus kąta leżącego naprzeciw boku $c$. Potem odczytaj kąt (np. $60^\\circ$ albo $120^\\circ$).",
          tex: "\\cos\\gamma=\\frac{a^2+b^2-c^2}{2ab}",
          litery: "$c$ – bok leżący naprzeciw kąta $\\gamma$, $a$ i $b$ – boki przy tym kącie.",
          przyklad: "Dla boków $4$, $5$, $6$ i kąta naprzeciw boku $6$: $\\cos\\gamma=\\frac{16+25-36}{2\\cdot4\\cdot5}=\\frac{5}{40}=\\frac{1}{8}$.",
          uwaga: "W liczniku odejmujesz kwadrat boku leżącego naprzeciw szukanego kąta, a nie dowolnego boku.",
        },
        {
          nazwa: "Przekątne równoległoboku",
          rysunek: `<svg viewBox="0 0 240 188"><g transform="translate(-25.2 9.8)"><path class="w" d="M60 150L153 150L230.5 15.8L137.5 15.8Z"/><path class="l" d="M60 150L153 150L230.5 15.8L137.5 15.8Z"/><path class="a" d="M153 150L137.5 15.8"/><path class="a" d="M60 150L230.5 15.8"/><path class="a" d="M78 150A18 18 0 0 0 69 134.4"/><text class="t" x="106.5" y="168" text-anchor="middle">a</text><text class="t" x="87.6" y="81.5" text-anchor="middle">b</text><text class="ta" x="93" y="149" text-anchor="middle">α</text><text class="ta" x="160.6" y="125.5" text-anchor="middle">e</text><text class="ta" x="182.2" y="68.7" text-anchor="middle">f</text><text class="tm" x="50.6" y="161.4" text-anchor="middle">A</text><text class="tm" x="154.4" y="165.9" text-anchor="middle">B</text><text class="tm" x="239.9" y="12.3" text-anchor="middle">C</text><text class="tm" x="136.1" y="7.8" text-anchor="middle">D</text></g></svg>`,
          slownie: "Każda przekątna równoległoboku jest trzecim bokiem trójkąta o bokach $a$ i $b$. Krótsza przekątna leży naprzeciw kąta ostrego $\\alpha$. Dłuższa leży naprzeciw kąta rozwartego $180^\\circ-\\alpha$, a $\\cos(180^\\circ-\\alpha)=-\\cos\\alpha$.",
          tex: "e^2=a^2+b^2-2ab\\cos\\alpha\\qquad f^2=a^2+b^2+2ab\\cos\\alpha",
          litery: "$a$, $b$ – boki równoległoboku, $\\alpha$ – jego kąt ostry, $e$ – krótsza przekątna, $f$ – dłuższa.",
          przyklad: "Dla $a=3$, $b=5$, $\\alpha=60^\\circ$: $e^2=9+25-15=19$ oraz $f^2=9+25+15=49$, więc $f=7$.",
        },
        {
          nazwa: "Rodzaj trójkąta z długości boków",
          slownie: "Niech $c$ będzie najdłuższym bokiem. Porównaj $c^2$ z sumą kwadratów dwóch pozostałych boków. Wynik mówi, jaki jest kąt naprzeciw boku $c$ (pozostałe dwa kąty są wtedy ostre). Najpierw sprawdź, czy trójkąt istnieje: $a+b>c$.",
          tex: "c^2<a^2+b^2\\qquad c^2=a^2+b^2\\qquad c^2>a^2+b^2",
          litery: "Kolejno: trójkąt ostrokątny (wszystkie kąty ostre), prostokątny i rozwartokątny (jeden kąt rozwarty). $c$ – najdłuższy bok.",
          przyklad: "Boki $5$, $6$, $8$: $8^2=64>5^2+6^2=61$, więc trójkąt jest rozwartokątny. Boki $5$, $6$, $7$: $49<61$, więc ostrokątny.",
          uwaga: "Porównuj kwadrat najdłuższego boku, a nie dowolnego. Trójkąta o bokach $2$, $3$, $6$ nie ma, bo $2+3<6$.",
        },
        {
          nazwa: "Trójkąt prostokątny: boki i kąty z funkcji",
          rysunek: `<svg viewBox="0 0 253 171"><g transform="translate(-7 12.8)"><path class="w" d="M30 130L237.8 10L237.8 130Z"/><path class="l" d="M30 130L237.8 10L237.8 130Z"/><path class="l" d="M228.8 130L228.8 121L237.8 121"/><path class="a" d="M64 130A34 34 0 0 0 59.4 113"/><text class="ta" x="247.8" y="75" text-anchor="middle">a</text><text class="ta" x="133.9" y="148" text-anchor="middle">b</text><text class="ta" x="126.9" y="62.9" text-anchor="middle">c</text><text class="ta" x="80.2" y="121.6" text-anchor="middle">α</text><text class="tm" x="18.5" y="137.3" text-anchor="middle">A</text><text class="tm" x="245.7" y="4.9" text-anchor="middle">B</text><text class="tm" x="248.2" y="140" text-anchor="middle">C</text></g></svg>`,
          slownie: "Rozwiązać trójkąt to obliczyć wszystkie jego boki i kąty. W trójkącie prostokątnym wystarczy kąt ostry $\\alpha$ i jeden bok. Przyprostokątna $a$ leży naprzeciw kąta $\\alpha$, przyprostokątna $b$ leży przy nim, a przeciwprostokątna $c$ jest najdłuższym bokiem. Drugi kąt ostry to $90^\\circ-\\alpha$.",
          tex: "a=c\\sin\\alpha\\qquad b=c\\cos\\alpha\\qquad a=b\\operatorname{tg}\\alpha",
          litery: "$a$ – przyprostokątna naprzeciw kąta $\\alpha$, $b$ – przyprostokątna przy kącie $\\alpha$, $c$ – przeciwprostokątna.",
          przyklad: "Dla $c=10$ i $\\alpha=30^\\circ$: $a=10\\cdot\\frac{1}{2}=5$, $b=10\\cdot\\frac{\\sqrt{3}}{2}=5\\sqrt{3}$, a drugi kąt ma $60^\\circ$.",
          uwaga: "Gdy szukasz przeciwprostokątnej, dzielisz: $c=\\frac{a}{\\sin\\alpha}$, a nie mnożysz.",
        },
        {
          nazwa: "Trójkąty o kątach 30°, 60°, 90° i 45°, 45°, 90°",
          rysunek: `<svg viewBox="0 0 292 116"><g transform="translate(-9.9 -37)"><path class="w" d="M18 125L156.6 45L156.6 125Z"/><path class="l" d="M18 125L156.6 45L156.6 125Z"/><path class="l" d="M148.6 125L148.6 117L156.6 117"/><path class="a" d="M44 125A26 26 0 0 0 40.5 112"/><path class="a" d="M137.5 56A22 22 0 0 0 156.6 67"/><text class="ta" x="166.5" y="90" text-anchor="middle">a</text><text class="ta" x="87.3" y="143" text-anchor="middle">a√3</text><text class="ta" x="79.3" y="76.2" text-anchor="middle">2a</text><text class="tm" x="66.3" y="116" text-anchor="middle">30°</text><text class="tm" x="139.6" y="78.4" text-anchor="middle">60°</text><path class="w" d="M200 125L280 45L280 125Z"/><path class="l" d="M200 125L280 45L280 125Z"/><path class="l" d="M272 125L272 117L280 117"/><path class="a" d="M224 125A24 24 0 0 0 217 108"/><text class="ta" x="289.9" y="90" text-anchor="middle">a</text><text class="ta" x="240" y="143" text-anchor="middle">a</text><text class="ta" x="226.4" y="76.4" text-anchor="middle">a√2</text><path class="l" d="M275.5 85L284.5 85"/><path class="l" d="M240 129.5L240 120.5"/><text class="tm" x="246.2" y="109.8" text-anchor="middle">45°</text></g></svg>`,
          slownie: "Dwa szczególne trójkąty prostokątne mają boki w stałych stosunkach. Trójkąt $30^\\circ$–$60^\\circ$–$90^\\circ$ to połowa trójkąta równobocznego. Trójkąt $45^\\circ$–$45^\\circ$–$90^\\circ$ to połowa kwadratu.",
          tex: "a:\\ a\\sqrt{3}:\\ 2a\\qquad a:\\ a:\\ a\\sqrt{2}",
          litery: "Pierwsze boki: naprzeciw $30^\\circ$, naprzeciw $60^\\circ$ i przeciwprostokątna. Drugie: dwie równe przyprostokątne i przeciwprostokątna.",
          przyklad: "Przyprostokątna naprzeciw $30^\\circ$ ma $4$, więc druga ma $4\\sqrt{3}$, a przeciwprostokątna $8$. Przy $45^\\circ$ i przyprostokątnej $5$ przeciwprostokątna ma $5\\sqrt{2}$.",
        },
      ],
      jak: [
        "Narysuj trójkąt, zaznacz dane boki i kąt. Sprawdź, który bok leży naprzeciw kąta.",
        "Szukasz boku: zapisz wzór dla boku leżącego naprzeciw danego kąta. Szukasz kąta: zapisz wzór na cosinus.",
        "Podstaw wartość cosinusa (uwaga na minus dla kąta rozwartego) i oblicz.",
        "Szukany bok: wyciągnij pierwiastek. Szukany kąt: odczytaj go z wartości cosinusa.",
        "W trójkącie prostokątnym nie potrzebujesz twierdzenia cosinusów: wybierz sinus, cosinus albo tangens kąta ostrego (naprzeciw / przeciwprostokątna, przy / przeciwprostokątna, naprzeciw / przy).",
        "Gdy znasz trzy boki, sprawdź najpierw, czy trójkąt istnieje (suma dwóch krótszych boków jest większa od najdłuższego).",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "W trójkącie $ABC$ dane są $|AC| = 5$, $|BC| = 8$ oraz $\\angle ACB = 60^\\circ$. Długość boku $AB$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\sqrt{129}$", "$7$", "$3$", "$\\sqrt{89}$"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Boki trójkąta mają długości $3$, $5$ i $7$. Kąt leżący naprzeciw najdłuższego boku ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$60^\\circ$", "$150^\\circ$", "$135^\\circ$", "$120^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "W trójkącie $ABC$ mamy $|AB| = 4$, $|BC| = 5$ oraz $|AC| = 7$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Kąt $B$ jest rozwarty.", litery: "PF", poprawna: 0 },
            { tekst: "$\\cos B = \\frac{1}{5}$", litery: "PF", poprawna: 1 },
            { tekst: "$\\cos A > 0$", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "4",
          tresc: "Boki równoległoboku mają długości $8$ i $15$, a jego kąt ostry ma miarę $60^\\circ$. Krótsza przekątna tego równoległoboku ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$13$", "$\\sqrt{409}$", "$23$", "$7$"],
          poprawna: 0,
        },
        {
          nr: "5",
          tresc: "W trójkącie $ABC$ dane są $|AC| = 2$, $|BC| = 3\\sqrt{3}$ oraz $\\angle ACB = 150^\\circ$. Długość boku $AB$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\sqrt{31}$", "$\\sqrt{13}$", "$7$", "$2 + 3\\sqrt{3}$"],
          poprawna: 2,
        },
        {
          nr: "6",
          tresc: "Boki trójkąta mają długości $5$, $7$ i $8$. Kąt leżący naprzeciw boku długości $7$ ma miarę: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$120^\\circ$"],
          poprawna: 2,
        },
        {
          nr: "7",
          tresc: "Rozważ trójkąty o podanych długościach boków. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Trójkąt o bokach $5$, $6$, $8$ jest rozwartokątny.", litery: "PF", poprawna: 0 },
            { tekst: "Trójkąt o bokach $5$, $12$, $13$ jest ostrokątny.", litery: "PF", poprawna: 1 },
            { tekst: "Trójkąt o bokach $6$, $7$, $9$ jest ostrokątny.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "8",
          tresc: "W trójkącie prostokątnym przeciwprostokątna ma długość $12$, a jeden z kątów ostrych ma miarę $30^\\circ$. Przyprostokątna leżąca naprzeciw tego kąta ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$6\\sqrt{3}$", "$12\\sqrt{3}$", "$24$"],
          poprawna: 0,
        },
        {
          nr: "9",
          tresc: "Drabina o długości $6$ m stoi oparta o pionową ścianę. Z poziomym podłożem tworzy kąt $60^\\circ$. Drabina dotyka ściany na wysokości: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$ m", "$3\\sqrt{3}$ m", "$6\\sqrt{3}$ m", "$2\\sqrt{3}$ m"],
          poprawna: 1,
        },
        {
          nr: "10",
          tresc: "W trójkącie prostokątnym przyprostokątna przy kącie ostrym $\\alpha$ ma długość $6$, a $\\operatorname{tg}\\alpha = \\frac{2}{3}$. Przeciwprostokątna tego trójkąta ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$", "$2\\sqrt{13}$", "$\\sqrt{20}$", "$4\\sqrt{3}$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "11",
          punkty: 2,
          tresc: "Boki trójkąta mają długości $7$, $8$ i $13$. Oblicz miarę największego kąta tego trójkąta. **Zapisz obliczenia.**",
          rozwiazanie: "Największy kąt leży naprzeciw najdłuższego boku, czyli boku o długości $13$.\n\nZ twierdzenia cosinusów: $\\cos\\gamma = \\frac{7^2 + 8^2 - 13^2}{2\\cdot 7\\cdot 8} = \\frac{49 + 64 - 169}{112} = \\frac{-56}{112} = -\\frac{1}{2}$.\n\nCosinus jest ujemny, więc kąt jest rozwarty. Ponieważ $\\cos 120^\\circ = -\\frac{1}{2}$, mamy $\\gamma = 120^\\circ$.\n\nOdpowiedź: $120^\\circ$.",
        },
        {
          nr: "12",
          punkty: 3,
          tresc: "Dwie proste ścieżki wychodzą z jednego punktu i tworzą kąt $120^\\circ$. Jedna osoba przeszła pierwszą ścieżką $300$ m, a druga drugą ścieżką $500$ m. Oblicz odległość w linii prostej między tymi osobami. **Zapisz obliczenia.**",
          rozwiazanie: "Miejsca, w których stoją osoby, i punkt wyjścia są wierzchołkami trójkąta o bokach $300$ i $500$ oraz kącie $120^\\circ$ między nimi. Szukana odległość $d$ jest trzecim bokiem.\n\nZ twierdzenia cosinusów: $d^2 = 300^2 + 500^2 - 2\\cdot 300\\cdot 500\\cdot\\cos 120^\\circ$.\n\nPonieważ $\\cos 120^\\circ = -\\frac{1}{2}$: $d^2 = 90000 + 250000 + 150000 = 490000$.\n\nStąd $d = \\sqrt{490000} = 700$.\n\nOdpowiedź: odległość wynosi $700$ m.",
        },
        {
          nr: "13",
          punkty: 2,
          tresc: "Boki trójkąta mają długości $\\sqrt{3}$, $\\sqrt{3}$ i $3$. Oblicz miary wszystkich kątów tego trójkąta. **Zapisz obliczenia.**",
          rozwiazanie: "Trójkąt istnieje, bo $\\sqrt{3} + \\sqrt{3} > 3$ (czyli $2\\sqrt{3} \\approx 3{,}46 > 3$).\n\nNajdłuższy bok ma długość $3$. Kąt $\\gamma$ leży naprzeciw niego: $\\cos\\gamma = \\frac{(\\sqrt{3})^2 + (\\sqrt{3})^2 - 3^2}{2\\cdot\\sqrt{3}\\cdot\\sqrt{3}} = \\frac{3 + 3 - 9}{6} = -\\frac{1}{2}$, więc $\\gamma = 120^\\circ$.\n\nTrójkąt jest równoramienny (dwa boki długości $\\sqrt{3}$), więc pozostałe kąty są równe: $\\frac{180^\\circ - 120^\\circ}{2} = 30^\\circ$.\n\nOdpowiedź: $120^\\circ$, $30^\\circ$, $30^\\circ$.",
        },
        {
          nr: "14",
          punkty: 3,
          tresc: "W trójkącie prostokątnym jedna z przyprostokątnych ma długość $8$, a kąt ostry przyległy do tej przyprostokątnej ma miarę $60^\\circ$. Oblicz długości pozostałych boków i miarę drugiego kąta ostrego. **Zapisz obliczenia.**",
          rozwiazanie: "Niech $b = 8$ będzie przyprostokątną przy kącie $\\alpha = 60^\\circ$, $a$ – przyprostokątną naprzeciw tego kąta, $c$ – przeciwprostokątną.\n\nZ tangensa: $a = b\\cdot\\operatorname{tg}60^\\circ = 8\\sqrt{3}$.\n\nZ cosinusa: $\\cos 60^\\circ = \\frac{b}{c}$, więc $c = \\frac{b}{\\cos 60^\\circ} = \\frac{8}{\\frac{1}{2}} = 16$.\n\nSprawdzenie: $8^2 + (8\\sqrt{3})^2 = 64 + 192 = 256 = 16^2$.\n\nDrugi kąt ostry: $90^\\circ - 60^\\circ = 30^\\circ$.\n\nOdpowiedź: $8\\sqrt{3}$, $16$ i $30^\\circ$.",
        },
        {
          nr: "15",
          punkty: 2,
          tresc: "Promienie słońca padają na poziomy teren pod kątem $30^\\circ$ do poziomu. Cień pionowo stojącego drzewa ma długość $12$ m. Oblicz wysokość drzewa. **Zapisz obliczenia.**",
          rozwiazanie: "Drzewo, jego cień i promień słońca tworzą trójkąt prostokątny. Drzewo (wysokość $h$) leży naprzeciw kąta $30^\\circ$, a cień ($12$ m) przy tym kącie.\n\n$\\operatorname{tg}30^\\circ = \\frac{h}{12}$, więc $h = 12\\cdot\\operatorname{tg}30^\\circ = 12\\cdot\\frac{\\sqrt{3}}{3} = 4\\sqrt{3}$.\n\nOdpowiedź: drzewo ma wysokość $4\\sqrt{3}$ m (około $6{,}9$ m).",
        },
      ],
      generatory: [
        {
          id: "cosinusow-bok",
          nazwa: "Trzeci bok trójkąta",
          opis: "Znasz dwa boki i kąt między nimi (60°, 120°, 45° albo 135°) – oblicz trzeci bok z twierdzenia cosinusów.",
          generuj(r) {
            const kat = r.pick([60, 120, 45, 135]);
            const k = r.int(1, 2);
            const TAB = {
              60: [[3, 8, 7], [5, 8, 7], [7, 15, 13], [8, 15, 13], [5, 21, 19]],
              120: [[3, 5, 7], [7, 8, 13], [5, 16, 19]],
              45: [[3, 7, 5], [4, 7, 5], [5, 17, 13], [6, 14, 10], [12, 17, 13]],
              135: [[3, 1, 5], [5, 7, 13], [6, 2, 10], [9, 3, 15], [8, 7, 17]],
            };
            let [a, b, c] = r.pick(TAB[kat]).map((x) => x * k);
            const niewymierny = kat === 45 || kat === 135;   // pierwszy bok ma postać a·√2
            if (!niewymierny && r.chance()) [a, b] = [b, a];
            const [A, B, C] = r.pick(NAZWY);
            const aTex = niewymierny ? `${a}\\sqrt{2}` : `${a}`;
            const aKw = niewymierny ? 2 * a * a : a * a;
            const iloczyn = niewymierny ? 2 * a * b : a * b;   // 2·a·b·|cos|
            const COS = { 60: "\\frac{1}{2}", 120: "\\left(-\\frac{1}{2}\\right)", 45: "\\frac{\\sqrt{2}}{2}", 135: "\\left(-\\frac{\\sqrt{2}}{2}\\right)" };
            const znak = kat === 60 || kat === 45 ? "-" : "+";
            const kw = niewymierny ? `\\left(${aTex}\\right)^2` : `${a}^2`;
            return {
              tresc: `W trójkącie $${A}${B}${C}$ dane są $|${A}${C}| = ${aTex}$, $|${B}${C}| = ${b}$ oraz $\\angle ${A}${C}${B} = ${kat}^\\circ$. Oblicz $|${A}${B}|$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: `$|${A}${B}| =$` }],
              odpowiedz: { w: q(c) },
              wynik: `$|${A}${B}| = ${c}$`,
              rozwiazanie: [
                `Kąt $${C}$ leży między danymi bokami, naprzeciw boku $${A}${B}$. Z twierdzenia cosinusów: $|${A}${B}|^2 = |${A}${C}|^2 + |${B}${C}|^2 - 2\\cdot|${A}${C}|\\cdot|${B}${C}|\\cdot\\cos ${C}$.`,
                `$\\cos ${kat}^\\circ = ${kat === 60 ? "\\frac{1}{2}" : kat === 120 ? "-\\frac{1}{2}" : kat === 45 ? "\\frac{\\sqrt{2}}{2}" : "-\\frac{\\sqrt{2}}{2}"}$.`,
                `$|${A}${B}|^2 = ${kw} + ${b}^2 - 2\\cdot ${aTex}\\cdot ${b}\\cdot ${COS[kat]} = ${aKw} + ${b * b} ${znak} ${iloczyn} = ${c * c}$.`,
                `$|${A}${B}| = \\sqrt{${c * c}} = ${c}$.`,
              ],
            };
          },
        },
        {
          id: "cosinusow-kat",
          nazwa: "Cosinus kąta z boków",
          opis: "Znasz trzy boki trójkąta – oblicz cosinus jednego z jego kątów i zdecyduj, czy kąt jest ostry, czy rozwarty.",
          generuj(r) {
            for (;;) {
              const x = r.int(3, 12), y = r.int(3, 12), z = r.int(3, 12);
              if (x + y <= z || x + z <= y || y + z <= x) continue;
              const [P1, P2, P3] = r.pick(NAZWY);
              const wierzcholek = r.int(0, 2);
              // |P1P2| = x, |P2P3| = y, |P1P3| = z
              const [V, u, w, o, nazwaO] = [
                [P1, x, z, y, `${P2}${P3}`],
                [P2, x, y, z, `${P1}${P3}`],
                [P3, y, z, x, `${P1}${P2}`],
              ][wierzcholek];
              const licznik = u * u + w * w - o * o;
              if (licznik === 0) continue;
              const v = q(licznik, 2 * u * w);
              if (!ladna(v)) continue;
              return {
                tresc: `W trójkącie $${P1}${P2}${P3}$ dane są $|${P1}${P2}| = ${x}$, $|${P2}${P3}| = ${y}$ oraz $|${P1}${P3}| = ${z}$. Oblicz cosinus kąta przy wierzchołku $${V}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `$\\cos\\angle ${V} =$` }],
                odpowiedz: { w: v },
                wynik: `$\\cos\\angle ${V} = ${v.tex()}$`,
                rozwiazanie: [
                  `Kąt przy wierzchołku $${V}$ leży naprzeciw boku $${nazwaO}$ o długości $${o}$. Z twierdzenia cosinusów: $\\cos\\angle ${V} = \\frac{${u}^2 + ${w}^2 - ${o}^2}{2\\cdot ${u}\\cdot ${w}}$.`,
                  `$\\cos\\angle ${V} = \\frac{${u * u} + ${w * w} - ${o * o}}{${2 * u * w}} = \\frac{${licznik}}{${2 * u * w}} = ${v.tex()}$.`,
                  v.ujemna ? "Cosinus jest ujemny, więc kąt jest rozwarty." : "Cosinus jest dodatni, więc kąt jest ostry.",
                ],
              };
            }
          },
        },
        {
          id: "cosinusow-miara",
          nazwa: "Miara kąta z trzech boków",
          opis: "Znasz trzy boki trójkąta – oblicz miarę jednego z jego kątów (60° albo 120°) z twierdzenia cosinusów.",
          generuj(r) {
            // trójki (a, b, c): kąt leżący naprzeciw boku c ma 60° albo 120°
            const TAB = {
              60: [[3, 8, 7], [5, 8, 7], [7, 15, 13], [8, 15, 13], [5, 21, 19]],
              120: [[3, 5, 7], [7, 8, 13], [5, 16, 19]],
            };
            const kat = r.pick([60, 120]);
            const k = r.int(1, 2);
            const [a, b, c] = r.pick(TAB[kat]).map((x) => x * k);
            const [P1, P2, P3] = r.pick(NAZWY);
            const W = [P1, P2, P3];
            const cel = r.int(0, 2);                       // wierzchołek, przy którym jest szukany kąt
            const bok = [0, 0, 0];                         // bok[i] – długość boku leżącego naprzeciw wierzchołka i
            bok[cel] = c;
            const inne = [0, 1, 2].filter((i) => i !== cel);
            const [d1, d2] = r.chance() ? [a, b] : [b, a];
            bok[inne[0]] = d1;
            bok[inne[1]] = d2;
            const V = W[cel];
            const u = d1, w = d2;
            const licznik = u * u + w * w - c * c;
            const cos = q(licznik, 2 * u * w);
            return {
              tresc: `Boki trójkąta $${P1}${P2}${P3}$ mają długości $|${P1}${P2}| = ${bok[2]}$, $|${P2}${P3}| = ${bok[0]}$ i $|${P1}${P3}| = ${bok[1]}$. Oblicz miarę kąta przy wierzchołku $${V}$ (w stopniach).`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Miara kąta (w stopniach)" }],
              odpowiedz: { w: q(kat) },
              wynik: `$${kat}^\\circ$`,
              rozwiazanie: [
                `Kąt przy wierzchołku $${V}$ leży naprzeciw boku długości $${c}$. Z twierdzenia cosinusów: $\\cos\\angle ${V} = \\frac{${u}^2 + ${w}^2 - ${c}^2}{2\\cdot ${u}\\cdot ${w}}$.`,
                `$\\cos\\angle ${V} = \\frac{${u * u} + ${w * w} - ${c * c}}{${2 * u * w}} = \\frac{${licznik}}{${2 * u * w}} = ${cos.tex()}$.`,
                kat === 60 ? `Ponieważ $\\cos 60^\\circ = \\frac{1}{2}$, mamy $\\angle ${V} = 60^\\circ$.` : `Cosinus jest ujemny, więc kąt jest rozwarty. Ponieważ $\\cos 120^\\circ = -\\frac{1}{2}$, mamy $\\angle ${V} = 120^\\circ$.`,
              ],
            };
          },
        },
        {
          id: "cosinusow-rodzaj",
          nazwa: "Rodzaj trójkąta z długości boków",
          opis: "Znasz trzy boki trójkąta – zdecyduj, czy jest ostrokątny, prostokątny, czy rozwartokątny (porównaj kwadrat najdłuższego boku z sumą kwadratów pozostałych).",
          generuj(r) {
            for (;;) {
              let x, y, z;
              if (r.chance(0.25)) {
                const t = r.pick([[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10]]);
                [x, y, z] = r.shuffle(t);
              } else {
                x = r.int(3, 14); y = r.int(3, 14); z = r.int(3, 14);
              }
              const [a, b, c] = [x, y, z].sort((m, n) => m - n);
              if (a + b <= c) continue;
              const s = a * a + b * b, kw = c * c;
              const rodzaj = kw < s ? 0 : kw === s ? 1 : 2;
              const [P1, P2, P3] = r.pick(NAZWY);
              return {
                tresc: `Boki trójkąta $${P1}${P2}${P3}$ mają długości $${x}$, $${y}$ i $${z}$. Jaki jest ten trójkąt?`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Rodzaj trójkąta", opcje: ["ostrokątny", "prostokątny", "rozwartokątny"] }],
                odpowiedz: { w: rodzaj },
                wynik: ["ostrokątny", "prostokątny", "rozwartokątny"][rodzaj],
                rozwiazanie: [
                  `Trójkąt istnieje, bo $${a} + ${b} = ${a + b} > ${c}$. Najdłuższy bok ma długość $${c}$.`,
                  `Porównujemy $${c}^2 = ${kw}$ z $${a}^2 + ${b}^2 = ${a * a} + ${b * b} = ${s}$.`,
                  rodzaj === 0 ? `$${kw} < ${s}$, więc kąt naprzeciw najdłuższego boku jest ostry i trójkąt jest ostrokątny.`
                    : rodzaj === 1 ? `$${kw} = ${s}$, więc kąt naprzeciw najdłuższego boku jest prosty i trójkąt jest prostokątny.`
                      : `$${kw} > ${s}$, więc kąt naprzeciw najdłuższego boku jest rozwarty i trójkąt jest rozwartokątny.`,
                ],
              };
            }
          },
        },
        {
          id: "trojkat-prostokatny",
          nazwa: "Trójkąt prostokątny i funkcje trygonometryczne",
          opis: "W trójkącie prostokątnym znasz kąt ostry (30°, 45° albo 60°) i jeden bok – oblicz inny bok z sinusa, cosinusa albo tangensa.",
          generuj(r) {
            // wartości funkcji: [w, s] oznacza w·√s
            const FUN = {
              30: { sin: [q(1, 2), 1], cos: [q(1, 2), 3], tg: [q(1, 3), 3] },
              45: { sin: [q(1, 2), 2], cos: [q(1, 2), 2], tg: [q(1), 1] },
              60: { sin: [q(1, 2), 3], cos: [q(1, 2), 1], tg: [q(1), 3] },
            };
            const TEXF = {
              30: { sin: "\\frac{1}{2}", cos: "\\frac{\\sqrt{3}}{2}", tg: "\\frac{\\sqrt{3}}{3}" },
              45: { sin: "\\frac{\\sqrt{2}}{2}", cos: "\\frac{\\sqrt{2}}{2}", tg: "1" },
              60: { sin: "\\frac{\\sqrt{3}}{2}", cos: "\\frac{1}{2}", tg: "\\sqrt{3}" },
            };
            const NAZ = { sin: "\\sin", cos: "\\cos", tg: "\\operatorname{tg}" };
            const kat = r.pick([30, 45, 60]);
            const x = r.int(2, 20);
            const rodzaj = r.int(0, 5);
            // rodzaj: 0 a=c·sin, 1 b=c·cos, 2 c=a/sin, 3 c=b/cos, 4 a=b·tg, 5 b=a/tg
            const OPIS = {
              a: "przyprostokątnej leżącej naprzeciw tego kąta",
              b: "przyprostokątnej leżącej przy tym kącie",
              c: "przeciwprostokątnej",
            };
            const [dana, szuk, fn, mnoz] = [
              ["c", "a", "sin", true], ["c", "b", "cos", true], ["a", "c", "sin", false],
              ["b", "c", "cos", false], ["b", "a", "tg", true], ["a", "b", "tg", false],
            ][rodzaj];
            const [wt, st] = FUN[kat][fn];
            let w, s;
            if (mnoz) { w = wt.mul(x); s = st; } else { w = q(x).div(wt.mul(st)); s = st; }
            const o = odp(w, s, szuk);
            const wzor = {
              "ca": "a = c\\cdot\\sin\\alpha", "cb": "b = c\\cdot\\cos\\alpha", "ac": "c = \\frac{a}{\\sin\\alpha}",
              "bc": "c = \\frac{b}{\\cos\\alpha}", "ba": "a = b\\cdot\\operatorname{tg}\\alpha", "ab": "b = \\frac{a}{\\operatorname{tg}\\alpha}",
            }[dana + szuk];
            const u = q(x).div(wt);   // x podzielone przez rational część wartości funkcji
            const podst = mnoz
              ? `${x}\\cdot ${TEXF[kat][fn]}`
              : s === 1
                ? `\\frac{${x}}{${TEXF[kat][fn]}} = ${u.tex()}`
                : `\\frac{${x}}{${TEXF[kat][fn]}} = \\frac{${u.tex()}}{\\sqrt{${s}}} = \\frac{${u.tex()}\\sqrt{${s}}}{${s}}`;
            const rozw = [
              "Oznaczamy: $a$ – przyprostokątna naprzeciw kąta $\\alpha$, $b$ – przyprostokątna przy kącie $\\alpha$, $c$ – przeciwprostokątna.",
              `Znamy ${dana === "c" ? "przeciwprostokątną" : dana === "a" ? "przyprostokątną naprzeciw kąta" : "przyprostokątną przy kącie"} i szukamy ${szuk === "c" ? "przeciwprostokątnej" : szuk === "a" ? "przyprostokątnej naprzeciw kąta" : "przyprostokątnej przy kącie"}, więc używamy ${fn === "sin" ? "sinusa" : fn === "cos" ? "cosinusa" : "tangensa"}: $${wzor}$.`,
              `$${szuk} = ${podst.endsWith(`= ${kpier(w, s)}`) ? podst : `${podst} = ${kpier(w, s)}`}$.`,
            ];
            return {
              tresc: `W trójkącie prostokątnym jeden z kątów ostrych ma miarę $\\alpha = ${kat}^\\circ$. Długość ${OPIS[dana]} jest równa $${x}$. Oblicz długość ${OPIS[szuk]}.${o.dopisek}`,
              pola: o.pola,
              odpowiedz: { w },
              wynik: o.wynik,
              rozwiazanie: rozw,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 7.4, 7.5
    {
      id: "pole-trojkata-1",
      nazwa: "Pole figury płaskiej. Pole trójkąta, cz. 1",
      sciaga: [
        {
          nazwa: "Pola figur z wysokością",
          rysunek: `<svg viewBox="0 0 330 127"><g transform="translate(0 -12.2)"><path class="w" d="M8 112L88 112L38 42Z"/><path class="l" d="M8 112L88 112L38 42Z"/><path class="a" d="M38 42L38 112"/><path class="l" d="M45 112L45 105L38 105"/><text class="t" x="48" y="129" text-anchor="middle">a</text><text class="ta" x="48" y="82" text-anchor="middle">h</text><path class="w" d="M118 112L198 112L224 42L144 42Z"/><path class="l" d="M118 112L198 112L224 42L144 42Z"/><path class="a" d="M144 42L144 112"/><path class="l" d="M151 112L151 105L144 105"/><text class="t" x="158" y="129" text-anchor="middle">a</text><text class="ta" x="154" y="82" text-anchor="middle">h</text><path class="w" d="M232 112L322 112L307 52L257 52Z"/><path class="l" d="M232 112L322 112L307 52L257 52Z"/><path class="a" d="M257 52L257 112"/><path class="l" d="M264 112L264 105L257 105"/><text class="t" x="277" y="129" text-anchor="middle">a</text><text class="t" x="282" y="46" text-anchor="middle">b</text><text class="ta" x="265" y="87" text-anchor="middle">h</text><text class="tm" x="48" y="30" text-anchor="middle">trójkąt</text><text class="tm" x="171" y="30" text-anchor="middle">równoległobok</text><text class="tm" x="277" y="30" text-anchor="middle">trapez</text></g></svg>`,
          slownie: "Pole równoległoboku to podstawa razy wysokość, pole trójkąta – połowa podstawy razy wysokość, a pole trapezu – średnia arytmetyczna podstaw razy wysokość. Wysokość jest prostopadła do podstawy.",
          tex: "P=ah\\qquad P=\\frac{1}{2}ah\\qquad P=\\frac{a+b}{2}\\cdot h",
          litery: "Kolejno: równoległobok, trójkąt, trapez. $a$, $b$ – podstawy, $h$ – wysokość opuszczona na podstawę.",
          przyklad: "Trapez o podstawach $9$ i $5$ i wysokości $6$: $P=\\frac{9+5}{2}\\cdot6=42$.",
          uwaga: "Wysokość to odległość między prostymi zawierającymi podstawy, a nie długość ramienia.",
        },
        {
          nazwa: "Romb i deltoid",
          rysunek: `<svg viewBox="0 0 240 148"><g transform="translate(-30 -6)"><path class="w" d="M62 80L150 14L238 80L150 146Z"/><path class="l" d="M62 80L150 14L238 80L150 146Z"/><path class="a" d="M62 80L238 80"/><path class="a" d="M150 14L150 146"/><path class="l" d="M158 80L158 72L150 72"/><text class="ta" x="204" y="97" text-anchor="middle">f</text><text class="ta" x="161" y="49" text-anchor="middle">e</text><text class="t" x="202.4" y="40.9" text-anchor="middle">a</text><path class="a" d="M90 80A28 28 0 0 0 84.4 63.2"/><text class="ta" x="108" y="68" text-anchor="middle">α</text></g></svg>`,
          slownie: "Pole rombu to połowa iloczynu jego przekątnych. Tak samo liczysz pole deltoidu (czworokąta, w którym przekątne są prostopadłe). Romb jest też równoległobokiem o równych bokach, więc można użyć wzoru z sinusem kąta.",
          tex: "P=\\frac{1}{2}ef\\qquad P=a^2\\sin\\alpha",
          litery: "$e$, $f$ – przekątne (romb lub deltoid), $a$ – bok rombu, $\\alpha$ – kąt rombu.",
          przyklad: "Dla przekątnych $6$ i $8$: $P=\\frac{1}{2}\\cdot6\\cdot8=24$. Dla boku $4$ i kąta $30^\\circ$: $P=16\\cdot\\frac{1}{2}=8$. Kwadrat o przekątnej $d$ jest rombem: $P=\\frac{1}{2}d^2$.",
          uwaga: "Wzór z przekątnymi działa tylko wtedy, gdy przekątne są prostopadłe. W zwykłym równoległoboku tak nie jest.",
        },
        {
          nazwa: "Pole z sinusem kąta",
          rysunek: `<svg viewBox="0 0 304 97"><g transform="translate(-7 -20.1)"><path class="w" d="M288 88L29.7 37L118 88Z"/><path class="l" d="M288 88L29.7 37L118 88Z"/><path class="a" d="M138 88A20 20 0 0 0 100.7 78"/><text class="ta" x="148" y="81" text-anchor="middle">γ</text><text class="t" x="203" y="107" text-anchor="middle">b</text><text class="t" x="66.8" y="79.7" text-anchor="middle">a</text><text class="tm" x="299.9" y="93.4" text-anchor="middle">A</text><text class="tm" x="18.2" y="37.6" text-anchor="middle">B</text><text class="tm" x="108.2" y="96.9" text-anchor="middle">C</text></g></svg>`,
          slownie: "Pole równoległoboku to iloczyn dwóch sąsiednich boków i sinusa kąta między nimi. Pole trójkąta jest połową takiego iloczynu.",
          tex: "P=ab\\sin\\alpha\\qquad P=\\frac{1}{2}ab\\sin\\gamma",
          litery: "Pierwszy wzór: równoległobok, $\\alpha$ – kąt między bokami $a$ i $b$. Drugi: trójkąt, $\\gamma$ – kąt między bokami $a$ i $b$.",
          przyklad: "Trójkąt o bokach $6$ i $10$ i kącie $150^\\circ$ między nimi: $P=\\frac{1}{2}\\cdot6\\cdot10\\cdot\\sin150^\\circ=30\\cdot\\frac{1}{2}=15$.",
          uwaga: "Kąt musi leżeć między danymi bokami. Dla kąta rozwartego korzystamy z $\\sin(180^\\circ-\\alpha)=\\sin\\alpha$.",
        },
        {
          nazwa: "Trójkąt równoboczny",
          rysunek: `<svg viewBox="0 0 240 193"><g transform="translate(-30 13.9)"><path class="w" d="M60 150L240 150L150 -5.9Z"/><path class="l" d="M60 150L240 150L150 -5.9Z"/><path class="a" d="M150 -5.9L150 150"/><path class="l" d="M142 150L142 142L150 142"/><path class="l" d="M105 154.5L105 145.5"/><path class="l" d="M198.9 69.8L191.1 74.3"/><path class="l" d="M108.9 74.3L101.1 69.8"/><text class="t" x="170" y="169" text-anchor="middle">a</text><text class="ta" x="161" y="77.1" text-anchor="middle">h</text><text class="t" x="93.8" y="70.7" text-anchor="middle">a</text><text class="tm" x="84" y="147" text-anchor="middle">60°</text><text class="tm" x="216" y="147" text-anchor="middle">60°</text></g></svg>`,
          slownie: "Wysokość trójkąta równobocznego dzieli go na dwa trójkąty $30^\\circ$–$60^\\circ$–$90^\\circ$. Stąd wzory na wysokość i pole.",
          tex: "h=\\frac{a\\sqrt{3}}{2}\\qquad P=\\frac{a^2\\sqrt{3}}{4}",
          litery: "$a$ – bok trójkąta, $h$ – jego wysokość.",
          przyklad: "Dla $a=6$: $h=3\\sqrt{3}$ i $P=\\frac{36\\sqrt{3}}{4}=9\\sqrt{3}$.",
          uwaga: "W liczniku wzoru na pole jest $a^2$, a nie $a$.",
        },
        {
          nazwa: "Figury złożone",
          slownie: "Figurę złożoną rozetnij na proste części (prostokąty, trójkąty) i dodaj ich pola albo odejmij pole wyciętej części od pola większej figury. Figury przystające mają równe pola.",
          przyklad: "Trapez prostokątny o podstawach $7$, $3$ i wysokości $4$: prostokąt $3\\times4$ ma pole $12$, a trójkąt o podstawie $4$ i wysokości $4$ ma pole $8$. Razem $20$.",
        },
        {
          nazwa: "Wysokość poza trójkątem",
          rysunek: `<svg viewBox="0 0 240 200"><g transform="translate(14.8 11.5)"><path class="w" d="M127.5 150L196.5 150L70 12Z"/><path class="l" d="M127.5 150L196.5 150L70 12Z"/><path class="p" d="M70 150L127.5 150"/><path class="a" d="M70 12L70 150"/><path class="l" d="M78 150L78 142L70 142"/><text class="t" x="162" y="168" text-anchor="middle">6</text><text class="tm" x="98.8" y="167" text-anchor="middle">5</text><text class="ta" x="48" y="86" text-anchor="end">h = 12</text><text class="t" x="84" y="92.2" text-anchor="middle">13</text><text class="tm" x="129.5" y="179" text-anchor="middle">A</text><text class="tm" x="206.3" y="160.9" text-anchor="middle">B</text><text class="tm" x="63.3" y="6" text-anchor="middle">C</text><text class="tm" x="60" y="158" text-anchor="middle">D</text></g></svg>`,
          slownie: "Gdy kąt przy końcu podstawy jest rozwarty, spodek wysokości leży na przedłużeniu podstawy, poza trójkątem. Wzór $P=\\frac{1}{2}ah$ nadal działa: $a$ to długość podstawy, a $h$ – odległość trzeciego wierzchołka od prostej zawierającej tę podstawę.",
          tex: "P=\\frac{1}{2}\\cdot|AB|\\cdot|CD|",
          litery: "$AB$ – podstawa, $D$ – spodek wysokości $CD$ na prostej $AB$ (leży poza odcinkiem $AB$), $h=|CD|$.",
          przyklad: "Dla $|AB|=6$, $|AD|=5$, $|AC|=13$: z twierdzenia Pitagorasa $h=\\sqrt{13^2-5^2}=12$, więc $P=\\frac{1}{2}\\cdot6\\cdot12=36$.",
          uwaga: "Podstawą jest $AB$ (długość $6$), a nie $BD$ (długość $11$).",
        },
        {
          nazwa: "Sześciokąt foremny",
          slownie: "Sześciokąt foremny ma wszystkie boki i kąty równe. Dzielą go przekątne wychodzące ze środka na sześć trójkątów równobocznych o boku $a$. Jego pole to sześć pól takiego trójkąta.",
          tex: "P=6\\cdot\\frac{a^2\\sqrt{3}}{4}\\qquad P=\\frac{3a^2\\sqrt{3}}{2}",
          litery: "$a$ – bok sześciokąta foremnego. Oba wzory to ta sama liczba, zapisana na dwa sposoby.",
          przyklad: "Dla $a=2$ jeden trójkąt ma pole $\\sqrt{3}$, więc $P=6\\sqrt{3}$. Ze wzoru: $\\frac{3\\cdot4\\cdot\\sqrt{3}}{2}=6\\sqrt{3}$.",
          uwaga: "Promień okręgu opisanego na sześciokącie foremnym jest równy jego bokowi.",
        },
      ],
      jak: [
        "Sprawdź, co jest dane: podstawa i wysokość, przekątne, czy dwa boki i kąt między nimi.",
        "Dobierz wzór: z wysokością – $\\frac{1}{2}ah$; z kątem – $\\frac{1}{2}ab\\sin\\gamma$.",
        "Dla kąta rozwartego zamień sinus na sinus kąta ostrego: $\\sin\\alpha=\\sin(180^\\circ-\\alpha)$.",
        "Podstaw dane, oblicz i sprawdź, czy wynik jest sensowny (np. pole trójkąta jest mniejsze od pola prostokąta o tych samych bokach).",
      ],
      zadania: [
        {
          nr: "16",
          tresc: "Równoległobok ma boki długości $6$ cm i $10$ cm, a kąt między nimi ma miarę $30^\\circ$. Pole tego równoległoboku jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30\\ \\text{cm}^2$", "$60\\ \\text{cm}^2$", "$15\\ \\text{cm}^2$", "$30\\sqrt{3}\\ \\text{cm}^2$"],
          poprawna: 0,
        },
        {
          nr: "17",
          tresc: "Trójkąt ma boki długości $8$ i $9$, a kąt między nimi ma miarę $135^\\circ$. Pole tego trójkąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$18\\sqrt{3}$", "$36\\sqrt{2}$", "$18\\sqrt{2}$", "$-18\\sqrt{2}$"],
          poprawna: 2,
        },
        {
          nr: "18",
          tresc: "Romb ma przekątne długości $10$ i $14$. Pole tego rombu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$140$", "$70$", "$24$", "$35$"],
          poprawna: 1,
        },
        {
          nr: "19",
          tresc: "Wysokość trójkąta równobocznego ma długość $3\\sqrt{3}$. Pole tego trójkąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$9\\sqrt{3}$", "$18\\sqrt{3}$", "$\\frac{27\\sqrt{3}}{4}$", "$\\frac{9\\sqrt{3}}{2}$"],
          poprawna: 0,
        },
        {
          nr: "20",
          tresc: "Trapez ma podstawy długości $9$ i $5$ oraz wysokość $6$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Pole tego trapezu jest równe $42$.", litery: "PF", poprawna: 0 },
            { tekst: "Pole tego trapezu jest równe $54$.", litery: "PF", poprawna: 1 },
            { tekst: "Trapez o podstawach $9$ i $5$ oraz wysokości $3$ ma pole $21$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "21",
          tresc: "Przekątna prostokąta ma długość $10$ i tworzy z dłuższym bokiem kąt $30^\\circ$. Pole tego prostokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$25$", "$50$", "$\\frac{25\\sqrt{3}}{2}$", "$25\\sqrt{3}$"],
          poprawna: 3,
        },
        {
          nr: "22",
          tresc: "W trójkącie $ABC$ kąt przy wierzchołku $A$ jest rozwarty. Wysokość $CD$ opuszczona na prostą $AB$ ma spodek $D$ leżący na przedłużeniu boku $BA$ za punktem $A$. Wiadomo, że $|AB| = 6$, $|AD| = 5$ i $|AC| = 13$. Pole trójkąta $ABC$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$36$", "$66$", "$39$", "$72$"],
          poprawna: 0,
        },
        {
          nr: "23",
          tresc: "Boki równoległoboku mają długości $10$ i $6$. Wysokość opuszczona na krótszy bok ma długość $8$. Wysokość opuszczona na dłuższy bok jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$4{,}8$", "$9{,}6$", "$6$", "$\\frac{10}{3}$"],
          poprawna: 0,
        },
        {
          nr: "24",
          tresc: "Deltoid ma przekątne długości $8$ i $12$. Pole tego deltoidu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$96$", "$48$", "$20$", "$24$"],
          poprawna: 1,
        },
        {
          nr: "25",
          tresc: "Sześciokąt foremny ma bok długości $4$. Pole tego sześciokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$24\\sqrt{3}$", "$48\\sqrt{3}$", "$16\\sqrt{3}$", "$96\\sqrt{3}$"],
          poprawna: 0,
        },
        {
          nr: "26",
          tresc: "Przekątna kwadratu ma długość $6$. Pole tego kwadratu jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$36$", "$18$", "$12$", "$18\\sqrt{2}$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "27",
          punkty: 2,
          tresc: "Ramiona trójkąta równoramiennego mają długość $8$, a kąt między nimi ma miarę $120^\\circ$. Oblicz pole tego trójkąta. **Zapisz obliczenia.**",
          rozwiazanie: "Pole trójkąta o bokach $a$, $b$ i kącie $\\gamma$ między nimi to $P = \\frac{1}{2}ab\\sin\\gamma$.\n\nZ wzorów redukcyjnych: $\\sin 120^\\circ = \\sin(180^\\circ - 60^\\circ) = \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$.\n\n$P = \\frac{1}{2}\\cdot 8\\cdot 8\\cdot\\frac{\\sqrt{3}}{2} = 16\\sqrt{3}$.\n\nOdpowiedź: $16\\sqrt{3}$.",
        },
        {
          nr: "28",
          punkty: 3,
          tresc: "Trapez równoramienny ma podstawy długości $12$ i $6$ oraz kąt ostry o mierze $60^\\circ$. Oblicz pole tego trapezu. **Zapisz obliczenia.**",
          rozwiazanie: "Poprowadź wysokości z końców krótszej podstawy. Odcinki dłuższej podstawy odcięte przez te wysokości po bokach mają długość $\\frac{12 - 6}{2} = 3$.\n\nW powstałym trójkącie prostokątnym kąt ostry ma miarę $60^\\circ$, a przyprostokątna przyległa ma długość $3$, więc wysokość trapezu to $h = 3\\cdot\\operatorname{tg}60^\\circ = 3\\sqrt{3}$.\n\nPole trapezu: $P = \\frac{12 + 6}{2}\\cdot 3\\sqrt{3} = 9\\cdot 3\\sqrt{3} = 27\\sqrt{3}$.\n\nOdpowiedź: $27\\sqrt{3}$.",
        },
        {
          nr: "29",
          punkty: 2,
          tresc: "Do boku prostokąta o długości $8$ (drugi bok ma długość $5$) doklejono z zewnątrz trójkąt równoramienny o podstawie $8$ i ramionach długości $5$. Oblicz pole powstałego pięciokąta. **Zapisz obliczenia.**",
          rozwiazanie: "Pole prostokąta: $8\\cdot 5 = 40$.\n\nWysokość trójkąta równoramiennego dzieli podstawę na dwie części po $4$. Z twierdzenia Pitagorasa: $h = \\sqrt{5^2 - 4^2} = \\sqrt{9} = 3$.\n\nPole trójkąta: $\\frac{1}{2}\\cdot 8\\cdot 3 = 12$.\n\nPole pięciokąta: $40 + 12 = 52$.\n\nOdpowiedź: $52$.",
        },
        {
          nr: "30",
          punkty: 3,
          tresc: "W równoległoboku $ABCD$ dane są $|AB| = 12$, $|AD| = 7$ oraz $\\angle DAB = 45^\\circ$. Oblicz pole tego równoległoboku i długość wysokości opuszczonej na bok $AB$. **Zapisz obliczenia.**",
          rozwiazanie: "Pole równoległoboku o sąsiednich bokach $a$, $b$ i kącie $\\alpha$ między nimi: $P = ab\\sin\\alpha$.\n\n$P = 12\\cdot 7\\cdot\\sin 45^\\circ = 84\\cdot\\frac{\\sqrt{2}}{2} = 42\\sqrt{2}$.\n\nPole to też podstawa razy wysokość: $P = |AB|\\cdot h$, więc $h = \\frac{42\\sqrt{2}}{12} = \\frac{7\\sqrt{2}}{2}$.\n\nSprawdzenie: wysokość to $|AD|\\cdot\\sin 45^\\circ = 7\\cdot\\frac{\\sqrt{2}}{2}$ – ten sam wynik.\n\nOdpowiedź: $P = 42\\sqrt{2}$, $h = \\frac{7\\sqrt{2}}{2}$.",
        },
      ],
      generatory: [
        {
          id: "pole-czworokata",
          nazwa: "Pole czworokąta",
          opis: "Oblicz pole równoległoboku, rombu albo trapezu (z wysokością lub z ramieniem i kątem).",
          generuj(r) {
            const rodzaj = r.int(0, 3);
            if (rodzaj === 0 || rodzaj === 1) {
              const a = r.int(3, 12);
              const b = rodzaj === 0 ? r.int(2, 10) : a;
              const kat = r.pick([30, 45, 60, 120, 135, 150]);
              const s = SIN_S[ostry(kat)];
              const w = q(a * b, 2);
              const o = odp(w, s);
              const opis = rodzaj === 0
                ? `Równoległobok ma boki długości $${a}$ i $${b}$, a kąt między nimi ma miarę $${kat}^\\circ$.`
                : `Romb ma bok długości $${a}$ i kąt o mierze $${kat}^\\circ$.`;
              return {
                tresc: `${opis} Oblicz pole tej figury.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  rodzaj === 0
                    ? "Pole równoległoboku o bokach $a$ i $b$ i kącie $\\alpha$ między nimi: $P = ab\\sin\\alpha$."
                    : "Romb jest równoległobokiem o równych bokach, więc $P = a^2\\sin\\alpha$.",
                  `${krokSin(kat)}.`,
                  `$P = ${rodzaj === 0 ? `${a}\\cdot ${b}` : `${a}^2`}\\cdot ${SIN_TEX[ostry(kat)]} = ${kpier(w, s)}$.`,
                ],
              };
            }
            if (rodzaj === 2) {
              const a = r.int(4, 14), b = r.int(2, a - 1), h = r.int(2, 9);
              const w = q((a + b) * h, 2);
              return {
                tresc: `Podstawy trapezu mają długości $${a}$ i $${b}$, a jego wysokość ma długość $${h}$. Oblicz pole tego trapezu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { w },
                wynik: `$P = ${w.tex()}$`,
                rozwiazanie: [
                  "Pole trapezu: $P = \\frac{a + b}{2}\\cdot h$.",
                  `$P = \\frac{${a} + ${b}}{2}\\cdot ${h} = ${w.tex()}$.`,
                ],
              };
            }
            let a, b, c, kat;
            do {   // rzut ramienia na dłuższą podstawę mieści się w różnicy podstaw (trapez nie „wystaje”)
              a = r.int(5, 14); b = r.int(2, a - 1); c = r.int(2, 12);
              kat = r.pick([30, 45, 60]);
            } while (c * Math.cos((kat * Math.PI) / 180) > a - b);
            const s = SIN_S[kat];
            const w = q((a + b) * c, 4);
            const o = odp(w, s);
            const h = kpier(q(c, 2), s);
            return {
              tresc: `Podstawy trapezu mają długości $${a}$ i $${b}$, a jedno z ramion ma długość $${c}$ i tworzy z dłuższą podstawą kąt ostry o mierze $${kat}^\\circ$. Oblicz pole tego trapezu.${o.dopisek}`,
              pola: o.pola,
              odpowiedz: { w },
              wynik: o.wynik,
              rozwiazanie: [
                `Ramię, wysokość i odcinek podstawy tworzą trójkąt prostokątny, więc wysokość to $h = ${c}\\sin ${kat}^\\circ = ${c}\\cdot ${SIN_TEX[kat]} = ${h}$.`,
                `Pole trapezu: $P = \\frac{${a} + ${b}}{2}\\cdot h = \\frac{${a + b}}{2}\\cdot ${h} = ${kpier(w, s)}$.`,
              ],
            };
          },
        },
        {
          id: "pole-trojkata-wzory",
          nazwa: "Pole trójkąta",
          opis: "Oblicz pole trójkąta z dwóch boków i kąta albo pole (bok) trójkąta równobocznego.",
          generuj(r) {
            const rodzaj = r.int(0, 3);
            if (rodzaj === 0) {
              const a = r.int(3, 14), b = r.int(3, 14);
              const kat = r.pick([30, 45, 60, 120, 135, 150]);
              const s = SIN_S[ostry(kat)];
              const w = q(a * b, 4);
              const o = odp(w, s);
              const [A, B, C] = r.pick(NAZWY);
              return {
                tresc: `W trójkącie $${A}${B}${C}$ dane są $|${A}${C}| = ${a}$, $|${B}${C}| = ${b}$ oraz $\\angle ${A}${C}${B} = ${kat}^\\circ$. Oblicz pole tego trójkąta.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  "Pole trójkąta o bokach $a$, $b$ i kącie $\\gamma$ między nimi: $P = \\frac{1}{2}ab\\sin\\gamma$.",
                  `${krokSin(kat)}.`,
                  `$P = \\frac{1}{2}\\cdot ${a}\\cdot ${b}\\cdot ${SIN_TEX[ostry(kat)]} = ${kpier(w, s)}$.`,
                ],
              };
            }
            if (rodzaj === 1) {
              const a = r.int(2, 12);
              const w = q(a * a, 4);
              const o = odp(w, 3);
              return {
                tresc: `Trójkąt równoboczny ma bok długości $${a}$. Oblicz pole tego trójkąta.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  "Pole trójkąta równobocznego o boku $a$: $P = \\frac{a^2\\sqrt{3}}{4}$.",
                  `$P = \\frac{${a}^2\\sqrt{3}}{4} = \\frac{${a * a}\\sqrt{3}}{4}${`\\frac{${a * a}\\sqrt{3}}{4}` === kpier(w, 3) ? "" : ` = ${kpier(w, 3)}`}$.`,
                ],
              };
            }
            const n = r.int(1, 9);
            if (rodzaj === 2) {
              const w = q(n * n);
              const o = odp(w, 3);
              return {
                tresc: `Wysokość trójkąta równobocznego ma długość $${n === 1 ? "" : n}\\sqrt{3}$. Oblicz pole tego trójkąta.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  `Z wzoru $h = \\frac{a\\sqrt{3}}{2}$ mamy $\\frac{a\\sqrt{3}}{2} = ${n === 1 ? "" : n}\\sqrt{3}$, więc $a = ${2 * n}$.`,
                  `$P = \\frac{a^2\\sqrt{3}}{4} = \\frac{${2 * n}^2\\sqrt{3}}{4} = ${kpier(w, 3)}$.`,
                ],
              };
            }
            return {
              tresc: `Pole trójkąta równobocznego jest równe $${n * n === 1 ? "" : n * n}\\sqrt{3}$. Oblicz długość boku tego trójkąta.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "$a =$" }],
              odpowiedz: { w: q(2 * n) },
              wynik: `$a = ${2 * n}$`,
              rozwiazanie: [
                `Ze wzoru $P = \\frac{a^2\\sqrt{3}}{4}$ mamy $\\frac{a^2\\sqrt{3}}{4} = ${n * n === 1 ? "" : n * n}\\sqrt{3}$.`,
                `Dzielimy przez $\\sqrt{3}$ i mnożymy przez $4$: $a^2 = ${4 * n * n}$.`,
                `Stąd $a = \\sqrt{${4 * n * n}} = ${2 * n}$.`,
              ],
            };
          },
        },
        {
          id: "pole-wielokata",
          nazwa: "Pole z wysokością i przekątnymi",
          opis: "Oblicz pole trójkąta, równoległoboku, rombu, deltoidu, kwadratu, sześciokąta foremnego albo figury złożonej – albo brakującą wysokość lub przekątną.",
          generuj(r) {
            const rodzaj = r.int(0, 8);
            const para = () => { for (;;) { const a = r.int(3, 16), h = r.int(2, 12); if ((a * h) % 2 === 0) return [a, h]; } };
            if (rodzaj === 0 || rodzaj === 1) {
              const [a, h] = para();
              const P = a * h / 2;
              if (rodzaj === 0) {
                return {
                  tresc: `Podstawa trójkąta ma długość $${a}$, a wysokość opuszczona na tę podstawę ma długość $${h}$. Oblicz pole tego trójkąta.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "$P =$" }],
                  odpowiedz: { w: q(P) },
                  wynik: `$P = ${P}$`,
                  rozwiazanie: ["Pole trójkąta: $P = \\frac{1}{2}ah$.", `$P = \\frac{1}{2}\\cdot ${a}\\cdot ${h} = ${P}$.`],
                };
              }
              return {
                tresc: `Pole trójkąta jest równe $${P}$, a jeden z jego boków ma długość $${a}$. Oblicz długość wysokości opuszczonej na ten bok.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$h =$" }],
                odpowiedz: { w: q(h) },
                wynik: `$h = ${h}$`,
                rozwiazanie: [
                  `Z wzoru $P = \\frac{1}{2}ah$ mamy $\\frac{1}{2}\\cdot ${a}\\cdot h = ${P}$.`,
                  `$h = \\frac{2\\cdot ${P}}{${a}} = \\frac{${2 * P}}{${a}} = ${h}$.`,
                ],
              };
            }
            if (rodzaj === 2 || rodzaj === 3) {
              const a = r.int(3, 16), h = r.int(2, 12);
              const P = a * h;
              if (rodzaj === 2) {
                return {
                  tresc: `Bok równoległoboku ma długość $${a}$, a wysokość opuszczona na ten bok ma długość $${h}$. Oblicz pole tego równoległoboku.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "$P =$" }],
                  odpowiedz: { w: q(P) },
                  wynik: `$P = ${P}$`,
                  rozwiazanie: ["Pole równoległoboku: $P = ah$.", `$P = ${a}\\cdot ${h} = ${P}$.`],
                };
              }
              return {
                tresc: `Pole równoległoboku jest równe $${P}$, a jeden z jego boków ma długość $${a}$. Oblicz długość wysokości opuszczonej na ten bok.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$h =$" }],
                odpowiedz: { w: q(h) },
                wynik: `$h = ${h}$`,
                rozwiazanie: [`Z wzoru $P = ah$ mamy $${a}\\cdot h = ${P}$.`, `$h = ${P}:${a} = ${h}$.`],
              };
            }
            if (rodzaj === 4) {
              const e = r.int(3, 16), f = r.int(3, 16);
              const romb = r.chance();
              const P = q(e * f, 2);
              return {
                tresc: romb
                  ? `Przekątne rombu mają długości $${e}$ i $${f}$. Oblicz pole tego rombu.`
                  : `Przekątne deltoidu mają długości $${e}$ i $${f}$ i są prostopadłe. Oblicz pole tego deltoidu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { w: P },
                wynik: `$P = ${P.tex()}$`,
                rozwiazanie: [
                  `Pole ${romb ? "rombu" : "deltoidu"} to połowa iloczynu przekątnych: $P = \\frac{1}{2}ef$.`,
                  `$P = \\frac{1}{2}\\cdot ${e}\\cdot ${f} = ${P.tex()}$.`,
                ],
              };
            }
            if (rodzaj === 5) {
              const [e, f] = para();
              const P = e * f / 2;
              return {
                tresc: `Pole rombu jest równe $${P}$, a jedna z jego przekątnych ma długość $${e}$. Oblicz długość drugiej przekątnej.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Druga przekątna" }],
                odpowiedz: { w: q(f) },
                wynik: `$${f}$`,
                rozwiazanie: [
                  `Z wzoru $P = \\frac{1}{2}ef$ mamy $\\frac{1}{2}\\cdot ${e}\\cdot f = ${P}$.`,
                  `$f = \\frac{2\\cdot ${P}}{${e}} = \\frac{${2 * P}}{${e}} = ${f}$.`,
                ],
              };
            }
            if (rodzaj === 6) {
              const a = r.int(2, 10);
              const w = q(3 * a * a, 2);
              const o = odp(w, 3);
              return {
                tresc: `Sześciokąt foremny ma bok długości $${a}$. Oblicz pole tego sześciokąta.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  "Sześciokąt foremny składa się z sześciu trójkątów równobocznych o boku $a$: $P = 6\\cdot\\frac{a^2\\sqrt{3}}{4} = \\frac{3a^2\\sqrt{3}}{2}$.",
                  `$P = \\frac{3\\cdot ${a}^2\\sqrt{3}}{2} = \\frac{${3 * a * a}\\sqrt{3}}{2}${`\\frac{${3 * a * a}\\sqrt{3}}{2}` === kpier(w, 3) ? "" : ` = ${kpier(w, 3)}`}$.`,
                ],
              };
            }
            if (rodzaj === 7) {
              const d = r.int(2, 16);
              const P = q(d * d, 2);
              return {
                tresc: `Przekątna kwadratu ma długość $${d}$. Oblicz pole tego kwadratu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$P =$" }],
                odpowiedz: { w: P },
                wynik: `$P = ${P.tex()}$`,
                rozwiazanie: [
                  "Kwadrat jest rombem, więc jego pole to połowa iloczynu przekątnych (obie mają długość $d$): $P = \\frac{1}{2}d^2$.",
                  `$P = \\frac{1}{2}\\cdot ${d}^2 = ${P.tex()}$.`,
                ],
              };
            }
            const a = r.int(6, 14), b = r.int(5, 12), m = r.int(2, a - 1), n = r.int(2, b - 1);
            const P = q(2 * a * b - m * n, 2);
            return {
              tresc: `Z prostokąta o bokach $${a}$ i $${b}$ odcięto narożnik: trójkąt prostokątny, którego przyprostokątne o długościach $${m}$ i $${n}$ leżą na bokach prostokąta. Oblicz pole powstałego pięciokąta.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Pole pięciokąta" }],
              odpowiedz: { w: P },
              wynik: `$${P.tex()}$`,
              rozwiazanie: [
                `Pole prostokąta: $${a}\\cdot ${b} = ${a * b}$. Pole odciętego trójkąta: $\\frac{1}{2}\\cdot ${m}\\cdot ${n} = ${q(m * n, 2).tex()}$.`,
                `Pole pięciokąta to różnica: $${a * b} - ${q(m * n, 2).tex()} = ${P.tex()}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 7.6
    {
      id: "pole-trojkata-2",
      nazwa: "Pole trójkąta, cz. 2",
      sciaga: [
        {
          nazwa: "Wzór Herona",
          rysunek: `<svg viewBox="0 0 240 210"><g transform="translate(-18.3 29.7)"><path class="w" d="M232 152L115 -4L50 152Z"/><path class="l" d="M232 152L115 -4L50 152Z"/><text class="t" x="54.4" y="67.3" text-anchor="middle">a = 13</text><text class="t" x="141" y="170" text-anchor="middle">b = 14</text><text class="t" x="196.7" y="61.6" text-anchor="middle">c = 15</text><text class="tm" x="242.6" y="161.5" text-anchor="middle">A</text><text class="tm" x="113" y="-11.9" text-anchor="middle">B</text><text class="tm" x="39.9" y="162.4" text-anchor="middle">C</text></g></svg>`,
          slownie: "Pole trójkąta można obliczyć, znając tylko jego trzy boki. Najpierw liczymy połowę obwodu $p$, potem podstawiamy do wzoru.",
          tex: "P=\\sqrt{p(p-a)(p-b)(p-c)}\\qquad p=\\frac{a+b+c}{2}",
          litery: "$a$, $b$, $c$ – boki trójkąta, $p$ – połowa jego obwodu.",
          przyklad: "Dla boków $13$, $14$, $15$: $p=21$, więc $P=\\sqrt{21\\cdot8\\cdot7\\cdot6}=\\sqrt{7056}=84$.",
          uwaga: "$p$ to połowa obwodu, nie cały obwód. Od $p$ odejmujesz po kolei każdy bok.",
        },
        {
          nazwa: "Okrąg wpisany",
          rysunek: `<svg viewBox="0 0 264 132"><g transform="translate(-12.1 -9)"><path class="w" d="M268 112L40 17L40 112Z"/><path class="l" d="M268 112L40 17L40 112Z"/><circle class="a" cx="78" cy="74" r="38"/><path class="p" d="M78 74L78 112"/><path class="p" d="M78 74L40 74"/><path class="p" d="M78 74L92.6 38.9"/><circle class="k" cx="78" cy="74" r="3"/><text class="ta" x="85" y="91" text-anchor="middle">r</text><text class="t" x="182" y="131" text-anchor="middle">12</text><text class="t" x="28" y="69.5" text-anchor="end">5</text><text class="t" x="168" y="57.5" text-anchor="middle">13</text></g></svg>`,
          slownie: "Środek okręgu wpisanego łączymy z wierzchołkami i dostajemy trzy trójkąty o wysokości $r$. Ich pola dają razem pole całego trójkąta.",
          tex: "P=pr\\qquad r=\\frac{P}{p}",
          litery: "$p$ – połowa obwodu trójkąta, $r$ – promień okręgu wpisanego.",
          przyklad: "Trójkąt o bokach $5$, $12$, $13$ ma pole $30$ i $p=15$, więc $r=\\frac{30}{15}=2$.",
          uwaga: "We wzorze występuje połowa obwodu $p$, a nie obwód.",
        },
        {
          nazwa: "Okrąg opisany",
          slownie: "Promień okręgu opisanego na trójkącie (przechodzącego przez jego wierzchołki) obliczysz z iloczynu boków i pola.",
          tex: "P=\\frac{abc}{4R}\\qquad R=\\frac{abc}{4P}",
          litery: "$a$, $b$, $c$ – boki trójkąta, $P$ – jego pole, $R$ – promień okręgu opisanego.",
          przyklad: "Dla boków $5$, $12$, $13$ i pola $30$: $R=\\frac{5\\cdot12\\cdot13}{4\\cdot30}=\\frac{780}{120}=\\frac{13}{2}$.",
          uwaga: "Nie myl $R$ (okrąg opisany) z $r$ (okrąg wpisany): zawsze $R>r$.",
        },
        {
          nazwa: "Wysokości trójkąta",
          slownie: "Pole trójkąta można zapisać na trzy sposoby, wybierając różne boki za podstawę. Z równości pól wyliczysz brakującą wysokość.",
          tex: "P=\\frac{1}{2}ah_a=\\frac{1}{2}bh_b=\\frac{1}{2}ch_c",
          litery: "$h_a$ – wysokość opuszczona na bok $a$, $h_b$ – na bok $b$, $h_c$ – na bok $c$.",
          przyklad: "Trójkąt o bokach $13$, $14$, $15$ ma pole $84$. Wysokość na bok $14$: $h=\\frac{2\\cdot84}{14}=12$.",
          uwaga: "Do dłuższego boku opuszczona jest krótsza wysokość.",
        },
        {
          nazwa: "Który wzór wybrać",
          slownie: "Wysokość i podstawa: $\\frac{1}{2}ah$. Dwa boki i kąt między nimi: $\\frac{1}{2}ab\\sin\\gamma$. Trzy boki: wzór Herona. Znane $r$ albo $R$ razem z bokami: wzory $P=pr$ i $P=\\frac{abc}{4R}$.",
          przyklad: "Dane: boki $5$, $5$, $6$ – nie ma wysokości ani kąta, więc użyj wzoru Herona: $p=8$, $P=\\sqrt{8\\cdot3\\cdot3\\cdot2}=12$.",
        },
      ],
      jak: [
        "Wypisz dane (boki, kąt, promień) i wybierz wzór na pole.",
        "Policz połowę obwodu $p$ i podstaw do wzoru Herona; pole zostaw w postaci pierwiastka, który da się obliczyć.",
        "Promień okręgu wpisanego: $r=\\frac{P}{p}$. Promień okręgu opisanego: $R=\\frac{abc}{4P}$.",
        "Sprawdź wynik: $R$ jest zawsze większy od $r$, a pole mniejsze od pola prostokąta o dwóch najdłuższych bokach.",
      ],
      zadania: [
        {
          nr: "31",
          tresc: "Trójkąt równoramienny ma podstawę długości $10$ i ramiona długości $13$. Pole tego trójkąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$60$", "$30$", "$120$", "$65$"],
          poprawna: 0,
        },
        {
          nr: "32",
          tresc: "W trójkącie prostokątnym przyprostokątne mają długości $5$ i $12$. Promień okręgu wpisanego w ten trójkąt jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{13}{2}$", "$1$", "$\\frac{30}{13}$", "$2$"],
          poprawna: 3,
        },
        {
          nr: "33",
          tresc: "Trójkąt o bokach $13$, $14$, $15$ ma pole $84$. Promień okręgu opisanego na tym trójkącie jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$\\frac{65}{8}$", "$\\frac{15}{2}$", "$\\frac{65}{4}$"],
          poprawna: 1,
        },
        {
          nr: "34",
          tresc: "Trójkąt ma boki długości $4$, $13$ i $15$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Połowa obwodu tego trójkąta jest równa $16$.", litery: "PF", poprawna: 0 },
            { tekst: "Pole tego trójkąta jest równe $24$.", litery: "PF", poprawna: 0 },
            { tekst: "Wysokość opuszczona na bok długości $13$ jest równa $4$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "35",
          tresc: "W trójkącie bok ma długość $12$, a wysokość opuszczona na ten bok ma długość $6$. Wysokość opuszczona na bok długości $8$ ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$12$", "$9$", "$\\frac{9}{2}$"],
          poprawna: 2,
        },
        {
          nr: "36",
          tresc: "Pole trójkąta jest równe $30$, a jego obwód też jest równy $30$. Promień okręgu wpisanego w ten trójkąt jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$4$", "$15$", "$2$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "37",
          punkty: 3,
          tresc: "Boki trójkąta mają długości $17$, $25$ i $28$. Oblicz pole tego trójkąta oraz promień okręgu wpisanego w ten trójkąt. **Zapisz obliczenia.**",
          rozwiazanie: "Połowa obwodu: $p = \\frac{17 + 25 + 28}{2} = 35$.\n\nWzór Herona: $P = \\sqrt{35\\cdot 18\\cdot 10\\cdot 7} = \\sqrt{44100} = 210$.\n\nZ wzoru $P = pr$: $r = \\frac{P}{p} = \\frac{210}{35} = 6$.\n\nOdpowiedź: $P = 210$, $r = 6$.",
        },
        {
          nr: "38",
          punkty: 3,
          tresc: "Trójkąt równoramienny ma podstawę długości $6$ i ramiona długości $5$. Oblicz promień okręgu wpisanego w ten trójkąt i promień okręgu opisanego na tym trójkącie. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokość poprowadzona do podstawy dzieli ją na odcinki długości $3$, więc $h = \\sqrt{5^2 - 3^2} = 4$.\n\nPole: $P = \\frac{1}{2}\\cdot 6\\cdot 4 = 12$. Połowa obwodu: $p = \\frac{5 + 5 + 6}{2} = 8$.\n\nPromień okręgu wpisanego: $r = \\frac{P}{p} = \\frac{12}{8} = \\frac{3}{2}$.\n\nPromień okręgu opisanego: $R = \\frac{abc}{4P} = \\frac{5\\cdot 5\\cdot 6}{4\\cdot 12} = \\frac{150}{48} = \\frac{25}{8}$.\n\nOdpowiedź: $r = \\frac{3}{2}$, $R = \\frac{25}{8}$.",
        },
      ],
      generatory: [
        {
          id: "heron-pole",
          nazwa: "Wzór Herona",
          opis: "Oblicz pole trójkąta, gdy znasz jego trzy boki (wzór Herona).",
          generuj(r) {
            const { a, b, c, p, kwadrat, pole } = losujTrojkat(r);
            const [A, B, C] = r.pick(NAZWY);
            return {
              tresc: `Boki trójkąta $${A}${B}${C}$ mają długości $|${A}${B}| = ${a}$, $|${B}${C}| = ${b}$ i $|${A}${C}| = ${c}$. Oblicz pole tego trójkąta.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "$P =$" }],
              odpowiedz: { w: q(pole) },
              wynik: `$P = ${pole}$`,
              rozwiazanie: [
                `Połowa obwodu: $p = \\frac{${a} + ${b} + ${c}}{2} = ${p}$.`,
                `Wzór Herona: $P = \\sqrt{p(p - a)(p - b)(p - c)} = \\sqrt{${p}\\cdot ${p - a}\\cdot ${p - b}\\cdot ${p - c}}$.`,
                `$P = \\sqrt{${kwadrat}} = ${pole}$.`,
              ],
            };
          },
        },
        {
          id: "heron-promien",
          nazwa: "Promień okręgu",
          opis: "Oblicz promień okręgu wpisanego w trójkąt albo opisanego na trójkącie, gdy znasz jego boki.",
          generuj(r) {
            for (;;) {
              const { a, b, c, p, kwadrat, pole } = losujTrojkat(r);
              const wpisany = r.chance();
              const podanePole = r.chance();
              const v = wpisany ? q(pole, p) : q(a * b * c, 4 * pole);
              if (!ladna(v)) continue;
              const rozwiazanie = [];
              if (!podanePole) {
                rozwiazanie.push(
                  `Połowa obwodu: $p = \\frac{${a} + ${b} + ${c}}{2} = ${p}$.`,
                  `Pole ze wzoru Herona: $P = \\sqrt{${p}\\cdot ${p - a}\\cdot ${p - b}\\cdot ${p - c}} = \\sqrt{${kwadrat}} = ${pole}$.`,
                );
              } else if (wpisany) {
                rozwiazanie.push(`Połowa obwodu: $p = \\frac{${a} + ${b} + ${c}}{2} = ${p}$.`);
              }
              rozwiazanie.push(wpisany
                ? `Z wzoru $P = pr$: $r = \\frac{P}{p} = \\frac{${pole}}{${p}} = ${v.tex()}$.`
                : `Ze wzoru $P = \\frac{abc}{4R}$: $R = \\frac{abc}{4P} = \\frac{${a}\\cdot ${b}\\cdot ${c}}{4\\cdot ${pole}} = \\frac{${a * b * c}}{${4 * pole}} = ${v.tex()}$.`);
              const lit = wpisany ? "r" : "R";
              return {
                tresc: `Trójkąt ma boki długości $${a}$, $${b}$ i $${c}$${podanePole ? ` oraz pole $${pole}$` : ""}. Oblicz promień okręgu ${wpisany ? "wpisanego w ten trójkąt" : "opisanego na tym trójkącie"}.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `$${lit} =$` }],
                odpowiedz: { w: v },
                wynik: `$${lit} = ${v.tex()}$`,
                rozwiazanie,
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 7.7
    {
      id: "pola-podobnych",
      nazwa: "Pola trójkątów podobnych",
      sciaga: [
        {
          nazwa: "Skala podobieństwa",
          rysunek: `<svg viewBox="0 0 274 153"><g transform="translate(-8 -0.2)"><path class="w" d="M16 124L104 124L51.2 58Z"/><path class="l" d="M16 124L104 124L51.2 58Z"/><path class="w" d="M142 124L274 124L194.8 25Z"/><path class="l" d="M142 124L274 124L194.8 25Z"/><path class="a" d="M32 124A16 16 0 0 0 23.5 109.9"/><path class="a" d="M158 124A16 16 0 0 0 149.5 109.9"/><path class="a" d="M91 124A13 13 0 0 1 95.9 113.8"/><path class="a" d="M87 124A17 17 0 0 1 93.4 110.7"/><path class="a" d="M261 124A13 13 0 0 1 265.9 113.8"/><path class="a" d="M257 124A17 17 0 0 1 263.4 110.7"/><text class="t" x="60" y="143" text-anchor="middle">a = 4</text><text class="t" x="208" y="143" text-anchor="middle">a′ = 6</text><text class="tm" x="190" y="18" text-anchor="middle">k = a′ : a = 6 : 4 = 3/2</text></g></svg>`,
          slownie: "Figury podobne mają równe odpowiednie kąty, a odpowiednie odcinki (boki, wysokości, obwody) są w tym samym stosunku. Ten stosunek nazywamy skalą podobieństwa.",
          tex: "k=\\frac{a'}{a}",
          litery: "$a$ – bok figury wyjściowej, $a'$ – odpowiedni bok figury podobnej, $k$ – skala. Dla $k>1$ figura jest powiększona.",
          przyklad: "Boki $4$ i $6$ są odpowiednie, więc skala drugiego trójkąta do pierwszego to $k=\\frac{6}{4}=\\frac{3}{2}$.",
          uwaga: "Porównuj odpowiednie boki, czyli leżące naprzeciw równych kątów.",
        },
        {
          nazwa: "Stosunek pól",
          slownie: "Jeśli figury są podobne w skali $k$, to ich obwody mają się do siebie jak $k$, a pola jak $k^2$.",
          tex: "\\frac{L'}{L}=k\\qquad\\frac{P'}{P}=k^2",
          litery: "$L$, $P$ – obwód i pole figury wyjściowej, $L'$, $P'$ – obwód i pole figury podobnej.",
          przyklad: "Dla $k=3$ pole jest $9$ razy większe. Dla $k=\\frac{1}{2}$ pole trójkąta o polu $12$ zmniejsza się do $12\\cdot\\frac{1}{4}=3$. To samo dla każdych figur podobnych: koła o promieniach $2$ i $6$ mają pola $4\\pi$ i $36\\pi$, czyli $k=3$ i $9$ razy większe pole.",
          uwaga: "Pole zmienia się $k^2$ razy, a nie $k$ razy.",
        },
        {
          nazwa: "Skala z pól",
          slownie: "Gdy znasz pola dwóch figur podobnych, skalę podobieństwa dostaniesz, dzieląc pole przez pole i wyciągając pierwiastek z wyniku (z ilorazu).",
          tex: "k=\\sqrt{\\frac{P'}{P}}",
          przyklad: "Pola trójkątów podobnych wynoszą $18$ i $32$: $\\frac{32}{18}=\\frac{16}{9}$, więc $k=\\frac{4}{3}$.",
          uwaga: "Pierwiastek trzeba wyciągnąć dla ilorazu pól, a nie dla każdego pola osobno.",
        },
        {
          nazwa: "Skąd wiemy, że trójkąty są podobne",
          rysunek: `<svg viewBox="0 0 285 195"><g transform="translate(-7.6 26.6)"><path class="w" d="M82.8 66.8L126 -1.2L190.8 66.8Z"/><path class="l" d="M30 150L126 -1.2L270 150Z"/><path class="a" d="M82.8 66.8L190.8 66.8"/><path class="l" d="M133.8 71.8L139.8 66.8L133.8 61.8"/><path class="l" d="M147 155L153 150L147 145"/><text class="tm" x="19.1" y="158.9" text-anchor="middle">A</text><text class="tm" x="124.1" y="-9.1" text-anchor="middle">B</text><text class="tm" x="281.2" y="158.4" text-anchor="middle">C</text><text class="tm" x="69.8" y="72.8" text-anchor="middle">D</text><text class="tm" x="203.8" y="72.8" text-anchor="middle">E</text></g></svg>`,
          slownie: "Trójkąty są podobne, gdy mają dwa równe kąty, albo proporcjonalne trzy boki, albo proporcjonalne dwa boki i równy kąt między nimi. Prosta równoległa do boku trójkąta odcina trójkąt podobny do danego.",
          przyklad: "Jeśli $D$ leży na boku $AB$, $E$ na boku $BC$ i $DE\\parallel AC$, to trójkąty $DBE$ i $ABC$ są podobne (mają wspólny kąt $B$ i równe kąty odpowiadające).",
          uwaga: "Przekątne trapezu dzielą go na cztery trójkąty. Dwa z nich, oparte na podstawach trapezu, są podobne, a ich skala to stosunek podstaw.",
        },
        {
          nazwa: "Przekątne trapezu i pola czterech trójkątów",
          rysunek: `<svg viewBox="0 0 254 173"><g transform="translate(-14.7 6)"><path class="w" d="M71.1 21L211.5 21L141.3 67.8Z"/><path class="w2" d="M36 138L246.6 138L141.3 67.8Z"/><path class="l" d="M36 138L246.6 138L211.5 21L71.1 21Z"/><path class="a" d="M36 138L211.5 21"/><path class="a" d="M246.6 138L71.1 21"/><circle class="k" cx="141.3" cy="67.8" r="3"/><text class="t" x="141.3" y="157" text-anchor="middle">9</text><text class="t" x="141.3" y="14" text-anchor="middle">6</text><text class="tm" x="157.3" y="72.8" text-anchor="middle">S</text><text class="tm" x="26" y="148.6" text-anchor="middle">A</text><text class="tm" x="257.4" y="147.1" text-anchor="middle">B</text><text class="tm" x="221.5" y="18.3" text-anchor="middle">C</text><text class="tm" x="63.1" y="16" text-anchor="middle">D</text></g></svg>`,
          slownie: "Przekątne trapezu przecinają się w punkcie $S$ i dzielą go na cztery trójkąty. Trójkąty $ABS$ i $CDS$ (oparte na podstawach) są podobne w skali $k=\\frac{|AB|}{|CD|}$, więc ich pola są w stosunku $k^2$. Trójkąty $ASD$ i $BSC$ (oparte na ramionach) mają równe pola, a każde z nich to $k$ razy pole trójkąta $CDS$.",
          tex: "P_{ABS}=k^2P_{CDS}\\qquad P_{ASD}=P_{BSC}=k\\cdot P_{CDS}",
          litery: "$AB$, $CD$ – podstawy trapezu, $k=\\frac{|AB|}{|CD|}$.",
          przyklad: "Dla $|AB|=9$, $|CD|=6$ i $P_{CDS}=24$: $k=\\frac{3}{2}$, więc $P_{ABS}=\\frac{9}{4}\\cdot24=54$, a $P_{ASD}=P_{BSC}=\\frac{3}{2}\\cdot24=36$.",
          uwaga: "Pole trapezu to suma czterech pól: $P_{CDS}\\cdot(1+k)^2$. Nie dodawaj tylko dwóch trójkątów podobnych.",
        },
      ],
      jak: [
        "Uzasadnij podobieństwo (równe kąty) i wskaż odpowiednie boki.",
        "Oblicz skalę $k$ z pary odpowiednich boków (albo obwodów, albo wysokości).",
        "Pole przemnóż przez $k^2$; gdy znasz pola, skalę dostaniesz jako $\\sqrt{\\frac{P'}{P}}$.",
        "Sprawdź, czy wynik pasuje do skali: dla $k>1$ pole ma wyjść większe.",
      ],
      zadania: [
        {
          nr: "39",
          tresc: "Trójkąt $T_2$ jest podobny do trójkąta $T_1$ w skali $3$. Pole trójkąta $T_1$ jest równe $8$. Pole trójkąta $T_2$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$9$", "$72$", "$24$", "$\\frac{8}{9}$"],
          poprawna: 1,
        },
        {
          nr: "40",
          tresc: "Pola dwóch podobnych trójkątów są równe $20$ i $45$. Skala podobieństwa większego trójkąta do mniejszego jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{3}{2}$", "$\\frac{9}{4}$", "$\\frac{2}{3}$", "$\\frac{4}{9}$"],
          poprawna: 0,
        },
        {
          nr: "41",
          tresc: "Trójkąt o obwodzie $24$ i polu $48$ jest podobny do trójkąta o obwodzie $36$. Pole drugiego trójkąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$72$", "$162$", "$32$", "$108$"],
          poprawna: 3,
        },
        {
          nr: "42",
          tresc: "Trójkąt $A'B'C'$ jest podobny do trójkąta $ABC$ w skali $2$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Pole trójkąta $A'B'C'$ jest $4$ razy większe od pola trójkąta $ABC$.", litery: "PF", poprawna: 0 },
            { tekst: "Obwód trójkąta $A'B'C'$ jest $4$ razy większy od obwodu trójkąta $ABC$.", litery: "PF", poprawna: 1 },
            { tekst: "Kąty trójkąta $A'B'C'$ mają miary dwa razy większe od odpowiednich kątów trójkąta $ABC$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "43",
          tresc: "W trójkącie $ABC$ punkt $D$ leży na boku $AB$, a punkt $E$ na boku $BC$, przy czym $DE \\parallel AC$. Wiadomo, że $|BD| = 4$, $|AB| = 10$, a pole trójkąta $ABC$ jest równe $50$. Pole trójkąta $DBE$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$20$", "$8$", "$25$", "$42$"],
          poprawna: 1,
        },
        {
          nr: "44",
          tresc: "Działka na planie w skali $1:500$ ma pole $40\\ \\text{cm}^2$. Rzeczywiste pole tej działki jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$1000\\ \\text{m}^2$", "$2\\ \\text{m}^2$", "$20\\ \\text{m}^2$", "$100\\ \\text{m}^2$"],
          poprawna: 0,
        },
        {
          nr: "45",
          tresc: "Prostokąt o bokach $3$ i $5$ jest podobny do prostokąta, którego krótszy bok ma długość $9$. Pole większego prostokąta jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$45$", "$135$", "$30$", "$225$"],
          poprawna: 1,
        },
        {
          nr: "46",
          tresc: "Pole figury po powiększeniu jej w pewnej skali wzrosło $4$ razy. Długości odcinków w tej figurze zwiększyły się: **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$ razy", "$4$ razy", "$8$ razy", "$16$ razy"],
          poprawna: 0,
        },
        {
          nr: "47",
          tresc: "Koło o promieniu $9$ i koło o promieniu $3$ są podobne. Pole większego koła jest od pola mniejszego większe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$ razy", "$6$ razy", "$9$ razy", "$27$ razy"],
          poprawna: 2,
        },
        {
          nr: "48",
          tresc: "W trapezie $ABCD$ o podstawach $AB$ i $CD$ przekątne przecinają się w punkcie $S$. Wiadomo, że $|AB| = 9$, $|CD| = 6$, a pole trójkąta $CDS$ jest równe $24$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Pole trójkąta $ASD$ jest równe $36$.", litery: "PF", poprawna: 0 },
            { tekst: "Pole trójkąta $ABS$ jest równe $36$.", litery: "PF", poprawna: 1 },
            { tekst: "Pole całego trapezu jest równe $150$.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "49",
          punkty: 2,
          tresc: "W trapezie $ABCD$ o podstawach $AB$ i $CD$ przekątne przecinają się w punkcie $S$. Wiadomo, że $|AB| = 9$, $|CD| = 6$, a pole trójkąta $CDS$ jest równe $24$. Oblicz pole trójkąta $ABS$. **Zapisz obliczenia.**",
          rozwiazanie: "Trójkąty $ABS$ i $CDS$ są podobne: mają równe kąty wierzchołkowe przy punkcie $S$ oraz równe kąty naprzemianległe, bo $AB \\parallel CD$.\n\nOdpowiednimi bokami są podstawy trapezu, więc skala podobieństwa trójkąta $ABS$ do $CDS$ wynosi $k = \\frac{9}{6} = \\frac{3}{2}$.\n\nPola mają się do siebie jak $k^2$: $P_{ABS} = \\left(\\frac{3}{2}\\right)^2\\cdot 24 = \\frac{9}{4}\\cdot 24 = 54$.\n\nOdpowiedź: $54$.",
        },
        {
          nr: "50",
          punkty: 3,
          tresc: "Odcinek $DE$ jest równoległy do boku $BC$ trójkąta $ABC$ (punkt $D$ leży na boku $AB$, a punkt $E$ na boku $AC$) i dzieli ten trójkąt na trójkąt $ADE$ oraz trapez $DBCE$ o równych polach. Wiadomo, że $|BC| = 10\\sqrt{2}$. Oblicz $|DE|$. **Zapisz obliczenia.**",
          rozwiazanie: "Trójkąty $ADE$ i $ABC$ są podobne (wspólny kąt $A$ i równe kąty odpowiadające, bo $DE \\parallel BC$).\n\nTrójkąt $ADE$ i trapez mają równe pola, więc $P_{ADE} = \\frac{1}{2}P_{ABC}$.\n\nPola figur podobnych mają się jak kwadrat skali: $k^2 = \\frac{1}{2}$, czyli $k = \\frac{1}{\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$.\n\n$|DE| = k\\cdot|BC| = \\frac{\\sqrt{2}}{2}\\cdot 10\\sqrt{2} = \\frac{10\\cdot 2}{2} = 10$.\n\nOdpowiedź: $|DE| = 10$.",
        },
        {
          nr: "51",
          punkty: 2,
          tresc: "Trójkąty $ABC$ i $A'B'C'$ są podobne. Obwód trójkąta $ABC$ jest równy $15$, a obwód trójkąta $A'B'C'$ jest równy $20$. Pole trójkąta $ABC$ jest równe $27$. Oblicz pole trójkąta $A'B'C'$. **Zapisz obliczenia.**",
          rozwiazanie: "Obwody figur podobnych mają się do siebie jak skala: $k = \\frac{20}{15} = \\frac{4}{3}$.\n\nPola mają się do siebie jak $k^2$: $\\frac{P_{A'B'C'}}{27} = \\left(\\frac{4}{3}\\right)^2 = \\frac{16}{9}$.\n\n$P_{A'B'C'} = \\frac{16}{9}\\cdot 27 = 48$.\n\nOdpowiedź: $48$.",
        },
      ],
      generatory: [
        {
          id: "podobne-pole",
          nazwa: "Pole z podobieństwa",
          opis: "Znasz pole jednego trójkąta i skalę podobieństwa (albo odpowiednie boki, obwody) – oblicz pole trójkąta podobnego.",
          generuj(r) {
            const K = [[2, 1], [3, 1], [3, 2], [2, 3], [1, 2], [1, 3], [4, 3], [3, 4], [5, 2], [5, 3], [1, 4], [4, 1], [5, 4], [2, 5]];
            for (;;) {
              const [p, m] = r.pick(K);   // skala k = p/m (trójkąt T2 do trójkąta T1)
              // zwykle pole trójkąta $T_1$ dzieli się przez $m^2$, żeby wynik był „ładny”
              const P1 = r.chance(0.7) ? m * m * r.int(1, Math.max(1, Math.floor(60 / (m * m)))) : r.int(2, 60);
              const P2 = q(P1).mul(q(p * p, m * m));
              if (!ladna(P2)) continue;
              const k = q(p, m);
              const rodzaj = r.int(0, 3);
              const u = r.int(1, 4);
              const ulamek = `\\frac{${p * u}}{${m * u}}`;
              const rowne = ulamek === k.tex() ? ulamek : `${ulamek} = ${k.tex()}`;
              const opis = [
                `Trójkąt $T_2$ jest podobny do trójkąta $T_1$ w skali $k = ${k.tex()}$.`,
                `Trójkąty $T_1$ i $T_2$ są podobne. Odpowiednie boki tych trójkątów mają długości $${m * u}$ (w $T_1$) i $${p * u}$ (w $T_2$).`,
                `Trójkąty $T_1$ i $T_2$ są podobne. Obwód trójkąta $T_1$ jest równy $${m * u}$, a obwód trójkąta $T_2$ jest równy $${p * u}$.`,
                `Trójkąty $T_1$ i $T_2$ są podobne. Wysokość trójkąta $T_1$ ma długość $${m * u}$, a odpowiednia wysokość trójkąta $T_2$ ma długość $${p * u}$.`,
              ][rodzaj];
              const krok1 = [
                `Skala podobieństwa jest dana: $k = ${k.tex()}$.`,
                `Skala podobieństwa: $k = ${rowne}$.`,
                `Obwody podobnych trójkątów mają się jak skala: $k = ${rowne}$.`,
                `Wysokości podobnych trójkątów mają się jak skala: $k = ${rowne}$.`,
              ][rodzaj];
              return {
                tresc: `${opis} Pole trójkąta $T_1$ jest równe $${P1}$. Oblicz pole trójkąta $T_2$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pole trójkąta $T_2$" }],
                odpowiedz: { w: P2 },
                wynik: `$P_2 = ${P2.tex()}$`,
                rozwiazanie: [
                  krok1,
                  `Pola mają się do siebie jak $k^2$: $P_2 = k^2\\cdot P_1 = \\left(${k.tex()}\\right)^2\\cdot ${P1}$.`,
                  `$P_2 = ${k.mul(k).tex()}\\cdot ${P1} = ${P2.tex()}$.`,
                ],
              };
            }
          },
        },
        {
          id: "podobne-skala",
          nazwa: "Skala z pól",
          opis: "Znasz pola dwóch figur podobnych – oblicz skalę podobieństwa albo długość odpowiedniego boku.",
          generuj(r) {
            for (;;) {
              const m = r.int(1, 6), p = r.int(1, 6);
              if (m === p) continue;
              const t = r.int(1, 9);
              const P1 = t * m * m, P2 = t * p * p;
              const k = q(p, m);
              if (k.eq(1)) continue;
              if (r.chance()) {
                return {
                  tresc: `Pola dwóch podobnych trójkątów są równe $${P1}$ i $${P2}$. Oblicz skalę podobieństwa trójkąta o polu $${P2}$ do trójkąta o polu $${P1}$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "$k =$" }],
                  odpowiedz: { w: k },
                  wynik: `$k = ${k.tex()}$`,
                  rozwiazanie: [
                    "Pola figur podobnych mają się do siebie jak $k^2$, więc $k = \\sqrt{\\frac{P_2}{P_1}}$.",
                    `$\\frac{P_2}{P_1} = \\frac{${P2}}{${P1}} = ${q(P2, P1).tex()}$.`,
                    `$k = \\sqrt{${q(P2, P1).tex()}} = ${k.tex()}$.`,
                  ],
                };
              }
              const a1 = r.int(2, 12);
              const a2 = k.mul(a1);
              if (!ladna(a2)) continue;
              return {
                tresc: `Pola dwóch podobnych trójkątów są równe $${P1}$ i $${P2}$. Bok trójkąta o polu $${P1}$ ma długość $${a1}$. Oblicz długość odpowiedniego boku trójkąta o polu $${P2}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość boku" }],
                odpowiedz: { w: a2 },
                wynik: `$${a2.tex()}$`,
                rozwiazanie: [
                  `Skala podobieństwa to pierwiastek ilorazu pól: $k = \\sqrt{\\frac{${P2}}{${P1}}} = \\sqrt{${q(P2, P1).tex()}} = ${k.tex()}$.`,
                  `Odpowiedni bok ma długość $k\\cdot ${a1} = ${k.tex()}\\cdot ${a1} = ${a2.tex()}$.`,
                ],
              };
            }
          },
        },
        {
          id: "podobne-figury",
          nazwa: "Pola prostokątów i kół podobnych",
          opis: "Dwa podobne prostokąty albo dwa koła – oblicz pole drugiej figury ze skali, albo skalę z pól.",
          generuj(r) {
            for (;;) {
              const rodzaj = r.int(0, 2);
              const [p, m] = r.pick([[2, 1], [3, 1], [3, 2], [4, 3], [5, 2], [5, 3], [4, 1], [5, 4], [6, 5]]);   // skala k = p/m
              if (rodzaj === 0) {
                const a = m * r.int(1, 4), b = a + r.int(1, 8);
                const c = (a * p) / m;
                const P = q(a * b * p * p, m * m);
                if (!ladna(P)) continue;
                return {
                  tresc: `Prostokąt o bokach $${a}$ i $${b}$ jest podobny do drugiego prostokąta, którego krótszy bok ma długość $${c}$. Oblicz pole drugiego prostokąta.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Pole drugiego prostokąta" }],
                  odpowiedz: { w: P },
                  wynik: `$${P.tex()}$`,
                  rozwiazanie: [
                    `Odpowiednie boki to krótsze boki prostokątów: skala $k = \\frac{${c}}{${a}} = ${q(p, m).tex()}$.`,
                    `Pole pierwszego prostokąta: $${a}\\cdot ${b} = ${a * b}$.`,
                    `Pola mają się jak $k^2$: $P = ${q(p * p, m * m).tex()}\\cdot ${a * b} = ${P.tex()}$.`,
                  ],
                };
              }
              if (rodzaj === 1) {
                const r1 = m * r.int(1, 4), r2 = (r1 * p) / m;
                const w = q(r2 * r2);
                const o = odp(w, "pi");
                return {
                  tresc: `Pole koła o promieniu $${r1}$ jest równe $${r1 * r1}\\pi$. Oblicz pole koła o promieniu $${r2}$. Skorzystaj ze skali podobieństwa kół.${o.dopisek}`,
                  pola: o.pola,
                  odpowiedz: { w },
                  wynik: o.wynik,
                  rozwiazanie: [
                    `Każde dwa koła są podobne. Skala: $k = \\frac{${r2}}{${r1}} = ${q(p, m).tex()}$.`,
                    `Pole drugiego koła: $${q(p * p, m * m).tex()}\\cdot ${r1 * r1}\\pi = ${kpier(w, "pi")}$.`,
                    `Sprawdzenie ze wzoru: $\\pi\\cdot ${r2}^2 = ${kpier(w, "pi")}$.`,
                  ],
                };
              }
              const n = r.int(2, 9);
              if (r.chance()) {
                return {
                  tresc: `Wszystkie długości w pewnej figurze zwiększono $${n}$ razy (figura powiększona jest podobna do wyjściowej). Ile razy zwiększyło się pole tej figury?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Pole zwiększyło się (razy)" }],
                  odpowiedz: { w: q(n * n) },
                  wynik: `$${n * n}$`,
                  rozwiazanie: [`Skala podobieństwa to $k = ${n}$.`, `Pole zmienia się $k^2$ razy: $${n}^2 = ${n * n}$.`],
                };
              }
              return {
                tresc: `Pole figury podobnej do danej jest $${n * n}$ razy większe od pola danej figury. Ile razy dłuższe są odcinki w tej figurze?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Odcinki są dłuższe (razy)" }],
                odpowiedz: { w: q(n) },
                wynik: `$${n}$`,
                rozwiazanie: [`Pola mają się jak $k^2$, więc $k^2 = ${n * n}$.`, `$k = \\sqrt{${n * n}} = ${n}$.`],
              };
            }
          },
        },
        {
          id: "podobne-trapez",
          nazwa: "Przekątne trapezu",
          opis: "W trapezie przekątne tworzą trójkąty podobne – znasz podstawy i pole jednego trójkąta, oblicz pole innego trójkąta albo całego trapezu.",
          generuj(r) {
            for (;;) {
              const [p, m] = r.pick([[3, 2], [2, 1], [3, 1], [4, 3], [5, 2], [5, 3], [4, 1], [5, 4], [3, 2], [2, 1]]);   // k = |AB| : |CD|
              const t = r.int(1, 4);
              const AB = p * t, CD = m * t;
              const P1 = r.int(2, 40);
              const k = q(p, m);
              const wybor = r.int(0, 2);
              const w = wybor === 0 ? k.mul(k).mul(P1) : wybor === 1 ? k.mul(P1) : k.add(1).mul(k.add(1)).mul(P1);
              if (!ladna(w)) continue;
              const szuk = ["trójkąta $ABS$", "trójkąta $ASD$", "trapezu $ABCD$"][wybor];
              return {
                tresc: `W trapezie $ABCD$ o podstawach $AB$ i $CD$ przekątne przecinają się w punkcie $S$. Wiadomo, że $|AB| = ${AB}$, $|CD| = ${CD}$, a pole trójkąta $CDS$ jest równe $${P1}$. Oblicz pole ${szuk}.`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Pole ${szuk}` }],
                odpowiedz: { w },
                wynik: `$${w.tex()}$`,
                rozwiazanie: [
                  `Trójkąty $ABS$ i $CDS$ są podobne (kąty wierzchołkowe przy $S$ i kąty naprzemianległe, bo $AB \\parallel CD$). Skala: $k = \\frac{${AB}}{${CD}}${`\\frac{${AB}}{${CD}}` === k.tex() ? "" : ` = ${k.tex()}`}$.`,
                  wybor === 0
                    ? `Pola mają się jak $k^2$: $P_{ABS} = ${k.mul(k).tex()}\\cdot ${P1} = ${w.tex()}$.`
                    : wybor === 1
                      ? `Trójkąty $ASD$ i $CSD$ mają wspólną wysokość z wierzchołka $D$, a ich podstawy $AS$ i $SC$ mają się jak $k$. Zatem $P_{ASD} = k\\cdot P_{CDS} = ${k.tex()}\\cdot ${P1} = ${w.tex()}$.`
                      : `Pole $ABS$ to $${k.mul(k).mul(P1).tex()}$. Trójkąty $ASD$ i $BSC$ mają pola po $k\\cdot ${P1} = ${k.mul(P1).tex()}$ (wspólna wysokość i podstawy w stosunku $k$).`,
                  ...(wybor === 2 ? [`Pole trapezu: $${P1} + ${k.mul(k).mul(P1).tex()} + 2\\cdot ${k.mul(P1).tex()} = ${w.tex()}$.`] : []),
                ],
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 7.8
    {
      id: "pole-kola",
      nazwa: "Pole koła, pole wycinka koła",
      sciaga: [
        {
          nazwa: "Pole i obwód koła",
          slownie: "Pole koła to $\\pi$ razy kwadrat promienia, a obwód – $2\\pi$ razy promień. Promień jest połową średnicy.",
          tex: "P=\\pi r^2\\qquad L=2\\pi r",
          litery: "$r$ – promień koła, $P$ – jego pole, $L$ – obwód.",
          przyklad: "Dla $r=5$: $P=25\\pi$ i $L=10\\pi$. Dla średnicy $12$ jest $r=6$ i $P=36\\pi$.",
          uwaga: "W polu jest $r^2$ (nie $2r$) – kwadrat promienia, a nie średnicy.",
        },
        {
          nazwa: "Wycinek koła",
          rysunek: `<svg viewBox="0 0 240 164"><g transform="translate(-6.1 -18)"><circle class="p" cx="120" cy="100" r="74"/><path class="w" d="M120 100L194 100A74 74 0 0 0 157 35.9Z"/><path class="l" d="M120 100L194 100"/><path class="l" d="M120 100L157 35.9"/><path class="a" d="M194 100A74 74 0 0 0 157 35.9"/><path class="a" d="M146 100A26 26 0 0 0 133 77.5"/><circle class="k" cx="120" cy="100" r="3"/><text class="ta" x="160" y="93" text-anchor="middle">α</text><text class="t" x="157" y="119" text-anchor="middle">r</text><text class="ta" x="202.2" y="61" text-anchor="middle">l</text><text class="tm" x="108" y="108" text-anchor="middle">O</text></g></svg>`,
          slownie: "Wycinek jest częścią koła ograniczoną dwoma promieniami. Kąt środkowy $\\alpha$ mówi, jaką część całego koła ($360^\\circ$) zajmuje wycinek; taką samą część stanowi długość łuku w obwodzie.",
          tex: "P=\\frac{\\alpha}{360^\\circ}\\cdot\\pi r^2\\qquad l=\\frac{\\alpha}{360^\\circ}\\cdot2\\pi r",
          litery: "$\\alpha$ – kąt środkowy wycinka (w stopniach), $r$ – promień, $P$ – pole wycinka, $l$ – długość łuku.",
          przyklad: "Dla $r=6$ i $\\alpha=60^\\circ$: $P=\\frac{1}{6}\\cdot36\\pi=6\\pi$ oraz $l=\\frac{1}{6}\\cdot12\\pi=2\\pi$.",
          uwaga: "Kąt dzielisz przez $360^\\circ$, a nie przez $180^\\circ$.",
        },
        {
          nazwa: "Pole z długości łuku",
          slownie: "Wycinek przypomina trójkąt o podstawie równej długości łuku i wysokości $r$. Dlatego jego pole to połowa iloczynu długości łuku i promienia.",
          tex: "P=\\frac{1}{2}lr",
          litery: "$l$ – długość łuku wycinka, $r$ – promień koła.",
          przyklad: "Dla $l=4\\pi$ i $r=6$: $P=\\frac{1}{2}\\cdot4\\pi\\cdot6=12\\pi$.",
          uwaga: "We wzorze jest promień $r$, a nie średnica.",
        },
        {
          nazwa: "Pierścień kołowy",
          rysunek: `<svg viewBox="0 0 240 156"><g transform="translate(-30 -7)"><circle class="w" cx="150" cy="85" r="70"/><circle class="l" cx="150" cy="85" r="70"/><circle fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8" cx="150" cy="85" r="50"/><path class="a" d="M150 85L215.8 61.1"/><path class="a" d="M150 85L103 67.9"/><circle class="k" cx="150" cy="85" r="3"/><text class="ta" x="203.4" y="58.5" text-anchor="middle">R</text><text class="ta" x="120" y="67.8" text-anchor="middle">r</text></g></svg>`,
          slownie: "Pierścień to część płaszczyzny między dwoma okręgami o wspólnym środku. Jego pole to różnica pól większego i mniejszego koła.",
          tex: "P=\\pi R^2-\\pi r^2=\\pi(R^2-r^2)",
          litery: "$R$ – promień większego okręgu, $r$ – promień mniejszego.",
          przyklad: "Dla $R=7$ i $r=5$: $P=\\pi(49-25)=24\\pi$.",
          uwaga: "To nie jest $\\pi(R-r)^2$: odejmujemy kwadraty, a nie podnosimy różnicę do kwadratu.",
        },
      ],
      jak: [
        "Ustal promień (z średnicy albo z obwodu: $r=\\frac{L}{2\\pi}$).",
        "Dla całego koła użyj wzoru $\\pi r^2$. Dla wycinka pomnóż pole koła przez $\\frac{\\alpha}{360^\\circ}$.",
        "Figury złożone licz jako sumę albo różnicę pól kół, wycinków i wielokątów.",
        "Zostaw wynik z $\\pi$ (np. $24\\pi$), chyba że zadanie każe go przybliżyć.",
      ],
      zadania: [
        {
          nr: "52",
          tresc: "Średnica koła ma długość $10$. Pole tego koła jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$10\\pi$", "$100\\pi$", "$50\\pi$", "$25\\pi$"],
          poprawna: 3,
        },
        {
          nr: "53",
          tresc: "Obwód koła jest równy $16\\pi$. Pole tego koła jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$64\\pi$", "$256\\pi$", "$16\\pi$", "$32\\pi$"],
          poprawna: 0,
        },
        {
          nr: "54",
          tresc: "Wycinek koła o promieniu $12$ ma kąt środkowy $150^\\circ$. Pole tego wycinka jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$72\\pi$", "$60\\pi$", "$30\\pi$", "$120\\pi$"],
          poprawna: 1,
        },
        {
          nr: "55",
          tresc: "Wycinek koła ma promień $6$ i kąt środkowy $60^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Pole tego wycinka jest równe $12\\pi$.", litery: "PF", poprawna: 1 },
            { tekst: "Długość łuku tego wycinka jest równa $2\\pi$.", litery: "PF", poprawna: 0 },
            { tekst: "Pole tego wycinka stanowi $\\frac{1}{6}$ pola całego koła.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "56",
          tresc: "Dwa koła o wspólnym środku mają promienie $9$ i $7$. Pole pierścienia kołowego (części płaszczyzny między ich brzegami) jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$4\\pi$", "$130\\pi$", "$32\\pi$", "$2\\pi$"],
          poprawna: 2,
        },
        {
          nr: "57",
          tresc: "Wycinek koła o promieniu $8$ ma łuk o długości $4\\pi$. Pole tego wycinka jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$32\\pi$", "$8\\pi$", "$16\\pi$", "$64\\pi$"],
          poprawna: 2,
        },
        {
          nr: "58",
          tresc: "Okrąg ma promień $9$. Długość łuku tego okręgu wyznaczonego przez kąt środkowy $120^\\circ$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$6\\pi$", "$3\\pi$", "$18\\pi$", "$54\\pi$"],
          poprawna: 0,
        },
        {
          nr: "59",
          tresc: "W kwadrat o boku $8$ wpisano koło styczne do wszystkich jego boków. Pole tego koła jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$64\\pi$", "$16\\pi$", "$8\\pi$", "$32\\pi$"],
          poprawna: 1,
        },
        {
          nr: "60",
          tresc: "Pole koła jest równe $49\\pi$. Średnica tego koła ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$7$", "$14$", "$49$", "$98$"],
          poprawna: 1,
        },
        {
          nr: "61",
          tresc: "Wycinek koła ma promień $6$ i kąt środkowy $90^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Pole tego wycinka jest równe $9\\pi$.", litery: "PF", poprawna: 0 },
            { tekst: "Długość łuku tego wycinka jest równa $6\\pi$.", litery: "PF", poprawna: 1 },
            { tekst: "Pole tego wycinka stanowi $\\frac{1}{4}$ pola całego koła.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "62",
          punkty: 2,
          tresc: "Z koła o promieniu $12$ wycięto wycinek o kącie środkowym $120^\\circ$. Oblicz pole pozostałej części koła. **Zapisz obliczenia.**",
          rozwiazanie: "Pole całego koła: $P = \\pi\\cdot 12^2 = 144\\pi$.\n\nWycinek o kącie $120^\\circ$ stanowi $\\frac{120}{360} = \\frac{1}{3}$ koła, więc jego pole to $\\frac{1}{3}\\cdot 144\\pi = 48\\pi$.\n\nPozostała część: $144\\pi - 48\\pi = 96\\pi$.\n\nOdpowiedź: $96\\pi$.",
        },
        {
          nr: "63",
          punkty: 3,
          tresc: "W kwadracie o boku $6$ narysowano okrąg styczny do wszystkich czterech boków kwadratu. Oblicz pole tej części kwadratu, która leży poza kołem ograniczonym tym okręgiem. **Zapisz obliczenia.**",
          rozwiazanie: "Okrąg styczny do wszystkich boków kwadratu ma średnicę równą bokowi kwadratu, więc jego promień to $r = 3$.\n\nPole koła: $\\pi\\cdot 3^2 = 9\\pi$.\n\nPole kwadratu: $6^2 = 36$.\n\nPole części kwadratu poza kołem: $36 - 9\\pi$.\n\nOdpowiedź: $36 - 9\\pi$.",
        },
        {
          nr: "64",
          punkty: 2,
          tresc: "Okno ma kształt prostokąta o wymiarach $4$ i $6$, do którego krótszego boku (długości $4$) dołączono półkole o średnicy $4$. Oblicz pole tego okna. **Zapisz obliczenia.**",
          rozwiazanie: "Pole prostokąta: $4\\cdot 6 = 24$.\n\nPółkole ma średnicę $4$, więc promień $r = 2$. Jego pole to połowa pola koła: $\\frac{1}{2}\\cdot\\pi\\cdot 2^2 = 2\\pi$.\n\nPole okna: $24 + 2\\pi$.\n\nOdpowiedź: $24 + 2\\pi$.",
        },
        {
          nr: "65",
          punkty: 3,
          tresc: "Wycinek koła o promieniu $12$ ma łuk o długości $5\\pi$. Oblicz miarę kąta środkowego tego wycinka i pole tego wycinka. **Zapisz obliczenia.**",
          rozwiazanie: "Obwód całego koła: $2\\pi\\cdot 12 = 24\\pi$. Łuk stanowi $\\frac{5\\pi}{24\\pi} = \\frac{5}{24}$ obwodu.\n\nKąt środkowy: $\\alpha = \\frac{5}{24}\\cdot 360^\\circ = 75^\\circ$.\n\nPole wycinka: $\\frac{5}{24}\\cdot\\pi\\cdot 12^2 = \\frac{5}{24}\\cdot 144\\pi = 30\\pi$.\n\nSprawdzenie ze wzoru $P = \\frac{1}{2}lr = \\frac{1}{2}\\cdot 5\\pi\\cdot 12 = 30\\pi$.\n\nOdpowiedź: $\\alpha = 75^\\circ$, $P = 30\\pi$.",
        },
      ],
      generatory: [
        {
          id: "kolo-pole",
          nazwa: "Pole koła",
          opis: "Oblicz pole koła (z promienia, średnicy albo obwodu) lub pole pierścienia kołowego.",
          generuj(r) {
            const rodzaj = r.int(0, 3);
            if (rodzaj === 0) {
              const prom = r.int(2, 15);
              const w = q(prom * prom);
              const o = odp(w, "pi");
              return {
                tresc: `Promień koła ma długość $${prom}$. Oblicz pole tego koła.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: ["Pole koła: $P = \\pi r^2$.", `$P = \\pi\\cdot ${prom}^2 = ${kpier(w, "pi")}$.`],
              };
            }
            if (rodzaj === 1) {
              const prom = r.int(2, 12);
              const w = q(prom * prom);
              const o = odp(w, "pi");
              return {
                tresc: `Średnica koła ma długość $${2 * prom}$. Oblicz pole tego koła.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  `Promień to połowa średnicy: $r = ${2 * prom}:2 = ${prom}$.`,
                  `$P = \\pi r^2 = \\pi\\cdot ${prom}^2 = ${kpier(w, "pi")}$.`,
                ],
              };
            }
            if (rodzaj === 2) {
              const prom = r.int(2, 12);
              const w = q(prom * prom);
              const o = odp(w, "pi");
              return {
                tresc: `Obwód koła jest równy $${2 * prom}\\pi$. Oblicz pole tego koła.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  `Obwód to $2\\pi r$, więc $2\\pi r = ${2 * prom}\\pi$ i $r = ${prom}$.`,
                  `$P = \\pi r^2 = \\pi\\cdot ${prom}^2 = ${kpier(w, "pi")}$.`,
                ],
              };
            }
            const R = r.int(4, 14), prom = r.int(2, R - 1);
            const w = q(R * R - prom * prom);
            const o = odp(w, "pi");
            return {
              tresc: `Dwa koła o wspólnym środku mają promienie $${R}$ i $${prom}$. Oblicz pole pierścienia kołowego, czyli części płaszczyzny między ich brzegami.${o.dopisek}`,
              pola: o.pola,
              odpowiedz: { w },
              wynik: o.wynik,
              rozwiazanie: [
                "Pole pierścienia to różnica pól kół: $P = \\pi R^2 - \\pi r^2 = \\pi(R^2 - r^2)$.",
                `$P = \\pi(${R}^2 - ${prom}^2) = \\pi(${R * R} - ${prom * prom}) = ${kpier(w, "pi")}$.`,
              ],
            };
          },
        },
        {
          id: "kolo-wycinek",
          nazwa: "Pole wycinka koła",
          opis: "Oblicz pole wycinka, długość jego łuku albo miarę kąta środkowego.",
          generuj(r) {
            const KATY = [30, 45, 60, 90, 120, 135, 150, 180, 210, 240, 270, 300];
            const rodzaj = r.int(0, 3);
            if (rodzaj === 2) {
              const m = r.int(1, 9), prom = r.int(2, 12);
              const w = q(m * prom, 2);
              const o = odp(w, "pi");
              return {
                tresc: `Wycinek koła o promieniu $${prom}$ ma łuk o długości $${m === 1 ? "" : m}\\pi$. Oblicz pole tego wycinka.${o.dopisek}`,
                pola: o.pola,
                odpowiedz: { w },
                wynik: o.wynik,
                rozwiazanie: [
                  "Pole wycinka z długości łuku: $P = \\frac{1}{2}lr$.",
                  `$P = \\frac{1}{2}\\cdot ${m === 1 ? "" : m}\\pi\\cdot ${prom} = ${kpier(w, "pi")}$.`,
                ],
              };
            }
            for (;;) {
              const kat = r.pick(KATY), prom = r.int(2, 12);
              const pole = q(kat * prom * prom, 360);
              const luk = q(kat * prom, 180);
              if (!ladna(pole) || !ladna(luk)) continue;
              if (rodzaj === 0) {
                const o = odp(pole, "pi");
                return {
                  tresc: `Wycinek koła o promieniu $${prom}$ ma kąt środkowy $${kat}^\\circ$. Oblicz pole tego wycinka.${o.dopisek}`,
                  pola: o.pola,
                  odpowiedz: { w: pole },
                  wynik: o.wynik,
                  rozwiazanie: [
                    `Wycinek stanowi $\\frac{${kat}}{360}$ koła: $P = \\frac{${kat}}{360}\\cdot\\pi r^2$.`,
                    `$P = \\frac{${kat}}{360}\\cdot\\pi\\cdot ${prom}^2 = \\frac{${kat}}{360}\\cdot ${prom * prom}\\pi = ${kpier(pole, "pi")}$.`,
                  ],
                };
              }
              if (rodzaj === 1) {
                const o = odp(luk, "pi", "l");
                return {
                  tresc: `Wycinek koła o promieniu $${prom}$ ma kąt środkowy $${kat}^\\circ$. Oblicz długość łuku tego wycinka.${o.dopisek}`,
                  pola: o.pola,
                  odpowiedz: { w: luk },
                  wynik: o.wynik,
                  rozwiazanie: [
                    `Długość łuku to $\\frac{${kat}}{360}$ obwodu koła: $l = \\frac{${kat}}{360}\\cdot 2\\pi r$.`,
                    `$l = \\frac{${kat}}{360}\\cdot 2\\pi\\cdot ${prom} = \\frac{${kat}}{360}\\cdot ${2 * prom}\\pi = ${kpier(luk, "pi")}$.`,
                  ],
                };
              }
              return {
                tresc: `Pole wycinka koła o promieniu $${prom}$ jest równe $${kpier(pole, "pi")}$. Oblicz miarę kąta środkowego tego wycinka (w stopniach).`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Miara kąta (w stopniach)" }],
                odpowiedz: { w: q(kat) },
                wynik: `$${kat}^\\circ$`,
                rozwiazanie: [
                  `Pole wycinka: $\\frac{\\alpha}{360^\\circ}\\cdot\\pi r^2 = \\frac{\\alpha}{360^\\circ}\\cdot ${prom * prom}\\pi = ${kpier(pole, "pi")}$.`,
                  `Stąd $\\frac{\\alpha}{360^\\circ} = ${pole.div(prom * prom).tex()}$.`,
                  `$\\alpha = 360^\\circ\\cdot ${pole.div(prom * prom).tex()} = ${kat}^\\circ$.`,
                ],
              };
            }
          },
        },
        {
          id: "kolo-obwod",
          nazwa: "Obwód koła i okręgu",
          opis: "Oblicz obwód koła (ze średnicy albo z pola), średnicę (z obwodu albo z pola), pole koła wpisanego w kwadrat albo kąt środkowy z długości łuku.",
          generuj(r) {
            const rodzaj = r.int(0, 5);
            const n = r.int(2, 15);
            if (rodzaj === 0) {
              const d = 2 * n;
              const w = q(d);
              const o = odp(w, "pi", "L");
              return {
                tresc: `Średnica koła ma długość $${d}$. Oblicz obwód tego koła.${o.dopisek}`,
                pola: o.pola, odpowiedz: { w }, wynik: o.wynik,
                rozwiazanie: ["Obwód koła: $L = 2\\pi r = \\pi d$.", `$L = \\pi\\cdot ${d} = ${kpier(w, "pi")}$.`],
              };
            }
            if (rodzaj === 1) {
              const w = q(2 * n);
              const o = odp(w, "pi", "L");
              return {
                tresc: `Pole koła jest równe $${n * n}\\pi$. Oblicz obwód tego koła.${o.dopisek}`,
                pola: o.pola, odpowiedz: { w }, wynik: o.wynik,
                rozwiazanie: [
                  `Z wzoru $\\pi r^2 = ${n * n}\\pi$ mamy $r^2 = ${n * n}$, więc $r = ${n}$.`,
                  `$L = 2\\pi r = 2\\pi\\cdot ${n} = ${kpier(w, "pi")}$.`,
                ],
              };
            }
            if (rodzaj === 2) {
              return {
                tresc: `Obwód koła jest równy $${2 * n}\\pi$. Oblicz średnicę tego koła.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Średnica" }], odpowiedz: { w: q(2 * n) }, wynik: `$${2 * n}$`,
                rozwiazanie: [`Z wzoru $2\\pi r = ${2 * n}\\pi$ mamy $r = ${n}$.`, `Średnica to dwa promienie: $2\\cdot ${n} = ${2 * n}$.`],
              };
            }
            if (rodzaj === 3) {
              return {
                tresc: `Pole koła jest równe $${n * n}\\pi$. Oblicz średnicę tego koła.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Średnica" }], odpowiedz: { w: q(2 * n) }, wynik: `$${2 * n}$`,
                rozwiazanie: [`Z wzoru $\\pi r^2 = ${n * n}\\pi$ mamy $r^2 = ${n * n}$, więc $r = ${n}$.`, `Średnica: $2\\cdot ${n} = ${2 * n}$.`],
              };
            }
            if (rodzaj === 4) {
              const w = q(n * n);
              const o = odp(w, "pi");
              return {
                tresc: `W kwadrat o boku $${2 * n}$ wpisano koło styczne do wszystkich jego boków. Oblicz pole tego koła.${o.dopisek}`,
                pola: o.pola, odpowiedz: { w }, wynik: o.wynik,
                rozwiazanie: [`Średnica koła jest równa bokowi kwadratu, więc $r = ${2 * n}:2 = ${n}$.`, `$P = \\pi r^2 = \\pi\\cdot ${n}^2 = ${kpier(w, "pi")}$.`],
              };
            }
            for (;;) {
              const kat = r.pick([30, 45, 60, 90, 120, 135, 150, 180, 240, 270]), prom = r.int(2, 12);
              const luk = q(kat * prom, 180);
              if (!ladna(luk)) continue;
              return {
                tresc: `Wycinek koła o promieniu $${prom}$ ma łuk o długości $${kpier(luk, "pi")}$. Oblicz miarę kąta środkowego tego wycinka (w stopniach).`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Miara kąta (w stopniach)" }],
                odpowiedz: { w: q(kat) },
                wynik: `$${kat}^\\circ$`,
                rozwiazanie: [
                  `Obwód całego koła: $2\\pi\\cdot ${prom} = ${2 * prom}\\pi$. Łuk stanowi taką część obwodu, jaką kąt środkowy stanowi z $360^\\circ$: $\\frac{\\alpha}{360^\\circ} = \\frac{l}{2\\pi r}$.`,
                  `$\\frac{\\alpha}{360^\\circ} = ${luk.div(2 * prom).tex()}$, więc $\\alpha = 360^\\circ\\cdot ${luk.div(2 * prom).tex()} = ${kat}^\\circ$.`,
                ],
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 7.9
    {
      id: "pole-w-dowodzeniu",
      nazwa: "Pole w dowodzeniu twierdzeń",
      sciaga: [
        {
          nazwa: "Wspólna wysokość",
          rysunek: `<svg viewBox="0 0 305 191"><g transform="translate(-7.6 14.4)"><path class="w" d="M108 10.2L30 135L134 135Z"/><path class="w2" d="M108 10.2L134 135L290 135Z"/><path class="l" d="M108 10.2L30 135L290 135Z"/><path class="l" d="M108 10.2L134 135"/><path class="a" d="M108 10.2L108 135"/><path class="l" d="M101 135L101 128L108 128"/><text class="ta" x="98" y="85.6" text-anchor="middle">h</text><text class="t" x="82" y="154" text-anchor="middle">2</text><text class="t" x="212" y="154" text-anchor="middle">3</text><text class="tm" x="103.4" y="3.1" text-anchor="middle">A</text><text class="tm" x="18.7" y="143.1" text-anchor="middle">B</text><text class="tm" x="301.5" y="142.2" text-anchor="middle">C</text><text class="tm" x="138" y="167" text-anchor="middle">D</text></g></svg>`,
          slownie: "Dwa trójkąty o wspólnej wysokości (wierzchołek ten sam, podstawy na jednej prostej) mają pola w takim samym stosunku, jak ich podstawy.",
          tex: "\\frac{P_1}{P_2}=\\frac{a_1}{a_2}",
          litery: "$P_1$, $P_2$ – pola trójkątów, $a_1$, $a_2$ – ich podstawy leżące na jednej prostej.",
          przyklad: "Punkt $D$ dzieli bok $BC$ w stosunku $|BD|:|DC|=2:3$. Trójkąty $ABD$ i $ADC$ mają wspólną wysokość z $A$, więc ich pola są w stosunku $2:3$.",
          uwaga: "Wspólna wysokość musi opadać na tę samą prostą.",
        },
        {
          nazwa: "Środkowa i przekątne",
          rysunek: `<svg viewBox="0 0 380 141"><g transform="translate(8.2 -19.6)"><path class="w" d="M53 44.3L14 134L92 134Z"/><path class="w2" d="M53 44.3L92 134L170 134Z"/><path class="l" d="M53 44.3L14 134L170 134Z"/><path class="a" d="M53 44.3L92 134"/><path class="p" d="M53 44.3L53 134"/><path class="l" d="M60 134L60 127L53 127"/><path class="l" d="M53 138.5L53 129.5"/><path class="l" d="M131 138.5L131 129.5"/><text class="ta" x="63" y="100.2" text-anchor="middle">h</text><text class="tm" x="48.2" y="37.3" text-anchor="middle">A</text><text class="tm" x="3.1" y="143" text-anchor="middle">B</text><text class="tm" x="181.4" y="141.7" text-anchor="middle">C</text><text class="tm" x="98" y="151" text-anchor="middle">M</text><path class="w" d="M214 134L318 134L282 95Z"/><path class="w2" d="M318 134L350 56L282 95Z"/><path class="w" d="M350 56L246 56L282 95Z"/><path class="w2" d="M246 56L214 134L282 95Z"/><path class="l" d="M214 134L318 134L350 56L246 56Z"/><path class="a" d="M214 134L350 56"/><path class="a" d="M318 134L246 56"/><text class="tm" x="203.6" y="143.9" text-anchor="middle">A</text><text class="tm" x="326.1" y="146.8" text-anchor="middle">B</text><text class="tm" x="360.4" y="54" text-anchor="middle">C</text><text class="tm" x="237.9" y="51.1" text-anchor="middle">D</text><text class="tm" x="296" y="100" text-anchor="middle">S</text></g></svg>`,
          slownie: "Środkowa to odcinek łączący wierzchołek trójkąta ze środkiem przeciwległego boku. Dzieli ona trójkąt na dwa trójkąty o równych polach (równe podstawy, wspólna wysokość). Przekątne równoległoboku dzielą go na cztery trójkąty o równych polach.",
          przyklad: "Trójkąt o polu $30$ dzieli środkowa na dwa trójkąty o polach $15$. Równoległobok o polu $48$ ma cztery trójkąty po $12$.",
          uwaga: "Równe pola nie oznaczają, że trójkąty są przystające.",
        },
        {
          nazwa: "Pole liczone na dwa sposoby",
          slownie: "Gdy to samo pole zapiszesz dwoma wzorami, możesz je porównać i wyliczyć szukaną wielkość albo udowodnić zależność.",
          tex: "\\frac{1}{2}ah_a=\\frac{1}{2}bh_b\\qquad\\frac{1}{2}ab=\\frac{1}{2}ch",
          litery: "W trójkącie prostokątnym $a$, $b$ – przyprostokątne, $c$ – przeciwprostokątna, $h$ – wysokość na przeciwprostokątną.",
          przyklad: "Dla boków $3$, $4$, $5$: $\\frac{1}{2}\\cdot3\\cdot4=\\frac{1}{2}\\cdot5\\cdot h$, więc $h=\\frac{12}{5}$.",
        },
        {
          nazwa: "Odległości w trójkącie równobocznym",
          rysunek: `<svg viewBox="0 0 293 261"><g transform="translate(1.8 11.5)"><path class="w" d="M20 230L269.4 230L144.7 14Z"/><path class="l" d="M20 230L269.4 230L144.7 14Z"/><path class="a" d="M123.9 122L123.9 230"/><path class="a" d="M123.9 122L92.7 104"/><path class="a" d="M123.9 122L186.3 86"/><circle class="k" cx="123.9" cy="122" r="3"/><text class="ta" x="111.9" y="181" text-anchor="middle">d₃</text><text class="ta" x="114.3" y="107.6" text-anchor="middle">d₁</text><text class="ta" x="161.1" y="119.4" text-anchor="middle">d₂</text><text class="tm" x="111.9" y="137" text-anchor="middle">S</text><text class="tm" x="9.6" y="240" text-anchor="middle">A</text><text class="tm" x="279.8" y="240" text-anchor="middle">B</text><text class="tm" x="144.7" y="6" text-anchor="middle">C</text></g></svg>`,
          slownie: "Suma odległości punktu leżącego wewnątrz trójkąta równobocznego od jego trzech boków jest równa wysokości tego trójkąta. Dowód: pole trójkąta to suma pól trzech trójkątów o wspólnej podstawie $a$ i wysokościach $d_1$, $d_2$, $d_3$.",
          tex: "d_1+d_2+d_3=h",
          litery: "$a$ – bok trójkąta, $h$ – jego wysokość, $d_1$, $d_2$, $d_3$ – odległości punktu od boków.",
          przyklad: "Dla boku $4\\sqrt{3}$ jest $h=6$. Jeśli punkt jest oddalony od dwóch boków o $1$ i $2$, to od trzeciego o $6-1-2=3$.",
          uwaga: "Punkt musi leżeć wewnątrz (lub na brzegu) trójkąta, a trójkąt musi być równoboczny.",
        },
      ],
      jak: [
        "Wypisz, jakie trójkąty mają wspólną wysokość albo wspólną podstawę.",
        "Zapisz pola tych trójkątów wzorami z wysokością lub kątem.",
        "Porównaj pola (suma, różnica, stosunek) i uprość.",
        "W dowodzie zakończ zdaniem, że teza została wykazana.",
      ],
      zadania: [
        {
          nr: "66",
          tresc: "Punkt $D$ leży na boku $BC$ trójkąta $ABC$ i dzieli go w stosunku $|BD|:|DC| = 3:5$. Pole trójkąta $ABD$ jest równe $18$. Pole trójkąta $ABC$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$72$", "$48$", "$108$"],
          poprawna: 2,
        },
        {
          nr: "67",
          tresc: "Przekątne równoległoboku $ABCD$ o polu $60$ przecinają się w punkcie $S$. Pole trójkąta $ABS$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$20$", "$15$", "$10$"],
          poprawna: 2,
        },
        {
          nr: "68",
          tresc: "Przyprostokątne trójkąta prostokątnego mają długości $5$ i $12$. Wysokość opuszczona na przeciwprostokątną ma długość: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{30}{13}$", "$\\frac{60}{13}$", "$\\frac{13}{2}$", "$6$"],
          poprawna: 1,
        },
        {
          nr: "69",
          tresc: "Punkt $M$ jest środkiem boku $AB$ trójkąta $ABC$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Trójkąty $AMC$ i $MBC$ mają równe pola.", litery: "PF", poprawna: 0 },
            { tekst: "Jeśli pole trójkąta $ABC$ wynosi $36$, to pole trójkąta $AMC$ wynosi $18$.", litery: "PF", poprawna: 0 },
            { tekst: "Jeśli pole trójkąta $ABC$ wynosi $36$, to pole trójkąta $AMC$ wynosi $12$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "70",
          tresc: "Trójkąt równoboczny ma bok długości $6\\sqrt{3}$. Punkt $S$ leży wewnątrz tego trójkąta, a jego odległości od dwóch boków wynoszą $2$ i $4$. Odległość punktu $S$ od trzeciego boku jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$12$", "$6\\sqrt{3} - 6$", "$9$"],
          poprawna: 0,
        },
        {
          nr: "71",
          tresc: "W trapezie $ABCD$ o podstawach $AB$ i $CD$ przekątne $AC$ i $BD$ przecinają się w punkcie $S$. Które dwa trójkąty zawsze mają równe pola? **Wybierz właściwą odpowiedź.**",
          opcje: ["trójkąty $ASD$ i $ASB$", "trójkąty $ABC$ i $ACD$", "trójkąty $BSC$ i $CSD$", "trójkąty $ABD$ i $ABC$"],
          poprawna: 3,
        },
        {
          nr: "72",
          tresc: "W równoległoboku $ABCD$ punkt $E$ leży na boku $CD$. Pole trójkąta $ABE$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["połowie pola równoległoboku", "jednej trzeciej pola równoległoboku", "jednej czwartej pola równoległoboku", "ułamkowi pola, który zależy od położenia punktu $E$"],
          poprawna: 0,
        },
        {
          nr: "73",
          tresc: "Punkty $D$ i $E$ leżą na boku $BC$ trójkąta $ABC$ tak, że $|BD| = |DE| = |EC|$. Pole trójkąta $ABC$ jest równe $36$. Pole trójkąta $ADE$ jest równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$", "$9$", "$18$", "$6$"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "74",
          punkty: 3,
          tresc: "Punkt $S$ leży wewnątrz równoległoboku $ABCD$. Wykaż, że suma pól trójkątów $ABS$ i $CDS$ jest równa połowie pola równoległoboku. **Zapisz uzasadnienie.**",
          rozwiazanie: "Niech $a = |AB| = |CD|$, niech $h$ będzie odległością prostych $AB$ i $CD$ (wysokością równoległoboku), a $h_1$ i $h_2$ – odległościami punktu $S$ od tych prostych. Punkt $S$ leży wewnątrz równoległoboku, więc $h_1 + h_2 = h$.\n\nPola trójkątów: $P_{ABS} = \\frac{1}{2}ah_1$ oraz $P_{CDS} = \\frac{1}{2}ah_2$.\n\nSuma pól: $\\frac{1}{2}ah_1 + \\frac{1}{2}ah_2 = \\frac{1}{2}a(h_1 + h_2) = \\frac{1}{2}ah$.\n\nPole równoległoboku to $ah$, więc suma pól tych trójkątów jest jego połową.\n\nOdpowiedź: suma pól trójkątów $ABS$ i $CDS$ jest równa połowie pola równoległoboku, co należało wykazać.",
        },
        {
          nr: "75",
          punkty: 3,
          tresc: "W trójkącie $ABC$ punkt $D$ leży na boku $AB$ i $|AD|:|DB| = 1:3$, a punkt $E$ jest środkiem boku $BC$. Pole trójkąta $ABC$ jest równe $48$. Oblicz pole trójkąta $DBE$. **Zapisz obliczenia.**",
          rozwiazanie: "Trójkąty $DBE$ i $ABC$ mają wspólny kąt $B$: $P_{DBE} = \\frac{1}{2}|DB|\\cdot|BE|\\cdot\\sin B$ oraz $P_{ABC} = \\frac{1}{2}|AB|\\cdot|BC|\\cdot\\sin B$.\n\nZ danych: $|DB| = \\frac{3}{4}|AB|$ i $|BE| = \\frac{1}{2}|BC|$.\n\nStąd $\\frac{P_{DBE}}{P_{ABC}} = \\frac{3}{4}\\cdot\\frac{1}{2} = \\frac{3}{8}$.\n\n$P_{DBE} = \\frac{3}{8}\\cdot 48 = 18$.\n\nOdpowiedź: $18$.",
        },
        {
          nr: "76",
          punkty: 3,
          tresc: "W trójkącie $ABC$ punkt $M$ jest środkiem boku $BC$, a punkt $S$ leży na odcinku $AM$ (środkowej). Wykaż, że trójkąty $ABS$ i $ACS$ mają równe pola. **Zapisz uzasadnienie.**",
          rozwiazanie: "Środkowa $AM$ dzieli trójkąt $ABC$ na trójkąty $ABM$ i $ACM$. Mają one równe podstawy $|BM| = |MC|$ i wspólną wysokość z wierzchołka $A$, więc $P_{ABM} = P_{ACM}$.\n\nTrójkąty $SBM$ i $SCM$ też mają równe podstawy $|BM| = |MC|$ (leżące na prostej $BC$) i wspólną wysokość z wierzchołka $S$, więc $P_{SBM} = P_{SCM}$.\n\nTrójkąt $ABS$ powstaje z $ABM$ po odjęciu $SBM$, a trójkąt $ACS$ z $ACM$ po odjęciu $SCM$:\n\n$P_{ABS} = P_{ABM} - P_{SBM} = P_{ACM} - P_{SCM} = P_{ACS}$.\n\nOdpowiedź: trójkąty $ABS$ i $ACS$ mają równe pola, co należało wykazać.",
        },
      ],
      generatory: [
        {
          id: "dowodzenie-podzial",
          nazwa: "Podział boku trójkąta",
          opis: "Punkt dzieli bok trójkąta w danym stosunku – oblicz pola trójkątów o wspólnej wysokości albo ten stosunek.",
          generuj(r) {
            const rodzaj = r.int(0, 2);
            const pierwsze = "Trójkąty $ABD$ i $ADC$ mają wspólną wysokość poprowadzoną z wierzchołka $A$ na prostą $BC$, więc ich pola mają się do siebie jak podstawy $|BD|$ i $|DC|$.";
            for (;;) {
              const [m, n] = r.pick(PARY);
              if (rodzaj === 0) {
                const P = r.int(10, 60);
                const w = q(P * m, m + n);
                if (!ladna(w)) continue;
                return {
                  tresc: `Punkt $D$ leży na boku $BC$ trójkąta $ABC$ i $|BD|:|DC| = ${m}:${n}$. Pole trójkąta $ABC$ jest równe $${P}$. Oblicz pole trójkąta $ABD$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Pole trójkąta $ABD$" }],
                  odpowiedz: { w },
                  wynik: `$${w.tex()}$`,
                  rozwiazanie: [
                    pierwsze,
                    `Podstawy mają się jak $${m}:${n}$, więc trójkąt $ABD$ stanowi $\\frac{${m}}{${m + n}}$ pola trójkąta $ABC$.`,
                    `$P_{ABD} = \\frac{${m}}{${m + n}}\\cdot ${P} = ${w.tex()}$.`,
                  ],
                };
              }
              if (rodzaj === 1) {
                const a = r.int(2, 20);
                const szukaAdc = r.chance();
                const w = szukaAdc ? q(a * n, m) : q(a * (m + n), m);
                if (!ladna(w)) continue;
                return {
                  tresc: `Punkt $D$ leży na boku $BC$ trójkąta $ABC$ i $|BD|:|DC| = ${m}:${n}$. Pole trójkąta $ABD$ jest równe $${a}$. Oblicz pole trójkąta $${szukaAdc ? "ADC" : "ABC"}$.`,
                  pola: [{ id: "w", typ: "liczba", etykieta: `Pole trójkąta $${szukaAdc ? "ADC" : "ABC"}$` }],
                  odpowiedz: { w },
                  wynik: `$${w.tex()}$`,
                  rozwiazanie: szukaAdc
                    ? [
                      pierwsze,
                      `$\\frac{P_{ABD}}{P_{ADC}} = \\frac{${m}}{${n}}$, więc $P_{ADC} = ${a}\\cdot\\frac{${n}}{${m}}$.`,
                      `$P_{ADC} = ${w.tex()}$.`,
                    ]
                    : [
                      pierwsze,
                      `$\\frac{P_{ABD}}{P_{ADC}} = \\frac{${m}}{${n}}$, więc $P_{ADC} = ${a}\\cdot\\frac{${n}}{${m}} = ${q(a * n, m).tex()}$.`,
                      `$P_{ABC} = P_{ABD} + P_{ADC} = ${a} + ${q(a * n, m).tex()} = ${w.tex()}$.`,
                    ],
                };
              }
              const a = m * r.int(1, 6), b = n * r.int(1, 6);
              const w = q(a, b);
              if (!ladna(w) || w.eq(1)) continue;
              return {
                tresc: `Punkt $D$ leży na boku $BC$ trójkąta $ABC$. Pole trójkąta $ABD$ jest równe $${a}$, a pole trójkąta $ADC$ jest równe $${b}$. Oblicz $\\frac{|BD|}{|DC|}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "$\\frac{|BD|}{|DC|} =$" }],
                odpowiedz: { w },
                wynik: `$\\frac{|BD|}{|DC|} = ${w.tex()}$`,
                rozwiazanie: [
                  pierwsze,
                  `$\\frac{|BD|}{|DC|} = \\frac{P_{ABD}}{P_{ADC}} = \\frac{${a}}{${b}}${`\\frac{${a}}{${b}}` === w.tex() ? "" : ` = ${w.tex()}`}$.`,
                ],
              };
            }
          },
        },
        {
          id: "dowodzenie-odleglosci",
          nazwa: "Odległości od boków",
          opis: "Punkt wewnątrz trójkąta równobocznego – oblicz trzecią odległość od boku albo długość boku.",
          generuj(r) {
            const suma = "Suma odległości punktu wewnątrz trójkąta równobocznego od jego boków jest równa wysokości tego trójkąta (pole trójkąta to suma pól trzech trójkątów o wspólnej podstawie $a$).";
            if (r.chance()) {
              const m = r.int(2, 8);
              const h = 3 * m;
              const d1 = r.int(1, h - 2), d2 = r.int(1, h - 1 - d1);
              const d3 = h - d1 - d2;
              return {
                tresc: `Trójkąt równoboczny ma bok długości $${2 * m}\\sqrt{3}$. Punkt $S$ leży wewnątrz tego trójkąta, a jego odległości od dwóch boków wynoszą $${d1}$ i $${d2}$. Oblicz odległość punktu $S$ od trzeciego boku.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Odległość od trzeciego boku" }],
                odpowiedz: { w: q(d3) },
                wynik: `$${d3}$`,
                rozwiazanie: [
                  suma,
                  `Wysokość trójkąta: $h = \\frac{a\\sqrt{3}}{2} = \\frac{${2 * m}\\sqrt{3}\\cdot\\sqrt{3}}{2} = \\frac{${6 * m}}{2} = ${h}$.`,
                  `Szukana odległość: $${h} - ${d1} - ${d2} = ${d3}$.`,
                ],
              };
            }
            const d1 = r.int(1, 8), d2 = r.int(1, 8), d3 = r.int(1, 8);
            const h = d1 + d2 + d3;
            const w = q(2 * h, 3);
            const o = odp(w, 3, "a");
            return {
              tresc: `Punkt $S$ leży wewnątrz trójkąta równobocznego, a jego odległości od boków tego trójkąta wynoszą $${d1}$, $${d2}$ i $${d3}$. Oblicz długość boku trójkąta.${o.dopisek}`,
              pola: o.pola,
              odpowiedz: { w },
              wynik: o.wynik,
              rozwiazanie: [
                suma,
                `Wysokość: $h = ${d1} + ${d2} + ${d3} = ${h}$.`,
                `Z wzoru $h = \\frac{a\\sqrt{3}}{2}$: $a = \\frac{2h}{\\sqrt{3}} = \\frac{${2 * h}}{\\sqrt{3}} = \\frac{${2 * h}\\sqrt{3}}{3} = ${kpier(w, 3)}$.`,
              ],
            };
          },
        },
        {
          id: "dowodzenie-czesci",
          nazwa: "Pole części figury",
          opis: "Punkt dzieli bok trójkąta na równe części albo leży na boku równoległoboku – oblicz pole trójkąta wyciętego z figury.",
          generuj(r) {
            const rodzaj = r.int(0, 2);
            if (rodzaj === 0) {
              const P = r.int(6, 80);
              const w = q(P, 2);
              return {
                tresc: `Pole równoległoboku $ABCD$ jest równe $${P}$. Punkt $E$ leży na boku $CD$. Oblicz pole trójkąta $ABE$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pole trójkąta $ABE$" }],
                odpowiedz: { w },
                wynik: `$${w.tex()}$`,
                rozwiazanie: [
                  "Trójkąt $ABE$ ma podstawę $AB$ i wysokość równą odległości prostych $AB$ i $CD$, czyli wysokości równoległoboku.",
                  `Zatem $P_{ABE} = \\frac{1}{2}\\cdot|AB|\\cdot h = \\frac{1}{2}P_{ABCD} = \\frac{1}{2}\\cdot ${P} = ${w.tex()}$.`,
                ],
              };
            }
            if (rodzaj === 1) {
              const P = 2 * r.int(2, 40);
              const w = q(P, 4);
              return {
                tresc: `Przekątne równoległoboku $ABCD$ o polu $${P}$ przecinają się w punkcie $S$. Oblicz pole trójkąta $ABS$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pole trójkąta $ABS$" }],
                odpowiedz: { w },
                wynik: `$${w.tex()}$`,
                rozwiazanie: [
                  "Przekątne równoległoboku dzielą go na cztery trójkąty o równych polach.",
                  `$P_{ABS} = \\frac{1}{4}\\cdot ${P} = ${w.tex()}$.`,
                ],
              };
            }
            const n = r.int(3, 6), j = r.int(1, n - 1);
            const P = n * r.int(2, 12);
            const w = q(P * j, n);
            return {
              tresc: `Punkty podziału dzielą bok $BC$ trójkąta $ABC$ na $${n}$ ${n < 5 ? "równe" : "równych"} części. Pole trójkąta $ABC$ jest równe $${P}$. Oblicz pole trójkąta o wierzchołku $A$, którego podstawą jest ${j === 1 ? "jedna z tych części" : `odcinek złożony z ${j} kolejnych części`}.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Pole trójkąta" }],
              odpowiedz: { w },
              wynik: `$${w.tex()}$`,
              rozwiazanie: [
                `Trójkąty o wierzchołku $A$ i podstawach na prostej $BC$ mają wspólną wysokość, więc ich pola mają się jak podstawy.`,
                `Podstawa stanowi $\\frac{${j}}{${n}}$ boku $BC$, więc pole to $\\frac{${j}}{${n}}\\cdot ${P} = ${w.tex()}$.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
