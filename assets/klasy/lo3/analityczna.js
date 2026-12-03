// Klasa 3 (liceum i technikum) · rozdział 6 „Geometria analityczna” – Matematyka 3, zakres podstawowy (Pazdro).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
// Zgodnie z podstawą z 2024 r.: bez odległości punktu od prostej, bez pola trójkąta i wielokąta ze współrzędnych,
// bez punktów wspólnych prostej i okręgu z układu równań. Położenie prostej poziomej/pionowej i okręgu ocenia się
// przez porównanie odległości środka od prostej z promieniem. Przekształcenia: symetrie względem osi i początku układu
// oraz przesunięcie o wektor. Rozszerza i powtarza rozdział „Geometria analityczna” z klasy 2.
import { Q, q, texNawias } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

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

/** Para liczb w nawiasie: (3, -2) albo (1{,}5; -2), gdy któraś liczba ma przecinek. */
const para = (x, y, o, z) => `${o}${dz(x)}${Q.z(x).calkowita && Q.z(y).calkowita ? ", " : "; "}${dz(y)}${z}`;

/** Punkt w LaTeX. */
const pkt = (x, y) => para(x, y, "(", ")");

/** Współrzędne wektora w LaTeX: [3, -2]. */
const wek = (x, y) => para(x, y, "[", "]");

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

/** Równanie prostej y = ax + b. */
const prosta = (a, b) => `y = ${suma([[a, "x"], [b, ""]])}`;

/** Początek odcinka tak, by koniec (początek + d) mieścił się w [-9, 9]. */
const pocz = (r, d) => r.int(Math.max(-9, -9 - d), Math.min(9, 9 - d));

/** Nazwy końców odcinka. */
const NAZWY = [["A", "B"], ["K", "L"], ["M", "N"], ["C", "D"]];

