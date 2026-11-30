// Klasa 6 (szkoła podstawowa) · rozdział VII „Matematyka i my” – Matematyka z kluczem 6 (Nowa Era).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { Q, q } from "../../generatory/wspolne.js";   // tylko pomocnicze z wspolne.js

// --- Pomocnicze (tylko dla tego pliku)

/** Poprawna forma rzeczownika po liczbie: 1 dzień, 2 dni, 5 dni. */
function mn(n, a, b, c) {
  const m10 = n % 10, m100 = n % 100;
  if (n === 1) return a;
  return m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14) ? b : c;
}
const lw = (n, a, b, c) => `${n} ${mn(n, a, b, c)}`;

/** Liczba (Q) z przecinkiem dziesiętnym do zapisu w $…$: 2{,}5, 12, 0{,}75. */
function zap(x) {
  const v = Q.z(x);
  let k = 0;
  while (k <= 4 && 10 ** k % v.d !== 0) k++;
  if (k > 4) throw new Error(`Liczba nie ma skończonego rozwinięcia: ${v}`);
  const n = (v.n * 10 ** k) / v.d;
  const s = String(Math.abs(n)).padStart(k + 1, "0");
  const cal = k ? s.slice(0, -k) : s;
  const ulam = k ? s.slice(-k) : "";
  return `${n < 0 ? "-" : ""}${ulam ? `${cal}{,}${ulam}` : cal}`;
}

/** Liczba całkowita z odstępem tysięcy tylko od 5 cyfr: 20000 -> "20\,000", 2500 -> "2500". */
const fmt = (n) => (Math.abs(n) >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : String(n));

/** Godziny w bierniku po „w” / „przez”: 1 godzinę, 2 godziny, 5 godzin, 2,5 godziny. */
const hs = (t) => (t.d === 1 ? `$${t.n}$ ${mn(t.n, "godzinę", "godziny", "godzin")}` : `$${zap(t)}$ godziny`);
/** Godziny w dopełniaczu po „w ciągu”: 1 godziny, 2 godzin, 2,5 godziny. */
const hg = (t) => (t.d === 1 ? `$${t.n}$ ${t.n === 1 ? "godziny" : "godzin"}` : `$${zap(t)}$ godziny`);
/** Czas w godzinach (połówki) jako „2 h 30 min”. */
const hmin = (t) => {
  const c = Math.floor(t.n / t.d);
  return t.d === 1 ? `$${c}$ h` : `$${c}$ h $30$ min`;
};

const DNI = [
  { m: "poniedziałek", dop: "poniedziałku", w: "w poniedziałek" },
  { m: "wtorek", dop: "wtorku", w: "we wtorek" },
  { m: "środa", dop: "środy", w: "w środę" },
  { m: "czwartek", dop: "czwartku", w: "w czwartek" },
  { m: "piątek", dop: "piątku", w: "w piątek" },
];

