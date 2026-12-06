// Klasa 4 (szkoła podstawowa) · rozdział II „Dodawanie i odejmowanie” – Klucz do matematyki 4 (Nowa Era, 2026).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** Liczba do wzoru: od pięciu cyfr z cienkimi odstępami, 12345 -> "12\,345" (liczby czterocyfrowe bez odstępu). */
const t = (n) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : String(n));

/** Nazwy miejsc w zapisie liczby, od jedności: dopełniacz („na miejscu setek”) i mianownik. */
const MIEJSCA = ["jedności", "dziesiątek", "setek", "tysięcy", "dziesiątek tysięcy", "setek tysięcy"];
const MIEJSCA_M = ["jedności", "dziesiątki", "setki", "tysiące", "dziesiątki tysięcy", "setki tysięcy"];

/** Ile cyfr ma liczba – po polsku: czterocyfrowa. */
const CYFROWA = { 4: "czterocyfrową", 5: "pięciocyfrową" };

/** Ciąg `ile` różnych cyfr; pierwsza (najwyższe miejsce) nie jest zerem. */
function cyfryRozne(r, ile, zZerem = false) {
  for (;;) {
    const c = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, ile);
    if (c[0] !== 0 && (!zZerem || c.includes(0))) return c;
  }
}
const liczbaZCyfr = (c) => Number(c.join(""));

/** Zaokrąglenie do wielokrotności p (od połowy w górę). */
const zaokr = (n, p) => Math.floor((n + p / 2) / p) * p;

/** „na 3 równe części”, „na 5 równych części”. */
const czesci = (n) => (n <= 4 ? "równe części" : "równych części");

const PORZADKOWE = ["pierwszy", "drugi", "trzeci", "czwarty", "piąty", "szósty", "siódmy"];

/** Forma rzeczownika po liczebniku: 1 – jedna, 2–4 (oprócz 12–14) – kilka, reszta – wiele. */
const forma = (n, jedna, kilka, wiele) => (n === 1 ? jedna : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? kilka : wiele);

/** Liczba słowami (1–999 999), np. 23 456 -> „dwadzieścia trzy tysiące czterysta pięćdziesiąt sześć”. */
const SL_J = ["", "jeden", "dwa", "trzy", "cztery", "pięć", "sześć", "siedem", "osiem", "dziewięć"];
const SL_N = ["dziesięć", "jedenaście", "dwanaście", "trzynaście", "czternaście", "piętnaście", "szesnaście", "siedemnaście", "osiemnaście", "dziewiętnaście"];
const SL_D = ["", "", "dwadzieścia", "trzydzieści", "czterdzieści", "pięćdziesiąt", "sześćdziesiąt", "siedemdziesiąt", "osiemdziesiąt", "dziewięćdziesiąt"];
const SL_S = ["", "sto", "dwieście", "trzysta", "czterysta", "pięćset", "sześćset", "siedemset", "osiemset", "dziewięćset"];
function slowaTrzy(n) {
  const d = Math.floor(n / 10) % 10;
  return [SL_S[Math.floor(n / 100)], ...(d === 1 ? [SL_N[n % 10]] : [SL_D[d], SL_J[n % 10]])].filter(Boolean).join(" ");
}
function slownie(n) {
  const tys = Math.floor(n / 1000);
  const w = [];
  if (tys === 1) w.push("tysiąc");
  else if (tys > 1) w.push(slowaTrzy(tys), forma(tys, "", "tysiące", "tysięcy"));
  if (n % 1000 > 0) w.push(slowaTrzy(n % 1000));
  return w.join(" ");
}

// --- Rysunki: współrzędne liczymy ze wzorów, żeby kreski były w równych odstępach, a punkty leżały dokładnie na swoich liczbach.
const r1 = (x) => Math.round(x * 10) / 10;

/**
 * Oś liczbowa od `od` do `koniec`: kreski co `krok`, podpisane co `duze`.
 * punkty: [{ n, lit, wyr }] – kropka na liczbie n z podpisem nad nią (wyr: dodatkowe kółko);
 * klamry: [{ a, b, tekst, kreskowa }] – klamra pod osią z podpisem; srodek: { n, tekst } – przerywana kreska nad osią.
 */
function osLiczbowa({ od, koniec, krok, duze, punkty = [], klamry = [], srodek }) {
  const x0 = 24, x1 = 276, Y = 56, Yk = 98;
  const sx = (n) => r1(x0 + ((n - od) / (koniec - od)) * (x1 - x0));
  const duzeKr = [], maleKr = [], liczby = [];
  for (let n = od; n <= koniec; n += krok) {
    const x = sx(n);
    if (n % duze === 0) {
      duzeKr.push(`M${x} ${Y - 7}V${Y + 7}`);
      liczby.push(`<text x="${x}" y="${Y + 26}" text-anchor="middle">${n}</text>`);
    } else maleKr.push(`M${x} ${Y - 4}V${Y + 4}`);
  }
  let s = `<svg viewBox="0 0 300 ${klamry.length ? Yk + 28 : 92}"><line class="l" x1="${x0 - 12}" y1="${Y}" x2="${x1 + 12}" y2="${Y}"/>`;
  if (maleKr.length) s += `<path class="os" d="${maleKr.join("")}"/>`;
  s += `<path class="l" d="${duzeKr.join("")}"/>${liczby.join("")}`;
  if (srodek) s += `<line class="p" x1="${sx(srodek.n)}" y1="22" x2="${sx(srodek.n)}" y2="${Y}"/><text class="tm" x="${sx(srodek.n)}" y="14" text-anchor="middle">${srodek.tekst}</text>`;
  for (const p of punkty) {
    const x = sx(p.n);
    if (p.wyr) s += `<circle class="a" cx="${x}" cy="${Y}" r="8"/>`;
    s += `<circle class="k" cx="${x}" cy="${Y}" r="4.5"/>`;
    if (p.lit) s += `<text class="${p.wyr ? "ta" : "t"}" x="${x}" y="${Y - 18}" text-anchor="middle">${p.lit}</text>`;
  }
  for (const k of klamry) {
    const a = r1(sx(k.a) + 2), b = r1(sx(k.b) - 2);
    s += `<path class="${k.kreskowa ? "p" : "a"}" d="M${a} ${Yk - 7}V${Yk}H${b}V${Yk - 7}"/>`
      + `<text class="${k.kreskowa ? "tm" : "ta"}" x="${r1((a + b) / 2)}" y="${Yk + 20}" text-anchor="middle">${k.tekst}</text>`;
  }
  return s + "</svg>";
}

/** Tabelka miejsc w liczbie $25\,306$: cyfry, nazwy miejsc i wartości cyfr. */
function tabelaMiejsc() {
  const nazwy = [["dziesiątki", "tysięcy"], ["tysiące"], ["setki"], ["dziesiątki"], ["jedności"]];
  const cyfry = [2, 5, 3, 0, 6], wart = ["20 000", "5000", "300", "0", "6"];
  const w = 64, x0 = 5;
  let s = `<svg viewBox="0 0 330 144"><rect class="w" x="${x0 + w}" y="4" width="${w}" height="112"/><rect class="w2" x="${x0 + 2 * w}" y="4" width="${w}" height="112"/>`
    + `<rect class="l" x="${x0}" y="4" width="${5 * w}" height="112"/><path class="l" d="M${x0} 38H${x0 + 5 * w}M${x0} 76H${x0 + 5 * w}`;
  for (let i = 1; i < 5; i++) s += `M${x0 + i * w} 4V116`;
  s += `"/>`;
  nazwy.forEach((n, i) => {
    const cx = x0 + i * w + w / 2;
    n.forEach((linia, j) => { s += `<text class="tm" x="${cx}" y="${n.length === 1 ? 26 : 18 + j * 13}" text-anchor="middle">${linia}</text>`; });
    s += `<text x="${cx}" y="62" text-anchor="middle">${cyfry[i]}</text><text x="${cx}" y="102" text-anchor="middle">${wart[i]}</text>`;
  });
  return s + `<text class="tm" x="165" y="136" text-anchor="middle">25 306 = 20 000 + 5000 + 300 + 6</text></svg>`;
}

