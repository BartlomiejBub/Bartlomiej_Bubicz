// Klasa 2 (liceum i technikum) · rozdział 6 „Geometria analityczna” – Matematyka 2, zakres podstawowy (Pazdro).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q, texNawias } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

const gcd = (a, b) => {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) [a, b] = [b, a % b];
  return a;
};

/** „Ładna” odpowiedź: mianownik co najwyżej 12. */
const ladna = (v) => Math.abs(v.n) <= 100000 && v.d <= 12;

/** Liczba w LaTeX: połówki z przecinkiem dziesiętnym (2{,}5), inne ułamki jako \frac. */
function dz(v) {
  const x = Q.z(v);
  if (x.d === 1) return String(x.n);
  if (x.d === 2) {
    const m = Math.abs(x.n);
    return `${x.n < 0 ? "-" : ""}${Math.floor(m / 2)}{,}5`;
  }
  return x.tex();
}

/** Liczba w nawiasie, gdy jest ujemna (do wstawiania w działania). */
const nw = (v) => (Q.z(v).ujemna ? `(${dz(v)})` : dz(v));

/** Punkt w LaTeX: (3, -2) albo (1{,}5; -2), gdy któraś współrzędna ma przecinek. */
const pkt = (x, y) => `(${dz(x)}${Q.z(x).calkowita && Q.z(y).calkowita ? ", " : "; "}${dz(y)})`;

/** Wyrażenie liniowe z listy [współczynnik, symbol]; symbol "" to wyraz wolny: suma([[2, "x"], [-1, "y"], [3, ""]]) = "2x - y + 3". */
function suma(czlony) {
  let s = "";
  for (const [c, v] of czlony) {
    const x = Q.z(c);
    if (x.zero) continue;
    const abs = x.ujemna ? x.neg() : x;
    const liczba = v !== "" && abs.eq(1) ? "" : abs.tex();
    if (s === "") s = `${x.ujemna ? "-" : ""}${liczba}${v}`;
    else s += ` ${x.ujemna ? "-" : "+"} ${liczba}${v}`;
  }
  return s || "0";
}

/** Kwadrat różnicy z całkowitą współrzędną środka: kw("x", 3) = "(x - 3)^2", kw("y", -2) = "(y + 2)^2", kw("x", 0) = "x^2". */
const kw = (zm, c) => (c === 0 ? `${zm}^2` : c > 0 ? `(${zm} - ${c})^2` : `(${zm} + ${-c})^2`);

/** Równanie okręgu w postaci kanonicznej o środku (a, b) i prawej stronie rhs. */
const okrag = (a, b, rhs) => `${kw("x", a)} + ${kw("y", b)} = ${rhs}`;

/** Losowa liczba z [min, max] bez zera. */
const bezZera = (r, min, max) => r.intBez(min, max, 0);

/** Nazwy końców odcinka. */
const NAZWY = [["A", "B"], ["K", "L"], ["M", "N"], ["C", "D"]];

// --- Zadania i ściągi

/** „x − a” z liczbą bez nawiasu: x − 3, x + 6 (zamiast x − (−6)), samo x dla a = 0. */
const zmMinus = (v, a) => (a === 0 ? v : a < 0 ? `${v} + ${-a}` : `${v} - ${a}`);

