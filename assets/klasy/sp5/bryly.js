// Klasa 5 (szkoła podstawowa) · rozdział VII „Figury przestrzenne” – Matematyka z kluczem 5 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";   // tylko pomocnicze z wspolne.js

// --- Pomocnicze (tylko dla tego pliku)

/** Liczba całkowita w LaTeX: odstęp tysięcy dopiero od 5 cyfr (12\,500). */
const lcz = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : String(n));

/** Liczba (całkowita albo ułamek dziesiętny zapisany jako Q) w LaTeX z przecinkiem: 7/2 -> "3{,}5". */
function dz(v) {
  const x = Q.z(v);
  for (let k = 0; k <= 4; k++) {
    const m = x.n * 10 ** k;
    if (m % x.d === 0) {
      const c = m / x.d;
      if (k === 0) return lcz(c);
      const s = String(Math.abs(c)).padStart(k + 1, "0");
      return `${c < 0 ? "-" : ""}${lcz(Number(s.slice(0, -k)))}{,}${s.slice(-k)}`;
    }
  }
  throw new Error(`Nie da się zapisać dziesiętnie: ${x}`);
}

/** Poprawna forma rzeczownika po liczbie: odm(2, "ściana", "ściany", "ścian") -> "2 ściany". */
const odm = (n, a, b, c) => {
  const m10 = n % 10, m100 = n % 100;
  if (n === 1) return `${n} ${a}`;
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return `${n} ${b}`;
  return `${n} ${c}`;
};

/** To samo, ale liczba jako osobny wzór: odmT(3, "bok", "boki", "boków") -> "$3$ boki". */
const odmT = (n, a, b, c) => odm(n, a, b, c).replace(/^\d+/, (x) => `$${x}$`);

/** Objętość z jednostką jako osobny wzór: obj(24, "cm") -> "$24\ \text{cm}^3$". */
const obj = (x, j) => `$${x}\\ \\text{${j}}^3$`;

/** Działanie z wynikiem i jednostką objętości: rown("5 \\cdot 4 \\cdot 3", 60, "cm") -> "$5 \cdot 4 \cdot 3 = 60\ \text{cm}^3$". */
const rown = (wyr, x, j) => `$${wyr} = ${x}\\ \\text{${j}}^3$`;

/** Podpis pola odpowiedzi: "Objętość (w $\text{cm}^3$) $=$". */
const et = (j) => `Objętość (w $\\text{${j}}^3$) $=$`;

/** Jednostki długości w dopełniaczu liczby mnogiej. */
const DL = { cm: "centymetrów", dm: "decymetrów", m: "metrów" };

/** Nazwy graniastosłupów i ostrosłupów od liczby boków podstawy. */
const NK = { 3: "trójkątny", 4: "czworokątny", 5: "pięciokątny", 6: "sześciokątny", 7: "siedmiokątny", 8: "ośmiokątny", 9: "dziewięciokątny", 10: "dziesięciokątny" };
/** Ta sama nazwa w dopełniaczu: "pięciokątny" -> "pięciokątnego" (graniastosłupa pięciokątnego). */
const NKD = (n) => NK[n].replace(/ny$/, "nego");
/** Nazwy wielokątów (mianownik). */
const WK = { 5: "pięciokąt", 6: "sześciokąt", 7: "siedmiokąt", 8: "ośmiokąt" };

// --- Zadania, ściągi i generatory