/** Współrzędne wektora \vec{AB} w LaTeX: wAB("A", "B") = "\vec{AB}". */
const vAB = (A, B) => `\\vec{${A}${B}}`;

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 6.1 (wektory)
    {
      id: "wektory",
      nazwa: "Wektor w układzie współrzędnych",
      sciaga: [
        {
          nazwa: "Co to jest wektor",
          slownie: "Wektor to strzałka. Ma początek, koniec, długość i kierunek. Dwa wektory są równe, gdy są tak samo długie i skierowane w tę samą stronę. Możesz je narysować w różnych miejscach układu.",
          tex: "\\vec{BA}=-\\vec{AB}",
          litery: "$\\vec{AB}$ – wektor od punktu $A$ (początek) do punktu $B$ (koniec), $-\\vec{u}$ – wektor przeciwny do $\\vec{u}$.",
          przyklad: "Na rysunku wektor $\\vec{u}$ jest narysowany dwa razy. W obu miejscach jest tak samo długi i skierowany tak samo, więc to ten sam wektor. Wektor $-\\vec{u}$ jest tak samo długi, ale jego strzałka wskazuje w przeciwną stronę.",
          uwaga: "Wektor zapisujemy ze strzałką nad literami, np. $\\vec{AB}$. Kolejność liter ma znaczenie: $\\vec{BA}$ to wektor przeciwny do $\\vec{AB}$.",
          rysunek: `<svg viewBox="0 0 298 208"><path class="siatka" d="M14 14V194M44 14V194M74 14V194M104 14V194M134 14V194M164 14V194M194 14V194M224 14V194M254 14V194M284 14V194M14 194H284M14 164H284M14 134H284M14 104H284M14 74H284M14 44H284M14 14H284"/><path class="os" d="M14 164H284M44 194V14"/><path class="os" d="M278 160.5L284 164L278 167.5M40.5 20L44 14L47.5 20"/><text class="tm" x="282" y="159" text-anchor="end">x</text><text class="tm" x="50" y="23" text-anchor="start">y</text><text class="tm" x="14" y="177" text-anchor="middle">−1</text><text class="tm" x="74" y="177" text-anchor="middle">1</text><text class="tm" x="104" y="177" text-anchor="middle">2</text><text class="tm" x="134" y="177" text-anchor="middle">3</text><text class="tm" x="164" y="177" text-anchor="middle">4</text><text class="tm" x="194" y="177" text-anchor="middle">5</text><text class="tm" x="224" y="177" text-anchor="middle">6</text><text class="tm" x="254" y="177" text-anchor="middle">7</text><text class="tm" x="40" y="198" text-anchor="end">−1</text><text class="tm" x="40" y="138" text-anchor="end">1</text><text class="tm" x="40" y="108" text-anchor="end">2</text><text class="tm" x="40" y="78" text-anchor="end">3</text><text class="tm" x="40" y="48" text-anchor="end">4</text><path class="a" d="M74 134L134 104"/><path class="k" d="M134 104L126.9 112.2L123.2 104.7Z"/><path class="a" d="M164 74L224 44"/><path class="k" d="M224 44L216.9 52.2L213.2 44.7Z"/><path class="l" d="M254 104L194 134"/><path class="k" d="M194 134L201.1 125.8L204.8 133.3Z"/><text class="ta" x="98.4" y="113.4" text-anchor="end">u</text><text class="ta" x="188.4" y="53.4" text-anchor="end">u</text><text class="t" x="229.6" y="134.6" text-anchor="start">−u</text></svg>`,
        },
        {
          nazwa: "Współrzędne wektora",
          slownie: "Współrzędne wektora to dwie liczby: o ile idziesz poziomo i o ile pionowo, żeby przejść od początku do końca strzałki. Dla wektora $\\vec{AB}$ liczymy je jako różnice współrzędnych: od końca odejmujemy początek.",
          tex: "\\vec{AB}=[x_B-x_A,\\ y_B-y_A]",
          litery: "$A=(x_A, y_A)$ – początek, $B=(x_B, y_B)$ – koniec wektora.",
          przyklad: "Dla $A=(1, 2)$ i $B=(4, -1)$: $\\vec{AB}=[4-1,\\ -1-2]=[3, -3]$. Idziesz o $3$ w prawo i o $3$ w dół.",
          uwaga: "Wektor zapisujemy w nawiasie kwadratowym, a punkt w okrągłym. Wektor $\\vec{BA}$ ma współrzędne przeciwne: $\\vec{BA}=[-3, 3]$.",
          rysunek: `<svg viewBox="0 0 280 244"><path class="siatka" d="M14 14V230M50 14V230M86 14V230M122 14V230M158 14V230M194 14V230M230 14V230M266 14V230M14 230H266M14 194H266M14 158H266M14 122H266M14 86H266M14 50H266M14 14H266"/><path class="os" d="M14 158H266M50 230V14"/><path class="os" d="M260 154.5L266 158L260 161.5M46.5 20L50 14L53.5 20"/><text class="tm" x="264" y="153" text-anchor="end">x</text><text class="tm" x="56" y="23" text-anchor="start">y</text><text class="tm" x="14" y="171" text-anchor="middle">−1</text><text class="tm" x="86" y="171" text-anchor="middle">1</text><text class="tm" x="122" y="171" text-anchor="middle">2</text><text class="tm" x="230" y="171" text-anchor="middle">5</text><text class="tm" x="46" y="234" text-anchor="end">−2</text><text class="tm" x="46" y="198" text-anchor="end">−1</text><text class="tm" x="46" y="126" text-anchor="end">1</text><text class="tm" x="46" y="90" text-anchor="end">2</text><text class="tm" x="46" y="54" text-anchor="end">3</text><path class="p" d="M86 86L194 86"/><path class="p" d="M194 86L194 194"/><path class="l" d="M186 86L186 94L194 94"/><path class="a" d="M86 86L194 194"/><path class="k" d="M194 194L184 189.9L189.9 184Z"/><circle class="k" cx="86" cy="86" r="3.5"/><text class="t" x="86" y="77" text-anchor="middle">A(1, 2)</text><text class="t" x="200.3" y="210.3" text-anchor="start">B(4, −1)</text><text class="ta" x="143.5" y="99.5" text-anchor="start">3</text><text class="ta" x="199" y="144" text-anchor="start">−3</text><text class="t" x="123.6" y="144.8" text-anchor="end">[3, −3]</text></svg>`,
        },
        {
          nazwa: "Długość wektora",
          slownie: "Długość wektora to długość odcinka, który go przedstawia. Liczymy ją z twierdzenia Pitagorasa dla współrzędnych wektora.",
          tex: "|\\vec{AB}|=|AB|=\\sqrt{x^2+y^2}\\qquad\\vec{AB}=[x, y]",
          litery: "$[x, y]$ – współrzędne wektora $\\vec{AB}$.",
          przyklad: "Dla $\\vec{u}=[3, -4]$: $|\\vec{u}|=\\sqrt{3^2+(-4)^2}=\\sqrt{25}=5$.",
          uwaga: "Długość nie zależy od znaków współrzędnych, bo są podnoszone do kwadratu. Nie zapomnij o pierwiastku.",
        },
        {
          nazwa: "Długość odcinka",
          slownie: "Długość odcinka $AB$ jest równa długości wektora $\\vec{AB}$. Sprawdź, o ile punkty różnią się poziomo i pionowo, dodaj kwadraty tych różnic i wyciągnij pierwiastek.",
          tex: "|AB|=\\sqrt{(x_B-x_A)^2+(y_B-y_A)^2}",
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – końce odcinka.",
          przyklad: "Dla $A=(1, 2)$ i $B=(4, 6)$: $|AB|=\\sqrt{(4-1)^2+(6-2)^2}=\\sqrt{9+16}=5$.",
          uwaga: "Różnice podnosisz do kwadratu, więc ich kolejność nie ma znaczenia. Gdy odcinek jest poziomy albo pionowy, jego długość to po prostu różnica współrzędnych bez znaku.",
          rysunek: `<svg viewBox="0 0 266 300"><path class="siatka" d="M14 14V286M48 14V286M82 14V286M116 14V286M150 14V286M184 14V286M218 14V286M252 14V286M14 286H252M14 252H252M14 218H252M14 184H252M14 150H252M14 116H252M14 82H252M14 48H252M14 14H252"/><path class="os" d="M14 252H252M48 286V14"/><path class="os" d="M246 248.5L252 252L246 255.5M44.5 20L48 14L51.5 20"/><text class="tm" x="250" y="247" text-anchor="end">x</text><text class="tm" x="54" y="23" text-anchor="start">y</text><text class="tm" x="14" y="265" text-anchor="middle">−1</text><text class="tm" x="82" y="265" text-anchor="middle">1</text><text class="tm" x="116" y="265" text-anchor="middle">2</text><text class="tm" x="150" y="265" text-anchor="middle">3</text><text class="tm" x="184" y="265" text-anchor="middle">4</text><text class="tm" x="218" y="265" text-anchor="middle">5</text><text class="tm" x="44" y="290" text-anchor="end">−1</text><text class="tm" x="44" y="222" text-anchor="end">1</text><text class="tm" x="44" y="188" text-anchor="end">2</text><text class="tm" x="44" y="154" text-anchor="end">3</text><text class="tm" x="44" y="120" text-anchor="end">4</text><text class="tm" x="44" y="86" text-anchor="end">5</text><text class="tm" x="44" y="52" text-anchor="end">6</text><path class="p" d="M82 184L184 184"/><path class="p" d="M184 184L184 48"/><path class="a" d="M82 184L184 48"/><path class="l" d="M176 184L176 176L184 176"/><circle class="k" cx="82" cy="184" r="3.5"/><circle class="k" cx="184" cy="48" r="3.5"/><text class="t" x="82" y="203" text-anchor="middle">A(1, 2)</text><text class="t" x="190.3" y="41.7" text-anchor="start">B(4, 6)</text><text class="ta" x="136.5" y="197.5" text-anchor="start">3</text><text class="ta" x="189" y="120" text-anchor="start">4</text><text class="ta" x="129.5" y="112.5" text-anchor="end">5</text></svg>`,
        },
        {
          nazwa: "Równość i działania na wektorach",
          slownie: "Wektory są równe, gdy mają równe współrzędne. Wektory dodajemy, odejmujemy i mnożymy przez liczbę osobno po każdej współrzędnej.",
          tex: "\\vec{u}\\pm\\vec{v}=[a\\pm c,\\ b\\pm d]\\qquad k\\vec{u}=[ka,\\ kb]",
          litery: "$\\vec{u}=[a, b]$, $\\vec{v}=[c, d]$ – wektory, $k$ – liczba. Wektory $\\vec{u}$ i $\\vec{v}$ są równe, gdy $a=c$ i $b=d$.",
          przyklad: "Dla $\\vec{u}=[2, -3]$ i $\\vec{v}=[-1, 4]$: $\\vec{u}+\\vec{v}=[1, 1]$, $3\\vec{u}=[6, -9]$, $2\\vec{u}-\\vec{v}=[4-(-1),\\ -6-4]=[5, -10]$.",
          uwaga: "Mnożenie przez liczbę ujemną zmienia zwrot wektora: $-\\vec{u}=[-2, 3]$. Przy odejmowaniu uważaj na znaki: $-\\vec{v}=[1, -4]$.",
        },
        {
          nazwa: "Suma wektorów po kolei",
          slownie: "Gdy wektor kończy się tam, gdzie zaczyna się następny, ich suma prowadzi od początku pierwszego do końca drugiego.",
          tex: "\\vec{AB}+\\vec{BC}=\\vec{AC}",
          litery: "$A$, $B$, $C$ – trzy punkty. Koniec wektora $\\vec{AB}$ jest początkiem wektora $\\vec{BC}$.",
          przyklad: "Dla $A=(0, 0)$, $B=(3, 1)$ i $C=(4, 4)$: $\\vec{AB}=[3, 1]$, $\\vec{BC}=[1, 3]$, więc $\\vec{AB}+\\vec{BC}=[4, 4]=\\vec{AC}$.",
          uwaga: "Wzór działa tylko wtedy, gdy koniec pierwszego wektora jest początkiem drugiego. Suma $\\vec{AB}+\\vec{BA}=[0, 0]$ to wektor zerowy: wracasz do punktu startu.",
          rysunek: `<svg viewBox="0 0 316 244"><path class="siatka" d="M14 14V230M50 14V230M86 14V230M122 14V230M158 14V230M194 14V230M230 14V230M266 14V230M302 14V230M14 230H302M14 194H302M14 158H302M14 122H302M14 86H302M14 50H302M14 14H302"/><path class="os" d="M14 194H302M86 230V14"/><path class="os" d="M296 190.5L302 194L296 197.5M82.5 20L86 14L89.5 20"/><text class="tm" x="300" y="189" text-anchor="end">x</text><text class="tm" x="92" y="23" text-anchor="start">y</text><text class="tm" x="122" y="207" text-anchor="middle">1</text><text class="tm" x="158" y="207" text-anchor="middle">2</text><text class="tm" x="194" y="207" text-anchor="middle">3</text><text class="tm" x="230" y="207" text-anchor="middle">4</text><text class="tm" x="266" y="207" text-anchor="middle">5</text><text class="tm" x="82" y="162" text-anchor="end">1</text><text class="tm" x="82" y="126" text-anchor="end">2</text><text class="tm" x="82" y="90" text-anchor="end">3</text><text class="tm" x="82" y="54" text-anchor="end">4</text><path class="l" d="M86 194L194 158"/><path class="k" d="M194 158L185.8 165.1L183.2 157.2Z"/><path class="l" d="M194 158L230 50"/><path class="k" d="M230 50L230.8 60.8L222.9 58.2Z"/><path class="a" d="M86 194L230 50"/><path class="k" d="M230 50L225.9 60L220 54.1Z"/><circle class="k" cx="86" cy="194" r="3.5"/><circle class="k" cx="194" cy="158" r="3.5"/><circle class="k" cx="230" cy="50" r="3.5"/><text class="t" x="79.7" y="210.3" text-anchor="end">A(0, 0)</text><text class="t" x="200.3" y="174.3" text-anchor="start">B(3, 1)</text><text class="t" x="236.3" y="43.7" text-anchor="start">C(4, 4)</text><text class="t" x="168.8" y="187.3" text-anchor="middle">[3, 1]</text><text class="t" x="218" y="108" text-anchor="start">[1, 3]</text><text class="ta" x="153.8" y="117.8" text-anchor="end">[4, 4]</text></svg>`,
        },
        {
          nazwa: "Koniec wektora",
          slownie: "Gdy znasz początek $A$ i wektor $\\vec{AB}=[p, q]$, współrzędne końca $B$ dostajesz, dodając współrzędne wektora do współrzędnych punktu $A$.",
          tex: "x_B=x_A+p\\qquad y_B=y_A+q",
          litery: "$A=(x_A, y_A)$ – początek, $[p, q]$ – współrzędne wektora $\\vec{AB}$, $B=(x_B, y_B)$ – szukany koniec.",
          przyklad: "Dla $A=(2, -1)$ i $\\vec{AB}=[3, 5]$: $B=(2+3,\\ -1+5)=(5, 4)$.",
          uwaga: "Gdy znasz koniec $B$, a szukasz początku $A$, współrzędne wektora odejmujemy: $x_A=x_B-p$ i $y_A=y_B-q$.",
        },
        {
          nazwa: "Wektory a równoległobok",
          slownie: "Równoległobok to czworokąt, który ma dwie pary boków równoległych. Czworokąt $ABCD$ jest równoległobokiem, gdy $\\vec{AB}=\\vec{DC}$. Z tej równości wyznaczysz brakujący wierzchołek.",
          tex: "\\vec{AB}=\\vec{DC}\\qquad\\vec{AD}=\\vec{BC}",
          litery: "Wierzchołki $A$, $B$, $C$, $D$ idą kolejno wzdłuż obwodu czworokąta.",
          przyklad: "Dla $A=(0, 0)$, $B=(4, 1)$, $C=(5, 4)$: $\\vec{AD}=\\vec{BC}=[1, 3]$, więc $D=(1, 3)$. Sprawdzenie: $\\vec{DC}=[4, 1]=\\vec{AB}$.",
          uwaga: "Porównuj $\\vec{AB}$ z $\\vec{DC}$ (zgodnie z kolejnością wierzchołków), a nie z $\\vec{CD}$ – to wektor przeciwny.",
          rysunek: `<svg viewBox="0 0 334 232"><path class="siatka" d="M14 14V218M48 14V218M82 14V218M116 14V218M150 14V218M184 14V218M218 14V218M252 14V218M286 14V218M320 14V218M14 218H320M14 184H320M14 150H320M14 116H320M14 82H320M14 48H320M14 14H320"/><path class="os" d="M14 184H320M82 218V14"/><path class="os" d="M314 180.5L320 184L314 187.5M78.5 20L82 14L85.5 20"/><text class="tm" x="318" y="179" text-anchor="end">x</text><text class="tm" x="88" y="23" text-anchor="start">y</text><text class="tm" x="116" y="197" text-anchor="middle">1</text><text class="tm" x="150" y="197" text-anchor="middle">2</text><text class="tm" x="184" y="197" text-anchor="middle">3</text><text class="tm" x="218" y="197" text-anchor="middle">4</text><text class="tm" x="252" y="197" text-anchor="middle">5</text><text class="tm" x="286" y="197" text-anchor="middle">6</text><text class="tm" x="78" y="154" text-anchor="end">1</text><text class="tm" x="78" y="120" text-anchor="end">2</text><text class="tm" x="78" y="86" text-anchor="end">3</text><text class="tm" x="78" y="52" text-anchor="end">4</text><path class="w" d="M82 184L218 150L252 48L116 82Z"/><path class="a" d="M82 184L218 150"/><path class="k" d="M218 150L209.3 156.5L207.3 148.4Z"/><path class="a" d="M116 82L252 48"/><path class="k" d="M252 48L243.3 54.5L241.3 46.4Z"/><path class="l" d="M82 184L116 82"/><path class="k" d="M116 82L116.8 92.8L108.9 90.2Z"/><path class="l" d="M218 150L252 48"/><path class="k" d="M252 48L252.8 58.8L244.9 56.2Z"/><circle class="k" cx="82" cy="184" r="3.5"/><circle class="k" cx="218" cy="150" r="3.5"/><circle class="k" cx="252" cy="48" r="3.5"/><circle class="k" cx="116" cy="82" r="4"/><text class="t" x="75.7" y="200.3" text-anchor="end">A(0, 0)</text><text class="t" x="224.3" y="166.3" text-anchor="start">B(4, 1)</text><text class="t" x="258.3" y="41.7" text-anchor="start">C(5, 4)</text><text class="ta" x="122.3" y="98.3" text-anchor="start">D(1, 3)</text><text class="t" x="143.7" y="160.7" text-anchor="end">[4, 1]</text><text class="t" x="190.3" y="81.3" text-anchor="start">[4, 1]</text><text class="t" x="108" y="137" text-anchor="start">[1, 3]</text><text class="t" x="244" y="103" text-anchor="start">[1, 3]</text></svg>`,
        },
      ],
      jak: [
        "Współrzędne wektora $\\vec{AB}$: od współrzędnych końca $B$ odejmij współrzędne początku $A$ (osobno $x$ i $y$).",
        "Długość wektora $[x, y]$: oblicz $\\sqrt{x^2+y^2}$. Długość odcinka $AB$ to długość wektora $\\vec{AB}$.",
        "Działania na wektorach wykonuj osobno na pierwszej i na drugiej współrzędnej. Przy odejmowaniu pilnuj znaków.",
        "Brakujący wierzchołek równoległoboku $ABCD$: zapisz $\\vec{AB}=\\vec{DC}$ albo $\\vec{AD}=\\vec{BC}$ i porównaj współrzędne.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Dane są punkty $A = (-2, 3)$ i $B = (4, -1)$. Wektor $\\vec{AB}$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$[6, -4]$", "$[-6, 4]$", "$[2, 2]$", "$[6, 4]$"],
          poprawna: 0,
        },
        {
          nr: "2",
          tresc: "Wektor $\\vec{u} = [5, -12]$ ma długość równą: **Wybierz właściwą odpowiedź.**",
          opcje: ["$7$", "$17$", "$13$", "$169$"],
          poprawna: 2,
        },
        {
          nr: "3",
          tresc: "Dane są wektory $\\vec{u} = [2, -3]$ i $\\vec{v} = [-1, 4]$. Wektor $2\\vec{u} - \\vec{v}$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$[3, -2]$", "$[5, -2]$", "$[3, -10]$", "$[5, -10]$"],
          poprawna: 3,
        },
        {
          nr: "4",
          tresc: "Dane są punkty $A = (1, 2)$, $B = (4, 6)$, $C = (2, -1)$ i $D = (5, 3)$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wektory $\\vec{AB}$ i $\\vec{CD}$ są równe.", litery: "PF", poprawna: 0 },
            { tekst: "Wektor $\\vec{BA}$ ma współrzędne $[3, 4]$.", litery: "PF", poprawna: 1 },
            { tekst: "Długość wektora $\\vec{AB}$ jest równa $7$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "5",
          tresc: "Dany jest punkt $A = (1, 4)$ i wektor $\\vec{AB} = [3, -2]$. Punkt $B$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(-2, 6)$", "$(4, 2)$", "$(3, -8)$", "$(4, 6)$"],
          poprawna: 1,
        },
        {
          nr: "6",
          tresc: "Punkty $A = (-1, 0)$, $B = (3, 1)$ i $C = (4, 4)$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Wierzchołek $D$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(0, 3)$", "$(8, 5)$", "$(1, 3)$", "$(-2, -3)$"],
          poprawna: 0,
        },
        {
          nr: "7",
          tresc: "Dane są punkty $A = (-1, 2)$ i $B = (4, -10)$. Długość odcinka $AB$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$13$", "$17$", "$169$", "$7$"],
          poprawna: 0,
        },
        {
          nr: "8",
          tresc: "Dane są punkty $A = (2, -1)$, $B = (5, 3)$ i $C = (-1, 4)$. Wektor $\\vec{AB} + \\vec{BC}$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$[3, -5]$", "$[-3, 5]$", "$[9, 3]$", "$[-9, -3]$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "9",
          punkty: 2,
          tresc: "Dane są wektory $\\vec{u} = [4, 1]$ i $\\vec{v} = [3, -10]$. Wyznacz współrzędne wektora $\\vec{w} = 2\\vec{u} - \\vec{v}$ i oblicz jego długość. **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy wektor $\\vec{u}$ przez $2$: $2\\vec{u} = [8, 2]$.\n\nOdejmujemy wektor $\\vec{v}$: $\\vec{w} = [8 - 3,\\ 2 - (-10)] = [5, 12]$.\n\nDługość: $|\\vec{w}| = \\sqrt{5^2 + 12^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13$.\n\nOdpowiedź: $\\vec{w} = [5, 12]$, $|\\vec{w}| = 13$.",
        },
        {
          nr: "10",
          punkty: 3,
          tresc: "Punkty $A = (-1, -2)$, $B = (2, 2)$ i $C = (8, 2)$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Wyznacz współrzędne wierzchołka $D$ i oblicz obwód tego równoległoboku. **Zapisz obliczenia.**",
          rozwiazanie: "W równoległoboku $\\vec{AD} = \\vec{BC}$. Obliczamy $\\vec{BC} = [8 - 2,\\ 2 - 2] = [6, 0]$.\n\nStąd $D = (-1 + 6,\\ -2 + 0) = (5, -2)$.\n\nDługości boków: $\\vec{AB} = [3, 4]$, więc $|AB| = \\sqrt{9 + 16} = 5$, oraz $|BC| = |[6, 0]| = 6$.\n\nObwód: $2\\cdot(5 + 6) = 22$.\n\nOdpowiedź: $D = (5, -2)$, obwód jest równy $22$.",
        },
        {
          nr: "11",
          punkty: 2,
          tresc: "Wektory $\\vec{u} = [m + 1,\\ 8]$ i $\\vec{v} = [6,\\ n - 3]$ są równe. Oblicz $m$ i $n$ oraz długość wektora $\\vec{u}$. **Zapisz obliczenia.**",
          rozwiazanie: "Wektory są równe, gdy mają równe współrzędne. Porównujemy pierwsze współrzędne: $m + 1 = 6$, więc $m = 5$.\n\nPorównujemy drugie współrzędne: $8 = n - 3$, więc $n = 11$.\n\nWtedy $\\vec{u} = [6, 8]$ i $|\\vec{u}| = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = \\sqrt{100} = 10$.\n\nOdpowiedź: $m = 5$, $n = 11$, $|\\vec{u}| = 10$.",
        },
      ],
      generatory: [
        {
          id: "wektor-ab",
          nazwa: "Współrzędne i długość wektora",
          opis: "Oblicz współrzędne wektora o danych końcach, koniec wektora albo długość wektora.",
          generuj(r) {
            const [A, B] = r.pick(NAZWY);
            const tryb = r.pick(["wsp", "wsp", "koniec", "dlugosc"]);
            if (tryb === "dlugosc") {
              const [p, s] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [0, 5], [7, 0], [9, 12], [8, 15]]);
              const dx = p * r.znak(), dy = s * r.znak();
              const d = Math.sqrt(dx * dx + dy * dy);
              return {
                tresc: `Wektor $${vAB(A, B)} = ${wek(dx, dy)}$. Oblicz długość tego wektora.`,
                pola: [{ id: "d", typ: "liczba", etykieta: `$|${vAB(A, B)}| =$` }],
                odpowiedz: { d: q(d) },
                wynik: `$|${vAB(A, B)}| = ${d}$`,
                rozwiazanie: [
                  `Długość wektora $[x, y]$ to $\\sqrt{x^2 + y^2}$.`,
                  `$|${vAB(A, B)}| = \\sqrt{${nw(dx)}^2 + ${nw(dy)}^2} = \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${dx * dx + dy * dy}} = ${d}$.`,
                ],
              };
            }
            let dx, dy;
            do {
              dx = r.int(-9, 9);
              dy = r.int(-9, 9);
            } while (dx === 0 && dy === 0);
            const xa = pocz(r, dx), ya = pocz(r, dy), xb = xa + dx, yb = ya + dy;
            if (tryb === "wsp") {
              return {
                tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$. Podaj współrzędne wektora $${vAB(A, B)} = [x, y]$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x =$" }, { id: "y", typ: "liczba", etykieta: "$y =$" }],
                odpowiedz: { x: q(dx), y: q(dy) },
                wynik: `$${vAB(A, B)} = ${wek(dx, dy)}$`,
                rozwiazanie: [
                  `Od współrzędnych końca odejmujemy współrzędne początku: $${vAB(A, B)} = [x_${B} - x_${A},\\ y_${B} - y_${A}]$.`,
                  `$x = ${xb} - ${nw(xa)} = ${dx}$ oraz $y = ${yb} - ${nw(ya)} = ${dy}$.`,
                  `Wektor: $${vAB(A, B)} = ${wek(dx, dy)}$.`,
                ],
              };
            }
            return {
              tresc: `Dany jest punkt $${A} = ${pkt(xa, ya)}$ i wektor $${vAB(A, B)} = ${wek(dx, dy)}$. Oblicz współrzędne punktu $${B}$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: `$x_${B} =$` }, { id: "y", typ: "liczba", etykieta: `$y_${B} =$` }],
              odpowiedz: { x: q(xb), y: q(yb) },
              wynik: `$${B} = ${pkt(xb, yb)}$`,
              rozwiazanie: [
                `Współrzędne wektora dodajemy do współrzędnych początku: $x_${B} = x_${A} + ${nw(dx)}$, $y_${B} = y_${A} + ${nw(dy)}$.`,
                `$x_${B} = ${xa} + ${nw(dx)} = ${xb}$ oraz $y_${B} = ${ya} + ${nw(dy)} = ${yb}$.`,
                `Punkt: $${B} = ${pkt(xb, yb)}$.`,
              ],
            };
          },
        },
        {
          id: "wektor-dzialania",
          nazwa: "Działania na wektorach",
          opis: "Oblicz współrzędne wektora k·u + l·v dla danych wektorów u i v.",
          generuj(r) {
            const [a, b, c, d] = [r.int(-5, 5), r.int(-5, 5), r.int(-5, 5), r.int(-5, 5)];
            const k = r.intBez(-3, 3, 0), l = r.intBez(-3, 3, 0);
            const wx = k * a + l * c, wy = k * b + l * d;
            return {
              tresc: `Dane są wektory $\\vec{u} = ${wek(a, b)}$ i $\\vec{v} = ${wek(c, d)}$. Oblicz współrzędne wektora $\\vec{w} = ${suma([[k, "\\vec{u}"], [l, "\\vec{v}"]])}$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$w_x =$" }, { id: "y", typ: "liczba", etykieta: "$w_y =$" }],
              odpowiedz: { x: q(wx), y: q(wy) },
              wynik: `$\\vec{w} = ${wek(wx, wy)}$`,
              rozwiazanie: [
                `Mnożymy wektory przez liczby: $${suma([[k, "\\vec{u}"]])} = ${wek(k * a, k * b)}$ oraz $${suma([[l, "\\vec{v}"]])} = ${wek(l * c, l * d)}$.`,
                `Dodajemy współrzędne: $w_x = ${nw(k * a)} + ${nw(l * c)} = ${wx}$ oraz $w_y = ${nw(k * b)} + ${nw(l * d)} = ${wy}$.`,
                `Wektor: $\\vec{w} = ${wek(wx, wy)}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.1 (podział odcinka)
    {
      id: "podzial-odcinka",
      nazwa: "Podział odcinka",
      sciaga: [
        {
          nazwa: "Środek odcinka (powtórka)",
          slownie: "Środek $S$ odcinka $AB$ leży w połowie drogi od $A$ do $B$, czyli $\\vec{AS}=\\frac{1}{2}\\vec{AB}$. Jego współrzędne to średnie współrzędnych końców.",
          tex: "x_S=\\frac{x_A+x_B}{2}\\qquad y_S=\\frac{y_A+y_B}{2}",
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – końce odcinka, $S=(x_S, y_S)$ – jego środek.",
          przyklad: "Dla $A=(-2, 3)$ i $B=(6, -1)$: $S=\\left(\\frac{-2+6}{2},\\ \\frac{3+(-1)}{2}\\right)=(2, 1)$.",
          uwaga: "Gdy znasz środek $S$ i koniec $A$, drugi koniec to $B=2S-A$, czyli $x_B=2x_S-x_A$ i $y_B=2y_S-y_A$.",
          rysunek: `<svg viewBox="0 0 308 196"><path class="siatka" d="M14 14V182M42 14V182M70 14V182M98 14V182M126 14V182M154 14V182M182 14V182M210 14V182M238 14V182M266 14V182M294 14V182M14 182H294M14 154H294M14 126H294M14 98H294M14 70H294M14 42H294M14 14H294"/><path class="os" d="M14 126H294M98 182V14"/><path class="os" d="M288 122.5L294 126L288 129.5M94.5 20L98 14L101.5 20"/><text class="tm" x="292" y="121" text-anchor="end">x</text><text class="tm" x="104" y="23" text-anchor="start">y</text><text class="tm" x="14" y="139" text-anchor="middle">−3</text><text class="tm" x="42" y="139" text-anchor="middle">−2</text><text class="tm" x="70" y="139" text-anchor="middle">−1</text><text class="tm" x="126" y="139" text-anchor="middle">1</text><text class="tm" x="154" y="139" text-anchor="middle">2</text><text class="tm" x="182" y="139" text-anchor="middle">3</text><text class="tm" x="210" y="139" text-anchor="middle">4</text><text class="tm" x="266" y="139" text-anchor="middle">6</text><text class="tm" x="94" y="186" text-anchor="end">−2</text><text class="tm" x="94" y="158" text-anchor="end">−1</text><text class="tm" x="94" y="102" text-anchor="end">1</text><text class="tm" x="94" y="46" text-anchor="end">3</text><path class="l" d="M42 42L266 154"/><path class="l" d="M99.8 66.4L96.2 73.6"/><path class="l" d="M211.8 122.4L208.2 129.6"/><circle class="k" cx="42" cy="42" r="3.5"/><circle class="k" cx="266" cy="154" r="3.5"/><circle class="k" cx="154" cy="98" r="4"/><text class="t" x="42" y="33" text-anchor="middle">A(−2, 3)</text><text class="t" x="266" y="173" text-anchor="middle">B(6, −1)</text><text class="ta" x="160.3" y="91.7" text-anchor="start">S(2, 1)</text></svg>`,
        },
        {
          nazwa: "Podział odcinka w stosunku",
          slownie: "Punkt $P$ leży na odcinku $AB$ i dzieli go w stosunku $|AP|:|PB|=m:n$. Odcinek $AB$ ma wtedy $m+n$ równych części, a $AP$ to $m$ z nich.",
          tex: "\\vec{AP}=\\frac{m}{m+n}\\vec{AB}\\qquad P=A+\\vec{AP}",
          litery: "$m$, $n$ – liczby dodatnie ze stosunku, $\\frac{m}{m+n}$ – jaką część odcinka $AB$ stanowi odcinek $AP$.",
          przyklad: "Dla $A=(1, 2)$, $B=(7, 8)$ i stosunku $1:2$: $\\vec{AB}=[6, 6]$, $\\vec{AP}=\\frac{1}{3}[6, 6]=[2, 2]$, więc $P=(1+2,\\ 2+2)=(3, 4)$.",
          uwaga: "Kolejność w stosunku ma znaczenie: pierwsza liczba odnosi się do odcinka $AP$ (od punktu $A$). Dla stosunku $2:1$ ten sam odcinek dałby punkt bliższy $B$.",
          rysunek: `<svg viewBox="0 0 308 308"><path class="siatka" d="M14 14V294M42 14V294M70 14V294M98 14V294M126 14V294M154 14V294M182 14V294M210 14V294M238 14V294M266 14V294M294 14V294M14 294H294M14 266H294M14 238H294M14 210H294M14 182H294M14 154H294M14 126H294M14 98H294M14 70H294M14 42H294M14 14H294"/><path class="os" d="M14 266H294M42 294V14"/><path class="os" d="M288 262.5L294 266L288 269.5M38.5 20L42 14L45.5 20"/><text class="tm" x="292" y="261" text-anchor="end">x</text><text class="tm" x="48" y="23" text-anchor="start">y</text><text class="tm" x="14" y="279" text-anchor="middle">−1</text><text class="tm" x="70" y="279" text-anchor="middle">1</text><text class="tm" x="98" y="279" text-anchor="middle">2</text><text class="tm" x="126" y="279" text-anchor="middle">3</text><text class="tm" x="154" y="279" text-anchor="middle">4</text><text class="tm" x="182" y="279" text-anchor="middle">5</text><text class="tm" x="210" y="279" text-anchor="middle">6</text><text class="tm" x="238" y="279" text-anchor="middle">7</text><text class="tm" x="266" y="279" text-anchor="middle">8</text><text class="tm" x="38" y="298" text-anchor="end">−1</text><text class="tm" x="38" y="242" text-anchor="end">1</text><text class="tm" x="38" y="214" text-anchor="end">2</text><text class="tm" x="38" y="186" text-anchor="end">3</text><text class="tm" x="38" y="158" text-anchor="end">4</text><text class="tm" x="38" y="130" text-anchor="end">5</text><text class="tm" x="38" y="102" text-anchor="end">6</text><text class="tm" x="38" y="74" text-anchor="end">7</text><text class="tm" x="38" y="46" text-anchor="end">8</text><path class="a" d="M70 210L126 154"/><path class="l" d="M126 154L238 42"/><path class="l" d="M95.2 179.2L100.8 184.8"/><path class="l" d="M151.2 123.2L156.8 128.8"/><path class="l" d="M207.2 67.2L212.8 72.8"/><circle class="k" cx="70" cy="210" r="3.5"/><circle class="k" cx="238" cy="42" r="3.5"/><circle class="k" cx="126" cy="154" r="4"/><text class="t" x="76.3" y="226.3" text-anchor="start">A(1, 2)</text><text class="t" x="244.3" y="35.7" text-anchor="start">B(7, 8)</text><text class="ta" x="132.3" y="170.3" text-anchor="start">P(3, 4)</text><text class="ta" x="103.6" y="197.6" text-anchor="start">1 część</text><text class="t" x="187.6" y="113.6" text-anchor="start">2 części</text></svg>`,
        },
        {
          nazwa: "Podział na równe części",
          slownie: "Punkty dzielące odcinek $AB$ na $n$ równych części to $A+\\frac{k}{n}\\vec{AB}$ dla $k=1, 2, \\ldots, n-1$.",
          tex: "P_k=A+\\frac{k}{n}\\vec{AB}\\qquad k=1,\\ \\ldots,\\ n-1",
          litery: "$n$ – liczba części, $P_k$ – $k$-ty punkt podziału licząc od $A$.",
          przyklad: "Dla $A=(0, 0)$, $B=(9, 6)$ i $n=3$: $\\frac{1}{3}\\vec{AB}=[3, 2]$, więc $P_1=(3, 2)$ i $P_2=(6, 4)$.",
          uwaga: "Dla $n=2$ dostajesz środek odcinka. Punktów podziału jest o jeden mniej niż części.",
          rysunek: `<svg viewBox="0 0 340 236"><path class="siatka" d="M14 14V222M40 14V222M66 14V222M92 14V222M118 14V222M144 14V222M170 14V222M196 14V222M222 14V222M248 14V222M274 14V222M300 14V222M326 14V222M14 222H326M14 196H326M14 170H326M14 144H326M14 118H326M14 92H326M14 66H326M14 40H326M14 14H326"/><path class="os" d="M14 196H326M66 222V14"/><path class="os" d="M320 192.5L326 196L320 199.5M62.5 20L66 14L69.5 20"/><text class="tm" x="324" y="191" text-anchor="end">x</text><text class="tm" x="72" y="23" text-anchor="start">y</text><text class="tm" x="92" y="209" text-anchor="middle">1</text><text class="tm" x="118" y="209" text-anchor="middle">2</text><text class="tm" x="144" y="209" text-anchor="middle">3</text><text class="tm" x="170" y="209" text-anchor="middle">4</text><text class="tm" x="196" y="209" text-anchor="middle">5</text><text class="tm" x="222" y="209" text-anchor="middle">6</text><text class="tm" x="248" y="209" text-anchor="middle">7</text><text class="tm" x="274" y="209" text-anchor="middle">8</text><text class="tm" x="300" y="209" text-anchor="middle">9</text><text class="tm" x="62" y="174" text-anchor="end">1</text><text class="tm" x="62" y="148" text-anchor="end">2</text><text class="tm" x="62" y="122" text-anchor="end">3</text><text class="tm" x="62" y="96" text-anchor="end">4</text><text class="tm" x="62" y="70" text-anchor="end">5</text><text class="tm" x="62" y="44" text-anchor="end">6</text><path class="l" d="M66 196L300 40"/><path class="l" d="M102.8 166.7L107.2 173.3"/><path class="l" d="M180.8 114.7L185.2 121.3"/><path class="l" d="M258.8 62.7L263.2 69.3"/><circle class="k" cx="66" cy="196" r="3.5"/><circle class="k" cx="300" cy="40" r="3.5"/><circle class="k" cx="144" cy="144" r="4"/><circle class="k" cx="222" cy="92" r="4"/><text class="t" x="59.7" y="212.3" text-anchor="end">A(0, 0)</text><text class="t" x="300" y="31" text-anchor="middle">B(9, 6)</text><text class="ta" x="150.3" y="160.3" text-anchor="start">P₁(3, 2)</text><text class="ta" x="228.3" y="108.3" text-anchor="start">P₂(6, 4)</text></svg>`,
        },
      ],
      jak: [
        "Oblicz współrzędne wektora $\\vec{AB}$.",
        "Dla stosunku $|AP|:|PB|=m:n$ oblicz $\\vec{AP}=\\frac{m}{m+n}\\vec{AB}$ (pomnóż obie współrzędne wektora przez ułamek).",
        "Dodaj współrzędne wektora $\\vec{AP}$ do współrzędnych punktu $A$ – dostajesz punkt $P$.",
        "Sprawdź wynik: punkt $P$ powinien leżeć między $A$ i $B$, bliżej tego końca, który odpowiada mniejszej liczbie ze stosunku.",
      ],
      zadania: [
        {
          nr: "12",
          tresc: "Dane są punkty $A = (-3, 5)$ i $B = (7, -1)$. Środek odcinka $AB$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, 4)$", "$(5, -3)$", "$(2, 2)$", "$(10, -6)$"],
          poprawna: 2,
        },
        {
          nr: "13",
          tresc: "Punkt $P$ leży na odcinku $AB$, gdzie $A = (1, -2)$ i $B = (10, 4)$, oraz $|AP| : |PB| = 1 : 2$. Punkt $P$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(7, 2)$", "$(4, 0)$", "$(3, 2)$", "$(5{,}5; 1)$"],
          poprawna: 1,
        },
        {
          nr: "14",
          tresc: "Punkt $S = (1, -1)$ jest środkiem odcinka $AB$, gdzie $A = (-2, 6)$. Punkt $B$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, -8)$", "$(-5, 13)$", "$(0{,}5; 2{,}5)$", "$(3, -7)$"],
          poprawna: 0,
        },
        {
          nr: "15",
          tresc: "Dane są punkty $A = (0, 0)$, $B = (12, 6)$, $P = (4, 2)$ i $Q = (8, 4)$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Punkt $P$ jest środkiem odcinka $AB$.", litery: "PF", poprawna: 1 },
            { tekst: "Punkt $Q$ dzieli odcinek $AB$ w stosunku $|AQ| : |QB| = 2 : 1$.", litery: "PF", poprawna: 0 },
            { tekst: "Punkt $Q$ jest środkiem odcinka $PB$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "16",
          tresc: "Punkt $P$ leży na odcinku $AB$, gdzie $A = (2, -1)$ i $B = (10, 7)$, oraz $|AP| : |PB| = 3 : 1$. Punkt $P$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, 1)$", "$(6, 3)$", "$(6, 6)$", "$(8, 5)$"],
          poprawna: 3,
        },
        {
          nr: "17",
          tresc: "Punkt $P$ leży na odcinku $AB$, gdzie $A = (-4, 1)$ i $B = (6, -4)$, oraz $|AP| : |PB| = 2 : 3$. Punkt $P$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(2, -2)$", "$(1; -1{,}5)$", "$(0, -1)$", "$(-2, 0)$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "18",
          punkty: 2,
          tresc: "Dane są punkty $A = (-4, 1)$ i $B = (8, 10)$. Punkty $P$ i $Q$ dzielą odcinek $AB$ na trzy odcinki równej długości, przy czym $P$ leży bliżej $A$. Oblicz współrzędne punktów $P$ i $Q$ oraz długość odcinka $AP$. **Zapisz obliczenia.**",
          rozwiazanie: "Obliczamy wektor $\\vec{AB} = [8 - (-4),\\ 10 - 1] = [12, 9]$.\n\nOdcinek podzielono na $3$ równe części: $\\vec{AP} = \\frac{1}{3}\\vec{AB} = [4, 3]$, więc $P = (-4 + 4,\\ 1 + 3) = (0, 4)$.\n\nDla punktu $Q$: $\\vec{AQ} = \\frac{2}{3}\\vec{AB} = [8, 6]$, więc $Q = (-4 + 8,\\ 1 + 6) = (4, 7)$.\n\nDługość: $|AP| = |[4, 3]| = \\sqrt{16 + 9} = 5$.\n\nOdpowiedź: $P = (0, 4)$, $Q = (4, 7)$, $|AP| = 5$.",
        },
        {
          nr: "19",
          punkty: 3,
          tresc: "Punkt $S = (2, 1)$ jest środkiem odcinka $AB$, gdzie $A = (-1, -3)$. Wyznacz współrzędne punktu $B$ i oblicz długość odcinka $AB$. Następnie wyznacz współrzędne punktu $P$ leżącego na odcinku $AB$, takiego że $|AP| : |PB| = 1 : 3$. **Zapisz obliczenia.**",
          rozwiazanie: "Ze wzoru na środek: $x_B = 2\\cdot 2 - (-1) = 5$ oraz $y_B = 2\\cdot 1 - (-3) = 5$, czyli $B = (5, 5)$.\n\nWektor $\\vec{AB} = [5 - (-1),\\ 5 - (-3)] = [6, 8]$, więc $|AB| = \\sqrt{36 + 64} = 10$.\n\nDla stosunku $1:3$ mamy $\\vec{AP} = \\frac{1}{1+3}\\vec{AB} = \\frac{1}{4}[6, 8] = \\left[\\frac{3}{2}, 2\\right]$.\n\nStąd $P = \\left(-1 + \\frac{3}{2},\\ -3 + 2\\right) = \\left(\\frac{1}{2}, -1\\right)$.\n\nOdpowiedź: $B = (5, 5)$, $|AB| = 10$, $P = \\left(\\frac{1}{2}, -1\\right)$.",
        },
      ],
      generatory: [
        {
          id: "podzial-stosunek",
          nazwa: "Podział w stosunku",
          opis: "Oblicz współrzędne punktu dzielącego odcinek w danym stosunku.",
          generuj(r) {
            const [m, n] = r.pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [1, 4], [4, 1], [1, 2], [2, 1]]);
            const s = m + n;
            let tx, ty;
            do {
              tx = r.int(-3, 3);
              ty = r.int(-3, 3);
            } while (tx === 0 && ty === 0);
            const dx = s * tx, dy = s * ty;
            const xa = pocz(r, dx), ya = pocz(r, dy), xb = xa + dx, yb = ya + dy;
            const xp = xa + m * tx, yp = ya + m * ty;
            const [A, B] = r.pick(NAZWY);
            return {
              tresc: `Punkt $P$ leży na odcinku $${A}${B}$, gdzie $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$, oraz $|${A}P| : |P${B}| = ${m} : ${n}$. Oblicz współrzędne punktu $P$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x_P =$" }, { id: "y", typ: "liczba", etykieta: "$y_P =$" }],
              odpowiedz: { x: q(xp), y: q(yp) },
              wynik: `$P = ${pkt(xp, yp)}$`,
              rozwiazanie: [
                `Wektor $${vAB(A, B)} = [${xb} - ${nw(xa)},\\ ${yb} - ${nw(ya)}] = ${wek(dx, dy)}$.`,
                `Odcinek ma $${m} + ${n} = ${s}$ równych części, a $${A}P$ to $${m}$ z nich: $\\vec{${A}P} = \\frac{${m}}{${s}}${vAB(A, B)} = ${wek(m * tx, m * ty)}$.`,
                `Dodajemy do punktu $${A}$: $P = (${xa} + ${nw(m * tx)},\\ ${ya} + ${nw(m * ty)}) = ${pkt(xp, yp)}$.`,
              ],
            };
          },
        },
        {
          id: "podzial-rowne-czesci",
          nazwa: "Podział na równe części",
          opis: "Oblicz współrzędne jednego z punktów dzielących odcinek na 3 albo 4 równe części.",
          generuj(r) {
            const n = r.pick([3, 4]);
            const k = r.int(1, n - 1);
            let tx, ty;
            do {
              tx = r.int(-3, 3);
              ty = r.int(-3, 3);
            } while (tx === 0 && ty === 0);
            const dx = n * tx, dy = n * ty;
            const xa = pocz(r, dx), ya = pocz(r, dy), xb = xa + dx, yb = ya + dy;
            const xp = xa + k * tx, yp = ya + k * ty;
            const nazwy = ["P", "Q", "R"].slice(0, n - 1);
            const L = nazwy[k - 1];
            const slowa = n === 3 ? "trzy" : "cztery";
            return {
              tresc: `Dane są punkty $A = ${pkt(xa, ya)}$ i $B = ${pkt(xb, yb)}$. Punkty ${nazwy.map((x) => `$${x}$`).join(", ")} dzielą odcinek $AB$ na ${slowa} odcinki równej długości (kolejno od punktu $A$). Oblicz współrzędne punktu $${L}$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: `$x_${L} =$` }, { id: "y", typ: "liczba", etykieta: `$y_${L} =$` }],
              odpowiedz: { x: q(xp), y: q(yp) },
              wynik: `$${L} = ${pkt(xp, yp)}$`,
              rozwiazanie: [
                `Wektor $\\vec{AB} = [${xb} - ${nw(xa)},\\ ${yb} - ${nw(ya)}] = ${wek(dx, dy)}$.`,
                `Jedna część to $\\frac{1}{${n}}\\vec{AB} = ${wek(tx, ty)}$. Punkt $${L}$ jest ${k}. punktem podziału: $\\vec{A${L}} = ${k}\\cdot ${wek(tx, ty)} = ${wek(k * tx, k * ty)}$.`,
                `$${L} = (${xa} + ${nw(k * tx)},\\ ${ya} + ${nw(k * ty)}) = ${pkt(xp, yp)}$.`,
              ],
            };
          },
        },
        {
          id: "odcinek-srodek-dlugosc",
          nazwa: "Środek i długość odcinka",
          opis: "Oblicz środek odcinka, drugi koniec odcinka (gdy znasz środek) albo długość odcinka.",
          generuj(r) {
            const [A, B] = r.pick(NAZWY);
            const tryb = r.pick(["srodek", "srodek", "koniec", "dlugosc"]);
            if (tryb === "dlugosc") {
              const [p, s] = r.pick([[3, 4], [4, 3], [6, 8], [8, 6], [5, 12], [12, 5], [0, 5], [7, 0], [9, 12], [8, 15], [0, 9], [6, 0]]);
              const dx = p * r.znak(), dy = s * r.znak();
              const xa = pocz(r, dx), ya = pocz(r, dy), xb = xa + dx, yb = ya + dy;
              const d = Math.sqrt(dx * dx + dy * dy);
              return {
                tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$. Oblicz długość odcinka $${A}${B}$.`,
                pola: [{ id: "d", typ: "liczba", etykieta: `$|${A}${B}| =$` }],
                odpowiedz: { d: q(d) },
                wynik: `$|${A}${B}| = ${d}$`,
                rozwiazanie: [
                  `Długość odcinka: $|${A}${B}| = \\sqrt{(x_${B} - x_${A})^2 + (y_${B} - y_${A})^2}$.`,
                  `$|${A}${B}| = \\sqrt{(${xb} - ${nw(xa)})^2 + (${yb} - ${nw(ya)})^2} = \\sqrt{${nw(dx)}^2 + ${nw(dy)}^2} = \\sqrt{${dx * dx + dy * dy}} = ${d}$.`,
                ],
              };
            }
            let dx, dy;
            do {
              dx = tryb === "srodek" && r.chance(0.25) ? r.int(-7, 7) : 2 * r.int(-4, 4);
              dy = tryb === "srodek" && r.chance(0.25) ? r.int(-7, 7) : 2 * r.int(-4, 4);
            } while (dx === 0 && dy === 0);
            const xa = pocz(r, dx), ya = pocz(r, dy), xb = xa + dx, yb = ya + dy;
            const xs = q(xa + xb, 2), ys = q(ya + yb, 2);
            if (tryb === "srodek") {
              return {
                tresc: `Dane są punkty $${A} = ${pkt(xa, ya)}$ i $${B} = ${pkt(xb, yb)}$. Oblicz współrzędne środka $S$ odcinka $${A}${B}$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x_S =$" }, { id: "y", typ: "liczba", etykieta: "$y_S =$" }],
                odpowiedz: { x: xs, y: ys },
                wynik: `$S = ${pkt(xs, ys)}$`,
                rozwiazanie: [
                  "Współrzędne środka odcinka to średnie arytmetyczne współrzędnych jego końców.",
                  `$x_S = \\frac{${xa} + ${nw(xb)}}{2} = ${dz(xs)}$ oraz $y_S = \\frac{${ya} + ${nw(yb)}}{2} = ${dz(ys)}$.`,
                  `Środek: $S = ${pkt(xs, ys)}$.`,
                ],
              };
            }
            return {
              tresc: `Punkt $S = ${pkt(xs, ys)}$ jest środkiem odcinka $${A}${B}$, gdzie $${A} = ${pkt(xa, ya)}$. Oblicz współrzędne punktu $${B}$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: `$x_${B} =$` }, { id: "y", typ: "liczba", etykieta: `$y_${B} =$` }],
              odpowiedz: { x: q(xb), y: q(yb) },
              wynik: `$${B} = ${pkt(xb, yb)}$`,
              rozwiazanie: [
                `Ze wzoru na środek: $x_S = \\frac{x_${A} + x_${B}}{2}$, więc $x_${B} = 2x_S - x_${A}$. Tak samo $y_${B} = 2y_S - y_${A}$.`,
                `$x_${B} = 2\\cdot ${nw(xs)} - ${nw(xa)} = ${xb}$ oraz $y_${B} = 2\\cdot ${nw(ys)} - ${nw(ya)} = ${yb}$.`,
                `Punkt: $${B} = ${pkt(xb, yb)}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.2
    {
      id: "proste",
      nazwa: "Proste w układzie współrzędnych",
      sciaga: [
        {
          nazwa: "Przypomnienie: równanie prostej",
          slownie: "Prosta niepionowa ma równanie $y=ax+b$. Liczba $a$ to współczynnik kierunkowy: mówi, jak stromo prosta idzie (w górę dla $a>0$, w dół dla $a<0$). Liczba $b$ to rzędna punktu, w którym prosta przecina oś $OY$. Współczynnik $a$ obliczasz z dwóch punktów, a $b$ z podstawienia współrzędnych jednego z nich.",
          tex: "y=ax+b\\qquad a=\\frac{y_B-y_A}{x_B-x_A}",
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – dwa punkty prostej.",
          przyklad: "Dla $A=(1, 2)$ i $B=(3, 8)$: $a=\\frac{8-2}{3-1}=3$. Z $2=3\\cdot 1+b$ mamy $b=-1$, czyli $y=3x-1$.",
          uwaga: "Prosta pionowa $x=c$ nie ma współczynnika kierunkowego, a prosta pozioma $y=c$ ma $a=0$.",
        },
        {
          nazwa: "Równanie ogólne prostej",
          slownie: "To inny zapis prostej: wszystkie wyrazy po jednej stronie, a zero po drugiej. Żeby odczytać współczynnik kierunkowy, wyznacz z równania $y$.",
          tex: "Ax+By+C=0\\qquad y=-\\frac{A}{B}x-\\frac{C}{B}",
          litery: "$A$, $B$, $C$ – liczby ($A$ i $B$ nie są jednocześnie równe $0$). Wzór na $y$ działa, gdy $B\\neq 0$.",
          przyklad: "Z $2x+y-4=0$ mamy $y=-2x+4$. Z $x-2y+6=0$ mamy $-2y=-x-6$, czyli $y=\\frac{1}{2}x+3$.",
          uwaga: "Gdy dzielisz obie strony przez liczbę ujemną, zmieniają się znaki wszystkich wyrazów. Dla $B=0$ prosta jest pionowa, np. $x-3=0$ to prosta $x=3$.",
        },
        {
          nazwa: "Proste równoległe",
          slownie: "Proste równoległe nigdy się nie przecinają. Dwie proste niepionowe są równoległe, gdy mają ten sam współczynnik kierunkowy. Proste pionowe $x=c_1$ i $x=c_2$ też są równoległe.",
          tex: "a_1=a_2\\qquad b_1\\neq b_2",
          litery: "$y=a_1x+b_1$ i $y=a_2x+b_2$ – dwie proste.",
          przyklad: "Proste $y=3x-2$ i $y=3x+5$ są równoległe, bo obie mają $a=3$.",
          uwaga: "Gdy także $b_1=b_2$, to proste się pokrywają – to jedna prosta, a nie dwie proste równoległe.",
          rysunek: `<svg viewBox="0 0 226 314"><path class="siatka" d="M14 14V300M36 14V300M58 14V300M80 14V300M102 14V300M124 14V300M146 14V300M168 14V300M190 14V300M212 14V300M14 300H212M14 278H212M14 256H212M14 234H212M14 212H212M14 190H212M14 168H212M14 146H212M14 124H212M14 102H212M14 80H212M14 58H212M14 36H212M14 14H212"/><path class="os" d="M14 212H212M102 300V14"/><path class="os" d="M206 208.5L212 212L206 215.5M98.5 20L102 14L105.5 20"/><text class="tm" x="210" y="207" text-anchor="end">x</text><text class="tm" x="108" y="23" text-anchor="start">y</text><text class="tm" x="14" y="225" text-anchor="middle">−4</text><text class="tm" x="36" y="225" text-anchor="middle">−3</text><text class="tm" x="80" y="225" text-anchor="middle">−1</text><text class="tm" x="124" y="225" text-anchor="middle">1</text><text class="tm" x="146" y="225" text-anchor="middle">2</text><text class="tm" x="168" y="225" text-anchor="middle">3</text><text class="tm" x="190" y="225" text-anchor="middle">4</text><text class="tm" x="98" y="260" text-anchor="end">−2</text><text class="tm" x="98" y="238" text-anchor="end">−1</text><text class="tm" x="98" y="194" text-anchor="end">1</text><text class="tm" x="98" y="172" text-anchor="end">2</text><text class="tm" x="98" y="150" text-anchor="end">3</text><text class="tm" x="98" y="106" text-anchor="end">5</text><text class="tm" x="98" y="84" text-anchor="end">6</text><text class="tm" x="98" y="62" text-anchor="end">7</text><text class="tm" x="98" y="40" text-anchor="end">8</text><path class="a" d="M87.3 300L182.7 14"/><path class="l" d="M36 300L131.3 14"/><text class="tm" x="163" y="95" text-anchor="start">y = 3x − 2</text><text class="tm" x="88.7" y="128" text-anchor="end">y = 3x + 5</text></svg>`,
        },
        {
          nazwa: "Proste prostopadłe",
          slownie: "Proste prostopadłe przecinają się pod kątem prostym. Dwie proste o współczynnikach kierunkowych $a_1$ i $a_2$ są prostopadłe, gdy $a_1\\cdot a_2=-1$. Prosta pozioma jest prostopadła do prostej pionowej.",
          tex: "a_1\\cdot a_2=-1\\qquad a_2=-\\frac{1}{a_1}",
          litery: "$a_1$, $a_2$ – współczynniki kierunkowe prostych.",
          przyklad: "Do prostej $y=\\frac{2}{3}x+1$ prostopadła ma $a_2=-\\frac{3}{2}$, bo $\\frac{2}{3}\\cdot\\left(-\\frac{3}{2}\\right)=-1$.",
          uwaga: "Trzeba odwrócić liczbę i zmienić znak. Sama zmiana znaku ($-\\frac{2}{3}$) albo samo odwrócenie ($\\frac{3}{2}$) nie wystarcza. Prosta prostopadła do $y=4$ to prosta pionowa $x=c$.",
          rysunek: `<svg viewBox="0 0 268 298"><path class="siatka" d="M14 14V284M44 14V284M74 14V284M104 14V284M134 14V284M164 14V284M194 14V284M224 14V284M254 14V284M14 284H254M14 254H254M14 224H254M14 194H254M14 164H254M14 134H254M14 104H254M14 74H254M14 44H254M14 14H254"/><path class="os" d="M14 194H254M134 284V14"/><path class="os" d="M248 190.5L254 194L248 197.5M130.5 20L134 14L137.5 20"/><text class="tm" x="252" y="189" text-anchor="end">x</text><text class="tm" x="140" y="23" text-anchor="start">y</text><text class="tm" x="14" y="207" text-anchor="middle">−4</text><text class="tm" x="44" y="207" text-anchor="middle">−3</text><text class="tm" x="104" y="207" text-anchor="middle">−1</text><text class="tm" x="194" y="207" text-anchor="middle">2</text><text class="tm" x="224" y="207" text-anchor="middle">3</text><text class="tm" x="130" y="288" text-anchor="end">−3</text><text class="tm" x="130" y="258" text-anchor="end">−2</text><text class="tm" x="130" y="228" text-anchor="end">−1</text><text class="tm" x="130" y="138" text-anchor="end">2</text><text class="tm" x="130" y="108" text-anchor="end">3</text><text class="tm" x="130" y="78" text-anchor="end">4</text><text class="tm" x="130" y="48" text-anchor="end">5</text><path class="l" d="M14 244L254 84"/><path class="a" d="M34 14L214 284"/><path class="l" d="M141.5 159L136.5 151.5L129 156.5"/><circle class="k" cx="134" cy="164" r="3.5"/><text class="t" x="248.4" y="78.4" text-anchor="end">a₁ = 2/3</text><text class="ta" x="43" y="18" text-anchor="start">a₂ = −3/2</text><text class="tm" x="17" y="269" text-anchor="start">a₁ · a₂ = −1</text></svg>`,
        },
        {
          nazwa: "Prosta przez dany punkt",
          slownie: "Prosta o współczynniku $a$ przechodząca przez punkt $P$ ma równanie $y=a(x-x_P)+y_P$. Dla prostej równoległej bierzesz to samo $a$, dla prostopadłej $a_2=-\\frac{1}{a_1}$.",
          tex: "y=a(x-x_P)+y_P",
          litery: "$P=(x_P, y_P)$ – punkt, przez który ma przechodzić prosta, $a$ – jej współczynnik kierunkowy.",
          przyklad: "Prosta równoległa do $y=2x+1$ przez $P=(3, 4)$: $y=2(x-3)+4=2x-2$. Prostopadła: $y=-\\frac{1}{2}(x-3)+4=-\\frac{1}{2}x+\\frac{11}{2}$.",
          uwaga: "Możesz też podstawić współrzędne $P$ do $y=ax+b$ i obliczyć $b$ – wynik będzie ten sam.",
          rysunek: `<svg viewBox="0 0 288 314"><path class="siatka" d="M14 14V300M40 14V300M66 14V300M92 14V300M118 14V300M144 14V300M170 14V300M196 14V300M222 14V300M248 14V300M274 14V300M14 300H274M14 274H274M14 248H274M14 222H274M14 196H274M14 170H274M14 144H274M14 118H274M14 92H274M14 66H274M14 40H274M14 14H274"/><path class="os" d="M14 248H274M66 300V14"/><path class="os" d="M268 244.5L274 248L268 251.5M62.5 20L66 14L69.5 20"/><text class="tm" x="272" y="243" text-anchor="end">x</text><text class="tm" x="72" y="23" text-anchor="start">y</text><text class="tm" x="14" y="261" text-anchor="middle">−2</text><text class="tm" x="118" y="261" text-anchor="middle">2</text><text class="tm" x="144" y="261" text-anchor="middle">3</text><text class="tm" x="170" y="261" text-anchor="middle">4</text><text class="tm" x="196" y="261" text-anchor="middle">5</text><text class="tm" x="222" y="261" text-anchor="middle">6</text><text class="tm" x="248" y="261" text-anchor="middle">7</text><text class="tm" x="62" y="304" text-anchor="end">−2</text><text class="tm" x="62" y="278" text-anchor="end">−1</text><text class="tm" x="62" y="200" text-anchor="end">2</text><text class="tm" x="62" y="174" text-anchor="end">3</text><text class="tm" x="62" y="148" text-anchor="end">4</text><text class="tm" x="62" y="122" text-anchor="end">5</text><text class="tm" x="62" y="70" text-anchor="end">7</text><text class="tm" x="62" y="44" text-anchor="end">8</text><path class="p" d="M27 300L170 14"/><path class="a" d="M66 300L209 14"/><path class="a" d="M14 79L274 209"/><path class="l" d="M148 136L156.1 140L152 148"/><circle class="k" cx="144" cy="144" r="4"/><text class="ta" x="163" y="148" text-anchor="start">P(3, 4)</text><text class="tm" x="152.8" y="35.8" text-anchor="end">y = 2x + 1</text><text class="tm" x="215" y="18" text-anchor="start">y = 2x − 2</text><text class="tm" x="243.8" y="210.2" text-anchor="end">y = −x/2 + 11/2</text></svg>`,
        },
        {
          nazwa: "Punkt przecięcia prostych",
          slownie: "Punkt wspólny dwóch prostych leży na obu z nich. Przyrównaj prawe strony ich równań, policz $x$, a potem $y$.",
          tex: "a_1x+b_1=a_2x+b_2",
          litery: "$y=a_1x+b_1$ i $y=a_2x+b_2$ – równania dwóch prostych, które się przecinają ($a_1\\neq a_2$).",
          przyklad: "Dla $y=2x-1$ i $y=-x+5$: $2x-1=-x+5$, więc $3x=6$ i $x=2$. Wtedy $y=2\\cdot 2-1=3$. Punkt przecięcia to $(2, 3)$.",
          uwaga: "Sprawdź wynik w drugim równaniu: $-2+5=3$. Proste równoległe nie mają punktu wspólnego (po przyrównaniu wychodzi np. $3=5$).",
          rysunek: `<svg viewBox="0 0 224 308"><path class="siatka" d="M14 14V294M42 14V294M70 14V294M98 14V294M126 14V294M154 14V294M182 14V294M210 14V294M14 294H210M14 266H210M14 238H210M14 210H210M14 182H210M14 154H210M14 126H210M14 98H210M14 70H210M14 42H210M14 14H210"/><path class="os" d="M14 210H210M42 294V14"/><path class="os" d="M204 206.5L210 210L204 213.5M38.5 20L42 14L45.5 20"/><text class="tm" x="208" y="205" text-anchor="end">x</text><text class="tm" x="48" y="23" text-anchor="start">y</text><text class="tm" x="14" y="223" text-anchor="middle">−1</text><text class="tm" x="70" y="223" text-anchor="middle">1</text><text class="tm" x="98" y="223" text-anchor="middle">2</text><text class="tm" x="126" y="223" text-anchor="middle">3</text><text class="tm" x="154" y="223" text-anchor="middle">4</text><text class="tm" x="38" y="298" text-anchor="end">−3</text><text class="tm" x="38" y="186" text-anchor="end">1</text><text class="tm" x="38" y="158" text-anchor="end">2</text><text class="tm" x="38" y="130" text-anchor="end">3</text><text class="tm" x="38" y="102" text-anchor="end">4</text><text class="tm" x="38" y="46" text-anchor="end">6</text><path class="a" d="M14 294L154 14"/><path class="l" d="M14 42L210 238"/><circle class="k" cx="98" cy="126" r="4"/><text class="ta" x="111" y="130" text-anchor="start">(2, 3)</text><text class="tm" x="144.2" y="56.2" text-anchor="start">y = 2x − 1</text><text class="tm" x="157" y="200" text-anchor="end">y = −x + 5</text></svg>`,
        },
        {
          nazwa: "Symetralna odcinka",
          slownie: "Symetralna odcinka $AB$ to prosta prostopadła do $AB$, przechodząca przez środek $S$ tego odcinka. Każdy jej punkt jest tak samo oddalony od $A$ i od $B$.",
          tex: "a=-\\frac{1}{a_{AB}}\\qquad y_S=ax_S+b",
          litery: "$a_{AB}$ – współczynnik kierunkowy prostej $AB$, $S=(x_S, y_S)$ – środek odcinka.",
          przyklad: "Dla $A=(0, 1)$ i $B=(4, 3)$: $a_{AB}=\\frac{1}{2}$, więc $a=-2$. Środek $S=(2, 2)$, z $2=-2\\cdot 2+b$ mamy $b=6$: symetralna to $y=-2x+6$.",
          uwaga: "Współczynnik symetralnej liczysz z prostej $AB$, ale $b$ wyznaczasz z punktu $S$ – nie z $A$ ani $B$.",
          rysunek: `<svg viewBox="0 0 252 284"><path class="siatka" d="M14 14V270M46 14V270M78 14V270M110 14V270M142 14V270M174 14V270M206 14V270M238 14V270M14 270H238M14 238H238M14 206H238M14 174H238M14 142H238M14 110H238M14 78H238M14 46H238M14 14H238"/><path class="os" d="M14 238H238M46 270V14"/><path class="os" d="M232 234.5L238 238L232 241.5M42.5 20L46 14L49.5 20"/><text class="tm" x="236" y="233" text-anchor="end">x</text><text class="tm" x="52" y="23" text-anchor="start">y</text><text class="tm" x="14" y="251" text-anchor="middle">−1</text><text class="tm" x="78" y="251" text-anchor="middle">1</text><text class="tm" x="110" y="251" text-anchor="middle">2</text><text class="tm" x="174" y="251" text-anchor="middle">4</text><text class="tm" x="206" y="251" text-anchor="middle">5</text><text class="tm" x="42" y="274" text-anchor="end">−1</text><text class="tm" x="42" y="210" text-anchor="end">1</text><text class="tm" x="42" y="178" text-anchor="end">2</text><text class="tm" x="42" y="146" text-anchor="end">3</text><text class="tm" x="42" y="114" text-anchor="end">4</text><text class="tm" x="42" y="82" text-anchor="end">5</text><path class="l" d="M46 206L174 142"/><path class="a" d="M30 14L158 270"/><path class="l" d="M118 170L122.1 178L114 182"/><path class="l" d="M76.2 186.4L79.8 193.6"/><path class="l" d="M140.2 154.4L143.8 161.6"/><circle class="k" cx="46" cy="206" r="3.5"/><circle class="k" cx="174" cy="142" r="3.5"/><circle class="k" cx="110" cy="174" r="4"/><text class="t" x="52.3" y="222.3" text-anchor="start">A(0, 1)</text><text class="t" x="180.3" y="135.7" text-anchor="start">B(4, 3)</text><text class="ta" x="131" y="178" text-anchor="start">S(2, 2)</text><text class="ta" x="70" y="82" text-anchor="start">y = −2x + 6</text></svg>`,
        },
      ],
      jak: [
        "Gdy prosta jest dana dwoma punktami, oblicz $a=\\frac{y_B-y_A}{x_B-x_A}$.",
        "Prosta równoległa ma ten sam współczynnik $a$. Prosta prostopadła ma $a_2=-\\frac{1}{a_1}$.",
        "Podstaw współrzędne punktu, przez który ma przechodzić szukana prosta, do $y=ax+b$ i oblicz $b$.",
        "Symetralna odcinka: wyznacz środek odcinka i współczynnik prostopadły do $AB$, potem $b$ z podstawienia środka.",
        "Równanie ogólne $Ax+By+C=0$ zamień na $y=ax+b$: zostaw $By$ po jednej stronie i podziel przez $B$.",
        "Punkt przecięcia dwóch prostych: przyrównaj prawe strony równań $y=ax+b$, policz $x$, potem $y$.",
        "Sprawdź wynik: współrzędne danego punktu muszą spełniać równanie szukanej prostej.",
      ],
      zadania: [
        {
          nr: "20",
          tresc: "Prosta równoległa do prostej $y = -2x + 5$ i przechodząca przez punkt $P = (3, 1)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = \\frac{1}{2}x - \\frac{1}{2}$", "$y = -2x + 7$", "$y = -2x + 1$", "$y = 2x - 5$"],
          poprawna: 1,
        },
        {
          nr: "21",
          tresc: "Prosta prostopadła do prostej $y = 3x - 4$ i przechodząca przez punkt $P = (6, 1)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = 3x - 17$", "$y = \\frac{1}{3}x - 1$", "$y = -3x + 19$", "$y = -\\frac{1}{3}x + 3$"],
          poprawna: 3,
        },
        {
          nr: "22",
          tresc: "Proste $y = (2m + 1)x - 3$ oraz $y = -\\frac{1}{3}x + 4$ są prostopadłe. Liczba $m$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$1$", "$3$", "$-2$", "$-\\frac{2}{3}$"],
          poprawna: 0,
        },
        {
          nr: "23",
          tresc: "Dane są proste $k: y = 2x - 3$, $l: y = 2x + 5$ oraz $m: y = -\\frac{1}{2}x + 1$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Punkt $(2, 1)$ leży na prostej $k$.", litery: "PF", poprawna: 0 },
            { tekst: "Prosta $m$ jest prostopadła do prostej $l$.", litery: "PF", poprawna: 0 },
            { tekst: "Prosta $l$ jest prostopadła do prostej $k$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "24",
          tresc: "Prosta prostopadła do prostej $y = 4$ i przechodząca przez punkt $(-3, 7)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = 7$", "$x = -3$", "$x = 7$", "$y = -3$"],
          poprawna: 1,
        },
        {
          nr: "25",
          tresc: "Symetralna odcinka o końcach $A = (1, 2)$ i $B = (5, 4)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$y = \\frac{1}{2}x + \\frac{3}{2}$", "$y = 2x - 3$", "$y = -2x + 9$", "$y = -2x + 3$"],
          poprawna: 2,
        },
        {
          nr: "26",
          tresc: "Prosta o równaniu $2x + y - 4 = 0$ ma współczynnik kierunkowy równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$-2$", "$4$", "$-\\frac{1}{2}$", "$2$"],
          poprawna: 0,
        },
        {
          nr: "27",
          tresc: "Prosta $y = 2x - 1$ przecina prostą $y = -x + 5$ w punkcie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(3, 2)$", "$(2, 3)$", "$(1, 4)$", "$(3, 5)$"],
          poprawna: 1,
        },
        {
          nr: "28",
          tresc: "Prosta prostopadła do prostej $x = 5$ i przechodząca przez punkt $(2, -3)$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$x = 2$", "$y = 2$", "$x = -3$", "$y = -3$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "29",
          punkty: 3,
          tresc: "Prosta $k$ ma równanie $y = \\frac{2}{3}x - 1$. Wyznacz równanie prostej $l$ prostopadłej do $k$ i przechodzącej przez punkt $P = (4, -5)$. Sprawdź, czy punkt $Q = (2, -2)$ leży na prostej $l$. **Zapisz obliczenia.**",
          rozwiazanie: "Prosta $k$ ma $a_1 = \\frac{2}{3}$. Dla prostej prostopadłej $a_2 = -\\frac{1}{a_1} = -\\frac{3}{2}$.\n\nPodstawiamy punkt $P$ do $y = -\\frac{3}{2}x + b$: $-5 = -\\frac{3}{2}\\cdot 4 + b = -6 + b$, więc $b = 1$.\n\nRównanie prostej $l$: $y = -\\frac{3}{2}x + 1$.\n\nDla punktu $Q$: $-\\frac{3}{2}\\cdot 2 + 1 = -2$, a rzędna punktu $Q$ to $-2$. Równanie jest spełnione.\n\nOdpowiedź: $l: y = -\\frac{3}{2}x + 1$, punkt $Q$ leży na prostej $l$.",
        },
        {
          nr: "30",
          punkty: 3,
          tresc: "Dane są punkty $A = (-1, 3)$ i $B = (5, 1)$. Wyznacz równanie symetralnej odcinka $AB$. Wykaż, że punkt $C = (1, -1)$ leży na tej symetralnej i że $|CA| = |CB|$. **Zapisz obliczenia.**",
          rozwiazanie: "Współczynnik prostej $AB$: $a_{AB} = \\frac{1 - 3}{5 - (-1)} = \\frac{-2}{6} = -\\frac{1}{3}$. Symetralna jest prostopadła do $AB$, więc $a = 3$.\n\nŚrodek odcinka: $S = \\left(\\frac{-1 + 5}{2},\\ \\frac{3 + 1}{2}\\right) = (2, 2)$.\n\nZ $2 = 3\\cdot 2 + b$ mamy $b = -4$, więc symetralna ma równanie $y = 3x - 4$.\n\nDla punktu $C$: $3\\cdot 1 - 4 = -1$, więc $C$ leży na symetralnej.\n\n$|CA| = \\sqrt{(-1 - 1)^2 + (3 - (-1))^2} = \\sqrt{4 + 16} = \\sqrt{20}$ oraz $|CB| = \\sqrt{(5 - 1)^2 + (1 - (-1))^2} = \\sqrt{16 + 4} = \\sqrt{20}$.\n\nOdpowiedź: symetralna ma równanie $y = 3x - 4$, punkt $C$ leży na niej i $|CA| = |CB|$.",
        },
        {
          nr: "31",
          punkty: 3,
          tresc: "Dane są proste $k: y = 2x - 1$ oraz $l: y = -x + 5$. Wyznacz współrzędne punktu $P$, w którym przecinają się te proste. Napisz równanie prostej $m$ prostopadłej do prostej $k$ i przechodzącej przez punkt $P$. **Zapisz obliczenia.**",
          rozwiazanie: "Punkt wspólny leży na obu prostych, więc przyrównujemy prawe strony: $2x - 1 = -x + 5$, czyli $3x = 6$ i $x = 2$.\n\nStąd $y = 2\\cdot 2 - 1 = 3$, więc $P = (2, 3)$. Sprawdzenie w drugim równaniu: $-2 + 5 = 3$.\n\nProsta $k$ ma $a_1 = 2$. Prosta prostopadła ma $a_2 = -\\frac{1}{2}$.\n\nPunkt $P$ leży na prostej $m$: $3 = -\\frac{1}{2}\\cdot 2 + b = -1 + b$, więc $b = 4$.\n\nOdpowiedź: $P = (2, 3)$, $m: y = -\\frac{1}{2}x + 4$.",
        },
      ],
      generatory: [
        {
          id: "prosta-przez-punkt",
          nazwa: "Równoległa lub prostopadła",
          opis: "Prosta k jest dana dwoma punktami. Wyznacz prostą równoległą albo prostopadłą do k, przechodzącą przez punkt P.",
          generuj(r) {
            const dx = r.intBez(-4, 4, 0), dy = r.intBez(-4, 4, 0);
            const xa = r.int(-5, 5), ya = r.int(-5, 5), xb = xa + dx, yb = ya + dy;
            const a1 = q(dy, dx);
            const prostopadla = r.chance();
            const a2 = prostopadla ? q(1).div(a1).neg() : a1;
            let x0, y0;
            do {
              x0 = r.int(-4, 4);
              y0 = r.int(-6, 6);
            } while (!prostopadla && q(y0).eq(q(ya).add(a1.mul(x0 - xa))));   // punkt P nie leży na prostej k (inaczej l = k)
            const b2 = q(y0).sub(a2.mul(x0));
            const krok2 = prostopadla
              ? `Prosta prostopadła ma $a_2 = -\\frac{1}{a_1} = ${a2.tex()}$.`
              : `Prosta równoległa ma ten sam współczynnik: $a_2 = a_1 = ${a1.tex()}$.`;
            return {
              tresc: `Prosta $k$ przechodzi przez punkty $A = ${pkt(xa, ya)}$ i $B = ${pkt(xb, yb)}$. Wyznacz równanie prostej $l$ ${prostopadla ? "prostopadłej" : "równoległej"} do $k$ i przechodzącej przez punkt $P = ${pkt(x0, y0)}$. Prosta $l$ ma równanie $y = ax + b$.`,
              pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }],
              odpowiedz: { a: a2, b: b2 },
              wynik: `$${prosta(a2, b2)}$`,
              rozwiazanie: [
                `Współczynnik prostej $k$: $a_1 = \\frac{y_B - y_A}{x_B - x_A} = \\frac{${yb} - ${nw(ya)}}{${xb} - ${nw(xa)}} = ${a1.tex()}$.`,
                krok2,
                `Punkt $P$ leży na prostej $l$: $${y0} = ${texNawias(a2)}\\cdot ${nw(x0)} + b$, stąd $b = ${b2.tex()}$.`,
                `Równanie prostej $l$: $${prosta(a2, b2)}$.`,
              ],
            };
          },
        },
        {
          id: "symetralna-odcinka",
          nazwa: "Symetralna odcinka",
          opis: "Wyznacz równanie symetralnej odcinka o danych końcach (współczynniki a i b).",
          generuj(r) {
            const u = r.intBez(-4, 4, 0), v = r.intBez(-4, 4, 0);
            const xa = pocz(r, 2 * u), ya = pocz(r, 2 * v);
            const xb = xa + 2 * u, yb = ya + 2 * v;
            const xs = xa + u, ys = ya + v;
            const aAB = q(v, u);
            const a = q(1).div(aAB).neg();
            const b = q(ys).sub(a.mul(xs));
            return {
              tresc: `Dane są punkty $A = ${pkt(xa, ya)}$ i $B = ${pkt(xb, yb)}$. Wyznacz równanie symetralnej odcinka $AB$ w postaci $y = ax + b$.`,
              pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }],
              odpowiedz: { a, b },
              wynik: `$${prosta(a, b)}$`,
              rozwiazanie: [
                `Środek odcinka: $S = \\left(\\frac{${xa} + ${nw(xb)}}{2},\\ \\frac{${ya} + ${nw(yb)}}{2}\\right) = ${pkt(xs, ys)}$.`,
                `Prosta $AB$: $a_{AB} = \\frac{${yb} - ${nw(ya)}}{${xb} - ${nw(xa)}} = ${aAB.tex()}$. Symetralna jest prostopadła, więc $a = -\\frac{1}{a_{AB}} = ${a.tex()}$.`,
                `Środek $S$ leży na symetralnej: $${ys} = ${texNawias(a)}\\cdot ${nw(xs)} + b$, stąd $b = ${b.tex()}$.`,
                `Symetralna: $${prosta(a, b)}$.`,
              ],
            };
          },
        },
        {
          id: "przeciecie-prostych",
          nazwa: "Punkt przecięcia prostych",
          opis: "Oblicz współrzędne punktu wspólnego dwóch prostych danych równaniami y = ax + b.",
          generuj(r) {
            const x0 = r.int(-4, 4), y0 = r.int(-6, 6);
            const a1 = r.intBez(-3, 3, 0), a2 = r.intBez(-3, 3, 0, a1);
            const b1 = y0 - a1 * x0, b2 = y0 - a2 * x0;
            return {
              tresc: `Proste $k: ${prosta(a1, b1)}$ oraz $l: ${prosta(a2, b2)}$ przecinają się w punkcie $P$. Oblicz współrzędne punktu $P$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x_P =$" }, { id: "y", typ: "liczba", etykieta: "$y_P =$" }],
              odpowiedz: { x: q(x0), y: q(y0) },
              wynik: `$P = ${pkt(x0, y0)}$`,
              rozwiazanie: [
                `W punkcie przecięcia obie proste mają takie samo $y$, więc przyrównujemy prawe strony: $${suma([[a1, "x"], [b1, ""]])} = ${suma([[a2, "x"], [b2, ""]])}$.`,
                `Wyrazy z $x$ przenosimy na lewą stronę, a liczby na prawą: $${suma([[a1 - a2, "x"]])} = ${b2 - b1}$, stąd $x = ${x0}$.`,
                `Obliczamy $y$ z równania prostej $k$: $y = ${texNawias(a1)}\\cdot ${nw(x0)}${b1 === 0 ? "" : b1 > 0 ? ` + ${b1}` : ` - ${-b1}`} = ${y0}$. Sprawdzenie w prostej $l$: $y = ${texNawias(a2)}\\cdot ${nw(x0)}${b2 === 0 ? "" : b2 > 0 ? ` + ${b2}` : ` - ${-b2}`} = ${y0}$.`,
                `Punkt przecięcia: $P = ${pkt(x0, y0)}$.`,
              ],
            };
          },
        },
        {
          id: "rownanie-ogolne",
          nazwa: "Równanie ogólne prostej",
          opis: "Zapisz prostą danej równaniem ogólnym Ax + By + C = 0 w postaci y = ax + b.",
          generuj(r) {
            const A = r.intBez(-6, 6, 0), B = r.intBez(-4, 4, 0), C = r.int(-9, 9);
            const a = q(-A, B), b = q(-C, B);
            return {
              tresc: `Prosta ma równanie $${suma([[A, "x"], [B, "y"], [C, ""]])} = 0$. Zapisz to równanie w postaci $y = ax + b$.`,
              pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }],
              odpowiedz: { a, b },
              wynik: `$${prosta(a, b)}$`,
              rozwiazanie: [
                `Wyraz z $y$ zostawiamy po lewej stronie, a pozostałe wyrazy przenosimy na prawą stronę ze zmienionymi znakami: $${suma([[B, "y"]])} = ${suma([[-A, "x"], [-C, ""]])}$.`,
                `Dzielimy obie strony przez $${texNawias(B)}$: $${prosta(a, b)}$.`,
                `Zatem $a = ${a.tex()}$ oraz $b = ${b.tex()}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.5
    {
      id: "okrag-i-prosta",
      nazwa: "Równanie okręgu. Prosta i okrąg",
      sciaga: [
        {
          nazwa: "Równanie okręgu (powtórka)",
          slownie: "Okrąg to wszystkie punkty, które są w tej samej odległości $r$ (promień) od punktu $S$ (środek). Jego równanie ma postać $(x-a)^2+(y-b)^2=r^2$. Środek i promień odczytujesz wprost z równania.",
          tex: "(x-a)^2+(y-b)^2=r^2",
          litery: "$S=(a, b)$ – środek okręgu, $r>0$ – promień.",
          przyklad: "Okrąg o środku $(2, -3)$ i promieniu $4$: $(x-2)^2+(y+3)^2=16$.",
          uwaga: "Znaki w nawiasach są przeciwne do współrzędnych środka, a po prawej stronie stoi $r^2$, nie $r$.",
          rysunek: `<svg viewBox="0 0 308 308"><path class="siatka" d="M14 14V294M42 14V294M70 14V294M98 14V294M126 14V294M154 14V294M182 14V294M210 14V294M238 14V294M266 14V294M294 14V294M14 294H294M14 266H294M14 238H294M14 210H294M14 182H294M14 154H294M14 126H294M14 98H294M14 70H294M14 42H294M14 14H294"/><path class="os" d="M14 70H294M98 294V14"/><path class="os" d="M288 66.5L294 70L288 73.5M94.5 20L98 14L101.5 20"/><text class="tm" x="292" y="65" text-anchor="end">x</text><text class="tm" x="104" y="23" text-anchor="start">y</text><text class="tm" x="14" y="83" text-anchor="middle">−3</text><text class="tm" x="42" y="83" text-anchor="middle">−2</text><text class="tm" x="126" y="83" text-anchor="middle">1</text><text class="tm" x="154" y="83" text-anchor="middle">2</text><text class="tm" x="182" y="83" text-anchor="middle">3</text><text class="tm" x="210" y="83" text-anchor="middle">4</text><text class="tm" x="266" y="83" text-anchor="middle">6</text><text class="tm" x="94" y="298" text-anchor="end">−8</text><text class="tm" x="94" y="270" text-anchor="end">−7</text><text class="tm" x="94" y="214" text-anchor="end">−5</text><text class="tm" x="94" y="186" text-anchor="end">−4</text><text class="tm" x="94" y="158" text-anchor="end">−3</text><text class="tm" x="94" y="130" text-anchor="end">−2</text><text class="tm" x="94" y="102" text-anchor="end">−1</text><text class="tm" x="94" y="46" text-anchor="end">1</text><circle class="a" cx="154" cy="154" r="112" fill="none"/><path class="l" d="M154 154L266 154"/><circle class="k" cx="154" cy="154" r="4"/><circle class="k" cx="266" cy="154" r="3.5"/><text class="t" x="154" y="173" text-anchor="middle">S(2, −3)</text><text class="ta" x="210" y="168" text-anchor="middle">r = 4</text></svg>`,
        },
        {
          nazwa: "Odległość środka od prostej",
          slownie: "Odcięta punktu to jego współrzędna $x$, a rzędna to współrzędna $y$. Dla prostej poziomej $y=c$ odległość środka $S=(a, b)$ to $|b-c|$, a dla prostej pionowej $x=c$ to $|a-c|$. Jest to różnica odpowiednich współrzędnych (bez znaku).",
          tex: "y=c:\\ d=|b-c|\\qquad x=c:\\ d=|a-c|",
          litery: "$d$ – odległość środka okręgu od prostej, $S=(a, b)$ – środek.",
          przyklad: "Dla $S=(1, -2)$ i prostej $y=1$: $d=|-2-1|=3$. Dla prostej $x=8$: $d=|1-8|=7$.",
          uwaga: "Do prostej poziomej liczysz różnicę rzędnych, a do pionowej – różnicę odciętych.",
        },
        {
          nazwa: "Liczba punktów wspólnych",
          slownie: "Gdy $d<r$, prosta przecina okrąg w dwóch punktach. Gdy $d=r$, prosta dotyka okręgu w jednym punkcie – nazywamy ją styczną do okręgu. Gdy $d>r$, prosta leży poza okręgiem i nie ma z nim punktów wspólnych.",
          tex: "d<r:\\ 2\\text{ punkty}\\qquad d=r:\\ 1\\text{ punkt}\\qquad d>r:\\ 0\\text{ punktów}",
          litery: "$d$ – odległość środka od prostej, $r$ – promień okręgu.",
          przyklad: "Okrąg $(x-1)^2+(y+2)^2=25$ ma $S=(1, -2)$ i $r=5$. Prosta $y=1$: $d=|-2-1|=3<5$, dwa punkty. Prosta $x=6$: $d=|1-6|=5=r$, styczna. Prosta $y=-9$: $d=|-2-(-9)|=7>5$, brak punktów.",
          uwaga: "Porównuj $d$ z promieniem $r$, a nie z $r^2$. W równaniu okręgu stoi $r^2$, więc najpierw oblicz $r$.",
          rysunek: `<svg viewBox="0 0 336 336"><path class="siatka" d="M14 14V322M36 14V322M58 14V322M80 14V322M102 14V322M124 14V322M146 14V322M168 14V322M190 14V322M212 14V322M234 14V322M256 14V322M278 14V322M300 14V322M322 14V322M14 322H322M14 300H322M14 278H322M14 256H322M14 234H322M14 212H322M14 190H322M14 168H322M14 146H322M14 124H322M14 102H322M14 80H322M14 58H322M14 36H322M14 14H322"/><path class="os" d="M14 102H322M124 322V14"/><path class="os" d="M316 98.5L322 102L316 105.5M120.5 20L124 14L127.5 20"/><text class="tm" x="320" y="97" text-anchor="end">x</text><text class="tm" x="130" y="23" text-anchor="start">y</text><text class="tm" x="14" y="115" text-anchor="middle">−5</text><text class="tm" x="58" y="115" text-anchor="middle">−3</text><text class="tm" x="80" y="115" text-anchor="middle">−2</text><text class="tm" x="102" y="115" text-anchor="middle">−1</text><text class="tm" x="168" y="115" text-anchor="middle">2</text><text class="tm" x="190" y="115" text-anchor="middle">3</text><text class="tm" x="212" y="115" text-anchor="middle">4</text><text class="tm" x="234" y="115" text-anchor="middle">5</text><text class="tm" x="278" y="115" text-anchor="middle">7</text><text class="tm" x="300" y="115" text-anchor="middle">8</text><text class="tm" x="120" y="326" text-anchor="end">−10</text><text class="tm" x="120" y="282" text-anchor="end">−8</text><text class="tm" x="120" y="238" text-anchor="end">−6</text><text class="tm" x="120" y="216" text-anchor="end">−5</text><text class="tm" x="120" y="194" text-anchor="end">−4</text><text class="tm" x="120" y="172" text-anchor="end">−3</text><text class="tm" x="120" y="150" text-anchor="end">−2</text><text class="tm" x="120" y="128" text-anchor="end">−1</text><text class="tm" x="120" y="62" text-anchor="end">2</text><circle class="l" cx="146" cy="146" r="110" fill="none"/><path class="a" d="M14 80L322 80"/><path class="a" d="M256 322L256 14"/><path class="a" d="M14 300L322 300"/><path class="p" d="M146 146L146 80"/><path class="p" d="M146 146L256 146"/><path class="p" d="M146 146L146 300"/><circle class="k" cx="146" cy="146" r="4"/><circle class="k" cx="58" cy="80" r="3.5"/><circle class="k" cx="234" cy="80" r="3.5"/><circle class="k" cx="256" cy="146" r="3.5"/><text class="t" x="151.6" y="140.4" text-anchor="start">S(1, −2)</text><text class="t" x="151" y="95" text-anchor="start">d = 3</text><text class="t" x="201" y="161" text-anchor="middle">d = r = 5</text><text class="t" x="151" y="227" text-anchor="start">d = 7</text><text class="ta" x="314.3" y="72.3" text-anchor="end">y = 1</text><text class="ta" x="260.2" y="28.2" text-anchor="start">x = 6</text><text class="ta" x="317.8" y="314.2" text-anchor="end">y = −9</text></svg>`,
        },
        {
          nazwa: "Styczne poziome i pionowe",
          slownie: "Okrąg o środku $S=(a, b)$ i promieniu $r$ ma cztery styczne równoległe do osi układu: dwie poziome i dwie pionowe.",
          tex: "y=b\\pm r\\qquad x=a\\pm r",
          litery: "$S=(a, b)$ – środek, $r$ – promień.",
          przyklad: "Dla okręgu $(x-3)^2+(y+1)^2=4$: $S=(3, -1)$, $r=2$. Styczne: $y=1$, $y=-3$, $x=5$, $x=1$.",
          uwaga: "Styczna pozioma ma równanie $y=\\ldots$ (wynika z rzędnej środka), a pionowa $x=\\ldots$ (z odciętej).",
          rysunek: `<svg viewBox="0 0 300 300"><path class="siatka" d="M14 14V286M48 14V286M82 14V286M116 14V286M150 14V286M184 14V286M218 14V286M252 14V286M286 14V286M14 286H286M14 252H286M14 218H286M14 184H286M14 150H286M14 116H286M14 82H286M14 48H286M14 14H286"/><path class="os" d="M14 116H286M48 286V14"/><path class="os" d="M280 112.5L286 116L280 119.5M44.5 20L48 14L51.5 20"/><text class="tm" x="284" y="111" text-anchor="end">x</text><text class="tm" x="54" y="23" text-anchor="start">y</text><text class="tm" x="14" y="129" text-anchor="middle">−1</text><text class="tm" x="116" y="129" text-anchor="middle">2</text><text class="tm" x="150" y="129" text-anchor="middle">3</text><text class="tm" x="184" y="129" text-anchor="middle">4</text><text class="tm" x="252" y="129" text-anchor="middle">6</text><text class="tm" x="44" y="290" text-anchor="end">−5</text><text class="tm" x="44" y="256" text-anchor="end">−4</text><text class="tm" x="44" y="188" text-anchor="end">−2</text><text class="tm" x="44" y="154" text-anchor="end">−1</text><text class="tm" x="44" y="52" text-anchor="end">2</text><circle class="l" cx="150" cy="150" r="68" fill="none"/><path class="a" d="M14 82L286 82"/><path class="a" d="M14 218L286 218"/><path class="a" d="M82 286L82 14"/><path class="a" d="M218 286L218 14"/><circle class="k" cx="150" cy="82" r="3.5"/><circle class="k" cx="150" cy="218" r="3.5"/><circle class="k" cx="82" cy="150" r="3.5"/><circle class="k" cx="218" cy="150" r="3.5"/><circle class="k" cx="150" cy="150" r="4"/><text class="t" x="150" y="167" text-anchor="middle">S(3, −1)</text><text class="ta" x="281.8" y="96.2" text-anchor="end">y = 1</text><text class="ta" x="281.8" y="232.2" text-anchor="end">y = −3</text><text class="ta" x="86.2" y="28.2" text-anchor="start">x = 1</text><text class="ta" x="222.2" y="28.2" text-anchor="start">x = 5</text></svg>`,
        },
        {
          nazwa: "Okrąg styczny do osi",
          slownie: "Okrąg jest styczny do osi $OX$, gdy promień jest równy odległości środka od tej osi, czyli $r=|b|$. Do osi $OY$ jest styczny, gdy $r=|a|$.",
          tex: "OX:\\ r=|b|\\qquad OY:\\ r=|a|",
          litery: "$S=(a, b)$ – środek okręgu, $r$ – promień.",
          przyklad: "Okrąg o środku $S=(3, -4)$ styczny do osi $OY$ ma $r=|3|=3$, więc $(x-3)^2+(y+4)^2=9$.",
          uwaga: "Do osi $OX$ liczy się rzędna środka, a do osi $OY$ – odcięta. Łatwo je pomylić. Okrąg styczny do obu osi ma $|a|=|b|=r$.",
          rysunek: `<svg viewBox="0 0 308 280"><path class="siatka" d="M14 14V266M42 14V266M70 14V266M98 14V266M126 14V266M154 14V266M182 14V266M210 14V266M238 14V266M266 14V266M294 14V266M14 266H294M14 238H294M14 210H294M14 182H294M14 154H294M14 126H294M14 98H294M14 70H294M14 42H294M14 14H294"/><path class="os" d="M14 42H294M98 266V14"/><path class="os" d="M288 38.5L294 42L288 45.5M94.5 20L98 14L101.5 20"/><text class="tm" x="292" y="37" text-anchor="end">x</text><text class="tm" x="104" y="23" text-anchor="start">y</text><text class="tm" x="14" y="55" text-anchor="middle">−3</text><text class="tm" x="42" y="55" text-anchor="middle">−2</text><text class="tm" x="70" y="55" text-anchor="middle">−1</text><text class="tm" x="126" y="55" text-anchor="middle">1</text><text class="tm" x="154" y="55" text-anchor="middle">2</text><text class="tm" x="182" y="55" text-anchor="middle">3</text><text class="tm" x="210" y="55" text-anchor="middle">4</text><text class="tm" x="238" y="55" text-anchor="middle">5</text><text class="tm" x="266" y="55" text-anchor="middle">6</text><text class="tm" x="94" y="270" text-anchor="end">−8</text><text class="tm" x="94" y="242" text-anchor="end">−7</text><text class="tm" x="94" y="214" text-anchor="end">−6</text><text class="tm" x="94" y="186" text-anchor="end">−5</text><text class="tm" x="94" y="158" text-anchor="end">−4</text><text class="tm" x="94" y="130" text-anchor="end">−3</text><text class="tm" x="94" y="102" text-anchor="end">−2</text><text class="tm" x="94" y="74" text-anchor="end">−1</text><circle class="l" cx="182" cy="154" r="84" fill="none"/><path class="a" d="M182 154L98 154"/><path class="l" d="M106 154L106 146L98 146"/><circle class="k" cx="182" cy="154" r="4"/><circle class="k" cx="98" cy="154" r="3.5"/><text class="t" x="182" y="171" text-anchor="middle">S(3, −4)</text><text class="ta" x="140" y="144" text-anchor="middle">r = 3</text><text class="tm" x="102.2" y="168.2" text-anchor="start">(0, −4)</text></svg>`,
        },
        {
          nazwa: "Okrąg o danym środku, przez dany punkt",
          slownie: "Gdy znasz środek $S$ i punkt $P$ leżący na okręgu, promień to długość odcinka $SP$. Do równania wpisujesz $r^2$, więc wystarczy policzyć $|SP|^2$ – bez pierwiastka.",
          tex: "r^2=(x_P-a)^2+(y_P-b)^2",
          litery: "$S=(a, b)$ – środek, $P=(x_P, y_P)$ – punkt okręgu, $r$ – promień.",
          przyklad: "Dla $S=(1, 2)$ i $P=(4, 6)$: $r^2=(4-1)^2+(6-2)^2=9+16=25$, więc okrąg ma równanie $(x-1)^2+(y-2)^2=25$.",
          uwaga: "Nie wpisuj do równania $r=5$ zamiast $r^2=25$. Znaki w nawiasach są przeciwne do współrzędnych środka.",
          rysunek: `<svg viewBox="0 0 304 304"><path class="siatka" d="M14 14V290M37 14V290M60 14V290M83 14V290M106 14V290M129 14V290M152 14V290M175 14V290M198 14V290M221 14V290M244 14V290M267 14V290M290 14V290M14 290H290M14 267H290M14 244H290M14 221H290M14 198H290M14 175H290M14 152H290M14 129H290M14 106H290M14 83H290M14 60H290M14 37H290M14 14H290"/><path class="os" d="M14 198H290M129 290V14"/><path class="os" d="M284 194.5L290 198L284 201.5M125.5 20L129 14L132.5 20"/><text class="tm" x="288" y="193" text-anchor="end">x</text><text class="tm" x="135" y="23" text-anchor="start">y</text><text class="tm" x="14" y="211" text-anchor="middle">−5</text><text class="tm" x="37" y="211" text-anchor="middle">−4</text><text class="tm" x="83" y="211" text-anchor="middle">−2</text><text class="tm" x="106" y="211" text-anchor="middle">−1</text><text class="tm" x="152" y="211" text-anchor="middle">1</text><text class="tm" x="175" y="211" text-anchor="middle">2</text><text class="tm" x="198" y="211" text-anchor="middle">3</text><text class="tm" x="221" y="211" text-anchor="middle">4</text><text class="tm" x="267" y="211" text-anchor="middle">6</text><text class="tm" x="125" y="294" text-anchor="end">−4</text><text class="tm" x="125" y="248" text-anchor="end">−2</text><text class="tm" x="125" y="225" text-anchor="end">−1</text><text class="tm" x="125" y="179" text-anchor="end">1</text><text class="tm" x="125" y="156" text-anchor="end">2</text><text class="tm" x="125" y="133" text-anchor="end">3</text><text class="tm" x="125" y="110" text-anchor="end">4</text><text class="tm" x="125" y="87" text-anchor="end">5</text><text class="tm" x="125" y="64" text-anchor="end">6</text><circle class="l" cx="152" cy="152" r="115" fill="none"/><path class="p" d="M152 152L221 152"/><path class="p" d="M221 152L221 60"/><path class="a" d="M152 152L221 60"/><path class="l" d="M214 152L214 145L221 145"/><circle class="k" cx="152" cy="152" r="4"/><circle class="k" cx="221" cy="60" r="3.5"/><text class="t" x="158.3" y="168.3" text-anchor="start">S(1, 2)</text><text class="t" x="227.3" y="53.7" text-anchor="start">P(4, 6)</text><text class="t" x="186.5" y="142" text-anchor="middle">3</text><text class="t" x="226" y="110" text-anchor="start">4</text><text class="ta" x="183" y="102.5" text-anchor="end">r = 5</text></svg>`,
        },
        {
          nazwa: "Okrąg o średnicy AB",
          slownie: "Średnica to odcinek, który przechodzi przez środek okręgu i ma końce na okręgu. Środek okręgu o średnicy $AB$ to środek odcinka $AB$, a promień to połowa jego długości.",
          tex: "x_S=\\frac{x_A+x_B}{2}\\qquad y_S=\\frac{y_A+y_B}{2}\\qquad r=\\frac{|AB|}{2}",
          litery: "$A=(x_A, y_A)$, $B=(x_B, y_B)$ – końce średnicy, $S=(x_S, y_S)$ – środek okręgu.",
          przyklad: "Dla $A=(1, 1)$ i $B=(7, 9)$: $S=(4, 5)$, $|AB|=\\sqrt{6^2+8^2}=10$, $r=5$. Okrąg: $(x-4)^2+(y-5)^2=25$.",
          uwaga: "Promień to połowa średnicy, a nie cała średnica: $r=5$, a nie $10$. Możesz też od razu policzyć $r^2=\\frac{|AB|^2}{4}$.",
          rysunek: `<svg viewBox="0 0 304 304"><path class="siatka" d="M14 14V290M37 14V290M60 14V290M83 14V290M106 14V290M129 14V290M152 14V290M175 14V290M198 14V290M221 14V290M244 14V290M267 14V290M290 14V290M14 290H290M14 267H290M14 244H290M14 221H290M14 198H290M14 175H290M14 152H290M14 129H290M14 106H290M14 83H290M14 60H290M14 37H290M14 14H290"/><path class="os" d="M14 267H290M60 290V14"/><path class="os" d="M284 263.5L290 267L284 270.5M56.5 20L60 14L63.5 20"/><text class="tm" x="288" y="262" text-anchor="end">x</text><text class="tm" x="66" y="23" text-anchor="start">y</text><text class="tm" x="14" y="280" text-anchor="middle">−2</text><text class="tm" x="37" y="280" text-anchor="middle">−1</text><text class="tm" x="83" y="280" text-anchor="middle">1</text><text class="tm" x="106" y="280" text-anchor="middle">2</text><text class="tm" x="129" y="280" text-anchor="middle">3</text><text class="tm" x="152" y="280" text-anchor="middle">4</text><text class="tm" x="175" y="280" text-anchor="middle">5</text><text class="tm" x="198" y="280" text-anchor="middle">6</text><text class="tm" x="221" y="280" text-anchor="middle">7</text><text class="tm" x="244" y="280" text-anchor="middle">8</text><text class="tm" x="267" y="280" text-anchor="middle">9</text><text class="tm" x="56" y="294" text-anchor="end">−1</text><text class="tm" x="56" y="248" text-anchor="end">1</text><text class="tm" x="56" y="179" text-anchor="end">4</text><text class="tm" x="56" y="156" text-anchor="end">5</text><text class="tm" x="56" y="133" text-anchor="end">6</text><text class="tm" x="56" y="64" text-anchor="end">9</text><text class="tm" x="56" y="41" text-anchor="end">10</text><circle class="l" cx="152" cy="152" r="115" fill="none"/><path class="a" d="M83 244L221 60"/><circle class="k" cx="83" cy="244" r="3.5"/><circle class="k" cx="221" cy="60" r="3.5"/><circle class="k" cx="152" cy="152" r="4"/><text class="t" x="103" y="248" text-anchor="start">A(1, 1)</text><text class="t" x="227.3" y="53.7" text-anchor="start">B(7, 9)</text><text class="ta" x="158.3" y="168.3" text-anchor="start">S(4, 5)</text><text class="ta" x="190.7" y="120.2" text-anchor="start">r = 5</text></svg>`,
        },
        {
          nazwa: "Położenie punktu względem okręgu",
          slownie: "Policz odległość punktu od środka okręgu i porównaj ją z promieniem. Wygodnie jest liczyć kwadrat odległości i porównywać go z $r^2$ – wtedy nie ma pierwiastków.",
          tex: "d^2<r^2\\qquad d^2=r^2\\qquad d^2>r^2",
          litery: "$d^2=(x_0-a)^2+(y_0-b)^2$ – kwadrat odległości punktu $(x_0, y_0)$ od środka $(a, b)$. Kolejno: punkt wewnątrz okręgu, na okręgu, poza okręgiem.",
          przyklad: "Okrąg $(x-1)^2+(y+2)^2=25$. Punkt $(4, 2)$: $d^2=9+16=25$, leży na okręgu. Punkt $(2, 0)$: $d^2=1+4=5<25$, leży wewnątrz. Punkt $(7, 2)$: $d^2=36+16=52>25$, leży poza okręgiem.",
          uwaga: "Porównuj $d^2$ z $r^2$ (prawą stroną równania), a nie z $r$.",
          rysunek: `<svg viewBox="0 0 322 280"><path class="siatka" d="M14 14V266M35 14V266M56 14V266M77 14V266M98 14V266M119 14V266M140 14V266M161 14V266M182 14V266M203 14V266M224 14V266M245 14V266M266 14V266M287 14V266M308 14V266M14 266H308M14 245H308M14 224H308M14 203H308M14 182H308M14 161H308M14 140H308M14 119H308M14 98H308M14 77H308M14 56H308M14 35H308M14 14H308"/><path class="os" d="M14 98H308M119 266V14"/><path class="os" d="M302 94.5L308 98L302 101.5M115.5 20L119 14L122.5 20"/><text class="tm" x="306" y="93" text-anchor="end">x</text><text class="tm" x="125" y="23" text-anchor="start">y</text><text class="tm" x="14" y="111" text-anchor="middle">−5</text><text class="tm" x="56" y="111" text-anchor="middle">−3</text><text class="tm" x="77" y="111" text-anchor="middle">−2</text><text class="tm" x="98" y="111" text-anchor="middle">−1</text><text class="tm" x="140" y="111" text-anchor="middle">1</text><text class="tm" x="161" y="111" text-anchor="middle">2</text><text class="tm" x="182" y="111" text-anchor="middle">3</text><text class="tm" x="203" y="111" text-anchor="middle">4</text><text class="tm" x="224" y="111" text-anchor="middle">5</text><text class="tm" x="266" y="111" text-anchor="middle">7</text><text class="tm" x="287" y="111" text-anchor="middle">8</text><text class="tm" x="115" y="270" text-anchor="end">−8</text><text class="tm" x="115" y="228" text-anchor="end">−6</text><text class="tm" x="115" y="207" text-anchor="end">−5</text><text class="tm" x="115" y="186" text-anchor="end">−4</text><text class="tm" x="115" y="165" text-anchor="end">−3</text><text class="tm" x="115" y="144" text-anchor="end">−2</text><text class="tm" x="115" y="123" text-anchor="end">−1</text><text class="tm" x="115" y="81" text-anchor="end">1</text><text class="tm" x="115" y="60" text-anchor="end">2</text><circle class="l" cx="140" cy="140" r="105" fill="none"/><circle class="k" cx="140" cy="140" r="4"/><circle class="k" cx="203" cy="56" r="3.5"/><circle class="k" cx="161" cy="98" r="3.5"/><circle class="k" cx="266" cy="56" r="3.5"/><text class="t" x="146.3" y="133.7" text-anchor="start">S(1, −2)</text><text class="ta" x="209.3" y="49.7" text-anchor="start">(4, 2)</text><text class="t" x="167.3" y="91.7" text-anchor="start">(2, 0)</text><text class="t" x="272.3" y="49.7" text-anchor="start">(7, 2)</text></svg>`,
        },
      ],
      jak: [
        "Z równania kanonicznego odczytaj środek $S=(a, b)$ (znaki przeciwne niż w nawiasach) i promień $r=\\sqrt{r^2}$.",
        "Dla prostej $y=c$ oblicz $d=|b-c|$, dla prostej $x=c$ oblicz $d=|a-c|$.",
        "Porównaj $d$ z $r$: $d<r$ – dwa punkty wspólne, $d=r$ – jeden (styczna), $d>r$ – żadnego.",
        "Okrąg styczny do osi: promień to $|b|$ (oś $OX$) albo $|a|$ (oś $OY$). W równaniu wpisz $r^2$.",
        "Okrąg o środku $S$ przechodzący przez punkt $P$: policz $r^2=|SP|^2$. Okrąg o średnicy $AB$: środek to środek odcinka $AB$, a $r^2=\\frac{|AB|^2}{4}$.",
        "Położenie punktu względem okręgu: porównaj kwadrat odległości od środka z $r^2$ ($<$ wewnątrz, $=$ na okręgu, $>$ poza).",
      ],
      zadania: [
        {
          nr: "32",
          tresc: "Ile punktów wspólnych mają prosta $y = -1$ i okrąg o równaniu $(x + 2)^2 + (y - 3)^2 = 16$? **Wybierz właściwą odpowiedź.**",
          opcje: ["dokładnie dwa punkty wspólne", "dokładnie jeden punkt wspólny", "nie mają punktów wspólnych", "dokładnie trzy punkty wspólne"],
          poprawna: 1,
        },
        {
          nr: "33",
          tresc: "Ile punktów wspólnych mają prosta $x = 4$ i okrąg o równaniu $x^2 + (y - 2)^2 = 9$? **Wybierz właściwą odpowiedź.**",
          opcje: ["dokładnie dwa punkty wspólne", "dokładnie jeden punkt wspólny", "nie mają punktów wspólnych", "dokładnie cztery punkty wspólne"],
          poprawna: 2,
        },
        {
          nr: "34",
          tresc: "Dany jest okrąg o równaniu $(x + 1)^2 + (y - 2)^2 = 9$. Styczną do tego okręgu jest prosta o równaniu: **Wybierz właściwą odpowiedź.**",
          opcje: ["$x = 3$", "$y = 3$", "$x = 2$", "$y = -2$"],
          poprawna: 2,
        },
        {
          nr: "35",
          tresc: "Okrąg o środku $S = (3, -4)$ jest styczny do osi $OX$. Równanie tego okręgu ma postać: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 3)^2 + (y + 4)^2 = 4$", "$(x - 3)^2 + (y + 4)^2 = 9$", "$(x - 3)^2 + (y + 4)^2 = 25$", "$(x - 3)^2 + (y + 4)^2 = 16$"],
          poprawna: 3,
        },
        {
          nr: "36",
          tresc: "Dany jest okrąg o równaniu $(x - 2)^2 + (y - 1)^2 = 4$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Prosta $y = 3$ jest styczna do tego okręgu.", litery: "PF", poprawna: 0 },
            { tekst: "Prosta $x = 5$ przecina ten okrąg w dwóch punktach.", litery: "PF", poprawna: 1 },
            { tekst: "Okrąg jest styczny do osi $OY$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "37",
          tresc: "Okrąg o promieniu $3$ jest styczny do obu osi układu współrzędnych i leży w drugiej ćwiartce. Równanie tego okręgu to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x + 3)^2 + (y - 3)^2 = 9$", "$(x - 3)^2 + (y + 3)^2 = 9$", "$(x + 3)^2 + (y - 3)^2 = 3$", "$(x + 3)^2 + (y + 3)^2 = 9$"],
          poprawna: 0,
        },
        {
          nr: "38",
          tresc: "Okrąg o środku $S = (1, 2)$ przechodzi przez punkt $P = (4, 6)$. Równanie tego okręgu to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 1)^2 + (y - 2)^2 = 5$", "$(x - 1)^2 + (y - 2)^2 = 25$", "$(x - 1)^2 + (y - 2)^2 = 7$", "$(x + 1)^2 + (y + 2)^2 = 25$"],
          poprawna: 1,
        },
        {
          nr: "39",
          tresc: "Odcinek $AB$, gdzie $A = (-2, 1)$ i $B = (6, 7)$, jest średnicą okręgu. Równanie tego okręgu to: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 2)^2 + (y - 4)^2 = 100$", "$(x - 4)^2 + (y - 3)^2 = 25$", "$(x - 2)^2 + (y - 4)^2 = 10$", "$(x - 2)^2 + (y - 4)^2 = 25$"],
          poprawna: 3,
        },
        {
          nr: "40",
          tresc: "Dany jest okrąg o równaniu $(x - 1)^2 + (y + 2)^2 = 25$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Punkt $(4, 2)$ leży na tym okręgu.", litery: "PF", poprawna: 0 },
            { tekst: "Punkt $(2, 0)$ leży poza tym okręgiem.", litery: "PF", poprawna: 1 },
            { tekst: "Punkt $(7, 2)$ leży poza tym okręgiem.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "41",
          punkty: 3,
          tresc: "Dany jest okrąg o równaniu $(x - 3)^2 + (y + 1)^2 = 25$. Określ liczbę punktów wspólnych tego okręgu z każdą z prostych: $y = 4$, $x = -1$, $x = 9$. Podaj równania wszystkich czterech stycznych do tego okręgu równoległych do osi układu. **Zapisz obliczenia.**",
          rozwiazanie: "Środek okręgu to $S = (3, -1)$, promień $r = \\sqrt{25} = 5$.\n\nProsta $y = 4$: $d = |-1 - 4| = 5 = r$, jeden punkt wspólny (prosta jest styczna).\n\nProsta $x = -1$: $d = |3 - (-1)| = 4 < 5$, dwa punkty wspólne.\n\nProsta $x = 9$: $d = |3 - 9| = 6 > 5$, brak punktów wspólnych.\n\nStyczne poziome: $y = -1 \\pm 5$, czyli $y = 4$ i $y = -6$. Styczne pionowe: $x = 3 \\pm 5$, czyli $x = 8$ i $x = -2$.\n\nOdpowiedź: $y = 4$ – jeden punkt, $x = -1$ – dwa punkty, $x = 9$ – brak punktów; styczne: $y = 4$, $y = -6$, $x = 8$, $x = -2$.",
        },
        {
          nr: "42",
          punkty: 3,
          tresc: "Okrąg o środku $S = (4, -3)$ jest styczny do osi $OY$. Napisz równanie tego okręgu. Sprawdź, czy ten okrąg jest styczny do prostej $y = 1$, i ustal, ile punktów wspólnych ma z osią $OX$. **Zapisz obliczenia.**",
          rozwiazanie: "Okrąg styczny do osi $OY$ ma promień równy $|a| = |4| = 4$, więc $r^2 = 16$.\n\nRównanie okręgu: $(x - 4)^2 + (y + 3)^2 = 16$.\n\nProsta $y = 1$: odległość środka $d = |-3 - 1| = 4 = r$, więc prosta jest styczna do okręgu.\n\nOś $OX$ to prosta $y = 0$: $d = |-3 - 0| = 3 < 4$, więc okrąg ma z osią $OX$ dwa punkty wspólne.\n\nOdpowiedź: $(x - 4)^2 + (y + 3)^2 = 16$, prosta $y = 1$ jest styczna do okręgu, z osią $OX$ są dwa punkty wspólne.",
        },
        {
          nr: "43",
          punkty: 3,
          tresc: "Dane są punkty $A = (-1, 2)$ i $B = (5, 10)$. Odcinek $AB$ jest średnicą okręgu. Napisz równanie tego okręgu i sprawdź, czy punkt $C = (-2, 9)$ leży na tym okręgu. Podaj równania stycznych do okręgu równoległych do osi $OX$. **Zapisz obliczenia.**",
          rozwiazanie: "Środek okręgu to środek odcinka $AB$: $S = \\left(\\frac{-1 + 5}{2},\\ \\frac{2 + 10}{2}\\right) = (2, 6)$.\n\nDługość średnicy: $|AB| = \\sqrt{(5 - (-1))^2 + (10 - 2)^2} = \\sqrt{36 + 64} = 10$, więc promień $r = 5$ i $r^2 = 25$.\n\nRównanie okręgu: $(x - 2)^2 + (y - 6)^2 = 25$.\n\nDla punktu $C$: $(-2 - 2)^2 + (9 - 6)^2 = 16 + 9 = 25$, więc punkt $C$ leży na okręgu.\n\nStyczne poziome mają równania $y = 6 \\pm 5$, czyli $y = 11$ i $y = 1$.\n\nOdpowiedź: $(x - 2)^2 + (y - 6)^2 = 25$, punkt $C$ leży na okręgu, styczne: $y = 11$ i $y = 1$.",
        },
      ],
      generatory: [
        {
          id: "okrag-prosta-polozenie",
          nazwa: "Prosta i okrąg",
          opis: "Ile punktów wspólnych mają okrąg i prosta pozioma albo pionowa?",
          generuj(r) {
            const a = r.int(-6, 6), b = r.int(-6, 6);
            const rr = r.int(2, 7);
            const ile = r.pick([0, 1, 2]);
            const d = ile === 1 ? rr : ile === 2 ? r.int(0, rr - 1) : rr + r.int(1, 3);
            const pozioma = r.chance();
            const c = (pozioma ? b : a) + d * r.znak();
            const roz = ile === 2 ? "$d < r$, więc prosta przecina okrąg w dwóch punktach." : ile === 1 ? "$d = r$, więc prosta jest styczna do okręgu i ma z nim jeden punkt wspólny." : "$d > r$, więc prosta leży poza okręgiem i nie ma punktów wspólnych.";
            return {
              tresc: `Dany jest okrąg o równaniu $${okrag(a, b, rr * rr)}$ i prosta $${pozioma ? "y" : "x"} = ${c}$. Ile punktów wspólnych mają ta prosta i ten okrąg?`,
              pola: [{ id: "n", typ: "liczba", etykieta: "Liczba punktów wspólnych" }],
              odpowiedz: { n: q(ile) },
              wynik: `$${ile}$`,
              rozwiazanie: [
                `Środek okręgu to $S = ${pkt(a, b)}$, promień $r = \\sqrt{${rr * rr}} = ${rr}$.`,
                pozioma
                  ? `Odległość środka od prostej poziomej $y = ${c}$: $d = |${b} - ${nw(c)}| = ${d}$.`
                  : `Odległość środka od prostej pionowej $x = ${c}$: $d = |${a} - ${nw(c)}| = ${d}$.`,
                `Porównujemy $d = ${d}$ z $r = ${rr}$: ${roz}`,
              ],
            };
          },
        },
        {
          id: "okrag-styczne",
          nazwa: "Okrąg i styczne",
          opis: "Promień okręgu stycznego do osi albo równanie stycznej poziomej lub pionowej.",
          generuj(r) {
            if (r.chance()) {
              const a = r.intBez(-7, 7, 0), b = r.intBez(-7, 7, 0);
              const osX = r.chance();
              const rr = Math.abs(osX ? b : a);
              return {
                tresc: `Okrąg o środku $S = ${pkt(a, b)}$ jest styczny do osi $O${osX ? "X" : "Y"}$. Podaj promień $r$ tego okręgu i liczbę $r^2$.`,
                pola: [{ id: "r", typ: "liczba", etykieta: "$r =$" }, { id: "r2", typ: "liczba", etykieta: "$r^2 =$" }],
                odpowiedz: { r: q(rr), r2: q(rr * rr) },
                wynik: `$r = ${rr}$, $r^2 = ${rr * rr}$`,
                rozwiazanie: [
                  osX
                    ? `Okrąg jest styczny do osi $OX$, więc promień jest równy odległości środka od tej osi, czyli rzędnej środka: $r = |${b}| = ${rr}$.`
                    : `Okrąg jest styczny do osi $OY$, więc promień jest równy odległości środka od tej osi, czyli odciętej środka: $r = |${a}| = ${rr}$.`,
                  `Zatem $r^2 = ${rr}^2 = ${rr * rr}$ i równanie okręgu to $${okrag(a, b, rr * rr)}$.`,
                ],
              };
            }
            const a = r.int(-6, 6), b = r.int(-6, 6), rr = r.int(2, 8);
            const wariant = r.pick([
              { opis: "leży na prawo od niego", zmienna: "x", c: a + rr, krok: `$c = a + r = ${a} + ${rr} = ${a + rr}$` },
              { opis: "leży na lewo od niego", zmienna: "x", c: a - rr, krok: `$c = a - r = ${a} - ${rr} = ${a - rr}$` },
              { opis: "leży nad nim", zmienna: "y", c: b + rr, krok: `$c = b + r = ${b} + ${rr} = ${b + rr}$` },
              { opis: "leży pod nim", zmienna: "y", c: b - rr, krok: `$c = b - r = ${b} - ${rr} = ${b - rr}$` },
            ]);
            return {
              tresc: `Dany jest okrąg o równaniu $${okrag(a, b, rr * rr)}$. Prosta $${wariant.zmienna} = c$ jest styczna do tego okręgu i ${wariant.opis}. Podaj liczbę $c$.`,
              pola: [{ id: "c", typ: "liczba", etykieta: "$c =$" }],
              odpowiedz: { c: q(wariant.c) },
              wynik: `$${wariant.zmienna} = ${wariant.c}$`,
              rozwiazanie: [
                `Środek okręgu to $S = ${pkt(a, b)}$, promień $r = \\sqrt{${rr * rr}} = ${rr}$.`,
                `Styczna jest oddalona od środka o $r$ w kierunku osi ${wariant.zmienna === "x" ? "$OX$ (zmienia się odcięta)" : "$OY$ (zmienia się rzędna)"}: ${wariant.krok}.`,
                `Styczna: $${wariant.zmienna} = ${wariant.c}$.`,
              ],
            };
          },
        },
        {
          id: "okrag-rownanie",
          nazwa: "Równanie okręgu z danych",
          opis: "Okrąg o danym środku przechodzący przez punkt (kwadrat promienia) albo okrąg o danej średnicy AB (środek i kwadrat promienia).",
          generuj(r) {
            if (r.chance()) {
              const a = r.int(-5, 5), b = r.int(-5, 5);
              let dx, dy;
              do {
                dx = r.int(-6, 6);
                dy = r.int(-6, 6);
              } while (dx === 0 && dy === 0);
              const xp = a + dx, yp = b + dy, r2 = dx * dx + dy * dy;
              return {
                tresc: `Okrąg o środku $S = ${pkt(a, b)}$ przechodzi przez punkt $P = ${pkt(xp, yp)}$. Równanie tego okręgu ma postać $${okrag(a, b, "r^2")}$. Oblicz $r^2$.`,
                pola: [{ id: "r2", typ: "liczba", etykieta: "$r^2 =$" }],
                odpowiedz: { r2: q(r2) },
                wynik: `$r^2 = ${r2}$, równanie: $${okrag(a, b, r2)}$`,
                rozwiazanie: [
                  "Promień okręgu to długość odcinka $SP$, więc $r^2 = |SP|^2$ (pierwiastek nie jest potrzebny).",
                  `$r^2 = (${xp} - ${nw(a)})^2 + (${yp} - ${nw(b)})^2 = ${nw(dx)}^2 + ${nw(dy)}^2 = ${dx * dx} + ${dy * dy} = ${r2}$.`,
                  `Równanie okręgu: $${okrag(a, b, r2)}$.`,
                ],
              };
            }
            let u, v;
            do {
              u = r.int(-4, 4);
              v = r.int(-4, 4);
            } while (u === 0 && v === 0);
            const xa = pocz(r, 2 * u), ya = pocz(r, 2 * v), xb = xa + 2 * u, yb = ya + 2 * v;
            const a = xa + u, b = ya + v, r2 = u * u + v * v;
            return {
              tresc: `Odcinek $AB$, gdzie $A = ${pkt(xa, ya)}$ i $B = ${pkt(xb, yb)}$, jest średnicą okręgu. Równanie tego okręgu ma postać $(x - a)^2 + (y - b)^2 = r^2$. Podaj liczby $a$, $b$ i $r^2$.`,
              pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }, { id: "r2", typ: "liczba", etykieta: "$r^2 =$" }],
              odpowiedz: { a: q(a), b: q(b), r2: q(r2) },
              wynik: `$S = ${pkt(a, b)}$, $r^2 = ${r2}$, równanie: $${okrag(a, b, r2)}$`,
              rozwiazanie: [
                `Środek okręgu to środek średnicy: $S = \\left(\\frac{${xa} + ${nw(xb)}}{2},\\ \\frac{${ya} + ${nw(yb)}}{2}\\right) = ${pkt(a, b)}$.`,
                `Kwadrat średnicy: $|AB|^2 = (${xb} - ${nw(xa)})^2 + (${yb} - ${nw(ya)})^2 = ${nw(2 * u)}^2 + ${nw(2 * v)}^2 = ${4 * u * u + 4 * v * v}$.`,
                `Promień to połowa średnicy, więc $r^2 = \\frac{|AB|^2}{4} = \\frac{${4 * r2}}{4} = ${r2}$.`,
                `Równanie okręgu: $${okrag(a, b, r2)}$.`,
              ],
            };
          },
        },
        {
          id: "punkt-wzgledem-okregu",
          nazwa: "Położenie punktu względem okręgu",
          opis: "Rozstrzygnij, czy punkt leży na okręgu, wewnątrz okręgu, czy poza okręgiem.",
          generuj(r) {
            const a = r.int(-5, 5), b = r.int(-5, 5), rr = r.int(3, 7), R = rr * rr;
            const rodzaj = r.pick([0, 1, 2]);
            const kand = [];
            for (let p = -9; p <= 9; p++) {
              for (let s = -9; s <= 9; s++) {
                const d2 = p * p + s * s;
                if (rodzaj === 0 ? d2 === R : rodzaj === 1 ? d2 > 0 && d2 < R : d2 > R && d2 <= (rr + 4) ** 2) kand.push([p, s]);
              }
            }
            const [p, s] = r.pick(kand);
            const xp = a + p, yp = b + s, d2 = p * p + s * s;
            const wniosek = ["$d^2 = r^2$, więc punkt leży na okręgu.", "$d^2 < r^2$, więc punkt leży wewnątrz okręgu.", "$d^2 > r^2$, więc punkt leży poza okręgiem."][rodzaj];
            return {
              tresc: `Dany jest okrąg o równaniu $${okrag(a, b, R)}$ i punkt $P = ${pkt(xp, yp)}$. Gdzie leży punkt $P$?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Punkt $P$", opcje: ["leży na okręgu", "leży wewnątrz okręgu", "leży poza okręgiem"] }],
              odpowiedz: { w: rodzaj },
              wynik: ["leży na okręgu", "leży wewnątrz okręgu", "leży poza okręgiem"][rodzaj],
              rozwiazanie: [
                `Środek okręgu to $S = ${pkt(a, b)}$, a $r^2 = ${R}$.`,
                `Kwadrat odległości punktu $P$ od środka: $d^2 = (${xp} - ${nw(a)})^2 + (${yp} - ${nw(b)})^2 = ${nw(p)}^2 + ${nw(s)}^2 = ${p * p} + ${s * s} = ${d2}$.`,
                `Porównujemy $d^2 = ${d2}$ z $r^2 = ${R}$: ${wniosek}`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.6
    {
      id: "zadania-rozne",
      nazwa: "Zadania różne z geometrii analitycznej",
      sciaga: [
        {
          nazwa: "Równoległobok",
          slownie: "Czworokąt $ABCD$ jest równoległobokiem, gdy $\\vec{AB}=\\vec{DC}$ albo gdy jego przekątne $AC$ i $BD$ mają wspólny środek.",
          tex: "\\vec{AB}=\\vec{DC}\\qquad S_{AC}=S_{BD}",
          litery: "$S_{AC}$, $S_{BD}$ – środki przekątnych $AC$ i $BD$.",
          przyklad: "Dla $A=(1, 1)$, $B=(5, 2)$, $C=(6, 5)$: $D=A+C-B=(2, 4)$. Środek $AC$ to $(3{,}5; 3)$ i środek $BD$ też.",
          uwaga: "Brakujący wierzchołek: $D=A+C-B$, czyli suma przeciwległych wierzchołków $A$ i $C$ minus sąsiedni wierzchołek $B$.",
          rysunek: `<svg viewBox="0 0 298 238"><path class="siatka" d="M14 14V224M44 14V224M74 14V224M104 14V224M134 14V224M164 14V224M194 14V224M224 14V224M254 14V224M284 14V224M14 224H284M14 194H284M14 164H284M14 134H284M14 104H284M14 74H284M14 44H284M14 14H284"/><path class="os" d="M14 194H284M44 224V14"/><path class="os" d="M278 190.5L284 194L278 197.5M40.5 20L44 14L47.5 20"/><text class="tm" x="282" y="189" text-anchor="end">x</text><text class="tm" x="50" y="23" text-anchor="start">y</text><text class="tm" x="14" y="207" text-anchor="middle">−1</text><text class="tm" x="74" y="207" text-anchor="middle">1</text><text class="tm" x="104" y="207" text-anchor="middle">2</text><text class="tm" x="134" y="207" text-anchor="middle">3</text><text class="tm" x="164" y="207" text-anchor="middle">4</text><text class="tm" x="194" y="207" text-anchor="middle">5</text><text class="tm" x="224" y="207" text-anchor="middle">6</text><text class="tm" x="254" y="207" text-anchor="middle">7</text><text class="tm" x="40" y="228" text-anchor="end">−1</text><text class="tm" x="40" y="168" text-anchor="end">1</text><text class="tm" x="40" y="138" text-anchor="end">2</text><text class="tm" x="40" y="108" text-anchor="end">3</text><text class="tm" x="40" y="78" text-anchor="end">4</text><text class="tm" x="40" y="48" text-anchor="end">5</text><path class="w" d="M74 164L194 134L224 44L104 74Z"/><path class="l" d="M74 164L194 134L224 44L104 74Z"/><path class="a" d="M74 164L224 44"/><path class="a" d="M194 134L104 74"/><circle class="k" cx="74" cy="164" r="3.5"/><circle class="k" cx="194" cy="134" r="3.5"/><circle class="k" cx="224" cy="44" r="3.5"/><circle class="k" cx="104" cy="74" r="3.5"/><circle class="k" cx="149" cy="104" r="4"/><text class="t" x="74" y="183" text-anchor="middle">A(1, 1)</text><text class="t" x="200.3" y="150.3" text-anchor="start">B(5, 2)</text><text class="t" x="230.3" y="37.7" text-anchor="start">C(6, 5)</text><text class="t" x="104" y="60" text-anchor="middle">D(2, 4)</text><text class="ta" x="149" y="124" text-anchor="middle">S</text></svg>`,
        },
        {
          nazwa: "Prostokąt, romb, kwadrat",
          slownie: "Równoległobok jest prostokątem, gdy ma równe przekątne, a rombem, gdy ma równe sąsiednie boki. Kwadrat jest jednocześnie prostokątem i rombem.",
          tex: "|AC|=|BD|\\qquad|AB|=|BC|",
          litery: "Pierwszy warunek: równoległobok jest prostokątem. Drugi: równoległobok jest rombem.",
          przyklad: "Dla $A=(0, 0)$, $B=(4, 2)$, $C=(3, 4)$, $D=(-1, 2)$: $\\vec{AB}=\\vec{DC}=[4, 2]$ oraz $|AC|=|BD|=5$, więc to prostokąt.",
          uwaga: "Najpierw sprawdź, czy czworokąt jest równoległobokiem. Same równe przekątne nie wystarczą.",
          rysunek: `<svg viewBox="0 0 316 220"><path class="siatka" d="M14 14V206M46 14V206M78 14V206M110 14V206M142 14V206M174 14V206M206 14V206M238 14V206M270 14V206M302 14V206M14 206H302M14 174H302M14 142H302M14 110H302M14 78H302M14 46H302M14 14H302"/><path class="os" d="M14 174H302M110 206V14"/><path class="os" d="M296 170.5L302 174L296 177.5M106.5 20L110 14L113.5 20"/><text class="tm" x="300" y="169" text-anchor="end">x</text><text class="tm" x="116" y="23" text-anchor="start">y</text><text class="tm" x="14" y="187" text-anchor="middle">−3</text><text class="tm" x="142" y="187" text-anchor="middle">1</text><text class="tm" x="174" y="187" text-anchor="middle">2</text><text class="tm" x="206" y="187" text-anchor="middle">3</text><text class="tm" x="238" y="187" text-anchor="middle">4</text><text class="tm" x="270" y="187" text-anchor="middle">5</text><text class="tm" x="106" y="146" text-anchor="end">1</text><text class="tm" x="106" y="82" text-anchor="end">3</text><text class="tm" x="106" y="50" text-anchor="end">4</text><path class="w" d="M110 174L238 110L206 46L78 110Z"/><path class="l" d="M110 174L238 110L206 46L78 110Z"/><path class="a" d="M110 174L206 46"/><path class="a" d="M238 110L78 110"/><path class="l" d="M118 170L114 161.9L106 166"/><circle class="k" cx="110" cy="174" r="3.5"/><circle class="k" cx="238" cy="110" r="3.5"/><circle class="k" cx="206" cy="46" r="3.5"/><circle class="k" cx="78" cy="110" r="3.5"/><text class="t" x="103.7" y="190.3" text-anchor="end">A(0, 0)</text><text class="t" x="247" y="114" text-anchor="start">B(4, 2)</text><text class="t" x="212.3" y="39.7" text-anchor="start">C(3, 4)</text><text class="t" x="69" y="114" text-anchor="end">D(−1, 2)</text><text class="ta" x="126.4" y="133.2" text-anchor="end">5</text><text class="ta" x="187.8" y="85.8" text-anchor="start">5</text></svg>`,
        },
        {
          nazwa: "Trójkąt prostokątny",
          slownie: "Trójkąt jest prostokątny, gdy kwadrat najdłuższego boku jest równy sumie kwadratów pozostałych boków. Kąt prosty leży naprzeciw tego najdłuższego boku.",
          tex: "|AB|^2+|AC|^2=|BC|^2",
          litery: "Kąt prosty jest przy wierzchołku $A$, a przeciwprostokątna to bok $BC$.",
          przyklad: "Dla $A=(0, 0)$, $B=(3, 1)$, $C=(-1, 3)$: $|AB|^2=10$, $|AC|^2=10$, $|BC|^2=20$. Skoro $10+10=20$, kąt prosty jest przy $A$.",
          uwaga: "Porównuj kwadraty długości – unikasz pierwiastków. Gdy kwadrat najdłuższego boku jest mniejszy od sumy kwadratów pozostałych, trójkąt jest ostrokątny, a gdy większy – rozwartokątny. Kąt prosty możesz też sprawdzić przez współczynniki kierunkowe: ich iloczyn to $-1$.",
          rysunek: `<svg viewBox="0 0 308 228"><path class="siatka" d="M14 14V214M54 14V214M94 14V214M134 14V214M174 14V214M214 14V214M254 14V214M294 14V214M14 214H294M14 174H294M14 134H294M14 94H294M14 54H294M14 14H294"/><path class="os" d="M14 174H294M94 214V14"/><path class="os" d="M288 170.5L294 174L288 177.5M90.5 20L94 14L97.5 20"/><text class="tm" x="292" y="169" text-anchor="end">x</text><text class="tm" x="100" y="23" text-anchor="start">y</text><text class="tm" x="134" y="187" text-anchor="middle">1</text><text class="tm" x="174" y="187" text-anchor="middle">2</text><text class="tm" x="214" y="187" text-anchor="middle">3</text><text class="tm" x="254" y="187" text-anchor="middle">4</text><text class="tm" x="90" y="98" text-anchor="end">2</text><text class="tm" x="90" y="58" text-anchor="end">3</text><path class="w" d="M94 174L214 134L54 54Z"/><path class="l" d="M94 174L214 134L54 54Z"/><path class="l" d="M102.5 171.2L99.7 162.6L91.2 165.5"/><circle class="k" cx="94" cy="174" r="3.5"/><circle class="k" cx="214" cy="134" r="3.5"/><circle class="k" cx="54" cy="54" r="3.5"/><text class="t" x="87.7" y="190.3" text-anchor="end">A(0, 0)</text><text class="t" x="220.3" y="150.3" text-anchor="start">B(3, 1)</text><text class="t" x="54" y="45" text-anchor="middle">C(−1, 3)</text><text class="ta" x="154" y="144" text-anchor="middle">√10</text><text class="ta" x="68.4" y="129.6" text-anchor="end">√10</text><text class="ta" x="139.6" y="88.4" text-anchor="start">√20</text></svg>`,
        },
        {
          nazwa: "Okrąg opisany na trójkącie prostokątnym",
          slownie: "Okrąg opisany na trójkącie przechodzi przez wszystkie trzy jego wierzchołki. Przeciwprostokątna to najdłuższy bok trójkąta prostokątnego (leży naprzeciw kąta prostego). Środkiem okręgu opisanego jest środek przeciwprostokątnej, a promień to połowa jej długości.",
          tex: "x_S=\\frac{x_B+x_C}{2}\\qquad y_S=\\frac{y_B+y_C}{2}\\qquad r=\\frac{|BC|}{2}",
          litery: "$BC$ – przeciwprostokątna (kąt prosty przy $A$), $S$ – środek odcinka $BC$.",
          przyklad: "Dla $A=(0, 0)$, $B=(6, 0)$, $C=(0, 8)$ kąt prosty jest przy $A$. $S=(3, 4)$, $|BC|=10$, $r=5$, więc $(x-3)^2+(y-4)^2=25$.",
          uwaga: "Najpierw ustal, przy którym wierzchołku jest kąt prosty – środek szukaj na przeciwległym boku, a nie na dowolnym.",
          rysunek: `<svg viewBox="0 0 304 304"><path class="siatka" d="M14 14V290M37 14V290M60 14V290M83 14V290M106 14V290M129 14V290M152 14V290M175 14V290M198 14V290M221 14V290M244 14V290M267 14V290M290 14V290M14 290H290M14 267H290M14 244H290M14 221H290M14 198H290M14 175H290M14 152H290M14 129H290M14 106H290M14 83H290M14 60H290M14 37H290M14 14H290"/><path class="os" d="M14 244H290M83 290V14"/><path class="os" d="M284 240.5L290 244L284 247.5M79.5 20L83 14L86.5 20"/><text class="tm" x="288" y="239" text-anchor="end">x</text><text class="tm" x="89" y="23" text-anchor="start">y</text><text class="tm" x="14" y="257" text-anchor="middle">−3</text><text class="tm" x="129" y="257" text-anchor="middle">2</text><text class="tm" x="152" y="257" text-anchor="middle">3</text><text class="tm" x="175" y="257" text-anchor="middle">4</text><text class="tm" x="244" y="257" text-anchor="middle">7</text><text class="tm" x="267" y="257" text-anchor="middle">8</text><text class="tm" x="79" y="225" text-anchor="end">1</text><text class="tm" x="79" y="202" text-anchor="end">2</text><text class="tm" x="79" y="179" text-anchor="end">3</text><text class="tm" x="79" y="156" text-anchor="end">4</text><text class="tm" x="79" y="133" text-anchor="end">5</text><text class="tm" x="79" y="110" text-anchor="end">6</text><text class="tm" x="79" y="87" text-anchor="end">7</text><text class="tm" x="79" y="41" text-anchor="end">9</text><path class="w" d="M83 244L221 244L83 60Z"/><path class="l" d="M83 244L221 244L83 60Z"/><circle class="l" cx="152" cy="152" r="115" fill="none"/><path class="a" d="M221 244L83 60"/><path class="p" d="M152 152L83 244"/><path class="l" d="M91 244L91 236L83 236"/><circle class="k" cx="83" cy="244" r="3.5"/><circle class="k" cx="221" cy="244" r="3.5"/><circle class="k" cx="83" cy="60" r="3.5"/><circle class="k" cx="152" cy="152" r="4"/><text class="t" x="76.7" y="260.3" text-anchor="end">A(0, 0)</text><text class="t" x="221" y="274" text-anchor="middle">B(6, 0)</text><text class="t" x="69" y="64" text-anchor="end">C(0, 8)</text><text class="ta" x="158.3" y="145.7" text-anchor="start">S(3, 4)</text><text class="ta" x="121.7" y="212.2" text-anchor="start">r = 5</text></svg>`,
        },
      ],
      jak: [
        "Zapisz współrzędne wierzchołków i oblicz potrzebne wektory albo długości boków.",
        "Równoległobok: sprawdź $\\vec{AB}=\\vec{DC}$ albo to, że środki przekątnych są równe.",
        "Kąt prosty: porównaj kwadraty długości boków (Pitagoras) albo iloczyn współczynników kierunkowych.",
        "Okrąg opisany na trójkącie prostokątnym: środek przeciwprostokątnej to środek okręgu, $r^2$ to kwadrat odległości środka od wierzchołka.",
      ],
      zadania: [
        {
          nr: "44",
          tresc: "Dane są punkty $A = (0, 0)$, $B = (4, 2)$ i $C = (-1, 2)$. Kąt prosty trójkąta $ABC$ znajduje się przy wierzchołku: **Wybierz właściwą odpowiedź.**",
          opcje: ["$B$", "$A$", "$C$", "żadnym, bo trójkąt nie jest prostokątny"],
          poprawna: 1,
        },
        {
          nr: "45",
          tresc: "Trójkąt $ABC$ jest prostokątny z kątem prostym przy wierzchołku $C$, gdzie $A = (-2, 1)$ i $B = (6, 7)$. Środek okręgu opisanego na tym trójkącie ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, 8)$", "$(4, 3)$", "$(2, 4)$", "$(8, 6)$"],
          poprawna: 2,
        },
        {
          nr: "46",
          tresc: "Punkty $A = (1, -2)$, $B = (6, 0)$ i $C = (9, 5)$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Wierzchołek $D$ ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(14, 7)$", "$(-2, -7)$", "$(3, 2)$", "$(4, 3)$"],
          poprawna: 3,
        },
        {
          nr: "47",
          tresc: "Dany jest czworokąt $ABCD$, gdzie $A = (0, 0)$, $B = (5, 1)$, $C = (6, 4)$ i $D = (1, 3)$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Czworokąt $ABCD$ jest równoległobokiem.", litery: "PF", poprawna: 0 },
            { tekst: "Czworokąt $ABCD$ jest prostokątem.", litery: "PF", poprawna: 1 },
            { tekst: "Środek przekątnej $BD$ ma współrzędne $(3, 1)$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "48",
          tresc: "W prostokącie $ABCD$ dane są wierzchołki $A = (-1, 0)$ i $C = (5, 2)$. Długość przekątnej $BD$ jest równa: **Wybierz właściwą odpowiedź.**",
          opcje: ["$2\\sqrt{10}$", "$\\sqrt{10}$", "$40$", "$2\\sqrt{5}$"],
          poprawna: 0,
        },
        {
          nr: "49",
          tresc: "Dane są punkty $A = (0, 0)$, $B = (8, 0)$ i $C = (0, 6)$. Okrąg opisany na trójkącie $ABC$ ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 4)^2 + (y - 3)^2 = 5$", "$(x - 4)^2 + (y - 3)^2 = 25$", "$(x - 4)^2 + (y - 3)^2 = 100$", "$(x + 4)^2 + (y + 3)^2 = 25$"],
          poprawna: 1,
        },
        {
          nr: "50",
          tresc: "Dane są punkty $A = (-2, 0)$, $B = (4, 0)$ i $C = (1, 4)$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Trójkąt $ABC$ jest równoramienny.", litery: "PF", poprawna: 0 },
            { tekst: "Trójkąt $ABC$ jest prostokątny.", litery: "PF", poprawna: 1 },
            { tekst: "Wysokość trójkąta $ABC$ poprowadzona z wierzchołka $C$ ma długość $4$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "51",
          tresc: "Dane są punkty $A = (0, 0)$, $B = (5, 0)$ i $C = (0, 12)$. Promień okręgu opisanego na trójkącie $ABC$ jest równy: **Wybierz właściwą odpowiedź.**",
          opcje: ["$13$", "$6$", "$6{,}5$", "$8{,}5$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "52",
          punkty: 3,
          tresc: "Dane są punkty $A = (1, -1)$, $B = (7, 1)$ i $C = (-3, 11)$. Wykaż, że trójkąt $ABC$ jest prostokątny, i napisz równanie okręgu opisanego na tym trójkącie. **Zapisz obliczenia.**",
          rozwiazanie: "Obliczamy kwadraty długości boków: $|AB|^2 = (7 - 1)^2 + (1 - (-1))^2 = 36 + 4 = 40$, $|AC|^2 = (-3 - 1)^2 + (11 - (-1))^2 = 16 + 144 = 160$, $|BC|^2 = (-3 - 7)^2 + (11 - 1)^2 = 100 + 100 = 200$.\n\nPonieważ $40 + 160 = 200$, czyli $|AB|^2 + |AC|^2 = |BC|^2$, trójkąt jest prostokątny, a kąt prosty jest przy wierzchołku $A$. Przeciwprostokątna to $BC$.\n\nŚrodek okręgu to środek odcinka $BC$: $S = \\left(\\frac{7 + (-3)}{2},\\ \\frac{1 + 11}{2}\\right) = (2, 6)$.\n\nKwadrat promienia: $r^2 = \\frac{|BC|^2}{4} = \\frac{200}{4} = 50$.\n\nOdpowiedź: trójkąt jest prostokątny, okrąg ma równanie $(x - 2)^2 + (y - 6)^2 = 50$.",
        },
        {
          nr: "53",
          punkty: 4,
          tresc: "Dane są punkty $A = (0, -1)$, $B = (4, 1)$, $C = (3, 3)$ i $D = (-1, 1)$. Wykaż, że czworokąt $ABCD$ jest prostokątem, i oblicz jego pole. **Zapisz obliczenia.**",
          rozwiazanie: "Obliczamy wektory: $\\vec{AB} = [4, 2]$ oraz $\\vec{DC} = [3 - (-1),\\ 3 - 1] = [4, 2]$. Zatem $\\vec{AB} = \\vec{DC}$ i czworokąt $ABCD$ jest równoległobokiem.\n\nWektor $\\vec{BC} = [3 - 4,\\ 3 - 1] = [-1, 2]$.\n\nWspółczynnik prostej $AB$: $\\frac{2}{4} = \\frac{1}{2}$, a prostej $BC$: $\\frac{2}{-1} = -2$. Iloczyn $\\frac{1}{2}\\cdot(-2) = -1$, więc $AB \\perp BC$. Równoległobok z kątem prostym jest prostokątem.\n\nDługości boków: $|AB| = \\sqrt{16 + 4} = 2\\sqrt{5}$ oraz $|BC| = \\sqrt{1 + 4} = \\sqrt{5}$.\n\nPole: $2\\sqrt{5}\\cdot\\sqrt{5} = 10$.\n\nOdpowiedź: czworokąt jest prostokątem, jego pole jest równe $10$.",
        },
        {
          nr: "54",
          punkty: 3,
          tresc: "Dane są punkty $A = (-2, 1)$, $B = (4, 1)$ i $C = (1, 5)$. Wykaż, że trójkąt $ABC$ jest równoramienny (jego podstawą jest $AB$). Oblicz współrzędne środka $D$ podstawy $AB$ oraz długość odcinka $CD$, a następnie pole trójkąta $ABC$. **Zapisz obliczenia.**",
          rozwiazanie: "Obliczamy kwadraty długości ramion: $|AC|^2 = (1 - (-2))^2 + (5 - 1)^2 = 9 + 16 = 25$ oraz $|BC|^2 = (1 - 4)^2 + (5 - 1)^2 = 9 + 16 = 25$.\n\nSkoro $|AC| = |BC| = 5$, trójkąt jest równoramienny.\n\nŚrodek podstawy: $D = \\left(\\frac{-2 + 4}{2},\\ \\frac{1 + 1}{2}\\right) = (1, 1)$.\n\nOdcinek $CD$ jest pionowy (obie współrzędne $x$ są równe $1$), więc $|CD| = 5 - 1 = 4$. Jest to wysokość trójkąta opuszczona na podstawę $AB$.\n\nPodstawa: $|AB| = 4 - (-2) = 6$. Pole: $\\frac{1}{2}\\cdot 6\\cdot 4 = 12$.\n\nOdpowiedź: $|AC| = |BC| = 5$, $D = (1, 1)$, $|CD| = 4$, pole jest równe $12$.",
        },
      ],
      generatory: [
        {
          id: "rownoleglobok-wierzcholek",
          nazwa: "Równoległobok",
          opis: "Oblicz brakujący wierzchołek równoległoboku albo punkt przecięcia jego przekątnych.",
          generuj(r) {
            let p, q2, s, t;
            do {
              p = r.int(-4, 4); q2 = r.int(-4, 4); s = r.int(-4, 4); t = r.int(-4, 4);
            } while (p * t - q2 * s === 0);
            const xa = r.int(-5, 5), ya = r.int(-5, 5);
            const A = [xa, ya], B = [xa + p, ya + q2], D = [xa + s, ya + t], C = [xa + p + s, ya + q2 + t];
            const tryb = r.pick(["D", "A", "S"]);
            if (tryb === "D") {
              return {
                tresc: `Punkty $A = ${pkt(...A)}$, $B = ${pkt(...B)}$ i $C = ${pkt(...C)}$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Oblicz współrzędne wierzchołka $D$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x_D =$" }, { id: "y", typ: "liczba", etykieta: "$y_D =$" }],
                odpowiedz: { x: q(D[0]), y: q(D[1]) },
                wynik: `$D = ${pkt(...D)}$`,
                rozwiazanie: [
                  `W równoległoboku $\\vec{AB} = \\vec{DC}$. Obliczamy $\\vec{AB} = [${B[0]} - ${nw(A[0])},\\ ${B[1]} - ${nw(A[1])}] = ${wek(p, q2)}$.`,
                  `Z $\\vec{DC} = [${C[0]} - x_D,\\ ${C[1]} - y_D] = ${wek(p, q2)}$ mamy $x_D = ${C[0]} - ${nw(p)} = ${D[0]}$ oraz $y_D = ${C[1]} - ${nw(q2)} = ${D[1]}$.`,
                  `Wierzchołek: $D = ${pkt(...D)}$.`,
                ],
              };
            }
            if (tryb === "A") {
              return {
                tresc: `Punkty $B = ${pkt(...B)}$, $C = ${pkt(...C)}$ i $D = ${pkt(...D)}$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Oblicz współrzędne wierzchołka $A$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x_A =$" }, { id: "y", typ: "liczba", etykieta: "$y_A =$" }],
                odpowiedz: { x: q(A[0]), y: q(A[1]) },
                wynik: `$A = ${pkt(...A)}$`,
                rozwiazanie: [
                  `W równoległoboku $\\vec{AB} = \\vec{DC}$. Obliczamy $\\vec{DC} = [${C[0]} - ${nw(D[0])},\\ ${C[1]} - ${nw(D[1])}] = ${wek(p, q2)}$.`,
                  `Z $\\vec{AB} = [${B[0]} - x_A,\\ ${B[1]} - y_A] = ${wek(p, q2)}$ mamy $x_A = ${B[0]} - ${nw(p)} = ${A[0]}$ oraz $y_A = ${B[1]} - ${nw(q2)} = ${A[1]}$.`,
                  `Wierzchołek: $A = ${pkt(...A)}$.`,
                ],
              };
            }
            const xs = q(A[0] + C[0], 2), ys = q(A[1] + C[1], 2);
            return {
              tresc: `Punkty $A = ${pkt(...A)}$, $B = ${pkt(...B)}$ i $C = ${pkt(...C)}$ są kolejnymi wierzchołkami równoległoboku $ABCD$. Oblicz współrzędne punktu $S$ przecięcia jego przekątnych.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x_S =$" }, { id: "y", typ: "liczba", etykieta: "$y_S =$" }],
              odpowiedz: { x: xs, y: ys },
              wynik: `$S = ${pkt(xs, ys)}$`,
              rozwiazanie: [
                "Przekątne równoległoboku przecinają się w ich wspólnym środku, więc $S$ jest środkiem przekątnej $AC$.",
                `$x_S = \\frac{${A[0]} + ${nw(C[0])}}{2} = ${dz(xs)}$ oraz $y_S = \\frac{${A[1]} + ${nw(C[1])}}{2} = ${dz(ys)}$.`,
                `Punkt przecięcia przekątnych: $S = ${pkt(xs, ys)}$.`,
              ],
            };
          },
        },
        {
          id: "okrag-opisany-prostokatny",
          nazwa: "Okrąg opisany na trójkącie",
          opis: "Trójkąt prostokątny o danych wierzchołkach: środek i kwadrat promienia okręgu opisanego.",
          generuj(r) {
            let p, q2;
            do {
              p = r.int(-2, 2); q2 = r.int(-2, 2);
            } while (p === 0 && q2 === 0);
            const s = r.pick([1, 2, 2]);
            const x0 = r.int(-4, 4), y0 = r.int(-4, 4);
            const kat = [x0, y0], P1 = [x0 + 2 * p, y0 + 2 * q2], P2 = [x0 - 2 * s * q2, y0 + 2 * s * p];
            const xs = x0 + p - s * q2, ys = y0 + q2 + s * p;
            const r2 = (1 + s * s) * (p * p + q2 * q2);
            const wierz = r.shuffle([kat, P1, P2]);
            const nazwa = ["A", "B", "C"];
            const kw2 = (i, j) => (wierz[i][0] - wierz[j][0]) ** 2 + (wierz[i][1] - wierz[j][1]) ** 2;
            const boki = [[0, 1], [1, 2], [0, 2]].map(([i, j]) => ({ i, j, d: kw2(i, j) }));
            const dl = boki.reduce((x, y) => (y.d > x.d ? y : x));
            const reszta = boki.filter((b) => b !== dl);
            const k = [0, 1, 2].find((i) => i !== dl.i && i !== dl.j);
            const N = (i) => nazwa[i];
            const bok = (b) => `|${N(b.i)}${N(b.j)}|^2`;
            const sumaStr = reszta.map((b) => b.d).join(" + ");
            return {
              tresc: `Trójkąt $ABC$ o wierzchołkach $A = ${pkt(...wierz[0])}$, $B = ${pkt(...wierz[1])}$ i $C = ${pkt(...wierz[2])}$ jest prostokątny. Podaj współrzędne środka $S$ okręgu opisanego na tym trójkącie oraz liczbę $r^2$, gdzie $r$ jest promieniem tego okręgu.`,
              pola: [
                { id: "x", typ: "liczba", etykieta: "$x_S =$" },
                { id: "y", typ: "liczba", etykieta: "$y_S =$" },
                { id: "r2", typ: "liczba", etykieta: "$r^2 =$" },
              ],
              odpowiedz: { x: q(xs), y: q(ys), r2: q(r2) },
              wynik: `$S = ${pkt(xs, ys)}$, $r^2 = ${r2}$`,
              rozwiazanie: [
                `Kwadraty długości boków: ${boki.map((b) => `$${bok(b)} = ${b.d}$`).join(", ")}.`,
                `Najdłuższy jest bok $${N(dl.i)}${N(dl.j)}$ i $${sumaStr} = ${dl.d}$, więc kąt prosty jest przy wierzchołku $${N(k)}$, a przeciwprostokątna to $${N(dl.i)}${N(dl.j)}$.`,
                `Środek okręgu to środek przeciwprostokątnej: $S = \\left(\\frac{${wierz[dl.i][0]} + ${nw(wierz[dl.j][0])}}{2},\\ \\frac{${wierz[dl.i][1]} + ${nw(wierz[dl.j][1])}}{2}\\right) = ${pkt(xs, ys)}$.`,
                `Kwadrat promienia to kwadrat połowy przeciwprostokątnej: $r^2 = \\frac{${dl.d}}{4} = ${r2}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6.7
    {
      id: "przeksztalcenia",
      nazwa: "Wybrane przekształcenia geometryczne w układzie współrzędnych",
      sciaga: [
        {
          nazwa: "Symetria względem osi układu",
          slownie: "Obraz punktu to punkt, który powstaje po przekształceniu. Odcięta to współrzędna $x$, a rzędna to współrzędna $y$. W symetrii względem osi $OX$ zmienia się znak rzędnej, a w symetrii względem osi $OY$ – znak odciętej.",
          tex: "S_{OX}:\\ (x, y)\\to(x, -y)\\qquad S_{OY}:\\ (x, y)\\to(-x, y)",
          litery: "$P=(x, y)$ – dany punkt, $P'$ – jego obraz w symetrii względem $OX$, $P''$ – jego obraz w symetrii względem $OY$.",
          przyklad: "Dla $P=(3, -2)$: obraz w symetrii względem $OX$ to $P'=(3, 2)$, a względem $OY$ to $P''=(-3, -2)$.",
          uwaga: "Punkt leżący na osi symetrii nie zmienia położenia. W symetrii względem $OX$ nie zmienia się odcięta, a w symetrii względem $OY$ – rzędna.",
          rysunek: `<svg viewBox="0 0 298 244"><path class="siatka" d="M14 14V230M41 14V230M68 14V230M95 14V230M122 14V230M149 14V230M176 14V230M203 14V230M230 14V230M257 14V230M284 14V230M14 230H284M14 203H284M14 176H284M14 149H284M14 122H284M14 95H284M14 68H284M14 41H284M14 14H284"/><path class="os" d="M14 122H284M149 230V14"/><path class="os" d="M278 118.5L284 122L278 125.5M145.5 20L149 14L152.5 20"/><text class="tm" x="282" y="117" text-anchor="end">x</text><text class="tm" x="155" y="23" text-anchor="start">y</text><text class="tm" x="14" y="135" text-anchor="middle">−5</text><text class="tm" x="41" y="135" text-anchor="middle">−4</text><text class="tm" x="68" y="135" text-anchor="middle">−3</text><text class="tm" x="95" y="135" text-anchor="middle">−2</text><text class="tm" x="122" y="135" text-anchor="middle">−1</text><text class="tm" x="176" y="135" text-anchor="middle">1</text><text class="tm" x="203" y="135" text-anchor="middle">2</text><text class="tm" x="257" y="135" text-anchor="middle">4</text><text class="tm" x="145" y="234" text-anchor="end">−4</text><text class="tm" x="145" y="207" text-anchor="end">−3</text><text class="tm" x="145" y="153" text-anchor="end">−1</text><text class="tm" x="145" y="99" text-anchor="end">1</text><text class="tm" x="145" y="72" text-anchor="end">2</text><text class="tm" x="145" y="45" text-anchor="end">3</text><path class="p" d="M230 176L230 68"/><path class="p" d="M230 176L68 176"/><circle class="k" cx="230" cy="176" r="3.5"/><circle class="k" cx="230" cy="68" r="4"/><circle class="k" cx="68" cy="176" r="4"/><text class="t" x="230" y="195" text-anchor="middle">P(3, −2)</text><text class="ta" x="230" y="59" text-anchor="middle">P′(3, 2)</text><text class="ta" x="68" y="195" text-anchor="middle">P″(−3, −2)</text></svg>`,
        },
        {
          nazwa: "Symetria względem początku układu",
          slownie: "W symetrii względem początku układu $O=(0, 0)$ zmieniają się znaki obu współrzędnych. Punkt $O$ jest środkiem odcinka łączącego punkt z jego obrazem.",
          tex: "S_O:\\ (x, y)\\to(-x, -y)",
          litery: "$P=(x, y)$ – dany punkt, $P'=(-x, -y)$ – jego obraz.",
          przyklad: "Dla $P=(2, -3)$: $P'=(-2, 3)$. Środek odcinka $PP'$ to $\\left(\\frac{2+(-2)}{2},\\ \\frac{-3+3}{2}\\right)=(0, 0)$.",
          uwaga: "Wykonanie dwóch symetrii po kolei, względem $OX$ i względem $OY$, daje symetrię względem początku układu.",
          rysunek: `<svg viewBox="0 0 300 300"><path class="siatka" d="M14 14V286M48 14V286M82 14V286M116 14V286M150 14V286M184 14V286M218 14V286M252 14V286M286 14V286M14 286H286M14 252H286M14 218H286M14 184H286M14 150H286M14 116H286M14 82H286M14 48H286M14 14H286"/><path class="os" d="M14 150H286M150 286V14"/><path class="os" d="M280 146.5L286 150L280 153.5M146.5 20L150 14L153.5 20"/><text class="tm" x="284" y="145" text-anchor="end">x</text><text class="tm" x="156" y="23" text-anchor="start">y</text><text class="tm" x="14" y="163" text-anchor="middle">−4</text><text class="tm" x="48" y="163" text-anchor="middle">−3</text><text class="tm" x="82" y="163" text-anchor="middle">−2</text><text class="tm" x="116" y="163" text-anchor="middle">−1</text><text class="tm" x="184" y="163" text-anchor="middle">1</text><text class="tm" x="218" y="163" text-anchor="middle">2</text><text class="tm" x="252" y="163" text-anchor="middle">3</text><text class="tm" x="146" y="290" text-anchor="end">−4</text><text class="tm" x="146" y="256" text-anchor="end">−3</text><text class="tm" x="146" y="222" text-anchor="end">−2</text><text class="tm" x="146" y="188" text-anchor="end">−1</text><text class="tm" x="146" y="120" text-anchor="end">1</text><text class="tm" x="146" y="86" text-anchor="end">2</text><text class="tm" x="146" y="52" text-anchor="end">3</text><path class="p" d="M218 252L82 48"/><path class="l" d="M180.7 203.2L187.3 198.8"/><path class="l" d="M112.7 101.2L119.3 96.8"/><circle class="k" cx="218" cy="252" r="3.5"/><circle class="k" cx="82" cy="48" r="4"/><circle class="k" cx="150" cy="150" r="3"/><text class="t" x="224.3" y="268.3" text-anchor="start">P(2, −3)</text><text class="ta" x="75.7" y="41.7" text-anchor="end">P′(−2, 3)</text><text class="t" x="145.1" y="164.9" text-anchor="end">O</text></svg>`,
        },
        {
          nazwa: "Przesunięcie o wektor",
          slownie: "W przesunięciu o wektor $\\vec{u}=[a, b]$ do odciętej dodajemy $a$, a do rzędnej $b$. Każdy punkt przesuwa się o ten sam wektor.",
          tex: "(x, y)\\to(x+a,\\ y+b)\\qquad\\vec{PP'}=\\vec{u}",
          litery: "$P=(x, y)$ – dany punkt, $P'$ – jego obraz, $\\vec{u}=[a, b]$ – wektor przesunięcia.",
          przyklad: "Dla $P=(-1, 2)$ i $\\vec{u}=[3, -4]$: $P'=(-1+3,\\ 2-4)=(2, -2)$. Wektor $\\vec{PP'}=[3, -4]=\\vec{u}$.",
          uwaga: "Gdy znasz obraz $P'$ i szukasz punktu $P$, odejmij wektor: $P=P'-\\vec{u}$.",
          rysunek: `<svg viewBox="0 0 266 300"><path class="siatka" d="M14 14V286M48 14V286M82 14V286M116 14V286M150 14V286M184 14V286M218 14V286M252 14V286M14 286H252M14 252H252M14 218H252M14 184H252M14 150H252M14 116H252M14 82H252M14 48H252M14 14H252"/><path class="os" d="M14 150H252M116 286V14"/><path class="os" d="M246 146.5L252 150L246 153.5M112.5 20L116 14L119.5 20"/><text class="tm" x="250" y="145" text-anchor="end">x</text><text class="tm" x="122" y="23" text-anchor="start">y</text><text class="tm" x="14" y="163" text-anchor="middle">−3</text><text class="tm" x="48" y="163" text-anchor="middle">−2</text><text class="tm" x="82" y="163" text-anchor="middle">−1</text><text class="tm" x="218" y="163" text-anchor="middle">3</text><text class="tm" x="112" y="290" text-anchor="end">−4</text><text class="tm" x="112" y="256" text-anchor="end">−3</text><text class="tm" x="112" y="222" text-anchor="end">−2</text><text class="tm" x="112" y="188" text-anchor="end">−1</text><text class="tm" x="112" y="52" text-anchor="end">3</text><path class="p" d="M82 82L184 82"/><path class="p" d="M184 82L184 218"/><path class="l" d="M177 82L177 89L184 89"/><path class="a" d="M82 82L184 218"/><path class="k" d="M184 218L174.6 212.5L181.4 207.5Z"/><circle class="k" cx="82" cy="82" r="3.5"/><text class="t" x="75.7" y="75.7" text-anchor="end">P(−1, 2)</text><text class="ta" x="190.3" y="234.3" text-anchor="start">P′(2, −2)</text><text class="t" x="136.5" y="95.5" text-anchor="start">3</text><text class="t" x="190" y="206" text-anchor="start">−4</text><text class="ta" x="89" y="143.8" text-anchor="end">[3, −4]</text></svg>`,
        },
        {
          nazwa: "Obraz figury",
          slownie: "Obraz odcinka, trójkąta czy czworokąta znajdziesz, przekształcając jego wierzchołki. Symetrie i przesunięcie nie zmieniają długości odcinków, więc obwód figury zostaje taki sam.",
          tex: "A\\to A'\\qquad B\\to B'\\qquad |A'B'|=|AB|",
          litery: "$A'$, $B'$ – obrazy punktów $A$ i $B$.",
          przyklad: "Trójkąt $A=(0, 0)$, $B=(4, 0)$, $C=(4, 3)$ po symetrii względem $OX$ ma wierzchołki $A'=(0, 0)$, $B'=(4, 0)$, $C'=(4, -3)$. Boki mają długości $4$, $3$, $5$, jak przed przekształceniem.",
          uwaga: "Każdy wierzchołek przekształcaj tym samym wzorem. Pomyłka w jednym wierzchołku zmienia kształt figury. Wierzchołki leżące na osi symetrii ($A$ i $B$ na rysunku) zostają na swoich miejscach.",
          rysunek: `<svg viewBox="0 0 300 300"><path class="siatka" d="M14 14V286M48 14V286M82 14V286M116 14V286M150 14V286M184 14V286M218 14V286M252 14V286M286 14V286M14 286H286M14 252H286M14 218H286M14 184H286M14 150H286M14 116H286M14 82H286M14 48H286M14 14H286"/><path class="os" d="M14 150H286M82 286V14"/><path class="os" d="M280 146.5L286 150L280 153.5M78.5 20L82 14L85.5 20"/><text class="tm" x="284" y="145" text-anchor="end">x</text><text class="tm" x="88" y="23" text-anchor="start">y</text><text class="tm" x="116" y="163" text-anchor="middle">1</text><text class="tm" x="150" y="163" text-anchor="middle">2</text><text class="tm" x="184" y="163" text-anchor="middle">3</text><text class="tm" x="252" y="163" text-anchor="middle">5</text><text class="tm" x="78" y="290" text-anchor="end">−4</text><text class="tm" x="78" y="256" text-anchor="end">−3</text><text class="tm" x="78" y="222" text-anchor="end">−2</text><text class="tm" x="78" y="120" text-anchor="end">1</text><text class="tm" x="78" y="86" text-anchor="end">2</text><text class="tm" x="78" y="52" text-anchor="end">3</text><path class="w" d="M82 150L218 150L218 48Z"/><path class="l" d="M82 150L218 150L218 48Z"/><path class="w2" d="M82 150L218 150L218 252Z"/><path class="l" d="M82 150L218 150L218 252Z"/><circle class="k" cx="82" cy="150" r="3.5"/><circle class="k" cx="218" cy="150" r="3.5"/><circle class="k" cx="218" cy="48" r="3.5"/><circle class="k" cx="218" cy="252" r="3.5"/><text class="t" x="77.1" y="164.9" text-anchor="end">A = A′</text><text class="t" x="226.4" y="141.6" text-anchor="start">B = B′</text><text class="t" x="224.3" y="41.7" text-anchor="start">C(4, 3)</text><text class="ta" x="224.3" y="268.3" text-anchor="start">C′(4, −3)</text></svg>`,
        },
        {
          nazwa: "Obraz okręgu",
          slownie: "Symetria i przesunięcie zamieniają okrąg w okrąg o tym samym promieniu. Wystarczy przekształcić środek okręgu, a promień zostaje taki sam.",
          tex: "S\\to S'\\qquad r'=r",
          litery: "$S=(a, b)$ – środek danego okręgu, $S'$ – środek jego obrazu, $r$ – promień.",
          przyklad: "Okrąg $(x-3)^2+(y-2)^2=4$ ma $S=(3, 2)$ i $r=2$. W symetrii względem $OX$: $S'=(3, -2)$, więc obraz ma równanie $(x-3)^2+(y+2)^2=4$. W symetrii względem początku układu: $S'=(-3, -2)$, więc $(x+3)^2+(y+2)^2=4$.",
          uwaga: "Prawa strona równania ($r^2$) się nie zmienia. Zmieniają się tylko liczby w nawiasach – pamiętaj, że mają znaki przeciwne do współrzędnych środka.",
          rysunek: `<svg viewBox="0 0 316 268"><path class="siatka" d="M14 14V254M38 14V254M62 14V254M86 14V254M110 14V254M134 14V254M158 14V254M182 14V254M206 14V254M230 14V254M254 14V254M278 14V254M302 14V254M14 254H302M14 230H302M14 206H302M14 182H302M14 158H302M14 134H302M14 110H302M14 86H302M14 62H302M14 38H302M14 14H302"/><path class="os" d="M14 134H302M158 254V14"/><path class="os" d="M296 130.5L302 134L296 137.5M154.5 20L158 14L161.5 20"/><text class="tm" x="300" y="129" text-anchor="end">x</text><text class="tm" x="164" y="23" text-anchor="start">y</text><text class="tm" x="14" y="147" text-anchor="middle">−6</text><text class="tm" x="38" y="147" text-anchor="middle">−5</text><text class="tm" x="86" y="147" text-anchor="middle">−3</text><text class="tm" x="134" y="147" text-anchor="middle">−1</text><text class="tm" x="182" y="147" text-anchor="middle">1</text><text class="tm" x="230" y="147" text-anchor="middle">3</text><text class="tm" x="278" y="147" text-anchor="middle">5</text><text class="tm" x="154" y="258" text-anchor="end">−5</text><text class="tm" x="154" y="234" text-anchor="end">−4</text><text class="tm" x="154" y="210" text-anchor="end">−3</text><text class="tm" x="154" y="186" text-anchor="end">−2</text><text class="tm" x="154" y="162" text-anchor="end">−1</text><text class="tm" x="154" y="114" text-anchor="end">1</text><text class="tm" x="154" y="90" text-anchor="end">2</text><text class="tm" x="154" y="66" text-anchor="end">3</text><text class="tm" x="154" y="42" text-anchor="end">4</text><circle class="a" cx="230" cy="86" r="48" fill="none"/><circle class="l" cx="230" cy="182" r="48" fill="none"/><circle class="l" cx="86" cy="86" r="48" fill="none"/><circle class="l" cx="86" cy="182" r="48" fill="none"/><circle class="k" cx="230" cy="86" r="3.5"/><circle class="k" cx="230" cy="182" r="3.5"/><circle class="k" cx="86" cy="86" r="3.5"/><circle class="k" cx="86" cy="182" r="3.5"/><text class="ta" x="230" y="104" text-anchor="middle">S(3, 2)</text><text class="t" x="230" y="200" text-anchor="middle">(3, −2)</text><text class="t" x="86" y="104" text-anchor="middle">(−3, 2)</text><text class="t" x="86" y="200" text-anchor="middle">(−3, −2)</text><text class="tm" x="230" y="77" text-anchor="middle">dany okrąg</text><text class="tm" x="230" y="173" text-anchor="middle">symetria OX</text><text class="tm" x="86" y="77" text-anchor="middle">symetria OY</text><text class="tm" x="86" y="173" text-anchor="middle">symetria O</text></svg>`,
        },
      ],
      jak: [
        "Rozpoznaj przekształcenie: symetria względem $OX$, względem $OY$, względem początku układu czy przesunięcie o wektor.",
        "Zapisz wzór: $(x, -y)$, $(-x, y)$, $(-x, -y)$ albo $(x+a,\\ y+b)$.",
        "Podstaw współrzędne każdego wierzchołka figury i zapisz jego obraz.",
        "Gdy szukasz przekształcenia, porównaj współrzędne punktu i jego obrazu: który znak się zmienił, o ile przesunęły się współrzędne.",
        "Obraz okręgu: przekształć środek, a promień zostaw bez zmian (w równaniu $r^2$ się nie zmienia).",
      ],
      zadania: [
        {
          nr: "55",
          tresc: "Obrazem punktu $P = (-4, 5)$ w symetrii względem osi $OX$ jest punkt: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(4, 5)$", "$(-4, -5)$", "$(4, -5)$", "$(5, -4)$"],
          poprawna: 1,
        },
        {
          nr: "56",
          tresc: "Obrazem punktu $A = (2, -7)$ w symetrii względem początku układu współrzędnych jest punkt: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(2, 7)$", "$(-2, -7)$", "$(7, -2)$", "$(-2, 7)$"],
          poprawna: 3,
        },
        {
          nr: "57",
          tresc: "Punkt $P = (-1, 2)$ przesunięto o wektor $\\vec{u} = [3, -4]$. Otrzymano punkt: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(2, -2)$", "$(-4, 6)$", "$(2, 6)$", "$(-3, -8)$"],
          poprawna: 0,
        },
        {
          nr: "58",
          tresc: "Dany jest trójkąt $ABC$, gdzie $A = (1, 1)$, $B = (5, 1)$ i $C = (5, 4)$. Trójkąt $A'B'C'$ jest jego obrazem w symetrii względem osi $OX$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Punkt $C'$ ma współrzędne $(-5, 4)$.", litery: "PF", poprawna: 1 },
            { tekst: "Obwód trójkąta $A'B'C'$ jest równy $12$.", litery: "PF", poprawna: 0 },
            { tekst: "Obrazem punktu $B$ w symetrii względem początku układu jest punkt $(-5, -1)$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "59",
          tresc: "Punkt $P = (3, -2)$ w pewnym przesunięciu przechodzi na punkt $P' = (-1, 5)$. Wektor tego przesunięcia ma współrzędne: **Wybierz właściwą odpowiedź.**",
          opcje: ["$[4, -7]$", "$[2, 3]$", "$[-4, 7]$", "$[-2, 3]$"],
          poprawna: 2,
        },
        {
          nr: "60",
          tresc: "Obrazem punktu $(-3, 4)$ w pewnej symetrii jest punkt $(3, 4)$. Jest to symetria: **Wybierz właściwą odpowiedź.**",
          opcje: ["względem osi $OX$", "względem osi $OY$", "względem początku układu", "inna niż wymienione"],
          poprawna: 1,
        },
        {
          nr: "61",
          tresc: "Okrąg o równaniu $(x + 1)^2 + (y - 4)^2 = 9$ przekształcono w symetrii względem osi $OX$. Otrzymany okrąg ma równanie: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(x - 1)^2 + (y - 4)^2 = 9$", "$(x - 1)^2 + (y + 4)^2 = 9$", "$(x + 1)^2 + (y + 4)^2 = 3$", "$(x + 1)^2 + (y + 4)^2 = 9$"],
          poprawna: 3,
        },
        {
          nr: "62",
          tresc: "Punkt $P = (-3, 2)$ przekształcono najpierw w symetrii względem osi $OX$, a potem przesunięto o wektor $\\vec{u} = [1, -4]$. Otrzymano punkt: **Wybierz właściwą odpowiedź.**",
          opcje: ["$(-2, 2)$", "$(-2, -6)$", "$(4, -2)$", "$(-2, -2)$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "63",
          punkty: 3,
          tresc: "Dany jest trójkąt $ABC$, gdzie $A = (-1, 2)$, $B = (3, 2)$ i $C = (3, 5)$. Wyznacz współrzędne wierzchołków trójkąta $A'B'C'$ będącego obrazem trójkąta $ABC$ w symetrii względem początku układu. Następnie przesuń trójkąt $A'B'C'$ o wektor $\\vec{u} = [2, 3]$ i oblicz obwód otrzymanego trójkąta. **Zapisz obliczenia.**",
          rozwiazanie: "W symetrii względem początku układu zmieniamy znaki obu współrzędnych: $A' = (1, -2)$, $B' = (-3, -2)$, $C' = (-3, -5)$.\n\nPrzesuwamy o wektor $[2, 3]$: $A'' = (1 + 2,\\ -2 + 3) = (3, 1)$, $B'' = (-3 + 2,\\ -2 + 3) = (-1, 1)$, $C'' = (-3 + 2,\\ -5 + 3) = (-1, -2)$.\n\nSymetria i przesunięcie nie zmieniają długości odcinków, ale policzmy boki: $|A''B''| = |3 - (-1)| = 4$, $|B''C''| = |1 - (-2)| = 3$, $|A''C''| = \\sqrt{(3 + 1)^2 + (1 + 2)^2} = \\sqrt{16 + 9} = 5$.\n\nObwód: $4 + 3 + 5 = 12$.\n\nOdpowiedź: $A'' = (3, 1)$, $B'' = (-1, 1)$, $C'' = (-1, -2)$, obwód jest równy $12$.",
        },
        {
          nr: "64",
          punkty: 2,
          tresc: "Punkt $A = (5, -3)$ jest obrazem punktu $P$ w przesunięciu o wektor $\\vec{u} = [-2, 4]$. Wyznacz współrzędne punktu $P$, a następnie punktu $P'$ symetrycznego do $P$ względem osi $OY$. **Zapisz obliczenia.**",
          rozwiazanie: "Skoro $A = P + \\vec{u}$, to $P = A - \\vec{u} = (5 - (-2),\\ -3 - 4) = (7, -7)$.\n\nW symetrii względem osi $OY$ zmienia się znak odciętej: $P' = (-7, -7)$.\n\nOdpowiedź: $P = (7, -7)$, $P' = (-7, -7)$.",
        },
        {
          nr: "65",
          punkty: 3,
          tresc: "Okrąg o równaniu $(x + 1)^2 + (y - 3)^2 = 9$ przesunięto o wektor $\\vec{u} = [4, -2]$. Napisz równanie otrzymanego okręgu i ustal, ile punktów wspólnych ma on z osią $OY$. **Zapisz obliczenia.**",
          rozwiazanie: "Dany okrąg ma środek $S = (-1, 3)$ i promień $r = \\sqrt{9} = 3$.\n\nPrzesuwamy środek o wektor $[4, -2]$: $S' = (-1 + 4,\\ 3 + (-2)) = (3, 1)$. Promień się nie zmienia.\n\nRównanie obrazu: $(x - 3)^2 + (y - 1)^2 = 9$.\n\nOś $OY$ to prosta $x = 0$. Odległość środka od tej osi: $d = |3 - 0| = 3 = r$, więc oś $OY$ jest styczna do okręgu i ma z nim jeden punkt wspólny.\n\nOdpowiedź: $(x - 3)^2 + (y - 1)^2 = 9$, jeden punkt wspólny z osią $OY$.",
        },
      ],
      generatory: [
        {
          id: "obraz-punktu",
          nazwa: "Obraz punktu",
          opis: "Oblicz obraz punktu w symetrii względem osi, początku układu albo w przesunięciu o wektor.",
          generuj(r) {
            const x = r.intBez(-9, 9, 0), y = r.intBez(-9, 9, 0);
            const tryb = r.pick(["OX", "OY", "O", "wektor", "wektor"]);
            if (tryb === "wektor") {
              const a = r.int(-6, 6), b = r.intBez(-6, 6, 0);
              return {
                tresc: `Punkt $P = ${pkt(x, y)}$ przesunięto o wektor $\\vec{u} = ${wek(a, b)}$. Oblicz współrzędne otrzymanego punktu $P'$.`,
                pola: [{ id: "x", typ: "liczba", etykieta: "$x_{P'} =$" }, { id: "y", typ: "liczba", etykieta: "$y_{P'} =$" }],
                odpowiedz: { x: q(x + a), y: q(y + b) },
                wynik: `$P' = ${pkt(x + a, y + b)}$`,
                rozwiazanie: [
                  "W przesunięciu o wektor $[a, b]$ dodajemy $a$ do odciętej i $b$ do rzędnej.",
                  `$x_{P'} = ${x} + ${nw(a)} = ${x + a}$ oraz $y_{P'} = ${y} + ${nw(b)} = ${y + b}$.`,
                  `Punkt: $P' = ${pkt(x + a, y + b)}$.`,
                ],
              };
            }
            const opis = { OX: "względem osi $OX$", OY: "względem osi $OY$", O: "względem początku układu współrzędnych" };
            const wzor = { OX: "$(x, y)\\to(x, -y)$", OY: "$(x, y)\\to(-x, y)$", O: "$(x, y)\\to(-x, -y)$" };
            const xp = tryb === "OX" ? x : -x;
            const yp = tryb === "OY" ? y : -y;
            return {
              tresc: `Oblicz współrzędne punktu $P'$, który jest obrazem punktu $P = ${pkt(x, y)}$ w symetrii ${opis[tryb]}.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x_{P'} =$" }, { id: "y", typ: "liczba", etykieta: "$y_{P'} =$" }],
              odpowiedz: { x: q(xp), y: q(yp) },
              wynik: `$P' = ${pkt(xp, yp)}$`,
              rozwiazanie: [
                `Symetria ${opis[tryb]}: ${wzor[tryb]}.`,
                `Dla $P = ${pkt(x, y)}$ dostajemy $x_{P'} = ${xp}$ oraz $y_{P'} = ${yp}$.`,
                `Punkt: $P' = ${pkt(xp, yp)}$.`,
              ],
            };
          },
        },
        {
          id: "przesuniecie-wektor",
          nazwa: "Wektor przesunięcia",
          opis: "Znajdź wektor przesunięcia albo punkt, który po przesunięciu o wektor przechodzi na dany punkt.",
          generuj(r) {
            const x = r.int(-8, 8), y = r.int(-8, 8);
            const a = r.int(-6, 6), b = r.intBez(-6, 6, 0);
            const xp = x + a, yp = y + b;
            if (r.chance()) {
              return {
                tresc: `W pewnym przesunięciu punkt $P = ${pkt(x, y)}$ przechodzi na punkt $P' = ${pkt(xp, yp)}$. Podaj współrzędne wektora $\\vec{u} = [a, b]$ tego przesunięcia.`,
                pola: [{ id: "a", typ: "liczba", etykieta: "$a =$" }, { id: "b", typ: "liczba", etykieta: "$b =$" }],
                odpowiedz: { a: q(a), b: q(b) },
                wynik: `$\\vec{u} = ${wek(a, b)}$`,
                rozwiazanie: [
                  "Wektor przesunięcia to wektor $\\vec{PP'}$: od współrzędnych obrazu odejmujemy współrzędne punktu.",
                  `$a = ${xp} - ${nw(x)} = ${a}$ oraz $b = ${yp} - ${nw(y)} = ${b}$.`,
                  `Wektor: $\\vec{u} = ${wek(a, b)}$.`,
                ],
              };
            }
            return {
              tresc: `Punkt $P' = ${pkt(xp, yp)}$ jest obrazem punktu $P$ w przesunięciu o wektor $\\vec{u} = ${wek(a, b)}$. Oblicz współrzędne punktu $P$.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x_P =$" }, { id: "y", typ: "liczba", etykieta: "$y_P =$" }],
              odpowiedz: { x: q(x), y: q(y) },
              wynik: `$P = ${pkt(x, y)}$`,
              rozwiazanie: [
                "Skoro $P' = P + \\vec{u}$, to $P = P' - \\vec{u}$: od współrzędnych obrazu odejmujemy współrzędne wektora.",
                `$x_P = ${xp} - ${nw(a)} = ${x}$ oraz $y_P = ${yp} - ${nw(b)} = ${y}$.`,
                `Punkt: $P = ${pkt(x, y)}$.`,
              ],
            };
          },
        },
        {
          id: "obraz-okregu",
          nazwa: "Obraz okręgu",
          opis: "Oblicz środek i kwadrat promienia okręgu, który jest obrazem danego okręgu w symetrii albo w przesunięciu o wektor.",
          generuj(r) {
            const a = r.intBez(-6, 6, 0), b = r.intBez(-6, 6, 0), rr = r.int(2, 6);
            const tryb = r.pick(["OX", "OY", "O", "wektor", "wektor"]);
            const opis = { OX: "w symetrii względem osi $OX$", OY: "w symetrii względem osi $OY$", O: "w symetrii względem początku układu współrzędnych" };
            const wzor = { OX: "$(x, y)\\to(x, -y)$", OY: "$(x, y)\\to(-x, y)$", O: "$(x, y)\\to(-x, -y)$" };
            let xp, yp, przeksztalcenie, krok;
            if (tryb === "wektor") {
              let p, s;
              do {
                p = r.int(-6, 6);
                s = r.int(-6, 6);
              } while (p === 0 && s === 0);
              xp = a + p;
              yp = b + s;
              przeksztalcenie = `przesunięto o wektor $\\vec{u} = ${wek(p, s)}$`;
              krok = `Przesuwamy środek o wektor: $S' = (${a} + ${nw(p)},\\ ${b} + ${nw(s)}) = ${pkt(xp, yp)}$.`;
            } else {
              xp = tryb === "OX" ? a : -a;
              yp = tryb === "OY" ? b : -b;
              przeksztalcenie = `przekształcono ${opis[tryb]}`;
              krok = `Symetria ${opis[tryb].replace("w symetrii ", "")}: ${wzor[tryb]}. Stąd $S' = ${pkt(xp, yp)}$.`;
            }
            return {
              tresc: `Okrąg o równaniu $${okrag(a, b, rr * rr)}$ ${przeksztalcenie}. Podaj współrzędne środka $S'$ otrzymanego okręgu i liczbę $r^2$, gdzie $r$ jest jego promieniem.`,
              pola: [{ id: "x", typ: "liczba", etykieta: "$x_{S'} =$" }, { id: "y", typ: "liczba", etykieta: "$y_{S'} =$" }, { id: "r2", typ: "liczba", etykieta: "$r^2 =$" }],
              odpowiedz: { x: q(xp), y: q(yp), r2: q(rr * rr) },
              wynik: `$S' = ${pkt(xp, yp)}$, $r^2 = ${rr * rr}$`,
              rozwiazanie: [
                `Środek danego okręgu to $S = ${pkt(a, b)}$, a $r^2 = ${rr * rr}$.`,
                krok,
                `Promień się nie zmienia, więc $r^2 = ${rr * rr}$. Obraz okręgu: $${okrag(xp, yp, rr * rr)}$.`,
              ],
            };
          },
        },
      ],
    },
  ],
};
