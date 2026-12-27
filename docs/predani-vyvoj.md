# Předání do vývoje – IS MaHaJa

Stav k 27. 12. 2026. Tohle je vstupní dokument: co je navržené, podle jakých pravidel to má fungovat, co prototyp jen předstírá
a co je potřeba rozhodnout. Podrobnosti jsou v odkazovaných souborech.

**Jak dokument číst.** U pravidel je jeden ze tří štítků:

- **platí** – potvrzené příručkou, dnešním IS nebo zadáním designérky
- **návrh** – v prototypu funguje, ale provozně ho ještě nikdo neschválil
- **ověřit** – chybí podklad, hodnota je odhad nebo převzatá odjinud

Když si prototyp a dokument odporují, ozvi se, prosím. Nehádej, co je záměr a co chyba.

**Obsah:** [1. Odkazy](#1-kde-co-je) · [2. Co se staví](#2-co-se-staví) · [3. Role a práva](#3-role-a-práva) ·
[4. Pravidla provozu](#4-pravidla-provozu) · [5. Rozdíly proti dnešnímu IS](#5-kde-se-prototyp-liší-od-dnešního-is) ·
[6. Co je jen naoko](#6-co-prototyp-jen-předstírá) · [7. Server](#7-co-musí-hlídat-server) · [8. Vzhled](#8-vzhled-a-chování) ·
[9. Není navržené](#9-co-není-navržené) · [10. Pořadí](#10-navržené-pořadí-stavby) · [11. Otázky](#11-otevřené-otázky)

---

## 1. Kde co je

| Co | Odkaz |
|---|---|
| Rozcestník všech rolí a školek | https://chotenovskalenka.github.io/intraweb-prototype/ |
| Přihlášení (kontakt `k.dvorakova@email.cz`, heslo `ukazka`) | [MaHaJa](https://chotenovskalenka.github.io/intraweb-prototype/dist/prototyp_prihlaseni.html) |
| Design systém podle školky, hodnoty čte z kódu | [Vhaaji](https://chotenovskalenka.github.io/intraweb-prototype/dist/prototyp_design-system.html?skolka=vhaaji), [Jaata](https://chotenovskalenka.github.io/intraweb-prototype/dist/prototyp_design-system.html?skolka=jaata), [Maata](https://chotenovskalenka.github.io/intraweb-prototype/dist/prototyp_design-system.html?skolka=maata), [kuchyň a vedení](https://chotenovskalenka.github.io/intraweb-prototype/dist/prototyp_design-system.html?skolka=spolecna) |
| Objekty a jejich stavy | [objekty-systemu.md](objekty-systemu.md) |
| Diagramy hlavních postupů | [flows.md](flows.md) |
| Proč je co jak | [decision-log.md](decision-log.md) (dlouhý, hledej podle názvu sekce; novější zápis platí před starším) |
| Co zjistil výzkum, bez osobních údajů | [vyzkum-zjisteni.md](vyzkum-zjisteni.md) |
| Předloha CLAUDE.md pro práci s Claude Code v ostrém projektu | [predani-CLAUDE.md](predani-CLAUDE.md) (zkopírovat do kořene projektu a doplnit místa DOPLNIT) |
| Zdrojový kód | `src/` (upravuje se), `dist/` (výstup z `./build.sh`, ručně neupravovat) |

Prototyp se ovládá adresou: `?skolka=vhaaji | jaata | maata`, `?role=pruvodce | vedouci | hospodarka | kuchyn`,
`?ucet=katerina` (člověk s více rolemi). „Teď" je napevno středa 3. 6. 2026: rodič 7:40, průvodci 10:00.

Soubory `plan-faze-*.md`, `roadmapa.md` a `*-srovnani.html` jsou historie práce, číst je nemusíš.

## 2. Co se staví

Jeden webový systém, tři aplikace podle toho, kdo ho používá. Žádná nativní aplikace.

| Aplikace | Pro koho | Zařízení | Sekce |
|---|---|---|---|
| **Rodič** (`src/rodic.html`) | rodiče jedné školky | mobil | Přehled, Novinky, Docházka a náhrady, Profil dítěte, Platby, Kalendář, Jídelníček, Tématický plán, Fotky, Kontakty |
| **Průvodce** (`src/pruvodce.html`) | průvodci, vedoucí průvodce, Kulturní fond | mobil | Přehled, Docházka, Třídnice, Jídelníček, Novinky, Vzkazy, Kalendář a akce, Příprava, Docházka průvodců, Děti, Fotky, Kontakty; Kulturní fond má navíc sekci Kulturní fond |
| **Průvodce v roli kuchyň** | kuchyň všech tří školek | mobil | Přehled porcí, Objednávka, Jídelníček, Kontakty |
| **Vedení** (`src/admin.html`) | vedení a administrativa | počítač, na mobilu použitelné | Přehled, Docházka, Platby, Náhrady, Děti a matrika, Novinky, Porady a evaluace, Třídnice |

**Tři věci, na kterých návrh stojí:**

1. **Telefon před dětmi je tabu.** Průvodce potřebuje údaj během vteřin, proto je dnešek hned na první obrazovce a nic se nehledá.
2. **Jedno místo, kterému se dá věřit.** Totéž číslo musí vyjít stejně rodiči, průvodci, kuchyni i na faktuře.
3. **Důsledek je vidět předem.** Rodič před odesláním omluvy ví, jestli vznikne náhrada. Vedení před vystavením faktur vidí součet.

**Školky.** Vhaaji, Jaata a Maata tvoří MaHaJa: rodič a průvodce vidí svou školku v jejím vzhledu, vedení a kuchyň vidí všechny tři
v neutrálním vzhledu.

## 3. Role a práva

Vedení má stejná práva jako vedoucí průvodce, ale ve všech školkách (**platí**). Prototyp to zatím neukazuje: docházku a třídnici má vedení jen ke čtení
a rozpis průvodců tam není. **Kulturní fond je běžný průvodce, který má navíc jen správu fondu** (**platí**). Ostatní práva odpovídají prototypu, v kódu jsou na jednom místě, `src/scripts/pruvodce/core.js` (`smiZapisovat`, `smiJinyDen`…).

| Co | Průvodce | Vedoucí průvodce | Kulturní fond | Kuchyň | Vedení | Rodič |
|---|---|---|---|---|---|---|
| Číst docházku | ano | ano | ano | jen počty porcí | všechny školky | své dítě |
| Zapsat dnešní docházku | ne | ano | ne | ne | ano | ne, omluvit ji může do 20:00 předchozího dne |
| Opravit minulý nebo budoucí den | ne | ano | ne | ne | ano | jen budoucí |
| Uzavřít nevyřešenou absenci | ne | ano | ne | ne | ano | ne |
| Měnit rozpis průvodců | ne | ano | ne | ne | ano | ne |
| Měnit jídelníček | ne | ne | ne | ano | ne | ne |
| Upravit počty porcí, poslat objednávku | ne | ne | ne | ano | ne | ne |
| Spravovat kulturní fond | ne | ne | ano | ne | ne | vidí zůstatek dítěte |
| Psát novinky | ano | ano | ano | ne | ano | ne |
| Psát do třídnice | ano | ano | ano | ne | ano | ne |
| Faktury, náhrady, matrika | ne | ne | ne | ne | ano | své platby a náhrady |

- **Jeden člověk má jeden účet a může mít víc rolí.** Po přihlášení se otevře nejvyšší z nich, ostatní jsou v patičce menu
  pod „Přepnout na". Pořadí (**návrh**): vedení, vedoucí průvodce, Kulturní fond, průvodce, kuchyň, rodič.
- Role `hospodarka` se v textech všude jmenuje **Kulturní fond**, klíč v kódu zůstal starý.

## 4. Pravidla provozu

### Omluvenky

| Kdy | Kdo | Výsledek | Štítek |
|---|---|---|---|
| do 20:00 předchozího dne | rodič | omluveno, náhrada vznikne | platí |
| po 20:00 a ráno do 8:30 | rodič jen nahlásí, že dítě nepřijde | omluveno, náhrada nevznikne | návrh, ověřit, jestli zůstane |
| po 8:30 | vedoucí průvodce nebo vedení | omluveno, náhrada nikdy | návrh |
| nikdo neomluvil | odškrtne vedoucí průvodce | „nepřišlo, nevyřešeno", dokud se neuzavře | návrh |

- Důvod je povinný a nemá předvolbu: nemoc, rodinné důvody, dovolená, jiné.
- Dítě je **přítomné, dokud někdo nezapíše opak**. Kdo se neomluví, počítá se do obědů.
- Omluva na víc dní se posuzuje **den po dni**: část dní může mít náhradu a část ne.
- Budoucí omluvu může rodič zrušit nebo zkrátit. Náhrada za zrušený den zmizí a okno to řekne předem.
- „Nevyřešeno" je pracovní stav, ne výtka rodině, průvodcům se proto píše „nepřišlo, nevyřešeno". „Neomluveno" je až u dnů, které už proběhly.

### Docházka

| Typ | Vhaaji | Jaata | Maata |
|---|---|---|---|
| Dopolední do | 13:30 | 13:30 | 13:00 (ověřit) |
| Odpolední do | 15:00 | 15:00 | 15:00 (ověřit) |
| Celodenní do 17:00 | jen úterý | jen čtvrtek | úterý (ověřit) |

Dítě s celodenní docházkou se v ostatní dny počítá jako odpolední. Vše je v `src/scripts/skoly.js` (`DOCH_CASY`, `CELODEN`).
Čtvrtek v Jaatě vychází z podkladů k vyúčtování za tři měsíce, škola ho výslovně nepotvrdila.

### Náhrady

- Počítají se **v hodinách**, ne ve dnech. Zůstatek se vždy sčítá ze záznamů, nikdy se neukládá jako číslo.
- **Vhaaji (platí):** 20 % délky včas omluveného dne. Odpolední den 7 h dá 1,4 h.
- **Maata (platí pro 2024/25, ověřit pro další roky):** pevný balík hodin na rok podle počtu dnů v týdnu, omluvy ho nemění.
  Polovina se má vyčerpat v 1. pololetí. Tabulka je v `NAHR_PRAVIDLA`.
- **Jaata (ověřit):** pravidlo v podkladech není, dočasně 20 %.
- Čerpá se delším pobytem (dopolední do 15:00 nebo do 17:00, odpolední do 17:00) nebo příměstským táborem.
- Propadají 30. 6., do dalšího roku se nepřenášejí.
- **Výběr dne, kdy rodič náhradu čerpá, navržený není.** Naplánovaná náhrada je v prototypu jen jako ukázka.

### Stravné a platby

- Školné se vystavuje dopředu, stravné zpětně podle skutečné docházky.
- Stravné: dopolední svačina, oběd, odpolední svačina (ta jen nad dopolední docházku). Omluvený den se neúčtuje.
- „Odchod před obědem": účtuje se jen dopolední svačina (**návrh**).
- Neomluvená a pozdě omluvená absence se v prototypu neúčtuje (**ověřit**).
- Upomínka jde poslat jen po splatnosti a k částečně uhrazené faktuře.
- **Ceny v prototypu jsou ukázkové.** Zdrojem mají zůstat sazby nastavené v dnešním IS, školka si je umí změnit sama a o to nesmí přijít.

### Kuchyň a objednávka obědů

- Počet porcí dává docházka, kuchyň ho může ručně přepsat. Původní číslo zůstává vidět a jde se k němu vrátit.
- Objednávka na zítřek se posílá e-mailem **po 21:00**. Jsou v ní jen počty a porce bez alergenů, **nikdy jména dětí**.
- Školka své počty potvrdí „Hotovo". Pozdější změna počtu potvrzení zruší.
- Když se čísla změní po odeslání, pošle se oprava. Historie ukazuje kdo, kdy a kolik.

### Co smí vidět rodič

- Záznamy o dítěti jsou **ve výchozím stavu interní**, sdílí se vědomým krokem.
- Záznam z konzultace má dvě pole: domluvu (rodič vidí) a interní poznámku (nevidí nikdy).
- Poznámky k dětem z třídnice jsou jen pro tým. Netisknou se a ve veřejné části třídnice nejsou jména dětí.

### Další objekty

V [objekty-systemu.md](objekty-systemu.md) jsou omluvenka, náhrada, novinka, porada a absence. Tyhle tam chybí:

| Objekt | Stavy nebo pravidlo | Kde v kódu |
|---|---|---|
| Vzkaz | jedna rodina, oběma směry; platí na den; 6 typů (vyzvedne někdo jiný, přijdeme později, vyzvedneme dřív, zdravotní, vybavení, jiné) | `ZPRAVA_TYPY` v `shared.js`, `screens/vzkazy.js` |
| Faktura | uhrazeno, neuhrazeno, po splatnosti, částečně uhrazeno, čeká na spárování, přeplatek, storno | `PLATBASTAVY` v `admin/data.js` |
| Den docházky | ve školce, náhrada, omluveno, neomluveno, plán, svátek | `denDitete` v `admin/data.js` |
| Den třídnice | stav se odvozuje z vyplněných polí, žádné „odevzdat"; u pole je kdo a kdy ho zapsal | `trStav` v `pruvodce/tridnice-data.js` |
| Čerpání fondu | vede se po dětech; akce se strhne jen dětem, které se jí zúčastnily | `screens/fond.js` |

## 5. Kde se prototyp liší od dnešního IS

Vychází z průzkumu dnešního IS, neúplného. Oprav, prosím, co nesedí. U každého bodu je potřeba vědět, co má platit.

| Téma | Dnešní IS | Prototyp |
|---|---|---|
| Délka lesní dopolední docházky | 8:00–13:00, **5 h** | do 13:30, **5,5 h**, mění to i výši náhrady |
| Platnost náhrad | nastavení „počet dnů pro výpočet náhrad: **300**" | propadají **30. 6.** |
| Plná třída | v den s plnou kapacitou nejde náhradu přidat | kapacita se u náhrad **nehlídá**, v ostré verzi musí |
| Omluva po 20:00 | už jen „neomluveno" | rodič může do 8:30 nahlásit absenci, „omluveno" bez náhrady (návrh) |
| Oprava docházky vedením | ano | jen čtení, v ostré verzi **má umět opravovat** |
| Fialová ve vyúčtování | bez legendy, vždy u dne delšího, než má dítě v plánu | čerpaná náhrada (**ověřit**) |
| Dny v týdnu | cena podle počtu dnů, děti nechodí nutně každý den | počet dnů má vliv jen na balík Maaty, v mřížce docházky chodí všichni pět dní |

## 6. Co prototyp jen předstírá

- **Ukládání.** Vše je v paměti, po obnovení stránky se vrátí ukázka. Žádná databáze, žádné API.
- **Propojení aplikací.** Omluva od rodiče se průvodci sama neobjeví. Vypadá to tak jen proto, že mají sladěná ukázková data.
- **Přihlášení.** Heslo je v kódu a přihlášeného člověka nese adresa.
- **Odesílání.** E-maily, upomínky, objednávka obědů a obnova hesla jen ukážou hlášku.
- **Banka.** „Čeká na spárování" je jen stav a úhrada se značí ručně.
- **Faktury** se nevystavují doopravdy. Editor faktury a číselné řady navržené nejsou, zůstává to, co IS umí dnes.
- **Fotky a děti.** Jména, telefony i rodná čísla jsou smyšlená. Do veřejného repozitáře nikdy nedávej ostrá data.

Kód ber jako **předlohu chování, ne jako základ**. Převzít se dají CSS tokeny, komponenty, texty a pravidla v `skoly.js`.
Vykreslování přes `innerHTML` a globální proměnné do ostré verze nepatří.

## 7. Co musí hlídat server

Prototyp tohle řeší jen vzhledem, a to v ostrém provozu nestačí.

1. **Oddělení školek.** Rodič dostane jen data svých dětí, průvodce jen svou školku. Všechny tři vidí jen vedení a kuchyň.
2. **Práva rolí** podle kapitoly 3, u každého zápisu znovu.
3. **Lhůty 20:00 a 8:30** podle času serveru v pražském čase, ne podle telefonu.
4. **Kdo a kdy** změnil docházku, omluvu, porce a platbu. Prototyp to na několika místech ukazuje.
5. **Souběh.** Docházku a třídnici upravuje víc lidí naráz, zápis jednoho nesmí tiše přepsat druhého.
6. **Jeden výpočet.** Přítomní, porce, náhrady a stravné musí vycházet ze stejné docházky, ne ze čtyř kopií.
7. **Text od uživatele** vždy ošetřit. V prototypu to dělá `esc()`.
8. **Citlivé údaje.** Rodná čísla, zdravotní údaje a interní záznamy jen rolím, které je potřebují.
9. **Přihlášení.** Na neznámý kontakt i špatné heslo stejná odpověď, omezený počet pokusů, bezpečnější heslo.

## 8. Vzhled a chování

Přesné hodnoty jsou na živé stránce design systému a v `src/styles/tokens.css`, `skin-vhaaji.css` a `skolky.css`.
Neopisuj čísla, ber tokeny: `skin-vhaaji.css` a `skolky.css` přepisují část toho, co je v `tokens.css`.

- **Písmo:** Alegreya pro nadpisy a čísla, Lexend pro ostatní text. Stejné pro všechny školky. V ostré verzi je hostuj u sebe, ne z Google Fonts.
- **Barvy:** školka mění značkové barvy, pozadí hlavičky, obrázky a logo. **Význam stavů (`--state-*`) je všude stejný,** odstín se drobně liší jen u upozornění (Maata), utlumených šedých a značkového stavu.
  Stav nikdy nenese jen barva, vždy i text.
- **Mezery:** jen přes `--space-*`. Kroky s `-tight` jsou těsnější půlkroky pro husté řádky. V px zůstaly jen rozměry rozložení (nad 24 px), hodnoty ve výpočtech a kalendář.
- **Tlačítka:** `--color-action` a `--color-pop` mají jen Jaata a Maata, Vhaaji a společný vzhled mají tlačítka v `--color-primary-strong`.
- **Šířky:** hlavní zlom je **900 px**. Pod ním mobil s vysouvacím menu, od něj širší rozložení. Vedení má tabulky od 1240 px, pod tím karty.
  Měsíc docházky se na úzkém displeji posouvá do strany a jméno zůstává vlevo.
- **Dotyk:** cíle alespoň 44 × 44 px, výjimky jsou v [design-system.md](design-system.md).
- **Klávesnice:** klikací řádky a dny reagují na Tab, Enter a mezerník. Po překreslení se zaměření vrací na stejné místo. Obrys jen při ovládání klávesnicí.
- **Animace:** jen krátké (tlačítka 0,15 s, menu, hláška dole) a respektují systémové omezení pohybu.
- **Texty:** průvodci tykáme, rodiči vykáme, vedení neosobně. Datum „3. 6. 2026". Systém se jmenuje „IS", ne „intraweb". Tečka „·" se jako oddělovač v aplikaci nepoužívá.
- **Chyby formuláře:** hned u pole a slovy, co s tím. Tlačítko se po chybě nezamkne.

**Než to půjde naostro, chybí:** souhlas Jaaty a Maaty s obrázky (vznikly podle jejich webů), původní soubory log.

## 9. Co není navržené

Tady se, prosím, ozvi, než si to vymyslíš. Většinou půjde o drobnost.

- načítání, výpadek signálu a neuložený zápis (průvodci jsou v lese, tohle bude potřeba brzy)
- výběr dne, kdy rodič čerpá náhradu, včetně plné třídy
- upozornění na telefon a nastavení, které e-maily chce člověk dostávat
- potvrzení, že si průvodce vzkaz od rodiče přečetl
- správa účtů a rolí, nastavení cen a tříd (zůstává dnešní administrace)
- nastavení účtu pro průvodce a Kulturní fond (rodič a vedení ho mají)
- konec školního roku: přechod dětí, archiv, propadnutí náhrad
- přihlašování na tábory a školku v přírodě
- vlastní děti, průvodci a akce Jaaty a Maaty (v prototypu mají ukázku z Vhaaji)

## 10. Navržené pořadí stavby

**Návrh k debatě.** Jde po krocích, každý přinese něco použitelného sám o sobě. Řazeno podle toho, co výzkum doložil nejsilněji a co na čem závisí.

| Krok | Co | Proč |
|---|---|---|
| 0 | Tokeny a základní komponenty, přihlášení, role, práva a oddělení školek | stojí na tom všechno ostatní |
| 1 | **Docházka a omluvenky:** Přehled a Docházka rodiče, Přehled a Docházka průvodce | denní použití na mobilu a zdroj čísel pro zbytek |
| 2 | Vzkazy, kontakty, novinky | malé věci, které lidem hned ubydou z WhatsAppu |
| 3 | **Náhrady** u rodiče i vedení | nejčastější nejasnost ve výzkumu; nejdřív potvrdit pravidla |
| 4 | Docházka a Platby vedení | měsíční rutina, potřebuje kroky 1 a 3 |
| 5 | Kuchyň a objednávka obědů | potřebuje krok 1, jinak je samostatná |
| 6 | Třídnice, kalendář a akce, příprava, matrika, porady, fond, fotky | dnes žijí v tabulkách, dají se přesouvat po jedné |

Při každém nasazení připravit krátký popis, co je nového a co zmizelo.

**Krok 1 je hotový, když:**

- rodič omluví dítě na zítřek ze svého přehledu a hned vidí, jestli vznikla náhrada
- průvodce po otevření vidí počty dnešního dne bez jediného klepnutí a do minuty i novou omluvu
- přehled rodiče, průvodce a kuchyně ukazuje stejná čísla
- omluva ve 20:01 náhradu nevytvoří, i když má telefon špatně nastavený čas
- vše jde ovládat na telefonu širokém 360 px

## 11. Otevřené otázky

### Na vývojáře

1. Jde víc adres (`is.vhaaji.cz`, `is.jaata.cz`, `intraweb.maata.cz`) nad jedním systémem? Návrh je v decision-logu, sekce „na jaké adrese IS poběží".
2. Rodič s dětmi ve dvou školkách: půjde jedno přihlášení přes různé adresy?
3. Jak dnes IS počítá náhrady a proč se to rozchází s ruční tabulkou vedení?
4. Jde zprovoznit párování plateb s bankou? Bez něj bude „uhrazeno" vždy ruční.
5. Obnova hesla pro lidi bez e-mailu? A má mít vedení druhé ověření?
6. Co by mělo fungovat bez signálu? Stačí poslední načtený přehled, nebo i zápis?
7. Mění se návrhem něco, co nepůjde přenést ze stávajících dat?

### Na vedení

1. **Blokuje krok 1:** rodič omlouvá do 20:00 předchozího dne. Smí po ní ještě ráno do 8:30 nahlásit, že dítě nepřijde (bez náhrady), nebo to po 20:00 řeší jen školka?
2. **Blokuje krok 3:** délka dopolední docházky (5 h, nebo 5,5 h), platnost náhrad, pravidlo Jaaty, tabulka Maaty pro letošní rok.
3. **Blokuje krok 4:** význam fialové ve vyúčtování, účtování jídla při neomluvené a pozdní absenci, celodenní den Maaty.
4. **Blokuje krok 5:** adresa kuchyně, kdo objednávku pošle, když chybí člověk, který ji posílá, a jestli kuchyň přijetí potvrzuje.
5. Kdo zapisuje porce za Jaatu a Maatu a kdo spravuje kulturní fond v jednotlivých školkách?
6. MiniMaata je v dnešním IS zvlášť, v prototypu není. Má mít vlastní třídu?

### Na designérku

Všechno z kapitoly 9, souhlasy a loga z kapitoly 8 a konečný název „IS MaHaJa" (zatím na zkoušku).