export default {
  tematy: [
    // ------------------------------------------------------------------------------------------------
    {
      id: "tabele-diagramy",
      nazwa: "Tabele, diagramy i wykresy",
      sciaga: [
        {
          nazwa: "Odczytywanie tabeli",
          slownie: "Tabela ma wiersze (poziome) i kolumny (pionowe). Żeby znaleźć liczbę, znajdź właściwy wiersz i kolumnę. Liczba stoi tam, gdzie się spotykają.",
          przyklad: "W klasie 6a jest $12$ chłopców i $14$ dziewcząt, a w klasie 6b $13$ chłopców i $11$ dziewcząt. Uczniów w 6a jest $12 + 14 = 26$. Dziewcząt w obu klasach razem jest $14 + 11 = 25$.",
          uwaga: "Przed liczeniem sprawdź, co jest w kolumnie: liczba sztuk, cena czy czas. Nie dodawaj liczb, które znaczą różne rzeczy.",
        },
        {
          nazwa: "Diagram słupkowy",
          slownie: "Wysokość słupka pokazuje liczbę. Odczytujemy ją z osi pionowej. Im wyższy słupek, tym większa liczba. Żeby sprawdzić, o ile jedna liczba jest większa od drugiej, odejmujemy wysokości słupków.",
          rysunek: `<svg viewBox="0 0 300 190"><path class="siatka" d="M52 156H285M52 138H285M52 120H285M52 102H285M52 84H285M52 66H285M52 48H285M52 30H285"/><path class="l" d="M52 156L52 30"/><text class="tm" x="47" y="160" text-anchor="end">0</text><text class="tm" x="47" y="142" text-anchor="end">2</text><text class="tm" x="47" y="124" text-anchor="end">4</text><text class="tm" x="47" y="106" text-anchor="end">6</text><text class="tm" x="47" y="88" text-anchor="end">8</text><text class="tm" x="47" y="70" text-anchor="end">10</text><text class="tm" x="47" y="52" text-anchor="end">12</text><text class="tm" x="47" y="34" text-anchor="end">14</text><text class="tm" x="12" y="14" text-anchor="start">liczba bułek</text><rect class="w" x="68.8" y="48" width="44" height="108"/><path class="a" d="M68.8 156V48H112.8V156"/><text x="90.8" y="43" text-anchor="middle">12</text><text class="tm" x="90.8" y="170" text-anchor="middle">pon.</text><rect class="w" x="146.5" y="84" width="44" height="72"/><path class="a" d="M146.5 156V84H190.5V156"/><text x="168.5" y="79" text-anchor="middle">8</text><text class="tm" x="168.5" y="170" text-anchor="middle">wt.</text><rect class="w" x="224.2" y="66" width="44" height="90"/><path class="a" d="M224.2 156V66H268.2V156"/><text x="246.2" y="61" text-anchor="middle">10</text><text class="tm" x="246.2" y="170" text-anchor="middle">śr.</text><path class="l" d="M52 156L285 156"/></svg>`,
          przyklad: "Diagram pokazuje, ile bułek sprzedano w szkolnym sklepiku. Słupek dla poniedziałku sięga do $12$, dla wtorku do $8$, a dla środy do $10$. W poniedziałek sprzedano o $12 - 8 = 4$ bułki więcej niż we wtorek. Razem w poniedziałek i wtorek: $12 + 8 = 20$ bułek.",
          uwaga: "Nie liczymy słupków, tylko odczytujemy ich wysokość. Zobacz, ile oznacza jedna kreska na osi: czasem $1$, a czasem $2$ albo $5$. Na rysunku jedna kreska to $2$ bułki.",
        },
        {
          nazwa: "Jak narysować diagram słupkowy",
          slownie: "Narysuj dwie osie. Na osi poziomej wpisz nazwy (dni, klasy), a na pionowej liczby. Wybierz podziałkę, żeby największa liczba zmieściła się na osi, np. co $2$ albo co $5$. Dla każdej danej narysuj słupek o takiej wysokości. Słupki mają tę samą szerokość i równe odstępy. Na końcu podpisz osie.",
          przyklad: "Dane: poniedziałek $12$, wtorek $8$, środa $10$ bułek. Oś pionowa: od $0$ do $14$, kreska co $2$. Słupek poniedziałku sięga do szóstej kreski ($6 \\cdot 2 = 12$), wtorku do czwartej ($4 \\cdot 2 = 8$), środy do piątej ($5 \\cdot 2 = 10$).",
          uwaga: "Zaczynaj oś pionową od zera. Wtedy wysokość słupka naprawdę pokazuje liczbę: słupek $12$ jest o połowę wyższy niż słupek $8$ ($8 + 4 = 12$).",
        },
        {
          nazwa: "Wykres liniowy",
          slownie: "Wykres liniowy pokazuje, jak coś zmienia się w czasie. Punkty są połączone linią. Gdy linia idzie w górę, wartość rośnie. Gdy idzie w dół, wartość maleje.",
          rysunek: `<svg viewBox="0 0 300 190"><path class="siatka" d="M52 156H290M52 140H290M52 124H290M52 108H290M52 92H290M52 76H290M52 60H290M52 44H290M52 28H290"/><path class="l" d="M52 156L52 28"/><path class="l" d="M52 156L290 156"/><text class="tm" x="47" y="160" text-anchor="end">0</text><text class="tm" x="47" y="128" text-anchor="end">4</text><text class="tm" x="47" y="96" text-anchor="end">8</text><text class="tm" x="47" y="64" text-anchor="end">12</text><text class="tm" x="47" y="32" text-anchor="end">16</text><text class="tm" x="12" y="14" text-anchor="start">temperatura (°C)</text><text class="tm" x="290" y="184" text-anchor="end">godzina</text><path class="p" d="M76 156L76 108"/><text class="tm" x="76" y="170" text-anchor="middle">8:00</text><path class="p" d="M172 156L172 44"/><text class="tm" x="172" y="170" text-anchor="middle">12:00</text><path class="p" d="M268 156L268 68"/><text class="tm" x="268" y="170" text-anchor="middle">16:00</text><path class="a" d="M76 108L172 44L268 68"/><circle class="k" cx="76" cy="108" r="3.5"/><circle class="k" cx="172" cy="44" r="3.5"/><circle class="k" cx="268" cy="68" r="3.5"/><text x="82" y="123" text-anchor="start">6</text><text x="172" y="35" text-anchor="middle">14</text><text x="276" y="73" text-anchor="start">11</text></svg>`,
          przyklad: "Temperatura: o $8{:}00$ było $6$°C, o $12{:}00$ było $14$°C, o $16{:}00$ było $11$°C. Od $8{:}00$ do $12{:}00$ wzrost o $14 - 6 = 8$ stopni. Od $12{:}00$ do $16{:}00$ spadek o $14 - 11 = 3$ stopnie.",
          uwaga: "Dokładne dane są w punktach wykresu. Linia między punktami tylko je łączy i nie mówi, co było pomiędzy pomiarami.",
        },
        {
          nazwa: "Co policzyć z danych",
          slownie: "Z danych możemy policzyć sumę (dodawanie), różnicę „o ile więcej” (odejmowanie), „ile razy więcej” (dzielenie) i średnią arytmetyczną: suma podzielona przez liczbę danych.",
          tex: "\\text{średnia}=\\frac{\\text{suma}}{\\text{ile jest liczb}}",
          przyklad: "W trzech dniach sprzedano $12$, $8$ i $10$ bułek. Średnia: $(12 + 8 + 10) : 3 = 30 : 3 = 10$ bułek dziennie. Dalej: $12$ jest $3$ razy więcej niż $4$, bo $12 : 4 = 3$.",
          uwaga: "„O ile więcej” liczymy odejmowaniem, a „ile razy więcej” dzieleniem. To nie jest to samo: $12$ jest o $8$ więcej niż $4$, ale $3$ razy więcej.",
        },
      ],
      jak: [
        "Przeczytaj, co przedstawia tabela albo diagram, i w jakich jednostkach są dane.",
        "Odczytaj z tabeli lub diagramu tylko te liczby, o które pytają w zadaniu. Wypisz je.",
        "Dobierz działanie: razem to dodawanie, „o ile więcej” to odejmowanie, „ile razy więcej” to dzielenie.",
        "Przy wykresie liniowym pilnuj, czy wartość rośnie, czy maleje. Zapisz odpowiedź z jednostką.",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "W szkolnej bibliotece wypożyczono książek: w poniedziałek $18$, we wtorek $25$, w środę $14$, w czwartek $21$, w piątek $32$. Ile książek wypożyczono razem od wtorku do czwartku? **Wybierz właściwą odpowiedź.**",
          opcje: ["$39$", "$60$", "$78$", "$110$"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Diagram słupkowy pokazuje, ilu uczniów przyszło na zajęcia dodatkowe. Słupek dla klasy 6a sięga do $24$, dla 6b do $18$, dla 6c do $21$, a dla 6d do $15$. O ile więcej uczniów przyszło z klasy 6a niż z klasy 6d? **Wybierz właściwą odpowiedź.**",
          opcje: ["$39$", "$6$", "$3$", "$9$"],
          poprawna: 3,
        },
        {
          nr: "3",
          tresc: "Wykres liniowy pokazuje temperaturę powietrza w ciągu dnia: o $6{:}00$ było $8$°C, o $9{:}00$ było $11$°C, o $12{:}00$ było $17$°C, o $15{:}00$ było $15$°C, o $18{:}00$ było $10$°C. O ile stopni wzrosła temperatura od $6{:}00$ do $12{:}00$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$9$", "$6$", "$3$", "$25$"],
          poprawna: 0,
        },
        {
          nr: "4",
          tresc: "W pięciu meczach drużyna strzeliła kolejno $2$, $0$, $3$, $1$ i $4$ bramki. Ile bramek strzelała średnio w jednym meczu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$10$", "$2{,}5$", "$2$", "$4$"],
          poprawna: 2,
        },
        {
          nr: "5",
          tresc: "Tabela pokazuje liczbę sprzedanych lodów: w poniedziałek $40$, we wtorek $35$, w środę $55$, w czwartek $20$. Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "W środę sprzedano o $20$ lodów więcej niż w poniedziałek.", litery: "PF", poprawna: 1 },
            { tekst: "W czwartek sprzedano $2$ razy mniej lodów niż w poniedziałek.", litery: "PF", poprawna: 0 },
            { tekst: "Przez te cztery dni sprzedano razem $140$ lodów.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "6",
          tresc: "Na osi pionowej diagramu jedna kreska oznacza $5$ uczniów (kreski: $0$, $5$, $10$, $15$ i dalej). Słupek klasy 6a sięga do szóstej kreski, a słupek klasy 6b do trzeciej kreski. O ile więcej uczniów zapisało się z klasy 6a niż z klasy 6b? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$15$", "$30$", "$45$"],
          poprawna: 1,
        },
        {
          nr: "7",
          tresc: "Tabela pokazuje, ile kasztanów zebrały dzieci: Kasia – $36$, Olek – $9$, Ania – $18$. Ile razy więcej kasztanów zebrała Kasia niż Olek? **Wybierz właściwą odpowiedź.**",
          opcje: ["$27$", "$4$", "$2$", "$45$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "8",
          punkty: 2,
          tresc: "Tabela pokazuje, ilu uczniów jedzie na wycieczkę: klasa 6a – $26$, klasa 6b – $22$, klasa 6c – $28$, klasa 6d – $24$. Jeden autokar ma $45$ miejsc. Ilu uczniów jedzie razem? Ile autokarów trzeba zamówić? **Zapisz obliczenia.**",
          rozwiazanie: "Dodajemy liczby uczniów z tabeli: $26 + 22 + 28 + 24 = 100$.\n\nJeden autokar zabiera $45$ osób. Dwa autokary zabiorą $2 \\cdot 45 = 90$ osób, a to za mało, bo jedzie $100$ uczniów.\n\nTrzy autokary zabiorą $3 \\cdot 45 = 135$ osób, czyli wystarczy.\n\nOdpowiedź: Na wycieczkę jedzie $100$ uczniów. Trzeba zamówić $3$ autokary.",
        },
        {
          nr: "9",
          punkty: 3,
          tresc: "Diagram słupkowy pokazuje, ile kilometrów Ola przejechała na rowerze w kolejnych dniach: słupek dla poniedziałku sięga do $12$, dla wtorku do $8$, dla środy do $14$, dla czwartku do $10$, dla piątku do $25$, a dla soboty do $21$. Ile kilometrów Ola przejechała w tych sześciu dniach? Ile średnio dziennie? O ile więcej przejechała w piątek niż we wtorek? **Zapisz obliczenia.**",
          rozwiazanie: "Dodajemy wysokości wszystkich słupków: $12 + 8 + 14 + 10 + 25 + 21 = 90$ km.\n\nDni było $6$, więc średnia to $90 : 6 = 15$ km dziennie.\n\nW piątek Ola przejechała $25$ km, a we wtorek $8$ km. Różnica: $25 - 8 = 17$ km.\n\nOdpowiedź: Razem Ola przejechała $90$ km, średnio $15$ km dziennie. W piątek przejechała o $17$ km więcej niż we wtorek.",
        },
        {
          nr: "10",
          punkty: 2,
          tresc: "Wykres liniowy pokazuje temperaturę w ogrodzie: o $8{:}00$ było $4$°C, o $10{:}00$ było $9$°C, o $12{:}00$ było $15$°C, o $14{:}00$ było $13$°C, o $16{:}00$ było $10$°C. O której godzinie było najcieplej? O ile stopni wzrosła temperatura od $8{:}00$ do tej godziny? O ile stopni spadła od tej godziny do $16{:}00$? **Zapisz obliczenia.**",
          rozwiazanie: "Najwyższy punkt wykresu to $15$°C. Odpowiada mu godzina $12{:}00$.\n\nWzrost od $8{:}00$ do $12{:}00$: $15 - 4 = 11$ stopni.\n\nSpadek od $12{:}00$ do $16{:}00$: $15 - 10 = 5$ stopni.\n\nOdpowiedź: Najcieplej było o $12{:}00$. Temperatura wzrosła o $11$ stopni, a potem spadła o $5$ stopni.",
        },
      ],
      generatory: [
        {
          id: "odczyt-tabeli",
          nazwa: "Odczyt z tabeli",
          opis: "Odczytaj liczby z tabeli albo z opisu diagramu słupkowego i policz sumę, różnicę albo wskaż największą wartość.",
          generuj(r) {
            const DANE = [
              { co: "wypożyczonych książek", n: "książek", cz: "wypożyczono", lo: 8, hi: 45 },
              { co: "sprzedanych bułek", n: "bułek", cz: "sprzedano", lo: 20, hi: 90 },
              { co: "sprzedanych biletów do kina", n: "biletów", cz: "sprzedano", lo: 15, hi: 80 },
              { co: "uczniów jedzących obiad w stołówce", n: "uczniów", cz: "zjadło obiad", lo: 60, hi: 140 },
            ];
            const d = r.pick(DANE);
            let w;
            do {
              w = Array.from({ length: 5 }, () => r.int(d.lo, d.hi));
            } while (new Set(w).size < 5);
            const dane = r.chance(0.5)
              ? `Tabela pokazuje liczbę ${d.co} w kolejnych dniach: ${DNI.map((x, i) => `${x.m} – $${w[i]}$`).join(", ")}.`
              : `Diagram słupkowy pokazuje liczbę ${d.co} w kolejnych dniach. Słupek ${DNI.map((x, i) => (i === 0 ? `dla ${x.dop} sięga do $${w[i]}$` : `dla ${x.dop} do $${w[i]}$`)).join(", ")}.`;
            const typ = r.int(0, 3);
            if (typ === 3) {
              const imax = w.indexOf(Math.max(...w));
              return {
                tresc: `${dane} W którym dniu ${d.cz} najwięcej ${d.n}?`,
                pola: [{ id: "d", typ: "wybor", etykieta: "Dzień", opcje: DNI.map((x) => x.m) }],
                odpowiedz: { d: imax },
                wynik: DNI[imax].m,
                rozwiazanie: [
                  `Odczytujemy wszystkie pięć liczb: $${w.join("$, $")}$.`,
                  `Największa z nich to $${w[imax]}$, a odpowiada jej ${DNI[imax].m}.`,
                ],
              };
            }
            if (typ === 2) {
              const s = w.reduce((a, b) => a + b, 0);
              return {
                tresc: `${dane} Ile ${d.n} ${d.cz} w ciągu tych pięciu dni?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Liczba ${d.n}` }],
                odpowiedz: { w: s },
                wynik: `$${s}$`,
                rozwiazanie: [
                  `Odczytujemy wszystkie pięć liczb i dodajemy je.`,
                  `Razem: $${w.join(" + ")} = ${s}$.`,
                ],
              };
            }
            const i = r.int(0, 4);
            let j;
            do { j = r.int(0, 4); } while (j === i);
            if (typ === 0) {
              const [a, b] = i < j ? [i, j] : [j, i];
              const s = w[a] + w[b];
              return {
                tresc: `${dane} Ile ${d.n} ${d.cz} razem ${DNI[a].w} i ${DNI[b].w}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: `Liczba ${d.n}` }],
                odpowiedz: { w: s },
                wynik: `$${s}$`,
                rozwiazanie: [
                  `Odczytujemy liczby: ${DNI[a].w} $${w[a]}$, ${DNI[b].w} $${w[b]}$.`,
                  `Razem: $${w[a]} + ${w[b]} = ${s}$.`,
                ],
              };
            }
            const [wi, ni] = w[i] > w[j] ? [i, j] : [j, i];
            const roz = w[wi] - w[ni];
            return {
              tresc: `${dane} O ile więcej ${d.n} ${d.cz} ${DNI[wi].w} niż ${DNI[ni].w}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: `O ile więcej` }],
              odpowiedz: { w: roz },
              wynik: `$${roz}$`,
              rozwiazanie: [
                `Odczytujemy liczby: ${DNI[wi].w} $${w[wi]}$, ${DNI[ni].w} $${w[ni]}$.`,
                `„O ile więcej” liczymy odejmowaniem: $${w[wi]} - ${w[ni]} = ${roz}$.`,
              ],
            };
          },
        },
        {
          id: "wykres-liniowy",
          nazwa: "Wykres liniowy",
          opis: "Odczytaj z opisu wykresu liniowego temperaturę o różnych godzinach: różnicę dwóch pomiarów albo godzinę najwyższej temperatury.",
          generuj(r) {
            const GODZ = [6, 9, 12, 15, 18];
            let t;
            do {
              t = [r.int(4, 12)];
              for (let k = 1; k < 5; k++) t.push(Math.min(28, Math.max(3, t[k - 1] + r.int(-5, 7))));
            } while (new Set(t).size < 5);
            const dane = `Wykres liniowy pokazuje temperaturę powietrza w ciągu dnia: ${GODZ.map((g, k) => `o $${g}{:}00$ było $${t[k]}$°C`).join(", ")}.`;
            if (r.chance(0.35)) {
              const imax = t.indexOf(Math.max(...t));
              return {
                tresc: `${dane} O której godzinie była najwyższa temperatura?`,
                pola: [{ id: "g", typ: "wybor", etykieta: "Godzina", opcje: GODZ.map((g) => `$${g}{:}00$`) }],
                odpowiedz: { g: imax },
                wynik: `$${GODZ[imax]}{:}00$`,
                rozwiazanie: [
                  `Szukamy najwyższego punktu wykresu: to $${t[imax]}$°C.`,
                  `Ten punkt odpowiada godzinie $${GODZ[imax]}{:}00$.`,
                ],
              };
            }
            const i = r.int(0, 3);
            const j = r.int(i + 1, 4);
            const mx = Math.max(t[i], t[j]), mi = Math.min(t[i], t[j]);
            const roz = mx - mi;
            const ruch = t[j] > t[i] ? "wzrosła" : "spadła";
            return {
              tresc: `${dane} O ile stopni ${ruch} temperatura od godziny $${GODZ[i]}{:}00$ do $${GODZ[j]}{:}00$?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba stopni" }],
              odpowiedz: { w: roz },
              wynik: `$${roz}$ ${mn(roz, "stopień", "stopnie", "stopni")}`,
              rozwiazanie: [
                `Odczytujemy temperatury: o $${GODZ[i]}{:}00$ było $${t[i]}$°C, o $${GODZ[j]}{:}00$ było $${t[j]}$°C.`,
                `Od większej odejmujemy mniejszą: $${mx} - ${mi} = ${roz}$.`,
              ],
            };
          },
        },
        {
          id: "srednia-danych",
          nazwa: "Średnia z danych",
          opis: "Oblicz średnią arytmetyczną czterech, pięciu albo sześciu liczb (bramki, oceny, strony, temperatura).",
          generuj(r) {
            const LW = { 4: "czterech", 5: "pięciu", 6: "sześciu" };
            const KONT = [
              { w: (k, l) => `W ${LW[k]} meczach drużyna strzeliła kolejno ${l} bramek.`, p: "Ile bramek drużyna strzelała średnio w jednym meczu?", et: "Średnia liczba bramek", lo: 0, hi: 6, mlo: 1, mhi: 3 },
              { w: (k, l) => `Ola dostała z ${LW[k]} kartkówek kolejno ${l} punktów (najwyżej można dostać $10$).`, p: "Ile punktów Ola dostała średnio z jednej kartkówki?", et: "Średnia liczba punktów", lo: 3, hi: 10, mlo: 5, mhi: 9 },
              { w: (k, l) => `Przez $${k}$ dni Tomek czytał kolejno ${l} stron książki.`, p: "Ile stron Tomek czytał średnio w ciągu jednego dnia?", et: "Średnia liczba stron", lo: 10, hi: 40, mlo: 15, mhi: 35 },
              { w: (k, l) => `Przez $${k}$ dni o tej samej godzinie zapisywano temperaturę powietrza (w °C): ${l}.`, p: "Jaka była średnia temperatura (w °C)?", et: "Średnia temperatura", lo: 2, hi: 20, mlo: 6, mhi: 14 },
            ];
            const c = r.pick(KONT);
            const k = r.int(4, 6);
            const m = r.int(c.mlo, c.mhi);
            let w, ost;
            do {
              w = Array.from({ length: k - 1 }, () => r.int(c.lo, c.hi));
              ost = m * k - w.reduce((a, b) => a + b, 0);
            } while (ost < c.lo || ost > c.hi || new Set([...w, ost]).size < 3);
            w.push(ost);
            const S = m * k;
            const lista = w.map((x) => `$${x}$`).join(", ");
            return {
              tresc: `${c.w(k, lista)} ${c.p}`,
              pola: [{ id: "w", typ: "liczba", etykieta: c.et }],
              odpowiedz: { w: m },
              wynik: `$${m}$`,
              rozwiazanie: [
                `Dodajemy wszystkie liczby: $${w.join(" + ")} = ${S}$.`,
                `Dzielimy sumę przez liczbę danych, czyli przez $${k}$: $${S} : ${k} = ${m}$.`,
              ],
            };
          },
        },
        {
          id: "ile-razy-wiecej",
          nazwa: "Ile razy więcej, ile razy mniej",
          opis: "Porównaj dwie liczby z tabeli dzieleniem: ile razy jedna jest większa albo mniejsza od drugiej.",
          generuj(r) {
            const OSOBY = [
              { n: "Kasia", z: "zebrała" }, { n: "Ola", z: "zebrała" }, { n: "Ania", z: "zebrała" },
              { n: "Tomek", z: "zebrał" }, { n: "Olek", z: "zebrał" }, { n: "Jan", z: "zebrał" },
            ];
            const RZECZY = ["kasztanów", "muszelek", "naklejek", "znaczków"];
            const rz = r.pick(RZECZY);
            const [A, B] = r.shuffle(OSOBY).slice(0, 2);
            let mala, k;
            do { mala = r.int(3, 15); k = r.int(2, 9); } while (mala * k > 120);
            const duza = mala * k;
            const tab = `Tabela pokazuje, ile ${rz} zebrały dzieci: ${A.n} – $${duza}$, ${B.n} – $${mala}$.`;
            const wiecej = r.chance(0.5);
            return {
              tresc: wiecej
                ? `${tab} Ile razy więcej ${rz} ${A.z} ${A.n} niż ${B.n}?`
                : `${tab} Ile razy mniej ${rz} ${B.z} ${B.n} niż ${A.n}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Ile razy" }],
              odpowiedz: { w: k },
              wynik: `$${k}$`,
              rozwiazanie: [
                `„Ile razy” liczymy dzieleniem: większą liczbę dzielimy przez mniejszą.`,
                `$${duza} : ${mala} = ${k}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "procenty",
      nazwa: "Procenty",
      sciaga: [
        {
          nazwa: "Procent – setna część",
          slownie: "Jeden procent to jedna setna całości. Całość to $100\\%$. Znak $\\%$ czytamy „procent”.",
          tex: "1\\%=\\frac{1}{100}=0{,}01\\qquad 100\\%=1",
          rysunek: `<svg viewBox="0 0 300 160"><rect fill="var(--accent)" fill-opacity="0.4" x="24" y="20" width="60" height="60"/><path fill="none" stroke="var(--line-strong)" stroke-width="1" d="M36 20V140M24 32H144M48 20V140M24 44H144M60 20V140M24 56H144M72 20V140M24 68H144M84 20V140M24 80H144M96 20V140M24 92H144M108 20V140M24 104H144M120 20V140M24 116H144M132 20V140M24 128H144"/><rect class="l" x="24" y="20" width="120" height="120"/><text class="tm" x="160" y="62" text-anchor="start">100 kratek = 100%</text><text class="ta" x="160" y="108" text-anchor="start">25 kratek = 25%</text></svg>`,
          przyklad: "Tabliczkę czekolady dzielimy na $100$ równych kawałków. Jeden kawałek to $1\\%$ tabliczki, a $25$ kawałków to $25\\%$ tabliczki. Tak samo na rysunku: zamalowano $25$ z $100$ kratek, czyli $25\\%$ całości.",
          uwaga: "Procenty zawsze odnoszą się do jakiejś całości. $50\\%$ klasy to inna liczba osób niż $50\\%$ całej szkoły.",
        },
        {
          nazwa: "Procent jako ułamek",
          slownie: "Liczba procent to licznik ułamka, a w mianowniku jest $100$. Takie ułamki często da się skrócić. Warto znać kilka z nich na pamięć.",
          tex: "50\\%=\\frac{1}{2}\\qquad 25\\%=\\frac{1}{4}\\qquad 10\\%=\\frac{1}{10}\\qquad 75\\%=\\frac{3}{4}",
          przyklad: "$35\\% = \\frac{35}{100} = \\frac{7}{20}$ (skracamy przez $5$). Zapis dziesiętny: $35\\% = 0{,}35$. Dalej: $20\\% = \\frac{20}{100} = \\frac{1}{5}$.",
          uwaga: "$5\\%$ to $0{,}05$, a nie $0{,}5$. Liczba $0{,}5$ to $50\\%$.",
        },
        {
          nazwa: "Ułamek jako procent",
          slownie: "Rozszerz albo skróć ułamek tak, żeby w mianowniku było $100$. Licznik jest wtedy liczbą procent. Ułamek dziesiętny zamieniamy na setne części.",
          tex: "\\frac{3}{20}=\\frac{15}{100}=15\\%",
          przyklad: "$\\frac{7}{25} = \\frac{28}{100} = 28\\%$, bo rozszerzamy przez $4$. Ułamek dziesiętny: $0{,}6 = 0{,}60 = \\frac{60}{100} = 60\\%$.",
          uwaga: "$0{,}6$ to $60\\%$, a nie $6\\%$. Najpierw zapisz $0{,}6$ jako $0{,}60$.",
        },
        {
          nazwa: "Procent figury lub grupy",
          slownie: "Zapisz, jaką część całości stanowi grupa: liczba elementów podzielona przez liczbę wszystkich. Potem zamień ułamek na ułamek o mianowniku $100$.",
          tex: "\\frac{\\text{część}}{\\text{całość}}=\\frac{?}{100}",
          przyklad: "W klasie jest $20$ uczniów, a $7$ z nich ma psa. To $\\frac{7}{20} = \\frac{35}{100} = 35\\%$ klasy. Na figurze z $100$ kratek zamalowano $30$: to $30\\%$.",
          uwaga: "Całość musi być podzielona na równe części. Do całości zaliczamy wszystkich, a nie tylko tych, o których pytamy.",
        },
        {
          nazwa: "Procent liczby – proste przypadki",
          slownie: "Proste procenty liczymy jak ułamki: $50\\%$ to połowa, $25\\%$ to ćwierć, $10\\%$ to dziesiąta część, $20\\%$ to piąta część, $1\\%$ to setna część.",
          tex: "50\\%\\to :2\\qquad 25\\%\\to :4\\qquad 10\\%\\to :10\\qquad 1\\%\\to :100",
          rysunek: `<svg viewBox="0 0 300 120"><rect class="w" x="30" y="46" width="60" height="30"/><rect class="l" x="30" y="46" width="240" height="30"/><path class="l" d="M90 46L90 76"/><path class="l" d="M150 46L150 76"/><path class="l" d="M210 46L210 76"/><text class="tm" x="30" y="38" text-anchor="middle">0</text><text class="ta" x="90" y="38" text-anchor="middle">15</text><text class="tm" x="150" y="38" text-anchor="middle">30</text><text class="tm" x="210" y="38" text-anchor="middle">45</text><text class="tm" x="270" y="38" text-anchor="middle">60 zł</text><text class="tm" x="30" y="93" text-anchor="middle">0%</text><text class="ta" x="90" y="93" text-anchor="middle">25%</text><text class="tm" x="150" y="93" text-anchor="middle">50%</text><text class="tm" x="210" y="93" text-anchor="middle">75%</text><text class="tm" x="270" y="93" text-anchor="middle">100%</text><text class="tm" x="270" y="16" text-anchor="end">kwota (zł)</text><text class="tm" x="270" y="112" text-anchor="end">procent</text></svg>`,
          przyklad: "$25\\%$ z $60$ zł to $60 : 4 = 15$ zł. A $75\\%$ z $40$: ćwierć to $40 : 4 = 10$, więc trzy ćwiartki to $3 \\cdot 10 = 30$.",
          uwaga: "$10\\%$ z $80$ to $80 : 10 = 8$, a nie $80 \\cdot 10$. Procent liczby jest mniejszy od liczby, gdy procent jest mniejszy niż $100\\%$.",
        },
        {
          nazwa: "Procent liczby – z kawałków po 10%",
          slownie: "Gdy znasz $10\\%$ liczby, policzysz inne proste procenty. $30\\%$ to trzy razy $10\\%$. $5\\%$ to połowa z $10\\%$. $90\\%$ to cała liczba bez $10\\%$.",
          tex: "30\\%=3\\cdot 10\\%\\qquad 5\\%=10\\%:2\\qquad 90\\%=100\\%-10\\%",
          przyklad: "Liczba $80$. Dziesiąta część to $10\\%$ z $80 = 80 : 10 = 8$. Stąd $30\\%$ z $80 = 3 \\cdot 8 = 24$, $5\\%$ z $80 = 8 : 2 = 4$, $90\\%$ z $80 = 80 - 8 = 72$.",
          uwaga: "Nie dziel liczby przez liczbę procentów. $30\\%$ z $80$ to nie $80 : 30$. Najpierw policz $10\\%$, a potem składaj z takich kawałków.",
        },
        {
          nazwa: "Diagram kołowy",
          slownie: "Diagram kołowy to koło podzielone na części. Całe koło to $100\\%$, czyli wszyscy. Połowa koła to $50\\%$, a ćwiartka koła to $25\\%$. Wszystkie części razem dają $100\\%$. Żeby policzyć, ilu osobom odpowiada część koła, liczymy procent z liczby wszystkich.",
          tex: "\\text{koło}=100\\%\\qquad \\text{połowa}=50\\%\\qquad \\text{ćwiartka}=25\\%",
          rysunek: `<svg viewBox="0 0 300 160"><path class="w" d="M85 80L85 18A62 62 0 0 1 85 142Z"/><path class="w2" d="M85 80L85 142A62 62 0 0 1 23 80Z"/><path fill="var(--accent)" fill-opacity="0.45" d="M85 80L23 80A62 62 0 0 1 85 18Z"/><circle class="l" cx="85" cy="80" r="62"/><path class="l" d="M85 80L85 18"/><path class="l" d="M85 80L85 142"/><path class="l" d="M85 80L23 80"/><text x="121.1" y="85" text-anchor="middle">50%</text><text x="60.9" y="109.1" text-anchor="middle">25%</text><text x="60.9" y="60.9" text-anchor="middle">25%</text><rect class="w" x="176" y="41" width="14" height="14"/><rect class="l" x="176" y="41" width="14" height="14"/><text x="198" y="53" text-anchor="start">piłka nożna</text><rect class="w2" x="176" y="69" width="14" height="14"/><rect class="l" x="176" y="69" width="14" height="14"/><text x="198" y="81" text-anchor="start">pływanie</text><rect fill="var(--accent)" fill-opacity="0.45" x="176" y="97" width="14" height="14"/><rect class="l" x="176" y="97" width="14" height="14"/><text x="198" y="109" text-anchor="start">rower</text></svg>`,
          przyklad: "W klasie jest $40$ uczniów. Piłkę nożną wybrała połowa: $50\\%$ z $40 = 20$ uczniów. Pływanie wybrała ćwiartka: $25\\%$ z $40 = 10$ uczniów. Rower też wybrała ćwiartka, czyli $10$ uczniów. Razem: $20 + 10 + 10 = 40$ uczniów.",
          uwaga: "Procenty na diagramie kołowym zawsze dają razem $100\\%$. Gdy brakuje jednej części, policz ją: $100\\% - 50\\% - 25\\% = 25\\%$. Procent to nie liczba osób: liczbę osób dostajesz dopiero z procentu liczby wszystkich.",
        },
      ],
      jak: [
        "Pamiętaj: $p\\%$ to ułamek $\\frac{p}{100}$.",
        "Ułamek na procent: rozszerz albo skróć do mianownika $100$. Licznik to liczba procent.",
        "Procent grupy: zapisz ułamek (część podzielona przez całość) i zamień go na ułamek o mianowniku $100$.",
        "Procent liczby: $50\\%$ to dzielenie przez $2$, $25\\%$ przez $4$, $10\\%$ przez $10$, $20\\%$ przez $5$, $1\\%$ przez $100$.",
        "Inne procenty (np. $30\\%$, $5\\%$, $90\\%$) składaj z $10\\%$: policz $10\\%$, potem pomnóż, podziel na pół albo odejmij.",
        "Diagram kołowy: całe koło to $100\\%$, a części dają razem $100\\%$. Liczbę osób w części policz jako procent z liczby wszystkich.",
      ],
      zadania: [
        {
          nr: "11",
          tresc: "Który ułamek zwykły jest równy $40\\%$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$\\frac{1}{4}$", "$\\frac{1}{40}$", "$\\frac{4}{5}$", "$\\frac{2}{5}$"],
          poprawna: 3,
        },
        {
          nr: "12",
          tresc: "Który ułamek dziesiętny jest równy $8\\%$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$0{,}8$", "$0{,}08$", "$0{,}008$", "$8$"],
          poprawna: 1,
        },
        {
          nr: "13",
          tresc: "Prostokąt podzielono na $20$ równych kratek. Zamalowano $6$ kratek. Jaki procent prostokąta jest zamalowany? **Wybierz właściwą odpowiedź.**",
          opcje: ["$6\\%$", "$14\\%$", "$30\\%$", "$20\\%$"],
          poprawna: 2,
        },
        {
          nr: "14",
          tresc: "Bluza kosztuje $80$ zł. Ile złotych to $25\\%$ tej kwoty? **Wybierz właściwą odpowiedź.**",
          opcje: ["$20$ zł", "$55$ zł", "$25$ zł", "$2000$ zł"],
          poprawna: 0,
        },
        {
          nr: "15",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$75\\% = \\frac{3}{4}$", litery: "PF", poprawna: 0 },
            { tekst: "$0{,}3 = 3\\%$", litery: "PF", poprawna: 1 },
            { tekst: "$\\frac{9}{20} = 45\\%$", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "16",
          tresc: "Siatka ma $100$ kratek. Zamalowano $40\\%$ kratek. Ile kratek zamalowano? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$40$", "$60$", "$400$"],
          poprawna: 1,
        },
        {
          nr: "17",
          tresc: "W klasie jest $24$ uczniów. Na diagramie kołowym część „basen” zajmuje ćwiartkę koła, czyli $25\\%$. Ilu uczniów wybrało basen? **Wybierz właściwą odpowiedź.**",
          opcje: ["$25$", "$6$", "$12$", "$96$"],
          poprawna: 1,
        },
        {
          nr: "18",
          tresc: "Ile to $30\\%$ z $90$ zł? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$ zł", "$27$ zł", "$30$ zł", "$270$ zł"],
          poprawna: 1,
        },
        {
          nr: "19",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "$5\\%$ z $200$ to $20$.", litery: "PF", poprawna: 1 },
            { tekst: "$50\\%$ liczby $60$ to $30$.", litery: "PF", poprawna: 0 },
            { tekst: "Części koła $40\\%$, $35\\%$ i $25\\%$ mogą razem tworzyć całe koło.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "20",
          punkty: 2,
          tresc: "W klasie jest $25$ uczniów. Do szkoły jeździ rowerem $8$ uczniów, a pieszo przychodzi $15$ uczniów. Jaki procent klasy jeździ rowerem? Jaki procent klasy przychodzi pieszo? **Zapisz obliczenia.**",
          rozwiazanie: "Rowerem jeździ $\\frac{8}{25}$ klasy. Rozszerzamy ułamek przez $4$: $\\frac{8}{25} = \\frac{32}{100} = 32\\%$.\n\nPieszo przychodzi $\\frac{15}{25}$ klasy: $\\frac{15}{25} = \\frac{60}{100} = 60\\%$.\n\nOdpowiedź: Rowerem jeździ $32\\%$ klasy, a pieszo przychodzi $60\\%$ klasy.",
        },
        {
          nr: "21",
          punkty: 2,
          tresc: "Książka kosztuje $60$ zł. Ola ma już $25\\%$ ceny książki, a Kuba $10\\%$ tej ceny. Ile złotych mają razem? Ile procent ceny książki mają razem? **Zapisz obliczenia.**",
          rozwiazanie: "Ola ma $25\\%$ z $60$ zł, czyli ćwierć: $60 : 4 = 15$ zł.\n\nKuba ma $10\\%$ z $60$ zł: $60 : 10 = 6$ zł.\n\nRazem: $15 + 6 = 21$ zł. W procentach: $25\\% + 10\\% = 35\\%$.\n\nSprawdzenie: $\\frac{21}{60} = \\frac{7}{20} = \\frac{35}{100} = 35\\%$.\n\nOdpowiedź: Razem mają $21$ zł, czyli $35\\%$ ceny książki.",
        },
        {
          nr: "22",
          punkty: 3,
          tresc: "Na diagramie kołowym pokazano, jak $30$ uczniów klasy 6b wraca ze szkoły: autobusem – $50\\%$, pieszo – $30\\%$, a pozostali rowerem. Jaki procent uczniów wraca rowerem? Ilu uczniów wraca autobusem, ilu pieszo, a ilu rowerem? **Zapisz obliczenia.**",
          rozwiazanie: "Części koła dają razem $100\\%$, więc rowerem wraca $100\\% - 50\\% - 30\\% = 20\\%$ uczniów.\n\nLiczymy $10\\%$ z $30$: $30 : 10 = 3$ uczniów.\n\nAutobusem: $50\\%$ to połowa, czyli $30 : 2 = 15$ uczniów. Pieszo: $30\\% = 3 \\cdot 10\\%$, czyli $3 \\cdot 3 = 9$ uczniów. Rowerem: $20\\% = 2 \\cdot 10\\%$, czyli $2 \\cdot 3 = 6$ uczniów.\n\nSprawdzenie: $15 + 9 + 6 = 30$.\n\nOdpowiedź: Rowerem wraca $20\\%$ uczniów. Autobusem wraca $15$ uczniów, pieszo $9$, a rowerem $6$.",
        },
      ],
      generatory: [
        {
          id: "procent-ulamek",
          nazwa: "Procent i ułamek",
          opis: "Zamień procent na ułamek dziesiętny, ułamek na procent albo oblicz, jaki procent całości stanowi część (uczniowie, kratki, kwiaty).",
          generuj(r) {
            const typ = r.int(0, 3);
            if (typ === 0) {
              const p = r.int(1, 99);
              const a = q(p, 100);
              return {
                tresc: r.pick([`Zapisz $${p}\\%$ w postaci ułamka dziesiętnego.`, `Jaki ułamek dziesiętny jest równy $${p}\\%$?`]),
                pola: [{ id: "w", typ: "liczba", etykieta: "Ułamek dziesiętny" }],
                odpowiedz: { w: a },
                wynik: `$${zap(a)}$`,
                rozwiazanie: [
                  `Procent to setna część: $${p}\\% = \\frac{${p}}{100}$.`,
                  `Zapisujemy dziesiętnie: $\\frac{${p}}{100} = ${zap(a)}$.`,
                ],
              };
            }
            if (typ === 1) {
              const p = r.int(1, 99);
              const x = q(p, 100);
              return {
                tresc: `Zapisz ułamek $${zap(x)}$ jako procent. Ile to procent?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba procent" }],
                odpowiedz: { w: p },
                wynik: `$${p}\\%$`,
                rozwiazanie: [
                  `Zapisujemy ułamek dziesiętny jako setne części: $${zap(x)} = \\frac{${p}}{100}$.`,
                  `Licznik to liczba procent: $\\frac{${p}}{100} = ${p}\\%$.`,
                ],
              };
            }
            if (typ === 2) {
              const mian = r.pick([2, 4, 5, 10, 20, 25, 50]);
              const lic = r.int(1, mian - 1);
              const k = 100 / mian;
              const p = lic * k;
              return {
                tresc: `Zapisz ułamek $\\frac{${lic}}{${mian}}$ jako procent. Ile to procent?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba procent" }],
                odpowiedz: { w: p },
                wynik: `$${p}\\%$`,
                rozwiazanie: [
                  `Rozszerzamy ułamek tak, żeby w mianowniku było $100$: $${mian} \\cdot ${k} = 100$.`,
                  `$\\frac{${lic}}{${mian}} = \\frac{${lic} \\cdot ${k}}{${mian} \\cdot ${k}} = \\frac{${p}}{100} = ${p}\\%$.`,
                ],
              };
            }
            const kont = r.int(0, 2);
            const N = r.pick([[20, 25], [4, 5, 10, 20, 25, 50], [10, 20, 25]][kont]);   // klasa ma 20 albo 25 uczniów, bukiet co najmniej 10 kwiatów
            const k = r.int(1, N - 1);
            const m = 100 / N;
            const p = k * m;
            const tresc = [
              `W klasie jest $${N}$ uczniów. $${k}$ ${mn(k, "uczeń", "uczniów", "uczniów")} ma psa. Jaki procent klasy stanowią uczniowie z psem?`,
              `Prostokąt podzielono na $${N}$ równych kratek. Zamalowano $${k}$ ${mn(k, "kratkę", "kratki", "kratek")}. Jaki procent prostokąta jest zamalowany?`,
              `W bukiecie jest $${N}$ kwiatów, w tym $${k}$ ${mn(k, "róża", "róże", "róż")}. Jaki procent bukietu stanowią róże?`,
            ][kont];
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba procent" }],
              odpowiedz: { w: p },
              wynik: `$${p}\\%$`,
              rozwiazanie: [
                `Część całości zapisujemy ułamkiem: $\\frac{${k}}{${N}}$.`,
                `Rozszerzamy do mianownika $100$ (mnożymy przez $${m}$): $\\frac{${k}}{${N}} = \\frac{${p}}{100}$.`,
                `To $${p}\\%$.`,
              ],
            };
          },
        },
        {
          id: "procent-liczby",
          nazwa: "Procent liczby",
          opis: "Oblicz proste procenty liczby: $50\\%$, $25\\%$, $10\\%$, $20\\%$, $75\\%$ albo $1\\%$.",
          generuj(r) {
            const p = r.pick([50, 25, 10, 20, 75, 1]);
            const N = { 50: () => 2 * r.int(5, 100), 25: () => 4 * r.int(3, 50), 10: () => 10 * r.int(2, 40), 20: () => 5 * r.int(3, 60), 75: () => 4 * r.int(3, 40), 1: () => 100 * r.int(1, 9) }[p]();
            const w = (N * p) / 100;
            let c = r.int(0, 4);
            if (c === 3 && (N > 200 || p === 1)) c = 1;
            if (c === 2 && N < 100) c = 4;   // szkoła ma co najmniej 100 uczniów
            if (c === 2 && N > 900) c = 0;
            const KONT = [
              { t: `Oblicz $${p}\\%$ liczby $${N}$.`, wy: `$${w}$`, et: "Wynik" },
              { t: `${N <= 50 ? "Książka" : N < 300 ? "Bluza" : "Rower"} kosztuje $${N}$ zł. Ile złotych to $${p}\\%$ ${N < 300 ? "jej" : "jego"} ceny?`, wy: `$${w}$ zł`, et: "Liczba złotych" },
              { t: `W szkole jest $${N}$ uczniów. $${p}\\%$ uczniów jedzie na wycieczkę. Ilu uczniów jedzie na wycieczkę?`, wy: `$${w}$ ${mn(w, "uczeń", "uczniów", "uczniów")}`, et: "Liczba uczniów" },
              { t: `Trasa rajdu rowerowego ma $${N}$ km. Uczestnicy pokonali już $${p}\\%$ trasy. Ile kilometrów pokonali?`, wy: `$${w}$ km`, et: "Liczba kilometrów" },
              { t: `W sadzie rośnie $${N}$ drzew. $${p}\\%$ z nich to jabłonie. Ile jabłoni rośnie w sadzie?`, wy: `$${w}$ ${mn(w, "jabłoń", "jabłonie", "jabłoni")}`, et: "Liczba jabłoni" },
            ][c];
            const kroki = {
              50: [`$50\\% = \\frac{1}{2}$, czyli połowa. Dzielimy przez $2$.`, `$${N} : 2 = ${w}$.`],
              25: [`$25\\% = \\frac{1}{4}$, czyli ćwierć. Dzielimy przez $4$.`, `$${N} : 4 = ${w}$.`],
              10: [`$10\\% = \\frac{1}{10}$, czyli dziesiąta część. Dzielimy przez $10$.`, `$${N} : 10 = ${w}$.`],
              20: [`$20\\% = \\frac{1}{5}$, czyli piąta część. Dzielimy przez $5$.`, `$${N} : 5 = ${w}$.`],
              75: [`$75\\% = \\frac{3}{4}$. Najpierw liczymy ćwierć: $${N} : 4 = ${N / 4}$.`, `Trzy ćwiartki to $3 \\cdot ${N / 4} = ${w}$.`],
              1: [`$1\\% = \\frac{1}{100}$, czyli setna część. Dzielimy przez $100$.`, `$${N} : 100 = ${w}$.`],
            }[p];
            return {
              tresc: KONT.t,
              pola: [{ id: "w", typ: "liczba", etykieta: KONT.et }],
              odpowiedz: { w },
              wynik: KONT.wy,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "procent-z-kawalkow",
          nazwa: "Procent liczby z kawałków po 10%",
          opis: "Oblicz $30\\%$, $40\\%$, $60\\%$, $70\\%$, $90\\%$ albo $5\\%$ liczby: najpierw $10\\%$, potem trzeba złożyć wynik.",
          generuj(r) {
            const p = r.pick([30, 40, 60, 70, 90, 5]);
            const N = 20 * r.int(1, 15);
            const d = N / 10;
            const w = (N * p) / 100;
            const kont = r.int(0, 2);
            const tresc = [
              `Oblicz $${p}\\%$ liczby $${N}$.`,
              `Bilet do kina kosztuje $${N}$ zł. Ile złotych to $${p}\\%$ ceny biletu?`,
              `W sklepie sprzedano $${N}$ lodów. $${p}\\%$ z nich to lody waniliowe. Ile lodów waniliowych sprzedano?`,
            ][kont];
            const wy = [`$${w}$`, `$${w}$ zł`, `$${w}$ ${mn(w, "lód", "lody", "lodów")}`][kont];
            const et = ["Wynik", "Liczba złotych", "Liczba lodów"][kont];
            const kroki = [`Najpierw liczymy $10\\%$: $${N} : 10 = ${d}$.`];
            if (p === 5) kroki.push(`$5\\%$ to połowa z $10\\%$: $${d} : 2 = ${w}$.`);
            else if (p === 90) kroki.push(`$90\\%$ to cała liczba bez $10\\%$: $${N} - ${d} = ${w}$.`);
            else kroki.push(`$${p}\\%$ to $${p / 10}$ razy $10\\%$: $${p / 10} \\cdot ${d} = ${w}$.`);
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: et }],
              odpowiedz: { w },
              wynik: wy,
              rozwiazanie: kroki,
            };
          },
        },
        {
          id: "diagram-kolowy",
          nazwa: "Diagram kołowy",
          opis: "Odczytaj diagram kołowy opisany słowami: policz brakujący procent albo liczbę uczniów w jednej części koła.",
          generuj(r) {
            const ZESTAWY = [
              { cz: ["piłka nożna", "pływanie", "rower"], t: "Jaki sport lubisz najbardziej?" },
              { cz: ["autobus", "pieszo", "rower"], t: "Jak wracasz ze szkoły?" },
              { cz: ["pizza", "spaghetti", "naleśniki"], t: "Jakie danie lubisz najbardziej?" },
            ];
            const PROC = [[50, 25, 25], [50, 30, 20], [50, 40, 10], [40, 30, 30], [25, 25, 50]];
            const z = r.pick(ZESTAWY);
            const pr = r.pick(PROC);
            const N = 20 * r.int(1, 10);
            if (r.chance(0.5)) {
              const odp = 100 - pr[0] - pr[1];
              return {
                tresc: `W ankiecie „${z.t}” wzięło udział $${N}$ uczniów. Diagram kołowy pokazuje wyniki: ${z.cz[0]} – $${pr[0]}\\%$, ${z.cz[1]} – $${pr[1]}\\%$, a pozostali uczniowie wybrali odpowiedź „${z.cz[2]}”. Ile procent uczniów wybrało odpowiedź „${z.cz[2]}”?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba procent" }],
                odpowiedz: { w: odp },
                wynik: `$${odp}\\%$`,
                rozwiazanie: [
                  `Części koła dają razem $100\\%$.`,
                  `$100\\% - ${pr[0]}\\% - ${pr[1]}\\% = ${odp}\\%$.`,
                ],
              };
            }
            const i = r.int(0, 2);
            const w = (N * pr[i]) / 100;
            return {
              tresc: `W ankiecie „${z.t}” wzięło udział $${N}$ uczniów. Diagram kołowy pokazuje wyniki: ${z.cz.map((c, j) => `${c} – $${pr[j]}\\%$`).join(", ")}. Ilu uczniów wybrało odpowiedź „${z.cz[i]}”?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba uczniów" }],
              odpowiedz: { w },
              wynik: `$${w}$ ${mn(w, "uczeń", "uczniów", "uczniów")}`,
              rozwiazanie: [
                `Liczymy procent z liczby wszystkich uczniów: $${pr[i]}\\%$ z $${N}$.`,
                pr[i] === 50 ? `$50\\%$ to połowa: $${N} : 2 = ${w}$.`
                  : pr[i] === 25 ? `$25\\%$ to ćwierć: $${N} : 4 = ${w}$.`
                    : pr[i] === 10 ? `$10\\%$ to dziesiąta część: $${N} : 10 = ${w}$.`
                      : `$10\\%$ z $${N}$ to $${N / 10}$, więc $${pr[i]}\\%$ to $${pr[i] / 10} \\cdot ${N / 10} = ${w}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "predkosc-droga-czas",
      nazwa: "Prędkość, droga, czas",
      sciaga: [
        {
          nazwa: "Prędkość",
          slownie: "Prędkość mówi, ile drogi pokonujemy w jednostce czasu. Prędkość $60$ km/h oznacza $60$ km w każdej godzinie. Liczymy ją, dzieląc drogę przez czas.",
          tex: "v=\\frac{s}{t}",
          litery: "$v$ – prędkość, $s$ – droga, $t$ – czas.",
          rysunek: `<svg viewBox="0 0 300 150"><path class="l" d="M34 40L266 40"/><path class="l" d="M34 35L34 45"/><path class="l" d="M266 35L266 45"/><path class="l" d="M41 35L34 40L41 45M259 35L266 40L259 45"/><text class="t" x="150" y="28" text-anchor="middle">s = 150 km</text><path class="p" d="M34 45L34 76"/><path class="p" d="M266 45L266 76"/><path class="a" d="M39 82L261 82"/><circle class="k" cx="34" cy="82" r="4.5"/><circle fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8" cx="266" cy="82" r="4.5"/><text class="tm" x="34" y="104" text-anchor="middle">start</text><text class="tm" x="266" y="104" text-anchor="middle">meta</text><text class="t" x="150" y="104" text-anchor="middle">t = 3 h</text><text class="ta" x="150" y="136" text-anchor="middle">v = 150 : 3 = 50 km/h</text></svg>`,
          przyklad: "Samochód przejechał $150$ km w $3$ h. Prędkość to $150 : 3 = 50$ km/h. A uczeń przebiegł $60$ m w $12$ s, czyli $60 : 12 = 5$ m/s.",
          uwaga: "Kilometry i godziny dają km/h, a metry i sekundy dają m/s. Nie mieszaj jednostek w jednym działaniu.",
        },
        {
          nazwa: "Droga",
          slownie: "Gdy znamy prędkość i czas, drogę liczymy mnożeniem. Pojazd jadący stale z tą samą prędkością przejeżdża w każdej godzinie tyle samo kilometrów.",
          tex: "s=v\\cdot t",
          przyklad: "Rowerzysta jedzie $15$ km/h przez $2$ h: $s = 15 \\cdot 2 = 30$ km. Turysta idzie $4$ km/h przez $3$ h: $4 \\cdot 3 = 12$ km.",
          uwaga: "Nie dodawaj prędkości do czasu. Drogę dostajemy, mnożąc prędkość przez czas.",
        },
        {
          nazwa: "Czas",
          slownie: "Gdy znamy drogę i prędkość, czas liczymy dzieleniem: ile razy prędkość „mieści się” w drodze. Wynik w godzinach często zamieniamy na godziny i minuty.",
          tex: "t=\\frac{s}{v}",
          przyklad: "Droga $90$ km, prędkość $60$ km/h: $t = 90 : 60 = 1{,}5$ h. To $1$ h $30$ min.",
          uwaga: "$1{,}5$ h to $1$ h $30$ min, a nie $1$ h $50$ min. Połowa godziny to $30$ minut.",
        },
        {
          nazwa: "Godziny i minuty",
          slownie: "Godzina ma $60$ minut. Gdy prędkość jest w km/h, a czas podany w minutach, zamień minuty na części godziny.",
          tex: "30\\text{ min}=0{,}5\\text{ h}\\qquad 15\\text{ min}=0{,}25\\text{ h}\\qquad 45\\text{ min}=0{,}75\\text{ h}",
          rysunek: `<svg viewBox="0 0 300 110"><path class="l" d="M30 54L270 54"/><path class="a" d="M30 54L150 54"/><path class="l" d="M30 48L30 60"/><text class="tm" x="30" y="40" text-anchor="middle">0 min</text><text class="tm" x="30" y="78" text-anchor="middle">0 h</text><path class="l" d="M90 48L90 60"/><text class="tm" x="90" y="40" text-anchor="middle">15 min</text><text class="tm" x="90" y="78" text-anchor="middle">0,25 h</text><path class="l" d="M150 48L150 60"/><text class="ta" x="150" y="40" text-anchor="middle">30 min</text><text class="ta" x="150" y="78" text-anchor="middle">0,5 h</text><path class="l" d="M210 48L210 60"/><text class="tm" x="210" y="40" text-anchor="middle">45 min</text><text class="tm" x="210" y="78" text-anchor="middle">0,75 h</text><path class="l" d="M270 48L270 60"/><text class="tm" x="270" y="40" text-anchor="middle">60 min</text><text class="tm" x="270" y="78" text-anchor="middle">1 h</text><text class="tm" x="150" y="100" text-anchor="middle">godzina ma 60 minut</text></svg>`,
          przyklad: "$2$ h $45$ min $= 2{,}75$ h. A $1{,}5$ h $= 1$ h $30$ min. Dalej: $20$ min to $\\frac{20}{60} = \\frac{1}{3}$ h, więc w $20$ min z prędkością $60$ km/h pokonamy $60 \\cdot \\frac{1}{3} = 20$ km.",
          uwaga: "$1{,}25$ h to $1$ h $15$ min, a nie $1$ h $25$ min. Część po przecinku mnożymy przez $60$.",
        },
        {
          nazwa: "Godzina wyjazdu i przyjazdu",
          slownie: "Gdy znasz godzinę wyjazdu i czas jazdy, dodajesz je do siebie. Dodaj najpierw całe godziny, potem minuty. Gdy wyjdzie $60$ minut albo więcej, zamień każde $60$ minut na $1$ godzinę.",
          tex: "\\begin{array}{l}8{:}15+1\\text{ h }30\\text{ min}\\\\ =9{:}45\\end{array}",
          przyklad: "Wyjazd o $8{:}15$, jazda $1$ h $30$ min: $8{:}15 + 1$ h $= 9{:}15$, a potem $+30$ min daje $9{:}45$. Wyjazd o $10{:}50$, jazda $1$ h $30$ min: $10{:}50 + 1$ h $= 11{:}50$. Dodajemy $30$ min: $50 + 30 = 80$ min, czyli $1$ h $20$ min, więc dojazd jest o $12{:}20$.",
          uwaga: "Po $11{:}50$ i dodaniu $30$ minut nie ma godziny $11{:}80$. Gdy minut jest więcej niż $59$, dodaj godzinę i zostaw resztę.",
        },
        {
          nazwa: "Prędkość średnia",
          slownie: "Gdy podróż ma kilka części, dodajemy wszystkie drogi i wszystkie czasy. Potem całą drogę dzielimy przez cały czas.",
          tex: "v_{\\text{śr}}=\\frac{\\text{cała droga}}{\\text{cały czas}}",
          przyklad: "Najpierw $60$ km w $1$ h, potem $90$ km w $2$ h. Razem $150$ km w $3$ h, więc $v_{\\text{śr}} = 150 : 3 = 50$ km/h.",
          uwaga: "Prędkość średnia to nie średnia z prędkości. Tu byłoby $(60 + 45) : 2 = 52{,}5$ km/h, a to zły wynik, bo czasy są różne.",
        },
        {
          nazwa: "Wykres drogi w czasie",
          slownie: "Na wykresie drogi w czasie oś pozioma to czas $t$ (w godzinach), a oś pionowa to droga $s$ (w kilometrach). Gdy ktoś jedzie ze stałą prędkością, wykres jest prostą, która rośnie od zera. Im bardziej stroma prosta, tym większa prędkość.",
          wykres: { x: [0, 4], y: [0, 60], podzialkaX: 1, podzialkaY: 15, wysokosc: 190, osie: ["t", "s"], funkcje: [{ wzor: "15x", podpis: "s = 15t" }], punkty: [{ x: 1, y: 15, podpis: "15 km", gdzie: "prawo-dol" }, { x: 2, y: 30, podpis: "30 km", gdzie: "prawo-dol" }, { x: 3, y: 45, podpis: "45 km", gdzie: "prawo-dol" }] },
          przyklad: "Rowerzysta: po $1$ h przejechał $15$ km, po $2$ h $30$ km, po $3$ h $45$ km. Prędkość: $45 : 3 = 15$ km/h. W każdej godzinie przybywa $15$ km drogi.",
          uwaga: "Wykres pokazuje drogę, a nie prędkość. Prosta idąca w górę nie znaczy, że rowerzysta jedzie pod górę. Znaczy tylko, że z każdą godziną jest dalej od startu.",
        },
      ],
      jak: [
        "Zapisz, co jest dane ($v$, $s$ albo $t$) i czego szukasz.",
        "Sprawdź jednostki. Minuty zamień na godziny, jeśli prędkość jest w km/h.",
        "Wybierz wzór: $s = v \\cdot t$, $v = s : t$ albo $t = s : v$.",
        "Podstaw liczby, oblicz i zapisz wynik z jednostką. Czas w godzinach możesz zamienić na godziny i minuty.",
        "Gdy pytają o godzinę przyjazdu, dodaj czas jazdy do godziny wyjazdu: najpierw godziny, potem minuty.",
      ],
      zadania: [
        {
          nr: "23",
          tresc: "Samochód przejechał $180$ km w ciągu $3$ godzin. Jaka była jego średnia prędkość? **Wybierz właściwą odpowiedź.**",
          opcje: ["$540$ km/h", "$183$ km/h", "$60$ km/h", "$30$ km/h"],
          poprawna: 2,
        },
        {
          nr: "24",
          tresc: "Rowerzysta jedzie ze stałą prędkością $18$ km/h. Ile kilometrów przejedzie w ciągu $2{,}5$ godziny? **Wybierz właściwą odpowiedź.**",
          opcje: ["$20{,}5$ km", "$7{,}2$ km", "$36$ km", "$45$ km"],
          poprawna: 3,
        },
        {
          nr: "25",
          tresc: "Rowerzysta jedzie ze stałą prędkością $12$ km/h. Ile czasu potrzebuje na przejechanie $30$ km? **Wybierz właściwą odpowiedź.**",
          opcje: ["$2$ h $30$ min", "$2$ h $50$ min", "$2$ h $5$ min", "$360$ h"],
          poprawna: 0,
        },
        {
          nr: "26",
          tresc: "Biegaczka biegnie ze stałą prędkością $8$ km/h. Ile kilometrów pokona w ciągu $15$ minut? **Wybierz właściwą odpowiedź.**",
          opcje: ["$120$ km", "$2$ km", "$23$ km", "$4$ km"],
          poprawna: 1,
        },
        {
          nr: "27",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Pociąg jadący z prędkością $80$ km/h przejedzie w $30$ minut $40$ km.", litery: "PF", poprawna: 0 },
            { tekst: "Czas $2{,}5$ h to $2$ h $50$ min.", litery: "PF", poprawna: 1 },
            { tekst: "Uczeń, który przebiegł $50$ m w $10$ s, miał prędkość $5$ m/s.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "28",
          tresc: "Samochód jedzie ze stałą prędkością $60$ km/h. Ile minut potrzebuje na przejechanie $15$ km? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$ min", "$15$ min", "$25$ min", "$900$ min"],
          poprawna: 1,
        },
        {
          nr: "29",
          tresc: "Pociąg wyjechał ze stacji o $14{:}40$ i jechał $1$ godzinę $35$ minut. O której godzinie dojechał do celu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15{:}75$", "$16{:}15$", "$15{:}15$", "$16{:}05$"],
          poprawna: 1,
        },
        {
          nr: "30",
          tresc: "Wykres drogi w czasie jest prostą. Po $2$ godzinach rowerzysta był $30$ km od startu, a po $4$ godzinach $60$ km od startu. Jaka jest jego prędkość? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$ km/h", "$30$ km/h", "$60$ km/h", "$90$ km/h"],
          poprawna: 0,
        },
        {
          nr: "31",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Przy prędkości $40$ km/h w $3$ godziny przejedziemy $120$ km.", litery: "PF", poprawna: 0 },
            { tekst: "$20$ minut to $\\frac{1}{3}$ godziny.", litery: "PF", poprawna: 0 },
            { tekst: "Droga $45$ km przejechana w $30$ minut oznacza prędkość $45$ km/h.", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "32",
          punkty: 2,
          tresc: "Pani Ewa jedzie samochodem do miasta oddalonego o $135$ km. Jedzie ze średnią prędkością $90$ km/h i wyjeżdża o $8{:}15$. Ile trwa jazda? O której godzinie dojedzie? **Zapisz obliczenia.**",
          rozwiazanie: "Czas liczymy ze wzoru $t = s : v$: $t = 135 : 90 = 1{,}5$ h.\n\nTo $1$ h $30$ min.\n\nDo godziny wyjazdu dodajemy czas jazdy: $8{:}15 + 1$ h $= 9{:}15$, a potem jeszcze $30$ min daje $9{:}45$.\n\nOdpowiedź: Jazda trwa $1$ h $30$ min. Pani Ewa dojedzie o $9{:}45$.",
        },
        {
          nr: "33",
          punkty: 3,
          tresc: "Rowerzysta przez $2$ godziny jechał z prędkością $15$ km/h, a potem przez $1$ godzinę z prędkością $12$ km/h. Ile kilometrów przejechał w sumie? Jaka była jego średnia prędkość na całej trasie? **Zapisz obliczenia.**",
          rozwiazanie: "Pierwsza część drogi: $s_1 = 15 \\cdot 2 = 30$ km.\n\nDruga część drogi: $s_2 = 12 \\cdot 1 = 12$ km.\n\nCała droga: $30 + 12 = 42$ km. Cały czas: $2 + 1 = 3$ h.\n\nŚrednia prędkość: $42 : 3 = 14$ km/h.\n\nOdpowiedź: Rowerzysta przejechał $42$ km, a jego średnia prędkość to $14$ km/h.",
        },
        {
          nr: "34",
          punkty: 2,
          tresc: "Ola wyjechała na rowerze o $9{:}20$ i jechała ze stałą prędkością $18$ km/h. Do celu miała $27$ km. Ile trwała jazda? O której godzinie Ola dojechała? **Zapisz obliczenia.**",
          rozwiazanie: "Czas liczymy ze wzoru $t = s : v$: $t = 27 : 18 = 1{,}5$ h. To $1$ h $30$ min.\n\nDo godziny wyjazdu dodajemy czas jazdy: $9{:}20 + 1$ h $= 10{:}20$, a potem $+30$ min daje $10{:}50$.\n\nOdpowiedź: Jazda trwała $1$ h $30$ min. Ola dojechała o $10{:}50$.",
        },
        {
          nr: "35",
          punkty: 2,
          tresc: "Turysta idzie ze stałą prędkością $4$ km/h. Ile kilometrów przejdzie w ciągu $45$ minut? Ile minut potrzebuje, żeby przejść $6$ km? **Zapisz obliczenia.**",
          rozwiazanie: "Prędkość jest w km/h, więc zamieniamy minuty na godziny: $45$ min $= 0{,}75$ h.\n\nDroga: $s = 4 \\cdot 0{,}75 = 3$ km.\n\nCzas na $6$ km: $t = 6 : 4 = 1{,}5$ h. To $1$ h $30$ min, czyli $60 + 30 = 90$ min.\n\nOdpowiedź: W $45$ minut turysta przejdzie $3$ km. Sześć kilometrów będzie szedł $90$ minut.",
        },
      ],
      generatory: [
        {
          id: "droga-predkosc-czas",
          nazwa: "Droga, prędkość, czas",
          opis: "Oblicz drogę, prędkość albo czas (km/h albo m/s, czas w godzinach lub minutach).",
          generuj(r) {
            const POJ = [
              { kto: "Turysta", cz: "idzie", pok: "przeszedł", v: [4, 5], tmax: 4 },
              { kto: "Rowerzysta", cz: "jedzie", pok: "przejechał", v: [12, 15, 16, 18, 20, 24], tmax: 3 },
              { kto: "Autobus", cz: "jedzie", pok: "przejechał", v: [40, 45, 50, 60], tmax: 4 },
              { kto: "Samochód", cz: "jedzie", pok: "przejechał", v: [50, 60, 70, 80, 90, 100, 110, 120], tmax: 5 },
              { kto: "Pociąg", cz: "jedzie", pok: "przejechał", v: [80, 100, 120, 140, 160], tmax: 3 },
            ];
            const MS = [
              { kto: "Uczeń", cz: "biegnie", pok: "przebiegł", v: [3, 4, 5], t: [10, 15, 20] },   // uczeń nie utrzyma biegu przez minutę
              { kto: "Rowerzysta", cz: "jedzie", pok: "przejechał", v: [4, 5, 6, 8], t: [10, 15, 20, 30, 40, 60] },
            ];
            const rodzaj = r.pick(["s", "s", "v", "v", "t", "t", "smin", "ms-s", "ms-v", "ms-t"]);
            if (rodzaj.startsWith("ms")) {
              const p = r.pick(MS);
              const v = r.pick(p.v);
              const t = r.pick(p.t);
              const s = v * t;
              if (rodzaj === "ms-s") {
                return {
                  tresc: `${p.kto} ${p.cz} ze stałą prędkością $${v}$ m/s. Ile metrów pokona w ciągu $${t}$ sekund?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Droga w metrach" }],
                  odpowiedz: { w: s },
                  wynik: `$${s}$ m`,
                  rozwiazanie: [`Droga to prędkość razy czas: $s = v \\cdot t$.`, `$s = ${v} \\cdot ${t} = ${s}$ m.`],
                };
              }
              if (rodzaj === "ms-v") {
                return {
                  tresc: `${p.kto} ${p.pok} $${s}$ m w ciągu $${t}$ sekund ze stałą prędkością. Jaka była jego prędkość w m/s?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Prędkość w m/s" }],
                  odpowiedz: { w: v },
                  wynik: `$${v}$ m/s`,
                  rozwiazanie: [`Prędkość to droga podzielona przez czas: $v = s : t$.`, `$v = ${s} : ${t} = ${v}$ m/s.`],
                };
              }
              return {
                tresc: `${p.kto} ${p.cz} ze stałą prędkością $${v}$ m/s. Ile sekund zajmie mu pokonanie $${s}$ m?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Czas w sekundach" }],
                odpowiedz: { w: t },
                wynik: `$${t}$ s`,
                rozwiazanie: [`Czas to droga podzielona przez prędkość: $t = s : v$.`, `$t = ${s} : ${v} = ${t}$ s.`],
              };
            }
            const p = r.pick(POJ);
            const v = r.pick(p.v);
            if (rodzaj === "smin") {
              let t, s, tq;
              do {
                t = r.pick([15, 20, 30, 40, 45, 12]);
                tq = q(t, 60);
                s = tq.mul(v);
              } while (s.d > 2);
              return {
                tresc: `${p.kto} ${p.cz} ze stałą prędkością $${v}$ km/h. Ile kilometrów pokona w ciągu $${t}$ minut?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Droga w km" }],
                odpowiedz: { w: s },
                wynik: `$${zap(s)}$ km`,
                rozwiazanie: [
                  `Prędkość jest w km/h, więc zamieniamy minuty na godziny: $${t}$ min $= \\frac{${t}}{60}$ h $= ${tq.tex()}$ h.`,
                  `Droga to prędkość razy czas: $s = ${v} \\cdot ${tq.tex()} = ${zap(s)}$ km.`,
                ],
              };
            }
            const t = q(r.int(2, p.tmax * 2), 2);
            const s = t.mul(v);
            if (rodzaj === "s") {
              return {
                tresc: `${p.kto} ${p.cz} ze stałą prędkością $${v}$ km/h. Ile kilometrów pokona w ciągu ${hg(t)}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Droga w km" }],
                odpowiedz: { w: s },
                wynik: `$${zap(s)}$ km`,
                rozwiazanie: [`Droga to prędkość razy czas: $s = v \\cdot t$.`, `$s = ${v} \\cdot ${zap(t)} = ${zap(s)}$ km.`],
              };
            }
            if (rodzaj === "v") {
              return {
                tresc: `${p.kto} ${p.pok} $${zap(s)}$ km w ${hs(t)} ze stałą prędkością. Jaka była jego prędkość w km/h?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Prędkość w km/h" }],
                odpowiedz: { w: v },
                wynik: `$${v}$ km/h`,
                rozwiazanie: [`Prędkość to droga podzielona przez czas: $v = s : t$.`, `$v = ${zap(s)} : ${zap(t)} = ${v}$ km/h.`],
              };
            }
            const kr = [`Czas to droga podzielona przez prędkość: $t = s : v$.`, `$t = ${zap(s)} : ${v} = ${zap(t)}$ h.`];
            if (t.d !== 1) kr.push(`$${zap(t)}$ h to ${hmin(t)}.`);
            return {
              tresc: `${p.kto} ${p.cz} ze stałą prędkością $${v}$ km/h. Ile godzin zajmie mu pokonanie $${zap(s)}$ km?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Czas w godzinach" }],
              odpowiedz: { w: t },
              wynik: `$${zap(t)}$ h`,
              rozwiazanie: kr,
            };
          },
        },
        {
          id: "predkosc-srednia",
          nazwa: "Prędkość średnia",
          opis: "Podróż w dwóch częściach: policz całą drogę, cały czas i średnią prędkość.",
          generuj(r) {
            const POJ = [
              { kto: "Rowerzysta", v: [12, 15, 18, 20, 24], pok: "przejechał" },
              { kto: "Autobus", v: [40, 50, 60], pok: "przejechał" },
              { kto: "Samochód", v: [50, 60, 80, 90, 100], pok: "przejechał" },
            ];
            const p = r.pick(POJ);
            let v1, v2, t1, t2, sr;
            do {
              v1 = r.pick(p.v);
              v2 = r.pick(p.v);
              t1 = r.int(1, 3);
              t2 = r.int(1, 3);
              sr = q(v1 * t1 + v2 * t2, t1 + t2);
            } while (v1 === v2 || sr.d > 2);
            const s1 = v1 * t1, s2 = v2 * t2, S = s1 + s2, T = t1 + t2;
            const tresc = r.chance(0.5)
              ? `${p.kto} jechał przez $${t1}$ ${mn(t1, "godzinę", "godziny", "godzin")} z prędkością $${v1}$ km/h, a potem przez $${t2}$ ${mn(t2, "godzinę", "godziny", "godzin")} z prędkością $${v2}$ km/h. Jaka była jego średnia prędkość na całej trasie?`
              : `${p.kto} ${p.pok} najpierw $${s1}$ km w $${t1}$ ${mn(t1, "godzinę", "godziny", "godzin")}, a potem $${s2}$ km w $${t2}$ ${mn(t2, "godzinę", "godziny", "godzin")}. Jaka była jego średnia prędkość na całej trasie?`;
            return {
              tresc,
              pola: [{ id: "w", typ: "liczba", etykieta: "Średnia prędkość w km/h" }],
              odpowiedz: { w: sr },
              wynik: `$${zap(sr)}$ km/h`,
              rozwiazanie: [
                `Cała droga: $${s1} + ${s2} = ${S}$ km.`,
                `Cały czas: $${t1} + ${t2} = ${T}$ h.`,
                `Średnia prędkość to cała droga podzielona przez cały czas: $${S} : ${T} = ${zap(sr)}$ km/h.`,
              ],
            };
          },
        },
        {
          id: "czas-w-minutach",
          nazwa: "Czas jazdy w minutach",
          opis: "Oblicz, ile minut trwa pokonanie krótkiej drogi, gdy prędkość jest w km/h (czas to część godziny).",
          generuj(r) {
            const POJ = [
              { kto: "Turysta", cz: "idzie", v: [4, 5, 6] },
              { kto: "Rowerzysta", cz: "jedzie", v: [12, 15, 18, 20, 24] },
              { kto: "Autobus", cz: "jedzie", v: [40, 45, 60] },
              { kto: "Samochód", cz: "jedzie", v: [60, 90, 120] },
              { kto: "Pociąg", cz: "jedzie", v: [60, 90, 120, 150] },
            ];
            const p = r.pick(POJ);
            let v, t;
            do {
              v = r.pick(p.v);
              t = r.pick([10, 12, 15, 20, 30, 40, 45]);
            } while ((v * t) % 60 !== 0);
            const s = (v * t) / 60;
            const u = q(s, v);
            return {
              tresc: `${p.kto} ${p.cz} ze stałą prędkością $${v}$ km/h. Ile minut potrzebuje na pokonanie $${s}$ km?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Czas w minutach" }],
              odpowiedz: { w: t },
              wynik: `$${t}$ min`,
              rozwiazanie: [
                `Czas to droga podzielona przez prędkość: $t = ${s} : ${v} = ${u.tex()}$ h.`,
                `Zamieniamy godziny na minuty (mnożymy przez $60$): $${u.tex()} \\cdot 60 = ${t}$ min.`,
              ],
            };
          },
        },
        {
          id: "godzina-przyjazdu",
          nazwa: "O której dojedzie",
          opis: "Znajdź godzinę przyjazdu: oblicz czas jazdy ze wzoru $t = s : v$ i dodaj go do godziny wyjazdu.",
          generuj(r) {
            const POJ = [
              { kto: "Rowerzysta", cz: "jedzie", pok: "wyjechał", v: [12, 15, 18, 20, 24] },
              { kto: "Autobus", cz: "jedzie", pok: "wyjechał", v: [40, 50, 60] },
              { kto: "Samochód", cz: "jedzie", pok: "wyjechał", v: [60, 80, 90, 100, 120] },
              { kto: "Pociąg", cz: "jedzie", pok: "wyjechał", v: [80, 100, 120, 150] },
            ];
            const p = r.pick(POJ);
            let v, d;
            do {
              v = r.pick(p.v);
              d = r.pick([30, 45, 60, 75, 90, 105, 120, 150]);
            } while ((v * d) % 60 !== 0 || (v * d) / 60 < 6);
            const s = (v * d) / 60;
            const h0 = r.int(7, 16), m0 = r.pick([0, 10, 15, 20, 30, 40, 45, 50]);
            const tot = h0 * 60 + m0 + d;
            const h1 = Math.floor(tot / 60), m1 = tot % 60;
            const zeg = (h, m) => `${h}{:}${String(m).padStart(2, "0")}`;
            const H = Math.floor(d / 60), M = d % 60;
            const czas = H ? `$${H}$ h${M ? ` $${M}$ min` : ""}` : `$${M}$ min`;
            return {
              tresc: `${p.kto} ${p.pok} o $${zeg(h0, m0)}$ i ${p.cz} ze stałą prędkością $${v}$ km/h. Do celu ma $${s}$ km. O której godzinie dojedzie? Wpisz godzinę i minuty.`,
              pola: [
                { id: "g", typ: "liczba", etykieta: "Godzina" },
                { id: "m", typ: "liczba", etykieta: "Minuty" },
              ],
              odpowiedz: { g: h1, m: m1 },
              wynik: `$${zeg(h1, m1)}$`,
              rozwiazanie: [
                `Czas jazdy: $t = ${s} : ${v} = ${zap(q(d, 60))}$ h, czyli ${czas}.`,
                `Dodajemy czas jazdy do godziny wyjazdu: $${zeg(h0, m0)}$ + ${czas} = $${zeg(h1, m1)}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "wzory",
      nazwa: "Korzystanie ze wzorów",
      sciaga: [
        {
          nazwa: "Wzór i podstawianie",
          slownie: "Wzór to zapis, w którym litery oznaczają liczby. Żeby go użyć, wstawiamy liczby w miejsce liter i liczymy zgodnie z kolejnością działań.",
          tex: "P=a\\cdot b",
          litery: "$P$ – pole prostokąta, $a$ i $b$ – długości jego boków.",
          przyklad: "Prostokąt ma boki $8$ cm i $5$ cm. Wstawiamy $a = 8$ i $b = 5$: $P = 8 \\cdot 5 = 40$ cm$^2$.",
          uwaga: "Zapis $2a$ oznacza $2 \\cdot a$. Dla $a = 5$ mamy $2a = 2 \\cdot 5 = 10$, a nie $25$.",
        },
        {
          nazwa: "Wzory z geometrii",
          slownie: "Znasz już wzory na obwód i pole figur oraz objętość prostopadłościanu. Wstawiaj do nich liczby w tych samych jednostkach.",
          tex: "Ob=2a+2b\\qquad P=\\frac{a\\cdot h}{2}\\qquad V=a\\cdot b\\cdot c\\qquad P=\\frac{(a+b)\\cdot h}{2}",
          litery: "Obwód prostokąta; pole trójkąta (podstawa $a$ i wysokość $h$); objętość prostopadłościanu; pole trapezu (podstawy $a$, $b$).",
          rysunek: `<svg viewBox="0 0 300 140"><path class="l" d="M40 104L160 104L76 32Z"/><path class="p" d="M76 32L76 104"/><path class="l" d="M76 96H84V104"/><text class="t" x="100" y="124" text-anchor="middle">a = 10 cm</text><text class="ta" x="82" y="70" text-anchor="start">h</text><text class="t" x="190" y="52" text-anchor="start">h = 6 cm</text><text class="t" x="190" y="72" text-anchor="start">P = 10 · 6 : 2</text><text class="ta" x="190" y="92" text-anchor="start">P = 30 cm²</text></svg>`,
          przyklad: "Trójkąt: $a = 10$ cm, $h = 6$ cm, więc $P = 10 \\cdot 6 : 2 = 30$ cm$^2$. Prostopadłościan $3 \\times 4 \\times 5$ cm: $V = 3 \\cdot 4 \\cdot 5 = 60$ cm$^3$.",
          uwaga: "W trójkącie $h$ to wysokość poprowadzona do podstawy $a$, a nie jego bok.",
        },
        {
          nazwa: "Wzór z nawiasem i kreską ułamkową",
          slownie: "Gdy we wzorze jest nawias, najpierw liczymy to, co jest w nawiasie. Kreska ułamkowa oznacza dzielenie: licznik dzielimy przez mianownik.",
          tex: "P=\\frac{(a+b)\\cdot h}{2}",
          litery: "$P$ – pole trapezu, $a$ i $b$ – jego podstawy, $h$ – wysokość.",
          przyklad: "Dla $a = 7$ cm, $b = 11$ cm i $h = 6$ cm: najpierw nawias $7 + 11 = 18$, potem $18 \\cdot 6 = 108$, na końcu $108 : 2 = 54$ cm$^2$.",
          uwaga: "Nie pomijaj nawiasu. $(7 + 11) \\cdot 6 = 108$, ale $7 + 11 \\cdot 6 = 73$, bo mnożenie robimy przed dodawaniem.",
        },
        {
          nazwa: "Wzory z życia",
          slownie: "Wzory opisują też zwykłe sytuacje: cenę zakupów albo koszt wypożyczenia. Litera oznacza liczbę, która może być różna w różnych sytuacjach.",
          tex: "K=n\\cdot c\\qquad K=20+3n",
          litery: "$K$ – koszt, $n$ – liczba sztuk albo godzin, $c$ – cena jednej sztuki.",
          przyklad: "Wypożyczenie roweru: $20$ zł opłaty i $3$ zł za każdą godzinę, więc $K = 20 + 3n$. Dla $n = 4$ godzin: $K = 20 + 3 \\cdot 4 = 20 + 12 = 32$ zł.",
          uwaga: "Najpierw mnożymy, potem dodajemy: $20 + 3 \\cdot 4 = 32$. Nie liczymy $23 \\cdot 4$.",
        },
        {
          nazwa: "Wzór dla kilku liczb – tabela",
          slownie: "Ten sam wzór możemy policzyć dla kilku liczb po kolei i wpisać wyniki do tabeli. Wtedy widać, jak wynik się zmienia.",
          tex: "K=20+3n",
          przyklad: "Dla $n = 1$: $K = 20 + 3 \\cdot 1 = 23$. Dla $n = 2$: $K = 26$. Dla $n = 3$: $K = 29$. Dla $n = 4$: $K = 32$ zł. Przy każdej dodatkowej godzinie koszt rośnie o $3$ zł.",
          uwaga: "Koszt nie rośnie tyle razy, ile godzin. Dla $n = 4$ koszt to $32$ zł, a nie $4 \\cdot 23 = 92$ zł, bo opłata $20$ zł jest tylko raz.",
        },
        {
          nazwa: "Szukanie litery we wzorze",
          slownie: "Gdy znasz wynik wzoru, a nie znasz jednej liczby, wstaw znane liczby i rozwiąż równanie, tak jak w rozdziale o równaniach.",
          tex: "P=a\\cdot b\\qquad 48=6\\cdot b",
          przyklad: "Pole $48$ cm$^2$ i bok $a = 6$ cm: $48 = 6 \\cdot b$, więc $b = 48 : 6 = 8$ cm. Dalej: $K = 20 + 3n$ i $K = 41$ zł: $20 + 3n = 41$, $3n = 21$, $n = 7$.",
          uwaga: "Sprawdź wynik: wstaw go do wzoru. Dla $b = 8$ mamy $6 \\cdot 8 = 48$, czyli się zgadza.",
        },
      ],
      jak: [
        "Zapisz wzór i sprawdź, co oznacza każda litera.",
        "Wstaw liczby zamiast liter. Pamiętaj o tych samych jednostkach.",
        "Policz zgodnie z kolejnością działań: najpierw mnożenie i dzielenie, potem dodawanie i odejmowanie.",
        "Gdy szukasz litery, zapisz równanie i rozwiąż je. Na końcu sprawdź wynik we wzorze.",
      ],
      zadania: [
        {
          nr: "36",
          tresc: "Pole trójkąta wyraża wzór $P = \\frac{a \\cdot h}{2}$. Ile wynosi pole trójkąta o podstawie $a = 14$ cm i wysokości $h = 6$ cm? **Wybierz właściwą odpowiedź.**",
          opcje: ["$84$ cm$^2$", "$17$ cm$^2$", "$20$ cm$^2$", "$42$ cm$^2$"],
          poprawna: 3,
        },
        {
          nr: "37",
          tresc: "Koszt wypożyczenia roweru wyraża wzór $K = 12 + 4n$ (w złotych), gdzie $n$ to liczba godzin. Ile złotych kosztuje wypożyczenie na $3$ godziny? **Wybierz właściwą odpowiedź.**",
          opcje: ["$24$ zł", "$16$ zł", "$48$ zł", "$36$ zł"],
          poprawna: 0,
        },
        {
          nr: "38",
          tresc: "Obwód prostokąta wyraża wzór $Ob = 2a + 2b$. Obwód prostokąta to $30$ cm, a jeden bok ma $a = 9$ cm. Ile centymetrów ma drugi bok $b$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$21$ cm", "$6$ cm", "$12$ cm", "$3$ cm"],
          poprawna: 1,
        },
        {
          nr: "39",
          tresc: "Objętość prostopadłościanu wyraża wzór $V = a \\cdot b \\cdot c$. Prostopadłościan ma objętość $120$ cm$^3$ oraz krawędzie $a = 4$ cm i $b = 5$ cm. Ile centymetrów ma krawędź $c$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$ cm", "$111$ cm", "$6$ cm", "$480$ cm"],
          poprawna: 2,
        },
        {
          nr: "40",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Dla $a = 3$ wyrażenie $2a + 5$ ma wartość $11$.", litery: "PF", poprawna: 0 },
            { tekst: "Jeśli $K = 15 + 2n$ i $n = 5$, to $K = 35$.", litery: "PF", poprawna: 1 },
            { tekst: "Z wzoru $P = a \\cdot b$ dla $P = 35$ i $a = 5$ wynika, że $b = 7$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "41",
          tresc: "Prędkość liczymy ze wzoru $v = \\frac{s}{t}$. Ile wynosi $v$, gdy $s = 96$ km i $t = 4$ h? **Wybierz właściwą odpowiedź.**",
          opcje: ["$384$ km/h", "$100$ km/h", "$24$ km/h", "$92$ km/h"],
          poprawna: 2,
        },
        {
          nr: "42",
          tresc: "Pole trapezu wyraża wzór $P = \\frac{(a + b) \\cdot h}{2}$. Podstawy trapezu mają $a = 6$ cm i $b = 10$ cm, a wysokość $h = 5$ cm. Ile wynosi pole tego trapezu? **Wybierz właściwą odpowiedź.**",
          opcje: ["$31$ cm$^2$", "$80$ cm$^2$", "$40$ cm$^2$", "$16$ cm$^2$"],
          poprawna: 2,
        },
        {
          nr: "43",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Jeśli $W = 3a - 2$ i $a = 4$, to $W = 10$.", litery: "PF", poprawna: 0 },
            { tekst: "Jeśli $K = 20 + 3n$ i $n = 4$, to $K = 92$.", litery: "PF", poprawna: 1 },
            { tekst: "Jeśli $V = a \\cdot b \\cdot c$ oraz $a = 2$, $b = 3$, $c = 5$, to $V = 10$.", litery: "PF", poprawna: 1 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "44",
          punkty: 2,
          tresc: "Koszt wynajęcia sali opisuje wzór $K = 25 + 4n$ (w złotych), gdzie $n$ to liczba godzin. Ile kosztuje wynajęcie sali na $5$ godzin? Na ile godzin można wynająć salę za $65$ zł? **Zapisz obliczenia.**",
          rozwiazanie: "Dla $n = 5$: $K = 25 + 4 \\cdot 5 = 25 + 20 = 45$ zł.\n\nDla $K = 65$ zapisujemy równanie: $25 + 4n = 65$.\n\nOdejmujemy $25$: $4n = 65 - 25 = 40$. Dzielimy przez $4$: $n = 40 : 4 = 10$.\n\nSprawdzenie: $25 + 4 \\cdot 10 = 65$.\n\nOdpowiedź: Na $5$ godzin sala kosztuje $45$ zł. Za $65$ zł można ją wynająć na $10$ godzin.",
        },
        {
          nr: "45",
          punkty: 2,
          tresc: "Pole trapezu wyraża wzór $P = \\frac{(a + b) \\cdot h}{2}$. Trapez ma pole $54$ cm$^2$ oraz podstawy $a = 7$ cm i $b = 11$ cm. Jaką wysokość ma ten trapez? **Zapisz obliczenia.**",
          rozwiazanie: "Wstawiamy dane do wzoru: $54 = \\frac{(7 + 11) \\cdot h}{2}$.\n\nSumujemy podstawy: $7 + 11 = 18$, więc $54 = \\frac{18 \\cdot h}{2}$, czyli $54 = 9 \\cdot h$.\n\nDzielimy przez $9$: $h = 54 : 9 = 6$ cm.\n\nSprawdzenie: $\\frac{18 \\cdot 6}{2} = 54$.\n\nOdpowiedź: Wysokość trapezu to $6$ cm.",
        },
        {
          nr: "46",
          punkty: 2,
          tresc: "Koszt wypożyczenia roweru wyraża wzór $K = 20 + 3n$ (w złotych), gdzie $n$ to liczba godzin. Oblicz koszt dla $n = 1$, $n = 2$ i $n = 3$. O ile złotych rośnie koszt przy każdej dodatkowej godzinie? **Zapisz obliczenia.**",
          rozwiazanie: "Dla $n = 1$: $K = 20 + 3 \\cdot 1 = 23$ zł.\n\nDla $n = 2$: $K = 20 + 3 \\cdot 2 = 26$ zł.\n\nDla $n = 3$: $K = 20 + 3 \\cdot 3 = 29$ zł.\n\nKażda kolejna godzina zwiększa koszt o $26 - 23 = 3$ zł (i o $29 - 26 = 3$ zł).\n\nOdpowiedź: Koszty to $23$ zł, $26$ zł i $29$ zł. Koszt rośnie o $3$ zł przy każdej dodatkowej godzinie.",
        },
        {
          nr: "47",
          punkty: 3,
          tresc: "Obwód prostokąta wyraża wzór $Ob = 2a + 2b$. Obwód prostokąta wynosi $40$ cm, a jeden bok ma $a = 7$ cm. Ile centymetrów ma drugi bok $b$? Jakie jest pole tego prostokąta? **Zapisz obliczenia.**",
          rozwiazanie: "Wstawiamy dane do wzoru: $40 = 2 \\cdot 7 + 2b$, czyli $40 = 14 + 2b$.\n\nOdejmujemy $14$: $2b = 40 - 14 = 26$. Dzielimy przez $2$: $b = 13$ cm.\n\nPole liczymy ze wzoru $P = a \\cdot b$: $P = 7 \\cdot 13 = 91$ cm$^2$.\n\nSprawdzenie obwodu: $2 \\cdot 7 + 2 \\cdot 13 = 14 + 26 = 40$.\n\nOdpowiedź: Drugi bok ma $13$ cm, a pole prostokąta to $91$ cm$^2$.",
        },
      ],
      generatory: [
        {
          id: "podstaw-do-wzoru",
          nazwa: "Podstaw do wzoru",
          opis: "Wstaw liczby do wzoru na pole, obwód, objętość albo koszt i oblicz wynik.",
          generuj(r) {
            const typ = r.int(0, 6);
            if (typ === 0) {
              const a = r.int(3, 15), b = r.int(3, 15), P = a * b;
              return {
                tresc: `Pole prostokąta liczymy ze wzoru $P = a \\cdot b$. Oblicz pole prostokąta o bokach $a = ${a}$ cm i $b = ${b}$ cm.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pole w cm$^2$" }],
                odpowiedz: { w: P },
                wynik: `$${P}$ cm$^2$`,
                rozwiazanie: [`Wstawiamy liczby do wzoru: $P = ${a} \\cdot ${b}$.`, `$P = ${P}$ cm$^2$.`],
              };
            }
            if (typ === 1) {
              const a = r.int(3, 20), b = r.int(3, 20), O = 2 * a + 2 * b;
              return {
                tresc: `Obwód prostokąta liczymy ze wzoru $Ob = 2a + 2b$. Oblicz obwód prostokąta o bokach $a = ${a}$ cm i $b = ${b}$ cm.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Obwód w cm" }],
                odpowiedz: { w: O },
                wynik: `$${O}$ cm`,
                rozwiazanie: [`Wstawiamy liczby do wzoru: $Ob = 2 \\cdot ${a} + 2 \\cdot ${b}$.`, `Najpierw mnożymy: $Ob = ${2 * a} + ${2 * b} = ${O}$ cm.`],
              };
            }
            if (typ === 2) {
              let a, h;
              do { a = r.int(4, 20); h = r.int(3, 14); } while ((a * h) % 2 !== 0);
              const P = (a * h) / 2;
              return {
                tresc: `Pole trójkąta liczymy ze wzoru $P = \\frac{a \\cdot h}{2}$. Oblicz pole trójkąta o podstawie $a = ${a}$ cm i wysokości $h = ${h}$ cm.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pole w cm$^2$" }],
                odpowiedz: { w: P },
                wynik: `$${P}$ cm$^2$`,
                rozwiazanie: [`Wstawiamy liczby do wzoru: $P = \\frac{${a} \\cdot ${h}}{2}$.`, `Mnożymy i dzielimy przez $2$: $P = ${a * h} : 2 = ${P}$ cm$^2$.`],
              };
            }
            if (typ === 3) {
              const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), V = a * b * c;
              return {
                tresc: `Objętość prostopadłościanu liczymy ze wzoru $V = a \\cdot b \\cdot c$. Oblicz objętość prostopadłościanu o krawędziach $a = ${a}$ cm, $b = ${b}$ cm i $c = ${c}$ cm.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Objętość w cm$^3$" }],
                odpowiedz: { w: V },
                wynik: `$${V}$ cm$^3$`,
                rozwiazanie: [`Wstawiamy liczby do wzoru: $V = ${a} \\cdot ${b} \\cdot ${c}$.`, `$V = ${a * b} \\cdot ${c} = ${V}$ cm$^3$.`],
              };
            }
            if (typ === 4) {
              let a, b, h;
              do { a = r.int(3, 12); b = r.int(3, 12); h = r.int(2, 10); } while (((a + b) * h) % 2 !== 0);
              const P = ((a + b) * h) / 2;
              return {
                tresc: `Pole trapezu liczymy ze wzoru $P = \\frac{(a + b) \\cdot h}{2}$. Oblicz pole trapezu o podstawach $a = ${a}$ cm i $b = ${b}$ cm oraz wysokości $h = ${h}$ cm.`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Pole w cm$^2$" }],
                odpowiedz: { w: P },
                wynik: `$${P}$ cm$^2$`,
                rozwiazanie: [`Wstawiamy liczby do wzoru: $P = \\frac{(${a} + ${b}) \\cdot ${h}}{2}$.`, `Najpierw nawias: $${a} + ${b} = ${a + b}$.`, `$P = ${a + b} \\cdot ${h} : 2 = ${P}$ cm$^2$.`],
              };
            }
            if (typ === 6) {
              const x = r.int(2, 8), y = r.int(2, 6), a = r.int(1, 6), b = r.int(1, 6), K = x * a + y * b;
              return {
                tresc: `Koszt zakupów wyraża wzór $K = ${x}a + ${y}b$ (w złotych), gdzie $a$ to liczba zeszytów po $${x}$ zł, a $b$ to liczba długopisów po $${y}$ zł. Ile złotych kosztuje $${a}$ ${mn(a, "zeszyt", "zeszyty", "zeszytów")} i $${b}$ ${mn(b, "długopis", "długopisy", "długopisów")}?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Koszt w złotych" }],
                odpowiedz: { w: K },
                wynik: `$${K}$ zł`,
                rozwiazanie: [`Wstawiamy $a = ${a}$ i $b = ${b}$: $K = ${x} \\cdot ${a} + ${y} \\cdot ${b}$.`, `Najpierw mnożymy: $K = ${x * a} + ${y * b} = ${K}$ zł.`],
              };
            }
            const c = r.pick([10, 15, 20, 25, 30]), p = r.int(2, 8), n = r.int(2, 8), K = c + p * n;
            return {
              tresc: `Koszt wypożyczenia roweru wyraża wzór $K = ${c} + ${p}n$ (w złotych), gdzie $n$ to liczba godzin. Ile złotych kosztuje wypożyczenie na $${n}$ ${mn(n, "godzinę", "godziny", "godzin")}?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Koszt w złotych" }],
              odpowiedz: { w: K },
              wynik: `$${K}$ zł`,
              rozwiazanie: [`Wstawiamy $n = ${n}$: $K = ${c} + ${p} \\cdot ${n}$.`, `Najpierw mnożymy: $K = ${c} + ${p * n} = ${K}$ zł.`],
            };
          },
        },
        {
          id: "szukana-litera",
          nazwa: "Szukana litera",
          opis: "Znajdź brakującą wielkość ze wzoru (bok, wysokość, krawędź albo liczbę godzin), gdy znasz wynik.",
          generuj(r) {
            const typ = r.int(0, 5);
            if (typ === 0) {
              const a = r.int(3, 14), b = r.int(3, 14), P = a * b;
              return {
                tresc: `Pole prostokąta wyraża wzór $P = a \\cdot b$. Pole prostokąta wynosi $${P}$ cm$^2$, a jeden bok ma $a = ${a}$ cm. Ile centymetrów ma drugi bok $b$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Bok b w cm" }],
                odpowiedz: { w: b },
                wynik: `$${b}$ cm`,
                rozwiazanie: [`Wstawiamy dane do wzoru: $${P} = ${a} \\cdot b$.`, `Dzielimy przez $${a}$: $b = ${P} : ${a} = ${b}$ cm.`],
              };
            }
            if (typ === 1) {
              const a = r.int(3, 15), b = r.int(3, 15), O = 2 * a + 2 * b;
              return {
                tresc: `Obwód prostokąta wyraża wzór $Ob = 2a + 2b$. Obwód wynosi $${O}$ cm, a jeden bok ma $a = ${a}$ cm. Ile centymetrów ma drugi bok $b$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Bok b w cm" }],
                odpowiedz: { w: b },
                wynik: `$${b}$ cm`,
                rozwiazanie: [`Wstawiamy dane: $${O} = 2 \\cdot ${a} + 2b$, czyli $${O} = ${2 * a} + 2b$.`, `Odejmujemy $${2 * a}$: $2b = ${O} - ${2 * a} = ${2 * b}$.`, `Dzielimy przez $2$: $b = ${b}$ cm.`],
              };
            }
            if (typ === 2) {
              const a = r.int(2, 9), b = r.int(2, 9), c = r.int(2, 9), V = a * b * c;
              return {
                tresc: `Objętość prostopadłościanu wyraża wzór $V = a \\cdot b \\cdot c$. Objętość wynosi $${V}$ cm$^3$, a krawędzie mają $a = ${a}$ cm i $b = ${b}$ cm. Ile centymetrów ma krawędź $c$?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Krawędź c w cm" }],
                odpowiedz: { w: c },
                wynik: `$${c}$ cm`,
                rozwiazanie: [`Wstawiamy dane: $${V} = ${a} \\cdot ${b} \\cdot c$, czyli $${V} = ${a * b} \\cdot c$.`, `Dzielimy przez $${a * b}$: $c = ${V} : ${a * b} = ${c}$ cm.`],
              };
            }
            if (typ === 3) {
              const c = r.pick([10, 15, 20, 25, 30]), p = r.int(2, 8), n = r.int(2, 9), K = c + p * n;
              return {
                tresc: `Koszt wypożyczenia roweru wyraża wzór $K = ${c} + ${p}n$ (w złotych), gdzie $n$ to liczba godzin. Na ile godzin można wypożyczyć rower za $${K}$ zł?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Liczba godzin" }],
                odpowiedz: { w: n },
                wynik: `$${n}$ ${mn(n, "godzina", "godziny", "godzin")}`,
                rozwiazanie: [`Zapisujemy równanie: $${c} + ${p}n = ${K}$.`, `Odejmujemy $${c}$: $${p}n = ${K} - ${c} = ${p * n}$.`, `Dzielimy przez $${p}$: $n = ${n}$.`],
              };
            }
            if (typ === 5) {
              let a, b, h;
              do { a = r.int(3, 12); b = r.int(3, 12); h = r.int(2, 10); } while (a === b || ((a + b) * h) % 2 !== 0);
              const P = ((a + b) * h) / 2;
              return {
                tresc: `Pole trapezu wyraża wzór $P = \\frac{(a + b) \\cdot h}{2}$. Trapez ma pole $${P}$ cm$^2$ oraz podstawy $a = ${a}$ cm i $b = ${b}$ cm. Jaką wysokość $h$ ma ten trapez?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Wysokość h w cm" }],
                odpowiedz: { w: h },
                wynik: `$${h}$ cm`,
                rozwiazanie: [`Wstawiamy dane: $${P} = \\frac{(${a} + ${b}) \\cdot h}{2}$, czyli $${P} = \\frac{${a + b} \\cdot h}{2}$.`, `Mnożymy przez $2$: $${2 * P} = ${a + b} \\cdot h$.`, `Dzielimy przez $${a + b}$: $h = ${2 * P} : ${a + b} = ${h}$ cm.`],
              };
            }
            let a, h;
            do { a = r.int(4, 16); h = r.int(2, 12); } while ((a * h) % 2 !== 0);
            const P = (a * h) / 2;
            return {
              tresc: `Pole trójkąta wyraża wzór $P = \\frac{a \\cdot h}{2}$. Trójkąt ma pole $${P}$ cm$^2$ i podstawę $a = ${a}$ cm. Jaką wysokość $h$ ma ten trójkąt?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Wysokość h w cm" }],
              odpowiedz: { w: h },
              wynik: `$${h}$ cm`,
              rozwiazanie: [`Wstawiamy dane: $${P} = \\frac{${a} \\cdot h}{2}$.`, `Mnożymy przez $2$: $${2 * P} = ${a} \\cdot h$.`, `Dzielimy przez $${a}$: $h = ${2 * P} : ${a} = ${h}$ cm.`],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------------------------------------
    {
      id: "plan-mapa-skala",
      nazwa: "Plan, mapa i skala",
      sciaga: [
        {
          nazwa: "Co oznacza skala",
          slownie: "Skala mówi, ile razy odległość w rzeczywistości (czyli w terenie, naprawdę) jest większa od odległości na planie albo mapie. Skala $1 : 1000$ oznacza, że $1$ cm na planie to $1000$ cm w rzeczywistości.",
          tex: "1:1000\\qquad 1\\text{ cm}\\to 1000\\text{ cm}=10\\text{ m}",
          rysunek: `<svg viewBox="0 0 300 156"><text class="tm" x="45" y="14" text-anchor="start">na planie (skala 1 : 500)</text><path class="l" d="M45 52L255 52"/><path class="a" d="M45 52L115 52"/><path class="l" d="M45 104L255 104"/><path class="a" d="M45 104L115 104"/><path class="l" d="M45 47L45 57"/><path class="l" d="M45 99L45 109"/><path class="p" d="M45 57L45 99"/><text class="tm" x="45" y="40" text-anchor="middle">0</text><text class="tm" x="45" y="124" text-anchor="middle">0</text><path class="l" d="M115 47L115 57"/><path class="l" d="M115 99L115 109"/><path class="p" d="M115 57L115 99"/><text class="ta" x="115" y="40" text-anchor="middle">1 cm</text><text class="ta" x="115" y="124" text-anchor="middle">5 m</text><path class="l" d="M185 47L185 57"/><path class="l" d="M185 99L185 109"/><path class="p" d="M185 57L185 99"/><text class="tm" x="185" y="40" text-anchor="middle">2 cm</text><text class="tm" x="185" y="124" text-anchor="middle">10 m</text><path class="l" d="M255 47L255 57"/><path class="l" d="M255 99L255 109"/><path class="p" d="M255 57L255 99"/><text class="tm" x="255" y="40" text-anchor="middle">3 cm</text><text class="tm" x="255" y="124" text-anchor="middle">15 m</text><text class="tm" x="45" y="146" text-anchor="start">w terenie</text><text class="tm" x="255" y="146" text-anchor="end">rysunek poglądowy</text></svg>`,
          przyklad: "W skali $1 : 500$ odcinek $1$ cm na planie to $500$ cm, czyli $5$ m w rzeczywistości. Odcinek $3$ cm to $3 \\cdot 500 = 1500$ cm $= 15$ m.",
          uwaga: "Pierwsza liczba dotyczy planu lub mapy, a druga rzeczywistości. Zapis $1 : 500$ czytamy „jeden do pięciuset”.",
        },
        {
          nazwa: "Skale z samymi zerami – w pamięci",
          slownie: "Przy skalach z samymi zerami wynik widać od razu. Z centymetrów na metry odcinasz dwa zera. Z centymetrów na kilometry odcinasz pięć zer.",
          tex: "\\begin{array}{ll}1:100 & 1\\text{ cm}=1\\text{ m}\\\\ 1:1000 & 1\\text{ cm}=10\\text{ m}\\\\ 1:10\\,000 & 1\\text{ cm}=100\\text{ m}\\\\ 1:100\\,000 & 1\\text{ cm}=1\\text{ km}\\end{array}",
          przyklad: "Skala $1 : 10\\,000$: $1$ cm to $10\\,000$ cm $= 100$ m, więc $3$ cm to $3 \\cdot 100 = 300$ m. Skala $1 : 100\\,000$: $1$ cm to $1$ km, więc $7$ cm to $7$ km.",
          uwaga: "Skala $1 : 50\\,000$ to nie $1$ km, tylko $500$ m na $1$ cm: $50\\,000$ cm $: 100 = 500$ m.",
        },
        {
          nazwa: "Z planu do rzeczywistości",
          slownie: "Mnożymy długość z planu przez drugą liczbę skali. Wynik jest w centymetrach, więc zamieniamy go na metry albo kilometry.",
          tex: "\\text{rzeczywista}=\\text{na planie}\\cdot k",
          litery: "Skala to $1 : k$.",
          przyklad: "Skala $1 : 50\\,000$, odcinek $4$ cm na mapie. Rzeczywista długość: $4 \\cdot 50\\,000 = 200\\,000$ cm $= 2000$ m $= 2$ km.",
          uwaga: "Nie zapomnij zamiany jednostek. Wynik $200\\,000$ cm to nie $200\\,000$ m.",
        },
        {
          nazwa: "Centymetry na metry i kilometry",
          slownie: "Żeby zamienić centymetry na metry, dzielimy przez $100$. Żeby zamienić centymetry na kilometry, dzielimy przez $100\\,000$.",
          tex: "100\\text{ cm}=1\\text{ m}\\qquad 100\\,000\\text{ cm}=1\\text{ km}",
          przyklad: "$350\\,000$ cm $: 100 = 3500$ m. Dalej $3500$ m to $3{,}5$ km. Można też od razu: $350\\,000 : 100\\,000 = 3{,}5$ km.",
          uwaga: "W kilometrze jest $100\\,000$ cm, a nie $1000$ cm. $1$ km to $1000$ m, a $1$ m to $100$ cm.",
        },
        {
          nazwa: "Z rzeczywistości na plan",
          slownie: "Zamień rzeczywistą długość na centymetry i podziel przez drugą liczbę skali. Plan jest mniejszy od rzeczywistości, więc wynik ma być mały.",
          tex: "\\text{na planie}=\\text{rzeczywista}:k",
          rysunek: `<svg viewBox="0 0 300 146"><rect class="w" x="50" y="28" width="120" height="90"/><rect class="l" x="50" y="28" width="120" height="90"/><text class="tm" x="110" y="77" text-anchor="middle">pokój</text><text class="ta" x="110" y="18" text-anchor="middle">8 cm</text><text class="ta" x="42" y="77" text-anchor="end">6 cm</text><text class="tm" x="110" y="138" text-anchor="middle">plan w skali 1 : 50</text><text class="tm" x="196" y="56" text-anchor="start">400 : 50 = 8 cm</text><text class="tm" x="196" y="78" text-anchor="start">300 : 50 = 6 cm</text></svg>`,
          przyklad: "Pokój ma $4$ m długości i $3$ m szerokości, skala planu to $1 : 50$. Zamieniamy: $4$ m $= 400$ cm i $3$ m $= 300$ cm. Na planie: $400 : 50 = 8$ cm i $300 : 50 = 6$ cm.",
          uwaga: "Dzielimy, a nie mnożymy. Na planie pokój nie może mieć $200$ m.",
        },
        {
          nazwa: "Jaka to skala",
          slownie: "Zamień obie długości na centymetry. Potem podziel długość rzeczywistą przez długość na planie. Wynik to druga liczba skali.",
          tex: "k=\\frac{\\text{rzeczywista}}{\\text{na planie}}",
          przyklad: "Odcinek $2$ cm na mapie to w terenie $1$ km. $1$ km $= 100\\,000$ cm, więc $k = 100\\,000 : 2 = 50\\,000$. Skala to $1 : 50\\,000$.",
          uwaga: "Obie długości muszą być w tych samych jednostkach przed dzieleniem. Nie dziel kilometrów przez centymetry.",
        },
        {
          nazwa: "Skala podana słowami: „1 cm – 50 m”",
          slownie: "Skalę można zapisać słowami. „$1$ cm – $50$ m” znaczy, że $1$ cm na planie to $50$ m w terenie. Żeby dostać zwykłą skalę $1 : k$, zamień długość z terenu na centymetry.",
          tex: "1\\text{ cm}-50\\text{ m}\\qquad\\Rightarrow\\qquad 1:5000",
          przyklad: "„$1$ cm – $50$ m”: $50$ m $= 5000$ cm, więc skala to $1 : 5000$. Odcinek $6$ cm na planie ma w terenie $6 \\cdot 50 = 300$ m. „$1$ cm – $2$ km”: $2$ km $= 200\\,000$ cm, czyli skala $1 : 200\\,000$.",
          uwaga: "„$1$ cm – $2$ km” to nie skala $1 : 2$. Najpierw zamień kilometry na centymetry: $2$ km $= 200\\,000$ cm.",
        },
        {
          nazwa: "Podziałka liniowa",
          slownie: "Podziałka liniowa to narysowany odcinek z podpisanymi odległościami w terenie. Policz, ile metrów odpowiada $1$ cm na podziałce. Potem zmierz odcinek na mapie i pomnóż jego długość w centymetrach przez tę liczbę.",
          rysunek: `<svg viewBox="0 0 300 156"><rect class="w2" x="10" y="10" width="280" height="84"/><rect class="l" x="10" y="10" width="280" height="84"/><path class="a" d="M50 62L150 62"/><circle class="k" cx="50" cy="62" r="4"/><circle class="k" cx="150" cy="62" r="4"/><path class="l" d="M50 34L150 34"/><path class="l" d="M50 29L50 39"/><path class="l" d="M150 29L150 39"/><text class="t" x="100" y="26" text-anchor="middle">5 cm</text><text class="tm" x="50" y="82" text-anchor="middle">szkoła</text><text class="tm" x="150" y="82" text-anchor="middle">park</text><text class="ta" x="224" y="66" text-anchor="middle">5 cm = 250 m</text><text class="tm" x="10" y="128" text-anchor="start">podziałka</text><path class="l" d="M76 124L156 124"/><path class="a" d="M76 124L116 124"/><path class="l" d="M76 119L76 129"/><text class="tm" x="76" y="144" text-anchor="middle">0</text><path class="l" d="M116 119L116 129"/><text class="tm" x="116" y="144" text-anchor="middle">100 m</text><path class="l" d="M156 119L156 129"/><text class="tm" x="156" y="144" text-anchor="middle">200 m</text><text class="tm" x="170" y="128" text-anchor="start">2 cm = 100 m</text></svg>`,
          przyklad: "Na podziałce $2$ cm odpowiada $100$ m, więc $1$ cm to $100 : 2 = 50$ m. Szkoła i park są na mapie w odległości $5$ cm. W terenie: $5 \\cdot 50 = 250$ m.",
          uwaga: "Nie mnóż $5 \\cdot 100$. Podziałka mówi, że $100$ m to $2$ cm, a nie $1$ cm. Najpierw policz, ile metrów to $1$ cm.",
        },
      ],
      jak: [
        "Zapisz skalę $1 : k$ i długość, którą znasz (z planu albo z terenu).",
        "Z planu do rzeczywistości: pomnóż przez $k$. Z rzeczywistości na plan: podziel przez $k$.",
        "Zamień centymetry na metry (dziel przez $100$) albo na kilometry (dziel przez $100\\,000$).",
        "Sprawdź sens: w terenie odległość ma być większa niż na mapie, a na planie mniejsza niż w rzeczywistości.",
        "Skala podana słowami („1 cm – 50 m”) albo podziałka liniowa: policz, ile metrów lub kilometrów to $1$ cm, i pomnóż przez długość na planie.",
      ],
      zadania: [
        {
          nr: "48",
          tresc: "Plan boiska narysowano w skali $1 : 500$. Odcinek na planie ma $6$ cm. Ile metrów ma ten odcinek w rzeczywistości? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$ m", "$300$ m", "$3000$ m", "$30$ m"],
          poprawna: 3,
        },
        {
          nr: "49",
          tresc: "Na mapie w skali $1 : 100\\,000$ odległość między dwiema wsiami wynosi $5$ cm. Ile kilometrów dzieli te wsie? **Wybierz właściwą odpowiedź.**",
          opcje: ["$50$ km", "$5$ km", "$0{,}5$ km", "$500$ km"],
          poprawna: 1,
        },
        {
          nr: "50",
          tresc: "Pokój ma $4{,}5$ m długości. Ile centymetrów ma ten pokój na planie w skali $1 : 50$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$225$ cm", "$90$ cm", "$9$ cm", "$0{,}9$ cm"],
          poprawna: 2,
        },
        {
          nr: "51",
          tresc: "Dwa miasta dzieli w terenie odległość $12$ km, a na mapie jest to $6$ cm. W jakiej skali narysowano mapę? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1 : 200\\,000$", "$1 : 20\\,000$", "$1 : 2000$", "$1 : 2\\,000\\,000$"],
          poprawna: 0,
        },
        {
          nr: "52",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "W skali $1 : 200$ odcinek $1$ cm na planie to $2$ m w rzeczywistości.", litery: "PF", poprawna: 0 },
            { tekst: "W skali $1 : 1000$ odcinek $3$ cm na planie to $300$ m w rzeczywistości.", litery: "PF", poprawna: 1 },
            { tekst: "Odcinek $2$ km w terenie ma na mapie w skali $1 : 50\\,000$ długość $4$ cm.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "53",
          tresc: "Skala planu to $1 : 1000$. Ile metrów w terenie to $1$ cm na tym planie? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1000$ m", "$100$ m", "$10$ m", "$1$ m"],
          poprawna: 2,
        },
        {
          nr: "54",
          tresc: "Na planie podano skalę „$1$ cm – $20$ m”. Odcinek na planie ma $4$ cm. Ile metrów ma ten odcinek w rzeczywistości? **Wybierz właściwą odpowiedź.**",
          opcje: ["$24$ m", "$5$ m", "$80$ m", "$800$ m"],
          poprawna: 2,
        },
        {
          nr: "55",
          tresc: "Skalę podano słowami: „$1$ cm – $5$ m”. Jaka to skala? **Wybierz właściwą odpowiedź.**",
          opcje: ["$1 : 5$", "$1 : 50$", "$1 : 500$", "$1 : 5000$"],
          poprawna: 2,
        },
        {
          nr: "56",
          tresc: "Na podziałce liniowej odcinek $3$ cm odpowiada $150$ m w terenie. Dwa domy są na planie w odległości $7$ cm. Ile metrów dzieli te domy? **Wybierz właściwą odpowiedź.**",
          opcje: ["$21$ m", "$350$ m", "$1050$ m", "$57$ m"],
          poprawna: 1,
        },
        {
          nr: "57",
          tresc: "Oceń zdania. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "W skali $1 : 10\\,000$ jeden centymetr na mapie to $1$ km w terenie.", litery: "PF", poprawna: 1 },
            { tekst: "W skali $1 : 100$ odcinek $5$ cm na planie ma w terenie $5$ m.", litery: "PF", poprawna: 0 },
            { tekst: "Skala „$1$ cm – $2$ km” to skala $1 : 200\\,000$.", litery: "PF", poprawna: 0 },
          ],
        },
      ],
      otwarte: [
        {
          nr: "58",
          punkty: 2,
          tresc: "Na mapie w skali $1 : 25\\,000$ odległość od domu Ani do jeziora wynosi $8$ cm. Ile kilometrów dzieli dom od jeziora? Ile czasu zajmie Ani droga na piechotę, jeśli idzie z prędkością $4$ km/h? **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy długość z mapy przez $25\\,000$: $8 \\cdot 25\\,000 = 200\\,000$ cm.\n\nZamieniamy na kilometry (dzielimy przez $100\\,000$): $200\\,000 : 100\\,000 = 2$ km.\n\nCzas liczymy ze wzoru $t = s : v$: $t = 2 : 4 = 0{,}5$ h, czyli $30$ min.\n\nOdpowiedź: Dom jest oddalony od jeziora o $2$ km. Droga zajmie Ani $30$ minut.",
        },
        {
          nr: "59",
          punkty: 3,
          tresc: "Plan mieszkania narysowano w skali $1 : 100$. Salon ma na planie wymiary $5$ cm na $4$ cm. Jakie wymiary ma salon w rzeczywistości? Ile metrów kwadratowych ma jego powierzchnia? Ile metrów listwy przypodłogowej potrzeba, żeby obiec salon dookoła (obwód)? **Zapisz obliczenia.**",
          rozwiazanie: "Skala $1 : 100$ oznacza, że $1$ cm na planie to $100$ cm, czyli $1$ m.\n\nDłuższy bok: $5 \\cdot 100 = 500$ cm $= 5$ m. Krótszy bok: $4 \\cdot 100 = 400$ cm $= 4$ m.\n\nPole: $5 \\cdot 4 = 20$ m$^2$.\n\nObwód: $2 \\cdot 5 + 2 \\cdot 4 = 10 + 8 = 18$ m.\n\nOdpowiedź: Salon ma wymiary $5$ m na $4$ m, jego powierzchnia to $20$ m$^2$. Potrzeba $18$ m listwy.",
        },
        {
          nr: "60",
          punkty: 2,
          tresc: "Na mapce okolicy podziałka liniowa pokazuje, że $3$ cm odpowiada $600$ m. Odległość od przystanku do kina wynosi na mapce $5$ cm. Ile metrów dzieli przystanek od kina? Ile minut idzie Tomek, jeśli w ciągu minuty przechodzi $50$ m? **Zapisz obliczenia.**",
          rozwiazanie: "Liczymy, ile metrów odpowiada $1$ cm: $600 : 3 = 200$ m.\n\nOdległość: $5 \\cdot 200 = 1000$ m.\n\nCzas: $1000 : 50 = 20$ minut.\n\nOdpowiedź: Przystanek jest oddalony od kina o $1000$ m. Tomek idzie $20$ minut.",
        },
        {
          nr: "61",
          punkty: 3,
          tresc: "Na mapie w skali $1 : 50\\,000$ droga od szkoły do schroniska ma $9$ cm. Ile kilometrów ma ta droga w terenie? Klasa wyrusza o $10{:}00$ i idzie ze stałą prędkością $3$ km/h. O której godzinie dojdzie do schroniska? **Zapisz obliczenia.**",
          rozwiazanie: "Mnożymy długość z mapy przez $50\\,000$: $9 \\cdot 50\\,000 = 450\\,000$ cm.\n\nZamieniamy na kilometry (dzielimy przez $100\\,000$): $450\\,000 : 100\\,000 = 4{,}5$ km.\n\nCzas liczymy ze wzoru $t = s : v$: $t = 4{,}5 : 3 = 1{,}5$ h, czyli $1$ h $30$ min.\n\nDo godziny wyjścia dodajemy czas: $10{:}00 + 1$ h $30$ min $= 11{:}30$.\n\nOdpowiedź: Droga ma $4{,}5$ km. Klasa dojdzie do schroniska o $11{:}30$.",
        },
      ],
      generatory: [
        {
          id: "plan-i-teren",
          nazwa: "Plan i teren",
          opis: "Zamień długość z planu lub mapy na rzeczywistą albo rzeczywistą na długość na planie.",
          generuj(r) {
            const PLAN = [
              { co: "Plan boiska", ks: [100, 200, 500] },
              { co: "Plan ogrodu", ks: [100, 200] },
              { co: "Plan szkoły", ks: [200, 500, 1000] },
              { co: "Plan osiedla", ks: [500, 1000] },
            ];
            const MAPA = [{ co: "Mapę turystyczną" }, { co: "Mapę okolicy" }];
            const naPlan = r.chance(0.5);
            const mapa = r.chance(0.5);
            if (!mapa) {
              const p = r.pick(PLAN);
              const k = r.pick(p.ks);
              const cm = r.int(2, 30);
              const rzecz = (cm * k) / 100;
              if (!naPlan) {
                return {
                  tresc: `${p.co} narysowano w skali $1 : ${k}$. Odcinek na planie ma $${cm}$ cm. Ile metrów ma ten odcinek w rzeczywistości?`,
                  pola: [{ id: "w", typ: "liczba", etykieta: "Długość w metrach" }],
                  odpowiedz: { w: rzecz },
                  wynik: `$${fmt(rzecz)}$ m`,
                  rozwiazanie: [
                    `Skala $1 : ${k}$: mnożymy długość z planu przez $${k}$. $${cm} \\cdot ${k} = ${fmt(cm * k)}$ cm.`,
                    `Zamieniamy centymetry na metry (dzielimy przez $100$): $${fmt(cm * k)} : 100 = ${fmt(rzecz)}$ m.`,
                  ],
                };
              }
              return {
                tresc: `${p.co} narysowano w skali $1 : ${k}$. Odcinek w rzeczywistości ma $${fmt(rzecz)}$ m. Ile centymetrów ma ten odcinek na planie?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość na planie w cm" }],
                odpowiedz: { w: cm },
                wynik: `$${cm}$ cm`,
                rozwiazanie: [
                  `Zamieniamy metry na centymetry (mnożymy przez $100$): $${fmt(rzecz)} \\cdot 100 = ${fmt(rzecz * 100)}$ cm.`,
                  `Skala $1 : ${k}$: dzielimy przez $${k}$. $${fmt(rzecz * 100)} : ${k} = ${cm}$ cm.`,
                ],
              };
            }
            const mp = r.pick(MAPA);
            const k = r.pick([10000, 25000, 50000, 100000]);
            const cm = r.int(2, 20);
            const km = q(cm * k, 100000);
            if (!naPlan) {
              return {
                tresc: `${mp.co} narysowano w skali $1 : ${fmt(k)}$. Odległość na mapie wynosi $${cm}$ cm. Ile kilometrów to jest w terenie?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Odległość w kilometrach" }],
                odpowiedz: { w: km },
                wynik: `$${zap(km)}$ km`,
                rozwiazanie: [
                  `Skala $1 : ${fmt(k)}$: mnożymy przez $${fmt(k)}$. $${cm} \\cdot ${fmt(k)} = ${fmt(cm * k)}$ cm.`,
                  `Zamieniamy centymetry na kilometry (dzielimy przez $100\\,000$): $${fmt(cm * k)} : 100\\,000 = ${zap(km)}$ km.`,
                ],
              };
            }
            return {
              tresc: `${mp.co} narysowano w skali $1 : ${fmt(k)}$. W terenie odległość wynosi $${zap(km)}$ km. Ile centymetrów ma ta odległość na mapie?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Odległość na mapie w cm" }],
              odpowiedz: { w: cm },
              wynik: `$${cm}$ cm`,
              rozwiazanie: [
                `Zamieniamy kilometry na centymetry (mnożymy przez $100\\,000$): $${zap(km)} \\cdot 100\\,000 = ${fmt(cm * k)}$ cm.`,
                `Skala $1 : ${fmt(k)}$: dzielimy przez $${fmt(k)}$. $${fmt(cm * k)} : ${fmt(k)} = ${cm}$ cm.`,
              ],
            };
          },
        },
        {
          id: "jaka-skala",
          nazwa: "Jaka skala",
          opis: "Wyznacz skalę planu lub mapy, gdy znasz długość na planie i w rzeczywistości.",
          generuj(r) {
            if (r.chance(0.5)) {
              const k = r.pick([50, 100, 200, 500, 1000]);
              const cm = r.int(2, 20);
              const m = q(cm * k, 100);
              return {
                tresc: `Na planie odcinek ma $${cm}$ cm, a w rzeczywistości $${zap(m)}$ m. Jaka jest skala planu $1 : k$? Wpisz liczbę $k$.`,
                pola: [{ id: "k", typ: "liczba", etykieta: "k" }],
                odpowiedz: { k },
                wynik: `$1 : ${fmt(k)}$`,
                rozwiazanie: [
                  `Zamieniamy długość rzeczywistą na centymetry: $${zap(m)} \\cdot 100 = ${fmt(cm * k)}$ cm.`,
                  `Dzielimy długość rzeczywistą przez długość na planie: $${fmt(cm * k)} : ${cm} = ${fmt(k)}$.`,
                  `Skala to $1 : ${fmt(k)}$.`,
                ],
              };
            }
            const k = r.pick([10000, 20000, 25000, 50000, 100000]);
            const cm = r.int(2, 16);
            const km = q(cm * k, 100000);
            return {
              tresc: `Na mapie odległość między dwiema miejscowościami wynosi $${cm}$ cm, a w terenie $${zap(km)}$ km. Jaka jest skala mapy $1 : k$? Wpisz liczbę $k$.`,
              pola: [{ id: "k", typ: "liczba", etykieta: "k" }],
              odpowiedz: { k },
              wynik: `$1 : ${fmt(k)}$`,
              rozwiazanie: [
                `Zamieniamy kilometry na centymetry (mnożymy przez $100\\,000$): $${zap(km)} \\cdot 100\\,000 = ${fmt(cm * k)}$ cm.`,
                `Dzielimy długość rzeczywistą przez długość na mapie: $${fmt(cm * k)} : ${cm} = ${fmt(k)}$.`,
                `Skala to $1 : ${fmt(k)}$.`,
              ],
            };
          },
        },
        {
          id: "skala-slowami",
          nazwa: "Skala podana słowami",
          opis: "Skala „1 cm – n m” albo „1 cm – n km”: oblicz odległość w terenie, zapisz skalę w postaci $1 : k$ albo powiedz, ile metrów to $1$ cm.",
          generuj(r) {
            const typ = r.int(0, 3);
            if (typ === 0) {
              const x = r.pick([2, 5, 10, 20, 25, 50]), cm = r.int(2, 12);
              return {
                tresc: `Na planie podano skalę „$1$ cm – $${x}$ m”. Odcinek na planie ma $${cm}$ cm. Ile metrów ma ten odcinek w rzeczywistości?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Długość w metrach" }],
                odpowiedz: { w: x * cm },
                wynik: `$${x * cm}$ m`,
                rozwiazanie: [`„$1$ cm – $${x}$ m” znaczy, że każdy centymetr na planie to $${x}$ m w terenie.`, `$${cm} \\cdot ${x} = ${x * cm}$ m.`],
              };
            }
            if (typ === 1) {
              const x = r.pick([1, 2, 5, 10]), cm = r.int(2, 15);
              return {
                tresc: `Skala mapy jest podana słowami: „$1$ cm – $${x}$ km”. Odległość między dwoma miastami na mapie wynosi $${cm}$ cm. Ile kilometrów dzieli te miasta?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Odległość w kilometrach" }],
                odpowiedz: { w: x * cm },
                wynik: `$${x * cm}$ km`,
                rozwiazanie: [`„$1$ cm – $${x}$ km” znaczy, że każdy centymetr na mapie to $${x}$ km w terenie.`, `$${cm} \\cdot ${x} = ${x * cm}$ km.`],
              };
            }
            if (typ === 2) {
              const x = r.pick([2, 5, 10, 20, 25, 50, 100, 200, 250, 500, 1000]), k = x * 100;
              return {
                tresc: `Skalę mapy podano słowami: „$1$ cm – $${x}$ m”. Zapisz ją w postaci $1 : k$. Wpisz liczbę $k$.`,
                pola: [{ id: "k", typ: "liczba", etykieta: "k" }],
                odpowiedz: { k },
                wynik: `$1 : ${fmt(k)}$`,
                rozwiazanie: [`Zamieniamy metry na centymetry (mnożymy przez $100$): $${x} \\cdot 100 = ${fmt(k)}$ cm.`, `$1$ cm na mapie to $${fmt(k)}$ cm w terenie, więc skala to $1 : ${fmt(k)}$.`],
              };
            }
            const x = r.pick([2, 5, 10, 20, 50]), k = x * 100;
            return {
              tresc: `Skala planu to $1 : ${fmt(k)}$. Ile metrów w terenie to $1$ cm na tym planie?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Liczba metrów" }],
              odpowiedz: { w: x },
              wynik: `$${x}$ m`,
              rozwiazanie: [`$1$ cm na planie to $${fmt(k)}$ cm w terenie.`, `Zamieniamy centymetry na metry (dzielimy przez $100$): $${fmt(k)} : 100 = ${x}$ m.`],
            };
          },
        },
        {
          id: "podzialka-liniowa",
          nazwa: "Podziałka liniowa",
          opis: "Odczytaj z podziałki, ile metrów to $1$ cm, i oblicz odległość w terenie albo odległość na planie.",
          generuj(r) {
            const MIEJSCA = [["szkoły", "stadionu"], ["domu Ani", "biblioteki"], ["przystanku", "kina"], ["parku", "basenu"]];
            const [A, B] = r.pick(MIEJSCA);
            const u = r.pick([10, 20, 25, 50, 100, 200]);
            const a = r.pick([2, 3, 4, 5]);
            const b = a * u;
            const cm = r.int(3, 15);
            if (r.chance(0.5)) {
              return {
                tresc: `Na podziałce liniowej odcinek $${a}$ cm odpowiada $${b}$ m w terenie. Odległość od ${A} do ${B} wynosi na planie $${cm}$ cm. Ile metrów to jest w terenie?`,
                pola: [{ id: "w", typ: "liczba", etykieta: "Odległość w metrach" }],
                odpowiedz: { w: cm * u },
                wynik: `$${fmt(cm * u)}$ m`,
                rozwiazanie: [`Liczymy, ile metrów odpowiada $1$ cm: $${b} : ${a} = ${u}$ m.`, `Mnożymy przez długość na planie: $${cm} \\cdot ${u} = ${fmt(cm * u)}$ m.`],
              };
            }
            return {
              tresc: `Na podziałce liniowej odcinek $${a}$ cm odpowiada $${b}$ m w terenie. Odległość od ${A} do ${B} wynosi w terenie $${fmt(cm * u)}$ m. Ile centymetrów ma ta odległość na planie?`,
              pola: [{ id: "w", typ: "liczba", etykieta: "Odległość na planie w cm" }],
              odpowiedz: { w: cm },
              wynik: `$${cm}$ cm`,
              rozwiazanie: [`Liczymy, ile metrów odpowiada $1$ cm: $${b} : ${a} = ${u}$ m.`, `Dzielimy odległość w terenie przez tę liczbę: $${fmt(cm * u)} : ${u} = ${cm}$ cm.`],
            };
          },
        },
      ],
    },
  ],
};
