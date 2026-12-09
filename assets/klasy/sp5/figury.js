// Klasa 5 (szkoła podstawowa) · rozdział II „Figury geometryczne” – Matematyka z kluczem 5 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
// --- Pomocnicze (tylko dla tego pliku)

/** Miara kąta w LaTeX: st(35) = "35^\circ". */
const st = (n) => `${n}^\\circ`;

/** Lista po polsku: "$A$, $B$ i $C$". */
const lista = (a) => (a.length === 1 ? a[0] : `${a.slice(0, -1).join(", ")} i ${a[a.length - 1]}`);

/** Litery na nazwy punktów i wierzchołków. */
const LITERY = [["A", "B", "C", "D", "E", "F", "G"], ["K", "L", "M", "N", "P", "R", "S"], ["P", "Q", "R", "S", "T", "U", "W"], ["M", "N", "O", "P", "Q", "R", "S"]];
const TROJKI = [["A", "B", "C"], ["K", "L", "M"], ["P", "Q", "R"]];

/** Rodzaje kątów według miary. */
const RODZAJE = ["ostry", "prosty", "rozwarty", "półpełny", "pełny"];

/** Rodzina czworokątów: kto jest czyim szczególnym przypadkiem. */
const FIG = ["kwadrat", "prostokąt", "romb", "równoległobok", "trapez", "czworokąt"];
const NAR = { kwadrat: "kwadratem", prostokąt: "prostokątem", romb: "rombem", równoległobok: "równoległobokiem", trapez: "trapezem", czworokąt: "czworokątem" };
const JEST = { kwadrat: ["prostokąt", "romb"], prostokąt: ["równoległobok"], romb: ["równoległobok"], równoległobok: ["trapez"], trapez: ["czworokąt"], czworokąt: [] };
const CECHA = {
  kwadrat: "ma wszystkie boki równe i wszystkie kąty proste",
  prostokąt: "ma wszystkie kąty proste",
  romb: "ma wszystkie boki równe",
  równoległobok: "ma dwie pary boków równoległych",
  trapez: "ma co najmniej jedną parę boków równoległych",
};