/** Dwa odcinki o tej samej długości, przesunięte o 3: ta sama różnica ($83-47$ i $86-50$). */
function rownaRoznica() {
  const xs = (n) => r1(44 + (n - 47) * 5.5);
  const rzad = (y, a, b, kl) => {
    const xa = xs(a), xb = xs(b);
    return `<path class="${kl}" d="M${xa} ${y - 6}V${y + 6}M${xa} ${y}H${xb}M${xb} ${y - 6}V${y + 6}"/>`
      + `<text x="${r1(xa - 8)}" y="${y + 5}" text-anchor="end">${a}</text><text x="${r1(xb + 8)}" y="${y + 5}">${b}</text>`
      + `<text class="ta" x="${r1((xa + xb) / 2)}" y="${y - 12}" text-anchor="middle">${b} − ${a} = ${b - a}</text>`;
  };
  return `<svg viewBox="0 0 300 104">${rzad(34, 47, 83, "a")}${rzad(88, 50, 86, "l")}<text class="tm" x="150" y="57" text-anchor="middle">obie liczby zwiększone o 3</text></svg>`;
}

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 1. Jak zapisujemy liczby
    {
      id: "zapis-liczb",
      nazwa: "Jak zapisujemy liczby",
      sciaga: [
        {
          nazwa: "Cyfry i miejsca w liczbie",
          slownie: "Liczby zapisujemy dziesięcioma cyframi: $0$, $1$, $2$, $3$, $4$, $5$, $6$, $7$, $8$, $9$. Z cyfr układamy liczby, tak jak z liter układamy słowa. O wartości cyfry decyduje miejsce, na którym stoi. Miejsca liczymy od prawej: jedności, dziesiątki, setki, tysiące, dziesiątki tysięcy, setki tysięcy.",
          przyklad: "W liczbie $25\\,306$ cyfra $5$ stoi na miejscu tysięcy, więc oznacza $5000$. Cyfra $3$ stoi na miejscu setek i oznacza $300$.",
          rysunek: tabelaMiejsc(),
          uwaga: "Ta sama cyfra w różnych miejscach znaczy co innego: w liczbie $353$ pierwsza trójka to $300$, a ostatnia tylko $3$.",
        },
        {
          nazwa: "Rozwinięty zapis liczby",
          slownie: "Liczbę można rozłożyć na sumę: każdą cyfrę zapisujemy razem z jej wartością. Zero na jakimś miejscu oznacza, że nie ma tam żadnego składnika.",
          tex: "4375=4000+300+70+5",
          przyklad: "$60\\,208=60\\,000+200+8$. Brakuje tysięcy i dziesiątek, więc na tych miejscach stoją zera.",
          uwaga: "Zero trzeba zapisać: $4$ tysiące i $5$ jedności to $4005$, a nie $45$.",
        },
        {
          nazwa: "Duże liczby i grupy cyfr",
          slownie: "Duże liczby dzielimy od prawej strony na grupy po trzy cyfry, żeby łatwiej je czytać. $1000$ to tysiąc, a $1\\,000\\,000$ to milion.",
          przyklad: "$2\\,450\\,300$ czytamy: dwa miliony czterysta pięćdziesiąt tysięcy trzysta.",
          uwaga: "Grupy po trzy cyfry zaczynamy odliczać od prawej, a nie od lewej.",
        },
        {
          nazwa: "Porównywanie liczb",
          slownie: "Liczba z większą liczbą cyfr jest większa. Gdy cyfr jest tyle samo, porównujemy cyfry od lewej strony i patrzymy na pierwszą różną.",
          przyklad: "$48\\,215<48\\,521$, bo pierwsze dwie cyfry są takie same, a na miejscu setek jest $2<5$. Liczba $9876$ jest mniejsza od $12\\,000$, bo ma mniej cyfr.",
          uwaga: "Nie porównuj liczb od prawej strony. Większa jest ta liczba, która ma większą cyfrę na pierwszym różnym miejscu od lewej.",
        },
        {
          nazwa: "Znaki porównania",
          slownie: "Między dwiema liczbami piszemy znak. Znak $<$ czytamy „mniejsze niż”, znak $>$ czytamy „większe niż”, a znak $=$ czytamy „równe”. Ostry koniec znaku zawsze wskazuje mniejszą liczbę.",
          przyklad: "$4800<5200$ i $5200>4800$. Gdy po jednej stronie jest działanie, najpierw je oblicz: $2000+300<2400$, bo po lewej jest $2300$.",
          uwaga: "Ostry koniec znaku musi wskazywać mniejszą liczbę. Dlatego $9<5$ jest fałszem, a $5<9$ prawdą.",
        },
      ],
      jak: [
        "Policz cyfry liczby i zapisz nazwy miejsc od prawej: jedności, dziesiątki, setki, tysiące…",
        "Odczytaj, na którym miejscu stoi cyfra, o którą pytają, i dopisz tyle zer, ile trzeba.",
        "Przy porównywaniu najpierw sprawdź, ile cyfr mają liczby, a potem porównuj cyfry od lewej.",
        "Układając liczbę z podanych cyfr, pamiętaj, że zero nie może stać na początku.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "Jaką wartość ma cyfra $7$ w liczbie $507\\,438$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$7$", "$700$", "$7000$", "$70\\,000$"],
          poprawna: 2,
        },
        {
          nr: "2",
          tresc: "Jak zapisać cyframi liczbę $40\\,000+3000+60+8$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$43\\,608$", "$43\\,068$", "$40\\,368$", "$4368$"],
          poprawna: 1,
        },
        {
          nr: "3",
          tresc: "Dana jest liczba $120\\,450$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Cyfra $2$ stoi na miejscu dziesiątek tysięcy.", litery: "PF", poprawna: 0 },
            { tekst: "Cyfra $4$ oznacza w tej liczbie $40$.", litery: "PF", poprawna: 1 },
            { tekst: "Na miejscu tysięcy stoi cyfra $0$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "4",
          tresc: "Która z liczb jest największa? **Wybierz właściwą odpowiedź.**",
          opcje: ["$44\\,999$", "$45\\,980$", "$45\\,098$", "$45\\,890$"],
          poprawna: 1,
        },
        {
          nr: "5",
          tresc: "Jak zapisać cyframi liczbę: dwa miliony trzysta tysięcy czterdzieści? **Wybierz właściwą odpowiedź.**",
          opcje: ["$230\\,040$", "$2\\,030\\,040$", "$2\\,300\\,400$", "$2\\,300\\,040$"],
          poprawna: 3,
        },
        {
          nr: "6",
          tresc: "Który zapis jest prawdziwy? **Wybierz właściwą odpowiedź.**",
          opcje: ["$7084<7480$", "$7084>7480$", "$7084=7480$", "$7048>7084$"],
          poprawna: 0,
        },
        {
          nr: "7",
          tresc: "Jak czytamy liczbę $3\\,050\\,200$? **Wybierz właściwą odpowiedź.**",
          opcje: ["trzysta pięć tysięcy dwieście", "trzy miliony pięćset tysięcy dwieście", "trzy miliony pięćdziesiąt tysięcy dwadzieścia", "trzy miliony pięćdziesiąt tysięcy dwieście"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "8",
          punkty: 2,
          tresc: "Z cyfr $3$, $0$, $7$, $5$, $9$, używając każdej dokładnie raz, zapisz największą i najmniejszą liczbę pięciocyfrową. **Zapisz obliczenia.**",
          rozwiazanie: "Największą liczbę dostajemy, ustawiając cyfry od największej do najmniejszej: $9$, $7$, $5$, $3$, $0$, czyli $97\\,530$.\n\nNajmniejszą liczbę dostajemy, ustawiając cyfry od najmniejszej do największej. Zero nie może jednak stać na początku, bo wtedy liczba miałaby tylko cztery cyfry.\n\nNa początku stawiamy więc najmniejszą cyfrę różną od zera, czyli $3$, a potem $0$, $5$, $7$, $9$: $30\\,579$.\n\nOdpowiedź: Największa liczba to $97\\,530$, a najmniejsza to $30\\,579$.",
        },
        {
          nr: "9",
          punkty: 2,
          tresc: "Liczba ma $6$ setek tysięcy, $2$ tysiące, $9$ setek i $4$ jedności. Zapisz tę liczbę cyframi i w postaci sumy. **Zapisz obliczenia.**",
          rozwiazanie: "Wypisujemy miejsca od lewej: setki tysięcy $6$, dziesiątki tysięcy $0$, tysiące $2$, setki $9$, dziesiątki $0$, jedności $4$.\n\nNa miejscach dziesiątek tysięcy i dziesiątek nic nie ma, więc stawiamy tam zera: $602\\,904$.\n\nW postaci sumy: $600\\,000+2000+900+4$.\n\nOdpowiedź: Liczba to $602\\,904=600\\,000+2000+900+4$.",
        },
        {
          nr: "10",
          punkty: 2,
          tresc: "Wstaw w miejsce kropek znak $<$, $>$ albo $=$: a) $48\\,305\\ldots48\\,350$, b) $9999\\ldots10\\,000$, c) $2000+500\\ldots2500$. **Zapisz obliczenia.**",
          rozwiazanie: "a) Obie liczby mają pięć cyfr, więc porównujemy od lewej. Pierwsze trzy cyfry są takie same ($483$). Na miejscu dziesiątek jest $0$ i $5$, a $0<5$. Więc $48\\,305<48\\,350$.\n\nb) Liczba $9999$ ma cztery cyfry, a $10\\,000$ ma pięć cyfr. Liczba z mniejszą liczbą cyfr jest mniejsza. Więc $9999<10\\,000$.\n\nc) Najpierw liczymy lewą stronę: $2000+500=2500$. Po obu stronach jest $2500$, więc $2000+500=2500$.\n\nOdpowiedź: a) $<$, b) $<$, c) $=$.",
        },
      ],
      generatory: [
        {
          id: "zapis-cyfra-wartosc",
          nazwa: "Cyfra i jej miejsce",
          opis: "Odczytaj cyfrę z danego miejsca, wartość cyfry albo zapisz liczbę z postaci rozwiniętej.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const ile = r.int(4, 5);
            const c = cyfryRozne(r, ile, tryb === 2);
            const N = liczbaZCyfr(c);
            const od_prawej = `Miejsca liczymy od prawej: ${MIEJSCA_M.slice(0, ile).join(", ")}.`;
            if (tryb === 0) {
              const k = r.int(0, ile - 1);
              const d = c[ile - 1 - k];
              return {
                tresc: `Jaka cyfra stoi na miejscu ${MIEJSCA[k]} w liczbie $${t(N)}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Cyfra" }],
                odpowiedz: { w: d },
                wynik: `cyfra $${d}$`,
                rozwiazanie: [od_prawej, `Na miejscu ${MIEJSCA[k]} stoi cyfra $${d}$.`],
              };
            }
            if (tryb === 1) {
              const k = r.pick(c.map((d, i) => [d, ile - 1 - i]).filter(([d]) => d > 0))[1];
              const d = c[ile - 1 - k];
              const w = d * 10 ** k;
              return {
                tresc: `Jaką wartość ma cyfra $${d}$ w liczbie $${t(N)}$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wartość" }],
                odpowiedz: { w },
                wynik: `$${t(w)}$`,
                rozwiazanie: [
                  od_prawej,
                  `Cyfra $${d}$ stoi na miejscu ${MIEJSCA[k]}.`,
                  k === 0
                    ? `Na miejscu jedności cyfra znaczy tyle, ile wynosi: $${d}$.`
                    : d === 1
                      ? `Jedynka na miejscu ${MIEJSCA[k]} oznacza $${t(10 ** k)}$.`
                      : `Jej wartość to $${d} \\cdot ${t(10 ** k)} = ${t(w)}$.`,
                ],
              };
            }
            const skl = c.map((d, i) => [d, ile - 1 - i]).filter(([d]) => d > 0);
            return {
              tresc: `Zapisz cyframi liczbę $${skl.map(([d, k]) => t(d * 10 ** k)).join(" + ")}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: N },
              wynik: `$${t(N)}$`,
              rozwiazanie: [
                `Składniki podpowiadają cyfry: ${skl.map(([d, k]) => `$${d}$ na miejscu ${MIEJSCA[k]}`).join(", ")}.`,
                `Na pozostałych miejscach stoją zera.`,
                `Cała liczba to $${t(N)}$.`,
              ],
            };
          },
        },
        {
          id: "zapis-najwieksza",
          nazwa: "Największa i najmniejsza",
          opis: "Wybierz największą albo najmniejszą z liczb, albo ułóż taką liczbę z podanych cyfr.",
          generuj(r) {
            if (r.chance(0.6)) {
              const ile = r.int(4, 6);
              const c = cyfryRozne(r, ile);
              const liczby = new Set([liczbaZCyfr(c)]);
              while (liczby.size < 4) {
                const d = [...c];
                const i = r.int(0, ile - 1);
                const j = r.int(0, ile - 1);
                if (i === j) continue;
                [d[i], d[j]] = [d[j], d[i]];
                if (d[0] === 0) continue;
                liczby.add(liczbaZCyfr(d));
              }
              const opcje = r.shuffle([...liczby]);
              const duza = r.chance();
              const odp = duza ? Math.max(...opcje) : Math.min(...opcje);
              const rosnaco = [...opcje].sort((x, y) => x - y);
              return {
                tresc: `Która z liczb jest ${duza ? "największa" : "najmniejsza"}: ${opcje.slice(0, 3).map((n) => `$${t(n)}$`).join(", ")} czy $${t(opcje[3])}$?`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Odpowiedź", opcje: opcje.map((n) => `$${t(n)}$`) }],
                odpowiedz: { w: opcje.indexOf(odp) },
                wynik: `$${t(odp)}$`,
                rozwiazanie: [
                  "Wszystkie liczby mają tyle samo cyfr, więc porównujemy je cyfra po cyfrze od lewej strony.",
                  `Po uporządkowaniu: $${rosnaco.map(t).join(" < ")}$.`,
                  `${duza ? "Największa" : "Najmniejsza"} jest liczba $${t(odp)}$.`,
                ],
              };
            }
            const ile = r.int(4, 5);
            const c = r.shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, ile);
            const duza = r.chance();
            let u;
            if (duza) {
              u = [...c].sort((x, y) => y - x);
            } else {
              u = [...c].sort((x, y) => x - y);
              if (u[0] === 0) [u[0], u[1]] = [u[1], u[0]];
            }
            const N = liczbaZCyfr(u);
            const rozw = [
              duza
                ? "Największą liczbę dostajemy, ustawiając cyfry od największej do najmniejszej."
                : "Najmniejszą liczbę dostajemy, ustawiając cyfry od najmniejszej do największej, ale zero nie może stać na początku.",
            ];
            if (!duza && c.includes(0)) rozw.push(`Na początku stawiamy najmniejszą cyfrę różną od zera, czyli $${u[0]}$, a zero zaraz za nią.`);
            rozw.push(`Otrzymujemy liczbę $${t(N)}$.`);
            return {
              tresc: `Z cyfr ${c.map((d) => `$${d}$`).join(", ")} (każdej użyj dokładnie raz) ułóż ${duza ? "największą" : "najmniejszą"} liczbę ${CYFROWA[ile]}.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: N },
              wynik: `$${t(N)}$`,
              rozwiazanie: rozw,
            };
          },
        },
        {
          id: "zapis-porownanie",
          nazwa: "Znaki <, > i =",
          opis: "Porównaj dwie liczby (albo sumę i liczbę) i wybierz znak: mniejsze, większe albo równe.",
          generuj(r) {
            const opcje = ["$<$", "$>$", "$=$"];
            const odp = (x, y) => (x < y ? 0 : x > y ? 1 : 2);
            if (r.chance(0.75)) {
              const ile = r.int(4, 6);
              const A = r.int(10 ** (ile - 1), 10 ** ile - 1);
              let B;
              if (r.chance(0.25)) {
                const ileB = ile === 4 ? 5 : ile - 1;
                B = r.int(10 ** (ileB - 1), 10 ** ileB - 1);
              } else {
                const s = String(A).split("");
                const i = r.int(1, ile - 1);
                s[i] = String((Number(s[i]) + r.int(1, 9)) % 10);
                B = Number(s.join(""));
              }
              const a = String(A), b = String(B);
              let rozw;
              if (a.length !== b.length) {
                rozw = [`Liczba $${t(a.length > b.length ? A : B)}$ ma więcej cyfr (${Math.max(a.length, b.length)} i ${Math.min(a.length, b.length)}), więc jest większa.`];
              } else {
                const i = [...a].findIndex((c, j) => c !== b[j]);
                rozw = [
                  "Obie liczby mają tyle samo cyfr, więc porównujemy cyfry od lewej strony.",
                  `Pierwsza różna cyfra stoi na miejscu ${MIEJSCA[a.length - 1 - i]}: w pierwszej liczbie jest $${a[i]}$, a w drugiej $${b[i]}$.`,
                ];
              }
              return {
                tresc: `Jaki znak pasuje w miejsce $\\square$: $${t(A)} \\;\\square\\; ${t(B)}$?`,
                pola: [{ id: "w", typ: "wybor", etykieta: "Znak", opcje }],
                odpowiedz: { w: odp(A, B) },
                wynik: opcje[odp(A, B)],
                rozwiazanie: [...rozw, `Zatem $${t(A)} ${["<", ">", "="][odp(A, B)]} ${t(B)}$.`],
              };
            }
            const x = r.int(1, 8) * 1000, y = r.int(1, 9) * 100, z = r.int(1, 9) * 10;
            const S = x + y + z;
            const B = S + r.pick([-100, -10, 0, 0, 10, 100]);
            return {
              tresc: `Jaki znak pasuje w miejsce $\\square$: $${t(x)} + ${y} + ${z} \\;\\square\\; ${t(B)}$?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Znak", opcje }],
              odpowiedz: { w: odp(S, B) },
              wynik: opcje[odp(S, B)],
              rozwiazanie: [`Najpierw liczymy lewą stronę: $${t(x)} + ${y} + ${z} = ${t(S)}$.`, `Porównujemy $${t(S)}$ i $${t(B)}$: $${t(S)} ${["<", ">", "="][odp(S, B)]} ${t(B)}$.`],
            };
          },
        },
        {
          id: "zapis-slownie",
          nazwa: "Liczba słowami",
          opis: "Zapisz cyframi liczbę podaną słowami (do dziesiątek tysięcy).",
          generuj(r) {
            const N = r.chance(0.3) ? r.int(1, 99) * 1000 + r.pick([0, 0, 5, 40, 300, 305, 12, 7]) : r.int(1001, 99999);
            const tys = Math.floor(N / 1000), reszta = N % 1000;
            const kroki = [`Najpierw zapisujemy, ile jest tysięcy: ${tys === 1 ? "tysiąc" : slowaTrzy(tys)} to $${tys}$.`];
            if (reszta > 0) kroki.push(`Dalsza część: ${slowaTrzy(reszta)} to $${reszta}$. Po tysiącach muszą stać trzy cyfry, więc dopisujemy zera na początku: $${String(reszta).padStart(3, "0")}$.`);
            else kroki.push("Po tysiącach nic nie ma, więc na końcu stoją trzy zera.");
            kroki.push(`Cała liczba to $${t(N)}$.`);
            return {
              tresc: `Zapisz cyframi liczbę: ${slownie(N)}.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: N },
              wynik: `$${t(N)}$`,
              rozwiazanie: kroki,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 2. Oś liczbowa
    {
      id: "os-liczbowa",
      nazwa: "Oś liczbowa",
      sciaga: [
        {
          nazwa: "Co to jest oś liczbowa",
          slownie: "Oś liczbowa to prosta, na której zaznaczamy punkt $0$ i odcinek jednostkowy. Liczby rosną w prawo, a każdej liczbie odpowiada jeden punkt. Im bardziej na prawo leży punkt, tym większa jest jego liczba.",
          przyklad: "Liczba $7$ leży o $7$ odcinków jednostkowych na prawo od zera, więc jest na osi dalej niż liczba $4$.",
          uwaga: "Odcinki jednostkowe muszą być wszędzie równe, inaczej nie da się czytać liczb z osi.",
        },
        {
          nazwa: "Odczytywanie liczb z podziałki",
          slownie: "Podziałka to kreski na osi w równych odstępach. Policz, na ile równych części podzielono odcinek między dwiema liczbami. Długość jednej części dostaniesz, gdy podzielisz długość odcinka przez liczbę części.",
          tex: "\\text{długość odcinka}:\\text{liczba części}",
          przyklad: "Między $0$ i $100$ jest $5$ równych części. Jedna część to $100:5=20$, więc kolejne punkty to $20$, $40$, $60$, $80$.",
          rysunek: osLiczbowa({ od: 0, koniec: 100, krok: 20, duze: 20, punkty: [20, 40, 60, 80].map((n) => ({ n })), klamry: [{ a: 0, b: 20, tekst: "część: 20" }] }),
          uwaga: "Licz części (przerwy między kreskami), a nie same kreski: $5$ części to $6$ kresek razem z końcami.",
        },
        {
          nazwa: "Odległość dwóch liczb na osi",
          slownie: "Odległość między dwiema liczbami na osi to różnica: od większej odejmujemy mniejszą.",
          przyklad: "Od liczby $35$ do liczby $80$ jest $80-35=45$ jednostek.",
          rysunek: osLiczbowa({ od: 30, koniec: 90, krok: 5, duze: 10, punkty: [{ n: 35, lit: "35" }, { n: 80, lit: "80" }], klamry: [{ a: 35, b: 80, tekst: "80 − 35 = 45" }] }),
          uwaga: "Odległości nie dodajemy: między $35$ a $80$ jest $45$, a nie $115$.",
        },
        {
          nazwa: "Liczba w połowie drogi",
          slownie: "Żeby znaleźć liczbę w połowie drogi między dwiema liczbami, policz odległość między nimi, weź jej połowę i dodaj ją do mniejszej liczby.",
          przyklad: "Między $40$ i $100$: odległość $100-40=60$, jej połowa to $30$, a środek $S$ to $40+30=70$.",
          rysunek: osLiczbowa({ od: 40, koniec: 100, krok: 10, duze: 10, punkty: [{ n: 40 }, { n: 100 }, { n: 70, lit: "S", wyr: true }], klamry: [{ a: 40, b: 70, tekst: "+30" }, { a: 70, b: 100, tekst: "+30" }] }),
          uwaga: "Środek to nie jest połowa większej liczby: połowa liczby $100$ to $50$, a nie $70$.",
        },
      ],
      jak: [
        "Znajdź na osi dwa punkty, których liczby znasz, i policz odległość między nimi (większa minus mniejsza).",
        "Policz, na ile równych części jest podzielony ten odcinek, i podziel odległość przez liczbę części.",
        "Przesuwaj się od znanej liczby o tyle części, ile trzeba: w prawo dodajemy, w lewo odejmujemy.",
        "Sprawdź, czy wynik leży po właściwej stronie i mieści się między podanymi liczbami.",
      ],
      zadania: [
        {
          nr: "11",
          tresc: "Na osi liczbowej odcinek od $0$ do $50$ podzielono na $5$ równych części. Jaką liczbę przedstawia koniec trzeciej części, licząc od zera? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$20$", "$30$", "$40$"],
          poprawna: 2,
        },
        {
          nr: "12",
          tresc: "Punkty $A$ i $B$ leżą na osi liczbowej i przedstawiają liczby $240$ i $360$. Odcinek $AB$ podzielono na $6$ równych części. Jaką długość ma jedna część? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$", "$20$", "$40$", "$120$"],
          poprawna: 1,
        },
        {
          nr: "13",
          tresc: "Która liczba leży dokładnie w połowie drogi między liczbami $170$ i $230$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$60$", "$115$", "$200$"],
          poprawna: 3,
        },
        {
          nr: "14",
          tresc: "Rozważamy liczby na osi liczbowej. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Liczba $48$ leży na osi na prawo od liczby $84$.", litery: "PF", poprawna: 1 },
            { tekst: "Odległość między liczbami $35$ i $90$ jest równa $55$.", litery: "PF", poprawna: 0 },
            { tekst: "Punkt leżący bardziej na prawo przedstawia większą liczbę.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "15",
          tresc: "Punkt $L$ przedstawia na osi liczbę $52$. Punkt $K$ leży $7$ jednostek na lewo od punktu $L$. Jaką liczbę przedstawia punkt $K$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$45$", "$59$", "$44$", "$7$"],
          poprawna: 0,
        },
        {
          nr: "16",
          tresc: "Na osi liczbowej kreski są co $20$. Punkt $P$ leży na trzeciej kresce na prawo od liczby $40$. Jaką liczbę przedstawia punkt $P$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$43$", "$80$", "$60$", "$100$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "17",
          punkty: 2,
          tresc: "Punkt $A$ przedstawia na osi liczbę $150$, a punkt $B$ liczbę $450$. Odcinek $AB$ podzielono na $6$ równych części. Jaką długość ma jedna część? Jakie liczby przedstawiają punkty podziału wewnątrz odcinka $AB$? **Zapisz obliczenia.**",
          rozwiazanie: "Odległość od $A$ do $B$: $450-150=300$.\n\nJedna część: $300:6=50$.\n\nPunkty podziału dostajemy, dodając kolejno $50$ do $150$: $200$, $250$, $300$, $350$, $400$.\n\nOdpowiedź: Jedna część ma długość $50$, a punkty podziału przedstawiają liczby $200$, $250$, $300$, $350$ i $400$.",
        },
        {
          nr: "18",
          punkty: 2,
          tresc: "Ania stoi na osi liczbowej w punkcie przedstawiającym liczbę $64$, a Bartek w punkcie przedstawiającym liczbę $112$. Chcą spotkać się w połowie drogi. Jaką liczbę przedstawia punkt spotkania i ile jednostek musi przejść każde z nich? **Zapisz obliczenia.**",
          rozwiazanie: "Odległość między nimi: $112-64=48$.\n\nPołowa odległości: $48:2=24$.\n\nPunkt spotkania: $64+24=88$ (sprawdzenie: $112-24=88$).\n\nOdpowiedź: Spotkają się w punkcie $88$, a każde z nich przejdzie po $24$ jednostki.",
        },
        {
          nr: "19",
          punkty: 2,
          tresc: "Na osi liczbowej między liczbami $700$ i $800$ narysowano $9$ kresek w równych odstępach (nie liczymy kresek $700$ i $800$). Ile wynosi odstęp między sąsiednimi kreskami? Jakie liczby przedstawiają te kreski? **Zapisz obliczenia.**",
          rozwiazanie: "Dziewięć kresek w środku dzieli odcinek na $10$ równych części (kresek jest o jedną mniej niż części).\n\nDługość odcinka: $800-700=100$.\n\nJedna część: $100:10=10$.\n\nKreski przedstawiają liczby: $710$, $720$, $730$, $740$, $750$, $760$, $770$, $780$, $790$.\n\nOdpowiedź: Odstęp wynosi $10$, a kreski przedstawiają liczby od $710$ do $790$ co $10$.",
        },
      ],
      generatory: [
        {
          id: "os-podzial",
          nazwa: "Podziałka na osi",
          opis: "Odcinek na osi jest podzielony na równe części – oblicz długość części albo liczbę w punkcie podziału.",
          generuj(r) {
            const [P, K] = r.pick([["A", "B"], ["K", "L"], ["M", "N"]]);
            const s = r.pick([2, 3, 4, 5, 10, 20, 25, 50]);
            const n = r.int(3, 8);
            const a = s * r.int(1, 12);
            const b = a + s * n;
            const wstep = `Na osi liczbowej punkt $${P}$ przedstawia liczbę $${a}$, a punkt $${K}$ liczbę $${b}$. Odcinek $${P}${K}$ podzielono na $${n}$ ${czesci(n)}.`;
            const kroki = [`Odległość od $${P}$ do $${K}$: $${b} - ${a} = ${b - a}$.`, `Jedna część: $${b - a} : ${n} = ${s}$.`];
            if (r.chance(0.4)) {
              return {
                tresc: `${wstep} Jaką długość ma jedna część?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość części" }],
                odpowiedz: { w: s },
                wynik: `$${s}$`,
                rozwiazanie: kroki,
              };
            }
            const k = r.int(1, n - 1);
            const w = a + k * s;
            return {
              tresc: `${wstep} Jaką liczbę przedstawia ${PORZADKOWE[k - 1]} punkt podziału, licząc od punktu $${P}$ w stronę punktu $${K}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [...kroki, k === 1 ? `Przesuwamy się od $${a}$ o jedną część: $${a} + ${s} = ${w}$.` : `Przesuwamy się od $${a}$ o $${k}$ części: $${a} + ${k} \\cdot ${s} = ${a} + ${k * s} = ${w}$.`],
            };
          },
        },
        {
          id: "os-odleglosc",
          nazwa: "Odległość i środek",
          opis: "Oblicz odległość dwóch liczb na osi, liczbę w połowie drogi albo liczbę przesuniętą o kilka jednostek.",
          generuj(r) {
            const tryb = r.int(0, 2);
            const a = r.int(10, 500);
            if (tryb === 0) {
              const d = r.int(6, 400);
              const b = a + d;
              return {
                tresc: `Punkt $A$ przedstawia na osi liczbę $${a}$, a punkt $B$ liczbę $${b}$. Ile jednostek dzieli te punkty?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Jednostek" }],
                odpowiedz: { w: d },
                wynik: `$${d}$`,
                rozwiazanie: ["Odległość to różnica: od większej liczby odejmujemy mniejszą.", `$${b} - ${a} = ${d}$.`],
              };
            }
            if (tryb === 1) {
              const d = 2 * r.int(3, 200);
              const b = a + d;
              const h = d / 2;
              return {
                tresc: `Punkt $S$ leży dokładnie w połowie drogi między punktem przedstawiającym liczbę $${a}$ a punktem przedstawiającym liczbę $${b}$. Jaką liczbę przedstawia punkt $S$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
                odpowiedz: { w: a + h },
                wynik: `$${a + h}$`,
                rozwiazanie: [`Odległość: $${b} - ${a} = ${d}$.`, `Połowa odległości: $${d} : 2 = ${h}$.`, `Środek: $${a} + ${h} = ${a + h}$.`],
              };
            }
            const prawo = r.chance();
            const d = r.int(5, a - 1 > 300 ? 300 : a - 1);
            const w = prawo ? a + d : a - d;
            return {
              tresc: `Punkt $M$ przedstawia na osi liczbę $${a}$. Jaką liczbę przedstawia punkt leżący o $${d}$ ${d % 10 >= 2 && d % 10 <= 4 && !(d % 100 >= 12 && d % 100 <= 14) ? "jednostki" : "jednostek"} na ${prawo ? "prawo" : "lewo"} od punktu $M$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [
                prawo ? "Idziemy w prawo, więc liczba rośnie: dodajemy." : "Idziemy w lewo, więc liczba maleje: odejmujemy.",
                `$${a} ${prawo ? "+" : "-"} ${d} = ${w}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3. Dodawanie i odejmowanie w pamięci
    {
      id: "w-pamieci",
      nazwa: "Dodawanie i odejmowanie w pamięci",
      sciaga: [
        {
          nazwa: "Nazwy liczb w dodawaniu",
          slownie: "Liczby, które dodajemy, nazywamy składnikami. Wynik dodawania to suma. Składniki można zamieniać miejscami.",
          tex: "23+14=37",
          przyklad: "W działaniu $25+17=42$ liczby $25$ i $17$ to składniki, a $42$ to suma. Zamiana składników nic nie zmienia: $17+25=42$.",
        },
        {
          nazwa: "Nazwy liczb w odejmowaniu",
          slownie: "Liczba, od której odejmujemy, to odjemna. Liczba, którą odejmujemy, to odjemnik. Wynik odejmowania to różnica. Tu kolejność jest ważna.",
          tex: "52-17=35",
          przyklad: "W działaniu $52-17=35$ liczba $52$ jest odjemną, $17$ odjemnikiem, a $35$ różnicą.",
          uwaga: "Odejmowanie nie jest przemienne: od $4$ nie da się odjąć $9$, choć od $9$ odjąć $4$ można.",
        },
        {
          nazwa: "Brakująca liczba i sprawdzanie",
          slownie: "Brakujący składnik: od sumy odejmij drugi składnik. Brakujący odjemnik: od odjemnej odejmij różnicę. Brakująca odjemna: do różnicy dodaj odjemnik. Wynik odejmowania sprawdzamy dodawaniem.",
          tex: "52-17=35\\qquad35+17=52",
          przyklad: "W równości $\\square+17=52$ brakuje składnika: $52-17=35$. W równości $52-\\square=35$ brakuje odjemnika: $52-35=17$.",
          uwaga: "Szukając odjemnika, odejmujemy różnicę od odjemnej. Nie dodajemy ich do siebie.",
        },
        {
          nazwa: "Dodawanie w pamięci",
          slownie: "Drugi składnik rozbijamy na setki, dziesiątki i jedności i dodajemy je po kolei do pierwszego.",
          przyklad: "$476+38$: najpierw $476+30=506$, potem $506+8=514$.",
          uwaga: "Dodawaj po kolei do wyniku z poprzedniego kroku. Nie zgub żadnego kawałka rozbitego składnika.",
        },
        {
          nazwa: "Odejmowanie w pamięci",
          slownie: "Odjemnik rozbijamy na setki, dziesiątki i jedności i odejmujemy je po kolei od odjemnej.",
          przyklad: "$512-47$: najpierw $512-40=472$, potem $472-7=465$.",
          uwaga: "Nie odejmuj mniejszej cyfry od większej na każdym miejscu: w działaniu $42-18$ wynik to $24$, a nie $36$.",
        },
        {
          nazwa: "O ile więcej, o ile mniej",
          slownie: "Gdy pytają „o ile więcej?” albo „o ile mniej?”, porównują dwie liczby. Odpowiedzią jest ich różnica: od większej liczby odejmujemy mniejszą.",
          tex: "65-48=17",
          przyklad: "Ania ma $65$ naklejek, a Bartek $48$. Ania ma o $65-48=17$ naklejek więcej. Bartek ma o $17$ naklejek mniej.",
          uwaga: "Pytanie „o ile więcej?” nie znaczy „ile razem?”. Nie dodawaj liczb, tylko je odejmij.",
        },
        {
          nazwa: "Zadanie tekstowe: jakie działanie?",
          slownie: "Przeczytaj zadanie i zastanów się, co się dzieje. Gdy coś dochodzi albo liczymy razem, dodajemy. Gdy coś ubywa, coś zostaje albo porównujemy („o ile więcej?”), odejmujemy. Na końcu sprawdź, czy wynik ma sens.",
          przyklad: "W klasie jest $14$ dziewczynek i $11$ chłopców. Ilu jest razem uczniów? Dodajemy: $14+11=25$. O ile dziewczynek jest więcej? Odejmujemy: $14-11=3$.",
          uwaga: "Zapisz odpowiedź z nazwą: $25$ uczniów, a nie samo $25$.",
        },
      ],
      jak: [
        "Nazwij liczby w zadaniu: które to składniki, a które odjemna i odjemnik.",
        "Rozbij drugą liczbę na setki, dziesiątki i jedności i licz po kolei, zaczynając od największego kawałka.",
        "Gdy czegoś brakuje, użyj działania odwrotnego: do znalezienia składnika odejmujemy, do znalezienia odjemnej dodajemy.",
        "Sprawdź wynik: odejmowanie – dodawaniem, dodawanie – odejmowaniem.",
      ],
      zadania: [
        {
          nr: "20",
          tresc: "Jak nazywa się liczba $29$ w działaniu $84-29=55$? **Wybierz właściwą odpowiedź.**",
          opcje: ["różnicą", "odjemną", "odjemnikiem", "sumą"],
          poprawna: 2,
        },
        {
          nr: "21",
          tresc: "Oblicz $358+47$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$395$", "$405$", "$415$", "$305$"],
          poprawna: 1,
        },
        {
          nr: "22",
          tresc: "Oblicz $703-58$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$653$", "$655$", "$755$", "$645$"],
          poprawna: 3,
        },
        {
          nr: "23",
          tresc: "Jaka liczba pasuje w miejsce $\\square$ w równości $\\square+68=135$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$67$", "$203$", "$77$", "$57$"],
          poprawna: 0,
        },
        {
          nr: "24",
          tresc: "Wiadomo, że $63+29=92$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$92-29=63$", litery: "PF", poprawna: 0 },
            { tekst: "$92-63=29$", litery: "PF", poprawna: 0 },
            { tekst: "$63-29=92$", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "25",
          tresc: "Ola ma $85$ zł, a Kasia $58$ zł. O ile złotych więcej ma Ola? **Wybierz właściwą odpowiedź.**",
          opcje: ["$27$ zł", "$143$ zł", "$37$ zł", "$33$ zł"],
          poprawna: 0,
        },
        {
          nr: "26",
          tresc: "Tomek obliczył, że $624-189=435$. Którym działaniem może sprawdzić ten wynik dodawaniem? **Wybierz właściwą odpowiedź.**",
          opcje: ["$624+189$", "$624+435$", "$435+189$", "$189+624$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "27",
          punkty: 2,
          tresc: "W szkolnej bibliotece było $1248$ książek. Uczniowie wypożyczyli $375$ książek, a potem biblioteka kupiła $190$ nowych. Ile książek jest teraz w bibliotece? **Zapisz obliczenia.**",
          rozwiazanie: "Po wypożyczeniu zostało: $1248-375$. Odejmujemy po kolei: $1248-300=948$, $948-70=878$, $878-5=873$.\n\nPotem doszło $190$ książek: $873+190=873+100+90=1063$.\n\nOdpowiedź: W bibliotece jest teraz $1063$ książki.",
        },
        {
          nr: "28",
          punkty: 2,
          tresc: "Marta oszczędza na rower. Miała $235$ zł, a po urodzinach ma $410$ zł. Rower kosztuje $520$ zł. Ile pieniędzy dostała na urodziny i ile złotych jeszcze jej brakuje? **Zapisz obliczenia.**",
          rozwiazanie: "Pieniądze z urodzin to różnica między tym, co ma teraz, a tym, co miała: $410-235=175$.\n\nSprawdzenie: $235+175=410$.\n\nBrakuje jej: $520-410=110$.\n\nOdpowiedź: Marta dostała $175$ zł i brakuje jej jeszcze $110$ zł.",
        },
        {
          nr: "29",
          punkty: 2,
          tresc: "W sklepie sportowym piłka kosztuje $39$ zł, a rakietki do badmintona $65$ zł. Ala kupiła piłkę i rakietki i zapłaciła banknotem $200$ zł. Ile złotych kosztowały zakupy? Ile reszty dostała? **Zapisz obliczenia.**",
          rozwiazanie: "Zakupy: $39+65$. Dodajemy w pamięci: $39+60=99$, $99+5=104$.\n\nReszta: $200-104$. Odejmujemy: $200-100=100$, $100-4=96$.\n\nSprawdzenie: $104+96=200$.\n\nOdpowiedź: Zakupy kosztowały $104$ zł, a Ala dostała $96$ zł reszty.",
        },
      ],
      generatory: [
        {
          id: "pamiec-dzialanie",
          nazwa: "Rozbij i oblicz",
          opis: "Dodaj albo odejmij w pamięci, rozbijając drugą liczbę na setki, dziesiątki i jedności.",
          generuj(r) {
            const dod = r.chance();
            let b;
            const dwucyfrowa = r.chance(0.7);
            for (;;) {
              b = dwucyfrowa ? r.int(11, 99) : r.int(101, 399);
              if (b % 10 !== 0) break;
            }
            const gora = dwucyfrowa && r.chance(0.3) ? 1999 : 899;
            const a = r.int(Math.max(100, b + 20), gora);
            const czesciB = [Math.floor(b / 100) * 100, Math.floor(b / 10) % 10 * 10, b % 10].filter((x) => x > 0);
            let cur = a;
            const kroki = [`Rozbijamy $${b}$ na $${czesciB.join(" + ")}$.`];
            for (const p of czesciB) {
              const nast = dod ? cur + p : cur - p;
              kroki.push(`$${t(cur)} ${dod ? "+" : "-"} ${p} = ${t(nast)}$.`);
              cur = nast;
            }
            return {
              tresc: `Oblicz w pamięci: $${t(a)} ${dod ? "+" : "-"} ${b}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w: cur },
              wynik: `$${t(cur)}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "pamiec-brakujaca",
          nazwa: "Brakująca liczba",
          opis: "Znajdź liczbę, która pasuje w miejsce kwadracika, tak by równość była prawdziwa.",
          generuj(r) {
            const tryb = r.int(0, 3);
            const x = r.int(11, 400);
            const a = r.int(20, 500);
            let rownosc, kroki, jaka;
            if (tryb === 0) {
              const s = a + x;
              rownosc = `${t(a)} + \\square = ${t(s)}`;
              jaka = "składnik";
              kroki = [`Brakuje drugiego składnika: odejmujemy znany składnik od sumy: $${t(s)} - ${t(a)} = ${t(x)}$.`, `Sprawdzenie: $${t(a)} + ${t(x)} = ${t(s)}$.`];
            } else if (tryb === 1) {
              const s = a + x;
              rownosc = `\\square + ${t(a)} = ${t(s)}`;
              jaka = "składnik";
              kroki = [`Brakuje pierwszego składnika: odejmujemy znany składnik od sumy: $${t(s)} - ${t(a)} = ${t(x)}$.`, `Sprawdzenie: $${t(x)} + ${t(a)} = ${t(s)}$.`];
            } else if (tryb === 2) {
              const o = a + x;
              rownosc = `${t(o)} - \\square = ${t(a)}`;
              jaka = "odjemnik";
              kroki = [`Brakuje odjemnika: odejmujemy różnicę od odjemnej: $${t(o)} - ${t(a)} = ${t(x)}$.`, `Sprawdzenie: $${t(o)} - ${t(x)} = ${t(a)}$.`];
            } else {
              const o = a + x;
              rownosc = `\\square - ${t(x)} = ${t(a)}`;
              jaka = "odjemna";
              kroki = [`Brakuje odjemnej: do różnicy dodajemy odjemnik: $${t(a)} + ${t(x)} = ${t(o)}$.`, `Sprawdzenie: $${t(o)} - ${t(x)} = ${t(a)}$.`];
            }
            const odp = tryb === 3 ? a + x : x;
            void jaka;
            return {
              tresc: `Jaka liczba pasuje w miejsce $\\square$ w równości $${rownosc}$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba" }],
              odpowiedz: { w: odp },
              wynik: `$${t(odp)}$`,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "pamiec-o-ile",
          nazwa: "O ile więcej, o ile mniej",
          opis: "Dwie osoby mają różne liczby rzeczy – oblicz, o ile ma więcej jedna albo o ile mniej druga.",
          generuj(r) {
            const [o1, o2] = r.pick([["Ola", "Kasia"], ["Marek", "Piotr"], ["Ania", "Bartek"], ["Ewa", "Tomek"]]);
            const rzecz = r.pick([
              { k: "naklejki", w: "naklejek" },
              { k: "karty", w: "kart" },
              { k: "książki", w: "książek" },
              { k: "kulki", w: "kulek" },
              { k: "pocztówki", w: "pocztówek" },
              { zl: true },
            ]);
            let d;
            do {
              d = r.int(12, 95);
            } while (d % 10 === 0);
            const b = r.int(25, 400);
            const a = b + d;
            const ma = (n) => (rzecz.zl ? `${t(n)} zł` : `${t(n)} ${forma(n, "", rzecz.k, rzecz.w)}`);
            const gen = rzecz.zl ? "złotych" : rzecz.w;
            const wiecej = r.chance();
            return {
              tresc: `${o1} ma ${ma(a)}, a ${o2} ma ${ma(b)}. O ile ${gen} ${wiecej ? `więcej ma ${o1}` : `mniej ma ${o2}`}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Różnica" }],
              odpowiedz: { w: d },
              wynik: `$${d}$`,
              rozwiazanie: [
                `Pytanie „o ile ${wiecej ? "więcej" : "mniej"}?” oznacza porównanie: od większej liczby odejmujemy mniejszą.`,
                `$${t(a)} - ${t(b)} = ${d}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 4. Szacowanie
    {
      id: "szacowanie",
      nazwa: "Szacowanie",
      sciaga: [
        {
          nazwa: "Zaokrąglanie liczb",
          slownie: "Zaokrąglanie to zamiana liczby na pobliską okrągłą liczbę (z zerami na końcu). Zaokrąglając do dziesiątek, setek albo tysięcy, patrzymy na cyfrę tuż za tym miejscem. Cyfry $0$–$4$: zostawiamy poprzednią cyfrę. Cyfry $5$–$9$: zwiększamy poprzednią cyfrę o $1$. Dalsze cyfry zamieniamy na zera.",
          przyklad: "$3476$ do dziesiątek to $3480$ (za dziesiątkami jest $6$). Do setek to $3500$ (za setkami jest $7$). Do tysięcy to $3000$ (za tysiącami jest $4$).",
          uwaga: "Patrz tylko na cyfrę tuż za miejscem zaokrąglenia: $2449$ do setek to $2400$ (bo $4<5$), a nie $2500$.",
        },
        {
          nazwa: "Szacowanie sumy i różnicy",
          slownie: "Szacowanie to liczenie w przybliżeniu. Żeby szybko oszacować wynik, zaokrąglamy liczby, na przykład do setek, i liczymy na okrągłych liczbach. Taki wynik jest tylko przybliżony. Znak $\\approx$ czytamy „w przybliżeniu”.",
          przyklad: "$398+506\\approx400+500=900$ (dokładnie jest $904$). $1247-689\\approx1200-700=500$ (dokładnie jest $558$).",
          uwaga: "Zaokrąglaj obie liczby do tego samego miejsca. Oszacowaniem możesz też sprawdzić, czy dokładny wynik nie jest absurdalny.",
        },
        {
          nazwa: "Czy wystarczy pieniędzy",
          slownie: "Gdy sprawdzamy, czy pieniędzy na pewno wystarczy, ceny zaokrąglamy w górę. Jeśli suma po zaokrągleniu w górę mieści się w naszej kwocie, to dokładna suma tym bardziej się zmieści.",
          przyklad: "Ceny $49$ zł, $38$ zł i $22$ zł. W górę: $50+40+30=120$ zł. Mamy $120$ zł, więc wystarczy (dokładnie to $109$ zł).",
          uwaga: "Zaokrąglenie w dół nie daje pewności, że wystarczy: wynik mógłby wyjść mniejszy niż naprawdę. Za to gdy nawet suma po zaokrągleniu w dół jest większa od twoich pieniędzy, to na pewno nie wystarczy.",
        },
        {
          nazwa: "Zaokrąglanie na osi liczbowej",
          slownie: "Liczba na osi leży między dwiema okrągłymi liczbami. Zaokrąglamy ją do tej, która jest bliżej. Gdy liczba leży dokładnie w środku, zaokrąglamy w górę.",
          przyklad: "Liczba $47$ leży między $40$ i $50$. Do $50$ jest $3$ jednostki, a do $40$ jest $7$, więc $47\\approx50$. Liczba $45$ leży w środku, więc zaokrąglamy ją w górę do $50$.",
          uwaga: "Środek między $40$ i $50$ to $45$. Liczby $41$–$44$ zaokrąglamy w dół, a $45$–$49$ w górę.",
          rysunek: osLiczbowa({ od: 40, koniec: 50, krok: 1, duze: 5, punkty: [{ n: 47, lit: "47", wyr: true }], srodek: { n: 45, tekst: "środek" }, klamry: [{ a: 40, b: 47, tekst: "do 40: 7", kreskowa: true }, { a: 47, b: 50, tekst: "do 50: 3" }] }),
        },
      ],
      jak: [
        "Zdecyduj, do którego miejsca zaokrąglasz: do dziesiątek, setek czy tysięcy.",
        "Spójrz na cyfrę tuż za tym miejscem: $0$–$4$ w dół, $5$–$9$ w górę.",
        "Zaokrąglij każdą liczbę osobno i wykonaj działanie na okrągłych liczbach.",
        "Gdy pytają, czy coś wystarczy, zaokrąglaj w górę.",
      ],
      zadania: [
        {
          nr: "30",
          tresc: "Liczbę $4386$ zaokrąglono do setek. Jaką liczbę otrzymano? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4300$", "$4390$", "$4400$", "$4000$"],
          poprawna: 2,
        },
        {
          nr: "31",
          tresc: "Liczbę $27\\,500$ zaokrąglono do tysięcy. Jaką liczbę otrzymano? **Wybierz właściwą odpowiedź.**",
          opcje: ["$27\\,000$", "$28\\,000$", "$27\\,500$", "$30\\,000$"],
          poprawna: 1,
        },
        {
          nr: "32",
          tresc: "Oszacuj sumę $302+597+198$, zaokrąglając każdy składnik do setek. Jaki wynik otrzymasz? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1100$", "$1200$", "$1000$", "$1097$"],
          poprawna: 0,
        },
        {
          nr: "33",
          tresc: "Ola ma $100$ zł. Chce kupić piórnik za $38$ zł, farby za $27$ zł i zeszyt za $19$ zł. Zaokrągla ceny w górę do dziesiątek i dodaje. Jaką sumę otrzyma i czy $100$ zł na pewno wystarczy? **Wybierz właściwą odpowiedź.**",
          opcje: ["$80$ zł, wystarczy", "$90$ zł, nie wystarczy", "$100$ zł, nie wystarczy", "$90$ zł, wystarczy"],
          poprawna: 3,
        },
        {
          nr: "34",
          tresc: "Zaokrąglamy liczby. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$3650$ zaokrąglone do setek to $3700$.", litery: "PF", poprawna: 0 },
            { tekst: "$8249$ zaokrąglone do tysięcy to $9000$.", litery: "PF", poprawna: 1 },
            { tekst: "$615$ zaokrąglone do dziesiątek to $620$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "35",
          tresc: "Liczbę $5280$ zaokrąglono i otrzymano $5300$. Do jakiego miejsca ją zaokrąglono? **Wybierz właściwą odpowiedź.**",
          opcje: ["do setek", "do dziesiątek", "do tysięcy", "do dziesiątek tysięcy"],
          poprawna: 0,
        },
        {
          nr: "36",
          tresc: "Liczbę $6950$ zaokrąglono do setek. Jaką liczbę otrzymano? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6900$", "$7000$", "$6950$", "$6000$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "37",
          punkty: 3,
          tresc: "Pani Kasia kupiła lodówkę za $1899$ zł i pralkę za $1349$ zł. Oszacuj, ile zapłaciła, zaokrąglając ceny do setek. Potem oblicz dokładną sumę i sprawdź, o ile oszacowanie różni się od wyniku. **Zapisz obliczenia.**",
          rozwiazanie: "Zaokrąglamy do setek: $1899\\approx1900$ i $1349\\approx1300$.\n\nOszacowanie: $1900+1300=3200$ zł.\n\nDokładna suma: $1899+1349=1899+1300+49=3199+49=3248$ zł.\n\nRóżnica: $3248-3200=48$ zł.\n\nOdpowiedź: Oszacowanie to około $3200$ zł, dokładnie zapłaciła $3248$ zł, czyli o $48$ zł więcej.",
        },
        {
          nr: "38",
          punkty: 2,
          tresc: "W mieście mieszka $38\\,475$ osób. Podaj tę liczbę zaokrągloną do dziesiątek, do setek, do tysięcy i do dziesiątek tysięcy. **Zapisz obliczenia.**",
          rozwiazanie: "Do dziesiątek: za dziesiątkami jest cyfra $5$, więc w górę: $38\\,480$.\n\nDo setek: za setkami jest cyfra $7$, więc w górę: $38\\,500$.\n\nDo tysięcy: za tysiącami jest cyfra $4$, więc w dół: $38\\,000$.\n\nDo dziesiątek tysięcy: za nimi jest cyfra $8$, więc w górę: $40\\,000$.\n\nOdpowiedź: $38\\,480$, $38\\,500$, $38\\,000$ i $40\\,000$.",
        },
        {
          nr: "39",
          punkty: 2,
          tresc: "Ala ma $500$ zł. Chce kupić rower za $389$ zł, kask za $59$ zł i zamek do roweru za $45$ zł. Zaokrąglij każdą cenę w górę do dziesiątek i oszacuj sumę. Czy $500$ zł na pewno wystarczy? Potem oblicz dokładną sumę. **Zapisz obliczenia.**",
          rozwiazanie: "Ceny w górę do dziesiątek: $389\\approx390$, $59\\approx60$, $45\\approx50$.\n\nOszacowanie: $390+60+50=500$ zł.\n\nCeny zaokrągliliśmy w górę, więc prawdziwa suma jest nie większa niż $500$ zł. Pieniędzy na pewno wystarczy.\n\nDokładna suma: $389+59+45=448+45=493$ zł.\n\nOdpowiedź: Oszacowanie to $500$ zł, więc $500$ zł na pewno wystarczy. Dokładnie zakupy kosztują $493$ zł.",
        },
      ],
      generatory: [
        {
          id: "szacowanie-zaokraglanie",
          nazwa: "Zaokrąglanie liczby",
          opis: "Zaokrąglij liczbę do dziesiątek, setek albo tysięcy.",
          generuj(r) {
            const k = r.int(1, 3);
            const ile = r.int(k + 1, 5);
            const N = r.int(10 ** (ile - 1), 10 ** ile - 1);
            const p = 10 ** k;
            const w = zaokr(N, p);
            const c = Math.floor(N / (p / 10)) % 10;
            return {
              tresc: `Zaokrąglij liczbę $${t(N)}$ do ${MIEJSCA[k]}.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba po zaokrągleniu" }],
              odpowiedz: { w },
              wynik: `$${t(w)}$`,
              rozwiazanie: [
                `Patrzymy na cyfrę tuż za miejscem ${MIEJSCA[k]}: jest to $${c}$.`,
                c >= 5
                  ? `Cyfra $${c}$ jest równa $5$ lub większa, więc zwiększamy cyfrę na miejscu ${MIEJSCA[k]} o $1$${Math.floor(N / p) % 10 === 9 ? " (z $9$ robi się $10$: piszemy $0$ i dodajemy $1$ na następnym miejscu)" : ""}.`
                  :`Cyfra $${c}$ jest mniejsza niż $5$, więc cyfrę na miejscu ${MIEJSCA[k]} zostawiamy.`,
                `Dalsze cyfry zamieniamy na zera: $${t(w)}$.`,
              ],
            };
          },
        },
        {
          id: "szacowanie-wynik",
          nazwa: "Oszacuj sumę lub różnicę",
          opis: "Zaokrąglij oba składniki i oblicz przybliżony wynik.",
          generuj(r) {
            const k = r.int(1, 3);
            const p = 10 ** k;
            const dolne = [21, 210, 2100][k - 1];
            const gorne = [899, 9899, 49000][k - 1];
            const dod = r.chance();
            let a, b;
            for (;;) {
              a = r.int(dolne, gorne);
              b = r.int(dolne, gorne);
              if (dod || zaokr(a, p) > zaokr(b, p)) break;
            }
            const A = zaokr(a, p);
            const B = zaokr(b, p);
            const w = dod ? A + B : A - B;
            return {
              tresc: `Oszacuj ${dod ? "sumę" : "różnicę"} $${t(a)} ${dod ? "+" : "-"} ${t(b)}$, zaokrąglając obie liczby do ${MIEJSCA[k]}.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Oszacowanie" }],
              odpowiedz: { w },
              wynik: `$${t(w)}$`,
              rozwiazanie: [
                `Zaokrąglamy do ${MIEJSCA[k]}: $${t(a)} \\approx ${t(A)}$ i $${t(b)} \\approx ${t(B)}$.`,
                `Liczymy na okrągłych liczbach: $${t(A)} ${dod ? "+" : "-"} ${t(B)} = ${t(w)}$.`,
              ],
            };
          },
        },
        {
          id: "szacowanie-wystarczy",
          nazwa: "Czy wystarczy pieniędzy",
          opis: "Zaokrąglij ceny w górę i w dół do dziesiątek i rozstrzygnij, czy pieniędzy na pewno wystarczy, czy na pewno nie.",
          generuj(r) {
            const TOWARY = [["plecak", 60, 190], ["piórnik", 20, 70], ["zestaw farb", 15, 45], ["książkę", 25, 70], ["piłkę", 35, 95], ["bluzę", 60, 140], ["koszulkę", 25, 70], ["klocki", 40, 160], ["buty", 80, 190], ["kurtkę", 90, 190]];
            const wybrane = r.shuffle(TOWARY).slice(0, 3).map(([nazwa, lo, hi]) => {
              let cena;
              do {
                cena = r.int(lo, hi);
              } while (cena % 10 === 0);
              return { nazwa, cena };
            });
            const dol = wybrane.reduce((s, x) => s + Math.floor(x.cena / 10) * 10, 0);
            const gora = dol + 30;
            const tak = r.chance();
            const M = tak ? gora + 10 * r.int(0, 3) : dol - 10 * r.int(0, 3);
            const lista = wybrane.map((x) => `${x.nazwa} za $${x.cena}$ zł`);
            const opcje = ["Tak, na pewno wystarczy", "Nie, na pewno nie wystarczy"];
            const wGore = wybrane.map((x) => Math.floor(x.cena / 10) * 10 + 10), wDol = wybrane.map((x) => Math.floor(x.cena / 10) * 10);
            return {
              tresc: `Masz $${M}$ zł. Chcesz kupić: ${lista[0]}, ${lista[1]} i ${lista[2]}. Zaokrąglij każdą cenę do dziesiątek w górę i w dół. Czy pieniędzy na pewno wystarczy?`,
              pola: [{ id: "w", typ: "wybor", etykieta: "Odpowiedź", opcje }],
              odpowiedz: { w: tak ? 0 : 1 },
              wynik: opcje[tak ? 0 : 1],
              rozwiazanie: [
                `Ceny w górę: $${wGore.join(" + ")} = ${gora}$ zł. Ceny w dół: $${wDol.join(" + ")} = ${dol}$ zł.`,
                tak
                  ? `Prawdziwa suma jest nie większa niż $${gora}$ zł, a masz $${M}$ zł. Pieniędzy na pewno wystarczy.`
                  : `Prawdziwa suma jest większa niż $${dol}$ zł, a masz tylko $${M}$ zł. Pieniędzy na pewno nie wystarczy.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 5. Sprytne dodawanie
    {
      id: "sprytne-dodawanie",
      nazwa: "Sprytne dodawanie",
      sciaga: [
        {
          nazwa: "Dowolna kolejność składników",
          slownie: "Przy dodawaniu możemy zmieniać kolejność składników i łączyć je w dowolne grupy, a suma się nie zmieni. Dzięki temu dodajemy najpierw to, co się wygodnie liczy.",
          tex: "23+48+7=23+7+48",
          przyklad: "$23+48+7=(23+7)+48=30+48=78$.",
          uwaga: "To działa tylko przy dodawaniu. Przy odejmowaniu kolejność ma znaczenie.",
        },
        {
          nazwa: "Pary dające okrągłą liczbę",
          slownie: "Szukamy liczb, które razem dają $10$, $100$ albo $1000$. Zwykle pasują do siebie liczby o końcówkach $1$ i $9$, $2$ i $8$, $3$ i $7$, $4$ i $6$ albo dwie piątki.",
          przyklad: "$25+37+75+63=(25+75)+(37+63)=100+100=200$.",
          uwaga: "Zacznij od cyfr jedności: $7$ pasuje do $3$, a $6$ do $4$. Liczby kończące się zerem możesz dodać na końcu.",
        },
        {
          nazwa: "Dodawanie przez zaokrąglenie",
          slownie: "Gdy składnik jest tuż pod okrągłą liczbą, dodajemy okrągłą liczbę, a potem odejmujemy to, co dodaliśmy za dużo. Gdy jest tuż nad okrągłą liczbą, dodajemy najpierw okrągłą, a potem resztę.",
          przyklad: "$354+98=354+100-2=454-2=452$. A $354+102=354+100+2=456$.",
          uwaga: "Pamiętaj o poprawce: $354+98$ nie jest równe $454$, bo dodaliśmy o $2$ za dużo.",
        },
        {
          nazwa: "Dopełnianie do dziesiątki",
          slownie: "Drugi składnik rozbij tak, żeby pierwszy doszedł do pełnej dziesiątki. Potem dodaj resztę drugiego składnika.",
          przyklad: "$47+38$: do $50$ brakuje $3$, więc $38=3+35$. Liczymy $47+3=50$, a potem $50+35=85$.",
          uwaga: "Rozbij tak, żeby nic nie zginęło: $3+35$ to znów $38$.",
        },
      ],
      jak: [
        "Przeczytaj wszystkie składniki i poszukaj dwóch, które dadzą okrągłą liczbę ($10$, $100$, $1000$).",
        "Zamień kolejność albo nawiasami połącz takie pary i dodaj je.",
        "Gdy składnik jest bliski okrągłej liczbie, dodaj okrągłą i popraw wynik.",
        "Na końcu szybko oszacuj sumę, żeby sprawdzić, czy wynik jest rozsądny.",
      ],
      zadania: [
        {
          nr: "40",
          tresc: "Oblicz sprytnie $47+86+53$ (zacznij od pary dającej $100$). **Wybierz właściwą odpowiedź.**",
          opcje: ["$176$", "$196$", "$186$", "$190$"],
          poprawna: 2,
        },
        {
          nr: "41",
          tresc: "Która równość jest prawdziwa dzięki temu, że dodawanie jest przemienne? **Wybierz właściwą odpowiedź.**",
          opcje: ["$40+15=15+40$", "$40-15=15-40$", "$40-15=15+40$", "$40+15=40-15$"],
          poprawna: 0,
        },
        {
          nr: "42",
          tresc: "Oblicz $467+99$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$567$", "$566$", "$556$", "$576$"],
          poprawna: 1,
        },
        {
          nr: "43",
          tresc: "Rozważamy sumę $18+25+82+75$. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$18+82=100$", litery: "PF", poprawna: 0 },
            { tekst: "$25+75=100$", litery: "PF", poprawna: 0 },
            { tekst: "Cała suma jest równa $180$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "44",
          tresc: "Oblicz $1250+398$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$1658$", "$1548$", "$1652$", "$1648$"],
          poprawna: 3,
        },
        {
          nr: "45",
          tresc: "Oblicz $76+28$, dopełniając najpierw $76$ do pełnej dziesiątki. **Wybierz właściwą odpowiedź.**",
          opcje: ["$94$", "$104$", "$114$", "$105$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "46",
          punkty: 2,
          tresc: "Oblicz sprytnie $64+129+36+71$ i zapisz, jak łączysz składniki. **Zapisz obliczenia.**",
          rozwiazanie: "Szukamy par dających okrągłe liczby: $64+36=100$ oraz $129+71=200$.\n\nZmieniamy kolejność i łączymy składniki: $64+129+36+71=(64+36)+(129+71)$.\n\nDodajemy: $100+200=300$.\n\nOdpowiedź: $64+129+36+71=300$.",
        },
        {
          nr: "47",
          punkty: 2,
          tresc: "W poniedziałek w kinie sprzedano $198$ biletów, we wtorek $235$, a w środę $102$. Ile biletów sprzedano w ciągu tych trzech dni? Oblicz sprytnie. **Zapisz obliczenia.**",
          rozwiazanie: "Szukamy pary dającej okrągłą liczbę: $198+102=300$.\n\nDo tego dodajemy pozostałe $235$: $300+235=535$.\n\nOdpowiedź: Sprzedano $535$ biletów.",
        },
        {
          nr: "48",
          punkty: 2,
          tresc: "Janek ma w kolekcji $127$ kart, a Michał $85$ kart. Ile kart mają razem? Oblicz sprytnie, dopełniając $127$ do pełnej dziesiątki. **Zapisz obliczenia.**",
          rozwiazanie: "Do pełnej dziesiątki brakuje $3$: $127+3=130$.\n\nRozbijamy $85=3+82$.\n\nLiczymy: $127+85=127+3+82=130+82=212$.\n\nSprawdzenie: $212-85=127$.\n\nOdpowiedź: Janek i Michał mają razem $212$ kart.",
        },
      ],
      generatory: [
        {
          id: "sprytne-dodawanie-pary",
          nazwa: "Pary do okrągłej liczby",
          opis: "Cztery składniki, z których dwie pary dają okrągłe liczby – dodaj je sprytnie.",
          generuj(r) {
            const para = (cel) => {
              const x = cel === 100 ? r.int(11, 89) : r.int(101, 899);
              return x % 10 === 0 ? para(cel) : [x, cel - x];
            };
            const c1 = r.pick([100, 100, 1000]);
            const c2 = r.pick([100, 100, 1000]);
            const [a, b] = para(c1);
            const [c, d] = para(c2);
            let kol;
            do {
              kol = r.shuffle([a, b, c, d]);
            } while ([100, 1000].includes(kol[0] + kol[1]) || [100, 1000].includes(kol[2] + kol[3]) && kol[0] + kol[1] === c1 + c2);
            const w = c1 + c2;
            return {
              tresc: `Oblicz sprytnie: $${kol.join(" + ")}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Suma" }],
              odpowiedz: { w },
              wynik: `$${t(w)}$`,
              rozwiazanie: [
                "Zmieniamy kolejność składników i szukamy par, które dadzą okrągłą liczbę.",
                `$${a} + ${b} = ${t(c1)}$ oraz $${c} + ${d} = ${t(c2)}$.`,
                `$${t(c1)} + ${t(c2)} = ${t(w)}$.`,
              ],
            };
          },
        },
        {
          id: "sprytne-dodawanie-zaokraglenie",
          nazwa: "Dodaj prawie okrągłą",
          opis: "Dodaj liczbę bliską pełnej setce albo tysiącowi: dodaj okrągłą i popraw wynik.",
          generuj(r) {
            const R = r.pick([100, 200, 300, 400, 500, 1000]);
            const d = r.int(1, 3);
            const pod = r.chance();
            const b = pod ? R - d : R + d;
            const a = r.int(120, R === 1000 ? 4800 : 900);
            const w = a + b;
            const zamien = r.chance(0.3);
            const x = a + R;
            return {
              tresc: `Oblicz w pamięci: $${zamien ? `${b} + ${t(a)}` : `${t(a)} + ${b}`}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w },
              wynik: `$${t(w)}$`,
              rozwiazanie: [
                ...(zamien ? [`Zamieniamy składniki miejscami: $${t(a)} + ${b}$.`] : []),
                pod ? `$${b} = ${R} - ${d}$, czyli liczba $${b}$ jest o $${d}$ mniejsza od $${R}$.` : `$${b} = ${R} + ${d}$, czyli liczba $${b}$ jest o $${d}$ większa od $${R}$.`,
                `Dodajemy okrągłą liczbę: $${t(a)} + ${R} = ${t(x)}$.`,
                pod ? `Dodaliśmy o $${d}$ za dużo, więc odejmujemy: $${t(x)} - ${d} = ${t(w)}$.` : `Dodaliśmy o $${d}$ za mało, więc dodajemy jeszcze $${d}$: $${t(x)} + ${d} = ${t(w)}$.`,
              ],
            };
          },
        },
        {
          id: "sprytne-dodawanie-dopelnianie",
          nazwa: "Dopełnij do dziesiątki",
          opis: "Dodaj dwie liczby w pamięci: najpierw dopełnij pierwszą do pełnej dziesiątki, potem dodaj resztę.",
          generuj(r) {
            const trzycyfrowa = r.chance(0.3);
            const e = r.int(4, 9);
            const a = (trzycyfrowa ? r.int(12, 69) : r.int(2, 9)) * 10 + e;
            const u = 10 - e;
            const b = r.int(u + 11, 79);
            const a2 = a + u, reszta = b - u, w = a + b;
            return {
              tresc: `Oblicz w pamięci: $${a} + ${b}$. Dopełnij najpierw pierwszy składnik do pełnej dziesiątki.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Suma" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: [
                `Do pełnej dziesiątki brakuje $${u}$: $${a} + ${u} = ${a2}$.`,
                `Rozbijamy drugi składnik: $${b} = ${u} + ${reszta}$.`,
                `$${a} + ${b} = ${a2} + ${reszta} = ${w}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 6. Sprytne odejmowanie
    {
      id: "sprytne-odejmowanie",
      nazwa: "Sprytne odejmowanie",
      sciaga: [
        {
          nazwa: "Odejmowanie przez zaokrąglenie",
          slownie: "Gdy odjemnik jest tuż pod okrągłą liczbą, odejmujemy okrągłą, a potem oddajemy to, co odjęliśmy za dużo. Gdy jest tuż nad okrągłą, odejmujemy okrągłą, a potem jeszcze resztę.",
          przyklad: "$523-98=523-100+2=423+2=425$. A $523-102=523-100-2=421$.",
          uwaga: "Odjęliśmy o $2$ za dużo, więc te $2$ trzeba dodać z powrotem, a nie odjąć jeszcze raz.",
        },
        {
          nazwa: "Odejmowanie kilku liczb naraz",
          slownie: "Gdy odejmujemy po kolei dwie liczby, możemy odjąć od razu ich sumę. Szukamy więc takich liczb, które razem dają okrągłą liczbę.",
          tex: "845-38-62=845-(38+62)",
          przyklad: "$845-38-62=845-(38+62)=845-100=745$.",
          uwaga: "Nawias ma znaczenie: $20-(5+5)=10$, ale $20-5+5=20$.",
        },
        {
          nazwa: "Ta sama różnica",
          slownie: "Jeśli odjemną i odjemnik zwiększymy o tyle samo (albo obie zmniejszymy o tyle samo), różnica się nie zmieni. Dzięki temu możemy zamienić odjemnik na okrągłą liczbę.",
          przyklad: "$83-47=86-50=36$. Do obu liczb dodaliśmy $3$.",
          uwaga: "Zmieniamy obie liczby o tyle samo i w tę samą stronę: $86-47$ to już inny wynik niż $83-47$.",
          rysunek: rownaRoznica(),
        },
        {
          nazwa: "Odejmowanie przez uzupełnianie",
          slownie: "Zamiast odejmować, pytamy: „ile brakuje do większej liczby?”. Od odjemnika dochodzimy skokami przez najbliższe dziesiątki i setki do odjemnej, a skoki dodajemy.",
          przyklad: "$1000-638$: $638+2=640$, $640+360=1000$. Skoki: $2+360=362$.",
          uwaga: "Dodaj wszystkie skoki, także te małe. Dopiero ich suma jest wynikiem.",
        },
      ],
      jak: [
        "Sprawdź, czy odjemnik jest bliski okrągłej liczbie – wtedy odejmij okrągłą i popraw wynik.",
        "Przy kilku liczbach poszukaj takich, które razem dają okrągłą liczbę, i odejmij ich sumę.",
        "Gdy odjemna jest okrągła (na przykład $1000$), licz skokami „ile brakuje”.",
        "Sprawdź wynik dodawaniem: różnica plus odjemnik daje odjemną.",
      ],
      zadania: [
        {
          nr: "49",
          tresc: "Oblicz $752-199$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$553$", "$563$", "$653$", "$551$"],
          poprawna: 0,
        },
        {
          nr: "50",
          tresc: "Oblicz sprytnie $643-48-52$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$647$", "$533$", "$543$", "$553$"],
          poprawna: 2,
        },
        {
          nr: "51",
          tresc: "Które działanie ma taką samą różnicę jak $83-47$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$86-47$", "$80-50$", "$83-50$", "$86-50$"],
          poprawna: 3,
        },
        {
          nr: "52",
          tresc: "Sprawdzamy sprytne odejmowanie. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$300-98=202$", litery: "PF", poprawna: 0 },
            { tekst: "$700-501=199$", litery: "PF", poprawna: 0 },
            { tekst: "$250-99=141$", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "53",
          tresc: "W pudełku było $1000$ klocków. Dzieci użyły $638$ klocków. Ile klocków zostało? **Wybierz właściwą odpowiedź.**",
          opcje: ["$372$", "$362$", "$462$", "$1638$"],
          poprawna: 1,
        },
        {
          nr: "54",
          tresc: "Oblicz sprytnie $1200-475$ (odejmij $500$ i popraw wynik). **Wybierz właściwą odpowiedź.**",
          opcje: ["$725$", "$775$", "$625$", "$735$"],
          poprawna: 0,
        },
        {
          nr: "55",
          tresc: "Oblicz sprytnie $912-297$. **Wybierz właściwą odpowiedź.**",
          opcje: ["$609$", "$625$", "$615$", "$715$"],
          poprawna: 2,
        },
      ],
      otwarte: [
        {
          nr: "56",
          punkty: 2,
          tresc: "Oblicz sprytnie: a) $2305-998$, b) $1500-475-25$. **Zapisz obliczenia.**",
          rozwiazanie: "a) $998=1000-2$. Odejmujemy $1000$: $2305-1000=1305$. Odjęliśmy o $2$ za dużo, więc dodajemy $2$: $1305+2=1307$.\n\nb) Odjemniki $475$ i $25$ razem dają okrągłą liczbę: $475+25=500$.\n\nOdejmujemy ich sumę: $1500-500=1000$.\n\nOdpowiedź: a) $1307$, b) $1000$.",
        },
        {
          nr: "57",
          punkty: 2,
          tresc: "W magazynie było $850$ kg ziemniaków. Rano sprzedano $396$ kg, a po południu $154$ kg. Ile kilogramów ziemniaków zostało? Oblicz sprytnie. **Zapisz obliczenia.**",
          rozwiazanie: "Obie sprzedane partie razem: $396+154=550$ (bo $396+4=400$, a $154-4=150$).\n\nZostało: $850-550=300$.\n\nOdpowiedź: Zostało $300$ kg ziemniaków.",
        },
        {
          nr: "58",
          punkty: 2,
          tresc: "Rower kosztuje $1000$ zł. Tomek ma już $647$ zł. Ile złotych jeszcze mu brakuje? Oblicz skokami „ile brakuje” i sprawdź wynik dodawaniem. **Zapisz obliczenia.**",
          rozwiazanie: "Od $647$ dochodzimy do $1000$ skokami: $647+3=650$, $650+350=1000$.\n\nSkoki dodajemy: $3+350=353$.\n\nSprawdzenie: $647+353=1000$.\n\nOdpowiedź: Tomkowi brakuje jeszcze $353$ zł.",
        },
      ],
      generatory: [
        {
          id: "sprytne-odejmowanie-zaokraglenie",
          nazwa: "Odejmij prawie okrągłą",
          opis: "Odejmij liczbę bliską pełnej setce albo tysiącowi: odejmij okrągłą i popraw wynik.",
          generuj(r) {
            const R = r.pick([100, 200, 300, 400, 500, 1000]);
            const d = r.int(1, 3);
            const pod = r.chance();
            const b = pod ? R - d : R + d;
            const a = R + r.int(30, R === 1000 ? 3000 : 800);
            const x = a - R;
            const w = a - b;
            return {
              tresc: `Oblicz w pamięci: $${t(a)} - ${b}$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w },
              wynik: `$${t(w)}$`,
              rozwiazanie: [
                pod ? `$${b} = ${R} - ${d}$, czyli liczba $${b}$ jest o $${d}$ mniejsza od $${R}$.` : `$${b} = ${R} + ${d}$, czyli liczba $${b}$ jest o $${d}$ większa od $${R}$.`,
                `Odejmujemy okrągłą liczbę: $${t(a)} - ${R} = ${t(x)}$.`,
                pod ? `Odjęliśmy o $${d}$ za dużo, więc oddajemy: $${t(x)} + ${d} = ${t(w)}$.` : `Odjęliśmy o $${d}$ za mało, więc odejmujemy jeszcze $${d}$: $${t(x)} - ${d} = ${t(w)}$.`,
              ],
            };
          },
        },
        {
          id: "sprytne-odejmowanie-sposoby",
          nazwa: "Sprytne odejmowanie",
          opis: "Odejmij sumę, przesuń obie liczby o tyle samo albo uzupełnij do $1000$.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb === 0) {
              const R = r.pick([100, 100, 1000]);
              let b;
              do {
                b = R === 100 ? r.int(11, 89) : r.int(101, 899);
              } while (b % 10 === 0);
              const c = R - b;
              const a = R + r.int(30, R === 100 ? 900 : 3000);
              const w = a - R;
              const nawias = r.chance();
              return {
                tresc: `Oblicz sprytnie: $${nawias ? `${t(a)} - (${b} + ${c})` : `${t(a)} - ${b} - ${c}`}$.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${t(w)}$`,
                rozwiazanie: [
                  nawias ? "Najpierw obliczamy nawias." : "Odejmując po kolei dwie liczby, możemy odjąć od razu ich sumę.",
                  `$${b} + ${c} = ${R}$.`,
                  `$${t(a)} - ${R} = ${t(w)}$.`,
                ],
              };
            }
            if (tryb === 1) {
              const R = r.pick([100, 200, 300, 500, 1000]);
              const d = r.int(1, 4);
              const b = R - d;
              const a = r.int(b + 30, b + 900);
              const w = a - b;
              return {
                tresc: `Oblicz $${t(a)} - ${b}$, zamieniając odjemnik na okrągłą liczbę (do obu liczb dodaj tyle samo).`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
                odpowiedz: { w },
                wynik: `$${t(w)}$`,
                rozwiazanie: [
                  `Dodajemy $${d}$ do obu liczb, bo wtedy różnica się nie zmieni.`,
                  `$${t(a)} + ${d} = ${t(a + d)}$ oraz $${b} + ${d} = ${R}$.`,
                  `$${t(a + d)} - ${R} = ${t(w)}$.`,
                ],
              };
            }
            let b;
            do {
              b = r.int(101, 899);
            } while (b % 10 === 0);
            const u = 10 - (b % 10);
            const b1 = b + u;
            const h = (100 - (b1 % 100)) % 100;
            const b2 = b1 + h;
            const k = 1000 - b2;
            const w = 1000 - b;
            const kroki = [`Do pełnej dziesiątki: $${b} + ${u} = ${b1}$.`];
            if (h > 0) kroki.push(`Do pełnej setki: $${b1} + ${h} = ${b2}$.`);
            kroki.push(`Do $1000$: $${b2} + ${k} = 1000$.`);
            kroki.push(`Dodajemy skoki: $${[u, h, k].filter((x) => x > 0).join(" + ")} = ${w}$.`);
            return {
              tresc: `Oblicz $1000 - ${b}$, licząc, ile brakuje do $1000$.`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wynik" }],
              odpowiedz: { w },
              wynik: `$${w}$`,
              rozwiazanie: kroki,
            };
          },
        },
      ],
    },
  ],
};
