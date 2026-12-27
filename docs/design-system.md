# Design system – Vhaaji

Živý dokument. Vzniká ve fázi 4 (redesign dle skutečné identity). Zdroj pravdy pro
vizuál je **web školky [vhaaji.cz](https://vhaaji.cz/)**, ne prototyp ani invence modelu.
Foundations (4.1) níže jsou **schválené (V2)** a **nasazené v prototypu**: paleta a typografie
přeneseny do `tokens.css` ve fázi 4.2, tvarosloví a stavový vizuál sjednoceny ve fázi 4.3
(viz „Komponenty a stavy" na konci). Sekce „Návrh mapování" a proces výběru jsou ponechány
jako doklad cesty.

Pracovní extrakt (logo, hero, vzorky) je v `podklady/web-extract/` (gitignore).

**Figma zrcadlo:** [Vhaaji – design systém](https://www.figma.com/design/ps63MrawqhqAOj7p0csTLJ/Vhaaji-%E2%80%93-design-syst%C3%A9m).
Stav (k 3. 9. 2026): jen obálka + **foundations** – barevné proměnné pojmenované názvy CSS
tokenů a textové styly podle tabulky „Typografická škála" níže. **Komponenty ani obrazovky
v něm nejsou** (to je fáze 4.6) a soubor není publikovaný jako knihovna. Zdroj pravdy zůstává
`tokens.css`; při změně tokenu je potřeba Figmu dosynchronizovat ručně.

---

## Foundations – zdroj: web (vhaaji.cz)

### Značka / logo

Ruční **inkoustový linoryt**: holý strom tvořící kruh, dítě sedící ve větvích, dospělý
(dlouhé vlasy, zády) sahající vzhůru, pod tím rukou psané „vhaaji". Černá na průhledném
pozadí. Původní soubor `logo-vhaaji.png` (500×480, RGBA) – v distu půjde inline jako
data URI (fáze 4.2). Charakter: rukodělný, přírodní, neformální – ne korporátní.

### Barevnost (vytěženo z CSS + vzorkováno z hero akvarelu)

Web stojí na **krémovém podkladu** s **akvarelovými skvrnami** ve třech tlumených
hue – zelená, okrová, tlumená růžová/mauve – a **inkoustově tmavém** textu/patičce.

| Role na webu | Zdroj | Hodnota |
|---|---|---|
| Podkladová krémová (sekce) | CSS `background` | `#EFEEE9` |
| Světlá krémová (akvarel ground) | hero vzorek 24 % | `#D8D8C0` |
| Zelená (nejsytější blob) | hero vzorek | `#309078`–`#489078` |
| Okrová / zlatá | CSS blok + hero | `#C8BC85`, `#D8C090` |
| Tlumená růžová / mauve | hero vzorek | `#D8A890`, `#D8C0C0` |
| Tmavá inkoustová (text, patička) | CSS `background`/text | `#1F2A2E` |
| Text muted | CSS | `#888888` (na světlé neplní AA – viz níže) |
| Logo / ink | logo PNG | černá `#000` |

### Typografie (z `@font-face` a computed stylů webu)

Všechny tři fonty webu jsou **Google Fonts** (dostupné, žádná náhrada nutná):

| Užití na webu | Font | Charakter |
|---|---|---|
| Velké nadpisy (H2, display) | **Shadows Into Light Two** | ruční tenké písmo, výrazné |
| Odkazy / serif prvky | **IBM Plex Serif** | čitelný humanistický serif |
| Běžný text / odstavce | **Itim** | ručně psané, kulaté, hravé |

(Deklarované, ale pro viditelný text nevyužité: `Neue Einstellung`. Ikonové fonty
Font Awesome / eicons jsou technické, ne značkové.)

Pozn. k čitelnosti: **Itim** je rukodělné písmo – půvabné pro osobní tón, ale pro
hustý UI text (admin tabulky, malé labely, dlouhé seznamy) rizikové.

### Typografie napříč školkami (proč se Vhaaji fonty nepřebírají 1:1)

Typografie je **společná pro všechny čtyři školky** (skiny mění jen barvu – BRIEF kap. 10),
takže nesmí být podpisem jedné školky. Porovnání webů to potvrzuje:

| Školka | Nadpisy / display | Text / UI |
|---|---|---|
| Vhaaji | Shadows Into Light Two, IBM Plex Serif | Itim (psané) |
| Jaata | Poppins (geometrický sans) | Source Sans Pro |
| Maata | Sacramento (kaligrafie) | Open Sans |
| Kouzlo lesa | Playfair Display (serif) | Metropolis (sans) |

**Žádný font není společný** – každá školka má vlastní. Společný je jen **vzorec**:
charakterní nadpisy + **neutrální, čitelný sans na text** (3 ze 4 školek). Vhaaji s
rukodělným Itim je výjimka – právě ta špatná čitelnost v UI. Proto se Shadows Into Light
Two ani Itim **nepřebírají** jako systémové fonty; slouží jen jako reference tónu.

### Univerzální typografie – vybráno (4.1)

- **Nadpisy – Bricolage Grotesque** (Google): současný grotesk s jemnou nepravidelností =
  vlastní identita bez genericnosti; moderní, profesionální, bezpatkový, vhodný do IS.
- **Tělo / UI – Inter** (Google): neutrální UI sans, extrémně čitelný v malých velikostech
  i hustých tabulkách; věcný, profesionální, ladí s Bricolage.

Cesta k výběru (viz decision-log): první trojice nadpisů zamítnuta (Fraunces generický,
Nunito Sans bold + Baloo 2 dětské pro IS); druhá trojice (Spectral, Zilla Slab, Bricolage) →
designérka vybrala **Bricolage Grotesque**. Tělo přepnuto z návrhu Nunito Sans na **Inter**.
Odmítnuto jako systémový font: Shadows Into Light Two, Itim (podpis Vhaaji / špatná čitelnost).

### Tone of voice titulků

Neformální, lidský, přírodní. Rukodělná estetika (linoryt, akvarel, psané písmo)
napříč. Žádné ostré geometrické tvary ani korporátní čistota.

### Směr UI komponent – vybráno: whitespace + barva (sweet spot)

Cesta k rozhodnutí (viz decision-log): designérka dodala 6 referenčních dashboardů; postupně jsme
vyzkoušeli tři varianty v náhledu – **4** jemné tinty (Donezo), **5** plné barevné bloky (kwikword),
**6** whitespace/klid. Zvolila **whitespace** jako kostru + **víc barvy** → finální **sekce 7 „sweet spot"**.

**Principy finálního směru** (vše barvou ze schválené palety, bez dětských ilustrací):

- **Whitespace first** – velký prostor, hodně paddingu (karta ~48–52px), velký radius (24px);
  skupiny odděluje **prostor a vlasové linky** (`--color-border`), ne rámečky/boxy. Minimum stínů.
- **Barva jako akcent, ne plocha:**
  - **Barevná fokální čísla** – KPI čísla nesou i význam: děti=primary, omluveno=rose-ink `#7A4B41`,
    náhrady=accent-ink `#6F5F1C`, po splatnosti=danger. (AA ≥4.5 na surface ověřeno.)
  - **Kategorie-chipy** – světlé tinty (green `#E3EDE7`, rose `#F1E1DC`, ochre `#F1EAD2`, blue `#DEE7EA`)
    s malým icon-chipem; vzdušné, ne plné dlaždice.
  - **Barevné tečky + tagy** u řádků programu (primary / accent / info).
  - **Jeden tónovaný highlight** (např. připomínka) jako jediný větší barevný moment.
- **Typografie** – velké klidné nadpisy Bricolage, data Inter.
- **Progress** – tenká lišta (ne těžký prstenec) s velkým % vedle.

Zamítnuté varianty ponechány v náhledu (sekce 4–6) jako doklad cesty. Ikony jsou zatím unicode
glyfy (placeholder) – o ikonografii rozhodne designérka (4.6), případné ikony inline SVG. Detailní
tokenizace (radiusy, stíny, tint tokeny) proběhne ve 4.2/4.3; tady je schválený vizuální **směr**.

---

## Návrh mapování na tokeny prototypu (4.1 – čeká na V2)

Odvozeno z hodnot výše, doladěno na splnění **WCAG AA** (text 4.5:1, velký text/UI 3:1).
Kde web AA neplnil, uvedena nejbližší vyhovující varianta a odchylka.

| Token | Návrh | Odvození / poznámka |
|---|---|---|
| `--color-bg` | `#EFEEE9` | přímo krémový podklad webu |
| `--color-surface` | `#F9F7F1` | světlejší krém (karty) – dopočteno |
| `--color-surface-2` | `#E7E4DA` | tmavší krém (akvarel ground) – dopočteno |
| `--color-text` | `#1F2A2E` | inkoustová tmavá z webu (12.6:1 na bg) |
| `--color-text-muted` | `#5C6560` | web `#888` neplní AA → ztmaveno (5.2:1) |
| `--color-text-hint` | `#767B74` | jen nepodstatné hinty (3.7:1, ≥3:1) |
| `--color-primary` | `#2B7059` | web zelená ztmavená na AA (5.1:1 na bg) |
| `--color-primary-strong` | `#1F5344` | tmavší zelená (7.6:1) – nadpisy, důraz |
| `--color-accent` | `#C8BC85` | okrová z webu – **výplň** (tmavý text 7.7:1) |
| `--color-accent-ink` | `#6F5F1C` | okrová jako **text** (web odstín neplní AA) |
| `--color-accent-soft` | `#C99C93` | tlumená růžová – **jen dekor** (tinty, avatary), ne text |
| `--color-danger` | `#B0492F` | ponecháno (bílý text 5.5:1) |
| `--color-success` | `#3C7A4E` | ponecháno (5.1:1) |
| `--color-info` | `#4E7488` | tlumené teal-modré do palety |
| `--color-border` | `rgba(31,42,46,.10)` | odvozeno z text tmavé |
| `--color-border-strong` | `rgba(31,42,46,.16)` | tamtéž |

### Typografické tokeny (vybráno, univerzální pro všechny 4 školky)

| Token | Hodnota | Pozn. |
|---|---|---|
| `--font-sans` | `"Inter", system-ui, sans-serif` | tělo + UI, čitelný do IS |
| `--font-serif` (nadpisy) | `"Bricolage Grotesque", system-ui, sans-serif` | charakterní grotesk (i přes název „serif" token) |

Pozn.: token `--font-serif` je historický název pro „nadpisový font" – hodnota je bezpatková.
Ve fázi 4.2 zvážit přejmenování na `--font-head`. Zamítnuto: Fraunces, Nunito Sans, Baloo 2,
Spectral, Zilla Slab (nadpisy); `Shadows Into Light Two`, `Itim` (podpis Vhaaji / čitelnost).

Škála (jednotná pro všechny 4 školky): h1 26/30, h2 20/26, h3 18/24,
body 15/23, label 13/18, hint 12/16 (px/px). Ladí se ve 4.2.

> **Stav: V2 schváleno.** Barvy ✅, nadpisy Bricolage Grotesque ✅, tělo/UI Inter ✅, směr UI
> whitespace + barva (sweet spot) ✅. Fáze 4.1 uzavřena. Hodnoty se přenesou do `tokens.css`
> ve fázi 4.2. Kuchyň a vedení mají společný neutrální vzhled (`spolecna`, viz decision-log 27. 12. 2026). Skiny sesterských školek mění **jen barevnost**; typografie je společná (BRIEF kap. 10).

---

## Komponenty a stavy (fáze 4.3 – sada rozhodnutí a pravidel)

Po aplikaci palety (4.2) sjednoceno tvarosloví a stavový vizuál. Toto je **sada rozhodnutí a
pravidel**, ne knihovna – pravidla, jak stavět, ať appky mluví jedním jazykem.

### Tokeny (tokens.css)

- **Povrchy/text:** `--color-bg`, `--color-surface`, `--color-surface-2`, `--color-text`,
  `--color-text-muted`, `--color-text-hint`.
- **Značka:** `--color-primary`, `--color-primary-strong`, `--color-accent` (výplň),
  `--color-accent-ink` (okrová jako text), `--color-accent-soft` (rose, dekor), `--color-info`,
  `--color-on-primary` (text na primární ploše).
- **Tinty:** `--tint-green/rose/ochre/blue` (světlé kategorie/chipy).
- **Spacing:** `--space-xs/sm/md/lg` (4/8/12/16). Aktivováno tam, kde hodnota přesně sedí;
  zbytek rytmu designu je záměrně mimo škálu (5/6/9/11/13/15) – plošná migrace = vizuální změna, neděláme.
- **Typografie:** `--font-serif` = Bricolage Grotesque (nadpisy), `--font-sans` = Inter (tělo/UI).

### Stavová paleta (`--state-*`) – jeden jazyk stavů

Každý stav má `-ink` (text) a `-bg` (světlá výplň). **Nikdy nebarvit stav natvrdo – vždy přes `--state-*`.**

| Stav | Token | Význam | Použití |
|---|---|---|---|
| ok | `--state-ok-*` | pozitivní/hotovo | náhrada dostupná, omluvenka včas, uhrazeno |
| info | `--state-info-*` | naplánováno/čeká | náhrada naplánovaná, platba čeká na spárování, odpolední docházka |
| warn | `--state-warn-*` | pozor/částečně | omluvenka po deadlinu, částečně uhrazeno, dopolední docházka |
| danger | `--state-danger-*` | problém | neomluveno, po splatnosti, náhrada nevznikla |
| makeup | `--state-makeup-*` | čerpaná náhrada (fialová) | den, kdy dítě zůstává déle, v docházce vedení |
| neutral | `--state-neutral-*` | využito/omluveno | náhrada využitá, omluveno |
| muted | `--state-muted-*` | neaktivní | expirováno, zrušeno, archivováno |
| brand | `--state-brand-*` | zvýraznění značkou | celodenní docházka, odeslaná aktualita |

Pozn.: `warn` používá `--color-accent-ink` (ne světlou `--color-accent`) – okrová jako text jinak neplní AA.

### Badge / chip

- **`.bdg`** = malý štítek stavu; modifikátor pojmenovaný doménově (`.n-dostupna`, `.om-vcas`,
  `.ne`, `.part`, `.wait`, `.sent`, `.arch`, …), ale **barva vždy z `--state-*`** (definice v CSS
  seskupené po stavech). Tentýž stav = tatáž barva ve všech třech appkách.
- **`.chip`** = docházkový kód (rodič) / inline popisek (průvodce). Barvy z **sdílené mapy `CODES`
  v `shared.js`** (`[label, ink, bg]` přes `--state-*`). Kódy: C=brand, D=warn, O=info, OM=neutral,
  NE=danger. Průvodcovy inline popisky (`codeLabel`, `dlegend`) čerpají ze stejné `CODES`.

### Toast

Jeden mechanismus napříč appkami: globální `showToast(m)` v `shared.js` → element `#toast`
(mimo `#content`, přežije re-render) + třída `.on`. (Povolená výjimka z pravidla „appky nesdílí data".)

### Typografická hierarchie (mobilní appky sjednocené)

Dvojí varianty sdílených tříd (`.tlab`, `.tval`, `.ttl`, `.ditem`, `.hint`, `.note`, …) sjednoceny
na **jednu – průvodcovskou (větší/čitelnější), ať funguje venku na mobilu**; rodičovské přepisy
smazány. Rodič i průvodce mají teď shodnou typografickou škálu.

**Nadpisy – jedna třída na úroveň (4.7):**

| Úroveň | Třída | Vzhled |
|---|---|---|
| stránka | `.dh-t` | 25 px Bricolage, primary-strong, v topbaru vedle role |
| sekce | `.vhead` | 16 px Bricolage, primary-strong, odsazení sekce nese sama |
| **karta** | `.ch` | **16 px Bricolage, primary-strong** |
| mikropopisek | `.tlab` | 12 px Inter, VERZÁLKY, muted – nad polem/skupinou uvnitř karty |

Průvodcovská a admin appka dřív používaly `.tlab` i jako nadpis karty, takže tytéž karty vypadaly
v každé appce jinak (šedé verzálky vs. zelený Bricolage). Sjednoceno na `.ch` – **rodičovská appka
ten rozdíl dělala správně už dřív** (`.tlab` tam nese jen popisky polí „Od / Do / Důvod").
`.tlab` tedy nezaniká, jen se zúžil na svou původní roli.

### Empty states a potvrzení

- Každý **variabilní** seznam má smysluplný prázdný stav (`.empty`, sdílené v components.css):
  průvodce napříč obrazovkami; rodič náhrady/omluvenky. Seznamy vždy plněné seed daty empty stav nepotřebují.
- Každá **mutující akce** dává potvrzení přes `showToast` (omluvenka, docházka, plán, fond, aktuality…).

### Kolize jmen (ponecháno per-app)

`.frow`, `.gchips`/`.gchip` mají v každé appce jiný účel a nikdy se nenačítají spolu – nejsou to
sdílené komponenty, zůstávají v příslušném `screens-*.css`.

---

## Mezery (fáze 4.7)

**Proč vznikly:** v CSS žilo **27 různých px hodnot** pro `margin`/`padding`/`gap` a tokeny
`--space-*` se používaly 12×. Bez škály se odsazení nedalo odvodit – proto se pořád „zapomínalo
na mezeru" a dopisovalo se inline (`style="margin-top:18px"` bylo v šablonách 5×).

| Token | Hodnota | Kde |
|---|---|---|
| `--space-xs` | 4 px | uvnitř řádku (ikona ↔ text) |
| `--space-sm` | 8 px | mezi řádky uvnitř karty |
| `--space-md` | 12 px | mezi kartami; nad tlačítkem v kartě |
| `--space-lg` | 16 px | hlavička → obsah |
| `--space-xl` | 24 px | mezi sekcemi stránky |
| `--space-2xl` | 32 px | velké předěly, patička |
| `--space-3xl` | 48 px | spodní vzduch stránky |
| `--space-2xs` | 2 px | řádek a jeho popisek |
| `--space-sm-tight` | 6 px | těsnější půlkroky pro husté řádky, štítky |
| `--space-md-tight` | 10 px | a tlačítka; název říká, před kterým |
| `--space-lg-tight` | 14 px | stupněm stojí |
| `--space-xl-tight` | 20 px | mezi kartami na počítači |

**Převod 27. 12. 2026:** `margin`, `padding` a `gap` ve všech appkách čtou ze škály. Půlkroky přibyly proto, že 6, 10, 14 a 20 px
nesly přes 370 míst schváleného vzhledu; nahodilé hodnoty (3, 5, 7, 9, 11, 13, 15, 18, 22 px) se zaokrouhlily o 1–2 px. V px zůstává:
1 px, rozměry rozložení nad 24 px, hodnoty v `calc()`, odsazení za tečkou školky (19 px) a kalendář podle Googlu.
Odkaz v patě karty (`.cardlink`) sahá k okraji karty záporným okrajem, který se musí rovnat jejímu `padding` (`--space-lg`).

**Pravidlo:** odsazení nese **komponenta, ne místo použití**. Když nová obrazovka potřebuje mezeru
navíc, je to signál, že ji má špatně nastavenou komponenta – oprav ji tam, ne inline.
Příklad: `.vhead` (nadpis sekce) má `margin-top: var(--space-xl)` a `:first-child{margin-top:0}`,
takže sekce od sebe odsadí samy a první na stránce nemá zbytečnou mezeru nahoře.

**Vnitřek karty je jednotný:** `.tile`, `.tab`, `.daycard`, `.specbar`, `.alerttile` mají všechny
`padding: var(--space-md) var(--space-lg)` a `margin-bottom: var(--space-md)`; nadpis `.ch` má pod
sebou `var(--space-sm)`. Dřív tu žilo **pět různých odsazení** (13/15, 13/15/11, 11/14, 14/15) pro
tutéž věc.

## Typografická škála (fáze 4.7)

Dřív žilo v CSS **27 různých velikostí písma** a čtyři z nich (12 / 12,5 / 13 / 13,5 px) nesly
tělový text ve 146 deklaracích. Každý token má roli a **protějšek v textových stylech Figma knihovny**.

| Token | Velikost | Role | Styl ve Figmě |
|---|---|---|---|
| `--text-chip` | 10 px | odznáčky, chipy | Chip/Text |
| `--text-micro` | 11 px | popisky polí (`.pl`) | Mikropopisek/Pole |
| `--text-note` | 12 px | poznámky (`.note2`, `.tlab`) | Tělo/Poznámka |
| `--text-meta` | 12,5 px | meta pod názvem (`.ameta`) | Tělo/Popisek |
| `--text-small` | 13,5 px | sekundární text | Tělo/Menší |
| `--text-body` | 14 px | běžný text | Tělo/Základ |
| `--text-action` | 15 px | popisek tlačítka | Tlačítko/Text |
| `--text-heading` | 16 px | nadpis karty a sekce | Nadpis/Karta, Nadpis/Sekce |
| `--text-title` | 19 px | nadpis modalu, program dne | — |
| `--text-display` | 25 px | nadpis stránky (`.dh-t`) | Nadpis/Stránka |
| `--text-number` | 28 px | velká čísla v dlaždicích | — |
| `--text-number-lg` | 34 px | největší čísla (zůstatek fondu) | — |

**Řádkování** – čtyři kroky místo dřívějších třinácti hodnot mezi 1,05 a 1,65:
`--leading-tight` 1,15 (nadpisy) · `--leading-snug` 1,3 (krátké popisky) ·
`--leading-normal` 1,45 (běžný text) · `--leading-relaxed` 1,6 (delší odstavce).
Hodnoty `0`, `1` a `24px` zůstávají – to jsou kontejnery ikon a glyfů, ne text.
Mimo škálu je i `font-size:21px` u `.burger` (glyf ☰).

## Poloprůhledné výplně (fáze 4.7)

V CSS žilo **deset různých alf jedné zelené**, osm rezavé a osm okrové – bez pravidla, kdy použít
kterou. Tři kroky podle účelu:

| | wash (podklad) | soft (výplň) | edge (ohraničení) |
|---|---|---|---|
| primární | `--wash-primary` .07 | `--soft-primary` .12 | `--edge-primary` .20 |
| danger | `--wash-danger` .08 | `--soft-danger` .12 | `--edge-danger` .28 |
| accent | `--wash-accent` .10 | `--soft-accent` .14 | `--edge-accent` .30 |

**Pozor na hranici se stavovou paletou:** prvek, který vyjadřuje *stav* (odznáček uhrazeno /
neuhrazeno, chip docházky), bere barvu z `--state-*`, ne z těchto tintů. Tinty jsou pro plochy,
které stav nenesou (podklad sekce, ohraničení karty).

Ponechány záměrně mimo škálu: scrimy a překryvy (`rgba(31,42,46,.42)` a spol.), stíny (`rgba(0,0,0,…)`)
a paleta Google kalendáře.

## Rádiusy (fáze 4.7)

Dřív žilo v CSS osm různých hodnot zaoblení a **čtyři z nich (8/9/10/11 px) dělaly tutéž práci** –
zaoblení malých ovládacích prvků. Škála je odvozená ze skutečných shluků v kódu:

| Token | Hodnota | Kde |
|---|---|---|
| `--radius-xs` | 6 px | odznáčky, chipy, drobné značky |
| `--radius-sm` | 9 px | formulářová pole, malá tlačítka |
| `--radius-md` | 12 px | ovládací prvky, řádky seznamů, karty v seznamu |
| `--radius-lg` | 14 px | hlavní plochy – `.tile`, `.newscard`, `.tab` |
| `--radius-full` | 999 px | pilulky, přepínače |

**Výjimky, které do škály nepatří** (a mají zůstat): `50 %` u kruhových avatarů, `2 px` u pruhů
Google kalendáře (záměrná nápodoba), `18 px` u modalů a spodních sheetů, `5 px` u štítku PDF.

## Tlačítka (fáze 4.7)

**Hierarchie:**

| Typ | Třída | Kdy |
|---|---|---|
| primární | `.btn-primary` | hlavní akce obrazovky/modalu (jen jedna) |
| sekundární | `.btn-ghost` | zrušit, vedlejší volba |
| přidávací | `.addbtn` | čárkovaný rámeček, „+ přidat / zobrazit víc" |
| destruktivní | `.btn-del` | smazat |

**Pravidlo šířky – šířku určuje kontejner, ne tlačítko:**

- **základ** = šířka dle obsahu (tak se chová tlačítko v topbaru vedle H1),
- **`.mbtns`** (řádek tlačítek v modalu) rozdělí místo rovným dílem (`flex:1` je scoped sem),
- **`.btn-block`** = plná šířka, jen pro potvrzení formuláře.

Dřív měl `.btn-primary` v základu `flex:1`, takže se roztáhl přes celý řádek všude, kde byl ve
flex kontejneru – a mimo něj se to obcházelo inline `width:100%` (6×). Odsud „tlačítko je moc velké".

---

## Přístupnost a mikrocopy (fáze 4.4)

- **Kontrast:** všechny hlavní textové kombinace splňují **WCAG AA** (≥4.5, velký text/UI ≥3). `info`
  a `success` ztmaveny na `#496D7E` / `#387349`, ať procházejí i jako text na pozadí a krémový text na výplni.
  Hint (`--color-text-hint`) je jen pro nepodstatné hinty (≥3:1).
- **Dotykové cíle:** interaktivní prvky v mobilních appkách mají **klikací plochu ≥ 44×44 px**
  (min-height / hit-area přes `::before`; vizuál se nemusí měnit – např. `.chk` zůstává 30 px). Výjimky:
  - Google-kalendář (`.gstep`/`.gcell`) drží kompaktní Google rozměry (záměrná nápodoba).
  - **Týdenní docházka** (`table.wt td.ced` v `renderTydenD`) má na mobilu **40×44 px** místo 44×44.
    Pět sloupců dnů plus čitelné jméno dítěte se do 375 px v plné šířce nevejde – při 143 px se
    „Tonička Procházková" už ořezává, další zúžení by znečitelnilo většinu jmen. Výška 44 px
    splněna; obětována je šířka, protože jméno je pro orientaci důležitější než 4 px dotyku.
    Rozpis služeb (`table.wt.wt-sm`) tenhle problém nemá – krátká jména dovolí užší první
    sloupec a buňky vycházejí na 46×44.
- **Focus:** `:focus-visible` (2px `--color-primary` ring) jen při klávesové navigaci; `:focus{outline:none}`
  potlačuje ring po kliknutí myší. Hlavně pro desktop/admin.
- **Oslovení:** **průvodce tyká, rodič vyká**, admin neosobní. Formát dat „D. M. RRRR".
- **Žádná tečka „·“ jako oddělovač** (rozhodnutí designérky 27. 10. 2026). V textu se dělí česky
  podle významu, ne jedním znakem:
  - **typ / kategorie → dvojtečka:** „Zdravotní informace: Po ránu kapky do očí…", „Nemoc: Zvracela v noci…"
  - **dvě věty nebo dva údaje → tečka:** „Přijdeme později – 9:30. Jdeme na kontrolu k zubaři."
  - **čas nebo upřesnění na konci → závorka:** „Rodinné důvody (7:15)", „Táňa (otevírá)"
  - **dvojice štítek–hodnota nebo rozsah → pomlčka „ – "** (s mezerami): „Včera – Út 2. 6.", „nepřišlo – nevyřešeno"
  - když už text pomlčku obsahuje, druhou nepřidávat; použít tečku nebo čárku.
  Platí pro texty v appkách i pro seed data; při převodu obrazovek do kódu se „ · " v šablonách
  a v `data.js` mění podle těchto pravidel (v kódu ho je zatím kolem 150 výskytů).

## Formulářové popisky a výběr z možností (10. 9. 2026)

**Popisek pole (`.notelab`) je 13,5 px / 600, barvou `--color-text`** – dřív 11 px v muted
šedi, což na mobilu splývalo s poznámkami pod poli. Popisek říká, co se po člověku chce;
musí být čitelnější než vysvětlivka vedle. Platí pro všechny formuláře rodičovské appky
(omluvenka, absence, docházka, informace pro průvodce).

**Výběr z pojmenovaných možností = nativní `<select class="pin">`**, ne řada chipů, když:
možností je víc než čtyři, vejde se jich na řádek různý počet, nebo je vybraná právě jedna.
Chipy (`.pchips` / `.choices`) zůstávají tam, kde jsou možnosti dvě až čtyři a je žádoucí
vidět je všechny najednou (docházkové kódy D/O/C/OM, ano/ne).

**Jeden den se vybírá dropdownem, ne mřížkou měsíce.** Mřížka (`.dpcal`) patří k výběru
**rozsahu** (omluvenka od–do), kde je vidět souvislost dnů. U jednoho dne zabírala půlku
modalu a nabízela i dny, které vybrat nejdou; dropdown nabídne rovnou jen platné dny
a pojmenuje je („dnes · středa 3. 6.").

**Navazující pole se ukazují až po volbě.** Formulář, jehož obsah závisí na jednom výběru,
začíná jen tím výběrem (`Vyberte…`); zbytek se objeví, teprve když je z čeho vyjít. Prázdný
formulář se šesti poli nutí člověka přečíst všechno, než pochopí, že polovina se ho netýká.

**Datum a čas = nativní `<input type="date">` / `type="time"`.** Vlastní mřížka jen tam, kde
se vybírá rozsah. Nativní picker přinese klávesnici i formát z telefonu; omezení se dává
přes `min`/`max` a to, co jimi nejde vyjádřit (víkendy), se odmítne s vysvětlením.

**Jména dětí: v přehledech krátce, v soupisech celá.** Na dashboardu se píše `Tonička P.`
(křestní jméno + iniciála příjmení, helper `kratke()`). Křestní jméno samotné nestačí – v jedné
třídě bývají dvě Toničky; celé jméno se v úzkém sloupci láme na dva řádky. Celé jméno
(`full()`) zůstává tam, kde se jméno čte jako údaj: soupis dětí, docházkové tabulky, detail
dítěte, kulturní fond a CSV exporty.


## Školky – Vhaaji, Jaata, Maata (27. 12. 2026)

Živý přehled pro každou školku: `src/design-system.html?skolka=vhaaji | jaata | maata` (po buildu
`dist/prototyp_design-system.html`). Barvy, kontrast a komponenty čte přímo z kódu. Vzhled kuchyně a vedení je pod `?skolka=spolecna`.
Stránka odděluje **barvy předlohy** (logo a obrázky, bez tokenu, jen pro nové obrázky) a **barvy rozhraní** (tokeny).
Barvy předlohy jsou v `DS_PREDLOHA` (`scripts/design-system.js`): u loga Jaaty a Maaty změřené, u obrázků průměry, tedy přibližné.

- **Mění se:** barevné tokeny (`styles/skolky.css`), pozadí hlavičky, obrázky (`predmety` v `scripts/skoly.js`),
  název, logo, kontakty a pravidlo náhrad (`scripts/skoly.js`).
- **Nemění se:** písmo, mezery, rozložení a význam stavových barev.
- **Akvarel a linoryt patří jen Vhaaji.** Jaata má vlnu, Maata stříhaný papír.
- **Maata – stříhaný malovaný papír** (`maata-papir.css`): hlavním motivem jsou tři lístky z loga, mění se s ročním
  obdobím. V hlavičce jsou bledé papírové lístky jen za nadpisem, řádky pod ním leží na čisté krémové. Tlačítka mají plnou
  oranžovou z loga s tmavým textem, odkazy ztmavenou. V menu jsou z loga jen lístky (`SKOLA.znacka`), protože název
  stojí hned vedle.
- **Jaata a Maata – mezery:** obrázky na kartách mají nejvýš 54 px (`predmetVyska`) a přesahují kartu o 8 px. Mezi kartami je na
  počítači všude 20 px, na mobilu 12 px. U rodičů mají obrázek i Novinky, Co se děje a Narozeniny. Karty, kde je
  nejdůležitější text a tlačítko (dítě dnes, vzkaz, informace pro průvodce), ho záměrně nemají.
- **Jaata:** krémová plocha, ovčí vlna v hlavičce (`jaata-vlna.css`), panenka podle ročního období velká, nakloněná, leží na vlně v pozadí a karty jdou přes ni
  (náhled `?obdobi=jaro|leto|podzim|zima`), chomáčky jako odrážky. Obrázky mají být volné a nedokonalé.
  Barvy z loga: zelená odkazy a výběr, tyrkysová `--color-action` hlavní tlačítka, malinová `--color-pop` / `--tint-pop` počítadla.
- Světlá značková plocha je `--tint-brand`; `--tint-green` patří stavu „přítomni" a je společná.
- Nová školka = blok v `skoly.js`, blok tokenů v `skolky.css` a vlastní pozadí a obrázky. Komponenty se neupravují.

## Skin Vhaaji – „Deník z háje" (27. 10. 2026)

Vizuální směr C, vybraný designérkou z konceptu tří variant a doladěný ručně ve Figmě
(„Vhaaji – design systém" → stránka „Draft · přehled průvodce", rámce „C · původní rozložení"
a „C · desktop"). V kódu je to **skin**: [src/styles/skin-vhaaji.css](../src/styles/skin-vhaaji.css)
se načítá poslední a mění jen vzhled. Rozložení, obsah a komponenty zůstávají společné.
Zatím ho nosí **průvodcovská appka**; rodič a admin přijdou v dalším kroku. Ostatní školky
skin nenačítají a drží univerzální Bricolage + Inter (oddíl „Univerzální typografie").

**Typografie (jen Vhaaji)**
| Role | Písmo | Token |
|---|---|---|
| Nadpisy, datum, čísla | Alegreya (Medium 19 nadpis karty, Bold 26/36 datum, Bold 34 čísla) | `--font-serif` |
| Text, popisky, tlačítka | Lexend | `--font-sans` |

Nejmenší text **11,5 px** (štítky, popisky skupin), popisky a časy **12,5 px** – kvůli čtení
venku. Kontrast AA prošel všude (nejnižší šedá na pastelu 4,8 : 1). Datum akce a jiné číslice
v textu píšeme Lexendem: Alegreya má minuskové číslice, v datu se hůř čtou.

**Plochy a tvary**
- **Karta:** bez linky, `rgba(249,247,241,.92)`, zaoblení 22 px, měkký stín `--shadow-card`.
  Na desktopu je ranní řada jedna plocha dělená svislými linkami.
- **Skvrna (počty docházky):** nepravidelné zaoblení `--blob-r`, tinta podle stavu (zelená přítomni,
  růžová absence, modrá dopolední, okrová odpolední, světlá okrová celodenní), šipka › = klikací.
  Nula absencí je neutrální. **Spí** není stav docházky (P2): bez výplně, čárkovaně, ☾ u čísla.
- **Tlačítka:** primární tmavě zelená pilulka (jediná výrazná akce na obrazovce); sekundární
  = `.cardlink` jako světle zelená pilulka s linkou a šipkou →.
- **Akvarel** z vhaaji.cz nahoře přes celou šířku, rozplývá se do pozadí; podle ročního období
  se nemění (změna by vyžadovala nové malby a přeměření kontrastu).

**Kresby** – linoryty designérky ([src/scripts/kresby.js](../src/scripts/kresby.js), `kresba(k)`),
barvu berou z inkoustu (`currentColor`), jsou dekorace (`aria-hidden`):
- **Dubánek v hlavičce** (od 27. 12. 2026 místo ptáčka, `SKOLA.predmety.ptacek_*`): dřevěná loutka školky zdraví zpoza karet. Jaro má věneček z květů, léto z lučního kvítí a jahod, podzim z listí a jeřabin, zima z větviček a k tomu šálu. **Andělka**, kočička školky, se drží linky na kartě Novinky ze školky a jinde se neopakuje;
- **vodovky na kartách Vhaaji** (od 27. 12. 2026 místo linorytů): vrabci, červenka, batoh, miska, třídnice, kalendář, dort. Stojí na lince pod nadpisem karty,
  výšku a přesah má každý obrázek v `skoly.js`. Akvarel v hlavičce je originál z webu v plném rozlišení (`vhaaji-akvarel.css`);
- **datum v hlavičce rodiče** je nadpis i výběr dne: podtržené, klepnutím rozbalí kalendář, po stranách má šipky ‹ ›. Jiný den má odkaz „Zpět na dnešek";
- **přehled rodiče na počítači** má stejnou kostru jako přehled průvodců: společný panel (`.dash-rod`: docházka, vzkazy, program) a pod ním mřížka
  se zarovnanými konci karet (`.dash-g`). Na mobilu zůstávají karty pod sebou.
- **ptáček** (v `kresby.js` zůstává, v hlavičce už není) ve čtyřech ročních obdobích (`kresbaPtacek(měsíc)`): jaro 3–5, léto 6–8,
  podzim 9–11, zima 12–2. Všechny varianty mají stejný formát, kompozice se nehýbe; text hlavičky
  má vyhrazený sloupec a pod kresbu nezajíždí;
- **kresby v kartách** vpravo nahoře, přesahují do rohu (třídnice, básnička, akce); obsah karty
  začíná pod nimi;
- **lísteček** jako odrážka řádků v hlavičce.

**Mikrocopy** – bez teček „·" (oddíl „Přístupnost a mikrocopy"); typ vzkazu tučně s dvojtečkou.

**Co skin nemění:** stavovou paletu, mezery, dotykové cíle ≥ 44 px, slovník docházky.
Figma knihovna je zrcadlo kódu – po změně tokenů skinu je potřeba ji dohnat.