/** Najkrótsza droga „jest szczególnym przypadkiem” od x do y albo null. */
function sciezka(x, y) {
  const kolejka = [[x]];
  while (kolejka.length) {
    const p = kolejka.shift();
    const ost = p[p.length - 1];
    if (ost === y) return p;
    for (const n of JEST[ost]) if (!p.includes(n)) kolejka.push([...p, n]);
  }
  return null;
}

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 1
    {
      id: "proste-polproste",
      nazwa: "Płaszczyzna, proste i półproste",
      sciaga: [
        {
          nazwa: "Płaszczyzna i punkty",
          slownie: "Płaszczyzna jest płaska i nie ma brzegów, jak ogromna kartka. Punkty zaznaczamy kropkami i oznaczamy wielkimi literami. Przez dwa różne punkty przechodzi dokładnie jedna prosta.",
          przyklad: "Blat stołu to kawałek płaszczyzny. Przez punkty $A$ i $B$ możesz poprowadzić tylko jedną prostą – prostą $AB$.",
          uwaga: "Przez jeden punkt można poprowadzić mnóstwo prostych, ale przez dwa różne punkty – tylko jedną.",
        },
        {
          nazwa: "Prosta, półprosta, odcinek",
          slownie: "Prosta nie ma początku ani końca. Półprosta ma początek, ale nie ma końca. Odcinek ma początek i koniec, więc możemy zmierzyć jego długość.",
          przyklad: "Promień latarki to półprosta: zaczyna się w żarówce i biegnie w jedną stronę. Linia między dwoma słupkami bramki to odcinek.",
          uwaga: "Długość mierzymy tylko dla odcinka. Prostej i półprostej nie da się zmierzyć, bo się nie kończą.",
        },
        {
          nazwa: "Proste równoległe i prostopadłe",
          slownie: "Proste równoległe nigdy się nie spotykają, jak szyny kolejowe. Proste prostopadłe przecinają się pod kątem prostym, jak sąsiednie krawędzie kartki.",
          tex: "a\\parallel b\\qquad k\\perp l",
          rysunek: `<svg viewBox="0 0 300 148"><path class="l" d="M16.3 62.5L133.7 37.5"/><path class="l" d="M16.3 110.5L133.7 85.5"/><text class="t" x="143" y="44" text-anchor="start">a</text><text class="t" x="143" y="92" text-anchor="start">b</text><path class="l" d="M177.9 92L272.1 48"/><path class="l" d="M247 117.1L203 22.9"/><path class="l" d="M234.1 65.8L229.8 56.7L220.8 60.9"/><text class="t" x="283.2" y="43.8" text-anchor="middle">k</text><text class="t" x="190.8" y="17.8" text-anchor="middle">l</text><text class="tm" x="75" y="138" text-anchor="middle">równoległe: a ∥ b</text><text class="tm" x="225" y="138" text-anchor="middle">prostopadłe: k ⊥ l</text></svg>`,
          litery: "$a\\parallel b$ – proste $a$ i $b$ są równoległe, $k\\perp l$ – proste $k$ i $l$ są prostopadłe.",
          przyklad: "Przeciwległe krawędzie kartki leżą na prostych równoległych, a sąsiednie – na prostych prostopadłych.",
          uwaga: "Proste prostopadłe nie muszą być poziome i pionowe. Ważne jest tylko to, że przecinają się pod kątem prostym.",
        },
        {
          nazwa: "Dwie proste prostopadłe do trzeciej",
          slownie: "Dwie proste prostopadłe do tej samej prostej są równoległe.",
          tex: "a\\perp c,\\ b\\perp c\\qquad\\Rightarrow\\qquad a\\parallel b",
          litery: "$a$, $b$, $c$ – proste leżące na jednej płaszczyźnie (na kartce).",
          przyklad: "Lewa i prawa krawędź kartki są prostopadłe do dolnej krawędzi, więc są równoległe do siebie.",
        },
        {
          nazwa: "Prosta prostopadła do dwóch równoległych",
          slownie: "Prosta prostopadła do jednej z dwóch prostych równoległych jest prostopadła także do drugiej.",
          tex: "a\\parallel b,\\ c\\perp a\\qquad\\Rightarrow\\qquad c\\perp b",
          litery: "$a$, $b$, $c$ – proste leżące na jednej płaszczyźnie (na kartce).",
          przyklad: "Górna i dolna krawędź kartki są równoległe. Lewa krawędź jest prostopadła do górnej, więc jest też prostopadła do dolnej.",
        },
        {
          nazwa: "Odległość punktu od prostej",
          slownie: "Odległość punktu od prostej to długość najkrótszego odcinka, który łączy ten punkt z prostą. Taki odcinek jest prostopadły do prostej. Dwie proste równoległe są od siebie w każdym miejscu tak samo daleko – to długość odcinka prostopadłego do obu prostych.",
          tex: "d=|PH|\\qquad PH\\perp k",
          rysunek: `<svg viewBox="0 0 300 146"><path class="l" d="M30 118L270 118"/><path class="l" d="M30 42L270 42"/><path class="p" d="M130 42L200 118"/><path class="a" d="M130 42L130 118"/><path class="l" d="M139 118L139 109L130 109"/><circle class="k" cx="130" cy="42" r="3.2"/><circle class="k" cx="130" cy="118" r="3.2"/><text class="t" x="130" y="30" text-anchor="middle">P</text><text class="t" x="130" y="136" text-anchor="middle">H</text><text class="ta" x="118" y="84" text-anchor="end">d</text><text class="t" x="262" y="34" text-anchor="middle">l</text><text class="t" x="262" y="110" text-anchor="middle">k</text></svg>`,
          litery: "$P$ – punkt, $k$ – prosta, $H$ – punkt na prostej $k$, w którym kończy się odcinek prostopadły z punktu $P$, $d$ – odległość punktu $P$ od prostej $k$. Prosta $l$ jest równoległa do $k$ i przechodzi przez $P$.",
          przyklad: "Szyny na torze kolejowym są równoległe i leżą od siebie w odległości około $1{,}4$ m – w każdym miejscu tak samo. Punkt $P$ leży na prostej $l$, a prosta $l$ jest o $4$ cm od prostej $k$. Odcinek $PH$ ma wtedy $4$ cm, więc punkt $P$ jest o $4$ cm od prostej $k$.",
          uwaga: "Odległość mierzymy prostopadle (np. ekierką), a nie po skosie. Odcinek skośny jest zawsze dłuższy od prostopadłego. Jeśli punkt leży na prostej, jego odległość od niej to $0$.",
        },
      ],
      jak: [
        "Przy punktach na prostej wypisuj odcinki po kolei: najpierw wszystkie od pierwszego punktu, potem od drugiego i tak dalej.",
        "Odległość punktu od prostej mierz prostopadle do prostej: to długość odcinka, który z prostą tworzy kąt prosty.",
        "Długość odcinka złożonego z dwóch mniejszych odcinków obliczysz, dodając ich długości.",
        "Przy prostych sprawdź, czy się spotkają: jeśli nie – są równoległe, jeśli spotkają się pod kątem prostym – są prostopadłe.",
        "Przy trzech prostych rozpisz po kolei, która z którą jest równoległa albo prostopadła.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Długość którego z tych elementów można zmierzyć linijką? **Wybierz właściwą odpowiedź.**",
          opcje: ["prostej", "półprostej", "odcinka", "żadnego z nich"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Ile prostych można poprowadzić przez dwa różne punkty $A$ i $B$? **Wybierz właściwą odpowiedź.**",
          opcje: ["dokładnie dwie", "nieskończenie wiele", "żadnej", "dokładnie jedną"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Proste $a$ i $b$ są prostopadłe do prostej $c$, a prosta $d$ jest równoległa do prostej $c$. Wszystkie leżą na jednej kartce. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Proste $a$ i $b$ są równoległe.", litery: "PF", poprawna: 0 },
            { tekst: "Proste $a$ i $b$ są prostopadłe.", litery: "PF", poprawna: 1 },
            { tekst: "Prosta $d$ jest prostopadła do prostej $a$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "4",
          tresc: "Punkty $K$, $L$ i $M$ leżą na jednej prostej w tej kolejności (punkt $L$ jest między $K$ i $M$). Która z półprostych na pewno nie zawiera punktu $M$? **Wybierz właściwą odpowiedź.**",
          opcje: ["półprosta $KL$", "półprosta $LK$", "półprosta $KM$", "półprosta $LM$"],
          poprawna: 1,
        },
        {
          nr: "5",
          tresc: "Dwie proste leżą na jednej kartce i nie mają ani jednego wspólnego punktu, nawet gdy przedłużymy je w obie strony. Jak są położone? **Wybierz właściwą odpowiedź.**",
          opcje: ["są prostopadłe", "przecinają się pod kątem ostrym", "są równoległe", "leżą jedna na drugiej"],
          poprawna: 2,
        },
        {
          nr: "6",
          tresc: "Punkt $P$ leży poza prostą $k$. Z punktu $P$ poprowadzono kilka odcinków do prostej $k$. Który z nich jest najkrótszy? **Wybierz właściwą odpowiedź.**",
          opcje: ["ten, który tworzy z prostą $k$ kąt ostry", "ten, który tworzy z prostą $k$ kąt rozwarty", "ten, który jest prostopadły do prostej $k$", "wszystkie mają tę samą długość"],
          poprawna: 2,
        },
        {
          nr: "7",
          tresc: "Proste $k$ i $l$ są równoległe i leżą od siebie w odległości $6$ cm. Punkt $A$ leży na prostej $k$. Jaką odległość ma punkt $A$ od prostej $l$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$ cm", "$3$ cm", "$12$ cm", "więcej niż $6$ cm, ale nie wiadomo ile"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "8",
          punkty: 2,
          tresc: "Na prostej leżą po kolei punkty $A$, $B$, $C$ i $D$. Wypisz wszystkie odcinki, których końcami są te punkty, i podaj, ile ich jest. **Zapisz obliczenia.**",
          rozwiazanie: "Odcinki zaczynające się w punkcie $A$: $AB$, $AC$, $AD$ – to $3$ odcinki.\n\nOdcinki zaczynające się w punkcie $B$ (bez $AB$, który już mamy): $BC$, $BD$ – to $2$ odcinki.\n\nZaczynający się w punkcie $C$ (nowy): $CD$ – to $1$ odcinek.\n\nRazem: $3 + 2 + 1 = 6$.\n\nOdpowiedź: jest $6$ odcinków: $AB$, $AC$, $AD$, $BC$, $BD$, $CD$.",
        },
        {
          nr: "9",
          punkty: 2,
          tresc: "Proste $a$ i $b$ są równoległe. Prosta $c$ jest prostopadła do prostej $a$, a prosta $d$ jest prostopadła do prostej $b$. Jak położone są względem siebie proste $c$ i $d$? **Uzasadnij odpowiedź.**",
          rozwiazanie: "Prosta $c$ jest prostopadła do $a$, a $a \\parallel b$, więc $c$ jest prostopadła także do $b$.\n\nProsta $d$ też jest prostopadła do $b$.\n\nProste $c$ i $d$ są więc obie prostopadłe do tej samej prostej $b$, a takie proste są równoległe.\n\nOdpowiedź: proste $c$ i $d$ są równoległe.",
        },
        {
          nr: "10",
          punkty: 2,
          tresc: "W prostokącie $ABCD$ bok $AB$ ma $9$ cm, a bok $BC$ ma $4$ cm. Podaj odległość punktu $A$ od prostej $BC$, odległość punktu $D$ od prostej $AB$ oraz odległość między prostymi $AB$ i $CD$. **Uzasadnij odpowiedzi.**",
          rozwiazanie: "W prostokącie wszystkie kąty są proste, więc sąsiednie boki są prostopadłe.\n\nBok $AB$ jest prostopadły do prostej $BC$, więc odległość punktu $A$ od prostej $BC$ to długość tego boku: $|AB| = 9$ cm.\n\nBok $AD$ jest prostopadły do prostej $AB$, więc odległość punktu $D$ od prostej $AB$ to $|AD|$. Przeciwległe boki prostokąta są równe, więc $|AD| = |BC| = 4$ cm.\n\nProste $AB$ i $CD$ są równoległe, a bok $AD$ jest prostopadły do obu, więc odległość między nimi to $|AD| = 4$ cm.\n\nOdpowiedź: $9$ cm, $4$ cm i $4$ cm.",
        },
      ],
      generatory: [
        {
          id: "proste-liczba-odcinkow",
          nazwa: "Liczba odcinków",
          opis: "Na prostej leży kilka punktów. Ile jest odcinków o końcach w tych punktach?",
          generuj(r) {
            const n = r.int(3, 7);
            const lit = r.pick(LITERY).slice(0, n);
            const pary = [];
            for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pary.push(`$${lit[i]}${lit[j]}$`);
            const w = (n * (n - 1)) / 2;
            const skladniki = [];
            for (let k = n - 1; k >= 1; k--) skladniki.push(k);
            const pkt = lista(lit.map((l) => `$${l}$`));
            const tresc = r.chance()
              ? `Na prostej zaznaczono po kolei punkty ${pkt}. Ile jest odcinków, których końcami są dwa z tych punktów?`
              : `Na prostej ${n <= 4 ? "leżą" : "leży"} ${n} ${n <= 4 ? "punkty" : "punktów"}: ${pkt}. Ile odcinków można narysować, wybierając za ich końce dwa z tych punktów?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba odcinków $=$" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [
                `Wypisujemy odcinki: ${pary.join(", ")}.`,
                `Liczymy odcinki zaczynające się w kolejnych punktach: $${skladniki.join(" + ")} = ${w}$.`,
              ],
            };
          },
        },
        {
          id: "proste-dlugosc-odcinka",
          nazwa: "Długość odcinka",
          opis: "Trzy punkty leżą na prostej. Znasz długości dwóch odcinków – oblicz trzeci.",
          generuj(r) {
            const [A, B, C] = r.pick(TROJKI);
            const x = r.int(2, 15);   // |AB|
            const y = r.int(2, 15);   // |BC|
            const s = x + y;          // |AC|
            const wariant = r.int(0, 2);
            const wstep = `Punkty $${A}$, $${B}$ i $${C}$ leżą na jednej prostej w tej kolejności (punkt $${B}$ jest między $${A}$ i $${C}$).`;
            let zna, pyta, w, rozw;
            if (wariant === 0) {
              zna = `$|${A}${B}| = ${x}$ cm i $|${B}${C}| = ${y}$ cm`;
              pyta = `$${A}${C}$`;
              w = s;
              rozw = [`Odcinek $${A}${C}$ składa się z odcinków $${A}${B}$ i $${B}${C}$.`, `Dodajemy długości: $${x} + ${y} = ${s}$ cm.`];
            } else if (wariant === 1) {
              zna = `$|${A}${C}| = ${s}$ cm i $|${A}${B}| = ${x}$ cm`;
              pyta = `$${B}${C}$`;
              w = y;
              rozw = [`Odcinek $${A}${C}$ składa się z odcinków $${A}${B}$ i $${B}${C}$.`, `Od długości całego odcinka odejmujemy długość znanej części: $${s} - ${x} = ${y}$ cm.`];
            } else {
              zna = `$|${A}${C}| = ${s}$ cm i $|${B}${C}| = ${y}$ cm`;
              pyta = `$${A}${B}$`;
              w = x;
              rozw = [`Odcinek $${A}${C}$ składa się z odcinków $${A}${B}$ i $${B}${C}$.`, `Od długości całego odcinka odejmujemy długość znanej części: $${s} - ${y} = ${x}$ cm.`];
            }
            return {
              tresc: `${wstep} Wiadomo, że ${zna}. Jaką długość ma odcinek ${pyta}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Długość odcinka ${pyta} (w cm) $=$` }],
              odpowiedz: { w },
              wynik: `$${w}$ cm`,
              rozwiazanie: rozw,
            };
          },
        },
        {
          id: "proste-odleglosc",
          nazwa: "Odległość punktu od prostej",
          opis: "W prostokącie podaj odległość punktu od prostej albo odległość między dwiema prostymi równoległymi.",
          generuj(r) {
            const [A, B, C, D] = r.pick([["A", "B", "C", "D"], ["K", "L", "M", "N"], ["P", "Q", "R", "S"]]);
            const a = r.int(3, 15);                // |AB| = |CD|
            const b = r.intBez(3, 15, a);          // |BC| = |DA|
            const odl = (p, prosta, bok, kat, w) => ({
              pyt: `odległość punktu $${p}$ od prostej $${prosta}$`,
              w,
              rozw: [
                `W prostokącie wszystkie kąty są proste. Kąt przy wierzchołku $${kat}$ jest prosty, więc bok $${bok}$ jest prostopadły do prostej $${prosta}$.`,
                `Odległość punktu $${p}$ od prostej $${prosta}$ to długość tego boku: $|${bok}| = ${w}$ cm.`,
              ],
            });
            const miedzy = (p1, p2, bok, w) => ({
              pyt: `odległość między prostymi $${p1}$ i $${p2}$`,
              w,
              rozw: [
                `Proste $${p1}$ i $${p2}$ są równoległe (to proste, na których leżą przeciwległe boki prostokąta).`,
                `Bok $${bok}$ jest prostopadły do obu prostych, więc odległość między nimi to $|${bok}| = ${w}$ cm.`,
              ],
            });
            const wariant = r.pick([
              odl(A, `${B}${C}`, `${A}${B}`, B, a),
              odl(D, `${A}${B}`, `${D}${A}`, A, b),
              odl(A, `${C}${D}`, `${A}${D}`, D, b),
              odl(B, `${C}${D}`, `${B}${C}`, C, b),
              odl(C, `${A}${B}`, `${C}${B}`, B, b),
              miedzy(`${A}${B}`, `${C}${D}`, `${A}${D}`, b),
              miedzy(`${B}${C}`, `${D}${A}`, `${A}${B}`, a),
            ]);
            return {
              tresc: `Prostokąt $${A}${B}${C}${D}$ ma boki $|${A}${B}| = ${a}$ cm i $|${B}${C}| = ${b}$ cm. Jaka jest ${wariant.pyt}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Odległość (w cm) $=$" }],
              odpowiedz: { w: wariant.w },
              wynik: `$${wariant.w}$ cm`,
              rozwiazanie: wariant.rozw,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 2
    {
      id: "katy-rodzaje",
      nazwa: "Kąty. Rodzaje kątów",
      sciaga: [
        {
          nazwa: "Co to jest kąt",
          slownie: "Kąt tworzą dwie półproste o wspólnym początku. Wspólny początek to wierzchołek kąta, a półproste to jego ramiona. Wielkość kąta zależy od tego, jak mocno rozchylone są ramiona.",
          przyklad: "Rozchylone nożyczki tworzą kąt: wierzchołkiem jest śruba, a ramionami – ostrza. Im szerzej je otworzysz, tym większy kąt.",
          uwaga: "Wielkość kąta nie zależy od długości ramion. Kąt narysowany długimi ramionami nie jest przez to większy.",
        },
        {
          nazwa: "Jak nazywamy kąt",
          slownie: "Kąt zapisujemy trzema literami. Litera wierzchołka stoi w środku. Czytamy: „kąt $ABC$” albo „kąt przy wierzchołku $B$”. Kąt można też oznaczyć małą grecką literą, np. $\\alpha$.",
          tex: "\\sphericalangle ABC",
          rysunek: `<svg viewBox="0 0 300 148"><path class="l" d="M60 112L250 112"/><path class="l" d="M60 112L140.3 16.2"/><path class="a" d="M92 112A32 32 0 0 0 80.6 87.5"/><text class="ta" x="101.7" y="97.6" text-anchor="middle">α</text><circle class="k" cx="250" cy="112" r="3.2"/><circle class="k" cx="140.3" cy="16.2" r="3.2"/><circle class="k" cx="60" cy="112" r="3.2"/><text class="t" x="250" y="130" text-anchor="middle">A</text><text class="t" x="150.3" y="12.2" text-anchor="middle">C</text><text class="t" x="48" y="110" text-anchor="middle">B</text><text class="tm" x="60" y="140" text-anchor="middle">wierzchołek</text><text class="tm" x="160" y="102" text-anchor="middle">ramię</text><text class="tm" x="118" y="80" text-anchor="start">ramię</text></svg>`,
          litery: "$B$ – wierzchołek kąta, $A$ i $C$ – punkty leżące na jego ramionach.",
          przyklad: "W kącie $\\sphericalangle KLM$ wierzchołkiem jest punkt $L$, a ramiona biegną w stronę punktów $K$ i $M$.",
          uwaga: "Litera wierzchołka zawsze stoi w środku. Zapisy $\\sphericalangle ABC$ i $\\sphericalangle BAC$ oznaczają dwa różne kąty.",
        },
        {
          nazwa: "Kąt wypukły i wklęsły",
          slownie: "Dwie półproste o wspólnym początku dzielą płaszczyznę na dwa kąty. Mniejszy z nich (do $180^\\circ$) to kąt wypukły, a większy (od $180^\\circ$ do $360^\\circ$) – kąt wklęsły. Razem dają kąt pełny.",
          tex: "\\text{wypukły}+\\text{wklęsły}=360^\\circ",
          przyklad: "Ramiona tworzą kąt wypukły $100^\\circ$. Kąt wklęsły o tych samych ramionach ma $360^\\circ - 100^\\circ = 260^\\circ$.",
          uwaga: "Kąt wklęsły ma zawsze więcej niż $180^\\circ$. Gdy mówimy po prostu „kąt”, zwykle chodzi o kąt wypukły.",
        },
        {
          nazwa: "Rodzaje kątów",
          slownie: "Kąt zerowy ma $0^\\circ$ (ramiona leżą jedno na drugim). Ostry jest mniejszy od prostego, a rozwarty – większy od prostego, ale mniejszy od półpełnego. Kąt prosty ma $90^\\circ$, półpełny $180^\\circ$, a pełny $360^\\circ$.",
          tex: "\\text{zerowy}=0^\\circ\\qquad0^\\circ<\\text{ostry}<90^\\circ\\qquad\\text{prosty}=90^\\circ\\qquad90^\\circ<\\text{rozwarty}<180^\\circ\\qquad\\text{półpełny}=180^\\circ\\qquad\\text{pełny}=360^\\circ",
          rysunek: `<svg viewBox="0 0 340 130"><path class="l" d="M20 78L48 78"/><path class="l" d="M20 78L38 56.6"/><path class="a" d="M33 78A13 13 0 0 0 28.4 68"/><path class="l" d="M88 78L116 78"/><path class="l" d="M88 78L88 50"/><path class="l" d="M98 78L98 68L88 68"/><path class="l" d="M165 78L193 78"/><path class="l" d="M165 78L147 56.6"/><path class="a" d="M178 78A13 13 0 0 0 156.6 68"/><path class="l" d="M210 78L266 78"/><path class="a" d="M251 78A13 13 0 0 0 225 78"/><circle class="k" cx="238" cy="78" r="2.6"/><path class="l" d="M299 78L327 78"/><circle class="a" cx="299" cy="78" r="13"/><circle class="k" cx="299" cy="78" r="2.6"/><text class="t" x="34" y="108" text-anchor="middle">ostry</text><text class="tm" x="34" y="123" text-anchor="middle">&lt; 90°</text><text class="t" x="102" y="108" text-anchor="middle">prosty</text><text class="tm" x="102" y="123" text-anchor="middle">= 90°</text><text class="t" x="170" y="108" text-anchor="middle">rozwarty</text><text class="tm" x="170" y="123" text-anchor="middle">90°–180°</text><text class="t" x="238" y="108" text-anchor="middle">półpełny</text><text class="tm" x="238" y="123" text-anchor="middle">= 180°</text><text class="t" x="306" y="108" text-anchor="middle">pełny</text><text class="tm" x="306" y="123" text-anchor="middle">= 360°</text></svg>`,
          przyklad: "Kąt $45^\\circ$ jest ostry, $90^\\circ$ – prosty, $120^\\circ$ – rozwarty, $180^\\circ$ – półpełny, a $360^\\circ$ – pełny.",
          uwaga: "Kąt $90^\\circ$ nie jest ani ostry, ani rozwarty. Kąt $180^\\circ$ nie jest rozwarty, bo rozwarty ma mniej niż $180^\\circ$.",
        },
        {
          nazwa: "Kąty wokół nas",
          slownie: "Kąty widać wszędzie: w rogu kartki, w otwartych drzwiach, we wskazówkach zegara. Róg kartki to kąt prosty, a dwa kąty proste razem tworzą półpełny.",
          przyklad: "Wskazówki zegara o 3:00 tworzą kąt prosty, a o 6:00 – półpełny (leżą na jednej prostej). Pizza pokrojona na $8$ równych kawałków: czubek kawałka to kąt $360^\\circ : 8 = 45^\\circ$, czyli ostry.",
          uwaga: "Wskazówki o 6:00 tworzą kąt półpełny, a nie rozwarty. Leżą na jednej prostej, a rozwarty ma mniej niż $180^\\circ$.",
        },
        {
          nazwa: "Porównywanie kątów",
          slownie: "Kąty porównujemy po ich miarach w stopniach. Im szerzej rozchylone ramiona, tym większa miara i większy kąt.",
          przyklad: "Kąt $85^\\circ$ jest większy od kąta $58^\\circ$, bo $85 > 58$. Kąt $85^\\circ$ jest ostry, a $120^\\circ$ rozwarty, więc kąt rozwarty jest większy od ostrego.",
          uwaga: "Dłuższe ramiona nie oznaczają większego kąta. Porównuj miary, a nie długości narysowanych ramion.",
        },
      ],
      jak: [
        "Ustal miarę kąta w stopniach.",
        "Porównaj ją z $90^\\circ$ i $180^\\circ$: mniej niż $90^\\circ$ – kąt ostry, dokładnie $90^\\circ$ – prosty, między $90^\\circ$ a $180^\\circ$ – rozwarty.",
        "Dokładnie $180^\\circ$ to kąt półpełny, $360^\\circ$ – pełny, a kąt o mierze większej niż $180^\\circ$ i mniejszej niż $360^\\circ$ jest wklęsły.",
        "Przy nazwie kąta wypisz litery: ta w środku to wierzchołek.",
      ],
      zadania: [
        {
          nr: "11",
          tresc: "Który punkt jest wierzchołkiem kąta $\\sphericalangle PQR$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$P$", "$Q$", "$R$", "każdy z trzech punktów"],
          poprawna: 1,
        },
        {
          nr: "12",
          tresc: "Który z kątów jest rozwarty? **Wybierz właściwą odpowiedź.**",
          opcje: ["$35^\\circ$", "$180^\\circ$", "$140^\\circ$", "$90^\\circ$"],
          poprawna: 2,
        },
        {
          nr: "13",
          tresc: "Ile kątów prostych mieści się w kącie pełnym? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$3$", "$2$", "$4$"],
          poprawna: 3,
        },
        {
          nr: "14",
          tresc: "Jakiego rodzaju kąt tworzą wskazówki zegara o godzinie 3:00? **Wybierz właściwą odpowiedź.**",
          opcje: ["prosty", "ostry", "rozwarty", "półpełny"],
          poprawna: 0,
        },
        {
          nr: "15",
          tresc: "Dane są cztery kąty o miarach $35^\\circ$, $90^\\circ$, $175^\\circ$ i $180^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Kąt $90^\\circ$ jest ostry.", litery: "PF", poprawna: 1 },
            { tekst: "Kąt $175^\\circ$ jest rozwarty.", litery: "PF", poprawna: 0 },
            { tekst: "Kąt $180^\\circ$ jest rozwarty.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "16",
          tresc: "Dwie półproste o wspólnym początku tworzą kąt wypukły o mierze $110^\\circ$. Ile stopni ma kąt wklęsły utworzony przez te same półproste? **Wybierz właściwą odpowiedź.**",
          opcje: ["$70^\\circ$", "$250^\\circ$", "$110^\\circ$", "$290^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "17",
          tresc: "Który z kątów jest wklęsły? **Wybierz właściwą odpowiedź.**",
          opcje: ["$200^\\circ$", "$150^\\circ$", "$90^\\circ$", "$180^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "18",
          tresc: "Ala narysowała kąt o ramionach długości $10$ cm i mierze $40^\\circ$, a Olek – kąt o ramionach długości $4$ cm i mierze $65^\\circ$. Który kąt jest większy? **Wybierz właściwą odpowiedź.**",
          opcje: ["oba kąty są równe", "kąt Ali, bo ma dłuższe ramiona", "nie można ich porównać", "kąt Olka, bo ma większą miarę"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "19",
          punkty: 2,
          tresc: "Pizzę pokrojono na $8$ równych kawałków. Ile stopni ma kąt przy czubku jednego kawałka? Jakiego rodzaju jest ten kąt? Ile takich kątów składa się na kąt półpełny? **Zapisz obliczenia.**",
          rozwiazanie: "Cała pizza to kąt pełny, czyli $360^\\circ$.\n\nKąt przy czubku jednego kawałka: $360^\\circ : 8 = 45^\\circ$.\n\nKąt $45^\\circ$ jest mniejszy od $90^\\circ$, więc jest ostry.\n\nKąt półpełny ma $180^\\circ$, a $180 : 45 = 4$, więc składają się na niego $4$ takie kąty (połowa pizzy).\n\nOdpowiedź: kąt przy czubku ma $45^\\circ$, jest ostry, a na kąt półpełny składają się $4$ takie kąty.",
        },
        {
          nr: "20",
          punkty: 2,
          tresc: "Dwie półproste o wspólnym początku tworzą kąt wypukły. Oblicz miarę kąta wklęsłego utworzonego przez te same półproste, gdy kąt wypukły ma: a) $90^\\circ$, b) $135^\\circ$, c) $45^\\circ$. Napisz też, jakiego rodzaju jest kąt wypukły w każdym przypadku. **Zapisz obliczenia.**",
          rozwiazanie: "Kąt wypukły i kąt wklęsły o tych samych ramionach dają razem kąt pełny, czyli $360^\\circ$.\n\na) $360^\\circ - 90^\\circ = 270^\\circ$. Kąt $90^\\circ$ jest prosty.\n\nb) $360^\\circ - 135^\\circ = 225^\\circ$. Kąt $135^\\circ$ jest rozwarty.\n\nc) $360^\\circ - 45^\\circ = 315^\\circ$. Kąt $45^\\circ$ jest ostry.\n\nOdpowiedź: kąty wklęsłe mają $270^\\circ$, $225^\\circ$ i $315^\\circ$, a kąty wypukłe są kolejno: prosty, rozwarty, ostry.",
        },
      ],
      generatory: [
        {
          id: "proste-rodzaj-kata",
          nazwa: "Jaki to kąt?",
          opis: "Na podstawie miary w stopniach wskaż, czy kąt jest ostry, prosty, rozwarty, półpełny czy pełny.",
          generuj(r) {
            const k = r.int(1, 10);
            let m, i;
            if (k <= 3 || k === 10) { m = 5 * r.int(1, 17); i = 0; }
            else if (k === 4) { m = 90; i = 1; }
            else if (k <= 7) { m = 5 * r.int(19, 35); i = 2; }
            else if (k === 8) { m = 180; i = 3; }
            else { m = 360; i = 4; }
            const [A, B, C] = r.pick(TROJKI);
            const opis = [
              `$${st(m)}$ jest mniejsze niż $${st(90)}$, więc kąt jest ostry.`,
              `Kąt $${st(m)}$ ma dokładnie tyle, co kąt prosty, więc jest prosty.`,
              `$${st(m)}$ jest większe niż $${st(90)}$, ale mniejsze niż $${st(180)}$, więc kąt jest rozwarty.`,
              `Kąt $${st(m)}$ to pół obrotu, więc jest półpełny.`,
              `$${st(m)}$ to cały obrót, czyli $${st(360)}$, więc kąt jest pełny.`,
            ][i];
            return {
              tresc: `Kąt $\\sphericalangle ${A}${B}${C}$ ma miarę $${st(m)}$. Jakiego rodzaju jest ten kąt?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Rodzaj kąta", opcje: RODZAJE }],
              odpowiedz: { w: i },
              wynik: `$${st(m)}$ – kąt ${RODZAJE[i]}`,
              rozwiazanie: [
                `Porównujemy miarę kąta z $${st(90)}$, $${st(180)}$ i $${st(360)}$.`,
                opis,
              ],
            };
          },
        },
        {
          id: "katy-wklesly",
          nazwa: "Kąt wklęsły",
          opis: "Znasz kąt wypukły – oblicz kąt wklęsły o tych samych ramionach.",
          generuj(r) {
            const m = 5 * r.int(4, 35);
            const w = 360 - m;
            const [A, B, C] = r.pick(TROJKI);
            const tresc = r.chance()
              ? `Dwie półproste o wspólnym początku tworzą kąt wypukły o mierze $${st(m)}$. Ile stopni ma kąt wklęsły utworzony przez te same półproste?`
              : `Kąt wypukły $\\sphericalangle ${A}${B}${C}$ ma miarę $${st(m)}$. Ile stopni ma kąt wklęsły o tych samych ramionach?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Kąt wklęsły (w stopniach) $=$" }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: [
                `Kąt wypukły i kąt wklęsły o tych samych ramionach dają razem kąt pełny, czyli $${st(360)}$.`,
                `Odejmujemy miarę kąta wypukłego: $360 - ${m} = ${w}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: "katy-przylegle-wierzcholkowe",
      nazwa: "Kąty przyległe i wierzchołkowe",
      sciaga: [
        {
          nazwa: "Kąty przyległe",
          slownie: "Dwa kąty są przyległe, gdy mają wspólny wierzchołek i jedno wspólne ramię, a ich pozostałe ramiona leżą na jednej prostej. Razem dają kąt półpełny, czyli $180^\\circ$.",
          tex: "\\alpha+\\beta=180^\\circ",
          rysunek: `<svg viewBox="0 0 300 134"><path class="l" d="M20 94L280 94"/><path class="l" d="M140 94L173.8 21.5"/><path class="a" d="M164 94A24 24 0 0 0 150.1 72.2"/><path class="l" d="M150.1 72.2A24 24 0 0 0 116 94"/><text class="ta" x="175.7" y="77.5" text-anchor="middle">β</text><text class="t" x="115.4" y="63.6" text-anchor="middle">α</text><circle class="k" cx="140" cy="94" r="3.2"/><text class="tm" x="150" y="126" text-anchor="middle">α + β = 180°</text></svg>`,
          litery: "$\\alpha$, $\\beta$ – miary kątów przyległych.",
          przyklad: "Kąt ma $70^\\circ$, więc kąt do niego przyległy ma $180^\\circ - 70^\\circ = 110^\\circ$.",
          uwaga: "Kąty przyległe dają razem $180^\\circ$, a nie $90^\\circ$. Do $90^\\circ$ uzupełniamy kąt do kąta prostego – to nie to samo.",
        },
        {
          nazwa: "Jak poznać kąty przyległe",
          slownie: "Sprawdź trzy rzeczy: czy kąty mają wspólny wierzchołek, czy mają wspólne ramię i czy pozostałe ich ramiona leżą na jednej prostej.",
          przyklad: "Punkt $O$ leży na prostej $AB$ między $A$ i $B$, a półprosta $OC$ biegnie poza tę prostą. Kąty $\\sphericalangle AOC$ i $\\sphericalangle COB$ są przyległe.",
          uwaga: "Samo wspólne ramię nie wystarczy. Pozostałe ramiona muszą leżeć na jednej prostej, bo inaczej kąty nie dadzą razem $180^\\circ$.",
        },
        {
          nazwa: "Kąty wierzchołkowe",
          slownie: "Dwie przecinające się proste tworzą cztery kąty. Kąty leżące naprzeciw siebie, czyli takie, które mają wspólny tylko wierzchołek, to kąty wierzchołkowe. Mają równe miary.",
          tex: "\\alpha=\\gamma",
          litery: "$\\alpha$, $\\gamma$ – miary kątów wierzchołkowych (leżących naprzeciw siebie).",
          przyklad: "Jeśli jeden z kątów ma $70^\\circ$, to kąt leżący naprzeciw niego też ma $70^\\circ$.",
          uwaga: "Kąty wierzchołkowe są równe, a nie dają razem $180^\\circ$. To kąty sąsiednie (przyległe) dają razem $180^\\circ$.",
        },
        {
          nazwa: "Dlaczego są równe",
          slownie: "Kąt i kąt do niego wierzchołkowy mają ten sam kąt przyległy. Skoro odejmujemy od $180^\\circ$ tę samą liczbę, to wychodzą równe miary.",
          przyklad: "Kąt przyległy do obu ma $110^\\circ$. Każdy z kątów wierzchołkowych ma więc $180^\\circ - 110^\\circ = 70^\\circ$.",
        },
        {
          nazwa: "Cztery kąty przy prostych",
          slownie: "Dwie przecinające się proste tworzą cztery kąty: dwa jednakowe leżą naprzeciw siebie, a dwa pozostałe też są jednakowe. Każdy z kątów razem z sąsiadem daje $180^\\circ$, a wszystkie cztery – $360^\\circ$.",
          tex: "70^\\circ+110^\\circ+70^\\circ+110^\\circ=360^\\circ",
          rysunek: `<svg viewBox="0 0 300 160"><path class="w" d="M150 80L202.6 60.8A56 56 0 0 0 150 24Z"/><path class="w2" d="M150 80L150 24A56 56 0 0 0 97.4 99.2Z"/><path class="w" d="M150 80L97.4 99.2A56 56 0 0 0 150 136Z"/><path class="w2" d="M150 80L150 136A56 56 0 0 0 202.6 60.8Z"/><path class="l" d="M32.5 122.8L267.5 37.2"/><path class="l" d="M150 150L150 10"/><path class="a" d="M202.6 60.8A56 56 0 0 0 150 24"/><text class="ta" x="170.6" y="55.5" text-anchor="middle">70°</text><path class="l" d="M150 24A56 56 0 0 0 97.4 99.2"/><text class="t" x="120.5" y="64.4" text-anchor="middle">110°</text><path class="a" d="M97.4 99.2A56 56 0 0 0 150 136"/><text class="ta" x="129.4" y="114.5" text-anchor="middle">70°</text><path class="l" d="M150 136A56 56 0 0 0 202.6 60.8"/><text class="t" x="179.5" y="105.6" text-anchor="middle">110°</text><circle class="k" cx="150" cy="80" r="3.2"/></svg>`,
          przyklad: "Jeden kąt ma $70^\\circ$. Kąt naprzeciw ma $70^\\circ$, a dwa sąsiednie mają po $180^\\circ - 70^\\circ = 110^\\circ$.",
          uwaga: "Jeśli jeden z czterech kątów jest prosty, to wszystkie cztery są proste.",
        },
      ],
      jak: [
        "Zapisz miarę kąta, który znasz.",
        "Kąt przyległy (sąsiad na prostej) ma miarę $180^\\circ$ minus miara znanego kąta.",
        "Kąt wierzchołkowy (leżący naprzeciw) ma taką samą miarę jak znany kąt.",
        "Sprawdź wynik: cztery kąty przy dwóch prostych dają razem $360^\\circ$.",
      ],
      zadania: [
        {
          nr: "21",
          tresc: "Kąt ma miarę $65^\\circ$. Jaką miarę ma kąt przyległy do niego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$25^\\circ$", "$115^\\circ$", "$295^\\circ$", "$65^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "22",
          tresc: "Dwie proste przecinają się i tworzą cztery kąty. Jeden z nich ma $40^\\circ$. Jaką miarę ma kąt wierzchołkowy do niego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$140^\\circ$", "$50^\\circ$", "$320^\\circ$", "$40^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "23",
          tresc: "Dwa kąty przyległe mają taką samą miarę. Ile stopni ma każdy z nich? **Wybierz właściwą odpowiedź.**",
          opcje: ["$90^\\circ$", "$45^\\circ$", "$180^\\circ$", "$60^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "24",
          tresc: "Kąt $\\alpha$ jest ostry. Jakiego rodzaju jest kąt przyległy do kąta $\\alpha$? **Wybierz właściwą odpowiedź.**",
          opcje: ["ostry", "półpełny", "rozwarty", "prosty"],
          poprawna: 2,
        },
        {
          nr: "25",
          tresc: "Które dwie miary mogą być miarami kątów przyległych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$60^\\circ$ i $30^\\circ$", "$100^\\circ$ i $90^\\circ$", "$110^\\circ$ i $80^\\circ$", "$75^\\circ$ i $105^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "26",
          tresc: "Dwie proste przecinają się w punkcie $O$ i tworzą cztery kąty. Jeden z nich ma $120^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wszystkie cztery kąty dają razem $180^\\circ$.", litery: "PF", poprawna: 1 },
            { tekst: "Kąt wierzchołkowy do tego kąta ma $120^\\circ$.", litery: "PF", poprawna: 0 },
            { tekst: "Każdy z dwóch sąsiednich kątów ma $60^\\circ$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "27",
          tresc: "Ile par kątów wierzchołkowych tworzą dwie przecinające się proste? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$4$", "$2$", "$6$"],
          poprawna: 2,
        },
        {
          nr: "28",
          tresc: "Dwie proste przecinają się. Dwa kąty wierzchołkowe mają razem $100^\\circ$. Ile stopni ma każdy z dwóch pozostałych kątów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$50^\\circ$", "$130^\\circ$", "$80^\\circ$", "$100^\\circ$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "29",
          punkty: 2,
          tresc: "Proste $k$ i $l$ przecinają się w punkcie $O$. Punkty $A$ i $B$ leżą na prostej $k$ po obu stronach punktu $O$, a punkty $C$ i $D$ leżą na prostej $l$ po obu stronach punktu $O$. Kąt $\\sphericalangle AOC$ ma $55^\\circ$. Oblicz miary kątów $\\sphericalangle COB$, $\\sphericalangle BOD$ i $\\sphericalangle DOA$. **Zapisz obliczenia.**",
          rozwiazanie: "Kąty $\\sphericalangle AOC$ i $\\sphericalangle COB$ są przyległe (punkty $A$, $O$, $B$ leżą na jednej prostej), więc $\\sphericalangle COB = 180^\\circ - 55^\\circ = 125^\\circ$.\n\nKąt $\\sphericalangle BOD$ leży naprzeciw kąta $\\sphericalangle AOC$, czyli jest do niego wierzchołkowy, więc $\\sphericalangle BOD = 55^\\circ$.\n\nKąt $\\sphericalangle DOA$ leży naprzeciw kąta $\\sphericalangle COB$, więc $\\sphericalangle DOA = 125^\\circ$.\n\nSprawdzenie: $55^\\circ + 125^\\circ + 55^\\circ + 125^\\circ = 360^\\circ$.\n\nOdpowiedź: $\\sphericalangle COB = 125^\\circ$, $\\sphericalangle BOD = 55^\\circ$, $\\sphericalangle DOA = 125^\\circ$.",
        },
        {
          nr: "30",
          punkty: 3,
          tresc: "Punkt $O$ leży na prostej $AB$ między punktami $A$ i $B$. Półprosta $OC$ nie leży na tej prostej. Kąt $\\sphericalangle AOC$ jest o $40^\\circ$ większy od kąta $\\sphericalangle COB$. Oblicz miary obu kątów. **Zapisz obliczenia.**",
          rozwiazanie: "Kąty $\\sphericalangle AOC$ i $\\sphericalangle COB$ są przyległe, więc razem mają $180^\\circ$.\n\nGdyby większy kąt był o $40^\\circ$ mniejszy, oba kąty byłyby równe i miałyby razem $180^\\circ - 40^\\circ = 140^\\circ$.\n\nMniejszy kąt: $140^\\circ : 2 = 70^\\circ$. Większy: $70^\\circ + 40^\\circ = 110^\\circ$.\n\nSprawdzenie: $110^\\circ + 70^\\circ = 180^\\circ$ i $110^\\circ - 70^\\circ = 40^\\circ$.\n\nOdpowiedź: $\\sphericalangle COB = 70^\\circ$, $\\sphericalangle AOC = 110^\\circ$.",
        },
      ],
      generatory: [
        {
          id: "katy-przylegly",
          nazwa: "Kąt przyległy",
          opis: "Znasz miarę kąta – oblicz kąt do niego przyległy.",
          generuj(r) {
            const m = 5 * r.int(1, 35);
            const w = 180 - m;
            const [A, B, C] = r.pick(TROJKI);
            const tresc = r.chance()
              ? `Kąty $\\alpha$ i $\\beta$ są przyległe. Kąt $\\alpha$ ma miarę $${st(m)}$. Ile stopni ma kąt $\\beta$?`
              : `Punkt $O$ leży na prostej $${A}${B}$ między punktami $${A}$ i $${B}$, a półprosta $O${C}$ nie leży na tej prostej. Kąt $\\sphericalangle ${A}O${C}$ ma miarę $${st(m)}$. Ile stopni ma kąt $\\sphericalangle ${C}O${B}$?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Kąt przyległy (w stopniach) $=$" }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: [
                `Kąty przyległe dają razem kąt półpełny, czyli $${st(180)}$.`,
                `Odejmujemy znaną miarę: $180 - ${m} = ${w}$.`,
              ],
            };
          },
        },
        {
          id: "katy-przeciecie",
          nazwa: "Cztery kąty przy prostych",
          opis: "Dwie proste się przecinają. Znasz jeden z czterech kątów – oblicz pozostałe trzy.",
          generuj(r) {
            const [A, B, C, D] = r.pick([["A", "B", "C", "D"], ["K", "L", "M", "N"], ["P", "Q", "R", "S"]]);
            const kat = [`${A}O${C}`, `${C}O${B}`, `${B}O${D}`, `${D}O${A}`];   // kolejno dookoła punktu O
            const g = r.int(0, 3);
            const m = 5 * r.intBez(4, 32, 18);
            const mia = (i) => ((i - g + 4) % 4 === 2 ? m : 180 - m);
            const inne = [1, 2, 3].map((d) => (g + d) % 4);
            const odpowiedz = {};
            for (const i of inne) odpowiedz[`k${i}`] = mia(i);
            const opisKroku = (i) => {
              const d = (i - g + 4) % 4;
              return d === 2
                ? `Kąt $\\sphericalangle ${kat[i]}$ leży naprzeciw kąta $\\sphericalangle ${kat[g]}$ (kąty wierzchołkowe), więc ma $${st(m)}$.`
                : `Kąt $\\sphericalangle ${kat[i]}$ jest przyległy do kąta $\\sphericalangle ${kat[g]}$, więc ma $180 - ${m} = ${180 - m}$ stopni.`;
            };
            return {
              tresc: `Proste $${A}${B}$ i $${C}${D}$ przecinają się w punkcie $O$, który leży między $${A}$ i $${B}$ oraz między $${C}$ i $${D}$. Kąt $\\sphericalangle ${kat[g]}$ ma miarę $${st(m)}$. Oblicz pozostałe trzy kąty przy punkcie $O$.`,
              pola: inne.map((i) => ({ id: `k${i}`, typ: "liczba", etykieta: `Kąt $\\sphericalangle ${kat[i]}$ (w stopniach) $=$` })),
              odpowiedz,
              wynik: inne.map((i) => `$${st(mia(i))}$`).join(", "),
              rozwiazanie: [
                "Kąty przyległe dają razem $180^\\circ$, a kąty wierzchołkowe są równe.",
                ...inne.map(opisKroku),
                `Sprawdzenie: cztery kąty dają razem $2 \\cdot ${m} + 2 \\cdot ${180 - m} = 360$ stopni.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3
    {
      id: "mierzenie-katow",
      nazwa: "Mierzenie kątów",
      sciaga: [
        {
          nazwa: "Kątomierz",
          slownie: "Kąty mierzymy kątomierzem, czyli półkolem z liczbami od $0$ do $180$. Miarę podajemy w stopniach. Środek kątomierza kładziemy na wierzchołku, a jedno ramię kąta na zerze skali. Drugie ramię pokazuje miarę kąta.",
          rysunek: `<svg viewBox="0 0 300 198"><path class="l" d="M24 150A126 126 0 0 1 276 150Z"/><path class="os" d="M276 150L267 150"/><path class="os" d="M274.1 128.1L269.2 129"/><path class="os" d="M268.4 106.9L263.7 108.6"/><path class="os" d="M259.1 87L251.3 91.5"/><path class="os" d="M246.5 69L242.7 72.2"/><path class="os" d="M231 53.5L227.8 57.3"/><path class="os" d="M213 40.9L208.5 48.7"/><path class="os" d="M193.1 31.6L191.4 36.3"/><path class="os" d="M171.9 25.9L171 30.8"/><path class="os" d="M150 24L150 33"/><path class="os" d="M128.1 25.9L129 30.8"/><path class="os" d="M106.9 31.6L108.6 36.3"/><path class="os" d="M87 40.9L91.5 48.7"/><path class="os" d="M69 53.5L72.2 57.3"/><path class="os" d="M53.5 69L57.3 72.2"/><path class="os" d="M40.9 87L48.7 91.5"/><path class="os" d="M31.6 106.9L36.3 108.6"/><path class="os" d="M25.9 128.1L30.8 129"/><path class="os" d="M24 150L33 150"/><text class="ta" x="241.8" y="102" text-anchor="middle">30</text><text class="tm" x="219.3" y="114" text-anchor="middle">150</text><text class="ta" x="203" y="63.2" text-anchor="middle">60</text><text class="tm" x="190" y="84.7" text-anchor="middle">120</text><text class="ta" x="150" y="49" text-anchor="middle">90</text><text class="tm" x="150" y="74" text-anchor="middle">90</text><text class="ta" x="97" y="63.2" text-anchor="middle">120</text><text class="tm" x="110" y="84.7" text-anchor="middle">60</text><text class="ta" x="58.2" y="102" text-anchor="middle">150</text><text class="tm" x="80.7" y="114" text-anchor="middle">30</text><text class="ta" x="263" y="145" text-anchor="middle">0</text><text class="tm" x="234" y="145" text-anchor="middle">180</text><text class="ta" x="44" y="145" text-anchor="middle">180</text><text class="tm" x="70" y="145" text-anchor="middle">0</text><path class="a" d="M150 150L288 150"/><path class="a" d="M150 150L241.3 41.2"/><circle class="k" cx="150" cy="150" r="3"/><path class="a" d="M180 150A30 30 0 0 0 169.3 127"/><text class="ta" x="191.7" y="135.1" text-anchor="middle">50°</text><text class="tm" x="150" y="172" text-anchor="middle">przy tej kresce stoją liczby 50 i 130</text><text class="tm" x="150" y="189" text-anchor="middle">zero zewnętrznej skali leży na ramieniu: 50°</text></svg>`,
          przyklad: "Jedno ramię kąta leży na zerze zewnętrznej skali, a drugie przechodzi przez kreskę, przy której stoją liczby $50$ i $130$. Kąt jest ostry, więc ma $50^\\circ$.",
          uwaga: "Kątomierz ma dwie skale, więc przy każdej kresce są dwie liczby (razem dają $180$). Czytaj tę skalę, która ma zero na ramieniu. Sprawdź jeszcze: kąt ostry ma mniej niż $90^\\circ$, a rozwarty więcej.",
        },
        {
          nazwa: "Rysowanie kąta o danej mierze",
          slownie: "Narysuj jedno ramię i zaznacz wierzchołek. Połóż środek kątomierza na wierzchołku, a zero skali na ramieniu. Postaw kropkę przy żądanej liczbie – na skali, która zaczyna się od zera na ramieniu. Poprowadź drugie ramię przez wierzchołek i kropkę.",
          przyklad: "Kąt $65^\\circ$: kropkę stawiasz przy liczbie $65$ na skali, która ma zero na narysowanym ramieniu. Kąt $65^\\circ$ jest ostry, więc ma wyglądać na węższy niż róg kartki.",
          uwaga: "Jeśli wyszedł kąt rozwarty zamiast ostrego, to kropka stoi na złej skali.",
        },
        {
          nazwa: "Ile brakuje do $90^\\circ$ i $180^\\circ$",
          slownie: "Dwa kąty tworzą razem kąt prosty, gdy ich miary dają $90^\\circ$, a razem kąt półpełny, gdy dają $180^\\circ$. Brakującą miarę liczymy odejmowaniem.",
          tex: "90^\\circ-\\alpha\\qquad180^\\circ-\\alpha",
          litery: "$\\alpha$ – miara kąta, który już znamy.",
          przyklad: "Do kąta prostego kątowi $35^\\circ$ brakuje $90^\\circ - 35^\\circ = 55^\\circ$, a do półpełnego $180^\\circ - 35^\\circ = 145^\\circ$.",
          uwaga: "Najpierw sprawdź, czy chodzi o kąt prosty ($90^\\circ$), czy o półpełny ($180^\\circ$).",
        },
        {
          nazwa: "Dodawanie miar kątów",
          slownie: "Gdy ramię dzieli kąt na dwa mniejsze kąty, miara dużego kąta jest sumą miar tych mniejszych.",
          tex: "\\sphericalangle AOC=\\sphericalangle AOB+\\sphericalangle BOC",
          litery: "$O$ – wierzchołek, ramię $OB$ leży wewnątrz kąta $\\sphericalangle AOC$.",
          przyklad: "Jeśli $\\sphericalangle AOB = 25^\\circ$ i $\\sphericalangle BOC = 40^\\circ$, to $\\sphericalangle AOC = 25^\\circ + 40^\\circ = 65^\\circ$.",
        },
        {
          nazwa: "Kąt na zegarze",
          slownie: "Tarcza zegara to kąt pełny, czyli $360^\\circ$, podzielony na $12$ równych części. Między sąsiednimi godzinami jest więc $30^\\circ$.",
          tex: "360^\\circ:12=30^\\circ",
          przyklad: "O godzinie 4:00 między wskazówkami są $4$ godziny, czyli kąt $4\\cdot 30^\\circ = 120^\\circ$.",
          uwaga: "Liczymy krótszą drogę, czyli najwyżej $6$ godzin. O godzinie 8:00 mniejszy kąt to $4\\cdot 30^\\circ = 120^\\circ$, a nie $8\\cdot 30^\\circ$.",
        },
      ],
      jak: [
        "Zdecyduj, czy kąt trzeba zmierzyć kątomierzem, czy można go obliczyć.",
        "Gdy dwa kąty tworzą razem kąt prosty, odejmij znaną miarę od $90^\\circ$, a gdy półpełny – od $180^\\circ$.",
        "Przy kątomierzu czytaj skalę, która ma zero na ramieniu kąta, i sprawdź, czy wynik pasuje do kąta ostrego albo rozwartego.",
        "Gdy kąt jest podzielony na części, dodaj miary części.",
        "Na zegarze policz, ile godzin dzieli wskazówki (najwyżej $6$), i pomnóż przez $30^\\circ$.",
      ],
      zadania: [
        {
          nr: "31",
          tresc: "Kąt ostry ma miarę $27^\\circ$. Ile stopni brakuje mu do kąta prostego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$53^\\circ$", "$63^\\circ$", "$73^\\circ$", "$153^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "32",
          tresc: "Kąt ma miarę $65^\\circ$. Ile stopni brakuje mu do kąta półpełnego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$115^\\circ$", "$25^\\circ$", "$125^\\circ$", "$295^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "33",
          tresc: "Jaką miarę ma mniejszy z kątów między wskazówkami zegara o godzinie 8:00? **Wybierz właściwą odpowiedź.**",
          opcje: ["$80^\\circ$", "$240^\\circ$", "$120^\\circ$", "$150^\\circ$"],
          poprawna: 2,
        },
        {
          nr: "34",
          tresc: "Ramię $OB$ leży wewnątrz kąta $\\sphericalangle AOC$. Wiadomo, że $\\sphericalangle AOB = 48^\\circ$ i $\\sphericalangle BOC = 32^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Kąt $\\sphericalangle AOC$ ma $80^\\circ$.", litery: "PF", poprawna: 0 },
            { tekst: "Kąt $\\sphericalangle AOC$ ma $16^\\circ$.", litery: "PF", poprawna: 1 },
            { tekst: "Kąt $\\sphericalangle AOC$ jest rozwarty.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "35",
          tresc: "Dwa kąty tworzą razem kąt półpełny. Jeden z nich jest trzy razy większy od drugiego. Ile stopni ma mniejszy z tych kątów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$60^\\circ$", "$90^\\circ$", "$135^\\circ$", "$45^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "36",
          tresc: "Jedno ramię kąta leży na zerze kątomierza. Drugie ramię przechodzi przez kreskę, przy której stoją liczby $40$ i $140$. Kąt jest ostry. Ile stopni ma ten kąt? **Wybierz właściwą odpowiedź.**",
          opcje: ["$40^\\circ$", "$140^\\circ$", "$50^\\circ$", "$180^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "37",
          tresc: "Jedno ramię kąta leży na zerze kątomierza. Drugie ramię przechodzi przez kreskę, przy której stoją liczby $70$ i $110$. Kąt jest rozwarty. Ile stopni ma ten kąt? **Wybierz właściwą odpowiedź.**",
          opcje: ["$70^\\circ$", "$20^\\circ$", "$110^\\circ$", "$180^\\circ$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "38",
          punkty: 2,
          tresc: "Wskazówka minutowa zegara w ciągu godziny obraca się o kąt pełny. O ile stopni obróci się w ciągu $20$ minut, a o ile w ciągu $5$ minut? **Zapisz obliczenia.**",
          rozwiazanie: "Godzina ma $60$ minut, a kąt pełny to $360^\\circ$.\n\nW ciągu $1$ minuty wskazówka obraca się o $360^\\circ : 60 = 6^\\circ$.\n\nW ciągu $20$ minut: $20 \\cdot 6^\\circ = 120^\\circ$.\n\nW ciągu $5$ minut: $5 \\cdot 6^\\circ = 30^\\circ$.\n\nOdpowiedź: w ciągu $20$ minut o $120^\\circ$, a w ciągu $5$ minut o $30^\\circ$.",
        },
      ],
      generatory: [
        {
          id: "mierzenie-dopelnienie",
          nazwa: "Ile brakuje do kąta",
          opis: "Oblicz, ile stopni brakuje kątowi do kąta prostego albo do półpełnego.",
          generuj(r) {
            const prosty = r.chance();
            const pelny = prosty ? 90 : 180;
            const m = prosty ? r.int(5, 85) : r.int(10, 170);
            const w = pelny - m;
            const nazwa = prosty ? "prosty" : "półpełny";
            const tresc = r.chance()
              ? `Kąt $\\alpha$ ma miarę $${st(m)}$. Ile stopni ma kąt, który razem z kątem $\\alpha$ tworzy kąt ${nazwa}?`
              : `Dwa kąty tworzą razem kąt ${nazwa}. Jeden z nich ma $${st(m)}$. Ile stopni ma drugi?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Szukany kąt (w stopniach) $=$" }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: [
                `Kąt ${nazwa} ma $${st(pelny)}$.`,
                `Odejmujemy znaną miarę: $${pelny} - ${m} = ${w}$.`,
              ],
            };
          },
        },
        {
          id: "mierzenie-zegar",
          nazwa: "Kąt na zegarze",
          opis: "Oblicz mniejszy kąt między wskazówkami zegara o pełnej godzinie.",
          generuj(r) {
            let g;
            do { g = r.int(1, 23); } while (g % 6 === 0);   // bez 6:00 (kąt półpełny, oba kąty równe), 12:00 i 18:00
            const h = g % 12;
            const k = Math.min(h, 12 - h);
            const w = k * 30;
            const tresc = r.chance()
              ? `Jaką miarę ma mniejszy z kątów między wskazówkami zegara o godzinie ${g}:00?`
              : `Zegar pokazuje dokładnie godzinę ${g}:00. Ile stopni ma mniejszy kąt między wskazówką godzinową i minutową?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Kąt (w stopniach) $=$" }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: [
                `Cała tarcza to $${st(360)}$, więc między sąsiednimi godzinami jest $360 : 12 = 30$ stopni.`,
                h > 6
                  ? `Minutowa wskazówka wskazuje $12$, godzinowa $${h}$. Krótsza droga między nimi to $12 - ${h} = ${k}$ godz.`
                  : `Minutowa wskazówka wskazuje $12$, godzinowa $${h}$. Dzieli je $${k}$ godz.`,
                k === 1 ? `Jedna godzina to $${st(30)}$, więc kąt ma $${st(w)}$.` : `$${k} \\cdot 30 = ${w}$, czyli $${st(w)}$.`,
              ],
            };
          },
        },
        {
          id: "mierzenie-katomierz",
          nazwa: "Odczyt z kątomierza",
          opis: "Przy kresce kątomierza stoją dwie liczby. Wybierz właściwą skalę i podaj miarę kąta.",
          generuj(r) {
            const m = 5 * r.intBez(2, 34, 18);   // 10°–170°, bez 90°
            const ostry = m < 90;
            const x = Math.min(m, 180 - m);
            const y = 180 - x;
            return {
              tresc: `Jedno ramię kąta leży na zerze kątomierza. Drugie ramię przechodzi przez kreskę, przy której stoją liczby $${x}$ i $${y}$. Kąt jest ${ostry ? "ostry" : "rozwarty"}. Ile stopni ma ten kąt?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Miara kąta (w stopniach) $=$" }],
              odpowiedz: { w: m },
              wynik: `$${st(m)}$`,
              rozwiazanie: [
                `Przy jednej kresce stoją dwie liczby, które dają razem $180$: $${x} + ${y} = 180$.`,
                ostry
                  ? `Kąt ostry ma mniej niż $${st(90)}$, więc bierzemy mniejszą liczbę: $${st(m)}$.`
                  : `Kąt rozwarty ma więcej niż $${st(90)}$, więc bierzemy większą liczbę: $${st(m)}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4–5
    {
      id: "trojkaty",
      nazwa: "Rodzaje i własności trójkątów",
      sciaga: [
        {
          nazwa: "Trójkąty według boków",
          slownie: "Trójkąt różnoboczny ma wszystkie boki różnej długości. Równoramienny ma dwa boki równe (ramiona), a trzeci to podstawa. Równoboczny ma wszystkie trzy boki równe.",
          rysunek: `<svg viewBox="0 0 300 140"><path class="w" d="M20 100L76 100L20 58Z"/><path class="l" d="M20 100L76 100L20 58Z"/><text class="tm" x="54.1" y="113.2" text-anchor="middle">4</text><text class="tm" x="9.7" y="79.1" text-anchor="middle">3</text><text class="tm" x="56.8" y="76.4" text-anchor="middle">5</text><path class="w" d="M100 100L184 100L142 63Z"/><path class="l" d="M100 100L184 100L142 63Z"/><text class="tm" x="142" y="115" text-anchor="middle">6</text><path class="l" d="M124.3 85.2L117.7 77.7"/><text class="tm" x="110.4" y="82.4" text-anchor="middle">4</text><path class="l" d="M166.3 77.7L159.7 85.2"/><text class="tm" x="173.6" y="82.4" text-anchor="middle">4</text><path class="w" d="M215 100L285 100L250 39.4Z"/><path class="l" d="M215 100L285 100L250 39.4Z"/><path class="l" d="M250 105L250 95"/><text class="tm" x="250" y="115" text-anchor="middle">5</text><path class="l" d="M236.8 72.2L228.2 67.2"/><text class="tm" x="223" y="68.2" text-anchor="middle">5</text><path class="l" d="M271.8 67.2L263.2 72.2"/><text class="tm" x="277" y="68.2" text-anchor="middle">5</text><text class="tm" x="48" y="132" text-anchor="middle">różnoboczny</text><text class="tm" x="142" y="132" text-anchor="middle">równoramienny</text><text class="tm" x="250" y="132" text-anchor="middle">równoboczny</text></svg>`,
          przyklad: "Trójkąt o bokach $3$, $4$, $5$ jest różnoboczny, o bokach $4$, $4$, $6$ – równoramienny, a o bokach $5$, $5$, $5$ – równoboczny.",
          uwaga: "Trójkąt równoboczny ma też dwa równe boki, więc jest szczególnym trójkątem równoramiennym.",
        },
        {
          nazwa: "Trójkąty według kątów",
          slownie: "Trójkąt ostrokątny ma wszystkie kąty ostre. Prostokątny ma jeden kąt prosty. Rozwartokątny ma jeden kąt rozwarty.",
          przyklad: "Kąty $50^\\circ$, $60^\\circ$, $70^\\circ$ – trójkąt ostrokątny. Kąty $30^\\circ$, $60^\\circ$, $90^\\circ$ – prostokątny. Kąty $20^\\circ$, $30^\\circ$, $130^\\circ$ – rozwartokątny.",
          uwaga: "Trójkąt ma najwyżej jeden kąt prosty albo rozwarty. Dwa takie kąty nie zmieszczą się w trójkącie, bo razem miałyby co najmniej $180^\\circ$.",
        },
        {
          nazwa: "Suma kątów trójkąta",
          slownie: "Trzy kąty każdego trójkąta dają razem $180^\\circ$. Gdy znasz dwa kąty, trzeci to $180^\\circ$ minus ich suma.",
          tex: "\\alpha+\\beta+\\gamma=180^\\circ",
          litery: "$\\alpha$, $\\beta$, $\\gamma$ – miary kątów trójkąta.",
          przyklad: "Kąty $50^\\circ$ i $60^\\circ$: trzeci kąt to $180^\\circ - (50^\\circ + 60^\\circ) = 70^\\circ$.",
          uwaga: "Najpierw dodaj dwa znane kąty, dopiero potem odejmij sumę od $180^\\circ$.",
        },
        {
          nazwa: "Trójkąt równoramienny",
          slownie: "W trójkącie równoramiennym kąty przy podstawie są równe. Kąt między ramionami to kąt przy wierzchołku.",
          tex: "\\alpha=\\beta\\qquad\\gamma=180^\\circ-2\\cdot\\alpha",
          rysunek: `<svg viewBox="0 0 300 158"><path class="w" d="M110 132L190 132L150 22.1Z"/><path class="l" d="M110 132L190 132L150 22.1Z"/><path class="l" d="M134.7 78.8L125.3 75.3"/><path class="l" d="M174.7 75.3L165.3 78.8"/><path class="a" d="M134 132A24 24 0 0 0 118.2 109.4"/><path class="a" d="M181.8 109.4A24 24 0 0 0 166 132"/><path class="l" d="M138.4 54.1A34 34 0 0 0 161.6 54.1"/><text class="ta" x="142.8" y="114.1" text-anchor="middle">α</text><text class="ta" x="157.2" y="114.1" text-anchor="middle">β</text><text class="t" x="150" y="81.1" text-anchor="middle">γ</text><text class="tm" x="150" y="150" text-anchor="middle">podstawa</text><text class="tm" x="112" y="66" text-anchor="end">ramię</text><text class="tm" x="188" y="66" text-anchor="start">ramię</text></svg>`,
          litery: "$\\alpha$, $\\beta$ – kąty przy podstawie, $\\gamma$ – kąt przy wierzchołku.",
          przyklad: "Kąt przy wierzchołku ma $40^\\circ$, więc kąty przy podstawie mają po $(180^\\circ - 40^\\circ) : 2 = 70^\\circ$.",
          uwaga: "Równe są kąty przy podstawie, a nie kąt przy wierzchołku.",
        },
        {
          nazwa: "Trójkąt równoboczny i prostokątny",
          slownie: "W trójkącie równobocznym każdy kąt ma $60^\\circ$. W trójkącie prostokątnym dwa kąty ostre dają razem $90^\\circ$.",
          tex: "180^\\circ:3=60^\\circ\\qquad\\alpha+\\beta=90^\\circ",
          litery: "$\\alpha$, $\\beta$ – kąty ostre trójkąta prostokątnego.",
          przyklad: "W trójkącie prostokątnym z kątem $35^\\circ$ drugi kąt ostry ma $90^\\circ - 35^\\circ = 55^\\circ$.",
          uwaga: "Trójkąt prostokątny równoramienny ma kąty $90^\\circ$, $45^\\circ$ i $45^\\circ$.",
        },
        {
          nazwa: "Boki trójkąta prostokątnego",
          slownie: "Dwa boki trójkąta prostokątnego, które tworzą kąt prosty, to przyprostokątne. Trzeci bok, leżący naprzeciw kąta prostego, to przeciwprostokątna. Jest ona najdłuższym bokiem tego trójkąta.",
          przyklad: "Trójkąt o bokach $3$ cm, $4$ cm i $5$ cm ma kąt prosty. Przyprostokątne mają $3$ cm i $4$ cm, a przeciwprostokątna ma $5$ cm.",
          uwaga: "Przeciwprostokątna nie dotyka kąta prostego. Leży naprzeciw niego.",
        },
      ],
      jak: [
        "Zapisz, co wiesz: które boki są równe i czy jest kąt prosty.",
        "Pamiętaj, że trzy kąty trójkąta dają razem $180^\\circ$.",
        "W trójkącie równoramiennym kąty przy podstawie są równe, a w równobocznym każdy kąt ma $60^\\circ$.",
        "Sprawdź wynik: dodaj wszystkie trzy kąty, powinno wyjść $180^\\circ$.",
      ],
      zadania: [
        {
          nr: "39",
          tresc: "Trójkąt ma boki długości $6$ cm, $6$ cm i $9$ cm. Jaki to trójkąt ze względu na długości boków? **Wybierz właściwą odpowiedź.**",
          opcje: ["równoboczny", "równoramienny", "różnoboczny", "żaden z wymienionych"],
          poprawna: 1,
        },
        {
          nr: "40",
          tresc: "Dwa kąty trójkąta mają miary $48^\\circ$ i $67^\\circ$. Jaką miarę ma trzeci kąt? **Wybierz właściwą odpowiedź.**",
          opcje: ["$115^\\circ$", "$75^\\circ$", "$65^\\circ$", "$132^\\circ$"],
          poprawna: 2,
        },
        {
          nr: "41",
          tresc: "Trójkąt ma kąty o miarach $25^\\circ$, $35^\\circ$ i $120^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Jest to trójkąt ostrokątny.", litery: "PF", poprawna: 1 },
            { tekst: "Jest to trójkąt rozwartokątny.", litery: "PF", poprawna: 0 },
            { tekst: "Suma jego kątów wynosi $180^\\circ$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "42",
          tresc: "W trójkącie równoramiennym kąt przy wierzchołku ma $50^\\circ$. Ile stopni ma każdy z kątów przy podstawie? **Wybierz właściwą odpowiedź.**",
          opcje: ["$65^\\circ$", "$130^\\circ$", "$40^\\circ$", "$50^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "43",
          tresc: "Który zestaw liczb może być miarami kątów trójkąta? **Wybierz właściwą odpowiedź.**",
          opcje: [
            "$60^\\circ$, $60^\\circ$, $70^\\circ$",
            "$90^\\circ$, $50^\\circ$, $50^\\circ$",
            "$30^\\circ$, $60^\\circ$, $100^\\circ$",
            "$100^\\circ$, $40^\\circ$, $40^\\circ$",
          ],
          poprawna: 3,
        },
        {
          nr: "44",
          tresc: "Ile stopni ma każdy kąt trójkąta równobocznego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$90^\\circ$", "$45^\\circ$", "$30^\\circ$", "$60^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "45",
          tresc: "Przekrój dachu domu ma kształt trójkąta równoramiennego. Kąt przy szczycie dachu ma $100^\\circ$. Ile stopni ma każdy z kątów przy podstawie tego trójkąta? **Wybierz właściwą odpowiedź.**",
          opcje: ["$40^\\circ$", "$80^\\circ$", "$50^\\circ$", "$100^\\circ$"],
          poprawna: 0,
        },
      ],
      otwarte: [
        {
          nr: "46",
          punkty: 2,
          tresc: "Jeden z kątów przy podstawie trójkąta równoramiennego ma $72^\\circ$. Oblicz miary pozostałych kątów tego trójkąta. **Zapisz obliczenia.**",
          rozwiazanie: "Kąty przy podstawie trójkąta równoramiennego są równe, więc drugi kąt przy podstawie też ma $72^\\circ$.\n\nOba kąty przy podstawie razem: $72^\\circ + 72^\\circ = 144^\\circ$.\n\nKąt przy wierzchołku: $180^\\circ - 144^\\circ = 36^\\circ$.\n\nOdpowiedź: pozostałe kąty mają $72^\\circ$ i $36^\\circ$.",
        },
        {
          nr: "47",
          punkty: 3,
          tresc: "W trójkącie prostokątnym jeden kąt ostry jest o $20^\\circ$ większy od drugiego kąta ostrego. Oblicz miary wszystkich kątów tego trójkąta. **Zapisz obliczenia.**",
          rozwiazanie: "Kąt prosty ma $90^\\circ$, a dwa kąty ostre dają razem $180^\\circ - 90^\\circ = 90^\\circ$.\n\nGdyby większy kąt ostry był o $20^\\circ$ mniejszy, oba kąty byłyby równe i miałyby razem $90^\\circ - 20^\\circ = 70^\\circ$.\n\nMniejszy kąt ostry: $70^\\circ : 2 = 35^\\circ$. Większy: $35^\\circ + 20^\\circ = 55^\\circ$.\n\nSprawdzenie: $90^\\circ + 35^\\circ + 55^\\circ = 180^\\circ$.\n\nOdpowiedź: kąty trójkąta mają $90^\\circ$, $35^\\circ$ i $55^\\circ$.",
        },
        {
          nr: "48",
          punkty: 2,
          tresc: "Rampa dla wózków tworzy z poziomą ziemią kąt $12^\\circ$. Ściana budynku jest prostopadła do ziemi. Jaki kąt tworzy rampa ze ścianą? **Zapisz obliczenia.**",
          rozwiazanie: "Ziemia, ściana i rampa tworzą trójkąt prostokątny: kąt między ziemią a ścianą jest prosty.\n\nKąt między rampą a ziemią ma $12^\\circ$. To jeden z kątów ostrych tego trójkąta.\n\nDwa kąty ostre trójkąta prostokątnego dają razem $90^\\circ$, więc kąt między rampą a ścianą ma $90^\\circ - 12^\\circ = 78^\\circ$.\n\nSprawdzenie: $90^\\circ + 12^\\circ + 78^\\circ = 180^\\circ$.\n\nOdpowiedź: rampa tworzy ze ścianą kąt $78^\\circ$.",
        },
      ],
      generatory: [
        {
          id: "trojkaty-trzeci-kat",
          nazwa: "Trzeci kąt trójkąta",
          opis: "Znasz dwa kąty trójkąta – oblicz trzeci.",
          generuj(r) {
            for (;;) {
              const a = r.int(20, 100);
              const b = r.int(20, 100);
              const c = 180 - a - b;
              if (c < 10 || c > 130) continue;
              const [A, B, C] = r.pick(TROJKI);
              return {
                tresc: `W trójkącie $${A}${B}${C}$ kąt przy wierzchołku $${A}$ ma $${st(a)}$, a kąt przy wierzchołku $${B}$ ma $${st(b)}$. Ile stopni ma kąt przy wierzchołku $${C}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${C}$ (w stopniach) $=$` }],
                odpowiedz: { w: c },
                wynik: `$${st(c)}$`,
                rozwiazanie: [
                  "Trzy kąty trójkąta dają razem $180^\\circ$.",
                  `Dodajemy znane kąty: $${a} + ${b} = ${a + b}$.`,
                  `Odejmujemy od $180$: $180 - ${a + b} = ${c}$.`,
                ],
              };
            }
          },
        },
        {
          id: "trojkaty-rownoramienny",
          nazwa: "Trójkąt równoramienny",
          opis: "Oblicz kąt przy podstawie albo przy wierzchołku trójkąta równoramiennego.",
          generuj(r) {
            const [A, B, C] = r.pick(TROJKI);
            if (r.chance()) {
              const g = 2 * r.int(10, 70);   // kąt przy wierzchołku, parzysty
              const w = (180 - g) / 2;
              return {
                tresc: `Trójkąt $${A}${B}${C}$ jest równoramienny, a jego podstawą jest bok $${A}${B}$. Kąt przy wierzchołku $${C}$ ma $${st(g)}$. Ile stopni ma kąt przy wierzchołku $${A}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${A}$ (w stopniach) $=$` }],
                odpowiedz: { w },
                wynik: `$${st(w)}$`,
                rozwiazanie: [
                  "Trzy kąty trójkąta dają razem $180^\\circ$, a kąty przy podstawie są równe.",
                  `Na dwa kąty przy podstawie zostaje $180 - ${g} = ${180 - g}$.`,
                  `Jeden kąt przy podstawie: $${180 - g} : 2 = ${w}$.`,
                ],
              };
            }
            const a = r.int(20, 80);
            const w = 180 - 2 * a;
            return {
              tresc: `Trójkąt $${A}${B}${C}$ jest równoramienny, a jego podstawą jest bok $${A}${B}$. Kąt przy wierzchołku $${A}$ ma $${st(a)}$. Ile stopni ma kąt przy wierzchołku $${C}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${C}$ (w stopniach) $=$` }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: [
                `Kąty przy podstawie są równe, więc kąt przy wierzchołku $${B}$ też ma $${st(a)}$.`,
                `Oba kąty przy podstawie razem: $${a} + ${a} = ${2 * a}$.`,
                `Kąt przy wierzchołku $${C}$: $180 - ${2 * a} = ${w}$.`,
              ],
            };
          },
        },
        {
          id: "trojkaty-prostokatny",
          nazwa: "Trójkąt prostokątny",
          opis: "W trójkącie prostokątnym znasz jeden kąt ostry – oblicz drugi.",
          generuj(r) {
            const [A, B, C] = r.pick(TROJKI);
            const rampa = r.chance();
            const a = rampa ? r.int(6, 20) : r.int(10, 80);
            const w = 90 - a;
            const tresc = rampa
              ? `Rampa tworzy z poziomą ziemią kąt $${st(a)}$. Ściana budynku jest prostopadła do ziemi. Jaki kąt tworzy rampa ze ścianą?`
              : `Trójkąt $${A}${B}${C}$ jest prostokątny, a kąt prosty jest przy wierzchołku $${C}$. Kąt przy wierzchołku $${A}$ ma $${st(a)}$. Ile stopni ma kąt przy wierzchołku $${B}$?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: rampa ? "Kąt rampy ze ścianą (w stopniach) $=$" : `Kąt przy wierzchołku $${B}$ (w stopniach) $=$` }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: [
                rampa ? "Ziemia i ściana tworzą kąt prosty, więc razem z rampą tworzą trójkąt prostokątny." : `Kąt przy wierzchołku $${C}$ jest prosty, więc dwa pozostałe kąty (ostre) dają razem $180 - 90 = 90$ stopni.`,
                rampa ? "Dwa kąty ostre takiego trójkąta dają razem $90^\\circ$." : "Odejmujemy znany kąt ostry od $90^\\circ$.",
                `$90 - ${a} = ${w}$, czyli $${st(w)}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6
    {
      id: "wysokosc-trojkata",
      nazwa: "Wysokość trójkąta",
      sciaga: [
        {
          nazwa: "Co to jest wysokość",
          slownie: "Wysokość trójkąta to odcinek, który wychodzi z wierzchołka i jest prostopadły do przeciwległego boku (albo do jego przedłużenia). Ten bok nazywamy podstawą. Punkt, w którym wysokość dotyka podstawy (albo jej przedłużenia), to spodek wysokości.",
          przyklad: "W trójkącie $ABC$ wysokość z wierzchołka $C$ jest prostopadła do boku $AB$, czyli tworzy z nim kąt $90^\\circ$.",
          uwaga: "Wysokość nie musi trafiać w środek podstawy. Zwykle nie jest też bokiem trójkąta.",
        },
        {
          nazwa: "Trzy wysokości",
          slownie: "Każdy trójkąt ma trzy wysokości – po jednej z każdego wierzchołka. Każda ma swoją podstawę i może mieć inną długość.",
          rysunek: `<svg viewBox="0 0 300 156"><path class="w" d="M60 128L240 128L125 22Z"/><path class="l" d="M60 128L240 128L125 22Z"/><path class="a" d="M125 22L125 128"/><path class="p" d="M60 128L142.7 38.3"/><path class="p" d="M240 128L109.2 47.8"/><path class="l" d="M118 128L118 121L125 121"/><path class="l" d="M137.5 33.6L132.8 38.7L137.9 43.4"/><path class="l" d="M115.2 51.4L111.5 57.4L105.5 53.8"/><text class="t" x="48" y="134" text-anchor="middle">A</text><text class="t" x="252" y="134" text-anchor="middle">B</text><text class="t" x="125" y="14" text-anchor="middle">C</text><text class="tm" x="150" y="150" text-anchor="middle">trzy wysokości trójkąta</text></svg>`,
          litery: "$A$, $B$, $C$ – wierzchołki trójkąta.",
          przyklad: "W trójkącie $ABC$: wysokość z $A$ opada na $BC$, z $B$ na $AC$, a z $C$ na $AB$.",
          uwaga: "Wysokości jednego trójkąta zwykle mają różne długości.",
        },
        {
          nazwa: "Wysokość w różnych trójkątach",
          slownie: "W trójkącie ostrokątnym wszystkie wysokości leżą wewnątrz. W prostokątnym dwie wysokości to przyprostokątne. W rozwartokątnym dwie wysokości leżą na zewnątrz i opadają na przedłużenia boków.",
          rysunek: `<svg viewBox="0 0 300 146"><path class="w" d="M50 128L215 128L130 82Z"/><path class="l" d="M50 128L215 128L130 82Z"/><path class="p" d="M130 82L87.4 58.9"/><path class="a" d="M50 128L87.4 58.9"/><path class="l" d="M94.4 62.7L90.6 69.8L83.6 66"/><path class="p" d="M130 82L130 128"/><path class="l" d="M123 128L123 121L130 121"/><text class="t" x="38" y="134" text-anchor="middle">A</text><text class="t" x="227" y="134" text-anchor="middle">B</text><text class="t" x="138" y="76" text-anchor="start">C</text><text class="tm" x="79.4" y="46.9" text-anchor="start">przedłużenie boku BC</text></svg>`,
          litery: "$A$, $B$, $C$ – wierzchołki trójkąta; kąt rozwarty jest przy $C$. Wysokość z $A$ opada na przedłużenie boku $BC$.",
          przyklad: "W trójkącie prostokątnym o przyprostokątnych $3$ i $4$ wysokość opuszczona na przyprostokątną $3$ ma długość $4$.",
          uwaga: "Przy trójkącie rozwartokątnym trzeba przedłużyć podstawę (linią przerywaną), żeby poprowadzić wysokość.",
        },
        {
          nazwa: "Jak narysować wysokość",
          slownie: "Przyłóż ekierkę jednym bokiem prostego kąta do podstawy, a drugi bok przesuń tak, by dotykał wierzchołka. Narysuj odcinek wzdłuż tego boku.",
          przyklad: "Tak samo rysujesz wysokość z każdego z trzech wierzchołków – za każdym razem zmieniasz podstawę.",
        },
      ],
      jak: [
        "Wskaż podstawę, czyli bok, na który ma opaść wysokość.",
        "Wierzchołek naprzeciw podstawy to początek wysokości.",
        "W trójkącie prostokątnym wysokość opuszczona na przyprostokątną jest drugą przyprostokątną.",
        "W trójkącie rozwartokątnym przedłuż podstawę i dopiero wtedy rysuj wysokość.",
      ],
      zadania: [
        {
          nr: "49",
          tresc: "Ile wysokości ma każdy trójkąt? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6$", "$3$", "$2$", "$1$"],
          poprawna: 1,
        },
        {
          nr: "50",
          tresc: "Jaką miarę ma kąt między wysokością trójkąta a podstawą, na którą ta wysokość opada? **Wybierz właściwą odpowiedź.**",
          opcje: ["$45^\\circ$", "$60^\\circ$", "$90^\\circ$", "$180^\\circ$"],
          poprawna: 2,
        },
        {
          nr: "51",
          tresc: "Trójkąt prostokątny ma przyprostokątne długości $5$ cm i $12$ cm. Wysokość opuszczona na przyprostokątną o długości $5$ cm. Jaką długość ma ta wysokość? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$ cm", "$5$ cm", "$17$ cm", "$7$ cm"],
          poprawna: 0,
        },
        {
          nr: "52",
          tresc: "Trójkąt $ABC$ jest rozwartokątny, a kąt rozwarty jest przy wierzchołku $C$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wysokość poprowadzona z wierzchołka $C$ leży wewnątrz trójkąta.", litery: "PF", poprawna: 0 },
            { tekst: "Wysokość poprowadzona z wierzchołka $A$ opada na przedłużenie boku $BC$.", litery: "PF", poprawna: 0 },
            { tekst: "Wysokość poprowadzona z wierzchołka $B$ jest bokiem trójkąta.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "53",
          tresc: "Który trójkąt ma dwie wysokości będące jego bokami? **Wybierz właściwą odpowiedź.**",
          opcje: ["równoboczny", "ostrokątny", "rozwartokątny", "prostokątny"],
          poprawna: 3,
        },
        {
          nr: "54",
          tresc: "Co to jest spodek wysokości trójkąta? **Wybierz właściwą odpowiedź.**",
          opcje: ["wierzchołek, z którego wychodzi wysokość", "środek podstawy", "punkt przecięcia dwóch wysokości", "punkt, w którym wysokość dotyka podstawy albo jej przedłużenia"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "55",
          punkty: 2,
          tresc: "W trójkącie prostokątnym $KLM$ kąt prosty jest przy wierzchołku $L$, a $|KL| = 8$ cm i $|LM| = 6$ cm. Podaj długości wysokości poprowadzonych z wierzchołków $K$ i $M$. Uzasadnij odpowiedź. **Zapisz obliczenia.**",
          rozwiazanie: "Wysokość z wierzchołka $K$ ma opaść prostopadle na prostą $LM$.\n\nBok $KL$ jest prostopadły do $LM$, bo kąt przy $L$ jest prosty. To właśnie jest ta wysokość, więc ma długość $8$ cm.\n\nWysokość z wierzchołka $M$ opada prostopadle na prostą $KL$. Bok $ML$ jest prostopadły do $KL$, więc ta wysokość ma długość $6$ cm.\n\nOdpowiedź: wysokość z $K$ ma $8$ cm, a wysokość z $M$ ma $6$ cm.",
        },
      ],
      generatory: [
        {
          id: "wysokosc-przyprostokatna",
          nazwa: "Wysokość w prostokątnym",
          opis: "W trójkącie prostokątnym podaj długość wysokości opuszczonej z jednego z wierzchołków przy przyprostokątnych.",
          generuj(r) {
            const [p, s, c0] = r.pick([[3, 4, 5], [5, 12, 13], [6, 8, 10], [8, 15, 17], [9, 12, 15]]);
            const [x, y] = r.chance() ? [p, s] : [s, p];   // x = |AC|, y = |BC|
            const [A, B, C] = r.pick(TROJKI);
            const zA = r.chance();
            const w = zA ? x : y;
            const [V, P, bok] = zA ? [A, B, `${A}${C}`] : [B, A, `${B}${C}`];
            return {
              tresc: `W trójkącie prostokątnym $${A}${B}${C}$ kąt prosty jest przy wierzchołku $${C}$. Wiadomo, że $|${A}${C}| = ${x}$ cm, $|${B}${C}| = ${y}$ cm i $|${A}${B}| = ${c0}$ cm. Jaką długość ma wysokość poprowadzona z wierzchołka $${V}$ na prostą $${P}${C}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wysokość (w cm) $=$" }],
              odpowiedz: { w },
              wynik: `$${w}$ cm`,
              rozwiazanie: [
                `Kąt przy wierzchołku $${C}$ jest prosty, więc bok $${bok}$ jest prostopadły do prostej $${P}${C}$.`,
                `Odcinek z wierzchołka $${V}$ prostopadły do $${P}${C}$ to właśnie bok $${bok}$.`,
                `Wysokość ma długość $|${bok}| = ${w}$ cm. Najdłuższy bok $${A}${B}$ nie jest tu potrzebny.`,
              ],
            };
          },
        },
        {
          id: "wysokosc-na-zewnatrz",
          nazwa: "Wysokości na zewnątrz",
          opis: "Na podstawie kątów trójkąta powiedz, ile jego wysokości leży poza trójkątem.",
          generuj(r) {
            let kat;
            const rodzaj = r.int(0, 2);
            for (;;) {
              if (rodzaj === 0) {
                kat = [r.int(35, 85), r.int(35, 85)];
                kat.push(180 - kat[0] - kat[1]);
                if (kat[2] < 30 || kat[2] > 85) continue;
              } else if (rodzaj === 1) {
                const a = r.int(15, 75);
                kat = [90, a, 90 - a];
              } else {
                const c = r.int(95, 150);
                const a = r.int(10, 80);
                const b = 180 - c - a;
                if (b < 10) continue;
                kat = [c, a, b];
              }
              break;
            }
            kat = r.shuffle(kat);
            const [A, B, C] = r.pick(TROJKI);
            const w = rodzaj === 2 ? 2 : 0;
            const nazwa = ["ostrokątny", "prostokątny", "rozwartokątny"][rodzaj];
            const koniec = rodzaj === 0
              ? "Wszystkie kąty są ostre, więc wszystkie wysokości leżą wewnątrz trójkąta."
              : rodzaj === 1
                ? "Dwie wysokości to przyprostokątne (leżą na bokach trójkąta), a trzecia leży wewnątrz. Żadna nie wychodzi na zewnątrz."
                : "W trójkącie rozwartokątnym dwie wysokości (z wierzchołków kątów ostrych) opadają na przedłużenia boków, więc leżą na zewnątrz.";
            return {
              tresc: `Trójkąt $${A}${B}${C}$ ma kąty o miarach $${st(kat[0])}$, $${st(kat[1])}$ i $${st(kat[2])}$. Ile wysokości tego trójkąta leży całkowicie poza trójkątem (opada na przedłużenia boków)?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba wysokości $=$" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [
                `Najpierw sprawdzamy rodzaj trójkąta: największy kąt ma $${st(Math.max(...kat))}$, więc trójkąt jest ${nazwa}.`,
                koniec,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 7–8
    {
      id: "rownolegloboki",
      nazwa: "Równoległoboki i ich wysokości",
      sciaga: [
        {
          nazwa: "Równoległobok",
          slownie: "Równoległobok to czworokąt, który ma dwie pary boków równoległych. Przeciwległe boki mają taką samą długość.",
          przyklad: "Pochylona ramka od obrazka ma kształt równoległoboku: górny bok jest równoległy do dolnego, a lewy do prawego.",
          uwaga: "Prostokąt i kwadrat też są równoległobokami, ale nie każdy równoległobok ma kąty proste.",
        },
        {
          nazwa: "Kąty w równoległoboku",
          slownie: "Przeciwległe kąty równoległoboku są równe. Dwa kąty leżące przy tym samym boku dają razem $180^\\circ$.",
          tex: "\\alpha+\\beta=180^\\circ",
          rysunek: `<svg viewBox="0 0 300 158"><path class="w" d="M45 120L185 120L214.1 40.1L74.1 40.1Z"/><path class="l" d="M45 120L185 120L214.1 40.1L74.1 40.1Z"/><path class="l" d="M115 125L115 115"/><path class="l" d="M144.1 45.1L144.1 35.1"/><path class="l" d="M63.6 83.7L54.2 80.2"/><path class="l" d="M64.9 79.9L55.5 76.5"/><path class="l" d="M203.6 83.7L194.2 80.2"/><path class="l" d="M204.9 79.9L195.5 76.5"/><path class="a" d="M69 120A24 24 0 0 0 53.2 97.4"/><path class="l" d="M193.2 97.4A24 24 0 0 0 161 120"/><path class="a" d="M190.1 40.1A24 24 0 0 0 205.9 62.7"/><path class="l" d="M65.9 62.7A24 24 0 0 0 98.1 40.1"/><text class="ta" x="79.4" y="100.9" text-anchor="middle">α</text><text class="t" x="160.9" y="90.6" text-anchor="middle">β</text><text class="ta" x="179.7" y="69.2" text-anchor="middle">α</text><text class="t" x="98.2" y="79.5" text-anchor="middle">β</text><text class="t" x="33" y="126" text-anchor="middle">A</text><text class="t" x="197" y="126" text-anchor="middle">B</text><text class="t" x="226.1" y="36.1" text-anchor="middle">C</text><text class="t" x="62.1" y="36.1" text-anchor="middle">D</text><text class="tm" x="150" y="150" text-anchor="middle">α + β = 180°</text></svg>`,
          litery: "$\\alpha$, $\\beta$ – kąty leżące przy jednym boku równoległoboku $ABCD$. Kąty przeciwległe są równe, dlatego przy $A$ i $C$ jest $\\alpha$, a przy $B$ i $D$ jest $\\beta$.",
          przyklad: "Jeśli jeden kąt ma $70^\\circ$, to kąt naprzeciw też ma $70^\\circ$, a dwa pozostałe mają po $180^\\circ - 70^\\circ = 110^\\circ$.",
          uwaga: "Przy każdym boku jest jeden kąt ostry i jeden rozwarty (chyba że wszystkie kąty są proste).",
        },
        {
          nazwa: "Romb",
          slownie: "Romb to równoległobok, który ma wszystkie boki równej długości. Jego obwód to cztery razy długość boku.",
          tex: "\\text{obwód}=4\\cdot a",
          litery: "$a$ – długość boku rombu.",
          przyklad: "Romb o boku $6$ cm ma obwód $4 \\cdot 6 = 24$ cm.",
          uwaga: "Kąty rombu są takie jak w każdym równoległoboku: przeciwległe równe, sąsiednie dają razem $180^\\circ$.",
        },
        {
          nazwa: "Obwód równoległoboku",
          slownie: "Obwód to suma długości wszystkich boków. W równoległoboku boki są parami równe, więc dodajemy dwa sąsiednie boki i mnożymy przez $2$.",
          tex: "\\text{obwód}=2\\cdot(a+b)",
          litery: "$a$, $b$ – długości sąsiednich boków.",
          przyklad: "Boki $5$ cm i $8$ cm: obwód to $2 \\cdot (5 + 8) = 26$ cm.",
          uwaga: "Nie wystarczy dodać dwóch boków. W obwodzie są zawsze cztery boki.",
        },
        {
          nazwa: "Wysokość równoległoboku",
          slownie: "Wysokość równoległoboku to odcinek prostopadły do dwóch równoległych boków, który je łączy. Równoległobok ma dwie różne wysokości – po jednej dla każdej pary boków.",
          rysunek: `<svg viewBox="0 0 300 146"><path class="w" d="M35 122L185 122L205.7 44.7L55.7 44.7Z"/><path class="l" d="M35 122L185 122L205.7 44.7L55.7 44.7Z"/><path class="a" d="M55.7 44.7L55.7 122"/><path class="p" d="M55.7 44.7L195.7 82.2"/><path class="l" d="M63.7 122L63.7 114L55.7 114"/><path class="l" d="M197.7 74.5L190 72.4L187.9 80.2"/><circle class="k" cx="55.7" cy="122" r="2.6"/><circle class="k" cx="195.7" cy="82.2" r="2.6"/><text class="t" x="23" y="128" text-anchor="middle">A</text><text class="t" x="197" y="128" text-anchor="middle">B</text><text class="t" x="217.7" y="40.7" text-anchor="middle">C</text><text class="t" x="43.7" y="40.7" text-anchor="middle">D</text><text class="t" x="55.7" y="140" text-anchor="middle">E</text><text class="t" x="207.7" y="86.2" text-anchor="middle">F</text></svg>`,
          litery: "$DE$ – wysokość opuszczona na bok $AB$, $DF$ – wysokość opuszczona na bok $BC$ (obie wychodzą z wierzchołka $D$), $E$ i $F$ – spodki tych wysokości.",
          przyklad: "W pochylonej ramce wysokość to odcinek poprowadzony prosto w dół z górnego boku na dolny, pod kątem $90^\\circ$ do obu.",
          uwaga: "Wysokość nie jest pochyłym bokiem. Bok pochylony jest dłuższy od wysokości.",
        },
      ],
      jak: [
        "Sprawdź, czy figura ma dwie pary boków równoległych – jeśli tak, to jest równoległobokiem.",
        "Przy kątach pamiętaj: przeciwległe są równe, a sąsiednie dają razem $180^\\circ$.",
        "Obwód: dodaj dwa sąsiednie boki i pomnóż przez $2$ (romb: bok razy $4$).",
        "Wysokość rysuj prostopadle do podstawy, aż dotknie boku naprzeciw.",
      ],
      zadania: [
        {
          nr: "56",
          tresc: "Jeden z kątów równoległoboku ma $65^\\circ$. Ile stopni ma kąt leżący naprzeciw niego? **Wybierz właściwą odpowiedź.**",
          opcje: ["$115^\\circ$", "$65^\\circ$", "$25^\\circ$", "$130^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "57",
          tresc: "Jeden z kątów równoległoboku ma $72^\\circ$. Ile stopni ma kąt leżący przy tym samym boku (sąsiedni)? **Wybierz właściwą odpowiedź.**",
          opcje: ["$18^\\circ$", "$72^\\circ$", "$118^\\circ$", "$108^\\circ$"],
          poprawna: 3,
        },
        {
          nr: "58",
          tresc: "Boki równoległoboku mają długości $7$ cm i $9$ cm. Jaki obwód ma ten równoległobok? **Wybierz właściwą odpowiedź.**",
          opcje: ["$32$ cm", "$16$ cm", "$63$ cm", "$28$ cm"],
          poprawna: 0,
        },
        {
          nr: "59",
          tresc: "Romb ma bok długości $5$ cm i kąt ostry $50^\\circ$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Naprzeciw kąta $50^\\circ$ leży kąt $130^\\circ$.", litery: "PF", poprawna: 1 },
            { tekst: "Obwód tego rombu wynosi $20$ cm.", litery: "PF", poprawna: 0 },
            { tekst: "Kąt rozwarty tego rombu ma $130^\\circ$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "60",
          tresc: "Jaki odcinek jest wysokością równoległoboku? **Wybierz właściwą odpowiedź.**",
          opcje: [
            "odcinek łączący dwa przeciwległe wierzchołki",
            "odcinek łączący środki dwóch przeciwległych boków",
            "odcinek łączący dwa równoległe boki i prostopadły do nich",
            "odcinek dzielący kąt na dwa równe kąty",
          ],
          poprawna: 2,
        },
        {
          nr: "61",
          tresc: "Płytka chodnikowa ma kształt rombu o boku $12$ cm. Jaki obwód ma ta płytka? **Wybierz właściwą odpowiedź.**",
          opcje: ["$48$ cm", "$24$ cm", "$36$ cm", "$144$ cm"],
          poprawna: 0,
        },
        {
          nr: "62",
          tresc: "W równoległoboku poprowadzono dwie wysokości: jedną na bok $AB$, a drugą na bok $BC$. Które zdanie jest prawdziwe? **Wybierz właściwą odpowiedź.**",
          opcje: ["obie wysokości zawsze mają tę samą długość", "obie wysokości są bokami równoległoboku", "każda wysokość jest prostopadła do boku, na który opada", "wysokość opuszczona na bok $AB$ jest prostopadła do boku $BC$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "63",
          punkty: 2,
          tresc: "Obwód równoległoboku wynosi $36$ cm, a jeden z jego boków ma $11$ cm. Oblicz długość sąsiedniego boku. **Zapisz obliczenia.**",
          rozwiazanie: "Obwód to dwa razy suma dwóch sąsiednich boków, więc suma sąsiednich boków wynosi $36 : 2 = 18$ cm.\n\nDrugi bok: $18 - 11 = 7$ cm.\n\nSprawdzenie: $2 \\cdot (11 + 7) = 36$ cm.\n\nOdpowiedź: sąsiedni bok ma $7$ cm.",
        },
        {
          nr: "64",
          punkty: 3,
          tresc: "W równoległoboku jeden z kątów rozwartych jest o $80^\\circ$ większy od kąta ostrego. Oblicz miary wszystkich kątów tego równoległoboku. **Zapisz obliczenia.**",
          rozwiazanie: "Kąt ostry i kąt rozwarty leżą przy jednym boku, więc razem mają $180^\\circ$.\n\nGdyby od sumy odjąć $80^\\circ$, zostałoby $180^\\circ - 80^\\circ = 100^\\circ$ do podziału na dwa równe kąty.\n\nKąt ostry: $100^\\circ : 2 = 50^\\circ$. Kąt rozwarty: $50^\\circ + 80^\\circ = 130^\\circ$.\n\nPrzeciwległe kąty są równe, więc kąty równoległoboku to $50^\\circ$, $130^\\circ$, $50^\\circ$, $130^\\circ$.\n\nOdpowiedź: dwa kąty mają $50^\\circ$, a dwa $130^\\circ$.",
        },
        {
          nr: "65",
          punkty: 2,
          tresc: "Podłogę w kuchni wyłożono płytkami w kształcie rombu o boku $15$ cm i kącie ostrym $60^\\circ$. Oblicz obwód jednej płytki i miary wszystkich jej kątów. **Zapisz obliczenia.**",
          rozwiazanie: "Romb ma cztery boki równej długości, więc obwód to $4 \\cdot 15 = 60$ cm.\n\nKąt ostry ma $60^\\circ$, a kąt przeciwległy jest taki sam, więc dwa kąty mają $60^\\circ$.\n\nKąt przy tym samym boku razem z kątem ostrym daje $180^\\circ$: $180^\\circ - 60^\\circ = 120^\\circ$. Przeciwległy kąt też ma $120^\\circ$.\n\nSprawdzenie: $60^\\circ + 120^\\circ + 60^\\circ + 120^\\circ = 360^\\circ$.\n\nOdpowiedź: obwód płytki to $60$ cm, a jej kąty mają $60^\\circ$, $120^\\circ$, $60^\\circ$ i $120^\\circ$.",
        },
      ],
      generatory: [
        {
          id: "rownolegloboki-katy",
          nazwa: "Kąty równoległoboku",
          opis: "Znasz jeden kąt równoległoboku – oblicz kąt leżący naprzeciw albo przy tym samym boku.",
          generuj(r) {
            const m = r.intBez(35, 145, 90);
            const naprzeciw = r.chance();
            const w = naprzeciw ? m : 180 - m;
            const [A, B, C, D] = r.pick([["A", "B", "C", "D"], ["K", "L", "M", "N"], ["P", "Q", "R", "S"]]);
            const szukany = naprzeciw ? C : B;
            return {
              tresc: `W równoległoboku $${A}${B}${C}${D}$ kąt przy wierzchołku $${A}$ ma $${st(m)}$. Ile stopni ma kąt przy wierzchołku $${szukany}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${szukany}$ (w stopniach) $=$` }],
              odpowiedz: { w },
              wynik: `$${st(w)}$`,
              rozwiazanie: naprzeciw
                ? [`Wierzchołki $${A}$ i $${C}$ leżą naprzeciw siebie, a przeciwległe kąty równoległoboku są równe.`, `Kąt przy $${C}$ ma tyle samo co kąt przy $${A}$: $${st(w)}$.`]
                : [`Wierzchołki $${A}$ i $${B}$ leżą przy jednym boku, więc ich kąty dają razem $180^\\circ$.`, `$180 - ${m} = ${w}$, czyli kąt przy $${B}$ ma $${st(w)}$.`],
            };
          },
        },
        {
          id: "rownolegloboki-obwod",
          nazwa: "Obwód równoległoboku",
          opis: "Oblicz obwód równoległoboku albo rombu, albo brakujący bok (równoległoboku albo rombu), gdy znasz obwód.",
          generuj(r) {
            const tryb = r.int(0, 3);
            if (tryb === 3) {
              const a = r.int(3, 25);
              const o = 4 * a;
              return {
                tresc: `Obwód rombu wynosi $${o}$ cm. Ile centymetrów ma bok tego rombu?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Bok rombu (w cm) $=$" }],
                odpowiedz: { w: a },
                wynik: `$${a}$ cm`,
                rozwiazanie: ["Romb ma cztery równe boki, więc obwód to cztery razy długość boku.", `Bok: $${o} : 4 = ${a}$ cm.`],
              };
            }
            if (tryb === 1) {
              const a = r.int(3, 25);
              const o = 4 * a;
              return {
                tresc: `Bok rombu ma długość $${a}$ cm. Oblicz obwód tego rombu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Obwód (w cm) $=$" }],
                odpowiedz: { w: o },
                wynik: `$${o}$ cm`,
                rozwiazanie: ["Romb ma cztery równe boki.", `Obwód: $4 \\cdot ${a} = ${o}$ cm.`],
              };
            }
            const a = r.int(3, 20);
            const b = r.intBez(3, 20, a);
            const o = 2 * (a + b);
            if (tryb === 0) {
              return {
                tresc: `Sąsiednie boki równoległoboku mają długości $${a}$ cm i $${b}$ cm. Oblicz obwód tego równoległoboku.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Obwód (w cm) $=$" }],
                odpowiedz: { w: o },
                wynik: `$${o}$ cm`,
                rozwiazanie: ["Przeciwległe boki równoległoboku są równe, więc obwód to $2$ razy suma sąsiednich boków.", `$2 \\cdot (${a} + ${b}) = 2 \\cdot ${a + b} = ${o}$ cm.`],
              };
            }
            return {
              tresc: `Obwód równoległoboku wynosi $${o}$ cm, a jeden z jego boków ma $${a}$ cm. Ile centymetrów ma sąsiedni bok?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Sąsiedni bok (w cm) $=$" }],
              odpowiedz: { w: b },
              wynik: `$${b}$ cm`,
              rozwiazanie: [`Suma dwóch sąsiednich boków to połowa obwodu: $${o} : 2 = ${a + b}$ cm.`, `Szukany bok: $${a + b} - ${a} = ${b}$ cm.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 9–10
    {
      id: "trapezy-i-czworokaty",
      nazwa: "Trapezy i klasyfikacja czworokątów",
      sciaga: [
        {
          nazwa: "Trapez",
          slownie: "Trapez to czworokąt, który ma co najmniej jedną parę boków równoległych. Boki równoległe to podstawy, a pozostałe dwa to ramiona.",
          przyklad: "Wiaderko widziane z boku: górna i dolna krawędź są równoległe, a boki pochylone.",
          uwaga: "Równoległobok też jest trapezem, bo ma pary boków równoległych.",
        },
        {
          nazwa: "Rodzaje trapezów",
          slownie: "Trapez równoramienny ma ramiona tej samej długości. Trapez prostokątny ma jedno ramię prostopadłe do podstaw.",
          rysunek: `<svg viewBox="0 0 300 126"><path class="w" d="M10 95L95 95L72 45L36 45Z"/><path class="l" d="M10 95L95 95L72 45L36 45Z"/><path class="w" d="M108 95L193 95L173 45L128 45Z"/><path class="l" d="M108 95L193 95L173 45L128 45Z"/><path class="w" d="M215 95L290 95L262 45L215 45Z"/><path class="l" d="M215 95L290 95L262 45L215 45Z"/><path class="l" d="M187.6 68.1L178.4 71.9"/><path class="l" d="M122.6 71.9L113.4 68.1"/><path class="l" d="M224 95L224 86L215 86"/><path class="l" d="M215 54L224 54L224 45"/><text class="t" x="53" y="118" text-anchor="middle">trapez</text><text class="t" x="150" y="118" text-anchor="middle">równoramienny</text><text class="t" x="252" y="118" text-anchor="middle">prostokątny</text></svg>`,
          przyklad: "Trapez prostokątny ma dwa kąty proste, a trapez równoramienny ma takie same kąty przy każdej z podstaw.",
          uwaga: "Ramiona trapezu równoramiennego są równe, ale nie są równoległe.",
        },
        {
          nazwa: "Kąty w trapezie",
          slownie: "Dwa kąty przy tym samym ramieniu dają razem $180^\\circ$. W trapezie równoramiennym kąty przy tej samej podstawie są równe.",
          tex: "\\alpha+\\beta=180^\\circ",
          litery: "$\\alpha$, $\\beta$ – kąty leżące przy jednym ramieniu.",
          przyklad: "Gdy kąt przy ramieniu ma $70^\\circ$, to drugi kąt przy tym samym ramieniu ma $180^\\circ - 70^\\circ = 110^\\circ$.",
          uwaga: "Suma $180^\\circ$ dotyczy kątów przy ramieniu, a nie przy podstawie.",
        },
        {
          nazwa: "Wysokość trapezu",
          slownie: "Wysokość trapezu to odcinek prostopadły do obu podstaw, który je łączy. Wszystkie takie odcinki mają tę samą długość.",
          przyklad: "Podstawy trapezu leżą na prostych oddalonych od siebie o $4$ cm, więc wysokość trapezu ma $4$ cm.",
          uwaga: "Wysokość nie jest pochyłym ramieniem. Ramię jest prostopadłe do podstaw tylko w trapezie prostokątnym.",
        },
        {
          nazwa: "Obwód trapezu",
          slownie: "Obwód trapezu to suma długości wszystkich czterech boków: dwóch podstaw i dwóch ramion. W trapezie równoramiennym ramiona są równe, więc wystarczy dodać podstawy i dwa razy ramię.",
          tex: "\\text{obwód}=a+b+c+d",
          litery: "$a$, $b$ – podstawy trapezu, $c$, $d$ – jego ramiona.",
          przyklad: "Działka ma kształt trapezu. Podstawy mają $12$ m i $20$ m, a ramiona $7$ m i $9$ m. Obwód to $12 + 20 + 7 + 9 = 48$ m.",
          uwaga: "Trapez ma cztery boki, więc w obwodzie są cztery liczby. Nie pomiń żadnego ramienia.",
        },
        {
          nazwa: "Który czworokąt jest którym",
          slownie: "Kwadrat jest prostokątem i rombem, dlatego na rysunku leży w części wspólnej obu ramek. Prostokąt i romb są równoległobokami, a każdy równoległobok jest trapezem.",
          rysunek: `<svg viewBox="0 0 300 170"><rect class="w2" x="4" y="4" width="292" height="162"/><rect class="w" x="14" y="26" width="272" height="130"/><rect class="w2" x="24" y="48" width="252" height="100"/><rect class="w" x="34" y="70" width="150" height="56"/><rect class="w" x="116" y="86" width="150" height="56"/><rect class="l" x="4" y="4" width="292" height="162"/><rect class="l" x="14" y="26" width="272" height="130"/><rect class="l" x="24" y="48" width="252" height="100"/><rect class="l" x="34" y="70" width="150" height="56"/><rect class="l" x="116" y="86" width="150" height="56"/><text class="t" x="12" y="19" text-anchor="start">czworokąt</text><text class="t" x="22" y="41" text-anchor="start">trapez</text><text class="t" x="32" y="63" text-anchor="start">równoległobok</text><text class="t" x="75" y="103" text-anchor="middle">romb</text><text class="t" x="150" y="111" text-anchor="middle">kwadrat</text><text class="t" x="225" y="124" text-anchor="middle">prostokąt</text></svg>`,
          przyklad: "Kwadrat to prostokąt o równych bokach i zarazem romb o prostych kątach.",
          uwaga: "Nie na odwrót: nie każdy trapez jest równoległobokiem, nie każdy prostokąt jest kwadratem.",
        },
      ],
      jak: [
        "Sprawdź, ile par boków równoległych ma czworokąt.",
        "Dwie pary to równoległobok. Gdy boki są jeszcze równe, jest rombem, a gdy kąty są proste – prostokątem.",
        "Jedna para (co najmniej) to trapez.",
        "Kąty w trapezie: przy jednym ramieniu razem $180^\\circ$, a w równoramiennym przy podstawie – takie same.",
      ],
      zadania: [
        {
          nr: "66",
          tresc: "Który opis jest poprawną definicją trapezu? **Wybierz właściwą odpowiedź.**",
          opcje: ["czworokąt, który ma dokładnie dwa kąty proste", "czworokąt, który ma co najmniej jedną parę boków równoległych", "czworokąt, który ma wszystkie boki równe", "czworokąt, który ma dwie pary boków równoległych"],
          poprawna: 1,
        },
        {
          nr: "67",
          tresc: "W trapezie $ABCD$ boki $AB$ i $CD$ są równoległe. Kąt przy wierzchołku $A$ ma $75^\\circ$. Ile stopni ma kąt przy wierzchołku $D$ (oba kąty leżą przy ramieniu $AD$)? **Wybierz właściwą odpowiedź.**",
          opcje: ["$105^\\circ$", "$75^\\circ$", "$115^\\circ$", "$285^\\circ$"],
          poprawna: 0,
        },
        {
          nr: "68",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Każdy kwadrat jest rombem.", litery: "PF", poprawna: 0 },
            { tekst: "Każdy prostokąt jest kwadratem.", litery: "PF", poprawna: 1 },
            { tekst: "Każdy trapez jest równoległobokiem.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "69",
          tresc: "Który czworokąt ma wszystkie boki równe, ale jego kąty nie muszą być proste? **Wybierz właściwą odpowiedź.**",
          opcje: ["kwadrat", "prostokąt", "trapez", "romb"],
          poprawna: 3,
        },
        {
          nr: "70",
          tresc: "W trapezie równoramiennym jeden kąt przy dłuższej podstawie ma $70^\\circ$. Ile stopni ma drugi kąt przy tej samej podstawie? **Wybierz właściwą odpowiedź.**",
          opcje: ["$110^\\circ$", "$70^\\circ$", "$20^\\circ$", "$140^\\circ$"],
          poprawna: 1,
        },
        {
          nr: "71",
          tresc: "Podstawy trapezu mają $8$ cm i $14$ cm, a ramiona $5$ cm i $6$ cm. Jaki obwód ma ten trapez? **Wybierz właściwą odpowiedź.**",
          opcje: ["$33$ cm", "$22$ cm", "$27$ cm", "$44$ cm"],
          poprawna: 0,
        },
        {
          nr: "72",
          tresc: "Jak nazywamy trapez, który ma dokładnie dwa kąty proste? **Wybierz właściwą odpowiedź.**",
          opcje: ["romb", "trapez równoramienny", "równoległobok", "trapez prostokątny"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "73",
          punkty: 2,
          tresc: "Trapez prostokątny ma kąt ostry o mierze $56^\\circ$. Oblicz miary pozostałych kątów tego trapezu. **Zapisz obliczenia.**",
          rozwiazanie: "Trapez prostokątny ma jedno ramię prostopadłe do podstaw, więc dwa jego kąty (przy tym ramieniu) są proste: $90^\\circ$ i $90^\\circ$.\n\nKąt ostry $56^\\circ$ leży przy drugim ramieniu, więc razem z czwartym kątem daje $180^\\circ$.\n\nCzwarty kąt: $180^\\circ - 56^\\circ = 124^\\circ$.\n\nOdpowiedź: pozostałe kąty mają $90^\\circ$, $90^\\circ$ i $124^\\circ$.",
        },
        {
          nr: "74",
          punkty: 3,
          tresc: "Trapez równoramienny ma kąt ostry $65^\\circ$. Oblicz miary wszystkich jego kątów i sprawdź, czy ich suma jest równa $360^\\circ$. **Zapisz obliczenia.**",
          rozwiazanie: "W trapezie równoramiennym kąty przy tej samej podstawie są równe, więc kąty ostre to $65^\\circ$ i $65^\\circ$.\n\nKąt przy tym samym ramieniu razem z kątem ostrym daje $180^\\circ$, więc kąt rozwarty ma $180^\\circ - 65^\\circ = 115^\\circ$.\n\nDrugi kąt rozwarty (przy drugiej podstawie) też ma $115^\\circ$.\n\nSuma: $65^\\circ + 65^\\circ + 115^\\circ + 115^\\circ = 360^\\circ$.\n\nOdpowiedź: kąty mają $65^\\circ$, $65^\\circ$, $115^\\circ$, $115^\\circ$; ich suma to $360^\\circ$.",
        },
        {
          nr: "75",
          punkty: 2,
          tresc: "Działka ma kształt trapezu równoramiennego. Podstawy mają $12$ m i $20$ m, a każde ramię ma $7$ m. Ile metrów siatki potrzeba na ogrodzenie całej działki? **Zapisz obliczenia.**",
          rozwiazanie: "Obwód trapezu to suma wszystkich czterech boków.\n\nW trapezie równoramiennym oba ramiona mają po $7$ m.\n\nObwód: $12 + 20 + 7 + 7 = 46$ m.\n\nOdpowiedź: na ogrodzenie potrzeba $46$ m siatki.",
        },
      ],
      generatory: [
        {
          id: "trapezy-katy",
          nazwa: "Kąty trapezu",
          opis: "Oblicz kąt trapezu (zwykłego, równoramiennego albo prostokątnego), gdy znasz kąt przy tym samym ramieniu albo przy tej samej podstawie trapezu równoramiennego.",
          generuj(r) {
            const [A, B, C, D] = r.pick([["A", "B", "C", "D"], ["K", "L", "M", "N"], ["P", "Q", "R", "S"]]);
            const tryb = r.int(0, 3);
            if (tryb === 3) {
              const m = r.int(45, 80);
              const w = 180 - m;
              return {
                tresc: `Trapez prostokątny $${A}${B}${C}${D}$ ma podstawy $${A}${B}$ i $${C}${D}$, a ramię $${A}${D}$ jest do nich prostopadłe. Kąt przy wierzchołku $${B}$ ma $${st(m)}$. Ile stopni ma kąt przy wierzchołku $${C}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${C}$ (w stopniach) $=$` }],
                odpowiedz: { w },
                wynik: `$${st(w)}$`,
                rozwiazanie: [`Ramię $${A}${D}$ jest prostopadłe do podstaw, więc kąty przy $${A}$ i $${D}$ są proste.`, `Kąty przy wierzchołkach $${B}$ i $${C}$ leżą przy tym samym ramieniu $${B}${C}$, więc dają razem $180^\\circ$: $180 - ${m} = ${w}$, czyli $${st(w)}$.`],
              };
            }
            if (tryb === 0) {
              const m = r.intBez(35, 145, 90);
              const w = 180 - m;
              return {
                tresc: `W trapezie $${A}${B}${C}${D}$ podstawy $${A}${B}$ i $${C}${D}$ są równoległe. Kąt przy wierzchołku $${A}$ ma $${st(m)}$. Ile stopni ma kąt przy wierzchołku $${D}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${D}$ (w stopniach) $=$` }],
                odpowiedz: { w },
                wynik: `$${st(w)}$`,
                rozwiazanie: [`Kąty przy wierzchołkach $${A}$ i $${D}$ leżą przy tym samym ramieniu $${A}${D}$, więc dają razem $180^\\circ$.`, `$180 - ${m} = ${w}$, czyli $${st(w)}$.`],
              };
            }
            const a = r.int(45, 80);
            if (tryb === 1) {
              const w = 180 - a;
              return {
                tresc: `Trapez $${A}${B}${C}${D}$ jest równoramienny, a jego dłuższą podstawą jest $${A}${B}$. Kąt przy wierzchołku $${A}$ ma $${st(a)}$. Ile stopni ma kąt przy wierzchołku $${D}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${D}$ (w stopniach) $=$` }],
                odpowiedz: { w },
                wynik: `$${st(w)}$`,
                rozwiazanie: [`Kąty przy wierzchołkach $${A}$ i $${D}$ leżą przy tym samym ramieniu, więc dają razem $180^\\circ$.`, `$180 - ${a} = ${w}$, czyli $${st(w)}$.`],
              };
            }
            return {
              tresc: `Trapez $${A}${B}${C}${D}$ jest równoramienny, a jego podstawą jest $${A}${B}$. Kąt przy wierzchołku $${A}$ ma $${st(a)}$. Ile stopni ma kąt przy wierzchołku $${B}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `Kąt przy wierzchołku $${B}$ (w stopniach) $=$` }],
              odpowiedz: { w: a },
              wynik: `$${st(a)}$`,
              rozwiazanie: [`Oba kąty przy tej samej podstawie $${A}${B}$ trapezu równoramiennego są równe.`, `Kąt przy $${B}$ ma więc tyle samo co kąt przy $${A}$: $${st(a)}$.`],
            };
          },
        },
        {
          id: "trapezy-obwod",
          nazwa: "Obwód trapezu",
          opis: "Oblicz obwód trapezu albo brakujące ramię, gdy znasz obwód.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const a = r.int(6, 14);               // krótsza podstawa
            const b = a + r.int(4, 12);           // dłuższa podstawa
            if (tryb === 0) {
              const c = r.int(Math.max(4, Math.floor((b - a) / 2) + 1), 12); // ramiona muszą być dłuższe niż połowa różnicy podstaw
              const o = a + b + 2 * c;
              return {
                tresc: `Podstawy trapezu równoramiennego mają $${a}$ cm i $${b}$ cm, a każde jego ramię ma $${c}$ cm. Oblicz obwód tego trapezu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Obwód (w cm) $=$" }],
                odpowiedz: { w: o },
                wynik: `$${o}$ cm`,
                rozwiazanie: ["W trapezie równoramiennym oba ramiona mają tę samą długość.", `Obwód to suma czterech boków: $${a} + ${b} + ${c} + ${c} = ${o}$ cm.`],
              };
            }
            let c, d;
            do {
              c = r.int(4, 12);
              d = r.intBez(4, 12, c);
            } while (!(Math.abs(c - d) < b - a && b - a < c + d)); // trapez musi istnieć (ramiona i różnica podstaw tworzą trójkąt)
            const o = a + b + c + d;
            if (tryb === 1) {
              return {
                tresc: `Podstawy trapezu mają $${a}$ cm i $${b}$ cm, a jego ramiona $${c}$ cm i $${d}$ cm. Oblicz obwód tego trapezu.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Obwód (w cm) $=$" }],
                odpowiedz: { w: o },
                wynik: `$${o}$ cm`,
                rozwiazanie: ["Obwód to suma długości wszystkich czterech boków: dwóch podstaw i dwóch ramion.", `$${a} + ${b} + ${c} + ${d} = ${o}$ cm.`],
              };
            }
            return {
              tresc: `Obwód trapezu wynosi $${o}$ cm. Podstawy mają $${a}$ cm i $${b}$ cm, a jedno ramię ma $${c}$ cm. Ile centymetrów ma drugie ramię?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Drugie ramię (w cm) $=$" }],
              odpowiedz: { w: d },
              wynik: `$${d}$ cm`,
              rozwiazanie: [`Znamy trzy boki: $${a} + ${b} + ${c} = ${a + b + c}$ cm.`, `Drugie ramię to różnica obwodu i tej sumy: $${o} - ${a + b + c} = ${d}$ cm.`],
            };
          },
        },
        {
          id: "trapezy-rodzina",
          nazwa: "Rodzina czworokątów",
          opis: "Czy każdy kwadrat jest rombem? Czy każdy trapez jest równoległobokiem? Odpowiedz tak albo nie.",
          generuj(r) {
            let x, y;
            do { x = r.pick(FIG); y = r.pick(FIG); } while (x === y);
            const sc = sciezka(x, y);
            const jest = sc !== null;
            const tresc = r.chance()
              ? `Czy każdy ${x} jest ${NAR[y]}?`
              : `Czy to prawda, że każdy ${x} jest ${NAR[y]}?`;
            let rozwiazanie;
            if (jest) {
              rozwiazanie = [];
              for (let i = 0; i + 1 < sc.length; i++) rozwiazanie.push(`Każdy ${sc[i]} jest ${NAR[sc[i + 1]]}.`);
              rozwiazanie.push(`Zatem każdy ${x} jest ${NAR[y]}. Odpowiedź: tak.`);
            } else {
              rozwiazanie = [
                `Każdy ${y} ${CECHA[y]}.`,
                `Nie każdy ${x} musi to mieć, więc nie każdy ${x} jest ${NAR[y]}. Odpowiedź: nie.`,
              ];
            }
            return {
              tresc,
              pola: [{ id: "w", typ: "wybor", etykieta: "Odpowiedź", opcje: ["tak", "nie"] }],
              odpowiedz: { w: jest ? 0 : 1 },
              wynik: jest ? "tak" : "nie",
              rozwiazanie,
            };
          },
        },
      ],
    },
  ],
};
