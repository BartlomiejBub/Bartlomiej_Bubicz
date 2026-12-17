// Klasa 7 (szkoła podstawowa) · rozdział IV „Wyrażenia algebraiczne” – Matematyka z kluczem 7 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
// Bez mnożenia dwóch nawiasów (klasa 8) i bez równań (następny rozdział).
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

/** Suma algebraiczna ze składników [współczynnik, litera]: wyr([[3, "x"], [-1, "y"], [5, ""]]) = "3x - y + 5". */
function wyr(t) {
  let s = "";
  for (const [c, v] of t) {
    if (c === 0) continue;
    if (!s) s = `${c < 0 ? "-" : ""}${czlon(c, v)}`;
    else s += ` ${c < 0 ? "-" : "+"} ${czlon(c, v)}`;
  }
  return s || "0";
}

/** Doklejany na końcu wyraz ze znakiem: ogon(-2, "x") = " - 2x"; dla 0 pusty tekst. */
const ogon = (c, v) => (c === 0 ? "" : ` ${c < 0 ? "-" : "+"} ${czlon(c, v)}`);

const pole = (id, etykieta) => ({ id, typ: "liczba", etykieta });
const nonzero = (r, a, b) => r.intBez(a, b, 0);

/** Rzeczy z realistycznymi cenami początkowymi (zł): [dopełniacz, możliwe ceny]. */
const RZECZY = [
  ["roweru", [400, 500, 600, 800, 1000]],
  ["plecaka", [40, 60, 80, 100, 120, 150]],
  ["kurtki", [100, 150, 200, 250, 300, 400]],
  ["telefonu", [400, 500, 600, 800, 1000]],
  ["biletu do teatru", [20, 40, 50, 60, 80, 100]],
  ["gry komputerowej", [40, 60, 80, 100, 120, 150, 200]],
];

/** „lat” albo „lata” po liczbie całkowitej (22 lata, 25 lat, 12 lat). */
const lat = (n) => (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "lata" : "lat");

