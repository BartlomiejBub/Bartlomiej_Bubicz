// Klasa 3 (liceum i technikum) · rozdział 3 „Kombinatoryka” – Matematyka 3, zakres podstawowy (Pazdro).
// Własne materiały rozdziału: ściąga, zadania i generatory dla tej klasy (nic nie jest współdzielone z innymi rozdziałami).
import { q } from "../../generatory/wspolne.js";

// --- Pomocnicze (tylko dla tego pliku)

/** Poprawna forma rzeczownika po liczebniku: odm(1, "osoba", "osoby", "osób"), odm(3, …) = "osoby", odm(5, …) = "osób". */
const odm = (n, f1, f24, f5) => (n === 1 ? f1 : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? f24 : f5);

/** Liczba w LaTeX: odstęp tysięcy (\,) dopiero od 5 cyfr. */
const sp = (n) => (n >= 10000 ? String(n).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,") : String(n));

/** Iloczyn zapisany w LaTeX: [2, 3, 4] -> "2\cdot 3\cdot 4". */
const prod = (a) => a.join("\\cdot ");

/** Iloczyn liczb z tablicy. */
const mnoz = (a) => a.reduce((x, y) => x * y, 1);

/** Silnia. */
const sil = (n) => (n <= 1 ? 1 : n * sil(n - 1));

/** Iloczyn n·(n−1)·…·1 jako lista czynników. */
const odN = (n) => Array.from({ length: n }, (_, i) => n - i);

/** Wyliczenie po przecinkach z „i” przed ostatnim elementem. */
const lista = (el) => (el.length <= 1 ? el.join("") : `${el.slice(0, -1).join(", ")} i ${el[el.length - 1]}`);

/** Zbiór liter w LaTeX: zbiorLiter(3) = "\{A, B, C\}". */
const zbiorLiter = (m) => `\\{${"ABCDEFGH".slice(0, m).split("").join(", ")}\\}`;

/** Pole odpowiedzi – jedna liczba. */
const pole = (etykieta) => [{ id: "w", typ: "liczba", etykieta }];

const nwd = (a, b) => (b ? nwd(b, a % b) : a);

// --- Rysunki do kart (współrzędne liczone w kodzie, sprawdzone osobnym skryptem)
const RYS = (() => {
  const f = (x) => String(Math.round(x * 10) / 10);
  const OBRYS = 'fill="none" stroke="var(--line-strong)" stroke-width="1"';
  const T = (x, y, s, cls = "t", anchor = "middle") => `<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="${anchor}">${s}</text>`;
  const L = (x1, y1, x2, y2, cls = "l") => `<path class="${cls}" d="M${f(x1)} ${f(y1)}L${f(x2)} ${f(y2)}"/>`;
  const kratka = (x, y, w, h, akc = false) => (akc ? `<rect class="a" x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/>` : `<rect ${OBRYS} x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/>`);
  const wezel = (x, y, r, s, cls = "t") => `<circle fill="var(--surface)" stroke="var(--ink)" stroke-width="1.8" cx="${f(x)}" cy="${f(y)}" r="${r}"/>` + T(x, y + 5, s, cls);
  const svg = (W, H, s) => `<svg viewBox="0 0 ${W} ${H}">${s}</svg>`;
  // rząd kratek z liczbami możliwości nad nimi
  const rzad = (x0, y, ile, w, gap, liczby, { podpisy = [], akcent = -1, wynik = "" } = {}) => {
    let s = "";
    for (let i = 0; i < ile; i++) {
      const x = x0 + i * (w + gap);
      s += kratka(x, y, w, 30, i === akcent) + T(x + w / 2, y - 7, liczby[i], "ta");
      if (podpisy[i]) s += T(x + w / 2, y + 46, podpisy[i], "tm");
      if (i < ile - 1) s += T(x + w + gap / 2, y + 20, "·", "t");
    }
    if (wynik) s += T(x0 + ile * w + (ile - 1) * gap + 12, y + 20, wynik, "ta", "start");
    return s;
  };
  const R = {};
  // drzewo: 2 koszulki, 3 pary spodni
  {
    const rx = 22, ry = 90, mx = 96, lx = 172, ind = ["₁", "₂", "₃"];
    let s = "";
    [48, 132].forEach((my, i) => {
      s += L(rx, ry, mx, my);
      for (let j = 0; j < 3; j++) {
        const ly = my + (j - 1) * 26;
        s += L(mx, my, lx, ly) + `<circle class="k" cx="${lx}" cy="${ly}" r="3.5"/>` + T(lx + 12, ly + 5, `K${ind[i]}S${ind[j]}`, "tm", "start");
      }
    });
    [48, 132].forEach((my, i) => { s += wezel(mx, my, 14, `K${ind[i]}`); });
    s += `<circle class="k" cx="${rx}" cy="${ry}" r="4"/>` + T(96, 184, "2 koszulki", "tm") + T(172, 184, "3 pary spodni", "tm") + T(262, 94, "2 · 3 = 6", "ta");
    R.drzewo = svg(300, 190, s);
  }
  R.kratkiPowt = svg(300, 170, T(10, 14, "z powtórzeniami", "tm", "start") + rzad(14, 40, 3, 50, 28, ["10", "10", "10"], { wynik: "= 1000" }) + T(10, 100, "bez powtórzeń", "tm", "start") + rzad(14, 126, 3, 50, 28, ["10", "9", "8"], { wynik: "= 720" }));
  R.kratki900 = svg(300, 100, rzad(14, 28, 3, 50, 28, ["9", "10", "10"], { podpisy: ["setki", "dziesiątki", "jedności"], wynik: "= 900" }) + T(150, 92, "pierwsza cyfra nie może być zerem", "tm"));
  R.kratkiParz = svg(300, 100, rzad(14, 28, 3, 50, 28, ["9", "10", "5"], { podpisy: ["pierwsza", "środkowa", "ostatnia"], akcent: 2, wynik: "= 450" }) + T(150, 92, "najpierw wybieramy ostatnią cyfrę", "tm"));
  // dwie kostki: tabela 6 × 6, zaznaczona suma 7
  {
    const x0 = 66, y0 = 34, c = 30;
    let s = T(x0 + 3 * c, 14, "pierwsza kostka", "tm") + T(24, y0 + 3 * c + 4, "druga", "tm");
    for (let i = 0; i < 6; i++) s += T(x0 + i * c + c / 2, y0 - 6, String(i + 1), "tm") + T(x0 - 10, y0 + i * c + c / 2 + 4, String(i + 1), "tm");
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) if (i + j + 2 === 7) s += `<rect class="w" x="${x0 + i * c}" y="${y0 + j * c}" width="${c}" height="${c}"/>`;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 6; j++) s += kratka(x0 + i * c, y0 + j * c, c, c, i + j + 2 === 7);
    R.kostki = svg(300, 250, s + T(x0 + 3 * c, y0 + 6 * c + 28, "36 pól, z sumą 7: 6 pól", "ta"));
  }
  // diagram Venna: 13 + 5 + 10 = 28
  {
    const r = 62, cy = 84, c1 = 108, c2 = 192, xm = (c1 + c2) / 2, dy = Math.sqrt(r * r - ((c2 - c1) / 2) ** 2);
    let s = `<circle class="w" cx="${c1}" cy="${cy}" r="${r}"/><circle class="w" cx="${c2}" cy="${cy}" r="${r}"/>`;
    s += `<path class="w2" d="M${f(xm)} ${f(cy - dy)}A${r} ${r} 0 0 1 ${f(xm)} ${f(cy + dy)}A${r} ${r} 0 0 1 ${f(xm)} ${f(cy - dy)}Z"/>`;
    s += `<circle class="l" cx="${c1}" cy="${cy}" r="${r}"/><circle class="l" cx="${c2}" cy="${cy}" r="${r}"/>`;
    R.venn = svg(300, 176, s + T(75, cy + 5, "13") + T(xm, cy + 5, "5", "ta") + T(225, cy + 5, "10") + T(60, 14, "piłka: 18", "tm") + T(240, 14, "siatkówka: 15", "tm") + T(xm, 170, "13 + 5 + 10 = 28", "ta"));
  }
  // dwie osoby obok siebie jako jeden blok
  {
    const xs = [14, 118, 176, 234], ws = [96, 50, 50, 50], y = 30, lic = ["4", "3", "2", "1"], lit = ["", "C", "D", "E"];
    let s = "";
    for (let i = 0; i < 4; i++) {
      s += kratka(xs[i], y, ws[i], 34, i === 0) + T(xs[i] + ws[i] / 2, y - 8, lic[i], "ta");
      if (i) s += T(xs[i] + ws[i] / 2, y + 23, lit[i]);
    }
    s += T(xs[0] + 24, y + 23, "A") + T(xs[0] + 72, y + 23, "B") + L(xs[0] + 48, y + 6, xs[0] + 48, y + 28, "p");
    R.obok = svg(300, 128, s + T(xs[0] + 48, 84, "blok: 2 kolejności", "tm") + T(206, 84, "pozostałe 3 osoby", "tm") + T(150, 114, "2 · 4! = 2 · 24 = 48", "ta"));
  }
  R.silnia = svg(300, 96, rzad(10, 28, 5, 34, 12, ["5", "4", "3", "2", "1"], { wynik: "= 120" }) + T(10, 90, "5 osób w kolejce, kolejne miejsca", "tm", "start"));
  R.podium = svg(300, 100, rzad(14, 28, 3, 50, 28, ["8", "7", "6"], { podpisy: ["złoto", "srebro", "brąz"], wynik: "= 336" }));
  // sześciokąt: 15 odcinków (mecze)
  {
    const cx = 150, cy = 98, rr = 74;
    const P = Array.from({ length: 6 }, (_, i) => [cx + rr * Math.sin((i * Math.PI) / 3), cy - rr * Math.cos((i * Math.PI) / 3)]);
    let s = "";
    for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) s += L(...P[i], ...P[j]);
    for (const p of P) s += `<circle class="w2" cx="${f(p[0])}" cy="${f(p[1])}" r="10"/><circle class="l" cx="${f(p[0])}" cy="${f(p[1])}" r="10"/>`;
    R.pary = svg(300, 200, s + T(150, 192, "6 drużyn, 15 meczów", "tm"));
  }
  // siatka ulic: liczba dróg z A (tylko w prawo i w górę)
  {
    const xs = [70, 140, 210], ys = [26, 86, 146], g = [[1, 1, 1], [1, 2, 3], [1, 3, 6]];
    let s = "";
    for (let j = 0; j < 3; j++) s += L(xs[0], ys[j], xs[2], ys[j]) + L(xs[j], ys[0], xs[j], ys[2]);
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) s += wezel(xs[i], ys[2 - j], 14, String(g[j][i]), i === 2 && j === 2 ? "ta" : "t");
    R.siatka = svg(300, 190, s + T(xs[0] - 30, ys[2] + 5, "A") + T(xs[2] + 30, ys[0] + 5, "B") + T(150, 184, "w prawo i w górę – do B jest 6 dróg", "tm"));
  }
  // dopełnienie: 900 = 648 + 252
  {
    const x0 = 10, w = 280, y = 36, h = 32, w1 = (w * 648) / 900;
    let s = `<rect class="w2" x="${x0}" y="${y}" width="${f(w1)}" height="${h}"/><rect class="w" x="${f(x0 + w1)}" y="${y}" width="${f(w - w1)}" height="${h}"/>`;
    s += `<rect class="l" x="${x0}" y="${y}" width="${w}" height="${h}"/>` + L(x0 + w1, y, x0 + w1, y + h);
    s += T(x0 + w1 / 2, y + 21, "648") + T(x0 + w1 + (w - w1) / 2, y + 21, "252", "ta") + T(x0 + w1 / 2, y - 8, "bez cyfry 7", "tm") + T(x0 + w1 + (w - w1) / 2, y - 8, "z cyfrą 7", "tm");
    s += L(x0, y + h + 12, x0 + w, y + h + 12) + L(x0, y + h + 7, x0, y + h + 17) + L(x0 + w, y + h + 7, x0 + w, y + h + 17);
    R.dopelnienie = svg(300, 110, s + T(150, 102, "900 − 648 = 252", "ta"));
  }
  return R;
})();

/** Liczba dróg w siatce (tylko w prawo i w górę) – wiersze od dołu: m wierszy po n liczb. */
const siatkaDrog = (m, n) => {
  const g = Array.from({ length: m }, () => Array(n).fill(1));
  for (let j = 1; j < m; j++) for (let i = 1; i < n; i++) g[j][i] = g[j - 1][i] + g[j][i - 1];
  return g;
};

// --- Zadania i ściągi

