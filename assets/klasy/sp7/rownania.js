// Klasa 7 (szkoła podstawowa) · rozdział V „Równania” – Matematyka z kluczem 7 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
// Tylko równania pierwszego stopnia z jedną niewiadomą: bez układów równań, bez nierówności, bez równań kwadratowych.
import { Q, q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** Powtarza losowanie, aż f() zwróci zadanie (wartość różną od null); f używa tego samego losownika, więc wynik jest powtarzalny. */
function probuj(f, proby = 2000) {
  for (let i = 0; i < proby; i++) {
    const w = f();
    if (w) return w;
  }
  throw new Error("Nie udało się wylosować zadania");
}

/** Zapis dziesiętny z przecinkiem do wzoru: dz(q(12, 10)) = "1{,}2". */
function dz(x) {
  const v = Q.z(x);
  for (let k = 0; k <= 4; k++) {
    const m = v.mul(10 ** k);
    if (m.calkowita) {
      const cyfry = String(Math.abs(m.n)).padStart(k + 1, "0");
      return `${v.ujemna ? "-" : ""}${k ? `${cyfry.slice(0, -k)}{,}${cyfry.slice(-k)}` : cyfry}`;
    }
  }
  return v.tex();
}

/** Liczba ujemna w nawiasie: nz(-3) = "(-3)". */
const nz = (n) => (n < 0 ? `(${n})` : `${n}`);

/** Wyraz bez znaku wiodącego: czlon(3, "x") = "3x", czlon(1, "x") = "x", czlon(5, "") = "5". */
function czlon(c, v) {
  const a = Math.abs(c);
  return v ? (a === 1 ? v : `${a}${v}`) : `${a}`;
}

/** Suma algebraiczna ze składników [współczynnik, litera]: wyr([[3, "x"], [-1, ""], [5, ""]]) = "3x - 1 + 5". */
function wyr(t) {
  let s = "";
  for (const [c, v] of t) {
    if (c === 0) continue;
    if (!s) s = `${c < 0 ? "-" : ""}${czlon(c, v)}`;
    else s += ` ${c < 0 ? "-" : "+"} ${czlon(c, v)}`;
  }
  return s || "0";
}

/** "p - s" z poprawnym znakiem: odejmij(5, 3) = "5 - 3", odejmij(5, -3) = "5 + 3". */
const odejmij = (p, s) => `${p} ${s < 0 ? "+" : "-"} ${Math.abs(s)}`;

/** Iloczyn z liczbą doklejoną ze znakiem: dzialanie(3, 4, -2) = "3 \\cdot 4 - 2"; dla b = 0 bez doklejki. */
const dzialanie = (c, x, b) => `${c === 1 ? "" : `${c} \\cdot `}${nz(x)}${b === 0 ? "" : ` ${b < 0 ? "-" : "+"} ${Math.abs(b)}`}`;

const gcd = (a, b) => (b ? gcd(b, a % b) : a);

/** Polska odmiana: mn(n, "rok", "lata", "lat"). */
const mn = (n, a, b, c) => (n === 1 ? a : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? b : c);
const lat = (n) => mn(n, "rok", "lata", "lat");

const pole = (id, etykieta) => ({ id, typ: "liczba", etykieta });
const nonzero = (r, a, b) => r.intBez(a, b, 0);

/** Zadanie z wyborem jednej z czterech odpowiedzi. */
function wybor(r, { tresc, etykieta, poprawne, bledne, rozwiazanie, wynik }) {
  const opcje = r.shuffle([poprawne, ...bledne]).map((o) => `$${o}$`);
  return {
    tresc,
    pola: [{ id: "w", typ: "wybor", etykieta, opcje }],
    odpowiedz: { w: opcje.indexOf(`$${poprawne}$`) },
    wynik: wynik ?? `$${poprawne}$`,
    rozwiazanie,
  };
}

// --- Wzory do generatora „Przekształć wzór”: iloczyn, połowa iloczynu, obwód, suma.

function wzoryZLiter() {
  const lista = [];
  const dodaj = (wzor, szuk, poprawne, bledne, kroki) => lista.push({ wzor, szuk, poprawne, bledne, kroki });
  const iloczyn = ([X, Y, Z]) => {
    const w = `${X} = ${Y} \\cdot ${Z}`;
    dodaj(w, Y, `\\frac{${X}}{${Z}}`, [`${X} \\cdot ${Z}`, `\\frac{${Z}}{${X}}`, `${X} - ${Z}`],
      [`Chcemy mieć $${Y}$ samo po jednej stronie. Dzielimy obie strony wzoru przez $${Z}$.`, `Otrzymujemy $${Y} = \\frac{${X}}{${Z}}$.`]);
    dodaj(w, Z, `\\frac{${X}}{${Y}}`, [`${X} \\cdot ${Y}`, `\\frac{${Y}}{${X}}`, `${X} - ${Y}`],
      [`Chcemy mieć $${Z}$ samo po jednej stronie. Dzielimy obie strony wzoru przez $${Y}$.`, `Otrzymujemy $${Z} = \\frac{${X}}{${Y}}$.`]);
  };
  const trojkat = ([X, Y, Z]) => {
    const w = `${X} = \\frac{${Y} \\cdot ${Z}}{2}`;
    dodaj(w, Y, `\\frac{2${X}}{${Z}}`, [`\\frac{${X}}{2${Z}}`, `\\frac{${X} \\cdot ${Z}}{2}`, `2${X} \\cdot ${Z}`],
      [`Mnożymy obie strony wzoru przez $2$, żeby zniknął ułamek: $2${X} = ${Y} \\cdot ${Z}$.`, `Dzielimy obie strony przez $${Z}$: $${Y} = \\frac{2${X}}{${Z}}$.`]);
    dodaj(w, Z, `\\frac{2${X}}{${Y}}`, [`\\frac{${X}}{2${Y}}`, `\\frac{${X} \\cdot ${Y}}{2}`, `2${X} \\cdot ${Y}`],
      [`Mnożymy obie strony wzoru przez $2$, żeby zniknął ułamek: $2${X} = ${Y} \\cdot ${Z}$.`, `Dzielimy obie strony przez $${Y}$: $${Z} = \\frac{2${X}}{${Y}}$.`]);
  };
  const obwod = ([X, Y, Z]) => {
    const w = `${X} = 2${Y} + 2${Z}`;
    dodaj(w, Y, `\\frac{${X} - 2${Z}}{2}`, [`${X} - 2${Z}`, `\\frac{${X} + 2${Z}}{2}`, `\\frac{${X} - ${Z}}{2}`],
      [`Odejmujemy $2${Z}$ od obu stron: $${X} - 2${Z} = 2${Y}$.`, `Dzielimy obie strony przez $2$: $${Y} = \\frac{${X} - 2${Z}}{2}$.`]);
    dodaj(w, Z, `\\frac{${X} - 2${Y}}{2}`, [`${X} - 2${Y}`, `\\frac{${X} + 2${Y}}{2}`, `\\frac{${X} - ${Y}}{2}`],
      [`Odejmujemy $2${Y}$ od obu stron: $${X} - 2${Y} = 2${Z}$.`, `Dzielimy obie strony przez $2$: $${Z} = \\frac{${X} - 2${Y}}{2}$.`]);
  };
  const suma = ([X, Y, Z]) => {
    const w = `${X} = ${Y} + ${Z}`;
    dodaj(w, Y, `${X} - ${Z}`, [`${X} + ${Z}`, `${Z} - ${X}`, `${X} \\cdot ${Z}`],
      [`Chcemy mieć $${Y}$ samo po jednej stronie, więc odejmujemy $${Z}$ od obu stron.`, `Otrzymujemy $${Y} = ${X} - ${Z}$.`]);
    dodaj(w, Z, `${X} - ${Y}`, [`${X} + ${Y}`, `${Y} - ${X}`, `${X} \\cdot ${Y}`],
      [`Chcemy mieć $${Z}$ samo po jednej stronie, więc odejmujemy $${Y}$ od obu stron.`, `Otrzymujemy $${Z} = ${X} - ${Y}$.`]);
  };
  const objetosc = () => {
    const w = "V = a \\cdot b \\cdot c";
    const lit = ["a", "b", "c"];
    for (const szuk of lit) {
      const [A, B] = lit.filter((l) => l !== szuk);
      dodaj(w, szuk, `\\frac{V}{${A} \\cdot ${B}}`, [`\\frac{V}{${A}}`, `V - ${A} \\cdot ${B}`, `V \\cdot ${A} \\cdot ${B}`],
        [`Chcemy mieć $${szuk}$ samo po jednej stronie. Dzielimy obie strony wzoru przez iloczyn $${A} \\cdot ${B}$.`, `Otrzymujemy $${szuk} = \\frac{V}{${A} \\cdot ${B}}$.`]);
    }
  };
  objetosc();
  [["P", "a", "h"], ["s", "v", "t"], ["C", "n", "c"], ["m", "d", "V"], ["F", "m", "a"]].forEach(iloczyn);
  [["P", "a", "h"], ["P", "a", "b"], ["P", "b", "h"]].forEach(trojkat);
  [["Ob", "a", "b"], ["Ob", "x", "y"], ["Ob", "m", "n"]].forEach(obwod);
  [["c", "a", "b"], ["S", "x", "y"], ["w", "p", "r"]].forEach(suma);
  return lista;
}
const WZORY = wzoryZLiter();

/** Rzeczy z realnymi cenami przed zmianą (wielokrotności 20 zł, żeby ceny po zmianie były całkowite). */
const RZECZY = [
  { n: "rower", k: "kosztował", ceny: [800, 1000, 1200, 1400, 1600, 2000, 2400] },
  { n: "plecak", k: "kosztował", ceny: [60, 80, 100, 120, 140, 160, 200] },
  { n: "telefon", k: "kosztował", ceny: [400, 600, 800, 1000, 1200, 1600, 2000] },
  { n: "kurtka", k: "kosztowała", ceny: [100, 120, 160, 200, 240, 300, 400] },
  { n: "gra komputerowa", k: "kosztowała", ceny: [60, 80, 100, 120, 160, 200] },
  { n: "książka", k: "kosztowała", ceny: [40, 60] },
];

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ Co to jest równanie
    {
      id: "co-to-jest-rownanie",
      nazwa: "Co to jest równanie",
      sciaga: [
        {
          nazwa: "Równanie i niewiadoma",
          slownie: "Równanie to dwa wyrażenia (np. $x+5$ albo $12$) połączone znakiem równości. Litera, której wartości szukamy, to niewiadoma. Po lewej stronie znaku $=$ jest lewa strona równania, a po prawej prawa strona.",
          tex: "x+5=12",
          litery: "$x$ – niewiadoma.",
          przyklad: "W równaniu $x+5=12$ lewa strona to $x+5$, a prawa to $12$. Pytamy: jaką liczbę trzeba dodać do $5$, żeby dostać $12$?",
        },
        {
          nazwa: "Rozwiązanie równania",
          slownie: "Rozwiązaniem równania jest liczba, która po wstawieniu w miejsce niewiadomej daje równość. Rozwiązać równanie to znaleźć taką liczbę.",
          przyklad: "Dla $x=7$ mamy $7+5=12$, więc $7$ jest rozwiązaniem równania $x+5=12$. Liczba $8$ nim nie jest, bo $8+5=13$, a to nie jest $12$.",
          uwaga: "Liczbę ujemną wstawiamy w nawiasie. Dla $x=-2$ w równaniu $3x+1=-5$ liczymy $3\\cdot(-2)+1$.",
        },
        {
          nazwa: "Sprawdzanie rozwiązania",
          slownie: "Aby sprawdzić, czy liczba jest rozwiązaniem, osobno liczymy lewą stronę $L$ i prawą stronę $P$. Jeśli wyjdzie to samo, liczba jest rozwiązaniem.",
          tex: "L=P",
          litery: "$L$ – wartość lewej strony, $P$ – wartość prawej strony.",
          przyklad: "Czy $x=4$ jest rozwiązaniem równania $3x-2=10$? $L=3\\cdot4-2=10$ i $P=10$. Tak, bo $L=P$. Dla równania z nawiasem $2(x-1)=8$ i $x=5$: $L=2\\cdot(5-1)=8$ i $P=8$, więc $5$ jest rozwiązaniem.",
          uwaga: "Każdą stronę licz osobno. Nie przenoś wyniku z jednej strony na drugą.",
        },
        {
          nazwa: "Zapisywanie równania",
          slownie: "Zadanie opisane słowami zamieniamy na równanie: niewiadomą oznaczamy literą, zapisujemy wyrażenia i łączymy je znakiem $=$.",
          przyklad: "Ola ma $x$ lat, a za $4$ lata będzie miała $15$ lat: $x+4=15$. Liczba $x$ pomnożona przez $3$ i zmniejszona o $2$ daje $19$: $3x-2=19$.",
          uwaga: "„Liczba o $5$ większa od podwojonej liczby $x$” to $2x+5$, a nie $2(x+5)$.",
        },
      ],
      jak: [
        "Zapisz równanie i zobacz, co jest jego lewą, a co prawą stroną.",
        "Wstaw sprawdzaną liczbę w miejsce niewiadomej (liczbę ujemną w nawiasie).",
        "Policz osobno lewą i prawą stronę.",
        "Jeśli obie strony są równe, liczba jest rozwiązaniem. Jeśli nie, nie jest.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Ola ma $x$ lat. Za $4$ lata będzie miała $15$ lat. Które równanie opisuje tę sytuację? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x-4=15$", "$x+4=15$", "$4x=15$", "$x+15=4$"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Która liczba jest rozwiązaniem równania $3x-4=11$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$7$", "$15$", "$5$"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Sprawdzamy, czy liczba $4$ jest rozwiązaniem równań. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Liczba $4$ jest rozwiązaniem równania $2x+3=11$.", litery: "PF", poprawna: 0 },
            { tekst: "Liczba $4$ jest rozwiązaniem równania $5x-6=15$.", litery: "PF", poprawna: 1 },
            { tekst: "Liczba $4$ jest rozwiązaniem równania $3(x-1)=9$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "4",
          tresc: "Liczba o $7$ większa od podwojonej liczby $x$ jest równa $19$. Które równanie opisuje tę sytuację? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2(x+7)=19$", "$2x-7=19$", "$x+7=19$", "$2x+7=19$"],
          poprawna: 3,
        },
        {
          nr: "5",
          tresc: "Które równanie ma rozwiązanie $x=-2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x+5=3$", "$2x=4$", "$x-2=0$", "$3x+1=7$"],
          poprawna: 0,
        },
        {
          nr: "6",
          tresc: "Która liczba jest rozwiązaniem równania $2(x-3)=10$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$", "$13$", "$8$", "$5$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "7",
          punkty: 2,
          tresc: "Kasia myśli o pewnej liczbie. Gdy pomnoży ją przez $3$ i odejmie $5$, dostanie $16$. Zapisz równanie opisujące tę sytuację. Sprawdź, czy liczba $7$ jest jego rozwiązaniem. **Zapisz obliczenia.**",
          rozwiazanie: "Niewiadoma: $x$ – liczba, o której myśli Kasia.\n\nRównanie: $3x-5=16$.\n\nDla $x=7$: $L=3\\cdot7-5=21-5=16$ oraz $P=16$.\n\nLewa strona jest równa prawej, więc liczba $7$ jest rozwiązaniem.\n\nOdpowiedź: Równanie to $3x-5=16$, a liczba $7$ jest jego rozwiązaniem.",
        },
        {
          nr: "8",
          punkty: 2,
          tresc: "Paweł miał $x$ zł. Kupił bilet za $12$ zł i zostało mu $18$ zł. Zapisz równanie opisujące tę sytuację. Sprawdź, czy Paweł mógł mieć na początku $20$ zł i czy mógł mieć $30$ zł. **Zapisz obliczenia.**",
          rozwiazanie: "Po zakupie Paweł miał $x-12$ zł, a to jest $18$ zł.\n\nRównanie: $x-12=18$.\n\nDla $x=20$: $L=20-12=8$, a $P=18$. Strony nie są równe.\n\nDla $x=30$: $L=30-12=18$ oraz $P=18$. Strony są równe.\n\nOdpowiedź: Równanie to $x-12=18$. Paweł miał na początku $30$ zł, a nie $20$ zł.",
        },
      ],
      generatory: [
        {
          id: "ktora-liczba",
          nazwa: "Która liczba pasuje?",
          opis: "Wybierz liczbę, która jest rozwiązaniem równania. Sprawdź ją, wstawiając w miejsce niewiadomej.",
          generuj(r) {
            const v = r.pick(["x", "y", "n", "t"]);
            return probuj(() => {
              const a = r.int(2, 7);
              const b = nonzero(r, -9, 9);
              const x = nonzero(r, -6, 8);
              const c = a * x + b;
              const kand = [c - b, c + b, -x, x + 1, x - 1, x + 2];
              const bledne = [];
              for (const k of kand) if (k !== x && !bledne.includes(k) && bledne.length < 3) bledne.push(k);
              if (bledne.length < 3) return null;
              const rownanie = `${wyr([[a, v], [b, ""]])} = ${c}`;
              const o = bledne[0];
              return wybor(r, {
                tresc: `Która z podanych liczb jest rozwiązaniem równania $${rownanie}$?`,
                etykieta: "Rozwiązanie",
                poprawne: `${x}`,
                bledne: bledne.map(String),
                wynik: `$${v} = ${x}$`,
                rozwiazanie: [
                  `Wstawiamy $${v} = ${x}$ i liczymy lewą stronę: $L = ${dzialanie(a, x, b)} = ${c}$.`,
                  `Prawa strona to $P = ${c}$, więc $L = P$ i liczba $${x}$ jest rozwiązaniem.`,
                  `Dla porównania $${v} = ${o}$ daje $L = ${dzialanie(a, o, b)} = ${a * o + b}$, a to nie jest $${c}$.`,
                ],
              });
            });
          },
        },
        {
          id: "opis-na-rownanie",
          nazwa: "Opis na równanie",
          opis: "Wybierz równanie, które opisuje sytuację z zadania (wiek, cena, liczba, pieniądze).",
          generuj(r) {
            const typ = r.int(0, 3);
            let tresc, poprawne, bledne, kroki;
            if (typ === 0) {
              const [A, Ad] = r.pick([["Ania", "Ani"], ["Kasia", "Kasi"], ["Ola", "Oli"], ["Zosia", "Zosi"]]);
              const k = r.int(2, 9);
              const m = k + r.int(8, 15);
              tresc = `${A} ma $x$ ${lat(11)}. Za $${k}$ ${lat(k)} będzie miała $${m}$ ${lat(m)}. Które równanie opisuje tę sytuację?`;
              poprawne = `x + ${k} = ${m}`;
              bledne = [`x - ${k} = ${m}`, `${k}x = ${m}`, `x + ${m} = ${k}`];
              kroki = [`Za $${k}$ ${lat(k)} wiek ${Ad} to teraźniejszy wiek plus $${k}$: $x + ${k}$.`, `Ma to być $${m}$, więc $x + ${k} = ${m}$.`];
            } else if (typ === 1) {
              const k = r.int(3, 9);
              const x0 = r.int(2, 9);
              const m = k * x0;
              tresc = `Zeszyt kosztuje $x$ zł. Za $${k}$ ${mn(k, "zeszyt", "zeszyty", "zeszytów")} zapłacono $${m}$ zł. Które równanie opisuje tę sytuację?`;
              poprawne = `${k}x = ${m}`;
              bledne = [`x + ${k} = ${m}`, `x : ${k} = ${m}`, `x = ${k} + ${m}`];
              kroki = [`Cena $${k}$ zeszytów to liczba zeszytów razy cena jednego: $${k}x$.`, `Ma to być $${m}$ zł, więc $${k}x = ${m}$.`];
            } else if (typ === 2) {
              const k = r.int(2, 6);
              const n = r.int(2, 9);
              const m = k * r.int(2, 9) + n;
              tresc = `Pewną liczbę $x$ pomnożono przez $${k}$ i do wyniku dodano $${n}$. Otrzymano $${m}$. Które równanie opisuje tę sytuację?`;
              poprawne = `${k}x + ${n} = ${m}`;
              bledne = [`${k}(x + ${n}) = ${m}`, `${k}x - ${n} = ${m}`, `x + ${k} + ${n} = ${m}`];
              kroki = [`Najpierw mnożymy: $${k}x$. Potem dodajemy $${n}$: $${k}x + ${n}$.`, `Wynik to $${m}$, więc $${k}x + ${n} = ${m}$.`];
            } else {
              const A = r.pick(["Ula", "Ewa", "Marta", "Basia"]);
              const n = r.int(3, 15);
              const m = r.int(5, 20);
              tresc = `${A} miała $x$ zł. Wydała $${n}$ zł i zostało jej $${m}$ zł. Które równanie opisuje tę sytuację?`;
              poprawne = `x - ${n} = ${m}`;
              bledne = [`x + ${n} = ${m}`, `${n} - x = ${m}`, `${n}x = ${m}`];
              kroki = [`Po wydaniu pieniędzy zostało $x - ${n}$ zł.`, `Zostało $${m}$ zł, więc $x - ${n} = ${m}$.`];
            }
            return wybor(r, { tresc, etykieta: "Równanie", poprawne, bledne, rozwiazanie: kroki });
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Rozwiązywanie równań
    {
      id: "rozwiazywanie-rownan",
      nazwa: "Rozwiązywanie równań",
      sciaga: [
        {
          nazwa: "Zasada wagi",
          slownie: "Równanie jest jak waga w równowadze. Gdy po obu stronach dodamy, odejmiemy, pomnożymy albo podzielimy przez tę samą liczbę (różną od zera), rozwiązanie się nie zmieni.",
          tex: "ax=b\\qquad x=\\frac{b}{a}",
          rysunek: `<svg viewBox="0 0 300 164"><line class="l" x1="30" y1="26" x2="114" y2="26"/><line class="l" x1="72" y1="26" x2="72" y2="118"/><line class="l" x1="56" y1="118" x2="88" y2="118"/><line class="p" x1="30" y1="26" x2="3" y2="96"/><line class="p" x1="30" y1="26" x2="57" y2="96"/><line class="a" x1="3" y1="96" x2="57" y2="96"/><line class="p" x1="114" y1="26" x2="87" y2="96"/><line class="p" x1="114" y1="26" x2="141" y2="96"/><line class="a" x1="87" y1="96" x2="141" y2="96"/><circle class="k" cx="72" cy="26" r="3"/><rect class="w2" x="11" y="72" width="18" height="24"/><rect class="l" x="11" y="72" width="18" height="24"/><text class="t" x="20" y="89" text-anchor="middle">x</text><rect class="w" x="31" y="72" width="18" height="24"/><rect class="l" x="31" y="72" width="18" height="24"/><text x="40" y="89" text-anchor="middle">5</text><rect class="w" x="99" y="72" width="30" height="24"/><rect class="l" x="99" y="72" width="30" height="24"/><text x="114" y="89" text-anchor="middle">12</text><line class="l" x1="185" y1="26" x2="269" y2="26"/><line class="l" x1="227" y1="26" x2="227" y2="118"/><line class="l" x1="211" y1="118" x2="243" y2="118"/><line class="p" x1="185" y1="26" x2="158" y2="96"/><line class="p" x1="185" y1="26" x2="212" y2="96"/><line class="a" x1="158" y1="96" x2="212" y2="96"/><line class="p" x1="269" y1="26" x2="242" y2="96"/><line class="p" x1="269" y1="26" x2="296" y2="96"/><line class="a" x1="242" y1="96" x2="296" y2="96"/><circle class="k" cx="227" cy="26" r="3"/><rect class="w2" x="172" y="72" width="26" height="24"/><rect class="l" x="172" y="72" width="26" height="24"/><text class="t" x="185" y="89" text-anchor="middle">x</text><rect class="w" x="256" y="72" width="26" height="24"/><rect class="l" x="256" y="72" width="26" height="24"/><text x="269" y="89" text-anchor="middle">7</text><line class="a" x1="145" y1="60" x2="155" y2="60"/><polyline class="a" points="151,56 155,60 151,64"/><text x="72" y="140" text-anchor="middle"><tspan font-style="italic">x</tspan> + 5 = 12</text><text x="227" y="140" text-anchor="middle"><tspan font-style="italic">x</tspan> = 7</text><text class="tm" x="150" y="156" text-anchor="middle">z obu stron zdejmujemy 5</text></svg>`,
          litery: "$a$ – liczba różna od zera.",
          przyklad: "W równaniu $x+5=12$ odejmujemy $5$ od obu stron i dostajemy $x=7$. W równaniu $4x=20$ dzielimy obie strony przez $4$ i dostajemy $x=5$.",
          uwaga: "Robimy to samo po obu stronach, a nie tylko po jednej.",
        },
        {
          nazwa: "Liczba i niewiadoma",
          slownie: "W równaniu $ax+b=c$ najpierw pozbywamy się dodanej lub odjętej liczby, a potem dzielimy przez liczbę stojącą przy niewiadomej.",
          tex: "ax+b=c",
          rysunek: `<svg viewBox="0 0 300 156"><line class="l" x1="60" y1="24" x2="240" y2="24"/><line class="l" x1="150" y1="24" x2="150" y2="124"/><line class="l" x1="134" y1="124" x2="166" y2="124"/><circle class="k" cx="150" cy="24" r="3"/><line class="p" x1="60" y1="24" x2="4" y2="92"/><line class="p" x1="60" y1="24" x2="116" y2="92"/><line class="a" x1="4" y1="92" x2="116" y2="92"/><line class="p" x1="240" y1="24" x2="184" y2="92"/><line class="p" x1="240" y1="24" x2="296" y2="92"/><line class="a" x1="184" y1="92" x2="296" y2="92"/><rect class="w2" x="13" y="68" width="22" height="24"/><rect class="l" x="13" y="68" width="22" height="24"/><text class="t" x="24" y="84" text-anchor="middle">x</text><rect class="w2" x="37" y="68" width="22" height="24"/><rect class="l" x="37" y="68" width="22" height="24"/><text class="t" x="48" y="84" text-anchor="middle">x</text><rect class="w2" x="61" y="68" width="22" height="24"/><rect class="l" x="61" y="68" width="22" height="24"/><text class="t" x="72" y="84" text-anchor="middle">x</text><rect class="w" x="85" y="68" width="22" height="24"/><rect class="l" x="85" y="68" width="22" height="24"/><text x="96" y="84" text-anchor="middle">4</text><rect class="w" x="222" y="68" width="36" height="24"/><rect class="l" x="222" y="68" width="36" height="24"/><text x="240" y="84" text-anchor="middle">19</text><text x="60" y="114" text-anchor="middle">3<tspan font-style="italic">x</tspan> + 4</text><text x="240" y="114" text-anchor="middle">19</text><text class="tm" x="150" y="148" text-anchor="middle">zdejmujemy 4: 3x = 15, więc x = 5</text></svg>`,
          przyklad: "$3x+4=19$. Odejmujemy $4$: $3x=15$. Dzielimy przez $3$: $x=5$. Sprawdzenie: $3\\cdot5+4=19$.",
          uwaga: "Z $3x+4=19$ nie dostaniemy $3x=19$. Liczbę $4$ odejmujemy od obu stron.",
        },
        {
          nazwa: "Niewiadoma po obu stronach",
          slownie: "Wyrazy z niewiadomą zbieramy po jednej stronie, a same liczby po drugiej. Gdy przenosimy wyraz na drugą stronę, zmieniamy jego znak.",
          przyklad: "$5x-3=2x+9$. Odejmujemy $2x$: $3x-3=9$. Dodajemy $3$: $3x=12$. Dzielimy przez $3$: $x=4$. Sprawdzenie: $L=5\\cdot4-3=17$ i $P=2\\cdot4+9=17$.",
          uwaga: "Przenosząc wyraz, zmień jego znak: $-3$ po drugiej stronie to $+3$.",
        },
        {
          nazwa: "Nawiasy i ułamki",
          slownie: "Najpierw opuszczamy nawiasy, tak jak w poprzednim rozdziale. Gdy w równaniu jest ułamek, mnożymy obie strony przez mianownik.",
          przyklad: "$2(x+3)=14$. Opuszczamy nawias: $2x+6=14$, więc $2x=8$ i $x=4$. Dla $\\frac{x}{3}+1=5$ mamy $\\frac{x}{3}=4$. Mnożymy przez $3$ i dostajemy $x=12$.",
          uwaga: "Mnożymy każdy wyraz, także ten bez ułamka: $\\frac{x}{3}+1=5$ po pomnożeniu przez $3$ daje $x+3=15$.",
        },
        {
          nazwa: "Minus przed nawiasem",
          slownie: "Gdy przed nawiasem stoi minus, po opuszczeniu nawiasu zmieniamy znak każdego wyrazu w środku.",
          tex: "-(x-3)=-x+3",
          przyklad: "$5-(x-3)=2x-4$. Opuszczamy nawias: $5-x+3=2x-4$, czyli $8-x=2x-4$. Dodajemy $x$ i $4$: $12=3x$. Dzielimy przez $3$: $x=4$. Sprawdzenie: $L=5-(4-3)=4$ i $P=2\\cdot4-4=4$.",
          uwaga: "Błąd: $-(x-3)=-x-3$. Minus zmienia znak także przy $3$.",
        },
        {
          nazwa: "Ułamki po obu stronach",
          slownie: "Gdy w równaniu jest kilka ułamków, mnożymy obie strony przez wspólny mianownik. Mnożymy każdy wyraz. Licznik z dwoma wyrazami bierzemy w nawias.",
          przyklad: "$\\frac{x}{2}=\\frac{x}{3}+2$. Mnożymy przez $6$: $3x=2x+12$, więc $x=12$. Dla $\\frac{x+1}{2}=\\frac{x-1}{3}+2$ mnożymy przez $6$: $3(x+1)=2(x-1)+12$, czyli $3x+3=2x+10$ i $x=7$.",
          uwaga: "Mnożymy też wyraz bez ułamka: $2\\cdot6=12$. Licznik $x+1$ bierzemy w nawias, bo mnożymy cały licznik.",
        },
        {
          nazwa: "Brak rozwiązania lub wiele",
          slownie: "Czasem po uproszczeniu niewiadoma znika. Gdy zostaje nieprawda (np. $3=7$), równanie nie ma rozwiązania. Takie równanie nazywamy sprzecznym. Gdy zostaje prawda (np. $4=4$), spełnia je każda liczba. Takie równanie nazywamy tożsamościowym.",
          przyklad: "$2x+3=2x+7$: po odjęciu $2x$ mamy $3=7$, więc nie ma rozwiązania (równanie sprzeczne). $2(x+1)=2x+2$: mamy $2x+2=2x+2$, więc każda liczba jest rozwiązaniem (równanie tożsamościowe).",
          uwaga: "Równanie $3x+5=5$ ma rozwiązanie $x=0$. Liczba $0$ to zwykła liczba, więc to nie jest równanie bez rozwiązania.",
        },
      ],
      jak: [
        "Opuść nawiasy, pozbądź się ułamków (mnożąc obie strony przez mianownik) i zredukuj wyrazy podobne.",
        "Zbierz wyrazy z niewiadomą po jednej stronie, a liczby po drugiej. Przenosząc, zmień znak.",
        "Podziel obie strony przez liczbę stojącą przy niewiadomej.",
        "Sprawdź wynik: policz osobno lewą i prawą stronę.",
      ],
      zadania: [
        {
          nr: "9",
          tresc: "Jakie jest rozwiązanie równania $4x-7=17$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=6$", "$x=\\frac{5}{2}$", "$x=-6$", "$x=24$"],
          poprawna: 0,
        },
        {
          nr: "10",
          tresc: "Jakie jest rozwiązanie równania $7x-5=3x+11$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=\\frac{3}{2}$", "$x=4$", "$x=\\frac{8}{5}$", "$x=-4$"],
          poprawna: 1,
        },
        {
          nr: "11",
          tresc: "Jakie jest rozwiązanie równania $3(x-2)=2x+5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=7$", "$x=-1$", "$x=11$", "$x=\\frac{11}{5}$"],
          poprawna: 2,
        },
        {
          nr: "12",
          tresc: "Jakie jest rozwiązanie równania $\\frac{x}{4}+3=7$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=4$", "$x=1$", "$x=40$", "$x=16$"],
          poprawna: 3,
        },
        {
          nr: "13",
          tresc: "Dane są trzy równania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Równanie $2(x+3)=2x+6$ ma nieskończenie wiele rozwiązań.", litery: "PF", poprawna: 0 },
            { tekst: "Równanie $3x+1=3x+4$ ma jedno rozwiązanie.", litery: "PF", poprawna: 1 },
            { tekst: "Równanie $5x=0$ ma rozwiązanie $x=0$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "14",
          tresc: "Jakie jest rozwiązanie równania $5-x=2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=7$", "$x=3$", "$x=-3$", "$x=-7$"],
          poprawna: 1,
        },
        {
          nr: "15",
          tresc: "Jakie jest rozwiązanie równania $-(x-3)=5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=-2$", "$x=8$", "$x=2$", "$x=-8$"],
          poprawna: 0,
        },
        {
          nr: "16",
          tresc: "Jakie jest rozwiązanie równania $\\frac{x}{2}=\\frac{x}{3}+2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x=2$", "$x=-12$", "$x=12$", "$x=6$"],
          poprawna: 2,
        },
        {
          nr: "17",
          tresc: "Ile rozwiązań ma równanie $3(x+2)=3x+5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["Jedno rozwiązanie: $x=0$.", "Jedno rozwiązanie: $x=-1$.", "Każda liczba jest rozwiązaniem.", "Równanie nie ma rozwiązania."],
          poprawna: 3,
        },
        {
          nr: "18",
          tresc: "Jakie jest rozwiązanie równania $3x+5=5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["Równanie nie ma rozwiązania.", "$x=\\frac{5}{3}$", "$x=0$", "$x=10$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "19",
          punkty: 2,
          tresc: "Rozwiąż równanie $4(x-3)=2x+10$ i sprawdź rozwiązanie. **Zapisz obliczenia.**",
          rozwiazanie: "Opuszczamy nawias: $4x-12=2x+10$.\n\nOdejmujemy $2x$ od obu stron: $2x-12=10$.\n\nDodajemy $12$ do obu stron: $2x=22$.\n\nDzielimy przez $2$: $x=11$.\n\nSprawdzenie: $L=4\\cdot(11-3)=32$ oraz $P=2\\cdot11+10=32$.\n\nOdpowiedź: $x=11$.",
        },
        {
          nr: "20",
          punkty: 3,
          tresc: "Rozwiąż równanie $\\frac{x}{2}+\\frac{x}{3}=10$ i sprawdź rozwiązanie. **Zapisz obliczenia.**",
          rozwiazanie: "Mianowniki to $2$ i $3$, więc mnożymy obie strony przez $6$.\n\nKażdy wyraz mnożymy przez $6$: $3x+2x=60$.\n\nRedukujemy: $5x=60$.\n\nDzielimy przez $5$: $x=12$.\n\nSprawdzenie: $L=\\frac{12}{2}+\\frac{12}{3}=6+4=10$ oraz $P=10$.\n\nOdpowiedź: $x=12$.",
        },
        {
          nr: "21",
          punkty: 3,
          tresc: "Rozwiąż równanie $7-(x+2)=3x-11$ i sprawdź rozwiązanie. **Zapisz obliczenia.**",
          rozwiazanie: "Przed nawiasem jest minus, więc zmieniamy znaki w nawiasie: $7-x-2=3x-11$.\n\nRedukujemy: $5-x=3x-11$.\n\nDodajemy $x$ i $11$ do obu stron: $16=4x$.\n\nDzielimy przez $4$: $x=4$.\n\nSprawdzenie: $L=7-(4+2)=1$ oraz $P=3\\cdot4-11=1$.\n\nOdpowiedź: $x=4$.",
        },
        {
          nr: "22",
          punkty: 3,
          tresc: "Rozwiąż równanie $\\frac{x-2}{3}=\\frac{x+4}{5}$ i sprawdź rozwiązanie. **Zapisz obliczenia.**",
          rozwiazanie: "Mianowniki to $3$ i $5$, więc mnożymy obie strony przez $15$.\n\nLicznik bierzemy w nawias: $5(x-2)=3(x+4)$.\n\nOpuszczamy nawiasy: $5x-10=3x+12$.\n\nOdejmujemy $3x$ i dodajemy $10$: $2x=22$.\n\nDzielimy przez $2$: $x=11$.\n\nSprawdzenie: $L=\\frac{11-2}{3}=3$ oraz $P=\\frac{11+4}{5}=3$.\n\nOdpowiedź: $x=11$.",
        },
        {
          nr: "23",
          punkty: 2,
          tresc: "Rozwiąż równania: $3(x+2)-x=2x+6$ oraz $2(x-1)=2x+3$. Dla każdego z nich napisz, czy ma jedno rozwiązanie, czy nie ma rozwiązania, czy spełnia je każda liczba. **Zapisz obliczenia.**",
          rozwiazanie: "Pierwsze równanie: $3x+6-x=2x+6$, czyli $2x+6=2x+6$.\n\nPo odjęciu $2x+6$ od obu stron zostaje $0=0$. To prawda, więc spełnia je każda liczba (równanie tożsamościowe).\n\nDrugie równanie: $2x-2=2x+3$.\n\nPo odjęciu $2x$ od obu stron zostaje $-2=3$. To nieprawda, więc równanie nie ma rozwiązania (równanie sprzeczne).\n\nOdpowiedź: Pierwsze równanie spełnia każda liczba, a drugie nie ma rozwiązania.",
        },
      ],
      generatory: [
        {
          id: "minus-przed-nawiasem",
          nazwa: "Minus przed nawiasem",
          opis: "Rozwiąż równanie z minusem przed nawiasem. Zmień znaki w nawiasie.",
          generuj(r) {
            const v = r.pick(["x", "y", "n", "t"]);
            const p = r.int(3, 15);
            const b0 = nonzero(r, -8, 8);
            const b = b0 === p ? -b0 : b0;
            const x = nonzero(r, -6, 9);
            const c = p - x - b;
            const K = p - b;
            return {
              tresc: `Rozwiąż równanie $${p} - (${wyr([[1, v], [b, ""]])}) = ${c}$.`,
              pola: [pole("x", `$${v} =$`)],
              odpowiedz: { x: q(x) },
              wynik: `$${v} = ${x}$`,
              rozwiazanie: [
                `Przed nawiasem jest minus, więc zmieniamy znaki w nawiasie: $${p} - ${v} ${b > 0 ? "-" : "+"} ${Math.abs(b)} = ${c}$.`,
                `Liczymy liczby: $${K} - ${v} = ${c}$.`,
                `${K > 0 ? "Odejmujemy" : "Dodajemy"} $${Math.abs(K)}$ ${K > 0 ? "od" : "do"} obu stron: $-${v} = ${c - K}$.`,
                `Mnożymy obie strony przez $-1$: $${v} = ${x}$.`,
                `Sprawdzenie: $L = ${p} - (${x} ${b > 0 ? "+" : "-"} ${Math.abs(b)}) = ${p} - ${nz(x + b)} = ${c}$ i $P = ${c}$.`,
              ],
            };
          },
        },
        {
          id: "ulamki-w-rownaniu",
          nazwa: "Ułamki w równaniu",
          opis: "Rozwiąż równanie z ułamkami. Pomnóż obie strony przez wspólny mianownik (każdy wyraz).",
          generuj(r) {
            const v = r.pick(["x", "y", "n", "t"]);
            if (r.chance()) {
              return probuj(() => {
                const k = r.int(2, 5);
                const a = nonzero(r, -6, 6);
                const c = r.int(2, 8);
                const x = k * c - a;
                return {
                  tresc: `Rozwiąż równanie $\\frac{${wyr([[1, v], [a, ""]])}}{${k}} = ${c}$.`,
                  pola: [pole("x", `$${v} =$`)],
                  odpowiedz: { x: q(x) },
                  wynik: `$${v} = ${x}$`,
                  rozwiazanie: [
                    `Mnożymy obie strony przez $${k}$: $${wyr([[1, v], [a, ""]])} = ${c} \\cdot ${k} = ${k * c}$.`,
                    `${a > 0 ? "Odejmujemy" : "Dodajemy"} $${Math.abs(a)}$ ${a > 0 ? "od" : "do"} obu stron: $${v} = ${odejmij(k * c, a)} = ${x}$.`,
                    `Sprawdzenie: $L = \\frac{${nz(x)} ${a < 0 ? "-" : "+"} ${Math.abs(a)}}{${k}} = \\frac{${k * c}}{${k}} = ${c}$ i $P = ${c}$.`,
                  ],
                };
              });
            }
            const [k, m] = r.pick([[2, 3], [2, 4], [3, 4], [3, 6], [4, 6]]);
            const n = r.int(1, 4);
            const x = (n * k * m) / (m - k);
            const L = (k * m) / gcd(k, m);
            const [ik, im] = [L / k, L / m];
            return {
              tresc: `Rozwiąż równanie $\\frac{${v}}{${k}} = \\frac{${v}}{${m}} + ${n}$.`,
              pola: [pole("x", `$${v} =$`)],
              odpowiedz: { x: q(x) },
              wynik: `$${v} = ${x}$`,
              rozwiazanie: [
                `Wspólny mianownik to $${L}$. Mnożymy każdy wyraz przez $${L}$: $${wyr([[ik, v]])} = ${wyr([[im, v]])} + ${n * L}$.`,
                `Odejmujemy $${wyr([[im, v]])}$ od obu stron: $${wyr([[ik - im, v]])} = ${n * L}$.`,
                ik - im === 1 ? `Zostaje $${v} = ${x}$.` : `Dzielimy obie strony przez $${ik - im}$: $${v} = ${n * L} : ${ik - im} = ${x}$.`,
                `Sprawdzenie: $L = \\frac{${x}}{${k}} = ${x / k}$ oraz $P = \\frac{${x}}{${m}} + ${n} = ${x / m} + ${n} = ${x / m + n}$.`,
              ],
            };
          },
        },
        {
          id: "ile-rozwiazan",
          nazwa: "Ile rozwiązań?",
          opis: "Uprość równanie i zdecyduj: jedno rozwiązanie, brak rozwiązań (równanie sprzeczne) czy każda liczba (równanie tożsamościowe).",
          generuj(r) {
            const v = r.pick(["x", "y", "n", "t"]);
            const typ = r.int(0, 2);
            const k = r.int(2, 6);
            const a = nonzero(r, -6, 6);
            const OPC = ["Równanie nie ma rozwiązania.", "Równanie ma dokładnie jedno rozwiązanie.", "Każda liczba jest rozwiązaniem.", "Równanie ma dokładnie dwa rozwiązania."];
            let rown, kroki, ok;
            const lewa = `${k}(${wyr([[1, v], [a, ""]])})`;
            if (typ === 0) {
              const b = k * a;
              rown = `${lewa} = ${wyr([[k, v], [b, ""]])}`;
              kroki = [`Opuszczamy nawias: $${wyr([[k, v], [k * a, ""]])} = ${wyr([[k, v], [b, ""]])}$.`, `Obie strony są takie same, więc po uproszczeniu zostaje $0 = 0$. To prawda, więc spełnia je każda liczba (równanie tożsamościowe).`];
              ok = 2;
            } else if (typ === 1) {
              const b = k * a + r.pick([-3, -2, -1, 1, 2, 3]);
              rown = `${lewa} = ${wyr([[k, v], [b, ""]])}`;
              kroki = [`Opuszczamy nawias: $${wyr([[k, v], [k * a, ""]])} = ${wyr([[k, v], [b, ""]])}$.`, `Odejmujemy $${k}${v}$ od obu stron: $${k * a} = ${b}$. To nieprawda, więc równanie nie ma rozwiązania (równanie sprzeczne).`];
              ok = 0;
            } else {
              const m = k + r.int(1, 4);
              rown = `${wyr([[k, v], [a, ""]])} = ${wyr([[m, v], [a, ""]])}`;
              kroki = [`${a > 0 ? "Odejmujemy" : "Dodajemy"} $${Math.abs(a)}$ ${a > 0 ? "od" : "do"} obu stron: $${k}${v} = ${m}${v}$.`, `Odejmujemy $${k}${v}$ od obu stron: $0 = ${wyr([[m - k, v]])}$, więc $${v} = 0$. To jedno rozwiązanie. Liczba $0$ jest zwykłym rozwiązaniem.`];
              ok = 1;
            }
            const opcje = OPC;
            return {
              tresc: `Ile rozwiązań ma równanie $${rown}$?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Odpowiedź", opcje }],
              odpowiedz: { w: ok },
              wynik: opcje[ok],
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "proste-rownanie",
          nazwa: "Liczba i niewiadoma",
          opis: "Rozwiąż równanie postaci $ax+b=c$. Odejmij (albo dodaj) liczbę, a potem podziel.",
          generuj(r) {
            const v = r.pick(["x", "y", "n", "t"]);
            const a = r.int(2, 9);
            const b = nonzero(r, -12, 12);
            const x = nonzero(r, -6, 9);
            const c = a * x + b;
            return {
              tresc: `Rozwiąż równanie $${wyr([[a, v], [b, ""]])} = ${c}$.`,
              pola: [pole("x", `$${v} =$`)],
              odpowiedz: { x: q(x) },
              wynik: `$${v} = ${x}$`,
              rozwiazanie: [
                `${b > 0 ? "Odejmujemy" : "Dodajemy"} $${Math.abs(b)}$ ${b > 0 ? "od" : "do"} obu stron: $${a}${v} = ${odejmij(c, b)} = ${c - b}$.`,
                `Dzielimy obie strony przez $${a}$: $${v} = ${c - b} : ${a} = ${x}$.`,
                `Sprawdzenie: $L = ${dzialanie(a, x, b)} = ${c}$ i $P = ${c}$.`,
              ],
            };
          },
        },
        {
          id: "obie-strony-nawiasy",
          nazwa: "Nawiasy i ułamki",
          opis: "Rozwiąż równanie z niewiadomą po obu stronach, z nawiasem albo z ułamkiem.",
          generuj(r) {
            const v = r.pick(["x", "y", "n", "t"]);
            const forma = r.int(0, 2);
            if (forma === 0) {
              return probuj(() => {
                const c = r.int(1, 6);
                const a = c + r.int(1, 5);
                const b = nonzero(r, -9, 9);
                const x = nonzero(r, -6, 9);
                const d = (a - c) * x + b;
                const w = a - c;
                const kroki = [
                  `Zbieramy niewiadomą po lewej stronie, a liczby po prawej: $${wyr([[a, v]])} - ${wyr([[c, v]])} = ${odejmij(d, b)}$.`,
                  `Redukujemy: $${wyr([[w, v]])} = ${d - b}$.`,
                ];
                if (w !== 1) kroki.push(`Dzielimy obie strony przez $${w}$: $${v} = ${d - b} : ${w} = ${x}$.`);
                kroki.push(`Sprawdzenie: $L = ${dzialanie(a, x, b)} = ${a * x + b}$ i $P = ${dzialanie(c, x, d)} = ${c * x + d}$.`);
                return {
                  tresc: `Rozwiąż równanie $${wyr([[a, v], [b, ""]])} = ${wyr([[c, v], [d, ""]])}$.`,
                  pola: [pole("x", `$${v} =$`)],
                  odpowiedz: { x: q(x) },
                  wynik: `$${v} = ${x}$`,
                  rozwiazanie: kroki,
                };
              });
            }
            if (forma === 1) {
              return probuj(() => {
                const k = r.int(2, 5);
                const m = r.int(1, k - 1);
                const a = nonzero(r, -6, 6);
                const x = nonzero(r, -5, 8);
                const n = (k - m) * x + k * a;
                const w = k - m;
                const kroki = [
                  `Opuszczamy nawias: $${wyr([[k, v], [k * a, ""]])} = ${wyr([[m, v], [n, ""]])}$.`,
                  `Zbieramy niewiadomą po lewej stronie, a liczby po prawej: $${wyr([[k, v]])} - ${wyr([[m, v]])} = ${odejmij(n, k * a)}$.`,
                  `Redukujemy: $${wyr([[w, v]])} = ${n - k * a}$.`,
                ];
                if (w !== 1) kroki.push(`Dzielimy obie strony przez $${w}$: $${v} = ${n - k * a} : ${w} = ${x}$.`);
                kroki.push(`Sprawdzenie: $L = ${k} \\cdot (${x + a}) = ${k * (x + a)}$ i $P = ${dzialanie(m, x, n)} = ${m * x + n}$.`);
                return {
                  tresc: `Rozwiąż równanie $${k}(${wyr([[1, v], [a, ""]])}) = ${wyr([[m, v], [n, ""]])}$.`,
                  pola: [pole("x", `$${v} =$`)],
                  odpowiedz: { x: q(x) },
                  wynik: `$${v} = ${x}$`,
                  rozwiazanie: kroki,
                };
              });
            }
            const d = r.int(2, 5);
            const e = nonzero(r, -5, 6);
            const f = e + r.int(1, 10);
            const x = d * (f - e);
            return {
              tresc: `Rozwiąż równanie $\\frac{${v}}{${d}} ${e < 0 ? "-" : "+"} ${Math.abs(e)} = ${f}$.`,
              pola: [pole("x", `$${v} =$`)],
              odpowiedz: { x: q(x) },
              wynik: `$${v} = ${x}$`,
              rozwiazanie: [
                `${e > 0 ? "Odejmujemy" : "Dodajemy"} $${Math.abs(e)}$ ${e > 0 ? "od" : "do"} obu stron: $\\frac{${v}}{${d}} = ${odejmij(f, e)} = ${f - e}$.`,
                `Mnożymy obie strony przez $${d}$: $${v} = ${f - e === 1 ? x : `${f - e} \\cdot ${d} = ${x}`}$.`,
                `Sprawdzenie: $L = \\frac{${x}}{${d}} ${e < 0 ? "-" : "+"} ${Math.abs(e)} = ${f - e} ${e < 0 ? "-" : "+"} ${Math.abs(e)} = ${f}$ i $P = ${f}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Zadania tekstowe
    {
      id: "zadania-tekstowe",
      nazwa: "Zadania tekstowe",
      sciaga: [
        {
          nazwa: "Jak ułożyć równanie",
          slownie: "Oznaczamy niewiadomą literą, pozostałe wielkości zapisujemy za pomocą tej litery, układamy równanie i je rozwiązujemy. Na końcu sprawdzamy wynik z treścią zadania.",
          rysunek: `<svg viewBox="0 0 300 130"><text x="44" y="34" text-anchor="end">Basia</text><rect class="w2" x="50" y="16" width="96" height="26"/><rect class="l" x="50" y="16" width="96" height="26"/><text class="t" x="98" y="33" text-anchor="middle">x</text><text x="44" y="70" text-anchor="end">Ala</text><rect class="w2" x="50" y="52" width="96" height="26"/><rect class="l" x="50" y="52" width="96" height="26"/><text class="t" x="98" y="69" text-anchor="middle">x</text><rect class="w" x="146" y="52" width="24" height="26"/><rect class="l" x="146" y="52" width="24" height="26"/><text x="158" y="69" text-anchor="middle">3</text><path class="l" d="M50 92v6h216v-6"/><text x="158" y="118" text-anchor="middle">razem 27 zł</text></svg>`,
          przyklad: "Ala ma o $3$ zł więcej niż Basia. Razem mają $27$ zł. Basia ma $x$ zł, Ala ma $x+3$ zł. Równanie: $x+x+3=27$, czyli $2x=24$ i $x=12$. Basia ma $12$ zł, a Ala $15$ zł.",
          uwaga: "Odpowiedz na pytanie z zadania. Szukana liczba to czasem $x$, a czasem np. $x+3$.",
        },
        {
          nazwa: "Wiek i liczby",
          slownie: "Gdy jedna wielkość jest o $d$ większa od drugiej, zapisujemy $x+d$. Gdy jest $k$ razy większa, zapisujemy $kx$.",
          przyklad: "Mama jest $4$ razy starsza od Kasi. Razem mają $40$ lat. Kasia ma $x$ lat, mama ma $4x$ lat. $x+4x=40$, $5x=40$, $x=8$. Kasia ma $8$ lat, a mama $32$ lata.",
          uwaga: "„$4$ razy starsza” to $4x$, a nie $x+4$.",
        },
        {
          nazwa: "Kolejne liczby",
          slownie: "Kolejne liczby naturalne różnią się o $1$, więc zapisujemy je tak: $n$, $n+1$, $n+2$.",
          tex: "n,\\ n+1,\\ n+2",
          rysunek: `<svg viewBox="0 0 300 120"><line class="l" x1="20" y1="50" x2="280" y2="50"/><line class="l" x1="40" y1="45" x2="40" y2="55"/><text class="tm" x="40" y="72" text-anchor="middle">14</text><line class="l" x1="95" y1="45" x2="95" y2="55"/><text class="tm" x="95" y="72" text-anchor="middle">15</text><line class="l" x1="150" y1="45" x2="150" y2="55"/><text class="tm" x="150" y="72" text-anchor="middle">16</text><line class="l" x1="205" y1="45" x2="205" y2="55"/><text class="tm" x="205" y="72" text-anchor="middle">17</text><line class="l" x1="260" y1="45" x2="260" y2="55"/><text class="tm" x="260" y="72" text-anchor="middle">18</text><circle class="k" cx="95" cy="50" r="4"/><text class="ta" x="95" y="32" text-anchor="middle">n</text><circle class="k" cx="150" cy="50" r="4"/><text class="ta" x="150" y="32" text-anchor="middle">n + 1</text><circle class="k" cx="205" cy="50" r="4"/><text class="ta" x="205" y="32" text-anchor="middle">n + 2</text><path class="a" d="M95 80Q122.5 98 150 80"/><text class="tm" x="122.5" y="110" text-anchor="middle">+1</text><path class="a" d="M150 80Q177.5 98 205 80"/><text class="tm" x="177.5" y="110" text-anchor="middle">+1</text></svg>`,
          przyklad: "Suma trzech kolejnych liczb naturalnych to $48$. $n+(n+1)+(n+2)=48$, czyli $3n+3=48$ i $n=15$. Te liczby to $15$, $16$ i $17$.",
          uwaga: "Kolejne liczby parzyste i nieparzyste różnią się o $2$, a nie o $1$. Zobacz następną kartę.",
        },
        {
          nazwa: "Kolejne liczby parzyste i nieparzyste",
          slownie: "Liczba parzysta to dwa razy jakaś liczba naturalna: $2n$. Następna parzysta jest o $2$ większa. Liczba nieparzysta to liczba parzysta plus $1$: $2n+1$. Następna nieparzysta też jest o $2$ większa.",
          tex: "2n,\\ 2n+2,\\ 2n+4\\qquad 2n+1,\\ 2n+3,\\ 2n+5",
          przyklad: "Suma trzech kolejnych liczb parzystych to $78$. $2n+(2n+2)+(2n+4)=78$, czyli $6n+6=78$ i $n=12$. Liczby to $24$, $26$ i $28$.",
          uwaga: "Wyszło $n=12$, ale to nie jest szukana liczba. Najmniejsza liczba to $2n=24$.",
        },
        {
          nazwa: "Ruch: ta sama droga",
          slownie: "Droga to prędkość razy czas. Gdy dwa pojazdy przejadą tę samą drogę, to ich drogi są równe, więc możemy ułożyć równanie.",
          tex: "v_1\\cdot t_1=v_2\\cdot t_2",
          litery: "$v_1$, $v_2$ – prędkości pojazdów, $t_1$, $t_2$ – ich czasy jazdy.",
          przyklad: "Autobus jechał $3$ h, a samochód tę samą trasę $2$ h. Samochód jechał o $30$ km/h szybciej. Prędkość autobusu to $x$, samochodu $x+30$. $3x=2(x+30)$, więc $3x=2x+60$ i $x=60$. Autobus jechał $60$ km/h, samochód $90$ km/h, a trasa ma $180$ km.",
          uwaga: "Szybszy pojazd jedzie krócej. Nie wpisuj tego samego czasu przy obu pojazdach.",
        },
        {
          nazwa: "Ceny i obwód",
          slownie: "Cenę kilku sztuk zapisujemy jako liczbę sztuk razy cena jednej sztuki. Obwód prostokąta to dwa razy suma jego boków.",
          przyklad: "Za $3$ zeszyty i długopis za $4$ zł zapłacono $19$ zł. $3x+4=19$, $3x=15$, $x=5$. Zeszyt kosztuje $5$ zł. Prostokąt o bokach $x$ i $x+3$ ma obwód $34$: $2x+2(x+3)=34$, $4x+6=34$, $x=7$.",
          uwaga: "Cena długopisu nie jest razy $3$, bo kupiono tylko jeden.",
        },
      ],
      jak: [
        "Przeczytaj zadanie i ustal, czego szukasz. Oznacz to literą, np. $x$.",
        "Pozostałe wielkości zapisz za pomocą $x$ (o więcej: $+$, razy więcej: mnożenie).",
        "Ułóż równanie z informacji o sumie, cenie albo obwodzie.",
        "Rozwiąż równanie.",
        "Sprawdź wynik z treścią zadania i napisz odpowiedź.",
      ],
      zadania: [
        {
          nr: "24",
          tresc: "Zeszyt kosztuje $x$ zł. Za $5$ zeszytów i długopis za $3$ zł zapłacono $28$ zł. Które równanie opisuje tę sytuację? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5(x+3)=28$", "$5x+3=28$", "$x+5+3=28$", "$5x-3=28$"],
          poprawna: 1,
        },
        {
          nr: "25",
          tresc: "Suma trzech kolejnych liczb naturalnych jest równa $72$. Jaka jest najmniejsza z tych liczb? **Wybierz właściwą odpowiedź.**",
          opcje: ["$24$", "$25$", "$23$", "$69$"],
          poprawna: 2,
        },
        {
          nr: "26",
          tresc: "Brat jest o $5$ lat starszy od siostry. Razem mają $31$ lat. Ile lat ma siostra? **Wybierz właściwą odpowiedź.**",
          opcje: ["$13$ lat", "$18$ lat", "$26$ lat", "$15{,}5$ roku"],
          poprawna: 0,
        },
        {
          nr: "27",
          tresc: "Jeden bok prostokąta jest o $4$ cm dłuższy od drugiego. Obwód prostokąta wynosi $40$ cm. Ile centymetrów ma krótszy bok? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$ cm", "$10$ cm", "$16$ cm", "$8$ cm"],
          poprawna: 3,
        },
        {
          nr: "28",
          tresc: "Kasia ma $x$ zł. Ania ma o $6$ zł więcej niż Kasia. Razem mają $50$ zł. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Sytuację opisuje równanie $x+(x+6)=50$.", litery: "PF", poprawna: 0 },
            { tekst: "Kasia ma $28$ zł.", litery: "PF", poprawna: 1 },
            { tekst: "Ania ma $28$ zł.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "29",
          tresc: "Suma trzech kolejnych liczb parzystych jest równa $78$. Jaka jest najmniejsza z tych liczb? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$", "$26$", "$25$", "$24$"],
          poprawna: 3,
        },
        {
          nr: "30",
          tresc: "Pociąg przejechał trasę w ciągu $4$ godzin. Samochód przejechał tę samą trasę w ciągu $3$ godzin, bo jechał o $30$ km/h szybciej. Jaka była prędkość pociągu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$90$ km/h", "$120$ km/h", "$30$ km/h", "$360$ km/h"],
          poprawna: 0,
        },
        {
          nr: "31",
          tresc: "Ania ma o $15$ zł więcej niż Basia. Razem mają $85$ zł. Ile złotych ma Ania? **Wybierz właściwą odpowiedź.**",
          opcje: ["$35$ zł", "$42{,}50$ zł", "$50$ zł", "$70$ zł"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "32",
          punkty: 3,
          tresc: "Michał ma $3$ razy więcej naklejek niż Tomek. Gdyby Tomek dostał jeszcze $10$ naklejek, miałby ich tyle samo co Michał. Ile naklejek ma Tomek, a ile Michał? **Zapisz obliczenia.**",
          rozwiazanie: "Tomek ma $x$ naklejek, Michał ma $3x$ naklejek.\n\nPo dostaniu $10$ naklejek Tomek ma $x+10$, a to tyle, co Michał: $x+10=3x$.\n\nOdejmujemy $x$ od obu stron: $10=2x$.\n\nDzielimy przez $2$: $x=5$.\n\nMichał ma $3\\cdot5=15$ naklejek.\n\nSprawdzenie: $5+10=15$.\n\nOdpowiedź: Tomek ma $5$ naklejek, a Michał $15$.",
        },
        {
          nr: "33",
          punkty: 3,
          tresc: "Za $4$ bilety normalne i $2$ bilety ulgowe do kina zapłacono $92$ zł. Bilet ulgowy jest o $8$ zł tańszy od normalnego. Ile kosztuje bilet normalny, a ile ulgowy? **Zapisz obliczenia.**",
          rozwiazanie: "Bilet normalny kosztuje $x$ zł, ulgowy $x-8$ zł.\n\nRównanie: $4x+2(x-8)=92$.\n\nOpuszczamy nawias: $4x+2x-16=92$, czyli $6x-16=92$.\n\nDodajemy $16$: $6x=108$.\n\nDzielimy przez $6$: $x=18$.\n\nBilet ulgowy: $18-8=10$ zł.\n\nSprawdzenie: $4\\cdot18+2\\cdot10=72+20=92$.\n\nOdpowiedź: Bilet normalny kosztuje $18$ zł, a ulgowy $10$ zł.",
        },
        {
          nr: "34",
          punkty: 3,
          tresc: "Suma trzech kolejnych liczb nieparzystych jest równa $81$. Jakie to liczby? **Zapisz obliczenia.**",
          rozwiazanie: "Kolejne liczby nieparzyste to $2n+1$, $2n+3$ i $2n+5$.\n\nRównanie: $(2n+1)+(2n+3)+(2n+5)=81$, czyli $6n+9=81$.\n\nOdejmujemy $9$ od obu stron: $6n=72$.\n\nDzielimy przez $6$: $n=12$.\n\nLiczby: $2\\cdot12+1=25$, $27$ i $29$.\n\nSprawdzenie: $25+27+29=81$.\n\nOdpowiedź: To liczby $25$, $27$ i $29$.",
        },
        {
          nr: "35",
          punkty: 3,
          tresc: "Autobus przejechał trasę w ciągu $3$ godzin ze stałą prędkością. Samochód przejechał tę samą trasę w ciągu $2$ godzin, a jego prędkość była o $20$ km/h większa. Jaka jest długość trasy? **Zapisz obliczenia.**",
          rozwiazanie: "Prędkość autobusu to $x$ km/h, samochodu $x+20$ km/h.\n\nDrogi są równe: $3x=2(x+20)$.\n\nOpuszczamy nawias: $3x=2x+40$.\n\nOdejmujemy $2x$ od obu stron: $x=40$.\n\nTrasa: $3\\cdot40=120$ km.\n\nSprawdzenie: samochód jechał $60$ km/h, a $2\\cdot60=120$ km.\n\nOdpowiedź: Trasa ma $120$ km.",
        },
      ],
      generatory: [
        {
          id: "kolejne-liczby",
          nazwa: "Kolejne liczby",
          opis: "Ułóż równanie do zadania o sumie kolejnych liczb (naturalnych, parzystych albo nieparzystych) i je rozwiąż.",
          generuj(r) {
            const typ = r.int(0, 2);
            const najmn = r.chance();
            if (typ === 0) {
              const n = r.int(4, 60);
              const S = 3 * n + 3;
              const szuk = najmn ? n : n + 2;
              return {
                tresc: `Suma trzech kolejnych liczb naturalnych jest równa $${S}$. Jaka jest ${najmn ? "najmniejsza" : "największa"} z tych liczb?`,
                pola: [pole("x", `${najmn ? "Najmniejsza" : "Największa"} liczba $=$`)],
                odpowiedz: { x: q(szuk) },
                wynik: `$${szuk}$`,
                rozwiazanie: [
                  `Kolejne liczby to $n$, $n + 1$ i $n + 2$.`,
                  `Suma: $n + (n + 1) + (n + 2) = ${S}$, czyli $3n + 3 = ${S}$.`,
                  `Odejmujemy $3$: $3n = ${S - 3}$. Dzielimy przez $3$: $n = ${n}$.`,
                  `Liczby to $${n}$, $${n + 1}$ i $${n + 2}$, więc ${najmn ? "najmniejsza" : "największa"} to $${szuk}$.`,
                  `Sprawdzenie: $${n} + ${n + 1} + ${n + 2} = ${S}$.`,
                ],
              };
            }
            const par = typ === 1;
            const n = r.int(2, 30);
            const p = par ? 2 * n : 2 * n + 1;
            const S = 6 * n + (par ? 6 : 9);
            const szuk = najmn ? p : p + 4;
            const l1 = par ? "2n" : "2n + 1";
            const l2 = par ? "2n + 2" : "2n + 3";
            const l3 = par ? "2n + 4" : "2n + 5";
            return {
              tresc: `Suma trzech kolejnych liczb ${par ? "parzystych" : "nieparzystych"} jest równa $${S}$. Jaka jest ${najmn ? "najmniejsza" : "największa"} z tych liczb?`,
              pola: [pole("x", `${najmn ? "Najmniejsza" : "Największa"} liczba $=$`)],
              odpowiedz: { x: q(szuk) },
              wynik: `$${szuk}$`,
              rozwiazanie: [
                `Kolejne liczby ${par ? "parzyste" : "nieparzyste"} to $${l1}$, $${l2}$ i $${l3}$.`,
                `Suma: $${l1} + (${l2}) + (${l3}) = ${S}$, czyli $6n + ${par ? 6 : 9} = ${S}$.`,
                `Odejmujemy $${par ? 6 : 9}$: $6n = ${S - (par ? 6 : 9)}$. Dzielimy przez $6$: $n = ${n}$.`,
                `Liczby to $${p}$, $${p + 2}$ i $${p + 4}$, więc ${najmn ? "najmniejsza" : "największa"} to $${szuk}$.`,
                `Sprawdzenie: $${p} + ${p + 2} + ${p + 4} = ${S}$.`,
              ],
            };
          },
        },
        {
          id: "ruch-ta-sama-droga",
          nazwa: "Dwa pojazdy, ta sama droga",
          opis: "Dwa pojazdy przejechały tę samą drogę w różnym czasie. Ułóż równanie z drogą i oblicz prędkość.",
          generuj(r) {
            return probuj(() => {
              const [t1, t2] = r.pick([[3, 2], [4, 3], [5, 4], [4, 2], [6, 4], [6, 5], [5, 3]]);
              const [wolny, szybki] = r.pick([["autobus", "samochód"], ["rowerzysta", "motocyklista"]]);
              const vw = wolny === "rowerzysta" ? r.int(3, 5) * 5 : r.int(8, 16) * 5;
              const d = (vw * (t1 - t2)) / t2;
              if (!Number.isInteger(d) || d < 10 || d > 40 || vw + d > (wolny === "rowerzysta" ? 50 : 120) || vw + d < (wolny === "rowerzysta" ? 40 : 60)) return null;
              const s = vw * t1;
                            const dop = { autobus: "autobusu", pociąg: "pociągu", rowerzysta: "rowerzysty" }[wolny];
              return {
                tresc: `${wolny[0].toUpperCase() + wolny.slice(1)} pokonał trasę w ciągu $${t1}$ godzin. ${szybki[0].toUpperCase() + szybki.slice(1)} pokonał tę samą trasę w ciągu $${t2}$ godzin, bo jechał o $${d}$ km/h szybciej. Jaka była prędkość ${dop} (w km/h)?`,
                pola: [pole("x", "Prędkość (w km/h) $=$")],
                odpowiedz: { x: q(vw) },
                wynik: `$${vw}$ km/h`,
                rozwiazanie: [
                  `Niech $x$ oznacza prędkość wolniejszego pojazdu. Szybszy jedzie z prędkością $x + ${d}$.`,
                  `Drogi są równe: $${t1}x = ${t2}(x + ${d})$.`,
                  `Opuszczamy nawias: $${t1}x = ${t2}x + ${t2 * d}$.`,
                  `Odejmujemy $${t2}x$: $${wyr([[t1 - t2, "x"]])} = ${t2 * d}$, więc $x = ${vw}$.`,
                  `Sprawdzenie: $${t1} \\cdot ${vw} = ${s}$ i $${t2} \\cdot ${vw + d} = ${s}$.`,
                ],
              };
            });
          },
        },
        {
          id: "dwie-wielkosci",
          nazwa: "Wiek, pieniądze, liczby",
          opis: "Ułóż równanie do zadania o wieku, pieniądzach albo kolejnych liczbach i je rozwiąż.",
          generuj(r) {
            const typ = r.int(0, 3);
            if (typ === 0) {
              const [A, B, Bd] = r.pick([["Ania", "Ola", "Oli"], ["Kasia", "Basia", "Basi"], ["Ewa", "Marta", "Marty"], ["Zosia", "Ela", "Eli"]]);
              const d = r.int(2, 9);
              const x = r.int(8, 15);
              const S = 2 * x + d;
              return {
                tresc: `${A} jest o $${d}$ ${lat(d)} starsza od ${Bd}. Razem mają $${S}$ ${lat(S)}. Ile lat ma ${B}?`,
                pola: [pole("x", "Wiek (w latach) $=$")],
                odpowiedz: { x: q(x) },
                wynik: `$${x}$`,
                rozwiazanie: [
                  `Niech $x$ oznacza wiek ${Bd}. Wtedy ${A} ma $x + ${d}$ lat.`,
                  `Razem: $x + (x + ${d}) = ${S}$, czyli $2x + ${d} = ${S}$.`,
                  `Odejmujemy $${d}$: $2x = ${S - d}$.`,
                  `Dzielimy przez $2$: $x = ${x}$.`,
                  `Sprawdzenie: $${x} + ${x + d} = ${S}$.`,
                ],
              };
            }
            if (typ === 1) {
              const [A, B, Bd] = r.pick([["Kuba", "Paweł", "Pawła"], ["Ala", "Ola", "Oli"], ["Tomek", "Bartek", "Bartka"], ["Ewa", "Marta", "Marty"]]);
              const k = r.int(2, 5);
              const x = r.int(5, 40);
              const S = (k + 1) * x;
              return {
                tresc: `${A} ma $${k}$ razy więcej pieniędzy niż ${B}. Razem mają $${S}$ zł. Ile złotych ma ${B}?`,
                pola: [pole("x", "Pieniądze (w zł) $=$")],
                odpowiedz: { x: q(x) },
                wynik: `$${x}$ zł`,
                rozwiazanie: [
                  `Niech $x$ oznacza pieniądze ${Bd} (w zł). Wtedy ${A} ma $${k}x$ zł.`,
                  `Razem: $x + ${k}x = ${S}$.`,
                  `Redukujemy: $${k + 1}x = ${S}$.`,
                  `Dzielimy przez $${k + 1}$: $x = ${x}$.`,
                  `Sprawdzenie: $${x} + ${k * x} = ${S}$.`,
                ],
              };
            }
            if (typ === 2) {
              const n = r.int(4, 60);
              const S = 3 * n + 3;
              return {
                tresc: `Suma trzech kolejnych liczb naturalnych jest równa $${S}$. Jaka jest najmniejsza z tych liczb?`,
                pola: [pole("n", "Najmniejsza liczba $=$")],
                odpowiedz: { n: q(n) },
                wynik: `$${n}$`,
                rozwiazanie: [
                  `Kolejne liczby to $n$, $n + 1$ i $n + 2$.`,
                  `Suma: $n + (n + 1) + (n + 2) = ${S}$, czyli $3n + 3 = ${S}$.`,
                  `Odejmujemy $3$: $3n = ${S - 3}$.`,
                  `Dzielimy przez $3$: $n = ${n}$.`,
                  `Sprawdzenie: $${n} + ${n + 1} + ${n + 2} = ${S}$.`,
                ],
              };
            }
            const [dopelniacz, mianownik] = r.pick([["córki", "córka"], ["syna", "syn"]]);
            const k = r.int(3, 4);
            const x = k === 3 ? r.int(10, 14) : r.int(8, 12);
            const S = (k + 1) * x;
            return {
              tresc: `Mama jest $${k}$ razy starsza od ${dopelniacz}. Razem mają $${S}$ ${lat(S)}. Ile lat ma ${mianownik}?`,
              pola: [pole("x", "Wiek (w latach) $=$")],
              odpowiedz: { x: q(x) },
              wynik: `$${x}$`,
              rozwiazanie: [
                `Niech $x$ oznacza wiek ${dopelniacz}. Wtedy mama ma $${k}x$ lat.`,
                `Razem: $x + ${k}x = ${S}$, czyli $${k + 1}x = ${S}$.`,
                `Dzielimy przez $${k + 1}$: $x = ${x}$.`,
                `Sprawdzenie: $${x} + ${k * x} = ${S}$.`,
              ],
            };
          },
        },
        {
          id: "ceny-i-obwod",
          nazwa: "Ceny i obwód",
          opis: "Ułóż równanie do zadania o cenach albo o obwodzie prostokąta i je rozwiąż.",
          generuj(r) {
            const typ = r.int(0, 2);
            if (typ === 0) {
              const [jedn, kilka, wiele, dodatek] = r.pick([["zeszyt", "zeszyty", "zeszytów", "długopis"], ["batonik", "batoniki", "batoników", "sok"], ["ołówek", "ołówki", "ołówków", "gumka"]]);
              const [kto, zaplacil] = r.pick([["Kuba", "zapłacił"], ["Ania", "zapłaciła"], ["Ola", "zapłaciła"], ["Paweł", "zapłacił"]]);
              const k = r.int(2, 9);
              const p = r.int(2, 8);
              const x = r.int(2, 9);
              const S = k * x + p;
              return {
                tresc: `Za $${k}$ ${mn(k, jedn, kilka, wiele)} i ${dodatek} za $${p}$ zł ${kto} ${zaplacil} $${S}$ zł. Ile złotych kosztuje jeden ${jedn}?`,
                pola: [pole("x", "Cena (w zł) $=$")],
                odpowiedz: { x: q(x) },
                wynik: `$${x}$ zł`,
                rozwiazanie: [
                  `Niech $x$ oznacza cenę jednej sztuki (w zł).`,
                  `Równanie: $${k}x + ${p} = ${S}$.`,
                  `Odejmujemy $${p}$ od obu stron: $${k}x = ${S - p}$.`,
                  `Dzielimy przez $${k}$: $x = ${x}$.`,
                  `Sprawdzenie: $${k} \\cdot ${x} + ${p} = ${S}$.`,
                ],
              };
            }
            if (typ === 1) {
              const x = r.int(3, 20);
              const d = r.int(2, 9);
              const Ob = 4 * x + 2 * d;
              return {
                tresc: `Jeden bok prostokąta jest o $${d}$ cm dłuższy od drugiego. Obwód prostokąta wynosi $${Ob}$ cm. Ile centymetrów ma krótszy bok?`,
                pola: [pole("x", "Krótszy bok (w cm) $=$")],
                odpowiedz: { x: q(x) },
                wynik: `$${x}$ cm`,
                rozwiazanie: [
                  `Niech $x$ oznacza krótszy bok. Dłuższy bok ma $x + ${d}$ cm.`,
                  `Obwód: $2x + 2(x + ${d}) = ${Ob}$, czyli $4x + ${2 * d} = ${Ob}$.`,
                  `Odejmujemy $${2 * d}$: $4x = ${Ob - 2 * d}$.`,
                  `Dzielimy przez $4$: $x = ${x}$.`,
                  `Sprawdzenie: $2 \\cdot ${x} + 2 \\cdot ${x + d} = ${Ob}$.`,
                ],
              };
            }
            const k = r.int(1, 4);
            const m = r.int(2, 4);
            const d = r.int(4, 10);
            const x = r.int(20, 35);
            const S = (k + m) * x - m * d;
            return {
              tresc: `Za $${k}$ ${mn(k, "bilet normalny", "bilety normalne", "biletów normalnych")} i $${m}$ ${mn(m, "bilet ulgowy", "bilety ulgowe", "biletów ulgowych")} zapłacono $${S}$ zł. Bilet ulgowy jest o $${d}$ zł tańszy od normalnego. Ile złotych kosztuje bilet normalny?`,
              pola: [pole("x", "Cena biletu (w zł) $=$")],
              odpowiedz: { x: q(x) },
              wynik: `$${x}$ zł`,
              rozwiazanie: [
                `Niech $x$ oznacza cenę biletu normalnego. Bilet ulgowy kosztuje $x - ${d}$ zł.`,
                `Równanie: $${wyr([[k, "x"]])} + ${m}(x - ${d}) = ${S}$.`,
                `Opuszczamy nawias i redukujemy: $${k + m}x - ${m * d} = ${S}$.`,
                `Dodajemy $${m * d}$: $${k + m}x = ${S + m * d}$, więc $x = ${x}$.`,
                `Sprawdzenie: $${k === 1 ? x : `${k} \\cdot ${x}`} + ${m} \\cdot ${x - d} = ${S}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Zadania tekstowe z procentami
    {
      id: "zadania-z-procentami",
      nazwa: "Zadania tekstowe z procentami",
      sciaga: [
        {
          nazwa: "Procent w równaniu",
          slownie: "Szukaną całość oznaczamy $x$. Procent zamieniamy na ułamek dziesiętny i mnożymy przez $x$. Potem układamy równanie.",
          tex: "p\\%\\text{ z }x=\\frac{p}{100}\\cdot x",
          litery: "$p$ – liczba procent, $x$ – całość.",
          przyklad: "$20\\%$ pewnej liczby to $18$. Równanie: $0{,}2x=18$. Dzielimy przez $0{,}2$: $x=18:0{,}2=90$.",
          uwaga: "$20\\%$ to $0{,}2$, a nie $0{,}02$.",
        },
        {
          nazwa: "Cena po podwyżce",
          slownie: "Po podwyżce o $p\\%$ cena to $x$ plus $p\\%$ z $x$. Po zredukowaniu dostajemy jedno mnożenie.",
          tex: "x+0{,}2x=1{,}2x",
          rysunek: `<svg viewBox="0 0 300 100"><rect class="w" x="40" y="22" width="180" height="26"/><rect class="l" x="40" y="22" width="180" height="26"/><text class="t" x="130" y="39" text-anchor="middle">x</text><rect class="w2" x="220" y="22" width="36" height="26"/><rect class="l" x="220" y="22" width="36" height="26"/><text class="tm" x="238" y="39" text-anchor="middle">0,2x</text><text class="tm" x="130" y="14" text-anchor="middle">100%</text><text class="tm" x="238" y="14" text-anchor="middle">20%</text><path class="l" d="M40 58v6h216v-6"/><text x="148" y="86" text-anchor="middle">1,2<tspan font-style="italic">x</tspan> = 48 zł</text></svg>`,
          przyklad: "Po podwyżce o $20\\%$ bilet kosztuje $48$ zł. $1{,}2x=48$, więc $x=48:1{,}2=40$. Przed podwyżką kosztował $40$ zł.",
          uwaga: "Procent liczymy z ceny przed zmianą. Nie odejmuj $20\\%$ od $48$ zł.",
        },
        {
          nazwa: "Cena po obniżce",
          slownie: "Po obniżce o $p\\%$ od ceny $x$ odejmujemy $p\\%$ z $x$. Znowu dostajemy jedno mnożenie.",
          tex: "x-0{,}25x=0{,}75x",
          przyklad: "Po obniżce o $25\\%$ kurtka kosztuje $150$ zł. $0{,}75x=150$, więc $x=150:0{,}75=200$. Przed obniżką kosztowała $200$ zł.",
          uwaga: "Po obniżce o $25\\%$ płacimy $75\\%$ ceny, a nie $25\\%$.",
        },
        {
          nazwa: "Po wydaniu części pieniędzy",
          slownie: "Jeśli ktoś wydał $p\\%$ swoich pieniędzy, to zostało mu $(100-p)\\%$ tej kwoty. Całą kwotę oznaczamy $x$ i układamy równanie z tym, co zostało.",
          tex: "(100-p)\\%\\text{ z }x=\\text{reszta}",
          litery: "$x$ – kwota na początku, $p$ – liczba procent, które wydano.",
          przyklad: "Po wydaniu $30\\%$ pieniędzy zostało $140$ zł. Zostało $70\\%$, czyli $0{,}7x=140$. Stąd $x=140:0{,}7=200$. Na początku było $200$ zł.",
          uwaga: "Nie dodawaj $30\\%$ do $140$ zł. Procent dotyczy kwoty na początku, a nie tej, która została.",
        },
        {
          nazwa: "Ile procent?",
          slownie: "Gdy pytamy, ile procent jednej liczby stanowi druga, szukaną liczbę procent oznaczamy $x$ i układamy równanie.",
          przyklad: "Ile procent liczby $50$ stanowi $15$? $\\frac{x}{100}\\cdot50=15$, czyli $0{,}5x=15$ i $x=30$. Liczba $15$ to $30\\%$ liczby $50$.",
        },
      ],
      jak: [
        "Oznacz literą $x$ liczbę, której szukasz (zwykle cenę albo liczbę przed zmianą).",
        "Zapisz procent jako ułamek dziesiętny. Po podwyżce o $20\\%$ jest $1{,}2x$, a po obniżce o $20\\%$ jest $0{,}8x$.",
        "Ułóż równanie i je rozwiąż.",
        "Sprawdź: policz procent z wyniku i zobacz, czy wyjdzie liczba z zadania.",
      ],
      zadania: [
        {
          nr: "36",
          tresc: "$25\\%$ pewnej liczby $x$ jest równe $30$. Które równanie opisuje tę sytuację? **Wybierz właściwą odpowiedź.**",
          opcje: ["$25x=30$", "$x+0{,}25=30$", "$0{,}25x=30$", "$0{,}025x=30$"],
          poprawna: 2,
        },
        {
          nr: "37",
          tresc: "Po obniżce o $20\\%$ bluzka kosztuje $64$ zł. Ile złotych kosztowała bluzka przed obniżką? **Wybierz właściwą odpowiedź.**",
          opcje: ["$80$ zł", "$51{,}20$ zł", "$76{,}80$ zł", "$84$ zł"],
          poprawna: 0,
        },
        {
          nr: "38",
          tresc: "Po podwyżce o $10\\%$ bilet kosztuje $33$ zł. Ile złotych kosztował bilet przed podwyżką? **Wybierz właściwą odpowiedź.**",
          opcje: ["$29{,}70$ zł", "$30$ zł", "$23$ zł", "$36{,}30$ zł"],
          poprawna: 1,
        },
        {
          nr: "39",
          tresc: "Ile procent liczby $80$ stanowi liczba $20$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4\\%$", "$20\\%$", "$60\\%$", "$25\\%$"],
          poprawna: 3,
        },
        {
          nr: "40",
          tresc: "Po obniżce o $30\\%$ rower kosztuje $560$ zł. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Cenę $x$ roweru przed obniżką opisuje równanie $0{,}7x=560$.", litery: "PF", poprawna: 0 },
            { tekst: "Rower kosztował przed obniżką $728$ zł.", litery: "PF", poprawna: 1 },
            { tekst: "Obniżka wyniosła $240$ zł.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "41",
          tresc: "Po wydaniu $30\\%$ swoich pieniędzy Marek ma jeszcze $140$ zł. Ile złotych miał na początku? **Wybierz właściwą odpowiedź.**",
          opcje: ["$182$ zł", "$200$ zł", "$180$ zł", "$42$ zł"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "42",
          punkty: 3,
          tresc: "Marta kupiła kurtkę po obniżce o $15\\%$ i zapłaciła za nią $170$ zł. Ile złotych kosztowała kurtka przed obniżką? Ile złotych Marta zaoszczędziła dzięki obniżce? **Zapisz obliczenia.**",
          rozwiazanie: "Cena przed obniżką to $x$ zł. Po obniżce o $15\\%$ cena to $x-0{,}15x=0{,}85x$.\n\nRównanie: $0{,}85x=170$.\n\nDzielimy przez $0{,}85$: $x=170:0{,}85=200$.\n\nOszczędność: $200-170=30$ zł.\n\nSprawdzenie: $15\\%$ z $200$ to $0{,}15\\cdot200=30$.\n\nOdpowiedź: Kurtka kosztowała $200$ zł, a Marta zaoszczędziła $30$ zł.",
        },
        {
          nr: "43",
          punkty: 3,
          tresc: "W turnieju wzięło udział $x$ uczniów. Dziewcząt było $40\\%$ wszystkich uczestników, a chłopców o $6$ więcej niż dziewcząt. Ilu uczniów wzięło udział w turnieju? Ile było dziewcząt, a ilu chłopców? **Zapisz obliczenia.**",
          rozwiazanie: "Dziewcząt jest $0{,}4x$. Chłopców jest $100\\%-40\\%=60\\%$, czyli $0{,}6x$.\n\nChłopców jest o $6$ więcej: $0{,}6x-0{,}4x=6$.\n\nRedukujemy: $0{,}2x=6$.\n\nDzielimy przez $0{,}2$: $x=6:0{,}2=30$.\n\nDziewcząt: $0{,}4\\cdot30=12$, chłopców: $0{,}6\\cdot30=18$.\n\nSprawdzenie: $18-12=6$.\n\nOdpowiedź: W turnieju wzięło udział $30$ uczniów: $12$ dziewcząt i $18$ chłopców.",
        },
        {
          nr: "44",
          punkty: 3,
          tresc: "Telefon podrożał o $20\\%$ i teraz kosztuje $960$ zł. Ile złotych kosztował przed podwyżką? O ile złotych podrożał? **Zapisz obliczenia.**",
          rozwiazanie: "Cena przed podwyżką to $x$ zł. Po podwyżce o $20\\%$ cena to $x+0{,}2x=1{,}2x$.\n\nRównanie: $1{,}2x=960$.\n\nDzielimy przez $1{,}2$: $x=960:1{,}2=800$.\n\nPodwyżka: $960-800=160$ zł.\n\nSprawdzenie: $20\\%$ z $800$ to $0{,}2\\cdot800=160$.\n\nOdpowiedź: Telefon kosztował $800$ zł i podrożał o $160$ zł.",
        },
        {
          nr: "45",
          punkty: 3,
          tresc: "Basia miała $x$ zł. Wydała $30\\%$ tej kwoty na książkę, a potem jeszcze $20$ zł na bilet. Zostało jej $120$ zł. Ile złotych miała Basia na początku? **Zapisz obliczenia.**",
          rozwiazanie: "Na książkę Basia wydała $0{,}3x$ zł, więc po zakupie książki zostało jej $0{,}7x$ zł.\n\nPo kupieniu biletu zostało $0{,}7x-20$ zł, a to jest $120$ zł.\n\nRównanie: $0{,}7x-20=120$.\n\nDodajemy $20$ do obu stron: $0{,}7x=140$.\n\nDzielimy przez $0{,}7$: $x=140:0{,}7=200$.\n\nSprawdzenie: $30\\%$ z $200$ to $60$, więc $200-60-20=120$.\n\nOdpowiedź: Basia miała na początku $200$ zł.",
        },
      ],
      generatory: [
        {
          id: "po-wydaniu",
          nazwa: "Po wydaniu części pieniędzy",
          opis: "Znając, ile zostało po wydaniu pewnej części pieniędzy, ułóż równanie i oblicz kwotę na początku.",
          generuj(r) {
            const p = r.pick([10, 20, 25, 30, 40, 50, 60]);
            const x = r.pick([40, 60, 80, 100, 120, 140, 160, 200, 240, 300, 400, 500]);
            const C = (x * (100 - p)) / 100;
            const [kto, wydal, mial, zostalo] = r.pick([["Marek", "wydał", "miał", "mu"], ["Ola", "wydała", "miała", "jej"], ["Kuba", "wydał", "miał", "mu"], ["Ania", "wydała", "miała", "jej"]]);
            const w = dz(q(100 - p, 100));
            return {
              tresc: `${kto} ${wydal} $${p}\\%$ swoich pieniędzy. Zostało ${zostalo} $${C}$ zł. Ile złotych ${kto} ${mial} na początku?`,
              pola: [pole("x", "Kwota na początku (w zł) $=$")],
              odpowiedz: { x: q(x) },
              wynik: `$${x}$ zł`,
              rozwiazanie: [
                `Kwotę na początku oznaczamy $x$. Wydano $${p}\\%$, więc zostało $${100 - p}\\%$ kwoty, czyli $${w}x$.`,
                `Układamy równanie: $${w}x = ${C}$.`,
                `Dzielimy obie strony przez $${w}$: $x = ${C} : ${w} = ${x}$ zł.`,
                `Sprawdzenie: $${p}\\%$ z $${x}$ to $${(x * p) / 100}$ i $${x} - ${(x * p) / 100} = ${C}$.`,
              ],
            };
          },
        },
        {
          id: "ile-procent-rownanie",
          nazwa: "Ile procent?",
          opis: "Ułóż równanie i oblicz, ile procent jednej liczby stanowi druga.",
          generuj(r) {
            const p = r.pick([5, 10, 20, 25, 30, 40, 50, 60, 75, 80]);
            const A = 20 * r.intBez(1, 15, 5);
            const B = (A * p) / 100;
            const k = dz(q(A, 100));
            const kx = k === "1" ? "x" : `${k}x`;
            return {
              tresc: `Ile procent liczby $${A}$ stanowi liczba $${B}$?`,
              pola: [pole("x", "Liczba procent $=$")],
              odpowiedz: { x: q(p) },
              wynik: `$${p}\\%$`,
              rozwiazanie: [
                `Szukaną liczbę procent oznaczamy $x$. Mamy $x\\%$ z $${A}$, czyli $\\frac{x}{100} \\cdot ${A} = ${kx}$.`,
                `Układamy równanie: $${kx} = ${B}$.`,
                `Dzielimy obie strony przez $${k}$: $x = ${B} : ${k} = ${p}$.`,
                `Sprawdzenie: $${p}\\%$ z $${A}$ to $${dz(q(p, 100))} \\cdot ${A} = ${B}$.`,
              ],
            };
          },
        },
        {
          id: "liczba-z-procentu",
          nazwa: "Całość z procentu",
          opis: "Znając procent całości, ułóż równanie i oblicz całość.",
          generuj(r) {
            const p = r.pick([5, 10, 20, 25, 30, 40, 50, 60, 75]);
            const k = r.int(1, 25);
            const x = 20 * k;
            const a = (p * k) / 5;
            const w = dz(q(p, 100));
            const kontekst = r.int(0, 2);
            let tresc, etyk;
            if (kontekst === 0) {
              tresc = `$${p}\\%$ pewnej liczby jest równe $${a}$. Jaka to liczba?`;
              etyk = "Liczba $=$";
            } else if (kontekst === 1) {
              tresc = `$${p}\\%$ pieniędzy, które ma Kasia, to $${a}$ zł. Ile złotych ma Kasia?`;
              etyk = "Pieniądze (w zł) $=$";
            } else {
              tresc = `Przed meczem sprzedano $${p}\\%$ biletów, czyli $${a}$ ${mn(a, "bilet", "bilety", "biletów")}. Ile biletów było w sprzedaży?`;
              etyk = "Liczba biletów $=$";
            }
            return {
              tresc,
              pola: [pole("x", etyk)],
              odpowiedz: { x: q(x) },
              wynik: `$${x}$`,
              rozwiazanie: [
                `Szukaną liczbę oznaczamy $x$. Zapisujemy $${p}\\%$ jako ułamek dziesiętny: $${w}$.`,
                `Układamy równanie: $${w}x = ${a}$.`,
                `Dzielimy obie strony przez $${w}$: $x = ${a} : ${w} = ${x}$.`,
                `Sprawdzenie: $${w} \\cdot ${x} = ${a}$.`,
              ],
            };
          },
        },
        {
          id: "cena-przed-zmiana",
          nazwa: "Cena przed zmianą",
          opis: "Znając cenę po podwyżce albo obniżce, ułóż równanie i oblicz cenę początkową.",
          generuj(r) {
            const wzrost = r.chance();
            const p = wzrost ? r.pick([5, 10, 15, 20, 25, 30]) : r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60]);
            const rzecz = r.pick(RZECZY);
            const x = r.pick(rzecz.ceny);
            const s = wzrost ? 1 : -1;
            const C = (x * (100 + s * p)) / 100;
            const wsp = dz(q(100 + s * p, 100));
            const pr = dz(q(p, 100));
            return {
              tresc: `Po ${wzrost ? "podwyżce" : "obniżce"} o $${p}\\%$ ${rzecz.n} kosztuje $${C}$ zł. Ile złotych ${rzecz.k} ${rzecz.n} przed ${wzrost ? "podwyżką" : "obniżką"}?`,
              pola: [pole("x", "Cena przed zmianą (w zł) $=$")],
              odpowiedz: { x: q(x) },
              wynik: `$${x}$ zł`,
              rozwiazanie: [
                `Cenę przed zmianą oznaczamy $x$. ${wzrost ? "Podwyżka" : "Obniżka"}: $x ${wzrost ? "+" : "-"} ${pr}x = ${wsp}x$.`,
                `Cena po zmianie to $${C}$ zł, więc $${wsp}x = ${C}$.`,
                `Dzielimy obie strony przez $${wsp}$: $x = ${C} : ${wsp} = ${x}$ zł.`,
                `Sprawdzenie: $${wsp} \\cdot ${x} = ${C}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Przekształcanie wzorów
    {
      id: "przeksztalcanie-wzorow",
      nazwa: "Przekształcanie wzorów",
      sciaga: [
        {
          nazwa: "Wyznaczanie wielkości",
          slownie: "Przekształcić wzór to zostawić jedną literę samą po jednej stronie. Robimy to tak jak przy równaniu: tę samą operację wykonujemy po obu stronach.",
          tex: "P=a\\cdot h\\qquad a=\\frac{P}{h}",
          litery: "$P$ – pole, $a$ – bok, $h$ – wysokość.",
          przyklad: "Wzór $P=a\\cdot h$, chcemy mieć $a$. Dzielimy obie strony przez $h$ i dostajemy $a=\\frac{P}{h}$.",
          uwaga: "Dzielimy obie strony przez $h$, a nie tylko jedną.",
        },
        {
          nazwa: "Droga, prędkość, czas",
          slownie: "Droga to prędkość razy czas. Z tego wzoru możemy wyznaczyć prędkość albo czas.",
          tex: "s=v\\cdot t\\qquad v=\\frac{s}{t}\\qquad t=\\frac{s}{v}",
          rysunek: `<svg viewBox="0 0 300 150"><path class="l" d="M150 14L40 130L260 130Z"/><path class="l" d="M95 72L205 72"/><path class="l" d="M150 72L150 130"/><text class="ta" x="150" y="60" text-anchor="middle">s</text><text class="ta" x="105" y="112" text-anchor="middle">v</text><text class="ta" x="195" y="112" text-anchor="middle">t</text></svg>`,
          litery: "$s$ – droga, $v$ – prędkość, $t$ – czas.",
          przyklad: "Rowerzysta przejechał $s=45$ km w czasie $t=3$ h. Prędkość: $v=\\frac{45}{3}=15$ km/h. Zakryj w trójkącie literę, której szukasz: zostaje działanie na pozostałych.",
          uwaga: "Pilnuj jednostek: kilometry i godziny dają kilometry na godzinę. Gdy czas jest w minutach, zamień go na godziny: $30$ minut to $0{,}5$ h.",
        },
        {
          nazwa: "Pole trójkąta",
          slownie: "Najpierw mnożymy obie strony wzoru przez $2$, żeby zniknął ułamek. Potem dzielimy przez drugą literę.",
          tex: "P=\\frac{a\\cdot h}{2}\\qquad a=\\frac{2P}{h}",
          rysunek: `<svg viewBox="0 0 300 150"><polygon class="w" points="50,118 230,118 170,22"/><polygon class="l" points="50,118 230,118 170,22" fill="none"/><line class="a" x1="170" y1="22" x2="170" y2="118"/><polyline class="l" points="162,118 162,110 170,110"/><text class="ta" x="140" y="140" text-anchor="middle">a</text><text class="ta" x="180" y="74" text-anchor="start">h</text></svg>`,
          litery: "$P$ – pole, $a$ – podstawa, $h$ – wysokość.",
          przyklad: "Trójkąt ma pole $P=24$ $\\text{cm}^2$ i wysokość $h=6$ cm. Podstawa: $a=\\frac{2\\cdot24}{6}=8$ cm.",
          uwaga: "Z $P=\\frac{a\\cdot h}{2}$ nie dostaniemy $a=\\frac{P}{2h}$. Przez $2$ mnożymy, a nie dzielimy.",
        },
        {
          nazwa: "Wzór z dodawaniem",
          slownie: "Gdy szukana litera stoi w sumie, najpierw odejmujemy pozostałe wyrazy od obu stron, a potem dzielimy.",
          tex: "Ob=2a+2b\\qquad a=\\frac{Ob-2b}{2}",
          rysunek: `<svg viewBox="0 0 300 138"><rect class="w" x="70" y="28" width="160" height="80"/><rect class="l" x="70" y="28" width="160" height="80" fill="none"/><line class="l" x1="150" y1="24" x2="150" y2="32"/><line class="l" x1="150" y1="104" x2="150" y2="112"/><line class="l" x1="66" y1="68" x2="74" y2="68"/><line class="l" x1="66" y1="73" x2="74" y2="73"/><line class="l" x1="226" y1="68" x2="234" y2="68"/><line class="l" x1="226" y1="73" x2="234" y2="73"/><text class="ta" x="150" y="18" text-anchor="middle">a</text><text class="ta" x="150" y="128" text-anchor="middle">a</text><text class="ta" x="56" y="72" text-anchor="middle">b</text><text class="ta" x="244" y="72" text-anchor="middle">b</text><text class="t" x="150" y="72" text-anchor="middle">Ob = 2a + 2b</text></svg>`,
          litery: "$Ob$ – obwód prostokąta, $a$ i $b$ – jego boki.",
          przyklad: "Obwód to $Ob=30$ cm, a bok $b=5$ cm. Mamy $a=\\frac{30-2\\cdot5}{2}=10$ cm.",
          uwaga: "Dzielimy całą różnicę $Ob-2b$ przez $2$, a nie tylko $Ob$.",
        },
        {
          nazwa: "Objętość prostopadłościanu",
          slownie: "Objętość prostopadłościanu to iloczyn trzech jego krawędzi. Gdy znamy objętość i dwie krawędzie, trzecią krawędź dostajemy, dzieląc objętość przez iloczyn tych dwóch.",
          tex: "V=a\\cdot b\\cdot c\\qquad c=\\frac{V}{a\\cdot b}",
          litery: "$V$ – objętość, $a$, $b$, $c$ – krawędzie wychodzące z jednego wierzchołka.",
          przyklad: "Prostopadłościan ma objętość $V=120$ $\\text{cm}^3$ i krawędzie $a=5$ cm oraz $b=4$ cm. Wtedy $c=\\frac{120}{5\\cdot4}=\\frac{120}{20}=6$ cm.",
          uwaga: "Dzielimy przez cały iloczyn $a\\cdot b$, a nie tylko przez $a$.",
        },
      ],
      jak: [
        "Zapisz wzór i zaznacz literę, którą masz wyznaczyć.",
        "Przenieś na drugą stronę to, co jest dodane lub odjęte (zmień znak).",
        "Pozbądź się mnożenia i dzielenia: pomnóż albo podziel obie strony.",
        "Gdy dane są liczby, wstaw je do przekształconego wzoru i policz.",
      ],
      zadania: [
        {
          nr: "46",
          tresc: "Ze wzoru $P=a\\cdot h$ wyznaczamy $h$. Które wyrażenie jest równe $h$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$h=P\\cdot a$", "$h=\\frac{P}{a}$", "$h=\\frac{a}{P}$", "$h=P-a$"],
          poprawna: 1,
        },
        {
          nr: "47",
          tresc: "Ze wzoru $s=v\\cdot t$ wyznaczamy $t$. Które wyrażenie jest równe $t$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$t=s\\cdot v$", "$t=\\frac{v}{s}$", "$t=\\frac{s}{v}$", "$t=s-v$"],
          poprawna: 2,
        },
        {
          nr: "48",
          tresc: "Ze wzoru $P=\\frac{a\\cdot h}{2}$ wyznaczamy $a$. Które wyrażenie jest równe $a$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$a=\\frac{P}{2h}$", "$a=2P\\cdot h$", "$a=\\frac{P\\cdot h}{2}$", "$a=\\frac{2P}{h}$"],
          poprawna: 3,
        },
        {
          nr: "49",
          tresc: "Ze wzoru $Ob=2a+2b$ wyznaczamy $a$. Które wyrażenie jest równe $a$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$a=\\frac{Ob-2b}{2}$", "$a=Ob-2b$", "$a=\\frac{Ob+2b}{2}$", "$a=\\frac{Ob-b}{2}$"],
          poprawna: 0,
        },
        {
          nr: "50",
          tresc: "Samochód jedzie ze stałą prędkością. Obowiązuje wzór $s=v\\cdot t$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Gdy $s=180$ km i $t=3$ h, to $v=60$ km/h.", litery: "PF", poprawna: 0 },
            { tekst: "Z podanego wzoru wynika, że $t=s\\cdot v$.", litery: "PF", poprawna: 1 },
            { tekst: "Gdy $v=40$ km/h i $s=100$ km, to $t=2{,}5$ h.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "51",
          tresc: "Ze wzoru na objętość prostopadłościanu $V=a\\cdot b\\cdot c$ wyznaczamy $c$. Które wyrażenie jest równe $c$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$c=\\frac{V}{a}$", "$c=V\\cdot a\\cdot b$", "$c=V-a\\cdot b$", "$c=\\frac{V}{a\\cdot b}$"],
          poprawna: 3,
        },
        {
          nr: "52",
          tresc: "Rowerzysta przejechał $12$ km w ciągu $30$ minut. Z jaką prędkością jechał? Skorzystaj ze wzoru $v=\\frac{s}{t}$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}4$ km/h", "$24$ km/h", "$6$ km/h", "$360$ km/h"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "53",
          punkty: 2,
          tresc: "Pole trójkąta wyraża się wzorem $P=\\frac{a\\cdot h}{2}$. Wyznacz ze wzoru $h$. Oblicz $h$ dla $P=30$ $\\text{cm}^2$ i $a=12$ cm. **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy obie strony wzoru przez $2$: $2P=a\\cdot h$.\n\nDzielimy obie strony przez $a$: $h=\\frac{2P}{a}$.\n\nWstawiamy liczby: $h=\\frac{2\\cdot30}{12}=\\frac{60}{12}=5$ cm.\n\nOdpowiedź: $h=\\frac{2P}{a}$, a wysokość wynosi $5$ cm.",
        },
        {
          nr: "54",
          punkty: 3,
          tresc: "Obwód prostokąta wyraża się wzorem $Ob=2a+2b$. Wyznacz ze wzoru $b$. Oblicz $b$ dla $Ob=46$ cm i $a=15$ cm. Podaj też pole tego prostokąta. **Zapisz obliczenia.**",
          rozwiazanie: "Odejmujemy $2a$ od obu stron: $Ob-2a=2b$.\n\nDzielimy obie strony przez $2$: $b=\\frac{Ob-2a}{2}$.\n\nWstawiamy liczby: $b=\\frac{46-2\\cdot15}{2}=\\frac{16}{2}=8$ cm.\n\nPole: $P=a\\cdot b=15\\cdot8=120$ $\\text{cm}^2$.\n\nOdpowiedź: $b=\\frac{Ob-2a}{2}$, drugi bok ma $8$ cm, a pole wynosi $120$ $\\text{cm}^2$.",
        },
        {
          nr: "55",
          punkty: 2,
          tresc: "Objętość prostopadłościanu wyraża się wzorem $V=a\\cdot b\\cdot c$. Wyznacz ze wzoru $c$. Oblicz $c$ dla $V=360$ $\\text{cm}^3$, $a=9$ cm i $b=5$ cm. **Zapisz obliczenia.**",
          rozwiazanie: "Dzielimy obie strony wzoru przez iloczyn $a\\cdot b$: $c=\\frac{V}{a\\cdot b}$.\n\nWstawiamy liczby: $c=\\frac{360}{9\\cdot5}=\\frac{360}{45}=8$ cm.\n\nSprawdzenie: $9\\cdot5\\cdot8=360$.\n\nOdpowiedź: $c=\\frac{V}{a\\cdot b}$, a trzecia krawędź ma $8$ cm.",
        },
        {
          nr: "56",
          punkty: 3,
          tresc: "Pociąg jechał ze stałą prędkością $v=90$ km/h i przejechał $s=135$ km. Wyznacz ze wzoru $s=v\\cdot t$ czas $t$ i oblicz go. Potem oblicz, ile kilometrów przejedzie z tą prędkością w $40$ minut. **Zapisz obliczenia.**",
          rozwiazanie: "Dzielimy obie strony wzoru przez $v$: $t=\\frac{s}{v}$.\n\nWstawiamy liczby: $t=\\frac{135}{90}=1{,}5$ h.\n\nZamieniamy $40$ minut na godziny: $40:60=\\frac{2}{3}$ h.\n\nDroga: $s=90\\cdot\\frac{2}{3}=60$ km.\n\nSprawdzenie: $60:90=\\frac{2}{3}$ h.\n\nOdpowiedź: Pociąg jechał $1{,}5$ godziny, a w $40$ minut przejedzie $60$ km.",
        },
      ],
      generatory: [
        {
          id: "przeksztalc-wzor",
          nazwa: "Przekształć wzór",
          opis: "Wyznacz wskazaną literę ze wzoru (pole, droga, obwód, suma) i wybierz właściwe wyrażenie.",
          generuj(r) {
            const w = r.pick(WZORY);
            return wybor(r, {
              tresc: `Ze wzoru $${w.wzor}$ wyznaczamy $${w.szuk}$. Które wyrażenie jest równe $${w.szuk}$?`,
              etykieta: "Wyrażenie",
              poprawne: `${w.szuk} = ${w.poprawne}`,
              bledne: w.bledne.map((b) => `${w.szuk} = ${b}`),
              rozwiazanie: w.kroki,
            });
          },
        },
        {
          id: "oblicz-ze-wzoru",
          nazwa: "Oblicz ze wzoru",
          opis: "Przekształć wzór, wstaw liczby i oblicz szukaną wielkość.",
          generuj(r) {
            const f = r.int(0, 5);
            if (f === 4) {
              const a = r.int(3, 12);
              const b = r.int(2, 10);
              const c = r.int(2, 10);
              const V = a * b * c;
              return {
                tresc: `Prostopadłościan ma objętość $V=${V}$ $\\text{cm}^3$ oraz krawędzie $a=${a}$ cm i $b=${b}$ cm. Oblicz trzecią krawędź $c$ (w cm) ze wzoru $V = a \\cdot b \\cdot c$.`,
                pola: [pole("w", "$c$ (w cm) $=$")],
                odpowiedz: { w: q(c) },
                wynik: `$c = ${c}$ cm`,
                rozwiazanie: [
                  `Dzielimy obie strony wzoru przez iloczyn $a \\cdot b$: $c = \\frac{V}{a \\cdot b}$.`,
                  `Wstawiamy liczby: $c = \\frac{${V}}{${a} \\cdot ${b}} = \\frac{${V}}{${a * b}} = ${c}$ cm.`,
                ],
              };
            }
            if (f === 5) {
              const v = r.pick([12, 15, 18, 20, 24]);
              const t = r.pick([30, 60, 90, 120]);
              const s = q(v * t, 60);
              return {
                tresc: `Rowerzysta jechał ze stałą prędkością $v=${v}$ km/h przez $${t}$ minut. Ile kilometrów przejechał? Zamień minuty na godziny i użyj wzoru $s = v \\cdot t$.`,
                pola: [pole("w", "$s$ (w km) $=$")],
                odpowiedz: { w: s },
                wynik: `$s = ${dz(s)}$ km`,
                rozwiazanie: [
                  `Zamieniamy minuty na godziny: $${t}$ min $= ${dz(q(t, 60))}$ h.`,
                  `Wstawiamy do wzoru: $s = v \\cdot t = ${v} \\cdot ${dz(q(t, 60))} = ${dz(s)}$ km.`,
                ],
              };
            }
            if (f === 0) {
              const v = r.int(4, 18) * 5;
              const t = r.int(2, 6);
              const s = v * t;
              if (r.chance()) {
                return {
                  tresc: `Samochód przejechał $s=${s}$ km w czasie $t=${t}$ h ze stałą prędkością $v$. Oblicz prędkość $v$ (w km/h) ze wzoru $s = v \\cdot t$.`,
                  pola: [pole("w", "$v$ (w km/h) $=$")],
                  odpowiedz: { w: q(v) },
                  wynik: `$v = ${v}$ km/h`,
                  rozwiazanie: [
                    `Dzielimy obie strony wzoru przez $t$: $v = \\frac{s}{t}$.`,
                    `Wstawiamy liczby: $v = \\frac{${s}}{${t}} = ${v}$ km/h.`,
                  ],
                };
              }
              return {
                tresc: `Samochód jedzie ze stałą prędkością $v=${v}$ km/h i przejechał $s=${s}$ km. Oblicz czas $t$ (w godzinach) ze wzoru $s = v \\cdot t$.`,
                pola: [pole("w", "$t$ (w godzinach) $=$")],
                odpowiedz: { w: q(t) },
                wynik: `$t = ${t}$ h`,
                rozwiazanie: [
                  `Dzielimy obie strony wzoru przez $v$: $t = \\frac{s}{v}$.`,
                  `Wstawiamy liczby: $t = \\frac{${s}}{${v}} = ${t}$ h.`,
                ],
              };
            }
            if (f === 1) {
              const a = r.int(3, 15);
              const h = r.int(2, 12);
              const P = a * h;
              if (r.chance()) {
                return {
                  tresc: `Pole równoległoboku wynosi $P=${P}$ $\\text{cm}^2$, a jego wysokość $h=${h}$ cm. Oblicz długość boku $a$ (w cm) ze wzoru $P = a \\cdot h$.`,
                  pola: [pole("w", "$a$ (w cm) $=$")],
                  odpowiedz: { w: q(a) },
                  wynik: `$a = ${a}$ cm`,
                  rozwiazanie: [
                    `Dzielimy obie strony wzoru przez $h$: $a = \\frac{P}{h}$.`,
                    `Wstawiamy liczby: $a = \\frac{${P}}{${h}} = ${a}$ cm.`,
                  ],
                };
              }
              return {
                tresc: `Pole równoległoboku wynosi $P=${P}$ $\\text{cm}^2$, a jego bok $a=${a}$ cm. Oblicz wysokość $h$ (w cm) ze wzoru $P = a \\cdot h$.`,
                pola: [pole("w", "$h$ (w cm) $=$")],
                odpowiedz: { w: q(h) },
                wynik: `$h = ${h}$ cm`,
                rozwiazanie: [
                  `Dzielimy obie strony wzoru przez $a$: $h = \\frac{P}{a}$.`,
                  `Wstawiamy liczby: $h = \\frac{${P}}{${a}} = ${h}$ cm.`,
                ],
              };
            }
            if (f === 2) {
              return probuj(() => {
                const a = r.int(4, 16);
                const h = r.int(2, 12);
                if ((a * h) % 2) return null;
                const P = (a * h) / 2;
                const szukaA = r.chance();
                const [zna, znaw, szuk, szw] = szukaA ? ["h", h, "a", a] : ["a", a, "h", h];
                return {
                  tresc: `Pole trójkąta wynosi $P=${P}$ $\\text{cm}^2$, a ${szukaA ? "jego wysokość" : "podstawa"} $${zna}=${znaw}$ cm. Oblicz ${szukaA ? "długość podstawy" : "wysokość"} $${szuk}$ (w cm) ze wzoru $P = \\frac{a \\cdot h}{2}$.`,
                  pola: [pole("w", `$${szuk}$ (w cm) $=$`)],
                  odpowiedz: { w: q(szw) },
                  wynik: `$${szuk} = ${szw}$ cm`,
                  rozwiazanie: [
                    `Mnożymy obie strony wzoru przez $2$: $2P = a \\cdot h$.`,
                    `Dzielimy przez $${zna}$: $${szuk} = \\frac{2P}{${zna}}$.`,
                    `Wstawiamy liczby: $${szuk} = \\frac{2 \\cdot ${P}}{${znaw}} = \\frac{${2 * P}}{${znaw}} = ${szw}$ cm.`,
                  ],
                };
              });
            }
            const a = r.int(3, 20);
            const b = r.int(2, 15);
            const Ob = 2 * a + 2 * b;
            return {
              tresc: `Obwód prostokąta wynosi $Ob=${Ob}$ cm, a jeden bok $a=${a}$ cm. Oblicz drugi bok $b$ (w cm) ze wzoru $Ob = 2a + 2b$.`,
              pola: [pole("w", "$b$ (w cm) $=$")],
              odpowiedz: { w: q(b) },
              wynik: `$b = ${b}$ cm`,
              rozwiazanie: [
                `Odejmujemy $2a$ od obu stron: $Ob - 2a = 2b$.`,
                `Dzielimy przez $2$: $b = \\frac{Ob - 2a}{2}$.`,
                `Wstawiamy liczby: $b = \\frac{${Ob} - 2 \\cdot ${a}}{2} = \\frac{${Ob - 2 * a}}{2} = ${b}$ cm.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