/** „patyczki” albo „patyczków” po liczbie całkowitej większej niż 1. */
const pat = (n) => (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? "patyczki" : "patyczków");

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ Od wzorków do wzorów
    {
      id: "od-wzorkow-do-wzorow",
      nazwa: "Od wzorków do wzorów",
      sciaga: [
        {
          nazwa: "Litera zamiast liczby",
          slownie: "Gdy nie znamy liczby albo może ona być różna, zapisujemy ją literą. Wyrażenie, w którym są litery, nazywamy wyrażeniem algebraicznym.",
          przyklad: "Zeszyt kosztuje $x$ zł. Pięć zeszytów kosztuje $5x$ zł, a zeszyt i długopis za $3$ zł kosztują razem $x+3$ zł.",
          uwaga: "$5x$ to $5\\cdot x$, a nie $5+x$. Znak mnożenia między liczbą a literą pomijamy.",
        },
        {
          nazwa: "Z opisu na wyrażenie",
          slownie: "Słowa zamieniamy na działania: „o więcej” to dodawanie, „o mniej” to odejmowanie, „razy więcej” to mnożenie, „podzielone” to dzielenie.",
          tex: "\\begin{array}{ll}\\text{o 5 więcej niż }a & a+5\\\\\\text{o 5 mniej niż }a & a-5\\\\\\text{3 razy więcej niż }a & 3a\\\\\\text{a podzielone przez 4} & a:4\\\\\\text{różnica }a\\text{ i }b & a-b\\\\\\text{suma kwadratów }a\\text{ i }b & a^2+b^2\\\\\\text{kwadrat sumy }a\\text{ i }b & (a+b)^2\\end{array}",
          przyklad: "Ania ma $a$ lat. Jej brat jest o $4$ lata starszy, więc ma $a+4$ lat. Mama jest $3$ razy starsza od Ani i ma $3a$ lat.",
          uwaga: "„O $5$ mniej niż $a$” to $a-5$, a nie $5-a$. W odejmowaniu kolejność ma znaczenie. „O $5$ więcej” to $a+5$, a „$5$ razy więcej” to $5a$. „Suma kwadratów” i „kwadrat sumy” to dwa różne wyrażenia.",
        },
        {
          nazwa: "Wzór na obwód i pole",
          slownie: "Wzór to wyrażenie z literami, które mówi, jak obliczyć jakąś wielkość. Za litery wstawiamy liczby i liczymy.",
          tex: "Ob=2a+2b\\qquad P=a\\cdot b",
          rysunek: `<svg viewBox="0 0 300 120"><rect class="w" x="70" y="16" width="160" height="76"/><path class="l" d="M70 16h160v76h-160Z"/><text class="t" x="150" y="59" text-anchor="middle">P = a · b</text><text class="ta" x="150" y="110" text-anchor="middle">a</text><text class="ta" x="56" y="59" text-anchor="middle">b</text></svg>`,
          litery: "$a$, $b$ – długości sąsiednich boków prostokąta, $Ob$ – obwód, $P$ – pole.",
          przyklad: "Prostokąt ma boki $a=5$ cm i $b=3$ cm. Obwód: $2\\cdot5+2\\cdot3=16$ cm. Pole: $5\\cdot3=15$ $\\text{cm}^2$.",
        },
        {
          nazwa: "Wartość wyrażenia",
          slownie: "Wartość liczbowa wyrażenia to liczba, którą dostajemy, gdy wstawimy liczby w miejsce liter i policzymy według kolejności działań: najpierw potęgi i mnożenie, potem dodawanie i odejmowanie.",
          przyklad: "Dla $a=4$ i $b=-2$ wyrażenie $3a+5b$ ma wartość $3\\cdot4+5\\cdot(-2)=12-10=2$.",
          uwaga: "Liczbę ujemną wstawiamy w nawiasie: $5\\cdot(-2)$, a nie $5\\cdot-2$. Dla $x=-3$ mamy $x^2=(-3)^2=9$, ale $-x^2=-9$.",
        },
        {
          nazwa: "Wzorki z patyczków",
          slownie: "Gdy w kolejnych krokach przybywa zawsze tyle samo, wzór zaczyna się od tej liczby razy $n$. Potem dodajemy albo odejmujemy tyle, żeby zgadzał się pierwszy krok.",
          tex: "3n+1",
          rysunek: `<svg viewBox="0 0 300 106"><path class="l" d="M22 24L22 54"/><path class="l" d="M22 24L52 24"/><path class="l" d="M22 54L52 54"/><path class="l" d="M52 24L52 54"/><text class="tm" x="37" y="14" text-anchor="middle">n = 1</text><text class="t" x="37" y="74" text-anchor="middle">4 zapałki</text><path class="l" d="M100 24L100 54"/><path class="l" d="M100 24L130 24"/><path class="l" d="M100 54L130 54"/><path class="l" d="M130 24L130 54"/><path class="a" d="M130 24L160 24"/><path class="a" d="M130 54L160 54"/><path class="a" d="M160 24L160 54"/><text class="tm" x="130" y="14" text-anchor="middle">n = 2</text><text class="t" x="130" y="74" text-anchor="middle">7 zapałek</text><path class="l" d="M180 24L180 54"/><path class="l" d="M180 24L210 24"/><path class="l" d="M180 54L210 54"/><path class="l" d="M210 24L210 54"/><path class="a" d="M210 24L240 24"/><path class="a" d="M210 54L240 54"/><path class="a" d="M240 24L240 54"/><path class="a" d="M240 24L270 24"/><path class="a" d="M240 54L270 54"/><path class="a" d="M270 24L270 54"/><text class="tm" x="225" y="14" text-anchor="middle">n = 3</text><text class="t" x="225" y="74" text-anchor="middle">10 zapałek</text><text class="tm" x="150" y="98" text-anchor="middle">za każdym razem dochodzą 3 zapałki</text></svg>`,
          litery: "$n$ – liczba kwadratów w rzędzie.",
          przyklad: "Kwadraty z zapałek w rzędzie: $1$ kwadrat to $4$ zapałki, $2$ kwadraty to $7$, $3$ kwadraty to $10$. Za każdym razem przybywa $3$ zapałki, więc wzór to $3n+1$. Sprawdzenie dla $n=3$: $3\\cdot3+1=10$. Na $10$ kwadratów potrzeba $3\\cdot10+1=31$ zapałek.",
        },
        {
          nazwa: "Wiek i kolejne liczby",
          slownie: "Gdy ktoś ma teraz $a$ lat, to za kilka lat będzie starszy, a kilka lat temu był młodszy. Kolejne liczby całkowite różnią się o $1$. Liczba parzysta to dwa razy jakaś liczba całkowita.",
          tex: "a+5\\qquad a-3\\qquad n,\\ n+1,\\ n+2\\qquad 2n",
          litery: "$a+5$ – wiek za $5$ lat, $a-3$ – wiek $3$ lata temu, $n$, $n+1$, $n+2$ – trzy kolejne liczby całkowite, $2n$ – liczba parzysta.",
          przyklad: "Ola ma $a$ lat, a jej tata jest starszy o $30$ lat. Tata ma $a+30$ lat, a za $5$ lat będzie miał $a+30+5=a+35$ lat. Suma trzech kolejnych liczb: $n+(n+1)+(n+2)=3n+3$.",
          uwaga: "Wiek „za $5$ lat” to $a+5$, a „$5$ lat temu” to $a-5$. Kolejna liczba po $n$ to $n+1$, a nie $2n$.",
        },
      ],
      jak: [
        "Wybierz literę dla tego, czego nie znasz (np. $x$ zł) i zapisz, co ona oznacza.",
        "Każdą wielkość z zadania zapisz wyrażeniem: „o $3$ więcej” to $+3$, „$3$ razy więcej” to $3x$.",
        "Połącz wyrażenia w całość (np. cena zeszytów plus cena długopisów).",
        "Sprawdź wyrażenie na prostej liczbie, np. dla $x=10$. Gdy trzeba, wstaw liczbę za literę i policz (liczby ujemne w nawiasie).",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Ania ma $a$ lat. Jej siostra jest o $3$ lata młodsza od Ani. Ile lat ma siostra? **Wybierz właściwą odpowiedź.**",
          opcje: ["$a+3$", "$3a$", "$a-3$", "$3-a$"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Zeszyt kosztuje $x$ zł, a długopis $y$ zł. Kasia kupiła $3$ zeszyty i $2$ długopisy. Ile złotych zapłaciła? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3x+2y$", "$5xy$", "$x+y+5$", "$6xy$"],
          poprawna: 0,
        },
        {
          nr: "3",
          tresc: "Ile wynosi wartość wyrażenia $4a-3b$ dla $a=5$ i $b=-2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$14$", "$-14$", "$51$", "$26$"],
          poprawna: 3,
        },
        {
          nr: "4",
          tresc: "Prostokąt ma boki długości $a$ cm i $a+2$ cm. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Obwód prostokąta wynosi $2a+2(a+2)$ cm.", litery: "PF", poprawna: 0 },
            { tekst: "Pole prostokąta wynosi $2a+2$ $\\text{cm}^2$.", litery: "PF", poprawna: 1 },
            { tekst: "Pole prostokąta wynosi $a\\cdot(a+2)$ $\\text{cm}^2$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "5",
          tresc: "Z zapałek układamy w rzędzie kolejne kwadraty. Jeden kwadrat to $4$ zapałki, dwa kwadraty to $7$ zapałek, trzy kwadraty to $10$ zapałek (do każdego następnego kwadratu dokładamy $3$ zapałki). Ile zapałek potrzeba na $n$ kwadratów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4n$", "$3n+1$", "$n+3$", "$3n+4$"],
          poprawna: 1,
        },
        {
          nr: "6",
          tresc: "Tomek ma $t$ lat. Jego dziadek jest od niego starszy o $50$ lat. Ile lat będzie miał dziadek za $5$ lat? **Wybierz właściwą odpowiedź.**",
          opcje: ["$t+50$", "$t+5$", "$t+55$", "$55t$"],
          poprawna: 2,
        },
        {
          nr: "7",
          tresc: "Najmniejsza z trzech kolejnych liczb całkowitych to $n$. Które wyrażenie opisuje sumę tych trzech liczb po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3n$", "$3n+2$", "$n+3$", "$3n+3$"],
          poprawna: 3,
        },
        {
          nr: "8",
          tresc: "Które wyrażenie opisuje sumę kwadratów liczb $a$ i $b$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$(a+b)^2$", "$a^2+b^2$", "$2a+2b$", "$a+b^2$"],
          poprawna: 1,
        },
        {
          nr: "9",
          tresc: "Na $n$ kwadratów ułożonych z zapałek w rzędzie potrzeba $3n+1$ zapałek. Ile zapałek potrzeba na $12$ kwadratów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$37$", "$36$", "$39$", "$48$"],
          poprawna: 0,
        },
        {
          nr: "10",
          tresc: "Z kwadratu o boku $a$ cm i prostokąta o bokach $a$ cm i $4$ cm ułożono jeden większy prostokąt (przyłożono do siebie boki długości $a$ cm). Które wyrażenie opisuje obwód tego prostokąta? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4a+4$", "$2a+8$", "$4a+8$", "$6a+8$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "11",
          punkty: 3,
          tresc: "Bilet normalny do kina kosztuje $x$ zł, a ulgowy jest o $6$ zł tańszy. Do kina poszły $2$ osoby z biletem normalnym i $3$ osoby z biletem ulgowym. Zapisz wyrażeniem cenę biletu ulgowego oraz kwotę zapłaconą za wszystkie bilety. Oblicz tę kwotę dla $x=20$. **Zapisz obliczenia.**",
          rozwiazanie: "Bilet ulgowy kosztuje $x-6$ zł.\n\nZa $2$ bilety normalne zapłacono $2x$ zł, a za $3$ ulgowe $3(x-6)$ zł.\n\nRazem: $2x+3(x-6)$ zł.\n\nDla $x=20$: $2\\cdot20+3\\cdot(20-6)=40+3\\cdot14=40+42=82$ zł.\n\nOdpowiedź: Bilet ulgowy kosztuje $x-6$ zł, za wszystkie bilety zapłacono $2x+3(x-6)$ zł, czyli $82$ zł dla $x=20$.",
        },
        {
          nr: "12",
          punkty: 2,
          tresc: "Prostokątna działka ma szerokość $b$ m, a jej długość jest o $5$ m większa od szerokości. Zapisz wyrażeniem obwód działki. Oblicz ten obwód dla $b=12$. **Zapisz obliczenia.**",
          rozwiazanie: "Długość działki to $b+5$ m.\n\nObwód: $2b+2(b+5)$ m.\n\nDla $b=12$: $2\\cdot12+2\\cdot(12+5)=24+2\\cdot17=24+34=58$ m.\n\nOdpowiedź: Obwód działki to $2b+2(b+5)$ m, czyli $58$ m dla $b=12$.",
        },
        {
          nr: "13",
          punkty: 3,
          tresc: "Z patyczków układamy w rzędzie kolejne trójkąty. Jeden trójkąt to $3$ patyczki, dwa trójkąty to $5$ patyczków, trzy trójkąty to $7$ patyczków. Zapisz wzór na liczbę patyczków potrzebnych na $n$ trójkątów. Oblicz, ile patyczków potrzeba na $20$ trójkątów, i sprawdź, czy $40$ patyczków wystarczy na $19$ trójkątów. **Zapisz obliczenia.**",
          rozwiazanie: "Do każdego następnego trójkąta dokładamy $2$ patyczki, więc wzór zaczyna się od $2n$. Dla $n=1$ mamy $3$ patyczki, a $2\\cdot1=2$, więc dodajemy $1$.\n\nWzór: $2n+1$. Sprawdzenie: dla $n=3$ mamy $2\\cdot3+1=7$, zgadza się.\n\nDla $n=20$: $2\\cdot20+1=41$ patyczków.\n\nDla $n=19$: $2\\cdot19+1=39$ patyczków. Ponieważ $39<40$, to $40$ patyczków wystarczy.\n\nOdpowiedź: Wzór to $2n+1$. Na $20$ trójkątów potrzeba $41$ patyczków, a $40$ patyczków wystarczy na $19$ trójkątów.",
        },
      ],
      generatory: [
        {
          id: "wartosc-wyrazenia",
          nazwa: "Wartość wyrażenia",
          opis: "Wstaw liczby w miejsce liter (także ujemne) i oblicz wartość wyrażenia.",
          generuj(r) {
            const [v1, v2] = r.pick([["a", "b"], ["x", "y"], ["m", "n"], ["s", "t"]]);
            return probuj(() => {
              const c = r.int(2, 7);
              const d = nonzero(r, -6, 6);
              const e = r.int(-8, 8);
              const x = r.int(-4, 6);
              const y = r.int(-4, 6);
              if (x === 0 || y === 0) return null;
              const w = c * x + d * y + e;
              const wyrazenie = wyr([[c, v1], [d, v2], [e, ""]]);
              const dzialania = `${c} \\cdot ${nz(x)} ${d < 0 ? "-" : "+"} ${Math.abs(d) === 1 ? nz(y) : `${Math.abs(d)} \\cdot ${nz(y)}`}${e === 0 ? "" : ` ${e < 0 ? "-" : "+"} ${Math.abs(e)}`}`;
              return {
                tresc: `Oblicz wartość wyrażenia $${wyrazenie}$ dla $${v1}=${x}$ i $${v2}=${y}$.`,
                pola: [pole("w", "Wartość $=$")],
                odpowiedz: { w: q(w) },
                wynik: `$${w}$`,
                rozwiazanie: [
                  `Wstawiamy liczby w miejsce liter (liczby ujemne w nawiasie): $${dzialania}$.`,
                  `Mnożymy: $${c * x} ${d * y < 0 ? "-" : "+"} ${Math.abs(d * y)}${e === 0 ? "" : ` ${e < 0 ? "-" : "+"} ${Math.abs(e)}`}$.`,
                  `Dodajemy i odejmujemy: $${w}$.`,
                ],
              };
            });
          },
        },
        {
          id: "zapis-wyrazenia",
          nazwa: "Opis na wyrażenie",
          opis: "Wybierz wyrażenie, które opisuje sytuację z zadania (wiek, cena, obwód).",
          generuj(r) {
            const typ = r.int(0, 5);
            const k = r.int(2, 9);
            const n = r.int(2, 9);
            let tresc, poprawne, bledne, krok;
            if (typ === 0) {
              tresc = `Kuba ma $x$ lat. Jego mama jest o $${k + 20}$ ${k + 20 < 25 ? "lata" : "lat"} starsza od Kuby. Które wyrażenie opisuje wiek mamy?`;
              poprawne = `x + ${k + 20}`;
              bledne = [`${k + 20}x`, `x - ${k + 20}`, `${k + 20} - x`];
              krok = `„O $${k + 20}$ lat starsza” to dodawanie: $x + ${k + 20}$.`;
            } else if (typ === 1) {
              tresc = `Ola ma $x$ zł. Basia ma $${k}$ razy więcej pieniędzy niż Ola, a Zosia ma o $${n}$ zł mniej niż Ola. Które wyrażenie opisuje, ile pieniędzy mają razem Basia i Zosia?`;
              poprawne = `${k}x + x - ${n}`;
              bledne = [`${k}x + x + ${n}`, `${k} + x + x - ${n}`, `${k}x - ${n}`];
              krok = `Basia ma $${k}x$ zł, Zosia ma $x - ${n}$ zł. Razem: $${k}x + x - ${n}$.`;
            } else if (typ === 2) {
              tresc = `Zeszyt kosztuje $x$ zł, a długopis jest o $${n}$ zł tańszy od zeszytu. Które wyrażenie opisuje cenę $${k}$ zeszytów i $${k}$ długopisów?`;
              poprawne = `${k}x + ${k}(x - ${n})`;
              bledne = [`${k}x + ${k}x - ${n}`, `${k}x + ${k}(x + ${n})`, `${k}x + ${k} - ${n}`];
              krok = `Długopis kosztuje $x - ${n}$ zł. Za $${k}$ ${k < 5 ? "zeszyty" : "zeszytów"} zapłacimy $${k}x$, za $${k}$ ${k < 5 ? "długopisy" : "długopisów"} $${k}(x - ${n})$. Razem: $${k}x + ${k}(x - ${n})$.`;
            } else if (typ === 3) {
              tresc = `Prostokąt ma jeden bok długości $x$ cm, a drugi o $${n}$ cm dłuższy. Które wyrażenie opisuje obwód tego prostokąta?`;
              poprawne = `2x + 2(x + ${n})`;
              bledne = [`x + x + ${n}`, `x(x + ${n})`, `2x + (x + ${n})`];
              krok = `Drugi bok ma $x + ${n}$ cm. Obwód to dwa razy pierwszy bok plus dwa razy drugi bok: $2x + 2(x + ${n})$.`;
            } else if (typ === 4) {
              const w = r.int(25, 38);
              const za = r.int(3, 9);
              tresc = `Ola ma $x$ lat. Jej tata jest od niej starszy o $${w}$ ${lat(w)}. Które wyrażenie opisuje wiek taty za $${za}$ ${lat(za)}?`;
              poprawne = `x + ${w + za}`;
              bledne = [`x + ${w}`, `x + ${za}`, `x + ${w - za}`];
              krok = `Tata ma teraz $x + ${w}$ lat. Za $${za}$ ${lat(za)} będzie starszy o $${za}$ ${lat(za)}: $x + ${w} + ${za} = x + ${w + za}$.`;
            } else {
              const m = r.int(3, 5);
              const slowo = ["trzech", "czterech", "pięciu"][m - 3];
              const stale = (m * (m - 1)) / 2;
              tresc = `Najmniejsza z ${slowo} kolejnych liczb całkowitych to $n$. Które wyrażenie opisuje sumę tych liczb po uproszczeniu?`;
              poprawne = `${m}n + ${stale}`;
              bledne = [`${m}n`, `${m}n + ${m - 1}`, `n + ${m}`];
              const skladniki = ["n", ...Array.from({ length: m - 1 }, (_, i) => `n + ${i + 1}`)].map((s, i) => (i ? `(${s})` : s));
              krok = `Dodajemy: $${skladniki.join(" + ")}$. Mamy $${m}$ razy $n$, a liczby dają $${Array.from({ length: m - 1 }, (_, i) => i + 1).join(" + ")} = ${stale}$. Razem: $${poprawne}$.`;
            }
            const opcje = r.shuffle([poprawne, ...bledne]).map((o) => `$${o}$`);
            const idx = opcje.indexOf(`$${poprawne}$`);
            return {
              tresc,
              pola: [{ id: "w", typ: "wybor", etykieta: "Wyrażenie", opcje }],
              odpowiedz: { w: idx },
              wynik: `$${poprawne}$`,
              rozwiazanie: [
                typ === 5 ? `Kolejne liczby całkowite różnią się o $1$: $n$, $n + 1$, $n + 2$ i tak dalej.` : `Zapisujemy każdą wielkość osobno, używając litery $x$.`,
                krok,
              ],
            };
          },
        },
        {
          id: "wzorek-patyczkow",
          nazwa: "Wzorek z patyczków",
          opis: "Z kilku pierwszych figur znajdź wzór na liczbę patyczków i oblicz ją dla większej figury.",
          generuj(r) {
            const [jeden, wiele, dop, k] = r.pick([
              ["trójkąt", "trójkąty", "trójkątów", 2],
              ["kwadrat", "kwadraty", "kwadratów", 3],
              ["pięciokąt", "pięciokąty", "pięciokątów", 4],
              ["sześciokąt", "sześciokąty", "sześciokątów", 5],
            ]);
            const N = r.pick([8, 9, 10, 11, 12, 15, 16, 17, 18, 19, 20, 25, 30]);
            const a1 = k + 1, a2 = 2 * k + 1, a3 = 3 * k + 1;
            const w = k * N + 1;
            return {
              tresc: `Z patyczków układamy w rzędzie kolejne ${wiele}. Jeden ${jeden} to $${a1}$ ${a1 < 5 ? "patyczki" : "patyczków"}, dwa ${wiele} to $${a2}$ ${pat(a2)}, trzy ${wiele} to $${a3}$ ${pat(a3)}. Ile patyczków potrzeba na ułożenie $${N}$ ${dop}?`,
              pola: [pole("w", "Liczba patyczków $=$")],
              odpowiedz: { w: q(w) },
              wynik: `$${w}$`,
              rozwiazanie: [
                `Przy każdej następnej figurze przybywa $${k}$ ${pat(k)}, więc wzór zaczyna się od $${k}n$.`,
                `Dla $n=1$ mamy $${a1}$ ${a1 < 5 ? "patyczki" : "patyczków"}, a $${k}\\cdot1=${k}$, więc dodajemy $1$. Wzór: $${k}n+1$.`,
                `Dla $n=${N}$: $${k}\\cdot${N}+1=${w}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Suma algebraiczna i jej wyrazy
    {
      id: "suma-algebraiczna",
      nazwa: "Suma algebraiczna i jej wyrazy",
      sciaga: [
        {
          nazwa: "Suma algebraiczna",
          slownie: "Suma algebraiczna to wyrażenie z wyrazów połączonych znakami $+$ i $-$. Wyrazem może być liczba, litera albo liczba razy litera. Wyraz z literą (np. $3x$ albo $-5y$) to jednomian. Znak stoi przed wyrazem i do niego należy.",
          tex: "3x-5y+7=3x+(-5y)+7",
          przyklad: "W sumie $3x-5y+7$ są trzy wyrazy: $3x$, $-5y$ i $7$.",
          uwaga: "Wyraz $-5y$ ma znak minus. Odejmowanie to dodawanie liczby przeciwnej.",
        },
        {
          nazwa: "Współczynnik",
          slownie: "Współczynnik to liczba, przez którą jest pomnożona litera. Gdy liczby nie widać, współczynnik to $1$. Gdy stoi sam minus, współczynnik to $-1$. Liczba bez litery to wyraz wolny.",
          tex: "x=1\\cdot x\\qquad-x=-1\\cdot x",
          przyklad: "W sumie $4a-b+2$ współczynnik przy $a$ to $4$, przy $b$ to $-1$, a wyraz wolny to $2$.",
          uwaga: "Nie gub znaku: w wyrazie $-3a$ współczynnik to $-3$, a nie $3$.",
        },
        {
          nazwa: "Wyrazy podobne",
          slownie: "Wyrazy podobne mają tę samą część z literami. Mogą się różnić tylko współczynnikiem. Same liczby też są do siebie podobne.",
          przyklad: "Podobne są $5x$ i $-2x$, $7$ i $-4$ oraz $2xy$ i $5yx$ (kolejność liter nie ma znaczenia). Niepodobne są $3a$ i $3b$ (inne litery) oraz $3x^2$ i $3x$ (inna potęga).",
          uwaga: "Nie wszystko da się dodać: $x$ i $x^2$ to jak jabłka i gruszki.",
        },
        {
          nazwa: "Redukcja wyrazów podobnych",
          slownie: "Redukcja to zastąpienie wyrazów podobnych jednym wyrazem: dodajemy lub odejmujemy współczynniki, a literę przepisujemy.",
          tex: "5x+2x=7x\\qquad5x-2x=3x\\qquad x-x=0",
          rysunek: `<svg viewBox="0 0 300 114"><rect class="w" x="45" y="12" width="30" height="24"/><path class="l" d="M45 12h30v24h-30Z"/><text class="t" x="60" y="29" text-anchor="middle">x</text><rect class="w" x="75" y="12" width="30" height="24"/><path class="l" d="M75 12h30v24h-30Z"/><text class="t" x="90" y="29" text-anchor="middle">x</text><rect class="w" x="105" y="12" width="30" height="24"/><path class="l" d="M105 12h30v24h-30Z"/><text class="t" x="120" y="29" text-anchor="middle">x</text><rect class="w" x="135" y="12" width="30" height="24"/><path class="l" d="M135 12h30v24h-30Z"/><text class="t" x="150" y="29" text-anchor="middle">x</text><rect class="w" x="165" y="12" width="30" height="24"/><path class="l" d="M165 12h30v24h-30Z"/><text class="t" x="180" y="29" text-anchor="middle">x</text><rect class="w2" x="195" y="12" width="30" height="24"/><path class="l" d="M195 12h30v24h-30Z"/><text class="t" x="210" y="29" text-anchor="middle">x</text><rect class="w2" x="225" y="12" width="30" height="24"/><path class="l" d="M225 12h30v24h-30Z"/><text class="t" x="240" y="29" text-anchor="middle">x</text><text class="ta" x="150" y="53" text-anchor="middle">5x + 2x = 7x</text><rect class="w" x="45" y="64" width="30" height="24"/><path class="l" d="M45 64h30v24h-30Z"/><text class="t" x="60" y="81" text-anchor="middle">x</text><rect class="w" x="75" y="64" width="30" height="24"/><path class="l" d="M75 64h30v24h-30Z"/><text class="t" x="90" y="81" text-anchor="middle">x</text><rect class="w" x="105" y="64" width="30" height="24"/><path class="l" d="M105 64h30v24h-30Z"/><text class="t" x="120" y="81" text-anchor="middle">x</text><rect class="w2" x="135" y="64" width="30" height="24"/><path class="p" d="M135 64h30v24h-30Z"/><text class="t" x="150" y="81" text-anchor="middle">x</text><rect class="w2" x="165" y="64" width="30" height="24"/><path class="p" d="M165 64h30v24h-30Z"/><text class="t" x="180" y="81" text-anchor="middle">x</text><text class="ta" x="150" y="105" text-anchor="middle">5x − 2x = 3x</text></svg>`,
          przyklad: "$6a+2b-4a+5b$: z literą $a$ mamy $6a-4a=2a$, z literą $b$ mamy $2b+5b=7b$. Razem $2a+7b$.",
          uwaga: "Różnych liter nie łączymy: $3a+2b$ nie jest równe $5ab$.",
        },
      ],
      jak: [
        "Znajdź wyrazy podobne: te same litery albo same liczby. Pamiętaj, że znak należy do wyrazu.",
        "Dla każdej grupy dodaj współczynniki (z ich znakami).",
        "Zapisz wynik: najpierw wyrazy z literami, na końcu liczba. Wyrazów z zerowym współczynnikiem nie zapisujemy.",
      ],
      zadania: [
        {
          nr: "14",
          tresc: "Który wyraz jest podobny do wyrazu $-3a$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3b$", "$a^2$", "$-3$", "$5a$"],
          poprawna: 3,
        },
        {
          nr: "15",
          tresc: "Jaki jest współczynnik przy $b$ w sumie algebraicznej $7a-b+2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-1$", "$1$", "$-7$", "$0$"],
          poprawna: 0,
        },
        {
          nr: "16",
          tresc: "Które wyrażenie jest równe sumie $5x+3-2x+4$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10x$", "$3x+7$", "$3x-1$", "$7x+7$"],
          poprawna: 1,
        },
        {
          nr: "17",
          tresc: "Dana jest suma algebraiczna $4a-2b+a-7$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wyrazy $-2b$ i $-7$ są wyrazami podobnymi.", litery: "PF", poprawna: 1 },
            { tekst: "Wyrazy $4a$ i $a$ są wyrazami podobnymi.", litery: "PF", poprawna: 0 },
            { tekst: "Po uproszczeniu otrzymamy $5a-2b-7$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "18",
          tresc: "Które wyrażenie jest równe sumie $3a+2b-a-5b$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2a+3b$", "$2a-7b$", "$2a-3b$", "$4a-3b$"],
          poprawna: 2,
        },
        {
          nr: "19",
          tresc: "Który wyraz jest podobny do wyrazu $2xy$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5yx$", "$2x^2$", "$2x$", "$y$"],
          poprawna: 0,
        },
        {
          nr: "20",
          tresc: "**Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$9y-4y=5y$", litery: "PF", poprawna: 0 },
            { tekst: "$3x+2=5x$", litery: "PF", poprawna: 1 },
            { tekst: "$2x+3x=5x^2$", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "21",
          punkty: 2,
          tresc: "Uprość sumę algebraiczną $8x-3y+2-5x+y-6$ i oblicz jej wartość dla $x=3$ i $y=-1$. **Zapisz obliczenia.**",
          rozwiazanie: "Wyrazy z literą $x$: $8x-5x=3x$.\n\nWyrazy z literą $y$: $-3y+y=-2y$.\n\nLiczby: $2-6=-4$.\n\nUproszczona suma: $3x-2y-4$.\n\nDla $x=3$ i $y=-1$: $3\\cdot3-2\\cdot(-1)-4=9+2-4=7$.\n\nOdpowiedź: Po uproszczeniu otrzymujemy $3x-2y-4$, a wartość sumy to $7$.",
        },
        {
          nr: "22",
          punkty: 3,
          tresc: "Zeszyt kosztuje $x$ zł, a długopis $y$ zł. Ala kupiła $4$ zeszyty i $3$ długopisy, a Ola kupiła $2$ zeszyty i $5$ długopisów. Zapisz sumę wydatków obu dziewcząt i uprość ją. Ile złotych zapłaciły razem, gdy zeszyt kosztuje $4$ zł, a długopis $3$ zł? **Zapisz obliczenia.**",
          rozwiazanie: "Ala zapłaciła $4x+3y$, a Ola $2x+5y$.\n\nRazem: $4x+3y+2x+5y$.\n\nWyrazy z $x$: $4x+2x=6x$. Wyrazy z $y$: $3y+5y=8y$. Suma: $6x+8y$.\n\nDla $x=4$ i $y=3$: $6\\cdot4+8\\cdot3=24+24=48$ zł.\n\nOdpowiedź: Razem zapłaciły $6x+8y$ zł, czyli $48$ zł.",
        },
      ],
      generatory: [
        {
          id: "dwie-litery",
          nazwa: "Dwie litery",
          opis: "Uprość sumę z dwiema literami i podaj współczynniki przy obu literach.",
          generuj(r) {
            const [v1, v2] = r.pick([["a", "b"], ["x", "y"], ["m", "n"], ["s", "t"]]);
            return probuj(() => {
              const c1 = nonzero(r, -9, 9);
              const c2 = nonzero(r, -9, 9);
              const d1 = nonzero(r, -9, 9);
              const d2 = nonzero(r, -9, 9);
              const s1 = c1 + c2;
              const s2 = d1 + d2;
              if (s1 === 0 || s2 === 0) return null;
              const wyrazy = r.shuffle([[c1, v1], [d1, v2], [c2, v1], [d2, v2]]);
              if (wyrazy[0][0] < 0) return null;
              return {
                tresc: `Uprość sumę algebraiczną $${wyr(wyrazy)}$. Podaj współczynniki przy $${v1}$ i przy $${v2}$ w uproszczonej sumie.`,
                pola: [pole("p", `Współczynnik przy $${v1}$ $=$`), pole("d", `Współczynnik przy $${v2}$ $=$`)],
                odpowiedz: { p: q(s1), d: q(s2) },
                wynik: `$${wyr([[s1, v1], [s2, v2]])}$`,
                rozwiazanie: [
                  `Wyrazy podobne to te z tą samą literą. Z literą $${v1}$: $${wyr([[c1, v1], [c2, v1]])} = ${wyr([[s1, v1]])}$.`,
                  `Z literą $${v2}$: $${wyr([[d1, v2], [d2, v2]])} = ${wyr([[s2, v2]])}$.`,
                  `Uproszczona suma: $${wyr([[s1, v1], [s2, v2]])}$.`,
                ],
              };
            });
          },
        },
        {
          id: "wyraz-wolny",
          nazwa: "Litera i liczby",
          opis: "Uprość sumę z jedną literą i liczbami. Podaj współczynnik i wyraz wolny.",
          generuj(r) {
            const v = r.pick(["x", "a", "n", "t"]);
            return probuj(() => {
              const a = nonzero(r, -9, 9);
              const b = nonzero(r, -9, 9);
              const c = nonzero(r, -9, 9);
              const d = nonzero(r, -9, 9);
              const s = a + b;
              const t = c + d;
              if (s === 0 || t === 0) return null;
              const wyrazy = r.shuffle([[a, v], [c, ""], [b, v], [d, ""]]);
              if (wyrazy[0][0] < 0) return null;
              return {
                tresc: `Uprość sumę algebraiczną $${wyr(wyrazy)}$. Podaj współczynnik przy $${v}$ i wyraz wolny (liczbę bez litery) w uproszczonej sumie.`,
                pola: [pole("p", `Współczynnik przy $${v}$ $=$`), pole("w", "Wyraz wolny $=$")],
                odpowiedz: { p: q(s), w: q(t) },
                wynik: `$${wyr([[s, v], [t, ""]])}$`,
                rozwiazanie: [
                  `Wyrazy z literą $${v}$: $${wyr([[a, v], [b, v]])} = ${wyr([[s, v]])}$.`,
                  `Same liczby: $${wyr([[c, ""], [d, ""]])} = ${t}$.`,
                  `Uproszczona suma: $${wyr([[s, v], [t, ""]])}$. Współczynnik to $${s}$, wyraz wolny to $${t}$.`,
                ],
              };
            });
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Opuszczanie nawiasów
    {
      id: "opuszczanie-nawiasow",
      nazwa: "Opuszczanie nawiasów",
      sciaga: [
        {
          nazwa: "Plus przed nawiasem",
          slownie: "Gdy przed nawiasem stoi plus (albo nic), nawias po prostu pomijamy. Znaki wyrazów w środku zostają takie same.",
          tex: "a+(b-c)=a+b-c",
          przyklad: "$5x+(3x-2)=5x+3x-2=8x-2$.",
          uwaga: "Przy plusie niczego nie zmieniamy. Zmiana znaków dotyczy tylko minusa.",
        },
        {
          nazwa: "Minus przed nawiasem",
          slownie: "Gdy przed nawiasem stoi minus, zmieniamy znak każdego wyrazu w nawiasie na przeciwny: plus na minus, a minus na plus.",
          tex: "a-(b-c)=a-b+c",
          przyklad: "$7x-(2x-5)=7x-2x+5=5x+5$. Odejmowanie sumy: $(3x+2)-(x-5)=3x+2-x+5=2x+7$.",
          uwaga: "Zmieniamy znaki wszystkich wyrazów w nawiasie, nie tylko pierwszego. $7x-(2x-5)$ to nie $7x-2x-5$.",
        },
        {
          nazwa: "Liczba razy nawias",
          slownie: "Liczbę stojącą przed nawiasem mnożymy przez każdy wyraz w nawiasie.",
          tex: "k(a+b)=ka+kb\\qquad k(a-b)=ka-kb",
          rysunek: `<svg viewBox="0 0 300 140"><text class="ta" x="152" y="14" text-anchor="middle">2x</text><path class="l" d="M40 20L264 20"/><path class="l" d="M40 16L40 24"/><path class="l" d="M264 16L264 24"/><text class="t" x="96" y="38" text-anchor="middle">2x − 4</text><text class="t" x="208" y="38" text-anchor="middle">4</text><rect class="w" x="40" y="46" width="112" height="66"/><rect class="w2" x="152" y="46" width="112" height="66"/><path class="l" d="M40 46h112v66h-112Z"/><path class="p" d="M152 46h112v66h-112Z"/><text class="t" x="96" y="84" text-anchor="middle">3(2x − 4)</text><text class="t" x="208" y="84" text-anchor="middle">3 · 4 = 12</text><text class="ta" x="28" y="84" text-anchor="middle">3</text><text class="ta" x="150" y="132" text-anchor="middle">3 · 2x − 3 · 4 = 6x − 12</text></svg>`,
          litery: "$k$ – liczba przed nawiasem.",
          przyklad: "$3(2x-4)=3\\cdot2x-3\\cdot4=6x-12$.",
          uwaga: "Mnożymy przez wszystkie wyrazy, nie tylko przez pierwszy. $3(2x-4)$ to nie $6x-4$.",
        },
        {
          nazwa: "Liczba ujemna przed nawiasem",
          slownie: "Mnożymy tak samo, ale pilnujemy znaków: minus razy minus daje plus. Sam minus przed nawiasem działa jak mnożenie przez $-1$.",
          tex: "-(a-b)=-a+b\\qquad-2(a-b)=-2a+2b",
          przyklad: "$-2(x-3)=-2\\cdot x-2\\cdot(-3)=-2x+6$.",
          uwaga: "$-2\\cdot(-3)$ to $+6$, a nie $-6$.",
        },
        {
          nazwa: "Mnożenie jednomianów",
          slownie: "Jednomian to liczba razy litery, np. $3x$ albo $-4a$. Mnożąc jednomiany, mnożymy osobno liczby i osobno litery. Ta sama litera razy ona sama daje kwadrat: $a\\cdot a=a^2$.",
          tex: "2x\\cdot3y=6xy\\qquad-4a\\cdot2a=-8a^2",
          przyklad: "$2x\\cdot3y=(2\\cdot3)\\cdot xy=6xy$. Dalej: $-4a\\cdot2a=(-4\\cdot2)\\cdot a\\cdot a=-8a^2$.",
          uwaga: "Przy mnożeniu nie dodajemy: $2x\\cdot3x$ to $6x^2$, a nie $5x$.",
        },
        {
          nazwa: "Jednomian razy nawias",
          slownie: "Jednomian stojący przed nawiasem mnożymy przez każdy wyraz w nawiasie, tak samo jak liczbę.",
          tex: "2x(x+3)=2x^2+6x",
          rysunek: `<svg viewBox="0 0 300 168"><text class="ta" x="150" y="11" text-anchor="middle">x + 3</text><path class="l" d="M108 18L192 18"/><path class="l" d="M108 14L108 22"/><path class="l" d="M192 14L192 22"/><text class="t" x="132" y="36" text-anchor="middle">x</text><text class="t" x="174" y="36" text-anchor="middle">3</text><rect class="w" x="108" y="44" width="48" height="96"/><rect class="w2" x="156" y="44" width="36" height="96"/><path class="l" d="M108 44h48v96h-48Z"/><path class="l" d="M156 44h36v96h-36Z"/><text class="t" x="132" y="97" text-anchor="middle">2x²</text><text class="t" x="174" y="97" text-anchor="middle">6x</text><text class="ta" x="92" y="97" text-anchor="middle">2x</text><text class="ta" x="150" y="160" text-anchor="middle">2x(x + 3) = 2x² + 6x</text></svg>`,
          przyklad: "$2x(x+3)=2x\\cdot x+2x\\cdot3=2x^2+6x$. To pole prostokąta o bokach $2x$ i $x+3$.",
          uwaga: "Wyrazy $2x^2$ i $6x$ nie są podobne (inna potęga), więc ich nie dodajemy.",
        },
      ],
      jak: [
        "Zobacz, co stoi przed nawiasem: plus, minus czy liczba.",
        "Plus: przepisz wyrazy bez zmian. Minus: zmień znaki wszystkich wyrazów w nawiasie. Liczba albo jednomian: pomnóż go przez każdy wyraz (litera razy ta sama litera daje kwadrat).",
        "Zbierz wyrazy podobne i uprość.",
      ],
      zadania: [
        {
          nr: "23",
          tresc: "Które wyrażenie jest równe $5a-(2a-3)$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3a-3$", "$3a+3$", "$7a-3$", "$7a+3$"],
          poprawna: 1,
        },
        {
          nr: "24",
          tresc: "Które wyrażenie jest równe $3(2x-5)$ po opuszczeniu nawiasu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6x-5$", "$6x+15$", "$6x-15$", "$5x-15$"],
          poprawna: 2,
        },
        {
          nr: "25",
          tresc: "Które wyrażenie jest równe $-2(a-4)$ po opuszczeniu nawiasu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-2a-8$", "$-2a-4$", "$2a-8$", "$-2a+8$"],
          poprawna: 3,
        },
        {
          nr: "26",
          tresc: "Dane jest wyrażenie $6x-(3x-2)+4$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Po uproszczeniu otrzymamy $3x+6$.", litery: "PF", poprawna: 0 },
            { tekst: "Po opuszczeniu nawiasu otrzymamy $6x-3x-2+4$.", litery: "PF", poprawna: 1 },
            { tekst: "Dla $x=2$ wartość wyrażenia wynosi $12$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "27",
          tresc: "Które wyrażenie jest równe $2(x+3)+(x-4)$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3x+2$", "$3x-1$", "$2x+2$", "$3x+10$"],
          poprawna: 0,
        },
        {
          nr: "28",
          tresc: "Które wyrażenie jest równe $(3x+2)-(x-5)$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2x-3$", "$4x+7$", "$2x-7$", "$2x+7$"],
          poprawna: 3,
        },
        {
          nr: "29",
          tresc: "Ile wynosi iloczyn jednomianów $-4a\\cdot2a$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-8a^2$", "$-8a$", "$-2a^2$", "$8a^2$"],
          poprawna: 0,
        },
        {
          nr: "30",
          tresc: "Które wyrażenie jest równe $2x(x+3)$ po opuszczeniu nawiasu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2x^2+3$", "$2x^2+6x$", "$2x^2+6$", "$2x+6$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "31",
          punkty: 2,
          tresc: "Opuść nawiasy i uprość wyrażenie $5a-(2a-7)+3(a+1)$. **Zapisz obliczenia.**",
          rozwiazanie: "Przed pierwszym nawiasem stoi minus, więc zmieniamy znaki w nawiasie: $-(2a-7)=-2a+7$.\n\nDrugi nawias: $3(a+1)=3a+3$.\n\nCałość: $5a-2a+7+3a+3$.\n\nWyrazy z literą $a$: $5a-2a+3a=6a$. Liczby: $7+3=10$.\n\nOdpowiedź: $6a+10$.",
        },
        {
          nr: "32",
          punkty: 3,
          tresc: "Kwadrat ma bok długości $x+2$ cm. Prostokąt ma boki długości $x$ cm i $x+1$ cm. Zapisz obwód kwadratu i obwód prostokąta, opuść nawiasy i uprość. O ile centymetrów obwód kwadratu jest większy od obwodu prostokąta? **Zapisz obliczenia.**",
          rozwiazanie: "Obwód kwadratu: $4(x+2)=4x+8$ cm.\n\nObwód prostokąta: $2x+2(x+1)=2x+2x+2=4x+2$ cm.\n\nRóżnica: $(4x+8)-(4x+2)=4x+8-4x-2=6$ cm.\n\nOdpowiedź: Obwód kwadratu jest o $6$ cm większy od obwodu prostokąta, niezależnie od $x$.",
        },
        {
          nr: "33",
          punkty: 2,
          tresc: "Prostokąt ma boki długości $3x$ cm i $x+2$ cm. Zapisz jego pole jako sumę algebraiczną bez nawiasów. Oblicz pole dla $x=4$ i sprawdź wynik, mnożąc długości boków. **Zapisz obliczenia.**",
          rozwiazanie: "Pole: $3x\\cdot(x+2)=3x\\cdot x+3x\\cdot2=3x^2+6x$ $\\text{cm}^2$.\n\nDla $x=4$: $3\\cdot4^2+6\\cdot4=3\\cdot16+24=48+24=72$ $\\text{cm}^2$.\n\nSprawdzenie: boki mają $3\\cdot4=12$ cm i $4+2=6$ cm, a $12\\cdot6=72$ $\\text{cm}^2$.\n\nOdpowiedź: Pole to $3x^2+6x$ $\\text{cm}^2$, czyli $72$ $\\text{cm}^2$ dla $x=4$.",
        },
      ],
      generatory: [
        {
          id: "minus-przed-nawiasem",
          nazwa: "Plus lub minus przed nawiasem",
          opis: "Opuść nawias, przed którym stoi plus albo minus, i uprość. Podaj współczynnik przy literze i wyraz wolny.",
          generuj(r) {
            const v = r.pick(["x", "a", "y", "m"]);
            return probuj(() => {
              const A = r.int(2, 9);
              const B = nonzero(r, -9, 9);
              const C = nonzero(r, -7, 7);
              const D = nonzero(r, -9, 9);
              const s = r.chance() ? 1 : -1;
              const cx = A + s * C;
              const t = B + s * D;
              if (cx === 0 || t === 0) return null;
              const wyraz = `${wyr([[A, v], [B, ""]])} ${s < 0 ? "-" : "+"} (${wyr([[C, v], [D, ""]])})`;
              const bezNawiasu = wyr([[A, v], [B, ""], [s * C, v], [s * D, ""]]);
              return {
                tresc: `Opuść nawias i uprość wyrażenie $${wyraz}$. Podaj współczynnik przy $${v}$ i wyraz wolny w uproszczonym wyrażeniu.`,
                pola: [pole("p", `Współczynnik przy $${v}$ $=$`), pole("w", "Wyraz wolny $=$")],
                odpowiedz: { p: q(cx), w: q(t) },
                wynik: `$${wyr([[cx, v], [t, ""]])}$`,
                rozwiazanie: [
                  s > 0
                    ? `Przed nawiasem stoi plus, więc opuszczamy go bez zmiany znaków: $${bezNawiasu}$.`
                    : `Przed nawiasem stoi minus, więc zmieniamy znak każdego wyrazu w nawiasie: $${bezNawiasu}$.`,
                  `Wyrazy z literą $${v}$: $${wyr([[A, v], [s * C, v]])} = ${wyr([[cx, v]])}$.`,
                  `Liczby: $${wyr([[B, ""], [s * D, ""]])} = ${t}$.`,
                  `Wynik: $${wyr([[cx, v], [t, ""]])}$.`,
                ],
              };
            });
          },
        },
        {
          id: "liczba-razy-nawias",
          nazwa: "Liczba razy nawias",
          opis: "Pomnóż liczbę przez nawias (także liczbę ujemną), a potem uprość. Podaj współczynnik przy literze i wyraz wolny.",
          generuj(r) {
            const v = r.pick(["x", "a", "n", "t"]);
            return probuj(() => {
              const k = r.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
              const a = nonzero(r, -4, 4);
              const b = nonzero(r, -8, 8);
              const e = r.chance(0.6) ? nonzero(r, -6, 6) : 0;
              const cx = k * a + e;
              const t = k * b;
              if (cx === 0) return null;
              const wyraz = `${k}(${wyr([[a, v], [b, ""]])})${ogon(e, v)}`;
              const kroki = [
                `Liczbę $${k}$ mnożymy przez każdy wyraz w nawiasie: $${nz(k)} \\cdot ${nz(a)} = ${k * a}$ oraz $${nz(k)} \\cdot ${nz(b)} = ${t}$.`,
                `Po opuszczeniu nawiasu: $${wyr([[k * a, v], [t, ""]])}${ogon(e, v)}$.`,
              ];
              if (e !== 0) kroki.push(`Wyrazy z literą $${v}$: $${wyr([[k * a, v], [e, v]])} = ${wyr([[cx, v]])}$.`);
              kroki.push(`Wynik: $${wyr([[cx, v], [t, ""]])}$.`);
              return {
                tresc: `Opuść nawias i uprość wyrażenie $${wyraz}$. Podaj współczynnik przy $${v}$ i wyraz wolny w uproszczonym wyrażeniu.`,
                pola: [pole("p", `Współczynnik przy $${v}$ $=$`), pole("w", "Wyraz wolny $=$")],
                odpowiedz: { p: q(cx), w: q(t) },
                wynik: `$${wyr([[cx, v], [t, ""]])}$`,
                rozwiazanie: kroki,
              };
            });
          },
        },
        {
          id: "jednomian-razy-nawias",
          nazwa: "Jednomian razy nawias",
          opis: "Pomnóż jednomian przez sumę algebraiczną. Podaj współczynniki przy $x^2$ i przy $x$ (nazwa litery może być inna).",
          generuj(r) {
            const v = r.pick(["x", "a", "n"]);
            return probuj(() => {
              const k = r.pick([-3, -2, 2, 3, 4, 5]);
              const a = nonzero(r, -4, 4);
              const b = nonzero(r, -6, 6);
              const p2 = k * a;
              const p1 = k * b;
              if (Math.abs(p2) === 1) return null;
              const nawias = (c, zapis) => (c < 0 ? `(${zapis})` : zapis);
              return {
                tresc: `Opuść nawias: $${wyr([[k, v]])}(${wyr([[a, v], [b, ""]])})$. Podaj współczynnik przy $${v}^2$ i przy $${v}$ w wyniku.`,
                pola: [pole("p", `Współczynnik przy $${v}^2$ $=$`), pole("d", `Współczynnik przy $${v}$ $=$`)],
                odpowiedz: { p: q(p2), d: q(p1) },
                wynik: `$${wyr([[p2, `${v}^2`], [p1, v]])}$`,
                rozwiazanie: [
                  `Mnożymy jednomian przez każdy wyraz w nawiasie. Najpierw $${wyr([[k, v]])} \\cdot ${nawias(a, wyr([[a, v]]))} = ${wyr([[p2, `${v}^2`]])}$.`,
                  `Potem $${wyr([[k, v]])} \\cdot ${nawias(b, `${b}`)} = ${wyr([[p1, v]])}$.`,
                  `Wynik: $${wyr([[p2, `${v}^2`], [p1, v]])}$. Wyrazy $${v}^2$ i $${v}$ nie są podobne, więc na tym kończymy.`,
                ],
              };
            });
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Porządkowanie wyrazów w sumach algebraicznych
    {
      id: "porzadkowanie-wyrazow",
      nazwa: "Porządkowanie wyrazów w sumach algebraicznych",
      sciaga: [
        {
          nazwa: "Jak uporządkować sumę",
          slownie: "Najpierw opuszczamy nawiasy. Potem ustawiamy obok siebie wyrazy podobne i je redukujemy. Zwykle zapisujemy najpierw wyrazy z literami, a na końcu liczbę.",
          przyklad: "$3x+4-(x-1)+2x$. Opuszczamy nawias: $3x+4-x+1+2x$. Redukujemy: $3x-x+2x=4x$ oraz $4+1=5$. Wynik: $4x+5$.",
        },
        {
          nazwa: "Przestawianie wyrazów",
          slownie: "Wyrazy w sumie można przestawiać, ale razem ze znakiem, który stoi przed nimi.",
          przyklad: "$5-2x+3x$ możemy zapisać jako $-2x+3x+5$. Po redukcji: $x+5$.",
          uwaga: "Przestawiając wyraz $-2x$, zabierz też minus. Inaczej wynik się zmieni.",
        },
        {
          nazwa: "Kilka liter",
          slownie: "Gdy są dwie litery, wyrazy podobne zbieramy osobno: wszystkie z pierwszą literą, wszystkie z drugą i same liczby.",
          przyklad: "$2a+3b-a+4-b+6$. Z literą $a$: $2a-a=a$. Z literą $b$: $3b-b=2b$. Liczby: $4+6=10$. Wynik: $a+2b+10$.",
        },
        {
          nazwa: "Wartość po uproszczeniu",
          slownie: "Uproszczone wyrażenie ma taką samą wartość jak wyjściowe, ale liczy się je łatwiej. Dlatego najpierw upraszczamy, a dopiero potem wstawiamy liczbę.",
          przyklad: "Dla $x=5$ wyrażenie $4x-(x-2)+x$ upraszczamy: $4x-x+2+x=4x+2$. Potem $4\\cdot5+2=22$.",
          uwaga: "Wstawianie liczby przed opuszczeniem nawiasów łatwo kończy się błędem w znakach.",
        },
        {
          nazwa: "Czy dwa wyrażenia są równe?",
          slownie: "Dwa wyrażenia są równe, gdy po uproszczeniu wychodzi to samo. Szybko pokażesz, że nie są równe: wstaw tę samą liczbę do obu. Jeśli wyniki są różne, wyrażenia nie są równe.",
          przyklad: "$2(x+3)$ i $2x+3$. Dla $x=1$ pierwsze to $2\\cdot4=8$, a drugie $2\\cdot1+3=5$. Wyniki są różne, więc wyrażenia nie są równe. Uproszczenie to potwierdza: $2(x+3)=2x+6$.",
          uwaga: "Gdy dla jednej liczby wyniki wyszły takie same, to jeszcze niczego nie dowodzi. $2(x+3)$ i $x+7$ dla $x=1$ dają $8$, a dla $x=0$ dają $6$ i $7$.",
        },
      ],
      jak: [
        "Opuść wszystkie nawiasy (plus: bez zmian, minus: zmień znaki, liczba: pomnóż).",
        "Zbierz wyrazy podobne: osobno każda litera i osobno liczby.",
        "Zredukuj je i zapisz wynik: najpierw litery, na końcu liczba.",
        "Gdy trzeba obliczyć wartość, wstaw liczbę dopiero do uproszczonego wyrażenia.",
      ],
      zadania: [
        {
          nr: "34",
          tresc: "Które wyrażenie jest równe $7x-(3x-5)+2$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4x-3$", "$4x+3$", "$4x+7$", "$10x+7$"],
          poprawna: 2,
        },
        {
          nr: "35",
          tresc: "Które wyrażenie jest równe $2a+5b-a-3b+4$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3a+8b+4$", "$a+8b+4$", "$3a+2b+4$", "$a+2b+4$"],
          poprawna: 3,
        },
        {
          nr: "36",
          tresc: "Które wyrażenie ma już uproszczoną postać (nie ma wyrazów podobnych)? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3a+4b-2$", "$5x-x+2$", "$7+y-3$", "$2m-m$"],
          poprawna: 0,
        },
        {
          nr: "37",
          tresc: "Ile wynosi wartość wyrażenia $3x-(x-4)+x$ dla $x=-2$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$", "$-2$", "$-6$", "$10$"],
          poprawna: 1,
        },
        {
          nr: "38",
          tresc: "Trójkąt ma boki długości $a$ cm, $a+4$ cm i $2a-1$ cm. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Obwód trójkąta wynosi $4a+3$ cm.", litery: "PF", poprawna: 0 },
            { tekst: "Obwód trójkąta wynosi $4a+5$ cm.", litery: "PF", poprawna: 1 },
            { tekst: "Dla $a=5$ obwód trójkąta wynosi $23$ cm.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "39",
          tresc: "Wstawiamy liczby do wyrażeń. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wyrażenia $3(x+1)$ i $3x+1$ mają dla $x=2$ równe wartości.", litery: "PF", poprawna: 1 },
            { tekst: "Wyrażenia $4x-(x-1)$ i $3x+1$ są równe dla każdej liczby $x$.", litery: "PF", poprawna: 0 },
            { tekst: "Wyrażenia $2(x+3)$ i $x+7$ mają taką samą wartość dla $x=1$, więc są równe dla każdej liczby $x$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "40",
          tresc: "Które wyrażenie jest równe $x-(2x-3)+4$ po uproszczeniu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$-x+1$", "$3x+7$", "$-x+7$", "$-x-1$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "41",
          punkty: 2,
          tresc: "Uprość wyrażenie $3(2x-1)-4x+(x+5)-2$, a potem oblicz jego wartość dla $x=-4$. **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy: $3(2x-1)=6x-3$. Nawias z plusem opuszczamy bez zmian: $(x+5)=x+5$.\n\nWyrażenie: $6x-3-4x+x+5-2$.\n\nWyrazy z literą $x$: $6x-4x+x=3x$. Liczby: $-3+5-2=0$.\n\nUproszczone wyrażenie: $3x$.\n\nDla $x=-4$: $3\\cdot(-4)=-12$.\n\nOdpowiedź: Po uproszczeniu otrzymujemy $3x$, a wartość wyrażenia to $-12$.",
        },
        {
          nr: "42",
          punkty: 3,
          tresc: "W sklepie zeszyt kosztuje $x$ zł, długopis kosztuje $x+2$ zł, a pióro $3x$ zł. Kasia kupiła $2$ zeszyty, $3$ długopisy i $1$ pióro. Zapisz kwotę, którą zapłaciła, i uprość wyrażenie. Ile reszty dostała z banknotu $50$ zł, gdy $x=4$? **Zapisz obliczenia.**",
          rozwiazanie: "Kwota: $2x+3(x+2)+3x$.\n\nOpuszczamy nawias: $3(x+2)=3x+6$, więc kwota to $2x+3x+6+3x$.\n\nWyrazy z literą $x$: $2x+3x+3x=8x$. Razem: $8x+6$.\n\nDla $x=4$: $8\\cdot4+6=38$ zł.\n\nReszta: $50-38=12$ zł.\n\nOdpowiedź: Kasia zapłaciła $8x+6$ zł, czyli $38$ zł, i dostała $12$ zł reszty.",
        },
        {
          nr: "43",
          punkty: 2,
          tresc: "Uprość wyrażenie $5(x-2)-(x-4)$. Sprawdź, czy jest równe wyrażeniu $4x-6$, wstawiając $x=3$ do obu wyrażeń. **Zapisz obliczenia.**",
          rozwiazanie: "Opuszczamy nawiasy: $5(x-2)=5x-10$ oraz $-(x-4)=-x+4$.\n\nCałość: $5x-10-x+4$.\n\nWyrazy z literą $x$: $5x-x=4x$. Liczby: $-10+4=-6$. Wynik: $4x-6$.\n\nSprawdzenie dla $x=3$: $5\\cdot(3-2)-(3-4)=5\\cdot1-(-1)=5+1=6$ oraz $4\\cdot3-6=12-6=6$.\n\nOdpowiedź: Wyrażenie po uproszczeniu to $4x-6$, więc oba wyrażenia są równe. Dla $x=3$ oba mają wartość $6$.",
        },
      ],
      generatory: [
        {
          id: "porzadkowanie-dwie-litery",
          nazwa: "Nawias i dwie litery",
          opis: "Opuść nawias i uprość sumę z dwiema literami. Podaj współczynniki przy obu literach.",
          generuj(r) {
            const [v1, v2] = r.pick([["a", "b"], ["x", "y"], ["m", "n"], ["s", "t"]]);
            return probuj(() => {
              const A = nonzero(r, -6, 6);
              const B = nonzero(r, -6, 6);
              const C = nonzero(r, -6, 6);
              const D = nonzero(r, -6, 6);
              const E = nonzero(r, -6, 6);
              const s = r.chance() ? 1 : -1;
              const naPierwszej = r.chance();
              const ev = naPierwszej ? v1 : v2;
              const cx = A + s * C + (naPierwszej ? E : 0);
              const cy = B + s * D + (naPierwszej ? 0 : E);
              if (cx === 0 || cy === 0 || A < 0) return null;
              const wyraz = `${wyr([[A, v1], [B, v2]])} ${s < 0 ? "-" : "+"} (${wyr([[C, v1], [D, v2]])})${ogon(E, ev)}`;
              const bez = wyr([[A, v1], [B, v2], [s * C, v1], [s * D, v2], [E, ev]]);
              const zV1 = [[A, v1], [s * C, v1], ...(naPierwszej ? [[E, v1]] : [])];
              const zV2 = [[B, v2], [s * D, v2], ...(naPierwszej ? [] : [[E, v2]])];
              return {
                tresc: `Opuść nawias i uprość wyrażenie $${wyraz}$. Podaj współczynniki przy $${v1}$ i przy $${v2}$ w uproszczonym wyrażeniu.`,
                pola: [pole("p", `Współczynnik przy $${v1}$ $=$`), pole("d", `Współczynnik przy $${v2}$ $=$`)],
                odpowiedz: { p: q(cx), d: q(cy) },
                wynik: `$${wyr([[cx, v1], [cy, v2]])}$`,
                rozwiazanie: [
                  s > 0
                    ? `Przed nawiasem stoi plus, więc opuszczamy go bez zmiany znaków: $${bez}$.`
                    : `Przed nawiasem stoi minus, więc zmieniamy znak każdego wyrazu w nawiasie: $${bez}$.`,
                  `Wyrazy z literą $${v1}$: $${wyr(zV1)} = ${wyr([[cx, v1]])}$.`,
                  `Wyrazy z literą $${v2}$: $${wyr(zV2)} = ${wyr([[cy, v2]])}$.`,
                  `Wynik: $${wyr([[cx, v1], [cy, v2]])}$.`,
                ],
              };
            });
          },
        },
        {
          id: "uprosc-i-oblicz",
          nazwa: "Uprość i oblicz",
          opis: "Uprość wyrażenie z nawiasami, a potem oblicz jego wartość dla podanej liczby.",
          generuj(r) {
            const v = r.pick(["x", "a", "t"]);
            return probuj(() => {
              const k = r.int(2, 4);
              const a = r.int(1, 4);
              const b = nonzero(r, -6, 6);
              const c = r.int(1, 5);
              const d = nonzero(r, -6, 6);
              const e = r.int(-6, 6);
              const s = r.chance() ? 1 : -1;
              const liczba = nonzero(r, -4, 5);
              const cx = k * a + s * c;
              const t = k * b + s * d + e;
              if (cx === 0 || (cx === 1 && t === 0)) return null;
              const w = cx * liczba + t;
              const wyraz = `${k}(${wyr([[a, v], [b, ""]])}) ${s < 0 ? "-" : "+"} (${wyr([[c, v], [d, ""]])})${ogon(e, "")}`;
              const bez = wyr([[k * a, v], [k * b, ""], [s * c, v], [s * d, ""], [e, ""]]);
              return {
                tresc: `Uprość wyrażenie $${wyraz}$, a potem oblicz jego wartość dla $${v}=${liczba}$.`,
                pola: [pole("w", "Wartość $=$")],
                odpowiedz: { w: q(w) },
                wynik: `$${w}$`,
                rozwiazanie: [
                  `Mnożymy liczbę przez nawias i opuszczamy drugi nawias (${s > 0 ? "plus: bez zmiany znaków" : "minus: zmieniamy znaki"}): $${bez}$.`,
                  `Zbieramy wyrazy podobne: $${wyr([[cx, v], [t, ""]])}$.`,
                  `Wstawiamy $${v}=${liczba}$: $${cx === 1 ? nz(liczba) : cx === -1 ? `-${nz(liczba)}` : `${cx} \\cdot ${nz(liczba)}`}${t === 0 ? "" : ` ${t < 0 ? "-" : "+"} ${Math.abs(t)}`} = ${w}$.`,
                ],
              };
            });
          },
        },
        {
          id: "obwod-trojkata",
          nazwa: "Obwód trójkąta",
          opis: "Zapisz obwód trójkąta o bokach z literą, uprość go i podaj współczynnik oraz wyraz wolny.",
          generuj(r) {
            const v = r.pick(["a", "x", "n"]);
            return probuj(() => {
              const c = [r.int(1, 3), r.int(1, 3), r.int(1, 3)];
              const d = [r.int(-3, 6), r.int(-3, 6), r.int(-3, 6)];
              const s = c[0] + c[1] + c[2];
              const t = d[0] + d[1] + d[2];
              if (t === 0 || d.filter((e) => e === 0).length > 1) return null;
              const bok = (i) => wyr([[c[i], v], [d[i], ""]]);
              return {
                tresc: `Trójkąt ma boki długości $${bok(0)}$ cm, $${bok(1)}$ cm i $${bok(2)}$ cm. Zapisz obwód tego trójkąta jako sumę uproszczoną. Podaj współczynnik przy $${v}$ i wyraz wolny.`,
                pola: [pole("p", `Współczynnik przy $${v}$ $=$`), pole("w", "Wyraz wolny $=$")],
                odpowiedz: { p: q(s), w: q(t) },
                wynik: `$${wyr([[s, v], [t, ""]])}$ cm`,
                rozwiazanie: [
                  `Obwód to suma długości trzech boków: $(${bok(0)}) + (${bok(1)}) + (${bok(2)})$.`,
                  `Wyrazy z literą $${v}$: $${wyr([[c[0], v], [c[1], v], [c[2], v]])} = ${wyr([[s, v]])}$.`,
                  `Liczby: $${wyr([[d[0], ""], [d[1], ""], [d[2], ""]])} = ${t}$.`,
                  `Obwód: $${wyr([[s, v], [t, ""]])}$ cm.`,
                ],
              };
            });
          },
        },
      ],
    },

    // ------------------------------------------------------------------ Wyrażenia algebraiczne i procenty
    {
      id: "wyrazenia-i-procenty",
      nazwa: "Wyrażenia algebraiczne i procenty",
      sciaga: [
        {
          nazwa: "Procent z całości",
          slownie: "Procent zapisujemy jako ułamek dziesiętny i mnożymy przez $x$. Wynik to wyraz z literą.",
          tex: "p\\%\\text{ z }x=\\frac{p}{100}\\cdot x",
          litery: "$p$ – liczba procent, $x$ – całość.",
          przyklad: "Rower kosztuje $x$ zł. $20\\%$ ceny to $0{,}2x$ zł, a $5\\%$ ceny to $0{,}05x$ zł.",
          uwaga: "$20\\%$ z $x$ to $0{,}2x$, a nie $0{,}02x$ ani $20x$.",
        },
        {
          nazwa: "Podwyżka o dany procent",
          slownie: "Gdy cena $x$ rośnie o $p\\%$, nowa cena to $x$ plus $p\\%$ z $x$. Wyrazy podobne dodajemy ($x$ to $1x$) i dostajemy jedno wyrażenie: liczba razy $x$.",
          tex: "x+0{,}2x=1{,}2x",
          rysunek: `<svg viewBox="0 0 300 78"><rect class="w" x="20" y="12" width="200" height="28"/><rect class="w2" x="220" y="12" width="40" height="28"/><path class="l" d="M20 12h200v28h-200Z"/><path class="l" d="M220 12h40v28h-40Z"/><text class="t" x="120" y="31" text-anchor="middle">x</text><text class="t" x="240" y="31" text-anchor="middle">0,2x</text><path class="l" d="M20 50L260 50"/><path class="l" d="M20 46L20 54"/><path class="l" d="M260 46L260 54"/><text class="ta" x="140" y="70" text-anchor="middle">1,2x = x + 0,2x</text></svg>`,
          przyklad: "Bilet kosztował $x$ zł i zdrożał o $20\\%$. Nowa cena to $x+0{,}2x=1{,}2x$ zł. Dla $x=40$: $1{,}2\\cdot40=48$ zł.",
          uwaga: "$x+20$ to podwyżka o $20$ zł, a nie o $20\\%$.",
        },
        {
          nazwa: "Obniżka o dany procent",
          slownie: "Gdy cena $x$ maleje o $p\\%$, od $x$ odejmujemy $p\\%$ z $x$. Znowu dostajemy jedno mnożenie.",
          tex: "x-0{,}25x=0{,}75x",
          rysunek: `<svg viewBox="0 0 300 78"><rect class="w" x="20" y="12" width="150" height="28"/><rect class="w2" x="170" y="12" width="50" height="28"/><path class="l" d="M20 12h150v28h-150Z"/><path class="p" d="M170 12h50v28h-50Z"/><text class="t" x="95" y="31" text-anchor="middle">0,75x</text><text class="t" x="195" y="31" text-anchor="middle">0,25x</text><path class="l" d="M20 50L220 50"/><path class="l" d="M20 46L20 54"/><path class="l" d="M220 46L220 54"/><text class="ta" x="120" y="70" text-anchor="middle">x − 0,25x = 0,75x</text></svg>`,
          przyklad: "Kurtka kosztuje $x$ zł. Po obniżce o $25\\%$ kosztuje $x-0{,}25x=0{,}75x$ zł. Dla $x=200$: $0{,}75\\cdot200=150$ zł.",
          uwaga: "$0{,}25x$ to tylko wysokość obniżki, a nie nowa cena.",
        },
        {
          nazwa: "Sumy z procentami",
          slownie: "Gdy jest kilka wielkości, każdą zapisujemy osobno jako wyrażenie z $x$. Potem dodajemy i redukujemy wyrazy podobne.",
          przyklad: "Ala ma $x$ zł, a Ola ma o $50\\%$ więcej, czyli $1{,}5x$ zł. Razem mają $x+1{,}5x=2{,}5x$ zł.",
        },
        {
          nazwa: "Dwie zmiany po kolei",
          slownie: "Druga zmiana liczy się od nowej ceny, a nie od ceny początkowej. Dlatego zmiany się mnożą, a nie dodają.",
          tex: "x\\cdot1{,}2\\cdot0{,}8=0{,}96x",
          przyklad: "Cena $x$ wzrosła o $20\\%$, a potem nową cenę obniżono o $20\\%$. Po podwyżce: $1{,}2x$. Po obniżce: $0{,}8\\cdot1{,}2x=0{,}96x$. Cena jest o $4\\%$ niższa niż na początku.",
          uwaga: "Podwyżka o $20\\%$ i obniżka o $20\\%$ nie znoszą się. Wynik to $0{,}96x$, a nie $x$.",
        },
      ],
      jak: [
        "Oznacz literą wielkość początkową (np. cenę przed zmianą $x$).",
        "Zapisz procent jako ułamek dziesiętny i pomnóż przez $x$, np. $20\\%$ z $x$ to $0{,}2x$.",
        "Podwyżka: dodaj ten wyraz do $x$. Obniżka: odejmij go od $x$. Zredukuj wyrazy podobne.",
        "Wstaw liczbę za $x$ i policz. Sprawdź, czy wynik ma sens (po podwyżce więcej, po obniżce mniej).",
      ],
      zadania: [
        {
          nr: "44",
          tresc: "Cena towaru to $x$ zł. Sklep podwyższył ją o $30\\%$. Które wyrażenie opisuje nową cenę? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}3x$", "$1{,}3x$", "$x+30$", "$1{,}03x$"],
          poprawna: 1,
        },
        {
          nr: "45",
          tresc: "Kurtka kosztuje $x$ zł. Sklep obniżył jej cenę o $15\\%$. Które wyrażenie opisuje nową cenę kurtki? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}15x$", "$x-15$", "$1{,}15x$", "$0{,}85x$"],
          poprawna: 3,
        },
        {
          nr: "46",
          tresc: "Spodnie kosztują $x$ zł, a bluzka kosztuje o $40\\%$ więcej niż spodnie. Które wyrażenie opisuje cenę spodni i bluzki razem? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2{,}4x$", "$1{,}4x$", "$2{,}04x$", "$x+40$"],
          poprawna: 0,
        },
        {
          nr: "47",
          tresc: "Telefon kosztował $x$ zł. Sklep obniżył jego cenę o $0{,}15x$ zł. O ile procent obniżono cenę telefonu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1{,}5\\%$", "$0{,}15\\%$", "$15\\%$", "$85\\%$"],
          poprawna: 2,
        },
        {
          nr: "48",
          tresc: "Cena roweru to $x$ zł. Najpierw ją podwyższono o $20\\%$, a potem nową cenę obniżono o $20\\%$. Które wyrażenie opisuje cenę końcową? **Wybierz właściwą odpowiedź.**",
          opcje: ["$x$", "$0{,}8x$", "$1{,}2x$", "$0{,}96x$"],
          poprawna: 3,
        },
        {
          nr: "49",
          tresc: "Po obniżce o $40\\%$ towar kosztuje $0{,}6x$ zł, gdzie $x$ to cena przed obniżką. Ile złotych kosztuje po obniżce towar, który kosztował $50$ zł? **Wybierz właściwą odpowiedź.**",
          opcje: ["$20$ zł", "$30$ zł", "$10$ zł", "$40$ zł"],
          poprawna: 1,
        },
        {
          nr: "50",
          tresc: "Książka kosztuje $x$ zł. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Po podwyżce o $20\\%$ cena książki wynosi $1{,}2x$ zł.", litery: "PF", poprawna: 0 },
            { tekst: "Po obniżce o $20\\%$ cena książki wynosi $0{,}2x$ zł.", litery: "PF", poprawna: 1 },
            { tekst: "Dla $x=50$ cena książki po obniżce o $20\\%$ wynosi $30$ zł.", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "51",
          punkty: 3,
          tresc: "Kasia ma $x$ zł. Basia ma o $20\\%$ więcej niż Kasia, a Zosia ma o $50\\%$ mniej niż Kasia. Zapisz wyrażeniami, ile pieniędzy ma Basia i ile ma Zosia. Zapisz i uprość sumę pieniędzy wszystkich trzech dziewcząt. Ile złotych mają razem, gdy $x=40$? **Zapisz obliczenia.**",
          rozwiazanie: "Basia: $x+0{,}2x=1{,}2x$ zł.\n\nZosia: $x-0{,}5x=0{,}5x$ zł.\n\nRazem: $x+1{,}2x+0{,}5x=2{,}7x$ zł.\n\nDla $x=40$: $2{,}7\\cdot40=108$ zł.\n\nOdpowiedź: Dziewczęta mają razem $2{,}7x$ zł, czyli $108$ zł dla $x=40$.",
        },
        {
          nr: "52",
          punkty: 3,
          tresc: "Cena biletu to $x$ zł. W poniedziałek cenę obniżono o $10\\%$, a w piątek podwyższono o $10\\%$. Zapisz wyrażeniami cenę biletu w poniedziałek i w piątek. Zapisz i uprość różnicę tych cen. O ile złotych bilet jest droższy w piątek niż w poniedziałek, gdy $x=30$? **Zapisz obliczenia.**",
          rozwiazanie: "Poniedziałek: $x-0{,}1x=0{,}9x$ zł.\n\nPiątek: $x+0{,}1x=1{,}1x$ zł.\n\nRóżnica: $1{,}1x-0{,}9x=0{,}2x$ zł.\n\nDla $x=30$: $0{,}2\\cdot30=6$ zł.\n\nOdpowiedź: W piątek bilet jest droższy o $0{,}2x$ zł, czyli o $6$ zł dla $x=30$.",
        },
        {
          nr: "53",
          punkty: 3,
          tresc: "Pizza kosztuje $x$ zł. W promocji jej cenę obniżono o $20\\%$. Dostawa kosztuje $5$ zł i płaci się ją jeden raz. Zapisz wyrażeniem, ile zapłacimy za $3$ pizze z dostawą, i uprość to wyrażenie. Oblicz tę kwotę dla $x=40$. **Zapisz obliczenia.**",
          rozwiazanie: "Cena pizzy po obniżce: $x-0{,}2x=0{,}8x$ zł.\n\nTrzy pizze: $3\\cdot0{,}8x=2{,}4x$ zł.\n\nRazem z dostawą: $2{,}4x+5$ zł.\n\nDla $x=40$: $2{,}4\\cdot40+5=96+5=101$ zł.\n\nOdpowiedź: Za $3$ pizze z dostawą zapłacimy $2{,}4x+5$ zł, czyli $101$ zł dla $x=40$.",
        },
      ],
      generatory: [
        {
          id: "wzor-z-procentem",
          nazwa: "Który wzór?",
          opis: "Wybierz wyrażenie opisujące cenę po podwyżce lub obniżce o dany procent.",
          generuj(r) {
            const [rzecz] = r.pick(RZECZY);
            const wzrost = r.chance();
            const p = r.pick(wzrost ? [5, 10, 15, 20, 25, 30] : [5, 10, 15, 20, 25, 30, 40, 60, 70, 75]);
            const s = wzrost ? 1 : -1;
            const poprawne = `${dz(q(100 + s * p, 100))}x`;
            const bledne = [`${dz(q(p, 100))}x`, `x ${wzrost ? "+" : "-"} ${p}`, `${dz(q(100 - s * p, 100))}x`];
            const opcje = r.shuffle([poprawne, ...bledne]).map((o) => `$${o}$`);
            return {
              tresc: `Cena ${rzecz} wynosi $x$ zł. Tę cenę ${wzrost ? "podwyższono" : "obniżono"} o $${p}\\%$. Które wyrażenie opisuje nową cenę?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Nowa cena", opcje }],
              odpowiedz: { w: opcje.indexOf(`$${poprawne}$`) },
              wynik: `$${poprawne}$`,
              rozwiazanie: [
                `$${p}\\%$ ceny to $${dz(q(p, 100))}x$.`,
                `${wzrost ? "Podwyżka" : "Obniżka"}: $x ${wzrost ? "+" : "-"} ${dz(q(p, 100))}x = ${poprawne}$.`,
              ],
            };
          },
        },
        {
          id: "cena-po-zmianie",
          nazwa: "Cena po zmianie",
          opis: "Zapisz wyrażeniem cenę po podwyżce lub obniżce, wstaw liczbę za $x$ i oblicz.",
          generuj(r) {
            return probuj(() => {
              const p = r.pick([5, 10, 15, 20, 25, 30, 40, 50, 60, 75]);
              const wzrost = r.chance();
              const s = wzrost ? 1 : -1;
              if (r.chance()) {
                const [rzecz, ceny] = r.pick(RZECZY);
                const N = r.pick(ceny);
                if (wzrost && p > 30) return null;
                const wsp = q(100 + s * p, 100);
                const w = wsp.mul(N);
                if (w.d > 2) return null;
                return {
                  tresc: `Cena ${rzecz} wynosi $x$ zł. Tę cenę ${wzrost ? "podwyższono" : "obniżono"} o $${p}\\%$. Zapisz nową cenę wyrażeniem z $x$ i oblicz ją dla $x=${N}$ zł.`,
                  pola: [pole("w", "Nowa cena (w zł) $=$")],
                  odpowiedz: { w },
                  wynik: `$${dz(w)}$ zł`,
                  rozwiazanie: [
                    `$${p}\\%$ ceny to $${dz(q(p, 100))}x$.`,
                    `Nowa cena: $x ${wzrost ? "+" : "-"} ${dz(q(p, 100))}x = ${dz(wsp)}x$.`,
                    `Wstawiamy $x=${N}$: $${dz(wsp)} \\cdot ${N} = ${dz(w)}$ zł.`,
                  ],
                };
              }
              const N = r.pick([20, 40, 50, 60, 80, 100, 120, 150, 200]);
              const [A, B] = r.pick([["Ala", "Ola"], ["Kuba", "Paweł"], ["Ewa", "Marta"]]);
              const wspB = q(100 + s * p, 100);
              const wspRazem = q(200 + s * p, 100);
              const w = wspRazem.mul(N);
              if (w.d > 2) return null;
              return {
                tresc: `${A} ma $x$ zł, a ${B} ma o $${p}\\%$ ${wzrost ? "więcej" : "mniej"} pieniędzy niż ${A}. Zapisz wyrażeniem, ile złotych mają razem, i oblicz to dla $x=${N}$.`,
                pola: [pole("w", "Razem (w zł) $=$")],
                odpowiedz: { w },
                wynik: `$${dz(w)}$ zł`,
                rozwiazanie: [
                  `${B} ma $x ${wzrost ? "+" : "-"} ${dz(q(p, 100))}x = ${dz(wspB)}x$ zł.`,
                  `Razem: $x + ${dz(wspB)}x = ${dz(wspRazem)}x$ zł.`,
                  `Wstawiamy $x=${N}$: $${dz(wspRazem)} \\cdot ${N} = ${dz(w)}$ zł.`,
                ],
              };
            });
          },
        },
        {
          id: "dwie-zmiany",
          nazwa: "Dwie zmiany ceny",
          opis: "Cenę zmieniono dwa razy po kolei. Podaj liczbę, przez którą mnożymy $x$, żeby dostać cenę końcową.",
          generuj(r) {
            const [rzecz] = r.pick(RZECZY);
            return probuj(() => {
              const p1 = r.pick([10, 20, 25, 30, 40, 50]);
              const p2 = r.pick([10, 20, 25, 30, 40, 50]);
              const s1 = r.chance() ? 1 : -1;
              const s2 = r.chance() ? 1 : -1;
              const f1 = q(100 + s1 * p1, 100);
              const f2 = q(100 + s2 * p2, 100);
              const c = f1.mul(f2);
              if (!c.mul(1000).calkowita || (c.n === 1 && c.d === 1)) return null;
              if ((s1 > 0 && p1 > 30) || (s2 > 0 && p2 > 30)) return null;
              const cz = (s) => (s > 0 ? "podwyższono" : "obniżono");
              return {
                tresc: `Cena ${rzecz} wynosi $x$ zł. Najpierw tę cenę ${cz(s1)} o $${p1}\\%$, a potem nową cenę ${cz(s2)} o $${p2}\\%$. Cena końcowa to $c\\cdot x$ zł. Ile wynosi $c$?`,
                pola: [pole("c", "$c$ $=$")],
                odpowiedz: { c },
                wynik: `$${dz(c)}$`,
                rozwiazanie: [
                  `Po pierwszej zmianie cena to $${dz(f1)}x$ zł.`,
                  `Druga zmiana liczy się od nowej ceny: $${dz(f2)}\\cdot${dz(f1)}x$ zł.`,
                  `Mnożymy: $${dz(f2)}\\cdot${dz(f1)}=${dz(c)}$. Cena końcowa to $${dz(c)}x$ zł.`,
                ],
              };
            });
          },
        },
      ],
    },
  ],
};