export default {
  tematy: [
    // ------------------------------------------------------------------ 3.1 (część pierwsza)
    {
      id: "mnozenie",
      nazwa: "Reguła mnożenia",
      sciaga: [
        {
          nazwa: "Reguła mnożenia",
          slownie: "Gdy wynik składa się z kilku kolejnych wyborów i na każdym etapie liczba możliwości nie zależy od wcześniejszych wyborów, to liczby możliwości mnożymy.",
          tex: "n=k_1\\cdot k_2\\cdot\\ldots\\cdot k_m",
          litery: "$n$ – liczba wszystkich wyników, $k_1$ – liczba sposobów wyboru na pierwszym etapie, $k_2$ – na drugim itd., $m$ – liczba etapów.",
          przyklad: "W barze są $3$ zupy, $4$ drugie dania i $2$ desery. Zestaw (zupa, drugie danie, deser) można wybrać na $3\\cdot 4\\cdot 2 = 24$ sposoby.",
          uwaga: "Mnożymy tylko wtedy, gdy wybieramy „to i to i to”, czyli po jednym elemencie z każdej grupy.",
        },
        {
          nazwa: "Drzewo możliwości",
          slownie: "Wyniki kolejnych wyborów można zapisać w drzewie: z każdego wyniku poprzedniego etapu wychodzi tyle gałęzi, ile jest możliwości w następnym. Liczba końców gałęzi to liczba wszystkich wyników.",
          przyklad: "Masz $2$ koszulki i $3$ pary spodni. Z każdej koszulki wychodzą $3$ gałęzie, więc jest $6$ końców gałęzi, czyli $6$ strojów: $2\\cdot 3 = 6$. Dwa rzuty monetą to $2\\cdot 2 = 4$ wyniki: $OO$, $OR$, $RO$, $RR$.",
          uwaga: "Drzewo narysuj tylko dla małych liczb. Przy większych użyj mnożenia.",
          rysunek: RYS.drzewo,
        },
        {
          nazwa: "Z powtórzeniami i bez",
          slownie: "Gdy elementy mogą się powtarzać, na każdym miejscu jest tyle samo możliwości. Gdy się nie mogą powtarzać, z każdym kolejnym miejscem możliwości jest o jedną mniej.",
          tex: "n\\cdot n\\cdot\\ldots\\cdot n=n^k\\qquad n\\cdot(n-1)\\cdot(n-2)\\cdot\\ldots",
          litery: "$n$ – liczba dostępnych elementów, $k$ – liczba miejsc (wyborów).",
          przyklad: "Kod z trzech cyfr od $0$ do $9$: z powtórzeniami $10\\cdot 10\\cdot 10 = 1000$, bez powtórzeń $10\\cdot 9\\cdot 8 = 720$.",
          uwaga: "Najpierw sprawdź w treści zadania, czy elementy wolno powtarzać.",
          rysunek: RYS.kratkiPowt,
        },
        {
          nazwa: "Tabela wyników (dwie kostki)",
          slownie: "Gdy rzucasz dwiema kostkami, wynik to para liczb oczek. Wypisz wszystkie pary w tabeli: kolumna to pierwsza kostka, wiersz to druga. Pól jest tyle, ile daje reguła mnożenia. Pola, które spełniają warunek, zaznacz i policz.",
          tex: "6\\cdot 6=36",
          litery: "Pierwszy czynnik to liczba wyników pierwszej kostki, drugi – drugiej.",
          przyklad: "Suma oczek równa $7$: $(1,6)$, $(2,5)$, $(3,4)$, $(4,3)$, $(5,2)$, $(6,1)$. To $6$ pól z $36$.",
          uwaga: "Wyniki $(1,6)$ i $(6,1)$ są różne, bo liczy się, która kostka pokazała którą liczbę.",
          rysunek: RYS.kostki,
        },
        {
          nazwa: "Kody, PIN-y i tablice rejestracyjne",
          slownie: "Kod ma kilka miejsc. Dla każdego miejsca zapisz, z ilu znaków (liter albo cyfr) można wybierać, i pomnóż te liczby. Litery i cyfry to osobne miejsca.",
          przyklad: "Tablica: $2$ litery ze zbioru $\\{A, B, C\\}$ (mogą się powtarzać), a potem $3$ cyfry. Takich tablic jest $3\\cdot 3\\cdot 10\\cdot 10\\cdot 10 = 9000$.",
          uwaga: "Gdy w treści jest „różne” (np. „wszystkie cyfry różne”), na kolejnych miejscach możliwości jest coraz mniej.",
        },
      ],
      jak: [
        "Podziel wybór na kolejne etapy (miejsca, osoby, rzeczy do wybrania).",
        "Dla każdego etapu zapisz, na ile sposobów można go wykonać. Sprawdź, czy elementy mogą się powtarzać.",
        "Pomnóż wszystkie liczby możliwości.",
        "Sprawdź, czy wynik ma sens (np. przy małych liczbach policz wyniki na drzewku).",
      ],
      zadania: [
        {
          nr: "1",
          tresc: "W szkolnym bufecie są $4$ rodzaje zup, $5$ drugich dań i $3$ desery. Ile jest różnych zestawów złożonych z jednej zupy, jednego drugiego dania i jednego deseru? **Wybierz właściwą odpowiedź.**",
          opcje: ["$12$", "$60$", "$20$", "$64$"],
          poprawna: 1,
        },
        {
          nr: "2",
          tresc: "Zamek szyfrowy ma $3$ pokrętła. Na każdym z nich można ustawić cyfrę od $0$ do $9$. Ile jest różnych ustawień tego zamka? **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$720$", "$1000$", "$100$"],
          poprawna: 2,
        },
        {
          nr: "3",
          tresc: "Rzucamy raz monetą i raz sześcienną kostką do gry. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wszystkich możliwych wyników jest $12$.", litery: "PF", poprawna: 0 },
            { tekst: "Wyników, w których wypadł orzeł i parzysta liczba oczek, jest $6$.", litery: "PF", poprawna: 1 },
            { tekst: "Wyników, w których wypadł orzeł i liczba oczek większa od $4$, jest $2$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "4",
          tresc: "Ile jest liczb dwucyfrowych, w których obie cyfry są nieparzyste? **Wybierz właściwą odpowiedź.**",
          opcje: ["$25$", "$20$", "$10$", "$45$"],
          poprawna: 0,
        },
        {
          nr: "5",
          tresc: "Rzucamy dwa razy sześcienną kostką do gry i zapisujemy wynik jako parę liczb oczek (pierwszy rzut, drugi rzut). Ile jest wyników, w których suma oczek jest równa $8$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$5$", "$6$", "$10$"],
          poprawna: 1,
        },
        {
          nr: "6",
          tresc: "Hasło składa się z $2$ liter ze zbioru $\\{A, B, C, D\\}$, po których następują $3$ cyfry (każda od $0$ do $9$). Litery i cyfry mogą się powtarzać. Ile jest różnych haseł? **Wybierz właściwą odpowiedź.**",
          opcje: ["$8\\,000$", "$16\\,000$", "$4\\,000$", "$1\\,600$"],
          poprawna: 1,
        },
        {
          nr: "7",
          tresc: "Z miasta $A$ do miasta $B$ prowadzą $3$ drogi, a z $B$ do $C$ prowadzą $4$ drogi. Na ile sposobów można pojechać z $A$ do $C$ przez $B$ i wrócić do $A$ także przez $B$, jeśli na każdym odcinku wolno wybrać dowolną drogę? **Wybierz właściwą odpowiedź.**",
          opcje: ["$14$", "$24$", "$72$", "$144$"],
          poprawna: 3,
        },
      ],
      otwarte: [
        {
          nr: "8",
          punkty: 2,
          tresc: "W restauracji są $3$ przystawki, $6$ dań głównych i $4$ desery. Gość zamawia po jednej pozycji z każdej grupy. Oblicz, ile jest wszystkich możliwych zamówień oraz ile z nich zawiera najtańszą przystawkę. **Zapisz obliczenia.**",
          rozwiazanie: "Wybór składa się z trzech etapów: przystawka, danie główne, deser. Liczby możliwości mnożymy.\n\nWszystkich zamówień: $3\\cdot 6\\cdot 4 = 72$.\n\nGdy przystawka jest ustalona (najtańsza), mamy $1$ możliwość na pierwszym etapie: $1\\cdot 6\\cdot 4 = 24$.\n\nOdpowiedź: wszystkich zamówień jest $72$, a z najtańszą przystawką $24$.",
        },
        {
          nr: "9",
          punkty: 3,
          tresc: "Ile jest liczb czterocyfrowych, w których wszystkie cyfry są parzyste? **Zapisz obliczenia.**",
          rozwiazanie: "Cyfry parzyste to $0$, $2$, $4$, $6$, $8$ – razem $5$ cyfr.\n\nCyfra tysięcy nie może być zerem, więc ma $4$ możliwości: $2$, $4$, $6$ lub $8$.\n\nKażda z pozostałych trzech cyfr ma $5$ możliwości.\n\nLiczba takich liczb: $4\\cdot 5\\cdot 5\\cdot 5 = 500$.\n\nOdpowiedź: $500$.",
        },
        {
          nr: "10",
          punkty: 3,
          tresc: "Rzucamy dwa razy sześcienną kostką do gry. Wynik zapisujemy jako parę liczb oczek (pierwszy rzut, drugi rzut). Oblicz, ile jest wszystkich wyników, ile z nich ma w obu rzutach nieparzystą liczbę oczek oraz ile ma sumę oczek równą $9$. **Zapisz obliczenia.**",
          rozwiazanie: "Wszystkich wyników: w każdym rzucie jest $6$ możliwości, więc $6\\cdot 6 = 36$.\n\nNieparzysta liczba oczek to $1$, $3$ albo $5$ – $3$ możliwości w każdym rzucie. Takich wyników jest $3\\cdot 3 = 9$.\n\nSuma równa $9$: $(3,6)$, $(4,5)$, $(5,4)$, $(6,3)$. Pary $(3,6)$ i $(6,3)$ to różne wyniki, więc takich wyników jest $4$.\n\nOdpowiedź: wszystkich wyników jest $36$, z samymi nieparzystymi $9$, z sumą $9$ jest $4$.",
        },
      ],
      generatory: [
        {
          id: "mnozenie-zestawy",
          nazwa: "Zestawy i trasy",
          opis: "Ile jest zestawów albo tras, gdy wybierasz po jednym elemencie z kilku grup (reguła mnożenia).",
          generuj(r) {
            const sc = r.int(0, 2);
            let tresc, n, etyk, krok;
            if (sc === 0) {
              const G = [["zupy", "zup"], ["drugie dania", "drugich dań"], ["desery", "deserów"], ["napoje", "napojów"]];
              const k = r.int(3, 4);
              n = Array.from({ length: k }, () => r.int(2, 6));
              const opis = lista(n.map((x, i) => `${x} ${x <= 4 ? G[i][0] : G[i][1]}`));
              tresc = `W barze mlecznym można wybrać: ${opis}. Zestaw obiadowy składa się z jednej pozycji z każdej z tych grup. Ile jest różnych zestawów?`;
              etyk = "Liczba zestawów";
              krok = `Zestaw wybieramy w ${k} etapach (po jednej pozycji z każdej grupy) i liczba możliwości na każdym etapie nie zależy od poprzednich.`;
            } else if (sc === 1) {
              const G = [["bluzki", "bluzek"], ["spódnice", "spódnic"], ["pary butów", "par butów"], ["szaliki", "szalików"]];
              const k = r.int(3, 4);
              n = Array.from({ length: k }, () => r.int(2, 7));
              const opis = lista(n.map((x, i) => `${x} ${x <= 4 ? G[i][0] : G[i][1]}`));
              tresc = `Ola ma w szafie ${opis}. Do każdego stroju wybiera po jednej rzeczy z każdego rodzaju. Na ile sposobów może się ubrać?`;
              etyk = "Liczba sposobów";
              krok = `Ola wybiera kolejno po jednej rzeczy z ${k} rodzajów, a wybory są od siebie niezależne.`;
            } else {
              n = [r.int(2, 6), r.int(2, 6), r.int(2, 6)];
              const dr = (x) => (x <= 4 ? "drogi" : "dróg");
              tresc = `Z miasta $A$ do miasta $B$ prowadzi ${n[0]} ${dr(n[0])}, z $B$ do $C$ – ${n[1]} ${dr(n[1])}, a z $C$ do $D$ – ${n[2]} ${dr(n[2])}. Ile jest różnych tras z $A$ do $D$, które prowadzą przez $B$ i $C$?`;
              etyk = "Liczba tras";
              krok = "Trasa składa się z trzech odcinków: z A do B, z B do C i z C do D. Drogę na każdym odcinku wybieramy niezależnie.";
            }
            const N = mnoz(n);
            return {
              tresc,
              pola: pole(etyk),
              odpowiedz: { w: q(N) },
              wynik: `$${sp(N)}$`,
              rozwiazanie: [krok, `Mnożymy liczby możliwości: $${prod(n)} = ${sp(N)}$.`],
            };
          },
        },
        {
          id: "mnozenie-kody",
          nazwa: "Kody i ciągi wyników",
          opis: "Ile jest kodów, haseł albo ciągów wyników rzutów, gdy elementy mogą się powtarzać.",
          generuj(r) {
            const t = r.int(0, 6);
            let tresc, cz, krok, etyk;
            if (t === 0) {
              const k = r.int(3, 4);
              cz = Array(k).fill(10);
              tresc = `Zamek szyfrowy ma ${k} ${odm(k, "pokrętło", "pokrętła", "pokręteł")}, a na każdym z nich można ustawić cyfrę od $0$ do $9$. Ile jest różnych ustawień tego zamka?`;
              krok = "Na każdym pokrętle jest $10$ możliwości (cyfry od $0$ do $9$), a pokrętła ustawiamy niezależnie.";
              etyk = "Liczba ustawień";
            } else if (t === 1) {
              const k = r.int(2, 8);
              cz = Array(k).fill(2);
              tresc = `Rzucamy monetą ${k} razy i zapisujemy kolejno wyniki rzutów (orzeł albo reszka). Ile jest różnych ciągów wyników?`;
              krok = "W każdym rzucie są $2$ możliwe wyniki, niezależnie od wyników poprzednich rzutów.";
              etyk = "Liczba ciągów wyników";
            } else if (t === 2) {
              const k = r.int(2, 4);
              cz = Array(k).fill(6);
              tresc = `Rzucamy sześcienną kostką do gry ${k} razy i zapisujemy kolejno liczby oczek. Ile jest różnych ciągów wyników?`;
              krok = "W każdym rzucie jest $6$ możliwych wyników, niezależnie od poprzednich rzutów.";
              etyk = "Liczba ciągów wyników";
            } else if (t === 3) {
              const m = r.int(3, 6), k = r.int(3, 4);
              cz = Array(k).fill(m);
              tresc = `Hasło składa się z ${k} liter, a każda z nich jest jedną z liter ze zbioru $${zbiorLiter(m)}$. Litery mogą się powtarzać. Ile jest różnych haseł?`;
              krok = `Na każdym z ${k} miejsc można wstawić jedną z $${m}$ liter, bo litery mogą się powtarzać.`;
              etyk = "Liczba haseł";
            } else if (t === 4) {
              const m = r.int(3, 5), k = r.int(2, 3);
              cz = [m, ...Array(k).fill(10)];
              tresc = `Kod składa się z jednej litery ze zbioru $${zbiorLiter(m)}$, po której następują ${k} cyfry (każda od $0$ do $9$, cyfry mogą się powtarzać). Ile jest różnych kodów?`;
              krok = `Na pierwszym miejscu jest $${m}$ możliwości (litera), a na każdym z ${k} kolejnych miejsc $10$ możliwości (cyfra).`;
              etyk = "Liczba kodów";
            } else if (t === 6) {
              const m = r.int(3, 5), k = r.int(2, 3);
              cz = [m, m, ...Array(k).fill(10)];
              tresc = `Numer rejestracyjny składa się z dwóch liter ze zbioru $${zbiorLiter(m)}$, po których następują ${k} cyfry (każda od $0$ do $9$). Litery i cyfry mogą się powtarzać. Ile jest różnych numerów?`;
              krok = `Każda z dwóch liter ma $${m}$ możliwości, a każda z ${k} cyfr $10$ możliwości, niezależnie od pozostałych znaków.`;
              etyk = "Liczba numerów";
            } else {
              const m = r.int(3, 5), k = r.int(3, 4);
              cz = Array(k).fill(m);
              tresc = `Flaga składa się z ${k} poziomych pasków, a każdy z nich może być w jednym z ${m} kolorów. Kolory mogą się powtarzać. Ile jest różnych flag?`;
              krok = `Każdy z ${k} pasków można pomalować na $${m}$ sposobów, niezależnie od pozostałych.`;
              etyk = "Liczba flag";
            }
            const N = mnoz(cz);
            const wszystkieRowne = cz.every((x) => x === cz[0]);
            const zapis = wszystkieRowne ? `${prod(cz)} = ${cz[0]}^{${cz.length}} = ${sp(N)}` : `${prod(cz)} = ${sp(N)}`;
            return {
              tresc,
              pola: pole(etyk),
              odpowiedz: { w: q(N) },
              wynik: `$${sp(N)}$`,
              rozwiazanie: [krok, `Mnożymy liczby możliwości: $${zapis}$.`],
            };
          },
        },
        {
          id: "mnozenie-kostki",
          nazwa: "Dwie kostki do gry",
          opis: "Ile jest wyników rzutu dwiema kostkami (pary liczb oczek) o podanej własności: suma, parzystość.",
          generuj(r) {
            const tryb = r.int(0, 5);
            const wypisz = (par) => par.map(([a, b]) => `$(${a}, ${b})$`).join(", ");
            const para = [];
            for (let a = 1; a <= 6; a++) for (let b = 1; b <= 6; b++) para.push([a, b]);
            let tresc, N, rozw;
            const wstep = "Rzucamy dwa razy sześcienną kostką do gry i zapisujemy wynik jako parę liczb oczek (pierwszy rzut, drugi rzut).";
            if (tryb === 0) {
              const s = r.int(3, 11);
              const lista = para.filter(([a, b]) => a + b === s);
              N = lista.length;
              tresc = `${wstep} Ile jest wyników, w których suma oczek jest równa $${s}$?`;
              rozw = [`Wypisujemy wszystkie pary o sumie $${s}$: ${wypisz(lista)}.`, `Pary $(a, b)$ i $(b, a)$ to różne wyniki. Takich par jest $${N}$.`];
            } else if (tryb === 1) {
              const s = r.int(7, 10);
              const lista = para.filter(([a, b]) => a + b > s);
              N = lista.length;
              const ile = [], czesci = [];
              for (let t = s + 1; t <= 12; t++) {
                const c = para.filter(([a, b]) => a + b === t).length;
                ile.push(c);
                czesci.push(`suma $${t}$ – ${c} ${odm(c, "wynik", "wyniki", "wyników")}`);
              }
              tresc = `${wstep} Ile jest wyników, w których suma oczek jest większa od $${s}$?`;
              rozw = [`Liczymy osobno każdą możliwą sumę większą od $${s}$ (wypisując pary): ${czesci.join(", ")}.`, `Przypadki są rozłączne, więc dodajemy: $${ile.join(" + ")} = ${N}$.`];
            } else if (tryb === 2) {
              const dop = r.int(0, 1) === 0;
              N = dop ? 9 : 27;
              tresc = dop
                ? `${wstep} Ile jest wyników, w których iloczyn liczb oczek jest nieparzysty?`
                : `${wstep} Ile jest wyników, w których iloczyn liczb oczek jest parzysty?`;
              rozw = dop
                ? ["Iloczyn jest nieparzysty tylko wtedy, gdy obie liczby oczek są nieparzyste ($1$, $3$ albo $5$).", "W każdym rzucie są $3$ takie możliwości: $3\\cdot 3 = 9$."]
                : ["Wszystkich wyników jest $6\\cdot 6 = 36$.", "Iloczyn jest nieparzysty tylko wtedy, gdy obie liczby oczek są nieparzyste: $3\\cdot 3 = 9$ wyników.", "Pozostałe wyniki (iloczyn parzysty): $36 - 9 = 27$."];
            } else if (tryb === 4) {
              const k = r.int(1, 4), l = r.int(3, 6);
              N = (6 - k) * (l - 1);
              tresc = `${wstep} Ile jest wyników, w których w pierwszym rzucie wypadła liczba oczek większa od $${k}$, a w drugim rzucie liczba oczek mniejsza od $${l}$?`;
              rozw = [
                `Pierwszy rzut: liczby oczek od $${k + 1}$ do $6$ – $${6 - k}$ ${odm(6 - k, "możliwość", "możliwości", "możliwości")}.`,
                `Drugi rzut: liczby oczek od $1$ do $${l - 1}$ – $${l - 1}$ ${odm(l - 1, "możliwość", "możliwości", "możliwości")}.`,
                `Rzuty są niezależne, więc mnożymy: $${6 - k}\\cdot ${l - 1} = ${N}$.`,
              ];
            } else if (tryb === 5) {
              const d = r.pick([3, 4, 5]);
              const ile = [], czesci = [];
              for (let t = d; t <= 12; t += d) {
                const c = para.filter(([a, b]) => a + b === t).length;
                ile.push(c);
                czesci.push(`suma $${t}$ – ${c} ${odm(c, "wynik", "wyniki", "wyników")}`);
              }
              N = ile.reduce((a, b) => a + b, 0);
              tresc = `${wstep} Ile jest wyników, w których suma oczek jest podzielna przez $${d}$?`;
              rozw = [`Suma oczek jest liczbą od $2$ do $12$. Podzielne przez $${d}$ są sumy: ${czesci.join(", ")} (pary wypisujemy osobno dla każdej sumy).`, `Przypadki są rozłączne, więc dodajemy: $${ile.join(" + ")} = ${N}$.`];
            } else {
              const par = r.int(0, 1) === 0;
              N = 18;
              tresc = `${wstep} Ile jest wyników, w których suma oczek jest ${par ? "parzysta" : "nieparzysta"}?`;
              rozw = par
                ? ["Suma jest parzysta, gdy obie liczby oczek są nieparzyste albo obie są parzyste. To dwa rozłączne przypadki.", "Obie nieparzyste: $3\\cdot 3 = 9$. Obie parzyste: $3\\cdot 3 = 9$.", "Razem: $9 + 9 = 18$."]
                : ["Suma jest nieparzysta, gdy jedna liczba oczek jest parzysta, a druga nieparzysta. To dwa rozłączne przypadki.", "Pierwsza parzysta, druga nieparzysta: $3\\cdot 3 = 9$. Pierwsza nieparzysta, druga parzysta: $3\\cdot 3 = 9$.", "Razem: $9 + 9 = 18$."];
            }
            return { tresc, pola: pole("Liczba wyników"), odpowiedz: { w: q(N) }, wynik: `$${N}$`, rozwiazanie: rozw };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3.1 (część druga)
    {
      id: "dodawanie",
      nazwa: "Reguła dodawania",
      sciaga: [
        {
          nazwa: "Reguła dodawania",
          slownie: "Gdy wybieramy jedną rzecz z jednej z kilku grup, które nie mają wspólnych elementów, to liczby elementów w grupach dodajemy.",
          tex: "n=k_1+k_2+\\ldots+k_m",
          litery: "$n$ – liczba wszystkich możliwości, $k_1$ – liczba elementów pierwszej grupy, $k_2$ – drugiej itd.",
          przyklad: "W klasie jest $14$ dziewcząt i $12$ chłopców. Jedną osobę do reprezentowania klasy można wybrać na $14 + 12 = 26$ sposobów.",
          uwaga: "Grupy muszą być rozłączne. Jeśli coś należy do dwóch grup, policzysz to dwa razy.",
        },
        {
          nazwa: "Mnożyć czy dodawać?",
          slownie: "Kolejne wybory („najpierw to, potem tamto”) – mnożymy. Wybór jednej rzeczy z jednej z grup („to albo tamto”) – dodajemy.",
          przyklad: "Są $3$ koszulki i $4$ pary spodni. Strój (koszulka i spodnie) to $3\\cdot 4 = 12$ możliwości, a wybór jednej rzeczy (koszulki albo spodni) to $3 + 4 = 7$ możliwości.",
          uwaga: "Pytanie „ile jest strojów” i pytanie „ile jest rzeczy do wyboru” dają różne wyniki.",
        },
        {
          nazwa: "Podział na przypadki",
          slownie: "Gdy warunek jest trudny, podziel zadanie na rozłączne przypadki. W każdym przypadku policz możliwości (zwykle mnożeniem), a wyniki dodaj.",
          przyklad: "Liczby dwucyfrowe podzielne przez $5$ kończą się cyfrą $0$ albo $5$. Dla każdej z tych cyfr cyfra dziesiątek ma $9$ możliwości, więc jest $9 + 9 = 18$ takich liczb.",
          uwaga: "Przypadki nie mogą się pokrywać i muszą obejmować wszystkie możliwości.",
        },
        {
          nazwa: "Elementy wspólne",
          slownie: "Jeśli zbiory $A$ i $B$ mogą mieć wspólne elementy, to elementy wspólne zostały policzone dwa razy. Trzeba je raz odjąć.",
          tex: "|A\\cup B|=|A|+|B|-|A\\cap B|",
          litery: "$|A|$ – liczba elementów zbioru $A$, $A\\cup B$ – elementy należące do $A$ lub do $B$, $A\\cap B$ – należące do obu.",
          przyklad: "W klasie $18$ osób gra w piłkę, $15$ w siatkówkę, a $5$ w obie gry. W co najmniej jedną z gier gra $18 + 15 - 5 = 28$ osób.",
          uwaga: "Gdy zbiory są rozłączne, $|A\\cap B| = 0$ i zostaje zwykłe dodawanie.",
          rysunek: RYS.venn,
        },
        {
          nazwa: "Drogi w siatce ulic",
          slownie: "Idziesz z $A$ do $B$ tylko w prawo albo w górę. Do każdego skrzyżowania dochodzisz z lewej albo z dołu – to dwa rozłączne przypadki, więc liczby dróg dodajemy. Przy lewym i dolnym brzegu jest tylko $1$ droga.",
          przyklad: "Na rysunku do skrzyżowania w środku prowadzą $1 + 1 = 2$ drogi, do prawego środkowego $2 + 1 = 3$, a do $B$ jest $3 + 3 = 6$ dróg.",
          uwaga: "Zaczynaj od brzegu: wpisz $1$ przy $A$, w dolnym rzędzie i w lewej kolumnie. Potem wypełniaj kolejne skrzyżowania.",
          rysunek: RYS.siatka,
        },
      ],
      jak: [
        "Zdecyduj, czy chodzi o kolejne wybory (mnożymy), czy o wybór jednej rzeczy z kilku grup (dodajemy).",
        "Sprawdź, czy grupy są rozłączne. Jeśli nie, odejmij liczbę elementów wspólnych.",
        "Gdy warunek jest złożony, podziel zadanie na rozłączne przypadki i policz każdy z nich.",
        "Dodaj wyniki przypadków. W zadaniach mieszanych wykonuj dodawanie w nawiasie, a potem mnóż.",
      ],
      zadania: [
        {
          nr: "11",
          tresc: "W klasie jest $13$ dziewcząt i $15$ chłopców. Na zawody trzeba wybrać jedną osobę (dziewczynę albo chłopaka). Na ile sposobów można to zrobić? **Wybierz właściwą odpowiedź.**",
          opcje: ["$195$", "$28$", "$30$", "$14$"],
          poprawna: 1,
        },
        {
          nr: "12",
          tresc: "Na straganie są $6$ rodzaje jabłek, $4$ rodzaje gruszek i $5$ rodzajów śliwek. Klient kupuje owoce jednego rodzaju. Ile ma możliwości wyboru? **Wybierz właściwą odpowiedź.**",
          opcje: ["$15$", "$120$", "$10$", "$30$"],
          poprawna: 0,
        },
        {
          nr: "13",
          tresc: "Ile jest liczb dwucyfrowych, w których cyfra dziesiątek jest równa $3$ albo cyfra jedności jest równa $3$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$19$", "$20$", "$18$", "$10$"],
          poprawna: 2,
        },
        {
          nr: "14",
          tresc: "Ola ma $4$ pary spodni, $3$ spódnice i $5$ bluzek. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Jedną rzecz z dolnej części garderoby (spodnie albo spódnicę) może wybrać na $12$ sposobów.", litery: "PF", poprawna: 1 },
            { tekst: "Strój ze spodniami i bluzką może skompletować na $20$ sposobów.", litery: "PF", poprawna: 0 },
            { tekst: "Strój złożony z dolnej części garderoby (spodnie albo spódnica) i bluzki może skompletować na $35$ sposobów.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "15",
          tresc: "Numery autobusów w pewnym mieście są liczbami jednocyfrowymi albo dwucyfrowymi, od $1$ do $99$. Ile jest różnych numerów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$100$", "$90$", "$19$", "$99$"],
          poprawna: 3,
        },
        {
          nr: "16",
          tresc: "Ile jest liczb dwucyfrowych podzielnych przez $2$ albo przez $5$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$63$", "$54$", "$45$", "$27$"],
          poprawna: 1,
        },
        {
          nr: "17",
          tresc: "Ulice tworzą siatkę: $3$ ulice poziome i $3$ ulice pionowe, które przecinają się w $9$ skrzyżowaniach. Idziemy z lewego dolnego do prawego górnego skrzyżowania, w każdym kroku tylko w prawo albo w górę, od skrzyżowania do następnego. Ile jest różnych dróg? **Wybierz właściwą odpowiedź.**",
          opcje: ["$4$", "$6$", "$8$", "$9$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "18",
          punkty: 2,
          tresc: "W klasie jest $30$ uczniów. W piłkę nożną gra $18$ z nich, w siatkówkę $15$, a $5$ uczniów gra w obie dyscypliny. Ilu uczniów nie gra w żadną z tych dyscyplin? **Zapisz obliczenia.**",
          rozwiazanie: "Uczniów, którzy grają w co najmniej jedną dyscyplinę, liczymy ze wzoru na sumę zbiorów: $18 + 15 - 5 = 28$ (osoby grające w obie dyscypliny policzyliśmy dwa razy).\n\nUczniów, którzy nie grają w żadną dyscyplinę: $30 - 28 = 2$.\n\nOdpowiedź: $2$ uczniów.",
        },
        {
          nr: "19",
          punkty: 3,
          tresc: "Ile jest liczb trzycyfrowych, w których wszystkie cyfry są nieparzyste albo wszystkie cyfry są parzyste? **Zapisz obliczenia.**",
          rozwiazanie: "Rozważamy dwa rozłączne przypadki (liczba nie może mieć jednocześnie samych cyfr parzystych i samych nieparzystych).\n\nSame cyfry nieparzyste: każda z trzech cyfr ma $5$ możliwości ($1$, $3$, $5$, $7$, $9$), więc $5\\cdot 5\\cdot 5 = 125$.\n\nSame cyfry parzyste: cyfra setek ma $4$ możliwości ($2$, $4$, $6$, $8$, bo nie może być zerem), a pozostałe cyfry po $5$ możliwości, więc $4\\cdot 5\\cdot 5 = 100$.\n\nPrzypadki dodajemy: $125 + 100 = 225$.\n\nOdpowiedź: $225$.",
        },
        {
          nr: "20",
          punkty: 3,
          tresc: "Ulice tworzą siatkę: $3$ ulice poziome i $4$ ulice pionowe, które przecinają się w $12$ skrzyżowaniach. Idziemy z lewego dolnego do prawego górnego skrzyżowania, w każdym kroku tylko w prawo albo w górę, od skrzyżowania do następnego. Oblicz, ile jest różnych dróg. **Zapisz obliczenia.**",
          rozwiazanie: "Do każdego skrzyżowania można dojść z lewej albo z dołu, więc liczby dróg dodajemy.\n\nPrzy dolnym brzegu i przy lewym brzegu jest po $1$ drodze.\n\nDolny rząd: $1$, $1$, $1$, $1$.\n\nŚrodkowy rząd: $1$, $1 + 1 = 2$, $2 + 1 = 3$, $3 + 1 = 4$.\n\nGórny rząd: $1$, $1 + 2 = 3$, $3 + 3 = 6$, $6 + 4 = 10$.\n\nOdpowiedź: jest $10$ dróg.",
        },
      ],
      generatory: [
        {
          id: "dodawanie-oferta",
          nazwa: "Wybór z oferty",
          opis: "Ile jest możliwości wyboru z kilku grup: jedna pozycja z całej oferty albo zestaw „napój i deser”.",
          generuj(r) {
            const NAPOJE = [["herbat", "herbata"], ["kaw", "kawa"], ["soków", "sok"], ["lemoniad", "lemoniada"]];
            const DESERY = [["ciast", "ciasta"], ["deserów", "deseru"], ["serników", "sernika"], ["pączków", "pączka"]];
            const rodz = (x) => odm(x, "rodzaj", "rodzaje", "rodzajów");
            const tryb = r.int(0, 1);
            if (tryb === 0) {
              const grupy = r.shuffle([...NAPOJE, ...DESERY].map((g) => g[0])).slice(0, 3);
              const n = grupy.map(() => r.int(2, 9));
              const N = n[0] + n[1] + n[2];
              const opis = lista(n.map((x, i) => `${x} ${rodz(x)} ${grupy[i]}`));
              return {
                tresc: `W kawiarni można wybrać: ${opis}. Klient wybiera jedną pozycję z całej oferty. Na ile sposobów może to zrobić?`,
                pola: pole("Liczba sposobów"),
                odpowiedz: { w: q(N) },
                wynik: `$${N}$`,
                rozwiazanie: [
                  "Klient wybiera jedną rzecz z jednej z trzech grup, które nie mają wspólnych elementów, więc liczby możliwości dodajemy.",
                  `$${n.join(" + ")} = ${N}$.`,
                ],
              };
            }
            const [d1, d2] = r.shuffle(NAPOJE).slice(0, 2);
            const f = r.pick(DESERY);
            const [a, b, c] = [r.int(2, 9), r.int(2, 9), r.int(2, 9)];
            const N = (a + b) * c;
            return {
              tresc: `W kawiarni można wybrać: ${a} ${rodz(a)} ${d1[0]}, ${b} ${rodz(b)} ${d2[0]} i ${c} ${rodz(c)} ${f[0]}. Zestaw składa się z jednego napoju (${d1[1]} albo ${d2[1]}) i jednego ${f[1]}. Ile jest różnych zestawów?`,
              pola: pole("Liczba zestawów"),
              odpowiedz: { w: q(N) },
              wynik: `$${N}$`,
              rozwiazanie: [
                `Napój wybieramy z jednej z dwóch grup (${d1[1]} albo ${d2[1]}), więc liczby możliwości dodajemy: $${a} + ${b} = ${a + b}$.`,
                `Do napoju dobieramy jedną pozycję z trzeciej grupy ($${c}$ możliwości), więc mnożymy: $${a + b}\\cdot ${c} = ${N}$.`,
              ],
            };
          },
        },
        {
          id: "dodawanie-wspolne",
          nazwa: "Zbiory i podzielność",
          opis: "Zadania z elementami wspólnymi: uczniowie uczący się języków albo liczby podzielne przez a lub przez b.",
          generuj(r) {
            const tryb = r.int(0, 2);
            if (tryb < 2) {
              const c = r.int(5, 8), a = r.int(c + 2, 18), b = r.int(c + 2, 18);
              const suma = a + b - c;
              const N = suma + (tryb === 1 ? r.int(3, 12) : r.int(0, 8));
              const wsp = `W klasie jest ${N} uczniów. ${a} osób uczy się angielskiego, ${b} osób – niemieckiego, a ${c} osób uczy się obu tych języków.`;
              const rozw = [
                `Osoby uczące się obu języków policzyliśmy dwa razy, więc co najmniej jednego języka uczy się $${a} + ${b} - ${c} = ${suma}$ osób.`,
              ];
              if (tryb === 1) rozw.push(`Żadnego z języków nie uczy się $${N} - ${suma} = ${N - suma}$ osób.`);
              const wynik = tryb === 1 ? N - suma : suma;
              return {
                tresc: `${wsp} ${tryb === 1 ? "Ile osób nie uczy się żadnego z tych języków?" : "Ile osób uczy się co najmniej jednego z tych języków?"}`,
                pola: pole("Liczba osób"),
                odpowiedz: { w: q(wynik) },
                wynik: `$${wynik}$`,
                rozwiazanie: rozw,
              };
            }
            for (;;) {
              const a = r.int(2, 6), b = r.int(a + 1, 7);
              if (b % a === 0) continue;
              const N = r.pick([30, 40, 50, 60, 100]);
              const l = (a * b) / nwd(a, b);
              const x = Math.floor(N / a), y = Math.floor(N / b), z = Math.floor(N / l);
              const wynik = x + y - z;
              const podz = (d, k) => `Przez $${d}$ dzieli się $${k}$ liczb (bo $${N} = ${d}\\cdot ${k}${N - d * k > 0 ? ` + ${N - d * k}` : ""}$).`;
              return {
                tresc: `Ile spośród liczb naturalnych od $1$ do $${N}$ jest podzielnych przez $${a}$ lub przez $${b}$ (albo przez obie te liczby)?`,
                pola: pole("Liczba liczb"),
                odpowiedz: { w: q(wynik) },
                wynik: `$${wynik}$`,
                rozwiazanie: [
                  podz(a, x),
                  podz(b, y),
                  `Liczby podzielne przez $${a}$ i przez $${b}$ są podzielne przez $${l}$ – jest ich $${z}$ i policzyliśmy je dwa razy.`,
                  `Razem: $${x} + ${y} - ${z} = ${wynik}$.`,
                ],
              };
            }
          },
        },
        {
          id: "dodawanie-siatka",
          nazwa: "Drogi w siatce ulic",
          opis: "Ile jest dróg z jednego rogu siatki ulic do przeciwnego, gdy idziesz tylko w prawo i w górę (dodawanie liczby dróg).",
          generuj(r) {
            const m = r.int(2, 7), n = r.int(2, 7);
            const g = siatkaDrog(m, n);
            const N = g[m - 1][n - 1];
            const rzad = (j) => g[j].join(", ");
            const rozw = [
              "Do każdego skrzyżowania można dojść z lewej albo z dołu, więc liczby dróg dodajemy. Przy dolnym i lewym brzegu jest po $1$ drodze.",
              `Dolny rząd: $${rzad(0)}$.`,
            ];
            for (let j = 1; j < m; j++) rozw.push(`${j + 1}. rząd od dołu: $${rzad(j)}$ (każda liczba to suma liczby z lewej i liczby z dołu).`);
            rozw.push(`W prawym górnym rogu jest $${N}$.`);
            return {
              tresc: `Ulice tworzą siatkę: ${m} ${odm(m, "ulica", "ulice", "ulic")} poziom${m < 5 ? "e" : "ych"} i ${n} ${odm(n, "ulica", "ulice", "ulic")} pionow${n < 5 ? "e" : "ych"}, które przecinają się w ${m * n} skrzyżowaniach. Idziemy z lewego dolnego do prawego górnego skrzyżowania, w każdym kroku tylko w prawo albo w górę, od skrzyżowania do następnego. Ile jest różnych dróg?`,
              pola: pole("Liczba dróg"),
              odpowiedz: { w: q(N) },
              wynik: `$${N}$`,
              rozwiazanie: rozw,
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3.2 (część pierwsza)
    {
      id: "ustawianie",
      nazwa: "Zadania kombinatoryczne – ustawianie w rzędzie",
      sciaga: [
        {
          nazwa: "Ustawianie w rzędzie",
          slownie: "Na pierwszym miejscu możemy postawić dowolny z $n$ elementów, na drugim jeden z $n-1$ pozostałych itd. Wszystkich ustawień $n$ różnych elementów jest $n!$ (czytamy „$n$ silnia”).",
          tex: "n!=n\\cdot(n-1)\\cdot\\ldots\\cdot2\\cdot1",
          litery: "$n$ – liczba różnych elementów ustawianych w rzędzie.",
          przyklad: "Cztery osoby w kolejce można ustawić na $4! = 4\\cdot 3\\cdot 2\\cdot 1 = 24$ sposoby, a pięć osób na $5! = 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1 = 120$.",
          uwaga: "Silnia rośnie bardzo szybko: $6! = 720$, $7! = 5040$. Zawsze możesz wymnożyć kolejne liczby zamiast pisać silnię.",
          rysunek: RYS.silnia,
        },
        {
          nazwa: "Wybór z kolejnością",
          slownie: "Gdy z $n$ elementów ustawiamy w rzędzie tylko $k$ i kolejność ma znaczenie, mnożymy $k$ kolejnych malejących liczb, zaczynając od $n$.",
          tex: "n\\cdot(n-1)\\cdot\\ldots\\cdot(n-k+1)",
          litery: "$n$ – liczba wszystkich elementów, $k$ – liczba wybieranych elementów (czynników jest $k$).",
          przyklad: "Z $8$ biegaczy wyłaniamy medalistów (złoto, srebro, brąz): $8\\cdot 7\\cdot 6 = 336$ sposobów.",
          uwaga: "Ostatni czynnik to $n-k+1$, a nie $n-k$. Czynników ma być dokładnie $k$.",
          rysunek: RYS.podium,
        },
        {
          nazwa: "Stałe miejsce i „obok siebie”",
          slownie: "Gdy jeden element ma ustalone miejsce, ustawiamy tylko pozostałe. Gdy dwa elementy mają stać obok siebie, traktujemy je jak jeden element, a na końcu mnożymy przez $2$ (dwie kolejności w parze).",
          tex: "(n-1)!\\qquad 2\\cdot(n-1)!",
          litery: "$(n-1)!$ – ustawienia z jednym elementem na ustalonym miejscu, $2\\cdot(n-1)!$ – z dwoma elementami obok siebie.",
          przyklad: "Pięć osób, Ania stoi pierwsza: $4! = 4\\cdot 3\\cdot 2\\cdot 1 = 24$. Ania i Bartek obok siebie: $2\\cdot 4! = 48$.",
          uwaga: "Dla „nie stoją obok siebie” policz wszystkie ustawienia i odejmij te, w których stoją obok siebie.",
          rysunek: RYS.obok,
        },
        {
          nazwa: "Dwie grupy, każda razem",
          slownie: "Gdy osoby (albo rzeczy) z każdej grupy mają stać razem, każdą grupę traktujemy jak jeden blok. Ustawiamy bloki, a potem osoby wewnątrz każdego bloku.",
          przyklad: "Na półce stoją $3$ książki z matematyki i $2$ z polskiego, każda grupa razem. Bloki ustawiamy na $2$ sposoby, matematykę na $3\\cdot 2\\cdot 1 = 6$, polski na $2\\cdot 1 = 2$. Razem $2\\cdot 6\\cdot 2 = 24$.",
          uwaga: "Nie zapomnij o ustawieniu samych bloków: tu $2$ bloki, czyli $2$ możliwości.",
        },
      ],
      jak: [
        "Sprawdź, czy elementy są różne i czy liczy się kolejność.",
        "Dla warunku „ten element na ustalonym miejscu” ustaw go najpierw, potem pozostałe.",
        "Dla warunku „obok siebie” połącz dwa elementy w jeden, policz ustawienia i pomnóż przez $2$.",
        "Dla warunku „nie obok siebie” od wszystkich ustawień odejmij te z elementami obok siebie.",
      ],
      zadania: [
        {
          nr: "21",
          tresc: "Na półce ustawiamy w rzędzie $5$ różnych książek. Ile jest różnych ustawień? **Wybierz właściwą odpowiedź.**",
          opcje: ["$25$", "$24$", "$120$", "$15$"],
          poprawna: 2,
        },
        {
          nr: "22",
          tresc: "W finale biegu jest $10$ zawodników i nie ma remisów. Na ile sposobów można obsadzić trzy miejsca na podium (złoty, srebrny i brązowy medal)? **Wybierz właściwą odpowiedź.**",
          opcje: ["$30$", "$120$", "$1000$", "$720$"],
          poprawna: 3,
        },
        {
          nr: "23",
          tresc: "Sześć osób ustawia się w kolejce, przy czym Ola ma stać na jej początku. Ile jest różnych ustawień? **Wybierz właściwą odpowiedź.**",
          opcje: ["$720$", "$120$", "$30$", "$24$"],
          poprawna: 1,
        },
        {
          nr: "24",
          tresc: "Cztery osoby, wśród nich Ala i Bartek, ustawiają się w rzędzie. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Wszystkich ustawień jest $16$.", litery: "PF", poprawna: 1 },
            { tekst: "Ustawień, w których Ala stoi pierwsza, jest $6$.", litery: "PF", poprawna: 0 },
            { tekst: "Ustawień, w których Ala i Bartek stoją obok siebie, jest $12$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "25",
          tresc: "Ile jest różnych trzyliterowych ciągów o wszystkich literach różnych, które można utworzyć z liter $A$, $B$, $C$, $D$, $E$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$60$", "$125$", "$10$", "$20$"],
          poprawna: 0,
        },
        {
          nr: "26",
          tresc: "Pięć osób, wśród nich Ala, ustawia się w rzędzie. Ala ma stać na jednym z dwóch końców rzędu (pierwsza albo ostatnia). Ile jest takich ustawień? **Wybierz właściwą odpowiedź.**",
          opcje: ["$24$", "$48$", "$96$", "$120$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "27",
          punkty: 2,
          tresc: "Sześcioro dzieci ustawia się w kolejce. Oblicz, ile jest wszystkich możliwych ustawień oraz w ilu z nich najmłodsze dziecko stoi na końcu kolejki. **Zapisz obliczenia.**",
          rozwiazanie: "Wszystkich ustawień sześciu różnych dzieci jest $6! = 6\\cdot 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1 = 720$.\n\nGdy najmłodsze dziecko stoi na końcu, jego miejsce jest ustalone. Pozostałe pięcioro dzieci ustawiamy dowolnie: $5! = 120$.\n\nOdpowiedź: wszystkich ustawień jest $720$, a z najmłodszym dzieckiem na końcu $120$.",
        },
        {
          nr: "28",
          punkty: 3,
          tresc: "Siedem osób, wśród nich Ania i Basia, ustawia się w rzędzie. Oblicz, w ilu ustawieniach Ania i Basia stoją obok siebie oraz w ilu nie stoją obok siebie. **Zapisz obliczenia.**",
          rozwiazanie: "Ania i Basia obok siebie: traktujemy je jak jeden element. Razem z pozostałymi pięcioma osobami mamy $6$ elementów, które ustawiamy na $6! = 6\\cdot 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1 = 720$ sposobów.\n\nW parze Ania i Basia mogą stać na $2$ sposoby (Ania z lewej albo Basia z lewej), więc ustawień jest $2\\cdot 720 = 1440$.\n\nWszystkich ustawień siedmiu osób jest $7! = 7\\cdot 6\\cdot 5\\cdot 4\\cdot 3\\cdot 2\\cdot 1 = 5040$.\n\nUstawień, w których nie stoją obok siebie: $5040 - 1440 = 3600$.\n\nOdpowiedź: obok siebie $1440$, nie obok siebie $3600$.",
        },
        {
          nr: "29",
          punkty: 3,
          tresc: "Na półce ustawiamy w rzędzie $3$ różne książki z matematyki i $2$ różne książki z polskiego. Oblicz, na ile sposobów można je ustawić tak, aby książki z matematyki stały obok siebie i książki z polskiego też stały obok siebie. **Zapisz obliczenia.**",
          rozwiazanie: "Książki z matematyki tworzą jeden blok, a książki z polskiego drugi blok.\n\nDwa bloki można ustawić na $2$ sposoby (matematyka z lewej albo polski z lewej).\n\nWewnątrz bloku z matematyki: $3\\cdot 2\\cdot 1 = 6$ ustawień.\n\nWewnątrz bloku z polskiego: $2\\cdot 1 = 2$ ustawienia.\n\nWszystkie ustawienia: $2\\cdot 6\\cdot 2 = 24$.\n\nOdpowiedź: $24$ sposoby.",
        },
      ],
      generatory: [
        {
          id: "ustawianie-silnia",
          nazwa: "Ustawianie osób",
          opis: "Ile jest ustawień w rzędzie: wszystkich, z osobą na ustalonym miejscu, z dwiema osobami obok siebie albo nie obok siebie.",
          generuj(r) {
            const n = r.int(4, 7);
            const tryb = r.int(0, 3);
            const osoby = odm(n, "osoba", "osoby", "osób");
            const [A, B] = r.pick([["Ania", "Bartek"], ["Celina", "Darek"], ["Ewa", "Franek"]]);
            const wstep = tryb === 0 ? `Ustawiamy w rzędzie ${n} ${osoby}.` : `Ustawiamy w rzędzie ${n} ${osoby}, wśród których są ${A} i ${B}.`;
            let pyt, wynik, rozw;
            const w = sil(n);
            const m = sil(n - 1);
            if (tryb === 0) {
              pyt = "Ile jest wszystkich możliwych ustawień?";
              wynik = w;
              rozw = [
                `Na pierwszym miejscu można ustawić dowolną z $${n}$ osób, na drugim jedną z $${n - 1}$ pozostałych itd.`,
                `$${n}! = ${prod(odN(n))} = ${sp(w)}$.`,
              ];
            } else if (tryb === 1) {
              const gdzie = r.pick(["na pierwszym miejscu", "na ostatnim miejscu"]);
              pyt = `Ile jest ustawień, w których ${A} stoi ${gdzie}?`;
              wynik = m;
              rozw = [
                `Miejsce jednej osoby jest ustalone, więc ustawiamy tylko pozostałe ${n - 1} ${odm(n - 1, "osoba", "osoby", "osób")}.`,
                `$${n - 1}! = ${prod(odN(n - 1))} = ${sp(m)}$.`,
              ];
            } else if (tryb === 2) {
              pyt = `Ile jest ustawień, w których ${A} i ${B} stoją obok siebie?`;
              wynik = 2 * m;
              rozw = [
                `${A} i ${B} tworzą jedną parę. Razem z pozostałymi osobami mamy ${n - 1} elementów, które ustawiamy na $${n - 1}! = ${prod(odN(n - 1))} = ${sp(m)}$ sposobów.`,
                `W parze mogą stać na $2$ sposoby (${A} z lewej albo ${B} z lewej): $2\\cdot ${sp(m)} = ${sp(wynik)}$.`,
              ];
            } else {
              pyt = `Ile jest ustawień, w których ${A} i ${B} nie stoją obok siebie?`;
              wynik = w - 2 * m;
              rozw = [
                `Wszystkich ustawień jest $${n}! = ${prod(odN(n))} = ${sp(w)}$.`,
                `Ustawień, w których ${A} i ${B} stoją obok siebie, jest $2\\cdot ${n - 1}! = 2\\cdot ${prod(odN(n - 1))} = 2\\cdot ${sp(m)} = ${sp(2 * m)}$.`,
                `Pozostałe ustawienia: $${sp(w)} - ${sp(2 * m)} = ${sp(wynik)}$.`,
              ];
            }
            return {
              tresc: `${wstep} ${pyt}`,
              pola: pole("Liczba ustawień"),
              odpowiedz: { w: q(wynik) },
              wynik: `$${sp(wynik)}$`,
              rozwiazanie: rozw,
            };
          },
        },
        {
          id: "ustawianie-miejsca",
          nazwa: "Funkcje i miejsca na podium",
          opis: "Z n osób wybierasz k osób na różne funkcje albo miejsca – kolejność ma znaczenie.",
          generuj(r) {
            const n = r.int(6, 15);
            const k = r.int(2, 4);
            let tresc;
            if (k === 2) tresc = `Z ${n} osób wybieramy przewodniczącego i jego zastępcę (jedna osoba nie może pełnić obu funkcji). Na ile sposobów można to zrobić?`;
            else if (k === 3) tresc = `W biegu startuje ${n} zawodników. Na ile sposobów można obsadzić miejsca na podium (1., 2. i 3. miejsce), jeśli nie ma remisów?`;
            else tresc = `Z ${n} członków klubu wybieramy zarząd: prezesa, wiceprezesa, skarbnika i sekretarza (każdą funkcję pełni inna osoba). Na ile sposobów można to zrobić?`;
            const cz = Array.from({ length: k }, (_, i) => n - i);
            const N = mnoz(cz);
            return {
              tresc,
              pola: pole("Liczba sposobów"),
              odpowiedz: { w: q(N) },
              wynik: `$${sp(N)}$`,
              rozwiazanie: [
                `Kolejność ma znaczenie, a nikt nie może pełnić dwóch funkcji. Pierwszą funkcję można obsadzić na $${n}$ sposobów, drugą na $${n - 1}$, a każdą kolejną o jeden sposób mniej.`,
                `Mnożymy $${k}$ liczby: $${prod(cz)} = ${sp(N)}$.`,
              ],
            };
          },
        },
        {
          id: "ustawianie-bloki",
          nazwa: "Dwie grupy obok siebie",
          opis: "Ile jest ustawień na półce, gdy książki z każdego przedmiotu mają stać razem (dwa bloki).",
          generuj(r) {
            const a = r.int(2, 4), b = r.int(2, 4);
            const N = 2 * sil(a) * sil(b);
            const [p1, p2] = r.pick([["matematyki", "polskiego"], ["historii", "geografii"], ["angielskiego", "niemieckiego"], ["fizyki", "chemii"]]);
            const ks = (x) => odm(x, "", "różne książki", "różnych książek");
            return {
              tresc: `Na półce ustawiamy w rzędzie ${a} ${ks(a)} z ${p1} i ${b} ${ks(b)} z ${p2}. Ile jest ustawień, w których książki z ${p1} stoją obok siebie i książki z ${p2} też stoją obok siebie?`,
              pola: pole("Liczba ustawień"),
              odpowiedz: { w: q(N) },
              wynik: `$${N}$`,
              rozwiazanie: [
                "Książki z każdego przedmiotu tworzą jeden blok. Dwa bloki można ustawić na $2$ sposoby.",
                `Wewnątrz pierwszego bloku: $${a}! = ${prod(odN(a))} = ${sil(a)}$ ${odm(sil(a), "ustawienie", "ustawienia", "ustawień")}. Wewnątrz drugiego bloku: $${b}! = ${prod(odN(b))} = ${sil(b)}$ ${odm(sil(b), "ustawienie", "ustawienia", "ustawień")}.`,
                `Razem: $2\\cdot ${sil(a)}\\cdot ${sil(b)} = ${N}$.`,
              ],
            };
          },
        },
      ],
    },

    // ------------------------------------------------------------------ 3.2 (część druga)
    {
      id: "liczby",
      nazwa: "Zadania kombinatoryczne – liczby, kody, dopełnienie",
      sciaga: [
        {
          nazwa: "Liczby wielocyfrowe",
          slownie: "Pierwsza cyfra liczby wielocyfrowej nie może być zerem, więc ma $9$ możliwości. Każda następna cyfra ma $10$ możliwości, jeśli cyfry mogą się powtarzać.",
          tex: "9\\cdot10\\cdot10\\cdot\\ldots\\cdot10",
          litery: "Pierwszy czynnik to cyfra na pierwszym miejscu ($1$–$9$), pozostałe to kolejne cyfry ($0$–$9$).",
          przyklad: "Liczb trzycyfrowych jest $9\\cdot 10\\cdot 10 = 900$. Liczb trzycyfrowych o różnych cyfrach jest $9\\cdot 9\\cdot 8 = 648$.",
          uwaga: "Przy różnych cyfrach drugi czynnik to $9$, bo zero wolno już użyć, ale nie wolno powtórzyć pierwszej cyfry.",
          rysunek: RYS.kratki900,
        },
        {
          nazwa: "Warunek na ostatnią cyfrę",
          slownie: "Gdy liczba ma być parzysta albo podzielna przez $5$, najpierw wybierz ostatnią cyfrę, potem pierwszą, a na końcu środkowe. Zaczynaj od miejsca z największym ograniczeniem.",
          przyklad: "Trzycyfrowe liczby parzyste: ostatnia cyfra $0$, $2$, $4$, $6$ lub $8$ ($5$ możliwości), pierwsza $9$, środkowa $10$. Razem $5\\cdot 9\\cdot 10 = 450$.",
          uwaga: "Liczby podzielne przez $5$ kończą się cyfrą $0$ albo $5$ (dwie możliwości).",
          rysunek: RYS.kratkiParz,
        },
        {
          nazwa: "Parzysta liczba o różnych cyfrach",
          slownie: "Gdy cyfry mają być różne, a liczba parzysta, zero na końcu zmienia liczbę możliwości pierwszej cyfry. Dlatego rozważ dwa przypadki: ostatnia cyfra to $0$ albo ostatnia cyfra to $2$, $4$, $6$, $8$. Najpierw wybierz ostatnią cyfrę, potem pierwszą.",
          przyklad: "Trzycyfrowe liczby parzyste o różnych cyfrach. Ostatnia cyfra $0$: $9\\cdot 8 = 72$. Ostatnia cyfra $2$, $4$, $6$ albo $8$ ($4$ możliwości): pierwsza cyfra ma $8$ możliwości (nie $0$ i nie ostatnia), środkowa $8$, więc $4\\cdot 8\\cdot 8 = 256$. Razem $72 + 256 = 328$.",
          uwaga: "Gdy ostatnia cyfra jest zerem, pierwsza cyfra ma $9$ możliwości. Gdy nie jest zerem, tylko $8$.",
        },
        {
          nazwa: "Suma i iloczyn cyfr",
          slownie: "Gdy suma cyfr ma być równa danej liczbie, rozważ po kolei możliwe pierwsze cyfry i dla każdej policz pozostałe. Iloczyn cyfr jest nieparzysty tylko wtedy, gdy wszystkie cyfry są nieparzyste. Iloczyn cyfr jest równy $0$, gdy którakolwiek cyfra jest zerem (użyj dopełnienia).",
          przyklad: "Liczby trzycyfrowe o sumie cyfr $3$: pierwsza cyfra $1$ – pozostałe mają sumę $2$ ($02$, $11$, $20$), czyli $3$ liczby; pierwsza $2$ – pozostałe $01$, $10$, czyli $2$ liczby; pierwsza $3$ – liczba $300$. Razem $3 + 2 + 1 = 6$.",
          uwaga: "Iloczyn cyfr trzycyfrowej liczby jest nieparzysty w $5\\cdot 5\\cdot 5 = 125$ przypadkach (każda cyfra ze zbioru $1$, $3$, $5$, $7$, $9$).",
        },
        {
          nazwa: "Metoda dopełnienia",
          slownie: "Przy warunkach „co najmniej jeden” albo „nie wszystkie” policz wszystkie możliwości i odejmij te, które warunku nie spełniają.",
          tex: "n=N-N_0",
          litery: "$n$ – szukana liczba możliwości, $N$ – liczba wszystkich możliwości, $N_0$ – liczba możliwości bez żądanej cechy.",
          przyklad: "Liczb trzycyfrowych z co najmniej jedną cyfrą $7$ jest $900 - 8\\cdot 9\\cdot 9 = 900 - 648 = 252$.",
          uwaga: "W liczbie bez cyfry $7$ pierwsza cyfra ma $8$ możliwości (nie $0$ i nie $7$), a pozostałe po $9$.",
          rysunek: RYS.dopelnienie,
        },
        {
          nazwa: "Pary bez kolejności",
          slownie: "Gdy z $n$ osób lub drużyn wybieramy pary, a kolejność w parze nie ma znaczenia, każdą parę policzymy dwa razy. Dlatego dzielimy przez $2$.",
          tex: "\\frac{n(n-1)}{2}",
          litery: "$n$ – liczba osób (drużyn).",
          przyklad: "W turnieju gra $6$ drużyn, każda z każdą jeden mecz: $\\frac{6\\cdot 5}{2} = 15$ meczów.",
          uwaga: "Gdy każda para gra mecz i rewanż, nie dzielimy przez $2$: jest $n(n-1)$ meczów.",
          rysunek: RYS.pary,
        },
        {
          nazwa: "Wybór osób: funkcje, pary, reprezentacja",
          slownie: "Gdy osoby dostają różne funkcje (przewodniczący i zastępca), kolejność ma znaczenie – mnożymy. Gdy wybieramy tylko parę osób, kolejność nie ma znaczenia – dzielimy przez $2$. Gdy wybieramy po jednej osobie z dwóch grup, mnożymy liczby osób w grupach.",
          przyklad: "W klasie jest $12$ dziewcząt i $10$ chłopców. Para (dziewczyna, chłopak): $12\\cdot 10 = 120$. Przewodniczący i zastępca: $22\\cdot 21 = 462$. Dwie osoby na dyżur: $\\frac{22\\cdot 21}{2} = 231$.",
          uwaga: "Dyżur dwóch osób to $231$, a nie $462$: parę „Ala i Ola” liczymy raz.",
        },
      ],
      jak: [
        "Zapisz, ile jest miejsc (cyfr, znaków) i co wolno na każdym z nich wstawić.",
        "Zacznij od miejsca z największym ograniczeniem (np. ostatnia cyfra parzysta, pierwsza cyfra różna od $0$).",
        "Pomnóż liczby możliwości. Przy warunku „co najmniej jeden” rozważ dopełnienie.",
        "Sprawdź, czy dzielenie przez $2$ jest potrzebne (pary bez kolejności).",
      ],
      zadania: [
        {
          nr: "30",
          tresc: "Ile jest liczb naturalnych czterocyfrowych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$9999$", "$6561$", "$9000$", "$10\\,000$"],
          poprawna: 2,
        },
        {
          nr: "31",
          tresc: "Ile jest liczb trzycyfrowych o wszystkich cyfrach różnych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$720$", "$648$", "$729$", "$504$"],
          poprawna: 1,
        },
        {
          nr: "32",
          tresc: "Ile jest liczb trzycyfrowych nieparzystych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$500$", "$405$", "$900$", "$450$"],
          poprawna: 3,
        },
        {
          nr: "33",
          tresc: "Z cyfr $1$, $2$, $3$, $4$, $5$ tworzymy liczby trzycyfrowe. **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Gdy cyfry mogą się powtarzać, takich liczb jest $125$.", litery: "PF", poprawna: 0 },
            { tekst: "Gdy cyfry nie mogą się powtarzać, takich liczb jest $60$.", litery: "PF", poprawna: 0 },
            { tekst: "Gdy cyfry nie mogą się powtarzać, liczb parzystych jest $36$.", litery: "PF", poprawna: 1 },
          ],
        },
        {
          nr: "34",
          tresc: "W turnieju szachowym gra $8$ zawodników i każdy gra z każdym jedną partię. Ile partii zostanie rozegranych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$56$", "$16$", "$28$", "$64$"],
          poprawna: 2,
        },
        {
          nr: "35",
          tresc: "Ile jest liczb trzycyfrowych, w zapisie których występuje co najmniej jedna cyfra $0$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$729$", "$171$", "$100$", "$271$"],
          poprawna: 1,
        },
        {
          nr: "36",
          tresc: "Kod PIN składa się z $4$ cyfr (każda od $0$ do $9$), przy czym wszystkie cyfry są różne. Ile jest takich kodów? **Wybierz właściwą odpowiedź.**",
          opcje: ["$5\\,040$", "$10\\,000$", "$9\\,000$", "$4\\,536$"],
          poprawna: 0,
        },
        {
          nr: "37",
          tresc: "Z cyfr $0$, $1$, $2$, $3$ tworzymy liczby trzycyfrowe (zero nie może być pierwszą cyfrą). **Dla każdego zdania wybierz P, jeśli jest prawdziwe, albo F, jeśli jest fałszywe.**",
          czesci: [
            { tekst: "Gdy cyfry mogą się powtarzać, takich liczb jest $48$.", litery: "PF", poprawna: 0 },
            { tekst: "Gdy cyfry nie mogą się powtarzać, takich liczb jest $24$.", litery: "PF", poprawna: 1 },
            { tekst: "Gdy cyfry mogą się powtarzać, liczb parzystych jest $24$.", litery: "PF", poprawna: 0 },
          ],
        },
        {
          nr: "38",
          tresc: "Ile jest liczb trzycyfrowych, w których suma cyfr jest równa $3$? **Wybierz właściwą odpowiedź.**",
          opcje: ["$3$", "$6$", "$9$", "$10$"],
          poprawna: 1,
        },
        {
          nr: "39",
          tresc: "Ile jest liczb trzycyfrowych, których iloczyn cyfr jest liczbą nieparzystą? **Wybierz właściwą odpowiedź.**",
          opcje: ["$125$", "$225$", "$450$", "$500$"],
          poprawna: 0,
        },
        {
          nr: "40",
          tresc: "W turnieju gra $10$ drużyn. Każda drużyna rozgrywa z każdą inną dwa mecze: mecz u siebie i rewanż u rywala. Ile meczów zostanie rozegranych? **Wybierz właściwą odpowiedź.**",
          opcje: ["$45$", "$90$", "$100$", "$20$"],
          poprawna: 1,
        },
      ],
      otwarte: [
        {
          nr: "41",
          punkty: 2,
          tresc: "Ile jest liczb pięciocyfrowych podzielnych przez $5$? **Zapisz obliczenia.**",
          rozwiazanie: "Liczba podzielna przez $5$ kończy się cyfrą $0$ albo $5$ – ostatnia cyfra ma $2$ możliwości.\n\nPierwsza cyfra nie może być zerem – ma $9$ możliwości.\n\nKażda z trzech cyfr środkowych ma $10$ możliwości.\n\nLiczba takich liczb: $9\\cdot 10\\cdot 10\\cdot 10\\cdot 2 = 18\\,000$.\n\nOdpowiedź: $18\\,000$.",
        },
        {
          nr: "42",
          punkty: 3,
          tresc: "Z cyfr $1$, $2$, $3$, $4$, $5$ tworzymy liczby czterocyfrowe o cyfrach różnych. Oblicz, ile jest wszystkich takich liczb, ile z nich jest parzystych i ile nieparzystych. **Zapisz obliczenia.**",
          rozwiazanie: "Wszystkich liczb: kolejne cyfry wybieramy z $5$, $4$, $3$ i $2$ możliwości: $5\\cdot 4\\cdot 3\\cdot 2 = 120$.\n\nLiczby parzyste: ostatnia cyfra to $2$ albo $4$ ($2$ możliwości), pozostałe trzy cyfry ustawiamy z $4$ cyfr bez powtórzeń: $4\\cdot 3\\cdot 2 = 24$. Razem $2\\cdot 24 = 48$.\n\nLiczby nieparzyste: ostatnia cyfra to $1$, $3$ albo $5$ ($3$ możliwości), więc $3\\cdot 24 = 72$.\n\nSprawdzenie: $48 + 72 = 120$.\n\nOdpowiedź: wszystkich liczb jest $120$, parzystych $48$, nieparzystych $72$.",
        },
        {
          nr: "43",
          punkty: 3,
          tresc: "Ile jest liczb czterocyfrowych nieparzystych, w których wszystkie cyfry są różne? **Zapisz obliczenia.**",
          rozwiazanie: "Ostatnia cyfra jest nieparzysta: $1$, $3$, $5$, $7$ albo $9$ – $5$ możliwości. Wybieramy ją jako pierwszą.\n\nPierwsza cyfra nie może być zerem ani ostatnią cyfrą: $10 - 2 = 8$ możliwości.\n\nDruga cyfra: $8$ możliwości (nie może być żadną z dwóch już użytych). Trzecia cyfra: $7$ możliwości.\n\nLiczba takich liczb: $5\\cdot 8\\cdot 8\\cdot 7 = 2240$.\n\nOdpowiedź: $2240$.",
        },
        {
          nr: "44",
          punkty: 3,
          tresc: "W klasie jest $12$ dziewcząt i $10$ chłopców. Oblicz, na ile sposobów można wybrać parę złożoną z dziewczyny i chłopaka oraz na ile sposobów można wybrać dwie dowolne osoby na dyżur. **Zapisz obliczenia.**",
          rozwiazanie: "Para (dziewczyna, chłopak): dziewczynę wybieramy na $12$ sposobów, chłopaka na $10$, więc $12\\cdot 10 = 120$.\n\nDwie dowolne osoby ze wszystkich $22$: pierwszą wybieramy na $22$ sposoby, drugą na $21$, czyli $22\\cdot 21 = 462$ uporządkowanych par. Każdą parę policzyliśmy dwa razy, więc dzielimy przez $2$: $462 : 2 = 231$.\n\nSprawdzenie: dwie dziewczyny $\\frac{12\\cdot 11}{2} = 66$, dwóch chłopców $\\frac{10\\cdot 9}{2} = 45$, a para mieszana $120$. Razem $66 + 45 + 120 = 231$.\n\nOdpowiedź: $120$ par mieszanych i $231$ sposobów wyboru dwóch osób.",
        },
      ],
      generatory: [
        {
          id: "liczby-cyfry",
          nazwa: "Liczby z warunkami",
          opis: "Ile jest liczb wielocyfrowych o podanej własności: dowolnych, o różnych cyfrach, parzystych, podzielnych przez 5.",
          generuj(r) {
            const SLOWA = { 3: "trzycyfrowych", 4: "czterocyfrowych", 5: "pięciocyfrowych" };
            const tryb = r.int(0, 5);
            const n = tryb >= 4 ? r.int(3, 4) : r.int(3, 5);
            const s = SLOWA[n];
            let tresc, cz, rozw;
            if (tryb === 0) {
              cz = [9, ...Array(n - 1).fill(10)];
              tresc = `Ile jest liczb naturalnych ${s}?`;
              rozw = [`Pierwsza cyfra nie może być zerem – ma $9$ możliwości. Każda z pozostałych ${n - 1} cyfr ma $10$ możliwości.`];
            } else if (tryb === 1) {
              cz = [9, ...Array.from({ length: n - 1 }, (_, i) => 9 - i)];
              tresc = `Ile jest liczb naturalnych ${s} o wszystkich cyfrach różnych?`;
              rozw = [`Pierwsza cyfra ma $9$ możliwości (nie $0$). Druga ma $9$ (może być $0$, ale nie może powtórzyć pierwszej), trzecia $8$ itd.`];
            } else if (tryb === 2) {
              cz = [5, 9, ...Array(n - 2).fill(10)];
              tresc = `Ile jest liczb naturalnych parzystych ${s}?`;
              rozw = [`Ostatnia cyfra jest parzysta: $5$ możliwości ($0$, $2$, $4$, $6$, $8$). Pierwsza cyfra ma $9$ możliwości, a każda ze środkowych $10$.`];
            } else if (tryb === 3) {
              cz = [2, 9, ...Array(n - 2).fill(10)];
              tresc = `Ile jest liczb naturalnych ${s} podzielnych przez $5$?`;
              rozw = [`Ostatnia cyfra to $0$ albo $5$: $2$ możliwości. Pierwsza cyfra ma $9$ możliwości, a każda ze środkowych $10$.`];
            } else if (tryb === 4) {
              const d = r.int(0, 9);
              tresc = `Ile jest liczb naturalnych ${s}, w których zapisie nie występuje cyfra $${d}$?`;
              if (d === 0) {
                cz = Array(n).fill(9);
                rozw = [`Każda cyfra może być jedną z $9$ cyfr od $1$ do $9$.`];
              } else {
                cz = [8, ...Array(n - 1).fill(9)];
                rozw = [`Pierwsza cyfra nie może być zerem ani cyfrą $${d}$ – ma $8$ możliwości. Każda z pozostałych ${n - 1} cyfr nie może być cyfrą $${d}$ – ma $9$ możliwości.`];
              }
            } else {
              cz = [2, ...Array(n - 1).fill(5)];
              tresc = `Z cyfr $1$, $2$, $3$, $4$, $5$ (cyfry mogą się powtarzać) tworzymy liczby ${s}. Ile z nich jest parzystych?`;
              rozw = [`Ostatnia cyfra to $2$ albo $4$: $2$ możliwości. Każda z pozostałych ${n - 1} cyfr ma $5$ możliwości.`];
            }
            const N = mnoz(cz);
            rozw.push(`Mnożymy: $${prod(cz)} = ${sp(N)}$.`);
            return {
              tresc,
              pola: pole("Liczba liczb"),
              odpowiedz: { w: q(N) },
              wynik: `$${sp(N)}$`,
              rozwiazanie: rozw,
            };
          },
        },
        {
          id: "liczby-dopelnienie",
          nazwa: "Metoda dopełnienia",
          opis: "Ile jest kodów, haseł albo wyników, w których co najmniej raz występuje wybrany element (wszystkie minus bez tego elementu).",
          generuj(r) {
            const t = r.int(0, 4);
            let tresc, wszystkie, bez, wszystkieTex, bezTex;
            if (t === 0) {
              const k = r.int(3, 4), d = r.int(0, 9);
              tresc = `Kod PIN składa się z ${k} cyfr (każda od $0$ do $9$, cyfry mogą się powtarzać). Ile jest kodów zawierających co najmniej jedną cyfrę $${d}$?`;
              wszystkie = 10 ** k;
              bez = 9 ** k;
              wszystkieTex = `${prod(Array(k).fill(10))} = ${sp(wszystkie)}`;
              bezTex = `${prod(Array(k).fill(9))} = ${sp(bez)}`;
            } else if (t === 1) {
              const k = r.int(3, 8);
              tresc = `Rzucamy monetą ${k} razy. Ile jest różnych ciągów wyników, w których wypadł co najmniej jeden orzeł?`;
              wszystkie = 2 ** k;
              bez = 1;
              wszystkieTex = `2^{${k}} = ${sp(wszystkie)}`;
              bezTex = "1";
            } else if (t === 2) {
              const k = r.int(2, 4);
              tresc = `Rzucamy ${k} razy sześcienną kostką do gry. Ile jest różnych ciągów wyników, w których co najmniej raz wypadła szóstka?`;
              wszystkie = 6 ** k;
              bez = 5 ** k;
              wszystkieTex = `${prod(Array(k).fill(6))} = ${sp(wszystkie)}`;
              bezTex = `${prod(Array(k).fill(5))} = ${sp(bez)}`;
            } else if (t === 3) {
              const k = r.int(3, 4);
              const s = k === 3 ? "trzycyfrowych" : "czterocyfrowych";
              tresc = `Ile jest liczb naturalnych ${s}, w których zapisie występuje co najmniej jedna cyfra $0$?`;
              wszystkie = 9 * 10 ** (k - 1);
              bez = 9 ** k;
              wszystkieTex = `${prod([9, ...Array(k - 1).fill(10)])} = ${sp(wszystkie)}`;
              bezTex = `${prod(Array(k).fill(9))} = ${sp(bez)}`;
            } else {
              const m = r.int(3, 5), k = r.int(3, 4);
              tresc = `Hasło składa się z ${k} liter ze zbioru $${zbiorLiter(m)}$ (litery mogą się powtarzać). Ile jest haseł, w których co najmniej raz występuje litera $A$?`;
              wszystkie = m ** k;
              bez = (m - 1) ** k;
              wszystkieTex = `${prod(Array(k).fill(m))} = ${sp(wszystkie)}`;
              bezTex = `${prod(Array(k).fill(m - 1))} = ${sp(bez)}`;
            }
            const N = wszystkie - bez;
            const opisBez = t === 3 ? "Liczb bez cyfry $0$: każda cyfra ma $9$ możliwości" : t === 1 ? "Ciąg bez orła to same reszki – jest tylko jeden" : t === 2 ? "Bez szóstki na każdym miejscu jest $5$ wyników" : t === 0 ? "Bez ustalonej cyfry każde miejsce ma $9$ możliwości" : "Bez litery $A$ każde miejsce ma o jedną możliwość mniej";
            return {
              tresc,
              pola: pole("Liczba możliwości"),
              odpowiedz: { w: q(N) },
              wynik: `$${sp(N)}$`,
              rozwiazanie: [
                `Liczymy wszystkie możliwości: $${wszystkieTex}$.`,
                `${opisBez}: $${bezTex}$.`,
                `Szukana liczba to wszystkie możliwości bez tych niechcianych: $${sp(wszystkie)} - ${sp(bez)} = ${sp(N)}$.`,
              ],
            };
          },
        },
        {
          id: "liczby-rozne",
          nazwa: "Liczby o różnych cyfrach",
          opis: "Ile jest liczb o wszystkich cyfrach różnych, które są nieparzyste, parzyste albo podzielne przez 5 (przypadki: zero na końcu albo nie).",
          generuj(r) {
            const tryb = r.int(0, 6), n = r.int(3, tryb === 4 ? 5 : 6);
            const SLOWA = { 3: "trzycyfrowych", 4: "czterocyfrowych", 5: "pięciocyfrowych", 6: "sześciocyfrowych" };
            const malej = (start, ile) => Array.from({ length: ile }, (_, i) => start - i);
            const sr = malej(8, n - 2); // cyfry środkowe, gdy pierwsza i ostatnia są już użyte
            const zZerem = malej(9, n - 1); // ostatnia cyfra 0: pozostałe cyfry po kolei
            let tresc, N, rozw;
            if (tryb === 0) {
              const cz = [5, 8, ...sr];
              N = mnoz(cz);
              tresc = `Ile jest liczb naturalnych ${SLOWA[n]} nieparzystych, w których wszystkie cyfry są różne?`;
              rozw = [
                "Najpierw wybieramy ostatnią cyfrę: jest nieparzysta, więc ma $5$ możliwości ($1$, $3$, $5$, $7$, $9$).",
                "Pierwsza cyfra nie może być zerem ani ostatnią cyfrą: $8$ możliwości. Każda następna cyfra ma o jedną możliwość mniej.",
                `Mnożymy: $${prod(cz)} = ${sp(N)}$.`,
              ];
            } else if (tryb >= 3) {
              let cz, opis;
              if (tryb === 3) {
                cz = zZerem;
                tresc = `Ile jest liczb naturalnych ${SLOWA[n]} podzielnych przez $10$, w których wszystkie cyfry są różne?`;
                opis = "Liczba podzielna przez $10$ kończy się zerem – ostatnia cyfra ma $1$ możliwość. Pierwsza cyfra ma wtedy $9$ możliwości, a każda następna o jedną mniej.";
              } else if (tryb === 4) {
                cz = [9, ...malej(9, n - 1)];
                tresc = `Ile jest liczb naturalnych ${SLOWA[n]}, w których wszystkie cyfry są różne?`;
                opis = "Pierwsza cyfra ma $9$ możliwości (nie $0$). Druga ma $9$ (może być $0$, ale nie może powtórzyć pierwszej), trzecia $8$ itd.";
              } else if (tryb === 5) {
                cz = [5, ...malej(9, n - 1)];
                tresc = `Ile jest liczb naturalnych ${SLOWA[n]}, w których wszystkie cyfry są różne, a pierwsza cyfra jest nieparzysta?`;
                opis = "Pierwsza cyfra jest nieparzysta: $5$ możliwości. Druga ma $9$ możliwości (nie może powtórzyć pierwszej, a zero wolno użyć), a każda następna o jedną możliwość mniej.";
              } else {
                cz = malej(9, n);
                tresc = `Ile jest liczb naturalnych ${SLOWA[n]}, w których wszystkie cyfry są różne i żadna z nich nie jest zerem?`;
                opis = "Wolno użyć tylko cyfr od $1$ do $9$. Pierwsza cyfra ma $9$ możliwości, a każda następna o jedną mniej.";
              }
              N = mnoz(cz);
              rozw = [opis, `Mnożymy: $${prod(cz)} = ${sp(N)}$.`];
            } else {
              const zero = mnoz(zZerem);
              const nieZero = mnoz([8, ...sr]);
              const k = tryb === 1 ? 4 : 1;
              N = zero + k * nieZero;
              tresc = tryb === 1
                ? `Ile jest liczb naturalnych ${SLOWA[n]} parzystych, w których wszystkie cyfry są różne?`
                : `Ile jest liczb naturalnych ${SLOWA[n]} podzielnych przez $5$, w których wszystkie cyfry są różne?`;
              rozw = [
                tryb === 1
                  ? "Rozważamy dwa rozłączne przypadki: ostatnia cyfra to $0$ albo ostatnia cyfra to $2$, $4$, $6$ albo $8$."
                  : "Rozważamy dwa rozłączne przypadki: ostatnia cyfra to $0$ albo ostatnia cyfra to $5$.",
                `Ostatnia cyfra $0$: pozostałe cyfry wybieramy kolejno z $9$, $8$, … możliwości: $${prod(zZerem)} = ${sp(zero)}$.`,
                tryb === 1
                  ? `Ostatnia cyfra $2$, $4$, $6$ albo $8$ ($4$ możliwości): pierwsza cyfra ma $8$ możliwości (nie $0$ i nie ostatnia), kolejne po $${sr.join("$, $")}$: $4\\cdot ${prod([8, ...sr])} = ${sp(4 * nieZero)}$.`
                  : `Ostatnia cyfra $5$ ($1$ możliwość): pierwsza cyfra ma $8$ możliwości (nie $0$ i nie $5$), kolejne po $${sr.join("$, $")}$: $${prod([8, ...sr])} = ${sp(nieZero)}$.`,
                `Przypadki dodajemy: $${sp(zero)} + ${sp(k * nieZero)} = ${sp(N)}$.`,
              ];
            }
            return { tresc, pola: pole("Liczba liczb"), odpowiedz: { w: q(N) }, wynik: `$${sp(N)}$`, rozwiazanie: rozw };
          },
        },
        {
          id: "liczby-pin",
          nazwa: "Kody PIN i numery rejestracyjne",
          opis: "Ile jest kodów PIN albo numerów rejestracyjnych z warunkami: różne cyfry, nieparzysta ostatnia cyfra, różne litery.",
          generuj(r) {
            const tryb = r.int(0, 4);
            let tresc, cz, rozw;
            if (tryb === 0) {
              const k = r.int(3, 5);
              cz = Array.from({ length: k }, (_, i) => 10 - i);
              tresc = `Kod PIN składa się z ${k} cyfr (każda od $0$ do $9$), przy czym wszystkie cyfry są różne. Ile jest takich kodów?`;
              rozw = ["Pierwszą cyfrę można wybrać na $10$ sposobów (zero też wolno użyć), a każdą następną na o jeden sposób mniej, bo cyfry są różne."];
            } else if (tryb === 1) {
              const k = r.int(3, 5), nie = r.int(0, 1) === 0;
              cz = [...Array(k - 1).fill(10), 5];
              tresc = `Kod PIN składa się z ${k} cyfr (każda od $0$ do $9$, cyfry mogą się powtarzać), przy czym ostatnia cyfra jest ${nie ? "nieparzysta" : "parzysta"}. Ile jest takich kodów?`;
              rozw = [`Każda z pierwszych ${k - 1} cyfr ma $10$ możliwości. Ostatnia cyfra jest ${nie ? "nieparzysta: $5$ możliwości ($1$, $3$, $5$, $7$, $9$)" : "parzysta: $5$ możliwości ($0$, $2$, $4$, $6$, $8$)"}.`];
            } else if (tryb === 2) {
              const m = r.int(4, 8), k = r.int(2, 3);
              cz = [m, m - 1, ...Array(k).fill(10)];
              tresc = `Numer rejestracyjny składa się z dwóch różnych liter ze zbioru $${zbiorLiter(m)}$, po których następują ${k} cyfry (każda od $0$ do $9$, cyfry mogą się powtarzać). Ile jest takich numerów?`;
              rozw = [`Pierwsza litera ma $${m}$ możliwości, druga $${m - 1}$ (litery są różne). Każda z ${k} cyfr ma $10$ możliwości.`];
            } else if (tryb === 3) {
              const k = r.int(3, 5), nie = r.int(0, 1) === 0;
              cz = [5, ...Array.from({ length: k - 1 }, (_, i) => 9 - i)];
              tresc = `Kod PIN składa się z ${k} cyfr (każda od $0$ do $9$), wszystkie cyfry są różne, a pierwsza cyfra jest ${nie ? "nieparzysta" : "parzysta"}. Ile jest takich kodów?`;
              rozw = [`Pierwsza cyfra jest ${nie ? "nieparzysta" : "parzysta"}: $5$ możliwości. Druga ma $9$ możliwości (nie może powtórzyć pierwszej), a każda następna o jedną możliwość mniej.`];
            } else {
              const k = r.int(3, 5);
              cz = [9, ...Array.from({ length: k - 1 }, (_, i) => 9 - i)];
              tresc = `Kod PIN składa się z ${k} cyfr (każda od $0$ do $9$), wszystkie cyfry są różne, a pierwsza cyfra nie jest zerem. Ile jest takich kodów?`;
              rozw = [`Pierwsza cyfra nie jest zerem: $9$ możliwości. Druga ma $9$ możliwości (zero już wolno użyć, ale nie wolno powtórzyć pierwszej cyfry), a każda następna o jedną możliwość mniej.`];
            }
            const N = mnoz(cz);
            rozw.push(`Mnożymy: $${prod(cz)} = ${sp(N)}$.`);
            return { tresc, pola: pole("Liczba kodów"), odpowiedz: { w: q(N) }, wynik: `$${sp(N)}$`, rozwiazanie: rozw };
          },
        },
        {
          id: "liczby-suma-iloczyn",
          nazwa: "Suma i iloczyn cyfr",
          opis: "Ile jest liczb o podanej sumie cyfr albo o iloczynie cyfr nieparzystym, parzystym lub równym zero.",
          generuj(r) {
            const los = r.int(0, 9);
            const tryb = los <= 3 ? 0 : los - 3; // sumy częściej niż pozostałe typy
            let tresc, N, rozw;
            if (tryb === 0) {
              const s = r.int(2, 9);
              const czesci = [];
              for (let d = 1; d <= s; d++) czesci.push(s - d + 1);
              N = czesci.reduce((a, b) => a + b, 0);
              tresc = `Ile jest liczb trzycyfrowych, w których suma cyfr jest równa $${s}$?`;
              rozw = [
                "Rozważamy kolejno możliwe pierwsze cyfry. Dla pierwszej cyfry $d$ pozostałe dwie cyfry mają mieć sumę $t = " + s + " - d$.",
                ...Array.from({ length: s }, (_, i) => `Pierwsza cyfra $${i + 1}$: pozostałe dwie cyfry mają sumę $${s - i - 1}$ – jest $${s - i}$ ${odm(s - i, "możliwość", "możliwości", "możliwości")}.`),
                `Przypadki dodajemy: $${czesci.join(" + ")} = ${N}$.`,
              ];
            } else {
              const n = r.int(3, 5), wszystkie = 9 * 10 ** (n - 1), slowo = { 3: "trzycyfrowych", 4: "czterocyfrowych", 5: "pięciocyfrowych" }[n];
              if (tryb === 1 || tryb === 6) {
                N = 5 ** n;
                tresc = tryb === 1
                  ? `Ile jest liczb naturalnych ${slowo}, w których iloczyn cyfr jest liczbą nieparzystą?`
                  : `Ile jest liczb naturalnych ${slowo}, w których wszystkie cyfry są nieparzyste?`;
                rozw = [tryb === 1 ? "Iloczyn jest nieparzysty tylko wtedy, gdy wszystkie cyfry są nieparzyste." : "Cyfry nieparzyste to $1$, $3$, $5$, $7$, $9$.", `Każda cyfra ma $5$ możliwości: $${prod(Array(n).fill(5))} = ${sp(N)}$.`];
              } else if (tryb === 4) {
                N = wszystkie - 8 ** n;
                tresc = `Ile jest liczb naturalnych ${slowo}, w których iloczyn cyfr jest podzielny przez $5$?`;
                rozw = [
                  `Iloczyn cyfr jest podzielny przez $5$, gdy któraś cyfra to $0$ albo $5$. Liczymy dopełnieniem. Wszystkich liczb ${slowo}: $${prod([9, ...Array(n - 1).fill(10)])} = ${sp(wszystkie)}$.`,
                  `Liczb bez cyfry $0$ i bez cyfry $5$: każda cyfra ma $8$ możliwości, więc $${prod(Array(n).fill(8))} = ${sp(8 ** n)}$.`,
                  `Szukana liczba: $${sp(wszystkie)} - ${sp(8 ** n)} = ${sp(N)}$.`,
                ];
              } else if (tryb === 5) {
                N = wszystkie - 5 ** n;
                tresc = `Ile jest liczb naturalnych ${slowo}, w których zapisie występuje co najmniej jedna cyfra parzysta?`;
                rozw = [
                  `Liczymy dopełnieniem. Wszystkich liczb ${slowo}: $${prod([9, ...Array(n - 1).fill(10)])} = ${sp(wszystkie)}$.`,
                  `Liczb bez żadnej cyfry parzystej (same cyfry nieparzyste): $${prod(Array(n).fill(5))} = ${sp(5 ** n)}$.`,
                  `Szukana liczba: $${sp(wszystkie)} - ${sp(5 ** n)} = ${sp(N)}$.`,
                ];
              } else if (tryb === 2) {
                N = wszystkie - 9 ** n;
                tresc = `Ile jest liczb naturalnych ${slowo}, w których iloczyn cyfr jest równy $0$?`;
                rozw = [
                  `Iloczyn cyfr jest równy $0$, gdy co najmniej jedna cyfra jest zerem. Liczymy dopełnieniem. Wszystkich liczb ${slowo}: $${prod([9, ...Array(n - 1).fill(10)])} = ${sp(wszystkie)}$.`,
                  `Liczb bez cyfry $0$: każda cyfra ma $9$ możliwości, więc $${prod(Array(n).fill(9))} = ${sp(9 ** n)}$.`,
                  `Szukana liczba: $${sp(wszystkie)} - ${sp(9 ** n)} = ${sp(N)}$.`,
                ];
              } else {
                N = wszystkie - 5 ** n;
                tresc = `Ile jest liczb naturalnych ${slowo}, w których iloczyn cyfr jest liczbą parzystą?`;
                rozw = [
                  `Liczymy dopełnieniem. Wszystkich liczb ${slowo}: $${prod([9, ...Array(n - 1).fill(10)])} = ${sp(wszystkie)}$.`,
                  `Iloczyn jest nieparzysty tylko wtedy, gdy wszystkie cyfry są nieparzyste: $${prod(Array(n).fill(5))} = ${sp(5 ** n)}$ liczb.`,
                  `Iloczyn parzysty: $${sp(wszystkie)} - ${sp(5 ** n)} = ${sp(N)}$.`,
                ];
              }
            }
            return { tresc, pola: pole("Liczba liczb"), odpowiedz: { w: q(N) }, wynik: `$${sp(N)}$`, rozwiazanie: rozw };
          },
        },
        {
          id: "liczby-pary",
          nazwa: "Pary bez kolejności",
          opis: "Ile jest meczów, uścisków dłoni albo wyborów dwóch osób, gdy kolejność w parze nie ma znaczenia (dzielenie przez 2) albo gdy jest rewanż.",
          generuj(r) {
            const tryb = r.int(0, 3);
            let n, tresc, N, rozw;
            const dziel = (n, kogo) => [`Pierwszą ${kogo} można wybrać na $${n}$ sposobów, drugą na $${n - 1}$: $${n}\\cdot ${n - 1} = ${n * (n - 1)}$.`, `Każdą parę policzyliśmy dwa razy (para „A i B” to to samo co „B i A”), więc dzielimy przez $2$: $${n * (n - 1)} : 2 = ${(n * (n - 1)) / 2}$.`];
            if (tryb === 0) {
              n = r.int(4, 12);
              N = (n * (n - 1)) / 2;
              tresc = `W turnieju ${odm(n, "gra", "grają", "gra")} ${n} ${odm(n, "drużyna", "drużyny", "drużyn")} i każda drużyna rozgrywa z każdą inną jeden mecz. Ile meczów zostanie rozegranych?`;
              rozw = dziel(n, "drużynę");
            } else if (tryb === 1) {
              n = r.int(4, 12);
              N = n * (n - 1);
              tresc = `W turnieju ${odm(n, "gra", "grają", "gra")} ${n} ${odm(n, "drużyna", "drużyny", "drużyn")} i każda drużyna rozgrywa z każdą inną dwa mecze: mecz u siebie i rewanż u rywala. Ile meczów zostanie rozegranych?`;
              rozw = [`Gospodarza meczu można wybrać na $${n}$ sposobów, a gościa na $${n - 1}$. Mecz i rewanż to różne mecze, więc nie dzielimy przez $2$: $${n}\\cdot ${n - 1} = ${N}$.`];
            } else if (tryb === 2) {
              n = r.int(5, 20);
              N = (n * (n - 1)) / 2;
              tresc = `Na spotkaniu jest ${n} ${odm(n, "osoba", "osoby", "osób")}. Każde dwie osoby witają się raz uściskiem dłoni. Ile jest uścisków dłoni?`;
              rozw = dziel(n, "osobę");
            } else {
              n = r.int(8, 30);
              N = (n * (n - 1)) / 2;
              tresc = `Z grupy ${n} ${odm(n, "ucznia", "uczniów", "uczniów")} wybieramy dwie osoby do dyżuru (kolejność nie ma znaczenia). Na ile sposobów można to zrobić?`;
              rozw = dziel(n, "osobę");
            }
            return { tresc, pola: pole("Liczba możliwości"), odpowiedz: { w: q(N) }, wynik: `$${sp(N)}$`, rozwiazanie: rozw };
          },
        },
      ],
    },
  ],
};