export default {
  tematy: [
    // ------------------------------------------------------------------ 1
    {
      id: "bryly",
      nazwa: "Bryły",
      sciaga: [
        {
          nazwa: "Rodzaje brył",
          slownie: "Bryła to figura przestrzenna, czyli taka, którą można wziąć do ręki, np. pudełko albo piłka. Wielościany mają same płaskie ściany: to prostopadłościan, sześcian, graniastosłup i ostrosłup. Walec, stożek i kula mają powierzchnię zakrzywioną.",
          przyklad: "Pudełko po butach to prostopadłościan, puszka to walec, piłka to kula, rożek na lody to stożek, a dach w kształcie piramidy to ostrosłup.",
          uwaga: "Walec, stożek i kula nie są wielościanami, bo nie mają samych płaskich ścian.",
        },
        {
          nazwa: "Walec, stożek i kula",
          slownie: "Walec ma dwie okrągłe podstawy i zakrzywioną powierzchnię dookoła. Stożek ma jedną okrągłą podstawę i czubek. Kula jest cała okrągła i nie ma żadnej płaskiej ściany. Tych brył nie nazywamy wielościanami.",
          przyklad: "Puszka groszku to walec, rożek na lody to stożek, a piłka to kula.",
          uwaga: "Walec ma dwie płaskie podstawy, a stożek tylko jedną. Kula nie ma ani jednej płaskiej ściany.",
        },
        {
          nazwa: "Ściany, krawędzie, wierzchołki",
          slownie: "Ściana to płaska część powierzchni bryły. Krawędź to odcinek, w którym spotykają się dwie ściany. Wierzchołek to punkt, w którym spotykają się krawędzie.",
          przyklad: "Kostka do gry (sześcian) ma $6$ ścian, $12$ krawędzi i $8$ wierzchołków.",
          uwaga: "Krawędź jest odcinkiem, a wierzchołek punktem. Nie myl ich przy liczeniu.",
          rysunek: `<svg viewBox="0 0 300 170"><path class="w2" d="M60 50L140 50L173.6 26L93.6 26Z"/><path class="w2" d="M140 130L140 50L173.6 26L173.6 106Z"/><path class="w" d="M60 130L140 130L140 50L60 50Z"/><path class="l" d="M60 130L140 130"/><path class="l" d="M140 130L140 50"/><path class="l" d="M140 50L60 50"/><path class="l" d="M60 50L60 130"/><path class="l" d="M60 50L93.6 26"/><path class="l" d="M140 50L173.6 26"/><path class="l" d="M140 130L173.6 106"/><path class="l" d="M93.6 26L173.6 26"/><path class="l" d="M173.6 26L173.6 106"/><path class="p" d="M60 130L93.6 106"/><path class="p" d="M93.6 106L173.6 106"/><path class="p" d="M93.6 106L93.6 26"/><path class="a" d="M140 130L173.6 106"/><circle class="k" cx="173.6" cy="26" r="3"/><text class="tm" x="116" y="76" text-anchor="middle">ściana</text><text class="tm" x="182" y="122" text-anchor="start">krawędź</text><text class="tm" x="182" y="30" text-anchor="start">wierzchołek</text></svg>`,
        },
        {
          nazwa: "Prostopadłościan i sześcian",
          slownie: "Prostopadłościan ma $6$ ścian (prostokątów), $12$ krawędzi i $8$ wierzchołków. Ściany leżące naprzeciw siebie są takie same. Jego krawędzie tworzą trzy grupy, a w każdej grupie są $4$ równe krawędzie. Sześcian ma wszystkie krawędzie równe, więc wszystkie ściany są kwadratami.",
          tex: "4\\cdot(a+b+c)\\qquad 12\\cdot a",
          litery: "$a$, $b$, $c$ – wymiary prostopadłościanu. Drugi wzór: $a$ – krawędź sześcianu. Oba wzory dają sumę długości wszystkich krawędzi.",
          przyklad: "Prostopadłościan $5$ cm, $3$ cm i $2$ cm: $4 \\cdot (5+3+2) = 4 \\cdot 10 = 40$ cm. Sześcian o krawędzi $3$ cm: $12 \\cdot 3 = 36$ cm.",
          uwaga: "Nie mnóż przez $6$ (tyle jest ścian). Krawędzi jest $12$.",
        },
        {
          nazwa: "Graniastosłup",
          slownie: "Graniastosłup ma dwie takie same podstawy (wielokąty) leżące naprzeciw siebie. Pozostałe ściany to ściany boczne i są prostokątami. Nazwa zależy od podstawy, np. graniastosłup trójkątny. Ścian jest o $2$ więcej niż boków podstawy, krawędzi $3$ razy tyle, a wierzchołków $2$ razy tyle.",
          przyklad: "Graniastosłup pięciokątny: ścian $5 + 2 = 7$, krawędzi $3 \\cdot 5 = 15$, wierzchołków $2 \\cdot 5 = 10$.",
          uwaga: "Do ścian doliczaj obie podstawy, nie tylko ściany boczne. Prostopadłościan to graniastosłup czworokątny.",
          rysunek: `<svg viewBox="0 0 330 178"><path class="w" d="M28 76L118 76L88 52Z"/><path class="w2" d="M28 146L118 146L118 76L28 76Z"/><path class="w" d="M293 58L269 70.5L221 70.5L197 58L221 45.5L269 45.5Z"/><path class="w2" d="M293 128L269 140.5L221 140.5L197 128L197 58L221 70.5L269 70.5L293 58Z"/><path class="l" d="M28 146L118 146"/><path class="l" d="M118 146L118 76"/><path class="l" d="M118 76L28 76"/><path class="l" d="M28 76L28 146"/><path class="l" d="M28 76L88 52"/><path class="l" d="M118 76L88 52"/><path class="p" d="M28 146L88 122"/><path class="p" d="M118 146L88 122"/><path class="p" d="M88 122L88 52"/><path class="l" d="M293 58L269 70.5"/><path class="l" d="M269 70.5L221 70.5"/><path class="l" d="M221 70.5L197 58"/><path class="l" d="M197 58L221 45.5"/><path class="l" d="M221 45.5L269 45.5"/><path class="l" d="M269 45.5L293 58"/><path class="l" d="M293 128L269 140.5"/><path class="l" d="M269 140.5L221 140.5"/><path class="l" d="M221 140.5L197 128"/><path class="l" d="M197 128L221 115.5"/><path class="p" d="M197 128L221 115.5"/><path class="p" d="M221 115.5L269 115.5"/><path class="p" d="M269 115.5L293 128"/><path class="l" d="M293 128L293 58"/><path class="l" d="M269 140.5L269 70.5"/><path class="l" d="M221 140.5L221 70.5"/><path class="l" d="M197 128L197 58"/><path class="p" d="M221 115.5L221 45.5"/><path class="p" d="M269 115.5L269 45.5"/><text class="tm" x="52" y="100" text-anchor="middle">ściana</text><text class="tm" x="52" y="113" text-anchor="middle">boczna</text><text class="tm" x="73" y="44" text-anchor="middle">podstawa</text><text class="tm" x="73" y="168" text-anchor="middle">trójkątny</text><text class="tm" x="245" y="34" text-anchor="middle">podstawa</text><text class="tm" x="245" y="168" text-anchor="middle">sześciokątny</text></svg>`,
        },
        {
          nazwa: "Ostrosłup",
          slownie: "Ostrosłup ma jedną podstawę (wielokąt). Ściany boczne są trójkątami i spotykają się w jednym wierzchołku na górze. Ścian jest o $1$ więcej niż boków podstawy, krawędzi $2$ razy tyle, a wierzchołków o $1$ więcej.",
          przyklad: "Ostrosłup czworokątny (jak piramida): ścian $4 + 1 = 5$, krawędzi $2 \\cdot 4 = 8$, wierzchołków $4 + 1 = 5$.",
          uwaga: "Ostrosłup ma jedną podstawę, a graniastosłup dwie.",
          rysunek: `<svg viewBox="0 0 300 175"><path class="w" d="M60 142L180 142L220 114L100 114Z"/><path class="w2" d="M60 142L180 142L140 28Z"/><path class="w2" d="M180 142L220 114L140 28Z"/><path class="l" d="M60 142L180 142"/><path class="l" d="M180 142L220 114"/><path class="l" d="M60 142L140 28"/><path class="l" d="M180 142L140 28"/><path class="l" d="M220 114L140 28"/><path class="p" d="M60 142L100 114"/><path class="p" d="M100 114L220 114"/><path class="p" d="M100 114L140 28"/><circle class="k" cx="140" cy="28" r="3"/><text class="tm" x="137" y="95" text-anchor="middle">ściana</text><text class="tm" x="137" y="108" text-anchor="middle">boczna</text><text class="tm" x="125" y="164" text-anchor="middle">podstawa</text><text class="tm" x="150" y="31" text-anchor="start">wierzchołek</text></svg>`,
        },
      ],
      jak: [
        "Ustal, jaka to bryła: ile ma podstaw i jakie są ściany boczne (prostokąty – graniastosłup, trójkąty – ostrosłup).",
        "Policz, ile boków ma podstawa.",
        "Graniastosłup: ścian o $2$ więcej, krawędzi $3$ razy tyle, wierzchołków $2$ razy tyle. Ostrosłup: ścian o $1$ więcej, krawędzi $2$ razy tyle, wierzchołków o $1$ więcej.",
        "Sumę długości krawędzi policz, grupując krawędzie według długości, i dodaj grupy.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Która z brył nie jest wielościanem, czyli nie ma samych płaskich ścian? **Wybierz właściwą odpowiedź.**",
          opcje: ["sześcian", "ostrosłup czworokątny", "walec", "graniastosłup trójkątny"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Ile wierzchołków ma prostopadłościan? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$8$", "$12$", "$4$"],
          poprawna: 1,
        },
        {
          nr: "3",
          tresc: "Podstawą graniastosłupa jest sześciokąt. Ile ścian ma ten graniastosłup (razem z podstawami)? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$12$", "$18$", "$8$"],
          poprawna: 3,
        },
        {
          nr: "4",
          tresc: "Rozważ trzy zdania o bryłach. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Graniastosłup trójkątny ma $9$ krawędzi.", litery: "PF", poprawna: 0 },
            { tekst: "Ostrosłup czworokątny ma $5$ wierzchołków.", litery: "PF", poprawna: 0 },
            { tekst: "Ściany boczne graniastosłupa mają kształt trójkątów.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "5",
          tresc: "Sześcian ma krawędź długości $5$ cm. Jaka jest suma długości wszystkich jego krawędzi? **Wybierz właściwą odpowiedź.**",
          opcje: ["$60$ cm", "$30$ cm", "$20$ cm", "$25$ cm"],
          poprawna: 0,
        },
        {
          nr: "6",
          tresc: "Który przedmiot ma kształt walca? **Wybierz właściwą odpowiedź.**",
          opcje: ["piłka", "kostka do gry", "rożek na lody", "puszka groszku"],
          poprawna: 3,
        },
        {
          nr: "7",
          tresc: "Ostrosłup ma $7$ wierzchołków. Jaka jest podstawa tego ostrosłupa? **Wybierz właściwą odpowiedź.**",
          opcje: ["pięciokąt", "sześciokąt", "siedmiokąt", "ośmiokąt"],
          poprawna: 1,
        },
        {
          nr: "8",
          tresc: "Ile krawędzi ma graniastosłup pięciokątny? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$10$", "$7$", "$12$"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "9",
          punkty: 2,
          tresc: "Z drutu zrobiono szkielet pudełka w kształcie prostopadłościanu o wymiarach $30$ cm, $20$ cm i $10$ cm. Ile metrów drutu zużyto? (Drutu na łączenia nie liczymy.) **Zapisz obliczenia.**",
          rozwiazanie: "Prostopadłościan ma $12$ krawędzi: cztery o długości $30$ cm, cztery o długości $20$ cm i cztery o długości $10$ cm.\n\nSuma długości krawędzi: $4 \\cdot 30 + 4 \\cdot 20 + 4 \\cdot 10 = 120 + 80 + 40 = 240$ cm.\n\nTo samo wychodzi ze wzoru: $4 \\cdot (30 + 20 + 10) = 4 \\cdot 60 = 240$ cm.\n\nZamieniamy na metry: $240$ cm $= 2{,}4$ m.\n\nOdpowiedź: zużyto $2{,}4$ m drutu.",
        },
        {
          nr: "10",
          punkty: 3,
          tresc: "Podstawą graniastosłupa jest siedmiokąt. Ile ten graniastosłup ma ścian, krawędzi i wierzchołków? Czy może istnieć graniastosłup, który ma $15$ wierzchołków? **Zapisz obliczenia.**",
          rozwiazanie: "Siedmiokąt ma $7$ boków.\n\nŚciany: $2$ podstawy i $7$ ścian bocznych, czyli $2 + 7 = 9$.\n\nKrawędzie: po $7$ w każdej z dwóch podstaw i $7$ bocznych, czyli $2 \\cdot 7 + 7 = 21$.\n\nWierzchołki: po $7$ w każdej z dwóch podstaw, czyli $2 \\cdot 7 = 14$.\n\nW graniastosłupie są dwie takie same podstawy, więc liczba wierzchołków jest zawsze parzysta. Liczba $15$ jest nieparzysta, więc taki graniastosłup nie istnieje.\n\nOdpowiedź: graniastosłup ma $9$ ścian, $21$ krawędzi i $14$ wierzchołków. Graniastosłup z $15$ wierzchołkami nie istnieje.",
        },
        {
          nr: "11",
          punkty: 2,
          tresc: "Tata okleił taśmą wszystkie krawędzie pudełka w kształcie prostopadłościanu o wymiarach $25$ cm, $20$ cm i $10$ cm. Ile metrów taśmy zużył? **Zapisz obliczenia.**",
          rozwiazanie: "Prostopadłościan ma $12$ krawędzi: po cztery o każdym z trzech wymiarów.\n\nSuma wymiarów: $25 + 20 + 10 = 55$ cm.\n\nWszystkie krawędzie: $4 \\cdot 55 = 220$ cm.\n\nZamieniamy na metry: $220$ cm $= 2{,}2$ m.\n\nOdpowiedź: tata zużył $2{,}2$ m taśmy.",
        },
        {
          nr: "12",
          punkty: 2,
          tresc: "Ostrosłup ma $14$ krawędzi. Ile boków ma jego podstawa? Ile ten ostrosłup ma ścian i wierzchołków? **Zapisz obliczenia.**",
          rozwiazanie: "W ostrosłupie krawędzi jest dwa razy tyle, ile boków ma podstawa.\n\nBoków podstawy: $14 : 2 = 7$, więc podstawą jest siedmiokąt.\n\nŚcian jest o $1$ więcej niż boków podstawy: $7 + 1 = 8$.\n\nWierzchołków też jest o $1$ więcej: $7 + 1 = 8$.\n\nOdpowiedź: podstawa ma $7$ boków, a ostrosłup ma $8$ ścian i $8$ wierzchołków.",
        },
      ],
      generatory: [
        {
          id: "bryla-elementy",
          nazwa: "Ściany i krawędzie",
          opis: "Policz ściany, krawędzie albo wierzchołki graniastosłupa lub ostrosłupa o danej podstawie.",
          generuj(r) {
            const n = r.int(3, 9);
            const gran = r.chance();
            const co = r.int(0, 2);
            const dane = gran ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1];
            const w = dane[co];
            const pyt = ["ścian", "krawędzi", "wierzchołków"][co];
            const nazwa = `${gran ? "graniastosłup" : "ostrosłup"} ${NK[n]}`;
            const pod = gran ? "razem z podstawami" : "razem z podstawą";
            const tresc = r.chance()
              ? `Ile ${pyt} ma ${nazwa}${co === 0 ? ` (${pod})` : ""}?`
              : `Podstawą ${gran ? "graniastosłupa" : "ostrosłupa"} jest wielokąt o $${n}$ bokach. Ile ${pyt} ma ta bryła${co === 0 ? ` (${pod})` : ""}?`;
            const roz = gran
              ? [
                  [`Graniastosłup ma $2$ podstawy i tyle ścian bocznych, ile boków ma podstawa.`, `$2 + ${n} = ${w}$.`],
                  [`Każda z $2$ podstaw ma ${odmT(n, "krawędź", "krawędzie", "krawędzi")}, a krawędzi bocznych jest tyle, ile boków podstawy.`, `$2 \\cdot ${n} + ${n} = ${w}$.`],
                  [`Każda z $2$ podstaw ma tyle wierzchołków, ile boków.`, `$2 \\cdot ${n} = ${w}$.`],
                ]
              : [
                  [`Ostrosłup ma $1$ podstawę i tyle ścian bocznych, ile boków ma podstawa.`, `$1 + ${n} = ${w}$.`],
                  [`Podstawa ma ${odmT(n, "krawędź", "krawędzie", "krawędzi")}, a krawędzi bocznych jest tyle, ile boków podstawy.`, `$${n} + ${n} = ${w}$.`],
                  [`Podstawa ma ${odmT(n, "wierzchołek", "wierzchołki", "wierzchołków")} i jest jeszcze jeden wierzchołek na górze.`, `$${n} + 1 = ${w}$.`],
                ];
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: `Liczba ${pyt} $=$` }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: roz[co],
            };
          },
        },
        {
          id: "szkielet-krawedzi",
          nazwa: "Suma krawędzi",
          opis: "Oblicz sumę długości wszystkich krawędzi prostopadłościanu lub sześcianu albo długość jednej krawędzi sześcianu.",
          generuj(r) {
            const u = r.pick(["cm", "dm"]);
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const a = r.int(2, 12);
              const b = r.intBez(2, 12, a);
              const c = r.intBez(2, 12, a, b);
              const s = a + b + c;
              return {
                tresc: `Z drutu zrobiono szkielet prostopadłościanu o wymiarach $${a}$ ${u}, $${b}$ ${u} i $${c}$ ${u}. Ile ${DL[u]} drutu zużyto?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Długość drutu (w ${u}) $=$` }],
                odpowiedz: { w: 4 * s },
                wynik: `$${4 * s}$ ${u}`,
                rozwiazanie: [
                  "Prostopadłościan ma $12$ krawędzi: po cztery o każdym z trzech wymiarów.",
                  `Suma wymiarów: $${a} + ${b} + ${c} = ${s}$.`,
                  `Razem: $4 \\cdot ${s} = ${4 * s}$ ${u}.`,
                ],
              };
            }
            if (tryb === 1) {
              const a = r.int(2, 12);
              return {
                tresc: `Szkielet sześcianu zrobiono z listewek. Krawędź sześcianu ma $${a}$ ${u}. Ile ${DL[u]} listewek potrzeba?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Długość listewek (w ${u}) $=$` }],
                odpowiedz: { w: 12 * a },
                wynik: `$${12 * a}$ ${u}`,
                rozwiazanie: [
                  "Sześcian ma $12$ krawędzi i wszystkie są równe.",
                  `$12 \\cdot ${a} = ${12 * a}$ ${u}.`,
                ],
              };
            }
            const a = r.int(2, 12);
            return {
              tresc: `Z drutu o długości $${12 * a}$ ${u} zrobiono szkielet sześcianu (zużyto cały drut). Ile ${DL[u]} ma krawędź tego sześcianu?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Krawędź (w ${u}) $=$` }],
              odpowiedz: { w: a },
              wynik: `$${a}$ ${u}`,
              rozwiazanie: [
                "Sześcian ma $12$ równych krawędzi, więc długość drutu dzielimy na $12$ części.",
                `$${12 * a} : 12 = ${a}$ ${u}.`,
              ],
            };
          },
        },
        {
          id: "tasma-pudelka",
          nazwa: "Taśma na krawędziach",
          opis: "Oblicz, ile centymetrów taśmy potrzeba do oklejenia wszystkich krawędzi pudełka w kształcie prostopadłościanu.",
          generuj(r) {
            const a = 5 * r.int(3, 8), b = 5 * r.intBez(2, 8, a / 5), c = 5 * r.intBez(2, 8, a / 5, b / 5);
            const s = a + b + c;
            const nazwa = r.pick(["pudełka po butach", "pudełka na prezent", "kartonu na zabawki"]);
            return {
              tresc: `Oklejono taśmą wszystkie krawędzie ${nazwa} o wymiarach $${a}$ cm, $${b}$ cm i $${c}$ cm. Ile centymetrów taśmy zużyto?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Długość taśmy (w cm) $=$" }],
              odpowiedz: { w: 4 * s },
              wynik: `$${4 * s}$ cm`,
              rozwiazanie: [
                "Prostopadłościan ma $12$ krawędzi: po cztery o każdym z trzech wymiarów.",
                `Suma wymiarów: $${a} + ${b} + ${c} = ${s}$ cm.`,
                `Razem: $4 \\cdot ${s} = ${4 * s}$ cm.`,
              ],
            };
          },
        },
        {
          id: "bryla-podstawa",
          nazwa: "Ile boków ma podstawa",
          opis: "Znając liczbę ścian, krawędzi albo wierzchołków graniastosłupa lub ostrosłupa, oblicz, ile boków ma jego podstawa.",
          generuj(r) {
            const n = r.int(3, 10);
            const gran = r.chance();
            const co = gran ? r.pick([0, 1, 2]) : r.pick([0, 1, 2]);
            const dane = gran ? [n + 2, 3 * n, 2 * n] : [n + 1, 2 * n, n + 1];
            const FORMY = [["ściana", "ściany", "ścian"], ["krawędź", "krawędzie", "krawędzi"], ["wierzchołek", "wierzchołki", "wierzchołków"]];
            const w = dane[co];
            const nazwa = gran ? "graniastosłup" : "ostrosłup";
            const roz = gran
              ? [
                  [`Ścian jest o $2$ więcej niż boków podstawy.`, `$${w} - 2 = ${n}$.`],
                  [`Krawędzi jest $3$ razy tyle, ile boków podstawy.`, `$${w} : 3 = ${n}$.`],
                  [`Wierzchołków jest $2$ razy tyle, ile boków podstawy.`, `$${w} : 2 = ${n}$.`],
                ]
              : [
                  [`Ścian jest o $1$ więcej niż boków podstawy.`, `$${w} - 1 = ${n}$.`],
                  [`Krawędzi jest $2$ razy tyle, ile boków podstawy.`, `$${w} : 2 = ${n}$.`],
                  [`Wierzchołków jest o $1$ więcej niż boków podstawy.`, `$${w} - 1 = ${n}$.`],
                ];
            return {
              tresc: `Pewien ${nazwa} ma ${odmT(w, ...FORMY[co])}. Ile boków ma podstawa tego ${gran ? "graniastosłupa" : "ostrosłupa"}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków podstawy $=$" }],
              odpowiedz: { w: n },
              wynik: `$${n}$`,
              rozwiazanie: roz[co],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      id: "objetosc-pojemnosc",
      nazwa: "Objętość i pojemność",
      sciaga: [
        {
          nazwa: "Co to jest objętość",
          slownie: "Objętość mówi, ile miejsca zajmuje bryła. Sprawdzamy, ile sześcianików jednostkowych się w niej mieści. Sześcianik o krawędzi $1$ cm ma objętość $1$ cm$^3$.",
          przyklad: "Prostopadłościan złożony z $12$ klocków (każdy to sześcian o krawędzi $1$ cm) ma objętość $12$ cm$^3$.",
          uwaga: "Objętość zapisujemy w jednostkach sześciennych (cm$^3$), a pole w kwadratowych (cm$^2$).",
        },
        {
          nazwa: "Bryła z klocków",
          slownie: "Policz klocki w jednej warstwie: rzędy razy klocki w rzędzie. Potem pomnóż przez liczbę warstw.",
          przyklad: "W warstwie są $3$ rzędy po $4$ klocki: $3 \\cdot 4 = 12$. Warstw jest $2$: $12 \\cdot 2 = 24$ klocki.",
          uwaga: "Nie dodawaj liczby rzędów, klocków i warstw. Je się mnoży.",
          rysunek: `<svg viewBox="0 0 300 170"><path class="w2" d="M66 62L202 62L244.8 31.4L108.8 31.4Z"/><path class="w2" d="M202 130L202 62L244.8 31.4L244.8 99.4Z"/><path class="w" d="M66 130L202 130L202 62L66 62Z"/><path class="l" d="M66 130L202 130"/><path class="l" d="M202 130L202 62"/><path class="l" d="M202 62L66 62"/><path class="l" d="M66 62L66 130"/><path class="l" d="M66 62L108.8 31.4"/><path class="l" d="M202 62L244.8 31.4"/><path class="l" d="M202 130L244.8 99.4"/><path class="l" d="M108.8 31.4L244.8 31.4"/><path class="l" d="M244.8 31.4L244.8 99.4"/><path class="os" d="M100 62L100 130"/><path class="os" d="M134 62L134 130"/><path class="os" d="M168 62L168 130"/><path class="os" d="M66 96L202 96"/><path class="os" d="M80.3 51.8L216.3 51.8"/><path class="os" d="M94.6 41.6L230.6 41.6"/><path class="os" d="M100 62L142.8 31.4"/><path class="os" d="M134 62L176.8 31.4"/><path class="os" d="M168 62L210.8 31.4"/><path class="os" d="M216.3 51.8L216.3 119.8"/><path class="os" d="M230.6 41.6L230.6 109.6"/><path class="os" d="M202 96L244.8 65.4"/><text class="tm" x="134" y="148" text-anchor="middle">4 klocki w rzędzie</text><text class="tm" x="60" y="100" text-anchor="end">2 warstwy</text><text class="tm" x="250.8" y="98" text-anchor="start">3 rzędy</text></svg>`,
        },
        {
          nazwa: "Bryła ze schodkami",
          slownie: "Gdy bryła nie jest prostopadłościanem, licz klocki osobno w każdym słupku i dodaj wyniki. Pamiętaj o klockach, których nie widać, bo są z tyłu albo na dole.",
          przyklad: "Schodki mają $3$ słupki: z $3$, z $2$ i z $1$ klocka. W jednym rzędzie jest $3 + 2 + 1 = 6$ klocków. Rzędy są $2$, więc razem $6 \\cdot 2 = 12$ klocków.",
          uwaga: "Nie licz tylko klocków, które widzisz z przodu. Rzędów jest tyle, ile klocków w głąb.",
          rysunek: `<svg viewBox="0 0 300 175"><path class="w" d="M66 72L66 34L97.9 11.2L97.9 49.2Z"/><path class="w" d="M104 110L104 72L135.9 49.2L135.9 87.2Z"/><path class="w" d="M142 148L142 110L173.9 87.2L173.9 125.2Z"/><path class="w2" d="M28 34L66 34L97.9 11.2L59.9 11.2Z"/><path class="w2" d="M66 72L104 72L135.9 49.2L97.9 49.2Z"/><path class="w2" d="M104 110L142 110L173.9 87.2L135.9 87.2Z"/><path class="w" d="M28 148L142 148L142 110L104 110L104 72L66 72L66 34L28 34Z"/><path class="l" d="M28 148L142 148"/><path class="l" d="M142 148L142 110"/><path class="l" d="M142 110L104 110"/><path class="l" d="M104 110L104 72"/><path class="l" d="M104 72L66 72"/><path class="l" d="M66 72L66 34"/><path class="l" d="M66 34L28 34"/><path class="l" d="M28 34L28 148"/><path class="os" d="M66 148L66 72"/><path class="os" d="M104 148L104 110"/><path class="os" d="M28 110L142 110"/><path class="os" d="M28 72L104 72"/><path class="l" d="M28 34L59.9 11.2"/><path class="l" d="M59.9 11.2L97.9 11.2"/><path class="l" d="M66 72L97.9 49.2"/><path class="l" d="M97.9 49.2L135.9 49.2"/><path class="l" d="M104 110L135.9 87.2"/><path class="l" d="M135.9 87.2L173.9 87.2"/><path class="l" d="M142 110L173.9 87.2"/><path class="l" d="M142 148L173.9 125.2"/><path class="l" d="M173.9 125.2L173.9 87.2"/><path class="l" d="M66 34L97.9 11.2"/><path class="l" d="M97.9 49.2L97.9 11.2"/><path class="l" d="M135.9 87.2L135.9 49.2"/><path class="l" d="M104 72L135.9 49.2"/><path class="os" d="M43.95 22.6L81.95 22.6"/><path class="os" d="M81.95 60.6L119.95 60.6"/><path class="os" d="M119.95 98.6L157.95 98.6"/><path class="os" d="M81.95 60.6L81.95 22.6"/><path class="os" d="M119.95 98.6L119.95 60.6"/><path class="os" d="M157.95 136.6L157.95 98.6"/><text class="tm" x="187.9" y="62" text-anchor="start">głębokość:</text><text class="tm" x="187.9" y="76" text-anchor="start">2 klocki</text><text class="tm" x="187.9" y="108" text-anchor="start">3 + 2 + 1 = 6</text><text class="tm" x="187.9" y="122" text-anchor="start">klocków w rzędzie</text></svg>`,
        },
        {
          nazwa: "Jednostki objętości",
          slownie: "Sześcian o krawędzi $1$ dm ma objętość $1$ dm$^3$. Mieści się w nim $10 \\cdot 10 \\cdot 10 = 1000$ sześcianików o krawędzi $1$ cm.",
          tex: "1\\ \\text{dm}^3=1000\\ \\text{cm}^3",
          przyklad: "$3$ dm$^3$ to $3 \\cdot 1000 = 3000$ cm$^3$. A $2500$ cm$^3$ to $2500 : 1000 = 2{,}5$ dm$^3$.",
          uwaga: "W $1$ dm$^3$ mieści się $1000$ cm$^3$, a nie $10$ ani $100$.",
          rysunek: `<svg viewBox="0 0 300 175"><path class="w2" d="M44 48L134 48L171.8 21L81.8 21Z"/><path class="w2" d="M134 138L134 48L171.8 21L171.8 111Z"/><path class="w" d="M44 138L134 138L134 48L44 48Z"/><path class="l" d="M44 138L134 138"/><path class="l" d="M134 138L134 48"/><path class="l" d="M134 48L44 48"/><path class="l" d="M44 48L44 138"/><path class="l" d="M44 48L81.8 21"/><path class="l" d="M134 48L171.8 21"/><path class="l" d="M134 138L171.8 111"/><path class="l" d="M81.8 21L171.8 21"/><path class="l" d="M171.8 21L171.8 111"/><path class="p" d="M44 138L81.8 111"/><path class="p" d="M81.8 111L171.8 111"/><path class="p" d="M81.8 111L81.8 21"/><path class="w" d="M222 116L231 116L231 107L222 107Z"/><path class="w2" d="M222 107L231 107L234.8 104.3L225.8 104.3Z"/><path class="w2" d="M231 116L231 107L234.8 104.3L234.8 113.3Z"/><path class="l" d="M222 116L231 116"/><path class="l" d="M231 116L231 107"/><path class="l" d="M231 107L222 107"/><path class="l" d="M222 107L222 116"/><path class="l" d="M222 107L225.8 104.3"/><path class="l" d="M231 107L234.8 104.3"/><path class="l" d="M231 116L234.8 113.3"/><path class="l" d="M225.8 104.3L234.8 104.3"/><path class="l" d="M234.8 104.3L234.8 113.3"/><text class="tm" x="89" y="155" text-anchor="middle">10 cm = 1 dm</text><text class="tm" x="36" y="97" text-anchor="end">10 cm</text><text class="tm" x="179.8" y="91" text-anchor="start">10 cm</text><text class="tm" x="89" y="170" text-anchor="middle">1 dm³ = 1000 cm³</text><text class="tm" x="228" y="132" text-anchor="middle">1 cm³</text><text class="tm" x="228" y="98" text-anchor="middle">1 cm</text></svg>`,
        },
        {
          nazwa: "Pojemność i litr",
          slownie: "Pojemność mówi, ile płynu mieści się w naczyniu. Mierzymy ją w litrach (l) i mililitrach (ml). Litr to to samo co decymetr sześcienny, a mililitr to centymetr sześcienny.",
          tex: "1\\ \\text{l}=1\\ \\text{dm}^3\\qquad 1\\ \\text{ml}=1\\ \\text{cm}^3\\qquad 1\\ \\text{l}=1000\\ \\text{ml}",
          przyklad: "Akwarium o pojemności $40$ l mieści $40$ dm$^3$ wody. Szklanka $250$ ml to $250$ cm$^3$. Łyżeczka ma około $5$ ml, butelka wody $1{,}5$ l $= 1500$ ml, wiadro $10$ l, a wanna około $150$ l.",
          uwaga: "Litry zamieniamy na mililitry, mnożąc przez $1000$: $2$ l to $2000$ ml, a nie $200$ ml.",
        },
        {
          nazwa: "Ta sama objętość, inny kształt",
          slownie: "Gdy z tych samych klocków zbudujemy inną bryłę, objętość się nie zmieni. Gdy klocki wyjmiemy, objętość maleje o tyle, ile klocków wyjęto.",
          przyklad: "Z $24$ klocków można ułożyć prostopadłościan $4 \\cdot 3 \\cdot 2$ albo $6 \\cdot 4 \\cdot 1$. Obie bryły mają objętość $24$ cm$^3$.",
          uwaga: "Taka sama objętość nie oznacza takiego samego kształtu.",
        },
      ],
      jak: [
        "Sprawdź jednostki w zadaniu: klocki, cm$^3$, dm$^3$, litry czy mililitry.",
        "Bryłę z klocków licz warstwami: klocki w jednej warstwie razy liczba warstw.",
        "Zamieniaj: $1$ dm$^3$ $= 1000$ cm$^3$, $1$ l $= 1$ dm$^3$, $1$ l $= 1000$ ml. Na mniejszą jednostkę mnożysz, na większą dzielisz.",
        "Dopisz do wyniku jednostkę.",
      ],
      zadania: [
        {
          nr: "13",
          tresc: "Z jednakowych sześciennych klocków zbudowano prostopadłościan. W każdej warstwie są $2$ rzędy po $5$ klocków, a warstw jest $3$. Ile klocków użyto? **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$10$", "$15$", "$6$"],
          poprawna: 0,
        },
        {
          nr: "14",
          tresc: "Ile sześcianików o krawędzi $1$ cm zmieści się w sześcianie o krawędzi $1$ dm? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$", "$100$", "$1000$", "$10\\,000$"],
          poprawna: 2,
        },
        {
          nr: "15",
          tresc: "Akwarium ma pojemność $40$ l. Ile decymetrów sześciennych wody się w nim zmieści? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4\\ \\text{dm}^3$", "$400\\ \\text{dm}^3$", "$40\\ \\text{cm}^3$", "$40\\ \\text{dm}^3$"],
          poprawna: 3,
        },
        {
          nr: "16",
          tresc: "Rozważ trzy zdania o objętości. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Objętość mierzymy w centymetrach kwadratowych.", litery: "PF", poprawna: 1 },
            { tekst: "Sześcian o krawędzi $1$ cm ma objętość $1$ cm$^3$.", litery: "PF", poprawna: 0 },
            { tekst: "W butelce o pojemności $1$ l mieści się $1000$ ml wody.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "17",
          tresc: "Która z ilości płynu jest największa? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$ l", "$2100$ cm$^3$", "$1800$ ml", "$1$ dm$^3$"],
          poprawna: 1,
        },
        {
          nr: "18",
          tresc: "Butelka wody ma pojemność $1{,}5$ l. Ile to mililitrów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$ ml", "$150$ ml", "$1500$ ml", "$15\\,000$ ml"],
          poprawna: 2,
        },
        {
          nr: "19",
          tresc: "Schodki z klocków mają $3$ słupki: z $3$ klocków, z $2$ klocków i z $1$ klocka. Każdy słupek jest szeroki na $2$ klocki w głąb. Ile klocków użyto? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$12$", "$18$", "$36$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "20",
          punkty: 2,
          tresc: "W kanistrze jest $5$ l soku. Sok rozlewamy do szklanek o pojemności $250$ ml. Ile szklanek można w ten sposób napełnić? **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy litry na mililitry: $5$ l $= 5 \\cdot 1000 = 5000$ ml.\n\nLiczba szklanek: $5000 : 250 = 20$.\n\nSprawdzenie: cztery szklanki po $250$ ml to $1000$ ml, czyli $1$ l, więc w $5$ l jest $5 \\cdot 4 = 20$ szklanek.\n\nOdpowiedź: można napełnić $20$ szklanek.",
        },
        {
          nr: "21",
          punkty: 3,
          tresc: "Prostopadłościan zbudowano z klocków, z których każdy jest sześcianem o krawędzi $1$ cm. W jednej warstwie są $4$ rzędy po $6$ klocków, a warstw jest $3$. Z tego prostopadłościanu wyjęto $10$ klocków. Jaką objętość ma bryła po wyjęciu klocków? **Zapisz obliczenia.**",
          rozwiazanie: "Klocki w jednej warstwie: $4 \\cdot 6 = 24$.\n\nWszystkie klocki: $24 \\cdot 3 = 72$, więc objętość prostopadłościanu to $72$ cm$^3$.\n\nPo wyjęciu $10$ klocków zostało $72 - 10 = 62$ klocki, więc objętość bryły to $62$ cm$^3$.\n\nOdpowiedź: bryła ma objętość $62$ cm$^3$.",
        },
        {
          nr: "22",
          punkty: 2,
          tresc: "Mama kupiła $3$ butelki soku, każda po $1{,}5$ l. Sok rozlewa do szklanek o pojemności $250$ ml. Ile szklanek napełni? **Zapisz obliczenia.**",
          rozwiazanie: "W trzech butelkach jest $3 \\cdot 1{,}5 = 4{,}5$ l soku.\n\nZamieniamy litry na mililitry: $4{,}5$ l $= 4{,}5 \\cdot 1000 = 4500$ ml.\n\nLiczba szklanek: $4500 : 250 = 18$.\n\nSprawdzenie: w $1$ l są cztery szklanki, a w $4{,}5$ l jest ich $4{,}5 \\cdot 4 = 18$.\n\nOdpowiedź: mama napełni $18$ szklanek.",
        },
        {
          nr: "23",
          punkty: 2,
          tresc: "Kasia wypiła $3$ szklanki wody po $250$ ml. Tomek wypił $0{,}5$ l wody z butelki. Kto wypił więcej wody i o ile mililitrów więcej? **Zapisz obliczenia.**",
          rozwiazanie: "Kasia wypiła $3 \\cdot 250 = 750$ ml.\n\nTomek wypił $0{,}5$ l $= 0{,}5 \\cdot 1000 = 500$ ml.\n\nKasia wypiła więcej: $750 - 500 = 250$ ml.\n\nOdpowiedź: więcej wypiła Kasia, o $250$ ml.",
        },
      ],
      generatory: [
        {
          id: "klocki-warstwy",
          nazwa: "Klocki w warstwach",
          opis: "Bryła z klocków ułożonych w warstwy: oblicz liczbę klocków, objętość albo liczbę warstw.",
          generuj(r) {
            const R = r.int(2, 6), K = r.int(2, 7), W = r.int(2, 6);
            const T = R * K * W;
            const tryb = r.int(0, 2);
            const warstwa = `W każdej warstwie ułożono ${odm(R, "rząd", "rzędy", "rzędów")} po ${odm(K, "klocek", "klocki", "klocków")}.`;
            const maWarstw = `Ma on ${odm(W, "warstwa", "warstwy", "warstw")}.`;
            if (tryb === 0) {
              return {
                tresc: `Prostopadłościan zbudowano z jednakowych klocków-sześcianów. ${maWarstw} ${warstwa} Ile klocków użyto?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba klocków $=$" }],
                odpowiedz: { w: T },
                wynik: `$${T}$`,
                rozwiazanie: [
                  `Klocki w jednej warstwie: $${R} \\cdot ${K} = ${R * K}$.`,
                  `Klocki we wszystkich warstwach: $${R * K} \\cdot ${W} = ${T}$.`,
                ],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `Prostopadłościan złożono z klocków-sześcianów o krawędzi $1$ cm. ${maWarstw} ${warstwa} Jaka jest objętość tego prostopadłościanu?`,
                pola: [{ id: "w", typ: "liczba", etykieta: et("cm") }],
                odpowiedz: { w: T },
                wynik: obj(T, "cm"),
                rozwiazanie: [
                  `Klocki w jednej warstwie: $${R} \\cdot ${K} = ${R * K}$.`,
                  `Wszystkich klocków jest $${R * K} \\cdot ${W} = ${T}$.`,
                  `Każdy klocek ma objętość $1$ cm$^3$, więc objętość to ${obj(T, "cm")}.`,
                ],
              };
            }
            return {
              tresc: `Z ${T} jednakowych klocków-sześcianów zbudowano prostopadłościan. ${warstwa} Ile warstw ma ten prostopadłościan?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba warstw $=$" }],
              odpowiedz: { w: W },
              wynik: `$${W}$`,
              rozwiazanie: [
                `Klocki w jednej warstwie: $${R} \\cdot ${K} = ${R * K}$.`,
                `Liczba warstw to wszystkie klocki podzielone przez klocki w warstwie: $${T} : ${R * K} = ${W}$.`,
              ],
            };
          },
        },
        {
          id: "jednostki-pojemnosci",
          nazwa: "Litry i decymetry",
          opis: "Zamień jednostki: litry na mililitry, decymetry sześcienne na centymetry sześcienne i odwrotnie.",
          generuj(r) {
            const tryb = r.int(0, 4);
            const pyt = r.chance();
            if (tryb === 0) {
              const x = r.int(2, 9);
              return {
                tresc: pyt ? `Zamień $${x}$ l na mililitry.` : `Ile mililitrów to $${x}$ l?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pojemność (w ml) $=$" }],
                odpowiedz: { w: x * 1000 },
                wynik: `$${x * 1000}$ ml`,
                rozwiazanie: [
                  "Litr to $1000$ ml, więc zamieniając litry na mililitry, mnożymy przez $1000$.",
                  `$${x} \\cdot 1000 = ${x * 1000}$ ml.`,
                ],
              };
            }
            if (tryb === 1) {
              const v = 250 * r.int(1, 19);
              const w = q(v, 1000);
              return {
                tresc: pyt ? `Zamień $${v}$ ml na litry.` : `Ile litrów to $${v}$ ml?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pojemność (w l) $=$" }],
                odpowiedz: { w },
                wynik: `$${dz(w)}$ l`,
                rozwiazanie: [
                  "Litr to $1000$ ml, więc zamieniając mililitry na litry, dzielimy przez $1000$.",
                  `$${v} : 1000 = ${dz(w)}$ l.`,
                ],
              };
            }
            if (tryb === 2) {
              const x = r.int(2, 9);
              return {
                tresc: pyt ? `Zamień ${obj(x, "dm")} na centymetry sześcienne.` : `Ile centymetrów sześciennych to ${obj(x, "dm")}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: et("cm") }],
                odpowiedz: { w: x * 1000 },
                wynik: obj(x * 1000, "cm"),
                rozwiazanie: [
                  "W $1$ dm$^3$ mieści się $1000$ cm$^3$, więc mnożymy przez $1000$.",
                  `${rown(`${x} \\cdot 1000`, x * 1000, "cm")}.`,
                ],
              };
            }
            if (tryb === 3) {
              const v = 500 * r.int(1, 19);
              const w = q(v, 1000);
              return {
                tresc: pyt ? `Zamień ${obj(v, "cm")} na decymetry sześcienne.` : `Ile decymetrów sześciennych to ${obj(v, "cm")}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: et("dm") }],
                odpowiedz: { w },
                wynik: obj(dz(w), "dm"),
                rozwiazanie: [
                  "W $1$ dm$^3$ mieści się $1000$ cm$^3$, więc dzielimy przez $1000$.",
                  `${rown(`${v} : 1000`, dz(w), "dm")}.`,
                ],
              };
            }
            const x = r.int(10, 90);
            if (pyt) {
              return {
                tresc: `Akwarium ma pojemność $${x}$ l. Ile decymetrów sześciennych wody się w nim zmieści?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Objętość wody (w $\\text{dm}^3$) $=$" }],
                odpowiedz: { w: x },
                wynik: obj(x, "dm"),
                rozwiazanie: [
                  "Litr to to samo co decymetr sześcienny: $1$ l $= 1$ dm$^3$.",
                  `Zatem $${x}$ l to ${obj(x, "dm")}.`,
                ],
              };
            }
            return {
              tresc: `Zbiornik ma objętość ${obj(x, "dm")}. Ile litrów wody się w nim zmieści?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Pojemność (w l) $=$" }],
              odpowiedz: { w: x },
              wynik: `$${x}$ l`,
              rozwiazanie: [
                "Litr to to samo co decymetr sześcienny: $1$ l $= 1$ dm$^3$.",
                `Zatem ${obj(x, "dm")} to $${x}$ l.`,
              ],
            };
          },
        },
        {
          id: "schodki-klocki",
          nazwa: "Klocki w schodkach",
          opis: "Schodki z klocków: słupki o malejącej wysokości i kilka rzędów w głąb. Oblicz liczbę klocków.",
          generuj(r) {
            const n = r.int(3, 6), d = r.int(2, 5), h = n + r.int(0, 2);   // wysokości: h, h − 1, … (n słupków)
            const hs = Array.from({ length: n }, (_, i) => h - i);
            const w1 = hs.reduce((s, x) => s + x, 0), T = w1 * d;
            const wys = hs.map((x) => `$${x}$`).join(", ");
            return {
              tresc: `Schodki zbudowano z jednakowych klocków-sześcianów. Mają ${odm(n, "słupek", "słupki", "słupków")} o wysokościach (w klockach): ${wys}. W głąb ułożono ${odm(d, "rząd", "rzędy", "rzędów")}, w każdym rzędzie jest tyle samo klocków. Ile klocków użyto?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba klocków $=$" }],
              odpowiedz: { w: T },
              wynik: `$${T}$`,
              rozwiazanie: [
                `W jednym rzędzie jest $${hs.join(" + ")} = ${w1}$ klocków.`,
                `Rzędów jest $${d}$, więc klocków jest $${w1} \\cdot ${d} = ${T}$.`,
              ],
            };
          },
        },
        {
          id: "napoje-ml",
          nazwa: "Napoje: litry i mililitry",
          opis: "Ile szklanek o pojemności $250$ ml da się napełnić z butelek albo ile litrów wypito.",
          generuj(r) {
            if (r.chance()) {
              const k = r.int(2, 6), v = r.pick([1, 2, 3, 4]);   // v w połówkach litra
              const lit = q(v, 2);
              const sz = (k * v * 500) / 250;
              const ml = k * v * 500;
              return {
                tresc: `Kupiono ${odm(k, "butelkę", "butelki", "butelek")} wody, każda po $${dz(lit)}$ l. Ile szklanek o pojemności $250$ ml można napełnić tą wodą?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba szklanek $=$" }],
                odpowiedz: { w: sz },
                wynik: `$${sz}$`,
                rozwiazanie: [
                  v === 2 ? `Wody jest $${k}$ l, czyli $${ml}$ ml.` : `Wody jest $${k} \\cdot ${dz(lit)} = ${dz(q(k * v, 2))}$ l, czyli $${ml}$ ml.`,
                  `Liczba szklanek: $${ml} : 250 = ${sz}$.`,
                ],
              };
            }
            const k = r.int(2, 14);
            const w = q(k, 4);
            return {
              tresc: `Ola wypiła ${odm(k, "szklankę", "szklanki", "szklanek")} wody, każda o pojemności $250$ ml. Ile litrów wody wypiła?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Ilość wody (w l) $=$" }],
              odpowiedz: { w },
              wynik: `$${dz(w)}$ l`,
              rozwiazanie: [
                `Wypiła $${k} \\cdot 250 = ${k * 250}$ ml.`,
                `Litr to $1000$ ml, więc $${k * 250} : 1000 = ${dz(w)}$ l.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: "objetosc-prostopadloscianu",
      nazwa: "Objętość prostopadłościanu",
      sciaga: [
        {
          nazwa: "Objętość prostopadłościanu",
          slownie: "Mnożymy trzy wymiary: długość, szerokość i wysokość. Wszystkie wymiary muszą być w tej samej jednostce.",
          tex: "V=a\\cdot b\\cdot c",
          litery: "$a$, $b$, $c$ – wymiary prostopadłościanu.",
          przyklad: "Wymiary $5$ cm, $4$ cm i $3$ cm: $V = 5 \\cdot 4 \\cdot 3 = 60$ cm$^3$.",
          uwaga: "Nie dodawaj wymiarów i nie mnóż tylko dwóch z nich. Wynik zapisz w cm$^3$, czyli w jednostkach sześciennych.",
          rysunek: `<svg viewBox="0 0 300 175"><path class="w2" d="M60 50L190 50L233.7 18.8L103.7 18.8Z"/><path class="w2" d="M190 128L190 50L233.7 18.8L233.7 96.8Z"/><path class="w" d="M60 128L190 128L190 50L60 50Z"/><path class="l" d="M60 128L190 128"/><path class="l" d="M190 128L190 50"/><path class="l" d="M190 50L60 50"/><path class="l" d="M60 50L60 128"/><path class="l" d="M60 50L103.7 18.8"/><path class="l" d="M190 50L233.7 18.8"/><path class="l" d="M190 128L233.7 96.8"/><path class="l" d="M103.7 18.8L233.7 18.8"/><path class="l" d="M233.7 18.8L233.7 96.8"/><path class="p" d="M60 128L103.7 96.8"/><path class="p" d="M103.7 96.8L233.7 96.8"/><path class="p" d="M103.7 96.8L103.7 18.8"/><text class="tm" x="125" y="145" text-anchor="middle">a = 5 cm</text><text class="tm" x="54" y="93" text-anchor="end">c = 3 cm</text><text class="tm" x="222" y="124" text-anchor="start">b = 4 cm</text><text class="tm" x="150" y="168" text-anchor="middle">V = 5 · 4 · 3 = 60 cm³</text></svg>`,
        },
        {
          nazwa: "Objętość sześcianu",
          slownie: "Sześcian ma trzy równe wymiary, więc mnożymy krawędź przez siebie trzy razy.",
          tex: "V=a\\cdot a\\cdot a=a^3",
          litery: "$a$ – długość krawędzi sześcianu.",
          przyklad: "Krawędź $4$ cm: $V = 4 \\cdot 4 \\cdot 4 = 64$ cm$^3$.",
          uwaga: "$a^3$ to nie $3 \\cdot a$. Dla $a = 4$ jest $4^3 = 64$, a $3 \\cdot 4 = 12$.",
        },
        {
          nazwa: "Pole podstawy razy wysokość",
          slownie: "Najpierw liczymy pole podstawy, potem mnożymy je przez wysokość. Pole podstawy to liczba klocków w jednej warstwie, a wysokość to liczba warstw.",
          tex: "V=P_p\\cdot H",
          litery: "$P_p$ – pole podstawy, $H$ – wysokość prostopadłościanu.",
          przyklad: "Podstawa $6$ cm na $5$ cm, wysokość $4$ cm: $P_p = 6 \\cdot 5 = 30$ cm$^2$, a $V = 30 \\cdot 4 = 120$ cm$^3$.",
          uwaga: "Wysokość to krawędź prostopadła do podstawy, a nie krawędź leżąca w podstawie.",
        },
        {
          nazwa: "Brakujący wymiar",
          slownie: "Gdy znamy objętość i dwa wymiary, dzielimy objętość przez iloczyn tych dwóch wymiarów.",
          tex: "c=\\dfrac{V}{a\\cdot b}",
          litery: "$V$ – objętość, $a$, $b$ – znane wymiary, $c$ – szukany wymiar.",
          przyklad: "$V = 60$ cm$^3$, $a = 5$ cm, $b = 4$ cm: $5 \\cdot 4 = 20$, a $c = 60 : 20 = 3$ cm.",
          uwaga: "Objętość to iloczyn wymiarów, więc szukany wymiar dostajemy przez dzielenie, a nie odejmowanie.",
        },
        {
          nazwa: "Ile litrów się zmieści",
          slownie: "Pojemność naczynia w kształcie prostopadłościanu to jego objętość. Gdy wymiary są w decymetrach, objętość w dm$^3$ to od razu litry.",
          przyklad: "Akwarium $5$ dm, $3$ dm i $4$ dm: $5 \\cdot 3 \\cdot 4 = 60$ dm$^3$, czyli $60$ l. Wymiary podane w cm zamień najpierw na dm: $10$ cm to $1$ dm.",
          uwaga: "Wynik w cm$^3$ to jeszcze nie litry: $60\\,000$ cm$^3$ to $60$ l.",
        },
        {
          nazwa: "Woda do pewnej wysokości",
          slownie: "Gdy akwarium nie jest pełne, woda tworzy mniejszy prostopadłościan: ma to samo dno, ale wysokość równą poziomowi wody. Gdy znasz ilość wody, wysokość znajdziesz przez dzielenie przez pole dna.",
          tex: "V=a\\cdot b\\cdot h\\qquad h=\\dfrac{V}{a\\cdot b}",
          litery: "$a$, $b$ – boki dna, $h$ – wysokość wody (nie całego akwarium), $V$ – objętość wody.",
          przyklad: "Dno $5$ dm na $4$ dm, woda sięga $3$ dm: $V = 5 \\cdot 4 \\cdot 3 = 60$ dm$^3$, czyli $60$ l. Gdy wlano $60$ l: $h = 60 : (5 \\cdot 4) = 3$ dm.",
          uwaga: "Do obliczeń bierzemy wysokość wody, a nie wysokość całego akwarium.",
          rysunek: `<svg viewBox="0 0 300 185"><path class="w2" d="M62 64L182 64L182 136L62 136Z"/><path class="w2" d="M182 64L222.3 35.2L222.3 107.2L182 136Z"/><path class="w" d="M62 64L182 64L222.3 35.2L102.3 35.2Z"/><path class="l" d="M62 136L182 136"/><path class="l" d="M182 136L182 40"/><path class="l" d="M182 40L62 40"/><path class="l" d="M62 40L62 136"/><path class="l" d="M62 40L102.3 11.2"/><path class="l" d="M182 40L222.3 11.2"/><path class="l" d="M182 136L222.3 107.2"/><path class="l" d="M102.3 11.2L222.3 11.2"/><path class="l" d="M222.3 11.2L222.3 107.2"/><path class="p" d="M62 136L102.3 107.2"/><path class="p" d="M102.3 107.2L222.3 107.2"/><path class="p" d="M102.3 107.2L102.3 11.2"/><path class="a" d="M62 64L182 64"/><path class="a" d="M52 64L52 136"/><path class="a" d="M48 64L56 64"/><path class="a" d="M48 136L56 136"/><text class="ta" x="46" y="104" text-anchor="end">3 dm</text><text class="tm" x="122" y="94" text-anchor="middle">woda</text><text class="tm" x="122" y="153" text-anchor="middle">5 dm</text><text class="tm" x="230.3" y="80" text-anchor="start">4 dm</text><text class="tm" x="150" y="178" text-anchor="middle">akwarium: 5 dm × 4 dm × 4 dm</text></svg>`,
        },
        {
          nazwa: "Metr sześcienny",
          slownie: "Sześcian o krawędzi $1$ m ma objętość $1$ m$^3$. Mieści się w nim $1000$ sześcianów o krawędzi $1$ dm, czyli $1000$ l. Metrów sześciennych używamy do dużych brył: pokoju, basenu, wywrotki z piaskiem.",
          tex: "1\\ \\text{m}^3=1000\\ \\text{dm}^3=1000\\ \\text{l}",
          przyklad: "Pokój ma $4$ m długości, $3$ m szerokości i $2{,}5$ m wysokości: $4 \\cdot 3 \\cdot 2{,}5 = 30$ m$^3$. Wywrotka z piaskiem o wymiarach $4$ m, $2$ m i $1$ m mieści $8$ m$^3$ piasku.",
          uwaga: "Wymiary muszą być w tej samej jednostce. Gdy masz metry i centymetry, zamień wszystko na metry albo wszystko na centymetry.",
        },
        {
          nazwa: "Pudełka w pudle",
          slownie: "Aby sprawdzić, ile pudełek zmieści się w pudle, policz, ile mieści się wzdłuż każdego wymiaru pudła, i pomnóż te trzy liczby. Pudełka muszą leżeć tak samo i bez przerw.",
          przyklad: "Pudło $60$ cm na $40$ cm na $40$ cm, karton soku $10$ cm na $10$ cm na $20$ cm. Wzdłuż: $60 : 10 = 6$, wszerz: $40 : 10 = 4$, wzwyż: $40 : 20 = 2$. Kartonów jest $6 \\cdot 4 \\cdot 2 = 48$.",
          uwaga: "Sprawdź, czy wymiary pudła dzielą się bez reszty przez wymiary pudełka. Gdy zostaje reszta, tam nie zmieści się już całe pudełko.",
        },
      ],
      jak: [
        "Zapisz wszystkie wymiary w tej samej jednostce.",
        "Pomnóż trzy wymiary (w sześcianie: krawędź trzy razy).",
        "Szukasz wymiaru? Podziel objętość przez iloczyn dwóch pozostałych wymiarów.",
        "Dopisz jednostkę sześcienną. Jeśli pytają o litry, licz w dm$^3$.",
      ],
      zadania: [
        {
          nr: "24",
          tresc: "Prostopadłościan ma wymiary $6$ cm, $5$ cm i $4$ cm. Jaka jest jego objętość? **Wybierz właściwą odpowiedź.**",
          opcje: ["$30\\ \\text{cm}^3$", "$120\\ \\text{cm}^3$", "$15\\ \\text{cm}^3$", "$24\\ \\text{cm}^3$"],
          poprawna: 1,
        },
        {
          nr: "25",
          tresc: "Krawędź sześcianu ma długość $3$ cm. Jaka jest objętość tego sześcianu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$9\\ \\text{cm}^3$", "$12\\ \\text{cm}^3$", "$81\\ \\text{cm}^3$", "$27\\ \\text{cm}^3$"],
          poprawna: 3,
        },
        {
          nr: "26",
          tresc: "Objętość prostopadłościanu wynosi $90$ cm$^3$, a jego podstawa jest prostokątem o bokach $6$ cm i $5$ cm. Ile centymetrów ma wysokość tego prostopadłościanu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$ cm", "$15$ cm", "$60$ cm", "$540$ cm"],
          poprawna: 0,
        },
        {
          nr: "27",
          tresc: "Akwarium ma wymiary $5$ dm, $4$ dm i $3$ dm. Ile litrów wody mieści się w nim po brzegi? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$ l", "$20$ l", "$60$ l", "$600$ l"],
          poprawna: 2,
        },
        {
          nr: "28",
          tresc: "Pudełko ma kształt sześcianu o krawędzi $10$ cm. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Objętość pudełka wynosi $1000$ cm$^3$.", litery: "PF", poprawna: 0 },
            { tekst: "W pudełku mieści się $1$ l wody.", litery: "PF", poprawna: 0 },
            { tekst: "Pudełko o krawędzi $20$ cm ma dwa razy większą objętość.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "29",
          tresc: "Basen ma kształt prostopadłościanu o wymiarach $25$ m, $10$ m i $2$ m. Jaka jest objętość tego basenu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$37\\ \\text{m}^3$", "$250\\ \\text{m}^3$", "$500\\ \\text{m}^3$", "$5000\\ \\text{m}^3$"],
          poprawna: 2,
        },
        {
          nr: "30",
          tresc: "Dno pustego akwarium jest prostokątem o bokach $5$ dm i $4$ dm. Do akwarium wlano $60$ l wody. Jak wysoko sięga woda? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$ dm", "$15$ dm", "$30$ dm", "$3$ dm"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "31",
          punkty: 3,
          tresc: "Akwarium ma kształt prostopadłościanu o wymiarach $60$ cm (długość), $30$ cm (szerokość) i $40$ cm (wysokość). Ile litrów wody mieści się w nim po brzegi? Ile litrów wody jest w akwarium, gdy woda sięga do wysokości $30$ cm? **Zapisz obliczenia.**",
          rozwiazanie: "Zamieniamy wymiary na decymetry: $60$ cm $= 6$ dm, $30$ cm $= 3$ dm, $40$ cm $= 4$ dm.\n\nPo brzegi: $6 \\cdot 3 \\cdot 4 = 72$ dm$^3$, czyli $72$ l.\n\nWoda sięga do $30$ cm, czyli $3$ dm. Woda tworzy prostopadłościan o wymiarach $6$ dm, $3$ dm i $3$ dm: $6 \\cdot 3 \\cdot 3 = 54$ dm$^3$, czyli $54$ l.\n\nOdpowiedź: po brzegi mieści się $72$ l wody, a do wysokości $30$ cm jest $54$ l.",
        },
        {
          nr: "32",
          punkty: 2,
          tresc: "Z sześcianu o krawędzi $6$ cm wycięto prostopadłościan o wymiarach $6$ cm, $2$ cm i $3$ cm. Jaką objętość ma pozostała część? **Zapisz obliczenia.**",
          rozwiazanie: "Objętość sześcianu: $6 \\cdot 6 \\cdot 6 = 216$ cm$^3$.\n\nObjętość wyciętego prostopadłościanu: $6 \\cdot 2 \\cdot 3 = 36$ cm$^3$.\n\nPozostała część: $216 - 36 = 180$ cm$^3$.\n\nOdpowiedź: pozostała część ma objętość $180$ cm$^3$.",
        },
        {
          nr: "33",
          punkty: 2,
          tresc: "Pokój ma $4$ m długości, $3$ m szerokości i $2{,}5$ m wysokości. Jaką objętość ma ten pokój? **Zapisz obliczenia.**",
          rozwiazanie: "Pokój ma kształt prostopadłościanu, więc mnożymy trzy wymiary.\n\nPole podłogi: $4 \\cdot 3 = 12$ m$^2$.\n\nObjętość: $12 \\cdot 2{,}5 = 30$ m$^3$.\n\nSprawdzenie mnożenia: $12 \\cdot 2{,}5 = 12 \\cdot 2 + 12 \\cdot 0{,}5 = 24 + 6 = 30$.\n\nOdpowiedź: pokój ma objętość $30$ m$^3$.",
        },
        {
          nr: "34",
          punkty: 3,
          tresc: "Pudło ma wymiary $60$ cm, $40$ cm i $40$ cm. Układamy w nim bez przerw kartony soku. Każdy karton ma wymiary $10$ cm, $10$ cm i $20$ cm. Ile kartonów zmieści się w pudle? Ile litrów soku będzie w pudle, jeśli w każdym kartonie jest $2$ l? **Zapisz obliczenia.**",
          rozwiazanie: "Boki $10$ cm kartonu ustawiamy wzdłuż boków $60$ cm i $40$ cm pudła, a bok $20$ cm kartonu wzdłuż wysokości $40$ cm.\n\nWzdłuż: $60 : 10 = 6$ kartonów.\n\nWszerz: $40 : 10 = 4$ kartony.\n\nWzwyż: $40 : 20 = 2$ kartony.\n\nRazem: $6 \\cdot 4 \\cdot 2 = 48$ kartonów.\n\nSoku: $48 \\cdot 2 = 96$ l.\n\nSprawdzenie: objętość pudła $60 \\cdot 40 \\cdot 40 = 96\\,000$ cm$^3$, objętość kartonu $10 \\cdot 10 \\cdot 20 = 2000$ cm$^3$, a $96\\,000 : 2000 = 48$.\n\nOdpowiedź: w pudle zmieści się $48$ kartonów, w których jest $96$ l soku.",
        },
      ],
      generatory: [
        {
          id: "objetosc-prostopadloscianu",
          nazwa: "Objętość bryły",
          opis: "Oblicz objętość prostopadłościanu albo sześcianu, albo brakującą wysokość prostopadłościanu.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const u = r.pick(["cm", "dm", "m"]);
            if (tryb === 0) {
              const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9);
              return {
                tresc: r.chance() || u !== "cm"
                  ? `Prostopadłościan ma wymiary $${a}$ ${u}, $${b}$ ${u} i $${c}$ ${u}. Oblicz jego objętość.`
                  : `Pudełko ma kształt prostopadłościanu: długość $${a}$ ${u}, szerokość $${b}$ ${u}, wysokość $${c}$ ${u}. Jaka jest objętość tego pudełka?`,
                pola: [{ id: "w", typ: "liczba", etykieta: et(u) }],
                odpowiedz: { w: a * b * c },
                wynik: obj(a * b * c, u),
                rozwiazanie: [
                  "Objętość prostopadłościanu to iloczyn trzech wymiarów.",
                  `${rown(`${a} \\cdot ${b} \\cdot ${c}`, a * b * c, u)}.`,
                ],
              };
            }
            if (tryb === 1) {
              const a = r.int(2, 9);
              return {
                tresc: r.chance() || u !== "cm"
                  ? `Sześcian ma krawędź długości $${a}$ ${u}. Oblicz jego objętość.`
                  : `Kostka ma kształt sześcianu o krawędzi $${a}$ ${u}. Jaka jest jej objętość?`,
                pola: [{ id: "w", typ: "liczba", etykieta: et(u) }],
                odpowiedz: { w: a * a * a },
                wynik: obj(a * a * a, u),
                rozwiazanie: [
                  "Sześcian ma trzy równe wymiary, więc mnożymy krawędź przez siebie trzy razy.",
                  `${rown(`${a} \\cdot ${a} \\cdot ${a}`, a * a * a, u)}.`,
                ],
              };
            }
            const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9);
            const V = a * b * c;
            return {
              tresc: `Objętość prostopadłościanu wynosi ${obj(V, u)}. Jego podstawa jest prostokątem o bokach $${a}$ ${u} i $${b}$ ${u}. Ile ${DL[u]} ma wysokość tego prostopadłościanu?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Wysokość (w ${u}) $=$` }],
              odpowiedz: { w: c },
              wynik: `$${c}$ ${u}`,
              rozwiazanie: [
                `Pole podstawy: $${a} \\cdot ${b} = ${a * b}$ ${u}$^2$.`,
                "Objętość to pole podstawy razy wysokość, więc wysokość to objętość podzielona przez pole podstawy.",
                `$${V} : ${a * b} = ${c}$ ${u}.`,
              ],
            };
          },
        },
        {
          id: "akwarium-litry",
          nazwa: "Ile litrów wody",
          opis: "Oblicz, ile litrów wody mieści się w naczyniu w kształcie prostopadłościanu albo ile jest jej przy danym poziomie.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const a = r.int(4, 8), b = r.int(2, 5), c = r.int(3, 5);   // akwarium do ok. 200 l
            if (tryb === 0) {
              const V = a * b * c;
              return {
                tresc: `Akwarium ma kształt prostopadłościanu o wymiarach $${a}$ dm, $${b}$ dm i $${c}$ dm. Ile litrów wody mieści się w nim po brzegi?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pojemność (w l) $=$" }],
                odpowiedz: { w: V },
                wynik: `$${V}$ l`,
                rozwiazanie: [
                  `Objętość: ${rown(`${a} \\cdot ${b} \\cdot ${c}`, V, "dm")}.`,
                  `Jeden decymetr sześcienny to $1$ l, więc akwarium mieści $${V}$ l.`,
                ],
              };
            }
            if (tryb === 1) {
              const h = r.int(1, c - 1);
              const V = a * b * h;
              return {
                tresc: `Podstawa akwarium jest prostokątem o bokach $${a}$ dm i $${b}$ dm, a wysokość akwarium to $${c}$ dm. Wodę wlano do wysokości $${h}$ dm. Ile litrów wody jest w akwarium?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Ilość wody (w l) $=$" }],
                odpowiedz: { w: V },
                wynik: `$${V}$ l`,
                rozwiazanie: [
                  `Woda tworzy prostopadłościan o podstawie $${a}$ dm na $${b}$ dm i wysokości $${h}$ dm.`,
                  `Jej objętość: ${rown(h === 1 ? `${a} \\cdot ${b}` : `${a} \\cdot ${b} \\cdot ${h}`, V, "dm")}.`,
                  `Jeden decymetr sześcienny to $1$ l, więc w akwarium jest $${V}$ l wody.`,
                ],
              };
            }
            const V = a * b * c;
            return {
              tresc: `Zbiornik ma kształt prostopadłościanu o wymiarach $${10 * a}$ cm, $${10 * b}$ cm i $${10 * c}$ cm. Ile litrów wody mieści się w nim po brzegi?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Pojemność (w l) $=$" }],
              odpowiedz: { w: V },
              wynik: `$${V}$ l`,
              rozwiazanie: [
                `Zamieniamy na decymetry ($10$ cm to $1$ dm): $${a}$ dm, $${b}$ dm i $${c}$ dm.`,
                `Objętość: ${rown(`${a} \\cdot ${b} \\cdot ${c}`, V, "dm")}.`,
                `Jeden decymetr sześcienny to $1$ l, więc zbiornik mieści $${V}$ l.`,
              ],
            };
          },
        },
        {
          id: "wysokosc-wody",
          nazwa: "Jak wysoko sięga woda",
          opis: "Do pustego akwarium wlano znaną liczbę litrów wody: oblicz wysokość wody.",
          generuj(r) {
            const a = r.int(3, 8), b = r.int(2, 5), h = r.int(2, 6), c = h + r.int(1, 3);
            const V = a * b * h;
            return {
              tresc: `Dno pustego akwarium jest prostokątem o bokach $${a}$ dm i $${b}$ dm, a wysokość akwarium to $${c}$ dm. Wlano do niego $${V}$ l wody. Ile decymetrów ma wysokość wody w akwarium?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wysokość wody (w dm) $=$" }],
              odpowiedz: { w: h },
              wynik: `$${h}$ dm`,
              rozwiazanie: [
                `Litr to decymetr sześcienny, więc woda ma objętość ${obj(V, "dm")}. Pole dna: $${a} \\cdot ${b} = ${a * b}$ dm$^2$.`,
                `Wysokość wody to objętość podzielona przez pole dna: $${V} : ${a * b} = ${h}$ dm.`,
              ],
            };
          },
        },
        {
          id: "pudlo-pudelka",
          nazwa: "Pudełka w pudle",
          opis: "Ile jednakowych pudełek zmieści się w pudle w kształcie prostopadłościanu, gdy układamy je bez przerw.",
          generuj(r) {
            const [x, y, z] = r.pick([[10, 10, 20], [10, 20, 20], [5, 10, 20], [10, 10, 10], [5, 10, 10], [10, 15, 20]]);
            const p = r.int(2, 6), qq = r.int(2, 5), s = r.int(2, 4);
            const N = p * qq * s;
            return {
              tresc: `Pudło ma wymiary $${p * x}$ cm, $${qq * y}$ cm i $${s * z}$ cm. Układamy w nim bez przerw pudełka o wymiarach $${x}$ cm, $${y}$ cm i $${z}$ cm.${x === y && y === z ? "" : ` Pudełka ustawiamy tak, że wymiary $${x}$ cm, $${y}$ cm i $${z}$ cm leżą wzdłuż wymiarów pudła, w tej samej kolejności.`} Ile pudełek zmieści się w pudle?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba pudełek $=$" }],
              odpowiedz: { w: N },
              wynik: `$${N}$`,
              rozwiazanie: [
                `Wzdłuż pierwszego wymiaru: $${p * x} : ${x} = ${p}$. Wzdłuż drugiego: $${qq * y} : ${y} = ${qq}$. Wzdłuż trzeciego: $${s * z} : ${z} = ${s}$.`,
                `Razem: $${p} \\cdot ${qq} \\cdot ${s} = ${N}$ pudełek.`,
              ],
            };
          },
        },
        {
          id: "objetosc-pokoju",
          nazwa: "Objętość pokoju",
          opis: "Oblicz objętość pokoju o wysokości 2,5 m, gdy znasz długość i szerokość.",
          generuj(r) {
            let a = r.int(3, 8);
            const b = r.int(3, 6);
            if ((a * b) % 2 === 1) a += 1;
            const P = a * b, V = (P * 5) / 2;
            const nazwa = r.pick(["Pokój", "Sypialnia", "Salon"]);
            return {
              tresc: `${nazwa} ma długość $${a}$ m, szerokość $${b}$ m i wysokość $2{,}5$ m. Jaką objętość (w $\\text{m}^3$) ma to pomieszczenie?`,
              pola: [{ id: "w", typ: "liczba", etykieta: et("m") }],
              odpowiedz: { w: V },
              wynik: obj(V, "m"),
              rozwiazanie: [
                `Pole podłogi: $${a} \\cdot ${b} = ${P}$ m$^2$.`,
                `${rown(`${P} \\cdot 2{,}5`, V, "m")}.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4
    {
      id: "siatki-prostopadloscianow",
      nazwa: "Siatki prostopadłościanów",
      sciaga: [
        {
          nazwa: "Co to jest siatka",
          slownie: "Siatka to powierzchnia bryły rozcięta wzdłuż krawędzi i rozłożona na płasko. Gdy ją zegniemy i skleimy, znów powstaje bryła.",
          przyklad: "Rozcięte pudełko po butach rozłożone na stole to siatka prostopadłościanu.",
          uwaga: "Ściany siatki nie mogą na siebie nachodzić, a sklejane boki muszą mieć jednakową długość.",
        },
        {
          nazwa: "Siatka prostopadłościanu",
          slownie: "Siatka prostopadłościanu składa się z $6$ prostokątów. Ściany leżące naprzeciw siebie są takie same, więc są $3$ pary jednakowych prostokątów.",
          przyklad: "Prostopadłościan $5$ cm, $3$ cm i $2$ cm: dwa prostokąty $5$ cm na $3$ cm, dwa $5$ cm na $2$ cm i dwa $3$ cm na $2$ cm.",
          uwaga: "Nie wszystkie $6$ prostokątów są różne. Zawsze są trzy jednakowe pary.",
          rysunek: `<svg viewBox="0 0 300 150"><path class="w" d="M16 58L96 58L96 90L16 90Z"/><path class="w2" d="M96 58L144 58L144 90L96 90Z"/><path class="w" d="M144 58L224 58L224 90L144 90Z"/><path class="w2" d="M224 58L272 58L272 90L224 90Z"/><path class="l" d="M16 10L96 10"/><path class="l" d="M96 10L96 58"/><path class="l" d="M96 58L16 58"/><path class="l" d="M16 58L16 10"/><path class="l" d="M96 58L96 90"/><path class="l" d="M96 90L16 90"/><path class="l" d="M16 90L16 58"/><path class="l" d="M96 58L144 58"/><path class="l" d="M144 58L144 90"/><path class="l" d="M144 90L96 90"/><path class="l" d="M144 58L224 58"/><path class="l" d="M224 58L224 90"/><path class="l" d="M224 90L144 90"/><path class="l" d="M224 58L272 58"/><path class="l" d="M272 58L272 90"/><path class="l" d="M272 90L224 90"/><path class="l" d="M96 90L96 138"/><path class="l" d="M96 138L16 138"/><path class="l" d="M16 138L16 90"/><text class="tm" x="56" y="38" text-anchor="middle">5 × 3</text><text class="tm" x="56" y="78" text-anchor="middle">5 × 2</text><text class="tm" x="120" y="78" text-anchor="middle">3 × 2</text><text class="tm" x="184" y="78" text-anchor="middle">5 × 2</text><text class="tm" x="248" y="78" text-anchor="middle">3 × 2</text><text class="tm" x="56" y="118" text-anchor="middle">5 × 3</text><text class="tm" x="124" y="28" text-anchor="start">Takie samo wypełnienie:</text><text class="tm" x="124" y="41" text-anchor="start">takie same ściany.</text><text class="tm" x="124" y="118" text-anchor="start">Bez wypełnienia:</text><text class="tm" x="124" y="131" text-anchor="start">góra i dół (jedna para).</text></svg>`,
        },
        {
          nazwa: "Siatka sześcianu",
          slownie: "Siatka sześcianu składa się z $6$ jednakowych kwadratów. Sześcian ma $11$ różnych siatek.",
          przyklad: "Cztery kwadraty w jednym rzędzie to ściany boczne. Jeden kwadrat nad rzędem to góra, a jeden pod rzędem to dół.",
          uwaga: "Jeśli oba brakujące kwadraty dokleisz nad rzędem, siatki nie będzie: oba przykryłyby górę, a dołu by zabrakło.",
          rysunek: `<svg viewBox="0 0 300 135"><path class="w" d="M18 36L42 36L42 60L18 60Z"/><path class="w" d="M42 36L66 36L66 60L42 60Z"/><path class="w" d="M66 36L90 36L90 60L66 60Z"/><path class="w" d="M90 36L114 36L114 60L90 60Z"/><path class="w" d="M42 12L66 12L66 36L42 36Z"/><path class="w" d="M90 60L114 60L114 84L90 84Z"/><path class="w" d="M168 36L192 36L192 60L168 60Z"/><path class="w" d="M192 36L216 36L216 60L192 60Z"/><path class="w" d="M216 36L240 36L240 60L216 60Z"/><path class="w" d="M240 36L264 36L264 60L240 60Z"/><path class="w" d="M168 12L192 12L192 36L168 36Z"/><path class="w" d="M192 12L216 12L216 36L192 36Z"/><path class="l" d="M18 36L42 36"/><path class="l" d="M42 36L42 60"/><path class="l" d="M42 60L18 60"/><path class="l" d="M18 60L18 36"/><path class="l" d="M42 36L66 36"/><path class="l" d="M66 36L66 60"/><path class="l" d="M66 60L42 60"/><path class="l" d="M66 36L90 36"/><path class="l" d="M90 36L90 60"/><path class="l" d="M90 60L66 60"/><path class="l" d="M90 36L114 36"/><path class="l" d="M114 36L114 60"/><path class="l" d="M114 60L90 60"/><path class="l" d="M42 12L66 12"/><path class="l" d="M66 12L66 36"/><path class="l" d="M42 36L42 12"/><path class="l" d="M114 60L114 84"/><path class="l" d="M114 84L90 84"/><path class="l" d="M90 84L90 60"/><path class="l" d="M168 36L192 36"/><path class="l" d="M192 36L192 60"/><path class="l" d="M192 60L168 60"/><path class="l" d="M168 60L168 36"/><path class="l" d="M192 36L216 36"/><path class="l" d="M216 36L216 60"/><path class="l" d="M216 60L192 60"/><path class="l" d="M216 36L240 36"/><path class="l" d="M240 36L240 60"/><path class="l" d="M240 60L216 60"/><path class="l" d="M240 36L264 36"/><path class="l" d="M264 36L264 60"/><path class="l" d="M264 60L240 60"/><path class="l" d="M168 12L192 12"/><path class="l" d="M192 12L192 36"/><path class="l" d="M168 36L168 12"/><path class="l" d="M192 12L216 12"/><path class="l" d="M216 12L216 36"/><text class="tm" x="66" y="108" text-anchor="middle">tak – to siatka</text><text class="tm" x="216" y="108" text-anchor="middle">nie – to nie siatka</text></svg>`,
        },
        {
          nazwa: "Ściany naprzeciw siebie",
          slownie: "Po złożeniu siatki ściany leżące naprzeciw siebie nie mają wspólnej krawędzi. W rzędzie czterech kwadratów naprzeciw siebie są kwadraty przez jeden: pierwszy z trzecim i drugi z czwartym. Kwadrat doklejony nad rzędem i kwadrat doklejony pod rzędem to góra i dół, więc też leżą naprzeciw siebie.",
          przyklad: "W rzędzie są kwadraty $1$, $2$, $3$, $4$. Kwadrat $5$ jest nad kwadratem $2$, a kwadrat $6$ pod nim. Naprzeciw siebie leżą: $1$ i $3$, $2$ i $4$, $5$ i $6$.",
          uwaga: "Sąsiednie kwadraty w rzędzie nigdy nie leżą naprzeciw siebie, bo mają wspólną krawędź.",
          rysunek: `<svg viewBox="0 0 300 150"><path class="w" d="M22 52L56 52L56 86L22 86Z"/><path class="w2" d="M56 52L90 52L90 86L56 86Z"/><path class="w" d="M90 52L124 52L124 86L90 86Z"/><path class="w2" d="M124 52L158 52L158 86L124 86Z"/><path class="l" d="M22 52L56 52"/><path class="l" d="M56 52L56 86"/><path class="l" d="M56 86L22 86"/><path class="l" d="M22 86L22 52"/><path class="l" d="M56 52L90 52"/><path class="l" d="M90 52L90 86"/><path class="l" d="M90 86L56 86"/><path class="l" d="M90 52L124 52"/><path class="l" d="M124 52L124 86"/><path class="l" d="M124 86L90 86"/><path class="l" d="M124 52L158 52"/><path class="l" d="M158 52L158 86"/><path class="l" d="M158 86L124 86"/><path class="l" d="M56 18L90 18"/><path class="l" d="M90 18L90 52"/><path class="l" d="M56 52L56 18"/><path class="l" d="M90 86L90 120"/><path class="l" d="M90 120L56 120"/><path class="l" d="M56 120L56 86"/><text class="tm" x="39" y="73" text-anchor="middle">1</text><text class="tm" x="73" y="73" text-anchor="middle">2</text><text class="tm" x="107" y="73" text-anchor="middle">3</text><text class="tm" x="141" y="73" text-anchor="middle">4</text><text class="tm" x="73" y="39" text-anchor="middle">5</text><text class="tm" x="73" y="107" text-anchor="middle">6</text><text class="tm" x="186" y="52" text-anchor="start">Naprzeciw siebie:</text><text class="tm" x="186" y="70" text-anchor="start">1 i 3</text><text class="tm" x="186" y="86" text-anchor="start">2 i 4</text><text class="tm" x="186" y="102" text-anchor="start">5 i 6</text></svg>`,
        },
        {
          nazwa: "Rząd ścian bocznych",
          slownie: "Cztery ściany boczne prostopadłościanu można narysować w jednym rzędzie. Długość rzędu to obwód podstawy, a wysokość rzędu to wysokość prostopadłościanu.",
          tex: "d=2\\cdot(a+b)",
          litery: "$a$, $b$ – boki podstawy, $d$ – długość rzędu ścian bocznych.",
          przyklad: "Podstawa $6$ cm na $4$ cm, wysokość $7$ cm: rząd ma długość $2 \\cdot (6+4) = 20$ cm i wysokość $7$ cm.",
          uwaga: "Do długości rzędu nie dodajemy wysokości prostopadłościanu.",
        },
        {
          nazwa: "Czy to siatka",
          slownie: "Wyobraź sobie zginanie kartki. Każda ściana ma przykleić się do sąsiedniej, żadna nie może wejść na inną i żadnej nie może zabraknąć. Sprawdź też, czy sklejane boki są równe.",
          przyklad: "Sześć kwadratów w jednym rzędzie to nie jest siatka sześcianu: po zagięciu pierwszy kwadrat nałożyłby się na piąty.",
          uwaga: "Sześć ścian to za mało. Liczy się też to, jak są ułożone.",
        },
      ],
      jak: [
        "Policz ściany: siatka prostopadłościanu ma $6$ prostokątów.",
        "Dopasuj ściany w pary: leżące naprzeciw siebie są jednakowe.",
        "Rząd ścian bocznych ma długość równą obwodowi podstawy, a wysokość równą wysokości prostopadłościanu.",
        "Sprawdź, czy sklejane boki mają tę samą długość i czy ściany po zagięciu nie nakładają się na siebie.",
      ],
      zadania: [
        {
          nr: "35",
          tresc: "Z ilu prostokątów składa się siatka prostopadłościanu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$6$", "$8$", "$12$"],
          poprawna: 1,
        },
        {
          nr: "36",
          tresc: "Prostopadłościan ma wymiary $5$ cm, $3$ cm i $2$ cm. Ile ścian tego prostopadłościanu ma wymiary $5$ cm na $3$ cm? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$4$", "$6$", "$2$"],
          poprawna: 3,
        },
        {
          nr: "37",
          tresc: "Siatka sześcianu składa się z kwadratów o boku $4$ cm. Jaka jest objętość sześcianu, który z niej złożono? **Wybierz właściwą odpowiedź.**",
          opcje: ["$64\\ \\text{cm}^3$", "$16\\ \\text{cm}^3$", "$24\\ \\text{cm}^3$", "$12\\ \\text{cm}^3$"],
          poprawna: 0,
        },
        {
          nr: "38",
          tresc: "Rozważ trzy zdania o siatkach. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Siatka sześcianu składa się z $6$ kwadratów.", litery: "PF", poprawna: 0 },
            { tekst: "Siatka prostopadłościanu, który nie jest sześcianem, składa się z $6$ kwadratów.", litery: "PF", poprawna: 1 },
            { tekst: "Sześcian ma więcej niż jedną siatkę.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "39",
          tresc: "Podstawa prostopadłościanu jest prostokątem o bokach $6$ cm i $4$ cm, a wysokość prostopadłościanu ma $7$ cm. W siatce ściany boczne tworzą jeden rząd. Jaką długość ma ten rząd? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$ cm", "$24$ cm", "$20$ cm", "$34$ cm"],
          poprawna: 2,
        },
        {
          nr: "40",
          tresc: "Siatka sześcianu składa się z sześciu kwadratów ponumerowanych od $1$ do $6$. W jednym rzędzie leżą kolejno kwadraty $1$, $2$, $3$ i $4$. Kwadrat $5$ jest doklejony nad kwadratem $2$, a kwadrat $6$ pod kwadratem $2$. Która ściana sześcianu leży naprzeciw ściany $1$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$", "$3$", "$5$", "$6$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "41",
          punkty: 3,
          tresc: "W siatce prostopadłościanu ściany boczne tworzą rząd o długości $28$ cm i wysokości $7$ cm. Jeden bok podstawy ma $9$ cm. Oblicz drugi bok podstawy oraz objętość tego prostopadłościanu. **Zapisz obliczenia.**",
          rozwiazanie: "Długość rzędu to obwód podstawy, więc obwód wynosi $28$ cm.\n\nObwód prostokąta to dwa razy suma sąsiednich boków, więc suma boków podstawy to $28 : 2 = 14$ cm.\n\nDrugi bok: $14 - 9 = 5$ cm.\n\nWysokość prostopadłościanu to wysokość rzędu, czyli $7$ cm. Objętość: $9 \\cdot 5 \\cdot 7 = 315$ cm$^3$.\n\nOdpowiedź: drugi bok podstawy ma $5$ cm, a objętość wynosi $315$ cm$^3$.",
        },
        {
          nr: "42",
          punkty: 2,
          tresc: "Ola narysowała cztery kwadraty w jednym rzędzie. Pozostałe dwa kwadraty dorysowała oba nad tym rzędem: jeden nad pierwszym, a drugi nad drugim kwadratem rzędu. Czy z takiego rysunku można złożyć sześcian? Uzasadnij odpowiedź. **Zapisz uzasadnienie.**",
          rozwiazanie: "Cztery kwadraty w rzędzie po zagięciu tworzą ściany boczne sześcianu.\n\nKwadrat nad pierwszym kwadratem rzędu zagina się i staje się górą sześcianu. Kwadrat nad drugim kwadratem też zagina się do góry, więc przykryje tę samą ścianę.\n\nGóra byłaby wtedy zakryta dwa razy, a dołu by zabrakło.\n\nOdpowiedź: nie, z takiego rysunku nie da się złożyć sześcianu.",
        },
        {
          nr: "43",
          punkty: 3,
          tresc: "Siatka prostopadłościanu składa się z sześciu prostokątów: dwóch o wymiarach $6$ cm na $4$ cm, dwóch o wymiarach $6$ cm na $3$ cm i dwóch o wymiarach $4$ cm na $3$ cm. Jakie wymiary ma ten prostopadłościan? Jaka jest jego objętość? **Zapisz obliczenia.**",
          rozwiazanie: "Ściany leżące naprzeciw siebie są takie same, więc prostokąty tworzą trzy pary.\n\nKażdy wymiar prostopadłościanu pojawia się w dwóch parach: wymiar $6$ cm w parach $6 \\times 4$ i $6 \\times 3$, wymiar $4$ cm w parach $6 \\times 4$ i $4 \\times 3$, wymiar $3$ cm w parach $6 \\times 3$ i $4 \\times 3$.\n\nWymiary prostopadłościanu: $6$ cm, $4$ cm i $3$ cm.\n\nObjętość: $6 \\cdot 4 \\cdot 3 = 72$ cm$^3$.\n\nOdpowiedź: prostopadłościan ma wymiary $6$ cm, $4$ cm i $3$ cm, a jego objętość to $72$ cm$^3$.",
        },
      ],
      generatory: [
        {
          id: "rzad-scian-bocznych",
          nazwa: "Rząd ścian bocznych",
          opis: "Siatka prostopadłościanu lub sześcianu: oblicz długość rzędu ścian bocznych albo brakujący bok podstawy.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const a = r.int(2, 12), b = r.intBez(2, 12, a), c = r.int(2, 12);
              return {
                tresc: `Podstawa prostopadłościanu jest prostokątem o bokach $${a}$ cm i $${b}$ cm, a wysokość prostopadłościanu ma $${c}$ cm. W siatce ściany boczne tworzą jeden rząd. Jaką długość (w cm) ma ten rząd?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość rzędu (w cm) $=$" }],
                odpowiedz: { w: 2 * (a + b) },
                wynik: `$${2 * (a + b)}$ cm`,
                rozwiazanie: [
                  "Długość rzędu ścian bocznych to obwód podstawy.",
                  `$2 \\cdot (${a} + ${b}) = 2 \\cdot ${a + b} = ${2 * (a + b)}$ cm.`,
                ],
              };
            }
            if (tryb === 1) {
              const a = r.int(2, 15);
              return {
                tresc: `Krawędź sześcianu ma $${a}$ cm. W siatce cztery ściany boczne tworzą jeden rząd. Jaką długość (w cm) ma ten rząd?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość rzędu (w cm) $=$" }],
                odpowiedz: { w: 4 * a },
                wynik: `$${4 * a}$ cm`,
                rozwiazanie: [
                  "W rzędzie są cztery kwadraty o boku równym krawędzi sześcianu.",
                  `$4 \\cdot ${a} = ${4 * a}$ cm.`,
                ],
              };
            }
            const a = r.int(2, 12), b = r.intBez(2, 12, a), c = r.int(2, 12);
            const L = 2 * (a + b);
            return {
              tresc: `W siatce prostopadłościanu ściany boczne tworzą rząd o długości $${L}$ cm i wysokości $${c}$ cm. Jeden bok podstawy ma $${a}$ cm. Ile centymetrów ma drugi bok podstawy?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Drugi bok (w cm) $=$" }],
              odpowiedz: { w: b },
              wynik: `$${b}$ cm`,
              rozwiazanie: [
                "Długość rzędu to obwód podstawy, czyli dwa razy suma sąsiednich boków.",
                `Suma boków podstawy: $${L} : 2 = ${a + b}$ cm.`,
                `Drugi bok: $${a + b} - ${a} = ${b}$ cm.`,
              ],
            };
          },
        },
        {
          id: "siatka-sciany",
          nazwa: "Ściany w siatce",
          opis: "Ile ścian prostopadłościanu ma dany kształt i wymiary albo jakie pole ma ściana sześcianu.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const [a, b, c] = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9, 10, 12]).slice(0, 3);
              const [p, s] = r.pick([[a, b], [a, c], [b, c]]);
              return {
                tresc: `Prostopadłościan ma wymiary $${a}$ cm, $${b}$ cm i $${c}$ cm. Ile jego ścian ma kształt prostokąta o wymiarach $${p}$ cm na $${s}$ cm?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba ścian $=$" }],
                odpowiedz: { w: 2 },
                wynik: "$2$",
                rozwiazanie: [
                  "Ściany leżące naprzeciw siebie są takie same, więc ściany tworzą trzy pary.",
                  `Ścian o wymiarach $${p}$ cm na $${s}$ cm jest jedna para, czyli $2$ ściany.`,
                ],
              };
            }
            if (tryb === 1) {
              const a = r.int(2, 12), c = r.intBez(2, 12, a);
              const kw = r.chance();
              return {
                tresc: `Podstawą prostopadłościanu jest kwadrat o boku $${a}$ cm, a wysokość ma $${c}$ cm. Ile ścian tej bryły ma kształt ${kw ? `kwadratu o boku $${a}$ cm` : `prostokąta o wymiarach $${a}$ cm na $${c}$ cm`}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba ścian $=$" }],
                odpowiedz: { w: kw ? 2 : 4 },
                wynik: kw ? "$2$" : "$4$",
                rozwiazanie: kw
                  ? ["Kwadratami są tylko dwie podstawy.", "Ścian o kształcie kwadratu jest $2$."]
                  : ["Podstawy są kwadratami, a cztery ściany boczne są jednakowymi prostokątami.", `Ścian o wymiarach $${a}$ cm na $${c}$ cm jest $4$.`],
              };
            }
            const a = r.int(2, 12);
            return {
              tresc: `Siatka sześcianu składa się z sześciu kwadratów. Krawędź sześcianu ma $${a}$ cm. Jakie pole (w $\\text{cm}^2$) ma jeden z tych kwadratów?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Pole (w $\\text{cm}^2$) $=$" }],
              odpowiedz: { w: a * a },
              wynik: `$${a * a}$ cm$^2$`,
              rozwiazanie: [
                "Sześcian ma wszystkie krawędzie równe, więc każda ściana jest kwadratem o boku równym krawędzi.",
                `$${a} \\cdot ${a} = ${a * a}$ cm$^2$.`,
              ],
            };
          },
        },
        {
          id: "siatka-wymiary",
          nazwa: "Wymiary z siatki",
          opis: "Siatka prostopadłościanu składa się z trzech par prostokątów: odczytaj wymiary prostopadłościanu i oblicz objętość.",
          generuj(r) {
            const [a, b, c] = r.shuffle([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 3).sort((x, y) => y - x);
            const V = a * b * c;
            return {
              tresc: `Siatka prostopadłościanu składa się z trzech par jednakowych prostokątów: dwóch o wymiarach $${a}$ cm na $${b}$ cm, dwóch o wymiarach $${a}$ cm na $${c}$ cm i dwóch o wymiarach $${b}$ cm na $${c}$ cm. Jaką objętość (w $\\text{cm}^3$) ma prostopadłościan, który z niej złożono?`,
              pola: [{ id: "w", typ: "liczba", etykieta: et("cm") }],
              odpowiedz: { w: V },
              wynik: obj(V, "cm"),
              rozwiazanie: [
                `Wymiary prostopadłościanu to $${a}$ cm, $${b}$ cm i $${c}$ cm.`,
                `${rown(`${a} \\cdot ${b} \\cdot ${c}`, V, "cm")}.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5
    {
      id: "siatki-graniastoslupow",
      nazwa: "Siatki graniastosłupów",
      sciaga: [
        {
          nazwa: "Siatka graniastosłupa",
          slownie: "Siatka graniastosłupa to dwie takie same podstawy (wielokąty) i prostokąty, które są ścianami bocznymi. Prostokątów jest tyle, ile boków ma podstawa.",
          przyklad: "Graniastosłup trójkątny: $2$ trójkąty i $3$ prostokąty, razem $5$ figur.",
          uwaga: "Trójkątne ściany boczne ma ostrosłup, a nie graniastosłup.",
        },
        {
          nazwa: "Ile figur w siatce",
          slownie: "Liczba figur w siatce to liczba boków podstawy plus $2$ podstawy.",
          przyklad: "Graniastosłup sześciokątny: $6 + 2 = 8$ figur, czyli $6$ prostokątów i $2$ sześciokąty.",
          uwaga: "Nie licz tylko prostokątów i nie zapomnij o obu podstawach.",
        },
        {
          nazwa: "Rząd ścian bocznych",
          slownie: "Ściany boczne można narysować w jednym rzędzie. Długość rzędu to suma długości wszystkich boków podstawy, czyli obwód podstawy. Wysokość rzędu to wysokość graniastosłupa. Każdy prostokąt ma wymiary: bok podstawy na wysokość.",
          przyklad: "Podstawa: trójkąt o bokach $3$ cm, $4$ cm i $5$ cm, wysokość $6$ cm. Prostokąty: $3$ na $6$, $4$ na $6$ i $5$ na $6$. Rząd ma długość $3 + 4 + 5 = 12$ cm.",
          uwaga: "Wysokość graniastosłupa jest wspólna dla wszystkich ścian bocznych. Do długości rzędu jej nie dodajemy.",
          rysunek: `<svg viewBox="0 0 300 172"><path class="w" d="M58 46L94 46L94 118L58 118Z"/><path class="w" d="M94 46L142 46L142 118L94 118Z"/><path class="w" d="M142 46L202 46L202 118L142 118Z"/><path class="w2" d="M94 46L142 46L94 10Z"/><path class="w2" d="M94 118L142 118L94 154Z"/><path class="l" d="M58 46L94 46"/><path class="l" d="M94 46L94 118"/><path class="l" d="M94 118L58 118"/><path class="l" d="M58 118L58 46"/><path class="l" d="M94 46L142 46"/><path class="l" d="M142 46L142 118"/><path class="l" d="M142 118L94 118"/><path class="l" d="M142 46L202 46"/><path class="l" d="M202 46L202 118"/><path class="l" d="M202 118L142 118"/><path class="l" d="M94 46L94 10"/><path class="l" d="M94 10L142 46"/><path class="l" d="M94 118L94 154"/><path class="l" d="M94 154L142 118"/><text class="tm" x="76" y="86" text-anchor="middle">3 × 6</text><text class="tm" x="118" y="86" text-anchor="middle">4 × 6</text><text class="tm" x="172" y="86" text-anchor="middle">5 × 6</text><text class="ta" x="54" y="86" text-anchor="end">H = 6</text><text class="tm" x="150" y="30" text-anchor="start">podstawa</text><text class="tm" x="150" y="150" text-anchor="start">podstawa</text><text class="tm" x="212" y="80" text-anchor="start">rząd:</text><text class="tm" x="212" y="94" text-anchor="start">3 + 4 + 5</text><text class="tm" x="212" y="108" text-anchor="start">= 12 cm</text></svg>`,
        },
        {
          nazwa: "Bryła z siatki",
          slownie: "Nazwę graniastosłupa podaje podstawa. Dwa trójkąty i trzy prostokąty to graniastosłup trójkątny. Dwa sześciokąty i sześć prostokątów to graniastosłup sześciokątny.",
          przyklad: "Siatka z dwóch pięciokątów i pięciu prostokątów składa się w graniastosłup pięciokątny.",
          uwaga: "Jedna podstawa i trójkątne ściany boczne to ostrosłup, a nie graniastosłup.",
        },
        {
          nazwa: "Krawędzie graniastosłupa",
          slownie: "Krawędzie to boki obu podstaw i krawędzie boczne. Krawędzi bocznych jest tyle, ile boków ma podstawa.",
          przyklad: "Podstawa: trójkąt o wszystkich bokach po $5$ cm, wysokość $8$ cm. Krawędzie podstaw: $2 \\cdot 3 \\cdot 5 = 30$ cm. Krawędzie boczne: $3 \\cdot 8 = 24$ cm. Razem $54$ cm.",
          uwaga: "Nie zapomnij o krawędziach drugiej podstawy.",
        },
      ],
      jak: [
        "Policz boki podstawy.",
        "Liczba figur w siatce to boki podstawy plus $2$.",
        "Prostokątów bocznych jest tyle, ile boków podstawy. Ich długości to boki podstawy, a wspólna wysokość to wysokość graniastosłupa.",
        "Długość rzędu ścian bocznych to suma wszystkich boków podstawy.",
      ],
      zadania: [
        {
          nr: "44",
          tresc: "Siatka składa się z dwóch pięciokątów i pięciu prostokątów. Jaką bryłę można z niej złożyć? **Wybierz właściwą odpowiedź.**",
          opcje: ["graniastosłup siedmiokątny", "ostrosłup pięciokątny", "prostopadłościan", "graniastosłup pięciokątny"],
          poprawna: 3,
        },
        {
          nr: "45",
          tresc: "Z ilu figur składa się siatka graniastosłupa sześciokątnego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$8$", "$6$", "$12$", "$7$"],
          poprawna: 0,
        },
        {
          nr: "46",
          tresc: "Podstawą graniastosłupa jest trójkąt o bokach $3$ cm, $4$ cm i $5$ cm, a wysokość graniastosłupa ma $6$ cm. W siatce ściany boczne tworzą jeden rząd. Jaką długość ma ten rząd? **Wybierz właściwą odpowiedź.**",
          opcje: ["$18$ cm", "$60$ cm", "$12$ cm", "$6$ cm"],
          poprawna: 2,
        },
        {
          nr: "47",
          tresc: "Rozważ trzy zdania o siatkach graniastosłupów. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Siatka graniastosłupa czworokątnego składa się z $6$ figur.", litery: "PF", poprawna: 0 },
            { tekst: "Siatka graniastosłupa ośmiokątnego składa się z $8$ figur.", litery: "PF", poprawna: 1 },
            { tekst: "W siatce graniastosłupa są dwie takie same podstawy.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "48",
          tresc: "Podstawą graniastosłupa jest sześciokąt, który ma wszystkie boki długości $2$ cm, a wysokość graniastosłupa ma $7$ cm. W siatce ściany boczne tworzą jeden rząd. Jakie wymiary ma ten rząd? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$ cm na $7$ cm", "$12$ cm na $7$ cm", "$12$ cm na $2$ cm", "$14$ cm na $12$ cm"],
          poprawna: 1,
        },
        {
          nr: "49",
          tresc: "Podstawą graniastosłupa jest sześciokąt, który ma wszystkie boki równe. W siatce ściany boczne tworzą jeden rząd o długości $30$ cm. Ile centymetrów ma jeden bok podstawy? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5$ cm", "$6$ cm", "$24$ cm", "$180$ cm"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "50",
          punkty: 2,
          tresc: "Podstawą graniastosłupa jest trójkąt o bokach $5$ cm, $5$ cm i $6$ cm, a wysokość graniastosłupa ma $10$ cm. Opisz siatkę tego graniastosłupa: z jakich figur się składa i jakie wymiary mają prostokąty. Ile centymetrów ma rząd ścian bocznych? **Zapisz obliczenia.**",
          rozwiazanie: "Podstawa ma $3$ boki, więc siatka składa się z $2$ trójkątów (podstaw) i $3$ prostokątów (ścian bocznych), razem z $5$ figur.\n\nProstokąty mają wymiary: dwa $5$ cm na $10$ cm i jeden $6$ cm na $10$ cm.\n\nUłożone w jeden rząd tworzą prostokąt o wysokości $10$ cm i długości $5 + 5 + 6 = 16$ cm.\n\nOdpowiedź: siatka składa się z dwóch trójkątów i trzech prostokątów. Rząd ścian bocznych ma $16$ cm długości i $10$ cm wysokości.",
        },
        {
          nr: "51",
          punkty: 3,
          tresc: "Z listewek zrobiono model graniastosłupa pięciokątnego. Podstawą jest pięciokąt, którego wszystkie boki mają po $4$ cm, a krawędź boczna ma $10$ cm. Ile krawędzi ma ten model i ile centymetrów listewek zużyto? **Zapisz obliczenia.**",
          rozwiazanie: "Krawędzi jest: $2 \\cdot 5$ w podstawach i $5$ bocznych, czyli $10 + 5 = 15$.\n\nKrawędzie obu podstaw: $2 \\cdot 5 \\cdot 4 = 40$ cm.\n\nKrawędzie boczne: $5 \\cdot 10 = 50$ cm.\n\nRazem: $40 + 50 = 90$ cm.\n\nOdpowiedź: model ma $15$ krawędzi, a listewek zużyto $90$ cm.",
        },
        {
          nr: "52",
          punkty: 3,
          tresc: "Z listewek zrobiono model graniastosłupa pięciokątnego. Wszystkie boki podstawy są równe. W siatce tego graniastosłupa ściany boczne tworzą rząd o długości $40$ cm i wysokości $12$ cm. Ile centymetrów listewek zużyto na model? **Zapisz obliczenia.**",
          rozwiazanie: "Długość rzędu to obwód podstawy, więc obwód pięciokąta wynosi $40$ cm.\n\nBoki podstawy są równe, więc jeden bok ma $40 : 5 = 8$ cm.\n\nWysokość rzędu to wysokość graniastosłupa, czyli krawędź boczna ma $12$ cm.\n\nKrawędzie obu podstaw: $2 \\cdot 40 = 80$ cm.\n\nKrawędzie boczne: $5 \\cdot 12 = 60$ cm.\n\nRazem: $80 + 60 = 140$ cm.\n\nOdpowiedź: zużyto $140$ cm listewek.",
        },
      ],
      generatory: [
        {
          id: "siatka-liczba-figur",
          nazwa: "Figury w siatce",
          opis: "Siatka graniastosłupa: oblicz, z ilu figur się składa, ile ma prostokątów albo ile boków ma podstawa.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const n = r.int(3, 10);
            if (tryb === 0) {
              return {
                tresc: r.chance()
                  ? `Podstawą graniastosłupa jest wielokąt o $${n}$ bokach. Z ilu figur składa się siatka tego graniastosłupa?`
                  : `Z ilu figur składa się siatka graniastosłupa ${NKD(n)}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba figur $=$" }],
                odpowiedz: { w: n + 2 },
                wynik: `$${n + 2}$`,
                rozwiazanie: [
                  `Prostokątów jest tyle, ile boków ma podstawa, czyli $${n}$.`,
                  `Do tego dwie podstawy: $${n} + 2 = ${n + 2}$.`,
                ],
              };
            }
            if (tryb === 1) {
              return {
                tresc: `Siatka graniastosłupa składa się z ${n + 2} figur. Ile boków ma podstawa tego graniastosłupa?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba boków podstawy $=$" }],
                odpowiedz: { w: n },
                wynik: `$${n}$`,
                rozwiazanie: [
                  "W siatce są dwie podstawy, a pozostałe figury to prostokąty boczne.",
                  `Prostokątów jest $${n + 2} - 2 = ${n}$, a tyle boków ma podstawa.`,
                ],
              };
            }
            return {
              tresc: r.chance()
                ? `Ile prostokątów ma siatka graniastosłupa ${NKD(n)}?`
                : `Podstawą graniastosłupa jest wielokąt o $${n}$ bokach. Ile prostokątów ma siatka tego graniastosłupa?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba prostokątów $=$" }],
              odpowiedz: { w: n },
              wynik: `$${n}$`,
              rozwiazanie: [
                "Prostokątami są ściany boczne. Dwie podstawy to wielokąty, a nie prostokąty.",
                `Ścian bocznych jest tyle, ile boków ma podstawa, czyli $${n}$.`,
              ],
            };
          },
        },
        {
          id: "graniastoslup-rzad",
          nazwa: "Rząd i krawędzie",
          opis: "Graniastosłup: oblicz długość rzędu ścian bocznych w siatce albo sumę długości krawędzi.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const x = r.int(3, 9), y = r.int(3, 9);
              const z = r.int(Math.abs(x - y) + 1, Math.min(x + y - 1, 12));
              const H = r.int(2, 9);
              return {
                tresc: `Podstawą graniastosłupa jest trójkąt o bokach $${x}$ cm, $${y}$ cm i $${z}$ cm, a wysokość graniastosłupa ma $${H}$ cm. W siatce ściany boczne tworzą jeden rząd. Jaką długość (w cm) ma ten rząd?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość rzędu (w cm) $=$" }],
                odpowiedz: { w: x + y + z },
                wynik: `$${x + y + z}$ cm`,
                rozwiazanie: [
                  "Długość rzędu to suma wszystkich boków podstawy.",
                  `$${x} + ${y} + ${z} = ${x + y + z}$ cm.`,
                ],
              };
            }
            if (tryb === 1) {
              const n = r.int(5, 8), a = r.int(2, 6), H = r.int(2, 9);
              return {
                tresc: `Podstawą graniastosłupa jest ${WK[n]}, który ma wszystkie boki długości $${a}$ cm, a wysokość graniastosłupa ma $${H}$ cm. W siatce ściany boczne tworzą jeden rząd. Jaką długość (w cm) ma ten rząd?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość rzędu (w cm) $=$" }],
                odpowiedz: { w: n * a },
                wynik: `$${n * a}$ cm`,
                rozwiazanie: [
                  `Rząd składa się z $${n}$ jednakowych prostokątów, bo podstawa ma $${n}$ boków po $${a}$ cm.`,
                  `$${n} \\cdot ${a} = ${n * a}$ cm.`,
                ],
              };
            }
            const n = r.int(3, 6), a = r.int(2, 6), H = r.int(2, 9);
            return {
              tresc: `Z listewek zrobiono szkielet graniastosłupa. Podstawą jest wielokąt o $${n}$ bokach, z których każdy ma $${a}$ cm, a krawędź boczna ma $${H}$ cm. Ile centymetrów listewek zużyto?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Długość listewek (w cm) $=$" }],
              odpowiedz: { w: 2 * n * a + n * H },
              wynik: `$${2 * n * a + n * H}$ cm`,
              rozwiazanie: [
                `Krawędzie obu podstaw: $2 \\cdot ${n} \\cdot ${a} = ${2 * n * a}$ cm.`,
                `Krawędzie boczne (jest ich $${n}$): $${n} \\cdot ${H} = ${n * H}$ cm.`,
                `Razem: $${2 * n * a} + ${n * H} = ${2 * n * a + n * H}$ cm.`,
              ],
            };
          },
        },
        {
          id: "graniastoslup-bok-rzedu",
          nazwa: "Bok podstawy z rzędu",
          opis: "Rząd ścian bocznych ma znaną długość, a podstawa ma równe boki: oblicz długość jednego boku podstawy.",
          generuj(r) {
            const n = r.pick([3, 5, 6, 7, 8]), a = r.int(2, 9), H = r.int(2, 9);
            const d = n * a;
            return {
              tresc: `Podstawą graniastosłupa jest ${n === 3 ? "trójkąt" : WK[n]} o wszystkich bokach równych, a wysokość graniastosłupa ma $${H}$ cm. W siatce ściany boczne tworzą jeden rząd o długości $${d}$ cm. Ile centymetrów ma jeden bok podstawy?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Bok podstawy (w cm) $=$" }],
              odpowiedz: { w: a },
              wynik: `$${a}$ cm`,
              rozwiazanie: [
                `Długość rzędu to obwód podstawy, a podstawa ma ${odmT(n, "bok", "boki", "boków")} tej samej długości.`,
                `$${d} : ${n} = ${a}$ cm.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