export default {
  tematy: [
    // ------------------------------------------------------------------ 6.1
    {
      id: "odcinek",
      nazwa: "Odcinek w układzie współrzędnych",
      sciaga: [
        {
          nazwa: "Długość odcinka",
          slownie: "Odcinek $AB$ jest przeciwprostokątną trójkąta prostokątnego, którego przyprostokątne to różnice współrzędnych. Z twierdzenia Pitagorasa dostajemy wzór na odległość dwóch punktów.",
          tex: "|AB|=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}\\qquad\\Delta x=x_B-x_A\\qquad\\Delta y=y_B-y_A",
          rysunek: `<svg viewBox="0 0 296 296"><path class="siatka" d="M12 12V284M46 12V284M80 12V284M114 12V284M148 12V284M182 12V284M216 12V284M250 12V284M284 12V284M12 284H284M12 250H284M12 216H284M12 182H284M12 148H284M12 114H284M12 80H284M12 46H284M12 12H284"/><path class="os" d="M12 250H284M46 284V12"/><path class="os" d="M278 246.5L284 250L278 253.5M42.5 18L46 12L49.5 18"/><text class="tm" x="282" y="245" text-anchor="end">x</text><text class="tm" x="52" y="21" text-anchor="start">y</text><text class="tm" x="12" y="263" text-anchor="middle">−1</text><text class="tm" x="80" y="263" text-anchor="middle">1</text><text class="tm" x="114" y="263" text-anchor="middle">2</text><text class="tm" x="148" y="263" text-anchor="middle">3</text><text class="tm" x="182" y="263" text-anchor="middle">4</text><text class="tm" x="216" y="263" text-anchor="middle">5</text><text class="tm" x="250" y="263" text-anchor="middle">6</text><text class="tm" x="42" y="288" text-anchor="end">−1</text><text class="tm" x="42" y="220" text-anchor="end">1</text><text class="tm" x="42" y="186" text-anchor="end">2</text><text class="tm" x="42" y="152" text-anchor="end">3</text><text class="tm" x="42" y="118" text-anchor="end">4</text><text class="tm" x="42" y="84" text-anchor="end">5</text><text class="tm" x="42" y="50" text-anchor="end">6</text><path class="p" d="M80 182L182 182"/><path class="p" d="M182 182L182 46"/><path class="a" d="M80 182L182 46"/><path class="l" d="M174 182L174 174L182 174"/><circle class="k" cx="80" cy="182" r="3.5"/><circle class="k" cx="182" cy="46" r="3.5"/><text class="t" x="80" y="202" text-anchor="middle">A(1; 2)</text><text class="t" x="182" y="36" text-anchor="middle">B(4; 6)</text><text class="t" x="131" y="202" text-anchor="middle">Δx = 3</text><text class="t" x="190" y="119" text-anchor="start">Δy = 4</text><text class="ta" x="125" y="112" text-anchor="end">5</text></svg>`,
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – końce odcinka, $\\Delta x$, $\\Delta y$ – różnice współrzędnych.",
          przyklad: "Dla $A=(1, 2)$ i $B=(4, 6)$: $\\Delta x=3$, $\\Delta y=4$, więc $|AB|=\\sqrt{3^2+4^2}=\\sqrt{25}=5$.",
          uwaga: "Różnice są podnoszone do kwadratu, więc kolejność odejmowania nie ma znaczenia. Nie zapomnij o pierwiastku na końcu.",
        },
        {
          nazwa: "Środek odcinka",
          slownie: "Współrzędne środka odcinka to średnie arytmetyczne odpowiednich współrzędnych jego końców.",
          tex: "x_S=\\frac{x_A+x_B}{2}\\qquad y_S=\\frac{y_A+y_B}{2}",
          rysunek: `<svg viewBox="0 0 304 192"><path class="siatka" d="M12 12V180M40 12V180M68 12V180M96 12V180M124 12V180M152 12V180M180 12V180M208 12V180M236 12V180M264 12V180M292 12V180M12 180H292M12 152H292M12 124H292M12 96H292M12 68H292M12 40H292M12 12H292"/><path class="os" d="M12 124H292M96 180V12"/><path class="os" d="M286 120.5L292 124L286 127.5M92.5 18L96 12L99.5 18"/><text class="tm" x="290" y="119" text-anchor="end">x</text><text class="tm" x="102" y="21" text-anchor="start">y</text><text class="tm" x="12" y="137" text-anchor="middle">−3</text><text class="tm" x="40" y="137" text-anchor="middle">−2</text><text class="tm" x="68" y="137" text-anchor="middle">−1</text><text class="tm" x="124" y="137" text-anchor="middle">1</text><text class="tm" x="152" y="137" text-anchor="middle">2</text><text class="tm" x="180" y="137" text-anchor="middle">3</text><text class="tm" x="208" y="137" text-anchor="middle">4</text><text class="tm" x="236" y="137" text-anchor="middle">5</text><text class="tm" x="264" y="137" text-anchor="middle">6</text><text class="tm" x="92" y="184" text-anchor="end">−2</text><text class="tm" x="92" y="156" text-anchor="end">−1</text><text class="tm" x="92" y="100" text-anchor="end">1</text><text class="tm" x="92" y="72" text-anchor="end">2</text><text class="tm" x="92" y="44" text-anchor="end">3</text><path class="l" d="M40 40L264 152"/><circle class="k" cx="40" cy="40" r="3.5"/><circle class="k" cx="264" cy="152" r="3.5"/><circle class="k" cx="152" cy="96" r="4"/><text class="t" x="40" y="30" text-anchor="middle">A(−2; 3)</text><text class="t" x="264" y="174" text-anchor="middle">B(6; −1)</text><text class="ta" x="160" y="87" text-anchor="start">S(2; 1)</text></svg>`,
          litery: "$S=(x_S, y_S)$ – środek odcinka $AB$.",
          przyklad: "Dla $A=(-2, 3)$ i $B=(6, -1)$: $x_S=\\frac{-2+6}{2}=2$, $y_S=\\frac{3+(-1)}{2}=1$, czyli $S=(2, 1)$.",
          uwaga: "Dodajemy współrzędne, a nie je odejmujemy. Różnica podzielona przez $2$ to połowa długości odcinka, a nie jego środek.",
        },
        {
          nazwa: "Drugi koniec odcinka",
          slownie: "Gdy znasz środek $S$ i jeden koniec $A$, drugi koniec $B$ jest punktem symetrycznym do $A$ względem $S$. Z wzoru na środek wyznacz współrzędne $B$.",
          tex: "x_B=2x_S-x_A\\qquad y_B=2y_S-y_A",
          rysunek: `<svg viewBox="0 0 304 304"><path class="siatka" d="M12 12V292M40 12V292M68 12V292M96 12V292M124 12V292M152 12V292M180 12V292M208 12V292M236 12V292M264 12V292M292 12V292M12 292H292M12 264H292M12 236H292M12 208H292M12 180H292M12 152H292M12 124H292M12 96H292M12 68H292M12 40H292M12 12H292"/><path class="os" d="M12 264H292M40 292V12"/><path class="os" d="M286 260.5L292 264L286 267.5M36.5 18L40 12L43.5 18"/><text class="tm" x="290" y="259" text-anchor="end">x</text><text class="tm" x="46" y="21" text-anchor="start">y</text><text class="tm" x="12" y="277" text-anchor="middle">−1</text><text class="tm" x="68" y="277" text-anchor="middle">1</text><text class="tm" x="96" y="277" text-anchor="middle">2</text><text class="tm" x="124" y="277" text-anchor="middle">3</text><text class="tm" x="152" y="277" text-anchor="middle">4</text><text class="tm" x="180" y="277" text-anchor="middle">5</text><text class="tm" x="208" y="277" text-anchor="middle">6</text><text class="tm" x="236" y="277" text-anchor="middle">7</text><text class="tm" x="264" y="277" text-anchor="middle">8</text><text class="tm" x="36" y="296" text-anchor="end">−1</text><text class="tm" x="36" y="240" text-anchor="end">1</text><text class="tm" x="36" y="212" text-anchor="end">2</text><text class="tm" x="36" y="184" text-anchor="end">3</text><text class="tm" x="36" y="156" text-anchor="end">4</text><text class="tm" x="36" y="128" text-anchor="end">5</text><text class="tm" x="36" y="100" text-anchor="end">6</text><text class="tm" x="36" y="72" text-anchor="end">7</text><text class="tm" x="36" y="44" text-anchor="end">8</text><path class="l" d="M68 208L152 124"/><path class="p" d="M152 124L236 40"/><path class="l" d="M107.2 163.2L112.8 168.8"/><circle class="k" cx="68" cy="208" r="3.5"/><circle class="k" cx="152" cy="124" r="3.5"/><circle fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8" cx="236" cy="40" r="4"/><text class="t" x="76" y="226" text-anchor="start">A(1; 2)</text><text class="t" x="162" y="140" text-anchor="start">S(4; 5)</text><text class="ta" x="226" y="36" text-anchor="end">B(7; 8)</text></svg>`,
          litery: "$S=(x_S, y_S)$ – środek odcinka, $A=(x_A, y_A)$ – znany koniec, $B=(x_B, y_B)$ – szukany koniec.",
          przyklad: "Dla $A=(1, 2)$ i $S=(4, 5)$: $x_B=2\\cdot 4-1=7$, $y_B=2\\cdot 5-2=8$, czyli $B=(7, 8)$.",
          uwaga: "Sprawdź wynik: środek odcinka $AB$ musi wyjść w $S$. Tu $\\frac{1+7}{2}=4$ i $\\frac{2+8}{2}=5$.",
        },
        {
          nazwa: "Odcinek równoległy do osi",
          slownie: "Odcięta punktu to jego współrzędna $x$, a rzędna to jego współrzędna $y$. Gdy końce mają równe rzędne, odcinek jest poziomy, a gdy równe odcięte – pionowy. Wtedy długość to wartość bezwzględna różnicy tych współrzędnych, które się różnią.",
          tex: "|AB|=|x_B-x_A|\\qquad|AB|=|y_B-y_A|",
          litery: "Pierwszy wzór dla odcinka poziomego ($y_A=y_B$), drugi dla pionowego ($x_A=x_B$).",
          przyklad: "Dla $A=(-3, 2)$ i $B=(5, 2)$ odcinek jest poziomy: $|AB|=|5-(-3)|=8$.",
          uwaga: "Długość nie może być ujemna, więc przy odejmowaniu używamy wartości bezwzględnej.",
        },
        {
          nazwa: "Rodzaj trójkąta ze współrzędnych",
          slownie: "Policz długości trzech boków. Gdy dwa boki są równe, trójkąt jest równoramienny. Gdy kwadrat najdłuższego boku jest równy sumie kwadratów dwóch pozostałych, trójkąt jest prostokątny (twierdzenie odwrotne do twierdzenia Pitagorasa).",
          tex: "|AC|=|BC|\\qquad c^2=a^2+b^2",
          rysunek: `<svg viewBox="0 0 296 262"><path class="siatka" d="M12 12V250M46 12V250M80 12V250M114 12V250M148 12V250M182 12V250M216 12V250M250 12V250M284 12V250M12 250H284M12 216H284M12 182H284M12 148H284M12 114H284M12 80H284M12 46H284M12 12H284"/><path class="os" d="M12 216H284M46 250V12"/><path class="os" d="M278 212.5L284 216L278 219.5M42.5 18L46 12L49.5 18"/><text class="tm" x="282" y="211" text-anchor="end">x</text><text class="tm" x="52" y="21" text-anchor="start">y</text><text class="tm" x="12" y="229" text-anchor="middle">−1</text><text class="tm" x="80" y="229" text-anchor="middle">1</text><text class="tm" x="114" y="229" text-anchor="middle">2</text><text class="tm" x="148" y="229" text-anchor="middle">3</text><text class="tm" x="182" y="229" text-anchor="middle">4</text><text class="tm" x="216" y="229" text-anchor="middle">5</text><text class="tm" x="250" y="229" text-anchor="middle">6</text><text class="tm" x="42" y="254" text-anchor="end">−1</text><text class="tm" x="42" y="186" text-anchor="end">1</text><text class="tm" x="42" y="152" text-anchor="end">2</text><text class="tm" x="42" y="118" text-anchor="end">3</text><text class="tm" x="42" y="84" text-anchor="end">4</text><text class="tm" x="42" y="50" text-anchor="end">5</text><path class="w" d="M80 182L216 182L80 80Z"/><path class="l" d="M80 182L216 182"/><path class="l" d="M80 182L80 80"/><path class="a" d="M216 182L80 80"/><path class="l" d="M88 182L88 174L80 174"/><circle class="k" cx="80" cy="182" r="3.5"/><circle class="k" cx="216" cy="182" r="3.5"/><circle class="k" cx="80" cy="80" r="3.5"/><text class="t" x="80" y="202" text-anchor="middle">A(1; 1)</text><text class="t" x="216" y="202" text-anchor="middle">B(5; 1)</text><text class="t" x="88" y="72" text-anchor="start">C(1; 4)</text><text class="t" x="148" y="201" text-anchor="middle">4</text><text class="t" x="71" y="136" text-anchor="end">3</text><text class="ta" x="156" y="129" text-anchor="start">5</text></svg>`,
          litery: "Pierwszy warunek – trójkąt równoramienny. Drugi – prostokątny: $c$ to najdłuższy bok, $a$ i $b$ to pozostałe boki.",
          przyklad: "Dla $A=(1, 1)$, $B=(5, 1)$, $C=(1, 4)$: $|AB|=4$, $|AC|=3$, $|BC|=\\sqrt{4^2+3^2}=5$. Ponieważ $5^2=4^2+3^2$, trójkąt jest prostokątny, a jego obwód to $4+3+5=12$.",
          uwaga: "Do porównania wystarczą kwadraty długości, nie musisz liczyć pierwiastków. Sprawdzaj najdłuższy bok.",
        },
        {
          nazwa: "Czwarty wierzchołek równoległoboku",
          slownie: "Przekątne równoległoboku przecinają się w ich wspólnym środku. Dla równoległoboku $ABCD$ środek przekątnej $AC$ jest więc środkiem przekątnej $BD$. Znasz trzy wierzchołki? Czwarty wyznacz tak jak drugi koniec odcinka.",
          tex: "x_D=x_A+x_C-x_B\\qquad y_D=y_A+y_C-y_B",
          litery: "$A$, $B$, $C$, $D$ – kolejne wierzchołki równoległoboku $ABCD$.",
          przyklad: "Dla $A=(-2, 1)$, $B=(4, -1)$, $C=(6, 3)$: środek $AC$ to $S=(2, 2)$. Stąd $D=(2\\cdot 2-4,\\ 2\\cdot 2-(-1))=(0, 5)$.",
          uwaga: "Wierzchołki są w kolejności $A, B, C, D$, więc $AC$ i $BD$ to przekątne, a nie boki.",
        },
      ],
      jak: [
        "Zapisz współrzędne końców odcinka: $A=(x_A, y_A)$ i $B=(x_B, y_B)$.",
        "Długość: oblicz $\\Delta x$ i $\\Delta y$, podnieś je do kwadratu, dodaj i wyciągnij pierwiastek.",
        "Środek: dodaj współrzędne $x$ obu końców i podziel przez $2$, tak samo dla współrzędnych $y$.",
        "Gdy znasz środek i jeden koniec, pomnóż współrzędne środka przez $2$ i odejmij współrzędne znanego końca.",
        "Trójkąt: policz długości wszystkich boków i porównaj ich kwadraty (równość boków, twierdzenie Pitagorasa).",
        "Równoległobok: przekątne mają wspólny środek. Policz środek jednej przekątnej i wyznacz drugi koniec drugiej.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Dane są punkty $A = (-2, 1)$ i $B = (4, 9)$. Długość odcinka $AB$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$14$", "$10$", "$100$", "$\\sqrt{104}$"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Dane są punkty $A = (-4, 7)$ i $B = (10, -3)$. Środek odcinka $AB$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(6, 4)$", "$(7, -5)$", "$(-3, -2)$", "$(3, 2)$"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Punkt $S = (2, -1)$ jest środkiem odcinka $AB$, gdzie $A = (-3, 4)$. Punkt $B$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(-1, 3)$", "$(5, -5)$", "$(7, -6)$", "$(-8, 9)$"],
          poprawna: 2,
        },
        {
          nr: "4",
          tresc: "Dane są punkty $A = (1, 1)$ i $B = (7, 9)$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Długość odcinka $AB$ jest równa $10$.", litery: "PF", poprawna: 0 },
            { tekst: "Odcinek $AB$ jest równoległy do osi $OY$.", litery: "PF", poprawna: 1 },
            { tekst: "Środek odcinka $AB$ ma współrzędne $(4, 5)$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "5",
          tresc: "Dane są punkty $A = (2, 1)$ i $B = (7, y)$, gdzie $y > 1$. Odcinek $AB$ ma długość $13$. Liczba $y$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$13$", "$12$", "$-11$", "$144$"],
          poprawna: 0,
        },
        {
          nr: "6",
          tresc: "Dane są punkty $A = (-3, 2)$ i $B = (5, 2)$. Długość odcinka $AB$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$", "$8$", "$4$", "$\\sqrt{34}$"],
          poprawna: 1,
        },
        {
          nr: "7",
          tresc: "Punkt $S = (4, -1)$ jest środkiem odcinka $AB$, gdzie $A = (a, 3)$ i $B = (7, b)$. Liczby $a$ i $b$ są równe: **Wybierz właściwą odpowiedź.**",
          opcje: ["$a = 11$, $b = -5$", "$a = 1$, $b = 1$", "$a = 1$, $b = -5$", "$a = -1$, $b = 5$"],
          poprawna: 2,
        },
        {
          nr: "8",
          tresc: "Wierzchołki trójkąta $ABC$ mają współrzędne $A = (0, 0)$, $B = (6, 0)$, $C = (0, 8)$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Bok $BC$ ma długość $10$.", litery: "PF", poprawna: 0 },
            { tekst: "Trójkąt $ABC$ jest równoramienny.", litery: "PF", poprawna: 1 },
            { tekst: "Trójkąt $ABC$ jest prostokątny.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "9",
          punkty: 2,
          tresc: "Dane są punkty $A = (-3, -1)$ i $B = (9, 4)$. Oblicz długość odcinka $AB$ i podaj współrzędne jego środka. **Zapisz obliczenia.**",
          rozwiazanie: "Różnice współrzędnych: $x_B - x_A = 9 - (-3) = 12$ oraz $y_B - y_A = 4 - (-1) = 5$.\n\nDługość: $|AB| = \\sqrt{12^2 + 5^2} = \\sqrt{144 + 25} = \\sqrt{169} = 13$.\n\nŚrodek: $x_S = \\frac{-3 + 9}{2} = 3$ oraz $y_S = \\frac{-1 + 4}{2} = \\frac{3}{2}$.\n\nOdpowiedź: $|AB| = 13$, $S = \\left(3, \\frac{3}{2}\\right)$.",
        },
        {
          nr: "10",
          punkty: 3,
          tresc: "Wierzchołki trójkąta $ABC$ mają współrzędne $A = (1, 1)$, $B = (7, 1)$, $C = (4, 5)$. Sprawdź, czy ten trójkąt jest równoramienny, i oblicz jego obwód. **Zapisz obliczenia.**",
          rozwiazanie: "Bok $AB$ jest poziomy (równe rzędne): $|AB| = 7 - 1 = 6$.\n\n$|AC| = \\sqrt{(4 - 1)^2 + (5 - 1)^2} = \\sqrt{9 + 16} = 5$.\n\n$|BC| = \\sqrt{(4 - 7)^2 + (5 - 1)^2} = \\sqrt{9 + 16} = 5$.\n\nBoki $AC$ i $BC$ mają równe długości, więc trójkąt jest równoramienny. Obwód: $6 + 5 + 5 = 16$.\n\nOdpowiedź: trójkąt jest równoramienny, obwód jest równy $16$.",
        },
        {
          nr: "11",
          punkty: 3,
          tresc: "Dane są punkty $A = (-1, 2)$, $B = (3, -1)$, $C = (6, 3)$. Wykaż, że trójkąt $ABC$ jest prostokątny i równoramienny, i oblicz jego pole. **Zapisz obliczenia.**",
          rozwiazanie: "Obliczamy kwadraty długości boków:\n\n$|AB|^2 = (3 - (-1))^2 + (-1 - 2)^2 = 16 + 9 = 25$, więc $|AB| = 5$.\n\n$|BC|^2 = (6 - 3)^2 + (3 - (-1))^2 = 9 + 16 = 25$, więc $|BC| = 5$.\n\n$|AC|^2 = (6 - (-1))^2 + (3 - 2)^2 = 49 + 1 = 50$.\n\nBoki $AB$ i $BC$ są równe, więc trójkąt jest równoramienny. Ponadto $|AB|^2 + |BC|^2 = 25 + 25 = 50 = |AC|^2$, więc z twierdzenia odwrotnego do twierdzenia Pitagorasa trójkąt jest prostokątny (kąt prosty przy wierzchołku $B$).\n\nPrzyprostokątne mają długość $5$, więc pole to $\\frac{1}{2}\\cdot 5\\cdot 5 = \\frac{25}{2}$.\n\nOdpowiedź: trójkąt jest prostokątny i równoramienny, jego pole jest równe $\\frac{25}{2} = 12{,}5$.",
        },
        {
          nr: "12",
          punkty: 2,
          tresc: "Dane są trzy kolejne wierzchołki równoległoboku $ABCD$: $A = (-2, 1)$, $B = (4, -1)$, $C = (6, 3)$. Wyznacz współrzędne wierzchołka $D$. **Zapisz obliczenia.**",
          rozwiazanie: "Przekątne równoległoboku mają wspólny środek. Środek przekątnej $AC$: $S = \\left(\\frac{-2 + 6}{2}, \\frac{1 + 3}{2}\\right) = (2, 2)$.\n\nPunkt $S$ jest też środkiem przekątnej $BD$, więc $x_D = 2\\cdot 2 - 4 = 0$ oraz $y_D = 2\\cdot 2 - (-1) = 5$.\n\nOdpowiedź: $D = (0, 5)$.",
        },
      ],
      generatory: [
        {
          id: "odcinek-dlugosc",
          nazwa: "Długość odcinka",
          opis: "Oblicz długość odcinka o danych końcach (wynik całkowity).",
          generuj(r) {
            const [p, s] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [3, 4], [4, 3], [6, 8], [8, 6], [3, 0], [0, 6]]);
            const dx = p * r.znak(), dy = s * r.znak();
            const pocz = (d) => r.int(Math.max(-10, -10 - d), Math.min(10, 10 - d));
            const xa = pocz(dx), ya = pocz(dy), xb = xa + dx, yb = ya + dy;
            const d = Math.sqrt(dx * dx + dy * dy);
            const [A, B] = r.pick(NAZWY);
            return {
              tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$. Oblicz długość odcinka $${A}${B}$.`,
              pola: [{ id: "d", typ: "liczba", etykieta: `$|${A}${B}| =$` }],
              odpowiedz: { d: q(d) },
              wynik: `$|${A}${B}| = ${d}$`,
              rozwiazanie: [
                `Różnice współrzędnych: $x_${B} - x_${A} = ${xb} - ${nw(xa)} = ${dx}$ oraz $y_${B} - y_${A} = ${yb} - ${nw(ya)} = ${dy}$.`,
                `$|${A}${B}| = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2} = \\sqrt{${nw(dx)}^2 + ${nw(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${dx * dx + dy * dy}} = ${d}$.`,
              ],
            };
          },
        },
        {
          id: "odcinek-srodek",
          nazwa: "Środek i koniec odcinka",
          opis: "Oblicz współrzędne środka odcinka albo drugiego końca, gdy znasz środek i jeden koniec.",
          generuj(r) {
            let xa, ya, xb, yb;
            do {
              xa = r.int(-9, 9); ya = r.int(-9, 9); xb = r.int(-9, 9); yb = r.int(-9, 9);
            } while (xa === xb && ya === yb);
            const xs = q(xa + xb, 2), ys = q(ya + yb, 2);
            const [A, B] = r.pick(NAZWY);
            if (r.chance()) {
              return {
                tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$. Oblicz współrzędne środka $S$ odcinka $${A}${B}$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x_S =$" }, { id: "y", typ: "liczba", etykieta: "$y_S =$" }],
                odpowiedz: { x: xs, y: ys },
                wynik: `$S = ${pkt(xs, ys)}$`,
                rozwiazanie: [
                  `$x_S = \\frac{x_${A} + x_${B}}{2} = \\frac{${xa} + ${nw(xb)}}{2} = ${dz(xs)}$.`,
                  `$y_S = \\frac{y_${A} + y_${B}}{2} = \\frac{${ya} + ${nw(yb)}}{2} = ${dz(ys)}$.`,
                  `Środek odcinka: $S = ${pkt(xs, ys)}$.`,
                ],
              };
            }
            return {
              tresc: `Punkt $S = ${pkt(xs, ys)}$ jest środkiem odcinka $${A}${B}$, gdzie $${A} = ${pkt(xa, ya)}$. Oblicz współrzędne punktu $${B}$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: `$x_${B} =$` }, { id: "y", typ: "liczba", etykieta: `$y_${B} =$` }],
              odpowiedz: { x: q(xb), y: q(yb) },
              wynik: `$${B} = ${pkt(xb, yb)}$`,
              rozwiazanie: [
                `Ze wzoru na środek: $x_${B} = 2x_S - x_${A} = 2\\cdot ${nw(xs)} - ${nw(xa)} = ${xb}$.`,
                `$y_${B} = 2y_S - y_${A} = 2\\cdot ${nw(ys)} - ${nw(ya)} = ${yb}$.`,
                `Drugi koniec odcinka: $${B} = ${pkt(xb, yb)}$.`,
              ],
            };
          },
        },
        {
          id: "odcinek-trojkat",
          nazwa: "Obwód trójkąta",
          opis: "Oblicz obwód trójkąta o danych wierzchołkach (długości boków są liczbami całkowitymi).",
          generuj(r) {
            const [p, h0] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [3, 4], [4, 3], [5, 12]]);
            const h = h0 * r.znak();
            const L = Math.sqrt(p * p + h * h);
            const x0 = r.int(-10, 10 - 2 * p);
            const y0 = r.int(Math.max(-10, -10 - h), Math.min(10, 10 - h));
            let pts = [[x0, y0], [x0 + 2 * p, y0], [x0 + p, y0 + h]];
            if (r.chance()) pts = pts.map(([x, y]) => [y, x]);
            pts = r.shuffle(pts);
            const nazwy = ["A", "B", "C"];
            const bok = (i, j) => {
              const [P, Q] = [nazwy[i], nazwy[j]];
              const dx = pts[j][0] - pts[i][0], dy = pts[j][1] - pts[i][1];
              const d = Math.sqrt(dx * dx + dy * dy);
              return { d, tex: `$|${P}${Q}| = \\sqrt{(${pts[j][0]} - ${nw(pts[i][0])})^2 + (${pts[j][1]} - ${nw(pts[i][1])})^2} = \\sqrt{${nw(dx)}^2 + ${nw(dy)}^2} = \\sqrt{${dx * dx + dy * dy}} = ${d}$.` };
            };
            const b1 = bok(0, 1), b2 = bok(1, 2), b3 = bok(2, 0);
            const obwod = 2 * p + 2 * L;
            return {
              tresc: `Wierzchołki trójkąta $ABC$ mają współrzędne $A = ${pkt(...pts[0])}$, $B = ${pkt(...pts[1])}$, $C = ${pkt(...pts[2])}$. Oblicz obwód tego trójkąta.`,
              pola: [{ id: "o", typ: "liczba", etykieta: "Obwód $=$" }],
              odpowiedz: { o: q(obwod) },
              wynik: `Obwód $= ${obwod}$`,
              rozwiazanie: [
                `Długości boków liczymy ze wzoru na długość odcinka: ${b1.tex}`,
                b2.tex,
                b3.tex,
                `Obwód: $${b1.d} + ${b2.d} + ${b3.d} = ${obwod}$.`,
              ],
            };
          },
        },
        {
          id: "odcinek-parametr",
          nazwa: "Odcinek o danej długości",
          opis: "Znajdź brakującą współrzędną końca odcinka, gdy znasz jego długość.",
          generuj(r) {
            const [dx, dy] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5]]);
            const d = Math.sqrt(dx * dx + dy * dy);
            const xa = r.int(-6, 6), ya = r.int(-6, 6);
            const [A, B] = r.pick(NAZWY);
            if (r.chance()) {
              const xb = xa + dx * r.znak(), y = ya + dy;
              return {
                tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = (${xb}, y)$, gdzie $y > ${ya}$. Odcinek $${A}${B}$ ma długość $${d}$. Oblicz $y$.`,
                pola: [{ id: "y", typ: "liczba", etykieta: "$y =$" }],
                odpowiedz: { y: q(y) },
                wynik: `$y = ${y}$`,
                rozwiazanie: [
                  `Z wzoru na długość odcinka: $(${xb} - ${nw(xa)})^2 + (${zmMinus("y", ya)})^2 = ${d}^2$.`,
                  `Stąd $${dx * dx} + (${zmMinus("y", ya)})^2 = ${d * d}$, więc $(${zmMinus("y", ya)})^2 = ${dy * dy}$.`,
                  `Ponieważ $y > ${ya}$, mamy $${zmMinus("y", ya)} = ${dy}$, czyli $y = ${y}$.`,
                ],
              };
            }
            const yb = ya + dy * r.znak(), x = xa + dx;
            return {
              tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = (x, ${yb})$, gdzie $x > ${xa}$. Odcinek $${A}${B}$ ma długość $${d}$. Oblicz $x$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x =$" }],
              odpowiedz: { x: q(x) },
              wynik: `$x = ${x}$`,
              rozwiazanie: [
                `Z wzoru na długość odcinka: $(${zmMinus("x", xa)})^2 + (${yb} - ${nw(ya)})^2 = ${d}^2$.`,
                `Stąd $(${zmMinus("x", xa)})^2 + ${dy * dy} = ${d * d}$, więc $(${zmMinus("x", xa)})^2 = ${dx * dx}$.`,
                `Ponieważ $x > ${xa}$, mamy $${zmMinus("x", xa)} = ${dx}$, czyli $x = ${x}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.2
    {
      id: "kierunkowa",
      nazwa: "Równanie kierunkowe prostej",
      sciaga: [
        {
          nazwa: "Postać kierunkowa",
          slownie: "Prosta, która nie jest pionowa, ma równanie $y=ax+b$. Współczynnik $a$ mówi, o ile zmienia się $y$, gdy $x$ rośnie o $1$.",
          tex: "y=ax+b",
          wykres: { x: [-2, 5], y: [-5, 6], funkcje: [{ wzor: "2*x-3", podpis: "y = 2x − 3" }], punkty: [{ x: 0, y: -3, podpis: "b = −3", gdzie: "prawo-dol" }] },
          litery: "$a$ – współczynnik kierunkowy, $b$ – wyraz wolny: prosta przecina oś $OY$ w punkcie $(0, b)$.",
          przyklad: "Prosta $y=2x-3$ ma $a=2$ i $b=-3$, więc przecina oś $OY$ w punkcie $(0, -3)$.",
          uwaga: "Gdy $a>0$, prosta rośnie, a gdy $a<0$, maleje. Prosta pionowa $x=c$ nie ma równania kierunkowego. Punkt leży na prostej, gdy jego współrzędne spełniają równanie: dla $(2, 1)$ mamy $2\\cdot 2-3=1$, więc leży na tej prostej.",
        },
        {
          nazwa: "Współczynnik z dwóch punktów",
          slownie: "Dla prostej przez punkty $A$ i $B$ o różnych współrzędnych $x$ współczynnik kierunkowy to iloraz różnicy współrzędnych $y$ przez różnicę współrzędnych $x$.",
          tex: "a=\\frac{y_B-y_A}{x_B-x_A}\\qquad x_A\\neq x_B",
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – dwa punkty prostej.",
          przyklad: "Dla $A=(1, 2)$ i $B=(4, 8)$: $a=\\frac{8-2}{4-1}=2$.",
          uwaga: "W liczniku i w mianowniku odejmuj w tej samej kolejności: od punktu $B$ odejmij punkt $A$ w obu różnicach.",
        },
        {
          nazwa: "Prosta przez dwa punkty",
          slownie: "Oblicz $a$ z dwóch punktów, potem podstaw współrzędne jednego z nich do $y=ax+b$ i wyznacz $b$.",
          tex: "y=ax+b\\qquad y_A=ax_A+b",
          wykres: { x: [-3, 5], y: [-3, 11], funkcje: [{ wzor: "2*x+3", podpis: "y = 2x + 3" }], punkty: [{ x: -1, y: 1, podpis: "A(−1; 1)", gdzie: "lewo-gora" }, { x: 3, y: 9, podpis: "B(3; 9)", gdzie: "prawo-dol" }], podzialkaY: 2 },
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – dwa punkty prostej, $b$ – szukany wyraz wolny.",
          przyklad: "Dla $A=(-1, 1)$ i $B=(3, 9)$: $a=\\frac{9-1}{3-(-1)}=2$. Z punktu $A$: $1=2\\cdot(-1)+b$, więc $b=3$ i $y=2x+3$.",
          uwaga: "Dla sprawdzenia podstaw drugi punkt: $2\\cdot 3+3=9$. Zgadza się. Gdy $x_A=x_B$, prosta jest pionowa i ma równanie $x=x_A$.",
        },
        {
          nazwa: "Prosta o danym a przez punkt",
          slownie: "Znasz współczynnik kierunkowy $a$ i jeden punkt $P$ prostej? Podstaw współrzędne punktu $P$ do $y=ax+b$ i wyznacz $b$. Możesz też od razu użyć wzoru z nawiasem.",
          tex: "y=ax+b\\qquad y=a(x-x_0)+y_0",
          litery: "$P=(x_0, y_0)$ – punkt, przez który przechodzi prosta.",
          przyklad: "Dla $a=2$ i $P=(3, 1)$: $1=2\\cdot 3+b$, więc $b=-5$ i $y=2x-5$. Ze wzoru z nawiasem: $y=2(x-3)+1=2x-5$.",
          uwaga: "W nawiasie jest $x-x_0$, więc dla $x_0=-3$ dostajesz $x+3$.",
        },
        {
          nazwa: "Prosta pozioma i pionowa",
          slownie: "Gdy $a=0$, prosta jest pozioma, ma równanie $y=b$ i jest równoległa do osi $OX$. Prosta pionowa ma równanie $x=c$ i jest równoległa do osi $OY$. Nie da się jej zapisać w postaci $y=ax+b$.",
          tex: "y=b\\qquad x=c",
          litery: "Pierwsze równanie: prosta pozioma. Drugie: prosta pionowa.",
          przyklad: "Prosta $y=3$ przechodzi przez punkty $(-2, 3)$ i $(5, 3)$. Prosta $x=-1$ przechodzi przez punkty $(-1, 0)$ i $(-1, 4)$.",
          uwaga: "W prostej $y=3$ każdy punkt ma rzędną $3$, a odciętą dowolną. W prostej $x=-1$ jest odwrotnie.",
        },
        {
          nazwa: "Punkty przecięcia z osiami",
          slownie: "Prosta $y=ax+b$ przecina oś $OY$ w punkcie, gdzie $x=0$. Z osią $OX$ przecina się tam, gdzie $y=0$. Wtedy rozwiązujesz równanie $ax+b=0$.",
          tex: "OY:\\ (0, b)\\qquad OX:\\ \\left(-\\frac{b}{a}, 0\\right)",
          litery: "Drugi wzór ma sens dla $a\\neq0$.",
          przyklad: "Dla $y=2x-6$: z osią $OY$ w punkcie $(0, -6)$. Z osią $OX$: $0=2x-6$, więc $x=3$ i punkt $(3, 0)$.",
          uwaga: "Liczba $x$, dla której $y=0$, to miejsce zerowe prostej. Dla $a=0$ prosta nie przecina osi $OX$ (albo się z nią pokrywa).",
        },
        {
          nazwa: "Proste równoległe i prostopadłe",
          slownie: "Proste $y=a_1x+b_1$ i $y=a_2x+b_2$ są równoległe, gdy mają równe współczynniki kierunkowe, a prostopadłe, gdy iloczyn tych współczynników jest równy $-1$.",
          tex: "a_1=a_2\\qquad a_1\\cdot a_2=-1",
          rysunek: `<svg viewBox="0 0 312 264"><path class="siatka" d="M12 12V252M36 12V252M60 12V252M84 12V252M108 12V252M132 12V252M156 12V252M180 12V252M204 12V252M228 12V252M252 12V252M276 12V252M300 12V252M12 252H300M12 228H300M12 204H300M12 180H300M12 156H300M12 132H300M12 108H300M12 84H300M12 60H300M12 36H300M12 12H300"/><path class="os" d="M12 132H300M108 252V12"/><path class="os" d="M294 128.5L300 132L294 135.5M104.5 18L108 12L111.5 18"/><text class="tm" x="298" y="127" text-anchor="end">x</text><text class="tm" x="114" y="21" text-anchor="start">y</text><text class="tm" x="12" y="145" text-anchor="middle">−4</text><text class="tm" x="36" y="145" text-anchor="middle">−3</text><text class="tm" x="60" y="145" text-anchor="middle">−2</text><text class="tm" x="84" y="145" text-anchor="middle">−1</text><text class="tm" x="132" y="145" text-anchor="middle">1</text><text class="tm" x="156" y="145" text-anchor="middle">2</text><text class="tm" x="180" y="145" text-anchor="middle">3</text><text class="tm" x="204" y="145" text-anchor="middle">4</text><text class="tm" x="228" y="145" text-anchor="middle">5</text><text class="tm" x="252" y="145" text-anchor="middle">6</text><text class="tm" x="276" y="145" text-anchor="middle">7</text><text class="tm" x="104" y="256" text-anchor="end">−5</text><text class="tm" x="104" y="232" text-anchor="end">−4</text><text class="tm" x="104" y="208" text-anchor="end">−3</text><text class="tm" x="104" y="184" text-anchor="end">−2</text><text class="tm" x="104" y="160" text-anchor="end">−1</text><text class="tm" x="104" y="112" text-anchor="end">1</text><text class="tm" x="104" y="88" text-anchor="end">2</text><text class="tm" x="104" y="64" text-anchor="end">3</text><text class="tm" x="104" y="40" text-anchor="end">4</text><path class="a" d="M36 252L156 12"/><path class="l" d="M108 252L228 12"/><path class="l" d="M36 12L300 144"/><path class="l" d="M135.1 53.7L141.4 56.9L138.3 63.1"/><circle class="k" cx="132" cy="60" r="3.5"/><text class="ta" x="164" y="18" text-anchor="start">k</text><text class="t" x="236" y="18" text-anchor="start">l</text><text class="t" x="298" y="164" text-anchor="end">m</text></svg>`,
          litery: "Pierwszy warunek dla prostych równoległych, drugi dla prostopadłych. Na rysunku: $k$ i $l$ są równoległe, a $m$ jest prostopadła do $k$ i $l$.",
          przyklad: "Prosta $k: y=2x+1$ i prosta $l: y=2x-5$ są równoległe. Prosta $m: y=-\\frac{1}{2}x+\\frac{7}{2}$ jest do nich prostopadła, bo $2\\cdot\\left(-\\frac{1}{2}\\right)=-1$. Przecina prostą $k$ w punkcie $(1, 3)$.",
          uwaga: "Współczynnik prostej prostopadłej to liczba odwrotna z przeciwnym znakiem. Sama zmiana znaku nie wystarcza.",
        },
        {
          nazwa: "Prosta równoległa lub prostopadła przez punkt",
          slownie: "Najpierw ustal współczynnik $a_2$ nowej prostej: ten sam (równoległa) albo taki, że iloczyn współczynników daje $-1$ (prostopadła). Potem podstaw współrzędne punktu i wyznacz $b_2$.",
          tex: "a_2=a_1\\qquad a_2=-\\frac{1}{a_1}",
          litery: "$a_1$ – współczynnik danej prostej, $a_2$ – współczynnik szukanej prostej.",
          przyklad: "Dana prosta $y=2x+1$ i punkt $P=(4, 3)$. Równoległa: $a_2=2$, $3=2\\cdot 4+b_2$, więc $b_2=-5$ i $y=2x-5$. Prostopadła: $a_2=-\\frac{1}{2}$, $3=-2+b_2$, więc $b_2=5$ i $y=-\\frac{1}{2}x+5$.",
          uwaga: "Gdy dana prosta ma postać ogólną, najpierw wyznacz z niej $y$, żeby odczytać $a_1$.",
        },
        {
          nazwa: "Punkt przecięcia dwóch prostych",
          slownie: "Punkt wspólny dwóch prostych spełnia oba równania naraz. Przyrównaj prawe strony równań, wyznacz $x$, a potem podstaw je do jednego z równań i policz $y$.",
          tex: "a_1x+b_1=a_2x+b_2",
          wykres: { x: [-2, 6], y: [-4, 7], funkcje: [{ wzor: "x-1", podpis: "y = x − 1" }, { wzor: "-2*x+8", podpis: "y = −2x + 8" }], punkty: [{ x: 3, y: 2, podpis: "(3; 2)", gdzie: "lewo-gora" }] },
          litery: "$y=a_1x+b_1$ i $y=a_2x+b_2$ – równania prostych.",
          przyklad: "Dla $y=x-1$ i $y=-2x+8$: $x-1=-2x+8$, więc $3x=9$ i $x=3$. Wtedy $y=3-1=2$. Punkt przecięcia: $(3, 2)$.",
          uwaga: "Gdy $a_1=a_2$, proste są równoległe i nie mają punktu wspólnego (albo się pokrywają). Sprawdź wynik w drugim równaniu: $-2\\cdot 3+8=2$.",
        },
      ],
      jak: [
        "Prosta przez dwa punkty: oblicz $a=\\frac{y_B-y_A}{x_B-x_A}$.",
        "Podstaw współrzędne jednego z punktów do $y=ax+b$ i wyznacz $b$.",
        "Prosta równoległa do danej ma ten sam $a$. Prosta prostopadła ma $a_2=-\\frac{1}{a_1}$.",
        "Podstaw współrzędne punktu, przez który ma przechodzić szukana prosta, aby wyznaczyć $b$.",
        "Punkty przecięcia z osiami: dla $x=0$ dostajesz punkt na osi $OY$, dla $y=0$ punkt na osi $OX$.",
        "Punkt przecięcia dwóch prostych: przyrównaj prawe strony równań, wyznacz $x$ i policz $y$.",
        "Sprawdź wynik: współrzędne obu danych punktów muszą spełniać równanie.",
      ],
      zadania: [
        {
          nr: "13",
          tresc: "Prosta przechodzi przez punkty $A = (-1, 4)$ i $B = (3, -2)$. Jej współczynnik kierunkowy jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{3}{2}$", "$-\\frac{2}{3}$", "$-\\frac{3}{2}$", "$\\frac{2}{3}$"],
          poprawna: 2,
        },
        {
          nr: "14",
          tresc: "Prosta o równaniu $y = -2x + 6$ przecina oś $OX$ w punkcie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(0, 6)$", "$(6, 0)$", "$(-3, 0)$", "$(3, 0)$"],
          poprawna: 3,
        },
        {
          nr: "15",
          tresc: "Prosta równoległa do prostej $y = 3x - 4$ i przechodząca przez punkt $P = (1, 5)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = 3x + 2$", "$y = 3x + 5$", "$y = -\\frac{1}{3}x + \\frac{16}{3}$", "$y = 3x - 4$"],
          poprawna: 0,
        },
        {
          nr: "16",
          tresc: "Dana jest prosta $k$ o równaniu $y = -\\frac{1}{2}x + 3$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Prosta $y = 2x - 1$ jest prostopadła do prostej $k$.", litery: "PF", poprawna: 0 },
            { tekst: "Prosta $y = \\frac{1}{2}x + 3$ jest równoległa do prostej $k$.", litery: "PF", poprawna: 1 },
            { tekst: "Punkt $(4, 1)$ leży na prostej $k$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "17",
          tresc: "Prosta $y = (2m - 1)x + 3$ jest prostopadła do prostej $y = -\\frac{1}{2}x + 1$. Liczba $m$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{1}{4}$", "$\\frac{3}{2}$", "$\\frac{3}{4}$", "$-\\frac{1}{2}$"],
          poprawna: 1,
        },
        {
          nr: "18",
          tresc: "Prosta o współczynniku kierunkowym $-2$ przechodzi przez punkt $P = (3, 1)$. Jej równanie to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = -2x - 5$", "$y = -2x + 1$", "$y = -2x + 7$", "$y = 2x - 5$"],
          poprawna: 2,
        },
        {
          nr: "19",
          tresc: "Proste o równaniach $y = x + 2$ i $y = -2x + 8$ przecinają się w punkcie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, 2)$", "$(1, 3)$", "$(2, 4)$", "$(2, 6)$"],
          poprawna: 2,
        },
        {
          nr: "20",
          tresc: "Dana jest prosta $k$ o równaniu $y = 3x - 2$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Punkt $(2, 4)$ leży na prostej $k$.", litery: "PF", poprawna: 0 },
            { tekst: "Prosta $k$ przecina oś $OY$ w punkcie $(0, 2)$.", litery: "PF", poprawna: 1 },
            { tekst: "Prosta $k$ przecina oś $OX$ w punkcie $\\left(\\frac{2}{3}, 0\\right)$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "21",
          tresc: "Proste $y = (m - 2)x + 1$ oraz $y = 3x - 5$ są równoległe. Liczba $m$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$3$", "$5$", "$-1$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "22",
          punkty: 3,
          tresc: "Wyznacz równanie kierunkowe prostej przechodzącej przez punkty $A = (-2, 7)$ i $B = (4, -5)$. Sprawdź, czy punkt $C = (5, -7)$ leży na tej prostej. **Zapisz obliczenia.**",
          rozwiazanie: "Współczynnik kierunkowy: $a = \\frac{-5 - 7}{4 - (-2)} = \\frac{-12}{6} = -2$.\n\nPodstawiamy punkt $A$ do $y = -2x + b$: $7 = -2\\cdot(-2) + b = 4 + b$, więc $b = 3$.\n\nRównanie prostej: $y = -2x + 3$.\n\nDla punktu $C$: $-2\\cdot 5 + 3 = -7$, a rzędna punktu $C$ to $-7$. Równanie jest spełnione.\n\nOdpowiedź: $y = -2x + 3$, punkt $C$ leży na tej prostej.",
        },
        {
          nr: "23",
          punkty: 3,
          tresc: "Prosta $k$ ma równanie $y = \\frac{1}{2}x - 4$. Wyznacz równanie prostej $l$ prostopadłej do $k$ i przechodzącej przez punkt $P = (3, -2)$. Podaj punkty przecięcia prostej $l$ z osiami układu. **Zapisz obliczenia.**",
          rozwiazanie: "Prosta $k$ ma $a_1 = \\frac{1}{2}$. Dla prostej prostopadłej $a_2 = -\\frac{1}{a_1} = -2$.\n\nPodstawiamy punkt $P$ do $y = -2x + b$: $-2 = -2\\cdot 3 + b = -6 + b$, więc $b = 4$.\n\nRównanie prostej $l$: $y = -2x + 4$.\n\nOś $OY$: dla $x = 0$ mamy $y = 4$. Oś $OX$: dla $y = 0$ mamy $-2x + 4 = 0$, czyli $x = 2$.\n\nOdpowiedź: $l: y = -2x + 4$, punkty przecięcia z osiami: $(0, 4)$ i $(2, 0)$.",
        },
        {
          nr: "24",
          punkty: 3,
          tresc: "Prosta $k$ ma równanie $y = 2x - 3$. Prosta $l$ przechodzi przez punkty $A = (0, 4)$ i $B = (2, 1)$. Wyznacz równanie prostej $l$ oraz współrzędne punktu przecięcia prostych $k$ i $l$. **Zapisz obliczenia.**",
          rozwiazanie: "Współczynnik kierunkowy prostej $l$: $a = \\frac{1 - 4}{2 - 0} = -\\frac{3}{2}$.\n\nPunkt $A$ leży na osi $OY$, więc $b = 4$ i $l: y = -\\frac{3}{2}x + 4$.\n\nPunkt przecięcia spełnia oba równania, więc przyrównujemy prawe strony: $2x - 3 = -\\frac{3}{2}x + 4$.\n\nStąd $\\frac{7}{2}x = 7$, czyli $x = 2$. Wtedy $y = 2\\cdot 2 - 3 = 1$.\n\nSprawdzenie w drugim równaniu: $-\\frac{3}{2}\\cdot 2 + 4 = 1$. Zgadza się.\n\nOdpowiedź: $l: y = -\\frac{3}{2}x + 4$, punkt przecięcia: $(2, 1)$.",
        },
        {
          nr: "25",
          punkty: 3,
          tresc: "Dla jakich wartości $m$ prosta $y = (2m - 1)x + 3$ jest: a) równoległa do prostej $y = 5x - 2$, b) prostopadła do prostej $y = -\\frac{1}{4}x + 2$? **Zapisz obliczenia.**",
          rozwiazanie: "a) Proste równoległe mają równe współczynniki kierunkowe: $2m - 1 = 5$, więc $2m = 6$ i $m = 3$.\n\nb) Proste prostopadłe mają iloczyn współczynników równy $-1$: $(2m - 1)\\cdot\\left(-\\frac{1}{4}\\right) = -1$. Mnożymy przez $-4$: $2m - 1 = 4$, więc $2m = 5$ i $m = \\frac{5}{2}$.\n\nOdpowiedź: a) $m = 3$, b) $m = \\frac{5}{2}$.",
        },
      ],
      generatory: [
        {
          id: "kierunkowa-przez-punkty",
          nazwa: "Prosta przez dwa punkty",
          opis: "Wyznacz współczynniki a i b prostej przechodzącej przez dwa punkty.",
          generuj(r) {
            const m = r.int(1, 3);
            const a = q(bezZera(r, -3, 3), m);
            const b = r.int(-4, 4);
            const dozwolone = [-4, -3, -2, -1, 0, 1, 2, 3, 4].filter((x) => x % m === 0);
            const xa = r.pick(dozwolone);
            const xb = r.pick(dozwolone.filter((x) => x !== xa));
            const ya = a.mul(xa).add(b), yb = a.mul(xb).add(b);
            const [A, B] = r.pick(NAZWY);
            return {
              tresc: `Prosta przechodzi przez punkty $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$. Wyznacz jej równanie kierunkowe $y = ax + b$.`,
              pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }],
              odpowiedz: { a, b: q(b) },
              wynik: `$y = ${suma([[a, "x"], [b, ""]])}$`,
              rozwiazanie: [
                `Współczynnik kierunkowy: $a = \\frac{y_${B} - y_${A}}{x_${B} - x_${A}} = \\frac{${nw(yb)} - ${nw(ya)}}{${nw(xb)} - ${nw(xa)}} = ${a.tex()}$.`,
                `Podstawiamy punkt $${A}$ do $y = ax + b$: $${dz(ya)} = ${texNawias(a)}\\cdot ${nw(xa)} + b$, stąd $b = ${b}$.`,
                `Równanie prostej: $y = ${suma([[a, "x"], [b, ""]])}$.`,
              ],
            };
          },
        },
        {
          id: "kierunkowa-rownolegla-prostopadla",
          nazwa: "Prosta równoległa lub prostopadła",
          opis: "Wyznacz równanie prostej równoległej albo prostopadłej do danej, przechodzącej przez punkt.",
          generuj(r) {
            const a1 = q(bezZera(r, -4, 4), r.pick([1, 1, 2, 3]));
            const b1 = r.int(-6, 6);
            const prostopadla = r.chance();
            const a2 = prostopadla ? q(1).div(a1).neg() : a1;
            const x0 = a2.d * r.int(-2, 2);
            let y0;
            do y0 = r.int(-8, 8);
            while (!prostopadla && q(y0).sub(a2.mul(x0)).sub(b1).zero);   // prosta l nie może się pokrywać z k
            const b2 = q(y0).sub(a2.mul(x0));
            const krok1 = prostopadla
              ? `Proste prostopadłe spełniają $a_1\\cdot a_2 = -1$, więc $a_2 = -\\frac{1}{a_1} = \\frac{-1}{${a1.tex()}} = ${a2.tex()}$.`
              : `Proste równoległe mają równe współczynniki kierunkowe: $a_2 = a_1 = ${a1.tex()}$.`;
            return {
              tresc: `Prosta $k$ ma równanie $y = ${suma([[a1, "x"], [b1, ""]])}$. Wyznacz równanie prostej $l$ ${prostopadla ? "prostopadłej" : "równoległej"} do $k$ i przechodzącej przez punkt $P = ${pkt(x0, y0)}$. Prosta $l$ ma równanie $y = a_2x + b_2$.`,
              pola: [{ id: "a", typ: "liczba", etykieta: "$a_2 =$" }, { id: "b", typ: "liczba", etykieta: "$b_2 =$" }],
              odpowiedz: { a: a2, b: b2 },
              wynik: `$y = ${suma([[a2, "x"], [b2, ""]])}$`,
              rozwiazanie: [
                `Współczynnik kierunkowy prostej $k$: $a_1 = ${a1.tex()}$. ${krok1}`,
                `Punkt $P$ leży na prostej $l$: $${y0} = ${texNawias(a2)}\\cdot ${nw(x0)} + b_2$, stąd $b_2 = ${b2.tex()}$.`,
                `Równanie prostej $l$: $y = ${suma([[a2, "x"], [b2, ""]])}$.`,
              ],
            };
          },
        },
        {
          id: "kierunkowa-przeciecie",
          nazwa: "Punkt przecięcia prostych",
          opis: "Wyznacz punkt przecięcia dwóch prostych danych równaniami kierunkowymi.",
          generuj(r) {
            for (;;) {
              const x0 = r.int(-5, 5), y0 = r.int(-6, 6);
              const a1 = bezZera(r, -4, 4), a2 = bezZera(r, -4, 4);
              if (a1 === a2) continue;
              const b1 = y0 - a1 * x0, b2 = y0 - a2 * x0;
              if (Math.abs(b1) > 12 || Math.abs(b2) > 12) continue;
              const plus = (v) => (v < 0 ? `- ${-v}` : `+ ${v}`);
              return {
                tresc: `Proste $k: y = ${suma([[a1, "x"], [b1, ""]])}$ oraz $l: y = ${suma([[a2, "x"], [b2, ""]])}$ przecinają się w punkcie $P$. Oblicz współrzędne punktu $P$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x_P =$" }, { id: "y", typ: "liczba", etykieta: "$y_P =$" }],
                odpowiedz: { x: q(x0), y: q(y0) },
                wynik: `$P = ${pkt(x0, y0)}$`,
                rozwiazanie: [
                  `Punkt $P$ leży na obu prostych, więc przyrównujemy prawe strony: $${suma([[a1, "x"], [b1, ""]])} = ${suma([[a2, "x"], [b2, ""]])}$.`,
                  `Przenosimy wyrazy z $x$ na jedną stronę, a liczby na drugą: $${suma([[a1 - a2, "x"]])} = ${b2 - b1}$, więc $x = ${x0}$.`,
                  `Podstawiamy do równania prostej $k$: $y = ${nw(a1)}\\cdot ${nw(x0)} ${plus(b1)} = ${y0}$.`,
                  `Punkt przecięcia: $P = ${pkt(x0, y0)}$.`,
                ],
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.3
    {
      id: "ogolna",
      nazwa: "Równanie ogólne prostej",
      sciaga: [
        {
          nazwa: "Postać ogólna",
          slownie: "Każdą prostą na płaszczyźnie opisuje równanie $Ax+By+C=0$, gdzie $A$ i $B$ nie są jednocześnie równe zero. Obejmuje ono też proste pionowe.",
          tex: "Ax+By+C=0\\qquad A^2+B^2\\neq0",
          litery: "$A$, $B$, $C$ – liczby rzeczywiste.",
          przyklad: "Równanie $2x-3y+6=0$ opisuje prostą. Pomnożone przez $2$ daje $4x-6y+12=0$ – to ta sama prosta.",
          uwaga: "Dla $B=0$ dostajemy prostą pionową, np. $x-4=0$, czyli $x=4$.",
        },
        {
          nazwa: "Z ogólnej na kierunkową",
          slownie: "Gdy $B\\neq0$, wyznacz $y$: przenieś wyrazy z $x$ i wyraz wolny na prawą stronę i podziel obie strony przez $B$.",
          tex: "a=-\\frac{A}{B}\\qquad b=-\\frac{C}{B}",
          litery: "$y=ax+b$ – postać kierunkowa tej samej prostej.",
          przyklad: "Z $2x-3y+6=0$: $-3y=-2x-6$, więc $y=\\frac{2}{3}x+2$, czyli $a=\\frac{2}{3}$, $b=2$.",
          uwaga: "Dziel przez $B$ razem ze znakiem, także gdy $B$ jest ujemne. Na przykład z $-2y=4x-6$ po podzieleniu przez $-2$ dostajesz $y=-2x+3$.",
        },
        {
          nazwa: "Z kierunkowej na ogólną",
          slownie: "Przenieś wszystkie wyrazy na jedną stronę. Jeśli są ułamki, pomnóż równanie przez wspólny mianownik.",
          tex: "y=ax+b\\qquad ax-y+b=0",
          przyklad: "Z $y=\\frac{1}{2}x-3$ po pomnożeniu przez $2$: $2y=x-6$, czyli $x-2y-6=0$.",
        },
        {
          nazwa: "Proste równoległe i prostopadłe",
          slownie: "Dla prostych $A_1x+B_1y+C_1=0$ i $A_2x+B_2y+C_2=0$ warunki mają postać z samych współczynników, bez przechodzenia do postaci kierunkowej.",
          tex: "\\parallel:\\ A_1B_2=A_2B_1\\qquad\\perp:\\ A_1A_2+B_1B_2=0",
          litery: "Pierwszy warunek dla prostych równoległych, drugi dla prostopadłych.",
          przyklad: "Proste $2x-y+1=0$ i $4x-2y+7=0$: $2\\cdot(-2)=4\\cdot(-1)$, więc są równoległe. Proste $2x+3y=0$ i $3x-2y+5=0$: $2\\cdot3+3\\cdot(-2)=0$, więc prostopadłe.",
        },
        {
          nazwa: "Przecięcie z osiami",
          slownie: "Z osią $OX$ prosta przecina się tam, gdzie $y=0$, a z osią $OY$ tam, gdzie $x=0$. Podstaw to do równania.",
          tex: "y=0:\\ x=-\\frac{C}{A}\\qquad x=0:\\ y=-\\frac{C}{B}",
          wykres: { x: [-2, 6], y: [-2, 8], funkcje: [{ wzor: "-3/2*x+6" }], punkty: [{ x: 4, y: 0, podpis: "(4; 0)", gdzie: "prawo-gora" }, { x: 0, y: 6, podpis: "(0; 6)", gdzie: "prawo-gora" }] },
          przyklad: "Prosta $3x+2y-12=0$: dla $y=0$ mamy $x=4$, dla $x=0$ mamy $y=6$. Punkty $(4, 0)$ i $(0, 6)$.",
          uwaga: "Wzory mają sens tylko dla $A\\neq0$ i $B\\neq0$. Gdy jedno z nich jest zerem, prosta jest równoległa do jednej z osi.",
        },
        {
          nazwa: "Punkt przecięcia – równania ogólne",
          slownie: "Gdy proste są dane równaniami ogólnymi, rozwiąż układ równań. Dodaj albo odejmij równania stronami tak, żeby zniknęła jedna niewiadoma. Możesz też z jednego równania wyznaczyć $y$ i podstawić do drugiego.",
          tex: "\\begin{cases}A_1x+B_1y+C_1=0\\\\A_2x+B_2y+C_2=0\\end{cases}",
          litery: "Rozwiązanie układu to współrzędne punktu wspólnego prostych.",
          przyklad: "Dla $x+y-5=0$ i $2x-y+2=0$: po dodaniu równań stronami dostajemy $3x-3=0$, więc $x=1$. Z pierwszego równania $y=5-1=4$. Punkt przecięcia: $(1, 4)$.",
          uwaga: "Sprawdź wynik w obu równaniach. Dla $(1, 4)$: $2\\cdot1-4+2=0$. Zgadza się.",
        },
      ],
      jak: [
        "Do postaci kierunkowej: przenieś $Ax$ i $C$ na prawą stronę i podziel przez współczynnik przy $y$.",
        "Do postaci ogólnej: przenieś wszystkie wyrazy na jedną stronę. Ułamki usuń, mnożąc przez mianownik.",
        "Punkty przecięcia z osiami: podstaw $y=0$ (oś $OX$) albo $x=0$ (oś $OY$).",
        "Punkt przecięcia dwóch prostych: rozwiąż układ ich równań (dodawanie stronami albo podstawianie).",
        "Zadania z parametrem $m$: zapisz warunek równoległości lub prostopadłości i rozwiąż otrzymane równanie.",
      ],
      zadania: [
        {
          nr: "26",
          tresc: "Prosta o równaniu $4x - 2y + 6 = 0$ ma w postaci kierunkowej równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = -2x + 3$", "$y = 2x - 3$", "$y = 2x + 3$", "$y = -2x - 3$"],
          poprawna: 2,
        },
        {
          nr: "27",
          tresc: "Prosta $2x + 5y - 10 = 0$ przecina oś $OX$ i oś $OY$ odpowiednio w punktach: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(2, 0)$ i $(0, 5)$", "$(5, 0)$ i $(0, 2)$", "$(-5, 0)$ i $(0, -2)$", "$(10, 0)$ i $(0, 10)$"],
          poprawna: 1,
        },
        {
          nr: "28",
          tresc: "Prostą o równaniu $y = -\\frac{3}{4}x + 2$ opisuje również równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$3x - 4y + 8 = 0$", "$4x + 3y - 8 = 0$", "$3x + 4y + 2 = 0$", "$3x + 4y - 8 = 0$"],
          poprawna: 3,
        },
        {
          nr: "29",
          tresc: "Dana jest prosta $k$ o równaniu $3x - y + 2 = 0$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Prosta $k$ jest równoległa do prostej $6x - 2y - 5 = 0$.", litery: "PF", poprawna: 0 },
            { tekst: "Prosta $k$ przechodzi przez punkt $(0, -2)$.", litery: "PF", poprawna: 1 },
            { tekst: "Prosta $k$ jest prostopadła do prostej $x + 3y - 1 = 0$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "30",
          tresc: "Proste $mx + 2y - 1 = 0$ oraz $3x - y + 4 = 0$ są prostopadłe. Liczba $m$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{2}{3}$", "$-6$", "$\\frac{3}{2}$", "$6$"],
          poprawna: 0,
        },
        {
          nr: "31",
          tresc: "Prosta o równaniu $3x + 4y + C = 0$ przechodzi przez punkt $P = (2, -1)$. Liczba $C$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$", "$-2$", "$-10$", "$10$"],
          poprawna: 1,
        },
        {
          nr: "32",
          tresc: "Proste o równaniach $x + y - 5 = 0$ oraz $2x - y + 2 = 0$ przecinają się w punkcie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, 1)$", "$(1, 4)$", "$(-1, 6)$", "$(2, 3)$"],
          poprawna: 1,
        },
        {
          nr: "33",
          tresc: "Prosta równoległa do prostej $2x - y + 3 = 0$ i przechodząca przez punkt $P = (1, 1)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$2x - y + 1 = 0$", "$x + 2y - 3 = 0$", "$2x - y - 1 = 0$", "$2x - y + 3 = 0$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "34",
          punkty: 2,
          tresc: "Prosta ma równanie $6x - 4y + 12 = 0$. Zapisz je w postaci kierunkowej i wyznacz punkty przecięcia prostej z osiami układu. **Zapisz obliczenia.**",
          rozwiazanie: "Wyznaczamy $y$: $-4y = -6x - 12$, więc $y = \\frac{3}{2}x + 3$.\n\nOś $OY$: dla $x = 0$ mamy $y = 3$, czyli punkt $(0, 3)$.\n\nOś $OX$: dla $y = 0$ mamy $6x + 12 = 0$, czyli $x = -2$ i punkt $(-2, 0)$.\n\nOdpowiedź: $y = \\frac{3}{2}x + 3$, punkty przecięcia z osiami: $(0, 3)$ i $(-2, 0)$.",
        },
        {
          nr: "35",
          punkty: 3,
          tresc: "Wyznacz równanie ogólne prostej prostopadłej do prostej $2x - 3y + 6 = 0$ i przechodzącej przez punkt $P = (4, 1)$. **Zapisz obliczenia.**",
          rozwiazanie: "Zapisujemy daną prostą w postaci kierunkowej: $-3y = -2x - 6$, więc $y = \\frac{2}{3}x + 2$ i $a_1 = \\frac{2}{3}$.\n\nProsta prostopadła ma $a_2 = -\\frac{1}{a_1} = -\\frac{3}{2}$.\n\nPodstawiamy punkt $P$ do $y = -\\frac{3}{2}x + b$: $1 = -\\frac{3}{2}\\cdot 4 + b = -6 + b$, więc $b = 7$.\n\nMamy $y = -\\frac{3}{2}x + 7$. Mnożymy przez $2$: $2y = -3x + 14$, czyli $3x + 2y - 14 = 0$.\n\nOdpowiedź: $3x + 2y - 14 = 0$.",
        },
        {
          nr: "36",
          punkty: 2,
          tresc: "Wyznacz równanie ogólne prostej równoległej do prostej $4x - 2y + 5 = 0$ i przechodzącej przez punkt $P = (-1, 3)$. **Zapisz obliczenia.**",
          rozwiazanie: "Zapisujemy daną prostą w postaci kierunkowej: $-2y = -4x - 5$, więc $y = 2x + \\frac{5}{2}$ i $a = 2$.\n\nProsta równoległa ma ten sam współczynnik kierunkowy: $y = 2x + b$.\n\nPodstawiamy punkt $P$: $3 = 2\\cdot(-1) + b = -2 + b$, więc $b = 5$ i $y = 2x + 5$.\n\nPrzenosimy wszystko na jedną stronę: $2x - y + 5 = 0$.\n\nOdpowiedź: $2x - y + 5 = 0$.",
        },
        {
          nr: "37",
          punkty: 3,
          tresc: "Prosta $3x - 4y + 12 = 0$ przecina oś $OX$ w punkcie $A$, a oś $OY$ w punkcie $B$. Oblicz długość odcinka $AB$ i pole trójkąta $AOB$, gdzie $O$ jest początkiem układu współrzędnych. **Zapisz obliczenia.**",
          rozwiazanie: "Oś $OX$: dla $y = 0$ mamy $3x + 12 = 0$, więc $x = -4$ i $A = (-4, 0)$.\n\nOś $OY$: dla $x = 0$ mamy $-4y + 12 = 0$, więc $y = 3$ i $B = (0, 3)$.\n\nDługość odcinka: $|AB| = \\sqrt{(0 - (-4))^2 + (3 - 0)^2} = \\sqrt{16 + 9} = 5$.\n\nTrójkąt $AOB$ jest prostokątny z kątem prostym przy wierzchołku $O$. Jego przyprostokątne mają długości $|OA| = 4$ i $|OB| = 3$, więc pole to $\\frac{1}{2}\\cdot 4\\cdot 3 = 6$.\n\nOdpowiedź: $|AB| = 5$, pole trójkąta $AOB$ jest równe $6$.",
        },
      ],
      generatory: [
        {
          id: "ogolna-kierunkowa",
          nazwa: "Z ogólnej na kierunkową",
          opis: "Zamień równanie ogólne prostej na kierunkowe: podaj a i b.",
          generuj(r) {
            for (;;) {
              const B = bezZera(r, -6, 6);
              if (Math.abs(B) < 2) continue;
              const A = bezZera(r, -7, 7), C = r.int(-9, 9);
              if (gcd(gcd(A, B), C) !== 1) continue;
              const a = q(-A, B), b = q(-C, B);
              return {
                tresc: `Prosta ma równanie $${suma([[A, "x"], [B, "y"], [C, ""]])} = 0$. Zapisz je w postaci kierunkowej $y = ax + b$.`,
                pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }],
                odpowiedz: { a, b },
                wynik: `$y = ${suma([[a, "x"], [b, ""]])}$`,
                rozwiazanie: [
                  `Przenosimy $x$ i wyraz wolny na prawą stronę: $${suma([[B, "y"]])} = ${suma([[-A, "x"], [-C, ""]])}$.`,
                  `Dzielimy obie strony przez $${B}$: $y = ${suma([[a, "x"], [b, ""]])}$.`,
                  `Stąd $a = ${a.tex()}$ i $b = ${b.tex()}$.`,
                ],
              };
            }
          },
        },
        {
          id: "ogolna-parametr",
          nazwa: "Proste z parametrem m",
          opis: "Dla jakiego m dwie proste dane równaniami ogólnymi są równoległe albo prostopadłe?",
          generuj(r) {
            for (;;) {
              const rownolegle = r.chance();
              const A2 = bezZera(r, -4, 4), B2 = bezZera(r, -4, 4), B1 = bezZera(r, -4, 4);
              const C1 = r.int(-6, 6), C2 = r.int(-6, 6);
              const m = rownolegle ? q(A2 * B1, B2) : q(-B1 * B2, A2);
              if (m.zero) continue;
              if (rownolegle && B2 * C1 === B1 * C2) continue;   // proste nie mogą się pokrywać
              const reszta = suma([[B1, "y"], [C1, ""]]);
              const k = `m x ${reszta.startsWith("-") ? "- " + reszta.slice(1) : "+ " + reszta} = 0`.replace("m x", "mx");
              const l = `${suma([[A2, "x"], [B2, "y"], [C2, ""]])} = 0`;
              const krok = rownolegle
                ? [
                    "Proste $A_1x + B_1y + C_1 = 0$ i $A_2x + B_2y + C_2 = 0$ są równoległe, gdy $A_1B_2 = A_2B_1$.",
                    `Tu $A_1 = m$, $B_1 = ${B1}$, $A_2 = ${A2}$, $B_2 = ${B2}$, więc $m\\cdot ${nw(B2)} = ${nw(A2)}\\cdot ${nw(B1)}$.`,
                  ]
                : [
                    "Proste $A_1x + B_1y + C_1 = 0$ i $A_2x + B_2y + C_2 = 0$ są prostopadłe, gdy $A_1A_2 + B_1B_2 = 0$.",
                    `Tu $A_1 = m$, $B_1 = ${B1}$, $A_2 = ${A2}$, $B_2 = ${B2}$, więc $m\\cdot ${nw(A2)} + ${nw(B1)}\\cdot ${nw(B2)} = 0$.`,
                  ];
              return {
                tresc: `Dla jakiej wartości $m$ proste $${k}$ oraz $${l}$ są ${rownolegle ? "równoległe" : "prostopadłe"}?`,
                pola: [{ id: "m", typ: "liczba", etykieta: "$m =$" }],
                odpowiedz: { m },
                wynik: `$m = ${m.tex()}$`,
                rozwiazanie: [...krok, `Stąd $m = ${m.tex()}$.`],
              };
            }
          },
        },
        {
          id: "ogolna-osie",
          nazwa: "Przecięcie z osiami",
          opis: "Podaj punkty przecięcia prostej danej równaniem ogólnym z osiami układu.",
          generuj(r) {
            for (;;) {
              const x0 = bezZera(r, -6, 6), y0 = bezZera(r, -6, 6);
              const g = gcd(x0, y0), s = r.znak();
              const A = (s * y0) / g, B = (s * x0) / g, C = (-s * x0 * y0) / g;
              if (Math.abs(C) > 24 || Math.abs(A) > 9 || Math.abs(B) > 9) continue;
              return {
                tresc: `Prosta ma równanie $${suma([[A, "x"], [B, "y"], [C, ""]])} = 0$. Podaj odciętą punktu przecięcia tej prostej z osią $OX$ oraz rzędną punktu przecięcia z osią $OY$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "Oś $OX$: $x =$" }, { id: "y", typ: "liczba", etykieta: "Oś $OY$: $y =$" }],
                odpowiedz: { x: q(x0), y: q(y0) },
                wynik: `$(${x0}, 0)$ oraz $(0, ${y0})$`,
                rozwiazanie: [
                  `Z osią $OX$: podstawiamy $y = 0$. Mamy $${suma([[A, "x"], [C, ""]])} = 0$, więc $x = ${x0}$.`,
                  `Z osią $OY$: podstawiamy $x = 0$. Mamy $${suma([[B, "y"], [C, ""]])} = 0$, więc $y = ${y0}$.`,
                  `Punkty przecięcia: $(${x0}, 0)$ i $(0, ${y0})$.`,
                ],
              };
            }
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.4
    {
      id: "okrag",
      nazwa: "Równanie okręgu",
      sciaga: [
        {
          nazwa: "Równanie okręgu",
          slownie: "Okrąg to wszystkie punkty płaszczyzny oddalone o $r$ od środka $S$. Zapis odległości przez współrzędne daje równanie okręgu.",
          tex: "(x-a)^2+(y-b)^2=r^2\\qquad S=(a, b)\\qquad r>0",
          rysunek: `<svg viewBox="0 0 294 294"><path class="siatka" d="M12 12V282M39 12V282M66 12V282M93 12V282M120 12V282M147 12V282M174 12V282M201 12V282M228 12V282M255 12V282M282 12V282M12 282H282M12 255H282M12 228H282M12 201H282M12 174H282M12 147H282M12 120H282M12 93H282M12 66H282M12 39H282M12 12H282"/><path class="os" d="M12 66H282M93 282V12"/><path class="os" d="M276 62.5L282 66L276 69.5M89.5 18L93 12L96.5 18"/><text class="tm" x="280" y="61" text-anchor="end">x</text><text class="tm" x="99" y="21" text-anchor="start">y</text><text class="tm" x="12" y="79" text-anchor="middle">−3</text><text class="tm" x="39" y="79" text-anchor="middle">−2</text><text class="tm" x="66" y="79" text-anchor="middle">−1</text><text class="tm" x="120" y="79" text-anchor="middle">1</text><text class="tm" x="147" y="79" text-anchor="middle">2</text><text class="tm" x="174" y="79" text-anchor="middle">3</text><text class="tm" x="201" y="79" text-anchor="middle">4</text><text class="tm" x="228" y="79" text-anchor="middle">5</text><text class="tm" x="255" y="79" text-anchor="middle">6</text><text class="tm" x="89" y="286" text-anchor="end">−8</text><text class="tm" x="89" y="259" text-anchor="end">−7</text><text class="tm" x="89" y="232" text-anchor="end">−6</text><text class="tm" x="89" y="205" text-anchor="end">−5</text><text class="tm" x="89" y="178" text-anchor="end">−4</text><text class="tm" x="89" y="151" text-anchor="end">−3</text><text class="tm" x="89" y="124" text-anchor="end">−2</text><text class="tm" x="89" y="97" text-anchor="end">−1</text><text class="tm" x="89" y="43" text-anchor="end">1</text><circle class="a" cx="147" cy="147" r="108" fill="none"/><path class="l" d="M147 147L255 147"/><circle class="k" cx="147" cy="147" r="3.5"/><circle class="k" cx="255" cy="147" r="3.5"/><text class="ta" x="147" y="169" text-anchor="middle">S(2; −3)</text><text class="t" x="201" y="140" text-anchor="middle">r = 4</text></svg>`,
          litery: "$S=(a, b)$ – środek okręgu, $r$ – promień.",
          przyklad: "Okrąg o środku $(2, -3)$ i promieniu $4$: $(x-2)^2+(y+3)^2=16$.",
          uwaga: "Znaki w nawiasach są przeciwne do współrzędnych środka, a po prawej stronie stoi $r^2$, nie $r$. Dla środka $(0, 0)$ równanie to $x^2+y^2=r^2$.",
        },
        {
          nazwa: "Środek i promień z danych",
          slownie: "Gdy okrąg przechodzi przez punkt $P$, promień to odległość $|SP|$. Gdy odcinek $AB$ jest średnicą, środek okręgu to środek odcinka, a promień to połowa jego długości.",
          tex: "r=|SP|\\qquad S=\\frac{A+B}{2}\\qquad r=\\frac{|AB|}{2}",
          litery: "$S$ – środek okręgu, $P$ – punkt leżący na okręgu, $AB$ – średnica (odcinek przez środek, którego końce leżą na okręgu), $\\frac{A+B}{2}$ – środek odcinka $AB$.",
          przyklad: "Dla $S=(1, 2)$ i $P=(4, 6)$: $r^2=3^2+4^2=25$, więc $(x-1)^2+(y-2)^2=25$.",
          uwaga: "W równaniu potrzebne jest $r^2$, więc często nie musisz liczyć pierwiastka.",
        },
        {
          nazwa: "Położenie punktu względem okręgu",
          slownie: "Oblicz kwadrat odległości punktu $P$ od środka i porównaj go z $r^2$. Mniejszy – punkt leży wewnątrz okręgu, równy – na okręgu, większy – na zewnątrz.",
          tex: "d^2=(x_P-a)^2+(y_P-b)^2\\qquad d^2<r^2\\qquad d^2=r^2\\qquad d^2>r^2",
          rysunek: `<svg viewBox="0 0 318 276"><path class="siatka" d="M12 12V264M33 12V264M54 12V264M75 12V264M96 12V264M117 12V264M138 12V264M159 12V264M180 12V264M201 12V264M222 12V264M243 12V264M264 12V264M285 12V264M306 12V264M12 264H306M12 243H306M12 222H306M12 201H306M12 180H306M12 159H306M12 138H306M12 117H306M12 96H306M12 75H306M12 54H306M12 33H306M12 12H306"/><path class="os" d="M12 96H306M117 264V12"/><path class="os" d="M300 92.5L306 96L300 99.5M113.5 18L117 12L120.5 18"/><text class="tm" x="304" y="91" text-anchor="end">x</text><text class="tm" x="123" y="21" text-anchor="start">y</text><text class="tm" x="12" y="109" text-anchor="middle">−5</text><text class="tm" x="33" y="109" text-anchor="middle">−4</text><text class="tm" x="54" y="109" text-anchor="middle">−3</text><text class="tm" x="75" y="109" text-anchor="middle">−2</text><text class="tm" x="96" y="109" text-anchor="middle">−1</text><text class="tm" x="138" y="109" text-anchor="middle">1</text><text class="tm" x="159" y="109" text-anchor="middle">2</text><text class="tm" x="180" y="109" text-anchor="middle">3</text><text class="tm" x="201" y="109" text-anchor="middle">4</text><text class="tm" x="222" y="109" text-anchor="middle">5</text><text class="tm" x="243" y="109" text-anchor="middle">6</text><text class="tm" x="264" y="109" text-anchor="middle">7</text><text class="tm" x="285" y="109" text-anchor="middle">8</text><text class="tm" x="113" y="268" text-anchor="end">−8</text><text class="tm" x="113" y="247" text-anchor="end">−7</text><text class="tm" x="113" y="226" text-anchor="end">−6</text><text class="tm" x="113" y="205" text-anchor="end">−5</text><text class="tm" x="113" y="184" text-anchor="end">−4</text><text class="tm" x="113" y="163" text-anchor="end">−3</text><text class="tm" x="113" y="142" text-anchor="end">−2</text><text class="tm" x="113" y="121" text-anchor="end">−1</text><text class="tm" x="113" y="79" text-anchor="end">1</text><text class="tm" x="113" y="58" text-anchor="end">2</text><text class="tm" x="113" y="37" text-anchor="end">3</text><circle class="a" cx="138" cy="138" r="105" fill="none"/><circle class="k" cx="138" cy="138" r="3.5"/><circle class="k" cx="201" cy="54" r="3.5"/><circle class="k" cx="159" cy="180" r="3.5"/><circle class="k" cx="264" cy="54" r="3.5"/><text class="t" x="144" y="154" text-anchor="start">S</text><text class="t" x="209" y="46" text-anchor="start">P(4; 2)</text><text class="t" x="159" y="200" text-anchor="middle">Q(2; −4)</text><text class="t" x="268" y="74" text-anchor="middle">R(7; 2)</text></svg>`,
          litery: "$d$ – odległość punktu $P$ od środka $S=(a, b)$. Kolejne warunki: wewnątrz, na okręgu, na zewnątrz.",
          przyklad: "Okrąg $(x-1)^2+(y+2)^2=25$ ma środek $S=(1, -2)$ i promień $5$. Punkt $P=(4, 2)$: $d^2=3^2+4^2=25=r^2$, więc leży na okręgu. Punkt $Q=(2, -4)$: $d^2=1+4=5<25$, więc leży wewnątrz. Punkt $R=(7, 2)$: $d^2=36+16=52>25$, więc leży na zewnątrz.",
          uwaga: "Porównuj $d^2$ z $r^2$ albo $d$ z $r$ – nie mieszaj ich.",
        },
        {
          nazwa: "Postać ogólna równania",
          slownie: "Równanie $x^2+y^2-2ax-2by+c=0$ opisuje okrąg, gdy $r^2=a^2+b^2-c>0$. Środek odczytaj ze współczynników przy $x$ i $y$ albo zwiń wyrażenia do kwadratów.",
          tex: "x^2+y^2-2ax-2by+c=0\\qquad r^2=a^2+b^2-c",
          litery: "$S=(a, b)$ – środek, $c$ – wyraz wolny. Warunek $r^2>0$ jest konieczny.",
          przyklad: "Z $x^2+y^2-6x+4y-3=0$: $-2a=-6$, $-2b=4$, więc $S=(3, -2)$, a $r^2=9+4+3=16$ i $r=4$.",
          uwaga: "Gdy wyjdzie $r^2\\leq0$, to równanie nie opisuje okręgu.",
        },
      ],
      jak: [
        "Z postaci kanonicznej odczytaj środek (znaki przeciwne niż w nawiasach) i promień jako pierwiastek z prawej strony.",
        "Gdy znasz środek i punkt okręgu, oblicz $r^2$ jako kwadrat odległości tych punktów. Dla średnicy najpierw wyznacz środek odcinka.",
        "Z postaci ogólnej wyznacz $a$, $b$ ze współczynników przy $x$ i $y$, a potem $r^2=a^2+b^2-c$.",
        "Położenie punktu: policz $d^2$ i porównaj z $r^2$.",
      ],
      zadania: [
        {
          nr: "38",
          tresc: "Okrąg ma środek w punkcie $S = (-3, 2)$ i promień $5$. Jego równanie to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 3)^2 + (y + 2)^2 = 25$", "$(x + 3)^2 + (y - 2)^2 = 5$", "$(x + 3)^2 + (y - 2)^2 = 25$", "$(x + 3)^2 + (y + 2)^2 = 25$"],
          poprawna: 2,
        },
        {
          nr: "39",
          tresc: "Okrąg ma równanie $(x - 4)^2 + (y + 1)^2 = 36$. Środek i promień tego okręgu to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$S = (4, -1)$, $r = 6$", "$S = (-4, 1)$, $r = 6$", "$S = (4, -1)$, $r = 36$", "$S = (-4, 1)$, $r = 36$"],
          poprawna: 0,
        },
        {
          nr: "40",
          tresc: "Odcinek $AB$, gdzie $A = (-1, 2)$ i $B = (5, 10)$, jest średnicą okręgu. Równanie tego okręgu to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 2)^2 + (y - 6)^2 = 100$", "$(x - 2)^2 + (y - 6)^2 = 25$", "$(x - 4)^2 + (y - 12)^2 = 25$", "$(x + 2)^2 + (y + 6)^2 = 25$"],
          poprawna: 1,
        },
        {
          nr: "41",
          tresc: "Dany jest okrąg o równaniu $x^2 + y^2 - 4x + 6y - 12 = 0$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Środek tego okręgu ma współrzędne $(2, -3)$.", litery: "PF", poprawna: 0 },
            { tekst: "Promień tego okręgu jest równy $25$.", litery: "PF", poprawna: 1 },
            { tekst: "Punkt $(5, 1)$ leży na tym okręgu.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "42",
          tresc: "Dany jest okrąg o równaniu $(x - 1)^2 + (y - 1)^2 = 16$ i punkt $P = (5, -2)$. Punkt $P$. **Wybierz właściwą odpowiedź.**",
          opcje: ["leży wewnątrz okręgu", "leży na okręgu", "jest środkiem okręgu", "leży na zewnątrz okręgu"],
          poprawna: 3,
        },
        {
          nr: "43",
          tresc: "Który z punktów leży na okręgu o równaniu $(x - 2)^2 + (y + 1)^2 = 25$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$(2, 5)$", "$(5, 3)$", "$(-3, 2)$", "$(7, 1)$"],
          poprawna: 1,
        },
        {
          nr: "44",
          tresc: "Okrąg ma środek w początku układu współrzędnych i promień $7$. Jego równanie to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$x^2 + y^2 = 7$", "$x^2 + y^2 = 49$", "$(x - 7)^2 + (y - 7)^2 = 49$", "$(x + 7)^2 + (y + 7)^2 = 7$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "45",
          punkty: 3,
          tresc: "Wykaż, że równanie $x^2 + y^2 - 8x + 2y + 8 = 0$ opisuje okrąg, i podaj jego środek oraz promień. **Zapisz obliczenia.**",
          rozwiazanie: "Porównujemy z $x^2 + y^2 - 2ax - 2by + c = 0$: $-2a = -8$, więc $a = 4$; $-2b = 2$, więc $b = -1$; $c = 8$.\n\nObliczamy $r^2 = a^2 + b^2 - c = 16 + 1 - 8 = 9$.\n\nPonieważ $r^2 > 0$, równanie opisuje okrąg o promieniu $r = 3$.\n\nOdpowiedź: środek $S = (4, -1)$, promień $r = 3$.",
        },
        {
          nr: "46",
          punkty: 3,
          tresc: "Okrąg ma środek w punkcie $S = (-1, 3)$ i przechodzi przez punkt $P = (2, 7)$. Napisz równanie tego okręgu i sprawdź, czy punkt $Q = (-4, 7)$ leży na tym okręgu. **Zapisz obliczenia.**",
          rozwiazanie: "Kwadrat promienia to kwadrat odległości $|SP|$: $r^2 = (2 - (-1))^2 + (7 - 3)^2 = 9 + 16 = 25$.\n\nRównanie okręgu: $(x + 1)^2 + (y - 3)^2 = 25$.\n\nDla punktu $Q$: $d^2 = (-4 + 1)^2 + (7 - 3)^2 = 9 + 16 = 25 = r^2$.\n\nOdpowiedź: $(x + 1)^2 + (y - 3)^2 = 25$, punkt $Q$ leży na tym okręgu.",
        },
        {
          nr: "47",
          punkty: 3,
          tresc: "Odcinek $AB$, gdzie $A = (-3, 1)$ i $B = (5, 7)$, jest średnicą okręgu. Napisz równanie tego okręgu i sprawdź, jak względem niego leży punkt $C = (2, -1)$. **Zapisz obliczenia.**",
          rozwiazanie: "Środek okręgu to środek odcinka $AB$: $S = \\left(\\frac{-3 + 5}{2}, \\frac{1 + 7}{2}\\right) = (1, 4)$.\n\nKwadrat promienia to $|SA|^2 = (-3 - 1)^2 + (1 - 4)^2 = 16 + 9 = 25$, więc $r = 5$.\n\nRównanie okręgu: $(x - 1)^2 + (y - 4)^2 = 25$.\n\nDla punktu $C$: $d^2 = (2 - 1)^2 + (-1 - 4)^2 = 1 + 25 = 26$. Ponieważ $26 > 25$, punkt $C$ leży na zewnątrz okręgu.\n\nOdpowiedź: $(x - 1)^2 + (y - 4)^2 = 25$, punkt $C$ leży na zewnątrz okręgu.",
        },
        {
          nr: "48",
          punkty: 2,
          tresc: "Punkt $A = (p, 2)$ leży na okręgu o równaniu $(x - 1)^2 + (y + 2)^2 = 25$. Oblicz $p$. **Zapisz obliczenia.**",
          rozwiazanie: "Podstawiamy współrzędne punktu $A$ do równania okręgu: $(p - 1)^2 + (2 + 2)^2 = 25$.\n\nStąd $(p - 1)^2 + 16 = 25$, więc $(p - 1)^2 = 9$.\n\nZatem $p - 1 = 3$ lub $p - 1 = -3$, czyli $p = 4$ lub $p = -2$.\n\nOdpowiedź: $p = 4$ lub $p = -2$.",
        },
      ],
      generatory: [
        {
          id: "okrag-odczyt",
          nazwa: "Środek i promień",
          opis: "Odczytaj środek i promień okręgu z równania kanonicznego albo ogólnego.",
          generuj(r) {
            let a, b;
            do {
              a = r.int(-6, 6);
              b = r.int(-6, 6);
            } while (a === 0 && b === 0);
            const rr = r.int(2, 9), r2 = rr * rr;
            const pola = [
              { id: "a", typ: "liczba", etykieta: "$a =$" },
              { id: "b", typ: "liczba", etykieta: "$b =$" },
              { id: "r", typ: "liczba", etykieta: "$r =$" },
            ];
            const odpowiedz = { a: q(a), b: q(b), r: q(rr) };
            const wynik = `$S = ${pkt(a, b)}$, $r = ${rr}$`;
            if (r.chance()) {
              return {
                tresc: `Okrąg ma równanie $${okrag(a, b, r2)}$. Podaj współrzędne środka $S = (a, b)$ i promień $r$.`,
                pola,
                odpowiedz,
                wynik,
                rozwiazanie: [
                  "Porównujemy z $(x - a)^2 + (y - b)^2 = r^2$. Znak w nawiasie jest przeciwny do współrzędnej środka.",
                  `Stąd $a = ${a}$ i $b = ${b}$, a $r^2 = ${r2}$.`,
                  `Promień: $r = \\sqrt{${r2}} = ${rr}$.`,
                ],
              };
            }
            const c = a * a + b * b - r2;
            return {
              tresc: `Równanie $${suma([[1, "x^2"], [1, "y^2"], [-2 * a, "x"], [-2 * b, "y"], [c, ""]])} = 0$ opisuje okrąg. Podaj współrzędne środka $S = (a, b)$ i promień $r$.`,
              pola,
              odpowiedz,
              wynik,
              rozwiazanie: [
                `Porównujemy z $x^2 + y^2 - 2ax - 2by + c = 0$: $-2a = ${-2 * a}$, więc $a = ${a}$, oraz $-2b = ${-2 * b}$, więc $b = ${b}$.`,
                `Wyraz wolny: $c = ${c}$, zatem $r^2 = a^2 + b^2 - c = ${a * a} + ${b * b} - ${nw(c)} = ${r2}$.`,
                `Promień: $r = \\sqrt{${r2}} = ${rr}$.`,
              ],
            };
          },
        },
        {
          id: "okrag-z-danych",
          nazwa: "Równanie okręgu z danych",
          opis: "Wybierz równanie okręgu o danym środku i punkcie na okręgu albo o danej średnicy.",
          generuj(r) {
            for (;;) {
              const srednica = r.chance();
              let a, b, r2, tresc, kroki;
              let zleR2;
              if (!srednica) {
                a = r.int(-5, 5); b = r.int(-5, 5);
                const dx = r.int(-6, 6), dy = r.int(-6, 6);
                if (dx === 0 && dy === 0) continue;
                const xp = a + dx, yp = b + dy;
                r2 = dx * dx + dy * dy;
                zleR2 = (Math.abs(dx) + Math.abs(dy)) ** 2 === r2 ? -1 : Math.abs(dx) + Math.abs(dy);
                tresc = `Okrąg ma środek w punkcie $S = ${pkt(a, b)}$ i przechodzi przez punkt $P = ${pkt(xp, yp)}$. Które równanie opisuje ten okrąg?`;
                kroki = [
                  `Promień to odległość środka od punktu $P$: $r^2 = |SP|^2 = (${xp} - ${nw(a)})^2 + (${yp} - ${nw(b)})^2 = ${dx * dx} + ${dy * dy} = ${r2}$.`,
                ];
              } else {
                const xa = r.int(-8, 8), ya = r.int(-8, 8);
                const u = r.int(-4, 4), v = r.int(-4, 4);
                if (u === 0 && v === 0) continue;
                const xb = xa + 2 * u, yb = ya + 2 * v;
                a = xa + u; b = ya + v;
                r2 = u * u + v * v;
                zleR2 = 4 * r2;
                tresc = `Odcinek $AB$, gdzie $A = ${pkt(xa, ya)}$ i $B = ${pkt(xb, yb)}$, jest średnicą okręgu. Które równanie opisuje ten okrąg?`;
                kroki = [
                  `Środek okręgu to środek odcinka $AB$: $S = \\left(\\frac{${xa} + ${nw(xb)}}{2}, \\frac{${ya} + ${nw(yb)}}{2}\\right) = ${pkt(a, b)}$.`,
                  `Kwadrat promienia: $r^2 = |SA|^2 = (${xa} - ${nw(a)})^2 + (${ya} - ${nw(b)})^2 = ${u * u} + ${v * v} = ${r2}$.`,
                ];
              }
              if (a === 0 && b === 0) continue;
              if (zleR2 < 0 || zleR2 === r2) continue;
              const dobra = okrag(a, b, r2);
              const opcje = [dobra, okrag(-a, -b, r2), okrag(a, b, zleR2), okrag(b, a, r2)];
              if (new Set(opcje).size !== 4) continue;
              const tasowane = r.shuffle(opcje);
              return {
                tresc,
                pola: [{ id: "w", typ: "wybor", etykieta: "Równanie okręgu", opcje: tasowane.map((o) => `$${o}$`) }],
                odpowiedz: { w: tasowane.indexOf(dobra) },
                wynik: `$${dobra}$`,
                rozwiazanie: [
                  ...kroki,
                  `Równanie okręgu: $(x - a)^2 + (y - b)^2 = r^2$, czyli $${dobra}$.`,
                ],
              };
            }
          },
        },
        {
          id: "okrag-polozenie",
          nazwa: "Położenie punktu względem okręgu",
          opis: "Rozstrzygnij, czy punkt leży wewnątrz okręgu, na okręgu czy na zewnątrz.",
          generuj(r) {
            for (;;) {
              const rodzaj = r.pick([0, 1, 2]);   // 0 – wewnątrz, 1 – na okręgu, 2 – na zewnątrz
              const a = r.int(-5, 5), b = r.int(-5, 5);
              let dx, dy, r2;
              if (rodzaj === 1) {
                [dx, dy] = r.pick([[3, 4], [4, 3], [0, 5], [5, 0], [6, 8], [8, 6], [5, 12]]);
                dx *= r.znak(); dy *= r.znak();
                r2 = dx * dx + dy * dy;
              } else {
                dx = r.int(-7, 7); dy = r.int(-7, 7);
                const rr = r.int(2, 9);
                r2 = rr * rr;
                const d2 = dx * dx + dy * dy;
                if (d2 === r2 || (rodzaj === 0) !== (d2 < r2) || Math.abs(d2 - r2) < 3) continue;
              }
              const d2 = dx * dx + dy * dy;
              const xp = a + dx, yp = b + dy;
              const nazwy = ["leży wewnątrz okręgu", "leży na okręgu", "leży na zewnątrz okręgu"];
              const por = rodzaj === 0 ? `$${d2} < ${r2}$` : rodzaj === 1 ? `$${d2} = ${r2}$` : `$${d2} > ${r2}$`;
              return {
                tresc: `Dany jest okrąg o równaniu $${okrag(a, b, r2)}$ i punkt $P = ${pkt(xp, yp)}$. Punkt $P$:`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Położenie punktu", opcje: nazwy }],
                odpowiedz: { w: rodzaj },
                wynik: nazwy[rodzaj],
                rozwiazanie: [
                  `Środek okręgu: $S = ${pkt(a, b)}$, a $r^2 = ${r2}$.`,
                  `Kwadrat odległości punktu od środka: $d^2 = (${xp} - ${nw(a)})^2 + (${yp} - ${nw(b)})^2 = ${dx * dx} + ${dy * dy} = ${d2}$.`,
                  `Porównujemy $d^2$ z $r^2$: ${por}, więc punkt ${nazwy[rodzaj]}.`,
                ],
              };
            }
          },
        },
      ],
    },
  ],
};
