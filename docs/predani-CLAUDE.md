<!-- Předloha. Zkopíruj do kořene repozitáře ostrého IS jako CLAUDE.md (nebo připoj ke stávajícímu)
     a doplň místa označená DOPLNIT. Tenhle komentář pak smaž. -->

# CLAUDE.md – IS MaHaJa

Informační systém lesních školek. Redesign probíhá **postupně nad stávajícím systémem**: žádný přepis od nuly, žádná nativní aplikace.
Veškeré texty v rozhraní jsou česky.

## Projekt

- Technologie a verze: DOPLNIT
- Spuštění lokálně: DOPLNIT
- Testy a kontrola kódu: DOPLNIT
- Nasazení: DOPLNIT
- Databáze a instance (co kde leží, co se mezi nimi přenáší): DOPLNIT
- Části, na které se nesmí sahat bez domluvy: DOPLNIT

## Předloha návrhu

Návrh je v repozitáři `chotenovskalenka/intraweb-prototype`. Naklonuj ho vedle tohoto projektu, cesta: DOPLNIT.

| Hledám | Soubor v prototypu |
|---|---|
| Pravidla, práva, co je otevřené | `docs/predani-vyvoj.md` – **přečti před prací na nové obrazovce** |
| Objekty a stavy | `docs/objekty-systemu.md` |
| Postupy krok za krokem | `docs/flows.md` |
| Proč je něco takhle | `docs/decision-log.md` – dlouhý, hledej v něm podle tématu; novější zápis platí před starším |
| Barvy, písmo, mezery | `src/styles/tokens.css`, pak `skin-vhaaji.css` a `skolky.css`, které ho přepisují |
| Rozdíly mezi školkami | `src/scripts/skoly.js` |
| Obrazovky | `src/scripts/rodic/screens/`, `src/scripts/pruvodce/screens/`, `src/scripts/admin/screens/` |

Živě: https://chotenovskalenka.github.io/intraweb-prototype/

`dist/` v prototypu nečti, je vygenerovaný a obrovský. Soubory `kresby.js`, `skoly.js`, `photos.js`, `news-photos.js`, `tema-posters.js`, `vhaaji-akvarel.css`, `jaata-vlna.css` a `maata-papir.css` obsahují vložené obrázky,
proto v nich hledej, nečti je celé.

**Prototyp je předloha chování a vzhledu, ne kód k převzetí.** Převzít se dají tokeny, CSS komponent, texty a pravidla.
Nepřebírej vykreslování přes `innerHTML`, globální proměnné, ukázková data, pevné datum 3. 6. 2026 ani přihlášení s heslem v kódu.

## Jak pracovat

1. Než začneš obrazovku, otevři ji v prototypu ve všech rolích, kterých se týká.
2. Najdi, co už stávající systém umí, a použij to. Nestav druhou docházku vedle první.
3. Pravidla v předání mají štítek **platí**, **návrh** nebo **ověřit**. U „návrh" a „ověřit" se zeptej, než je napevno zapíšeš do kódu.
4. Když si prototyp, dokument a stávající systém odporují, nevybírej sám. Popiš rozpor a zeptej se.
5. Co navržené není (načítání, výpadek signálu, výběr dne náhrady a další, kapitola 9 předání), nevymýšlej potichu. Navrhni a počkej na souhlas.
6. Dělej malé změny, které jdou samostatně nasadit a vrátit.

## Role

Rodič, průvodce, vedoucí průvodce, Kulturní fond, kuchyň, vedení. Jeden člověk má jeden účet a může mít víc rolí.
Vedení má stejná práva jako vedoucí průvodce, ale ve všech školkách. Kulturní fond je běžný průvodce, který navíc spravuje fond. Kdo co smí, je v tabulce v kapitole 3 předání. Práva se ověřují **na serveru u každého čtení i zápisu**, skrytí tlačítka nestačí.

## Pravidla, která se nesmí rozbít

- **Jeden zdroj docházky.** Počty přítomných, porce, náhrady i stravné se počítají ze stejných záznamů. Součty se neukládají vedle jako druhá pravda.
- **Dítě je přítomné, dokud někdo nezapíše opak.**
- **Lhůta 20:00 předchozího dne** rozhoduje, jestli omluva vytvoří náhradu. Počítá se podle času serveru v pásmu `Europe/Prague`.
  Vícedenní omluva se posuzuje den po dni.
- **Náhrady jsou v hodinách** a pravidlo má každá školka své: Vhaaji 20 % omluveného dne, Maata pevný roční balík. Jaatu ověřit.
- **Kdy je celodenní docházka, se liší podle školky:** Vhaaji úterý, Jaata čtvrtek, Maata každý den. Časy jsou všude stejné: 13:00, 15:00 a 17:00.
- **Co se liší podle školky, patří do nastavení,** ne do podmínek v kódu: časy, celodenní den, náhrady, ceny jídla, vzhled, kontakty.
- **Rodič dostane jen data svých dětí,** průvodce jen svou školku. Všechny tři školky (Vhaaji, Jaata, Maata) vidí jen vedení a kuchyň.
- **Záznamy o dítěti jsou interní,** dokud je někdo vědomě nenasdílí rodiči. Interní poznámku nesmí server rodiči vůbec poslat.
- **V objednávce obědů nejsou jména dětí,** jen počty a porce bez alergenů.
- U docházky, omluv, porcí a plateb se ukládá, **kdo a kdy** je změnil.

## Osobní údaje

- V systému jsou rodná čísla, zdravotní údaje a kontakty dětí. **Ostrá data nepatří do gitu, testů, logů, snímků obrazovky ani do konverzace s AI.**
- Na vývoj a testy používej smyšlená data. Neotevírej zálohy ani exporty ostré databáze.
- Hesla, klíče a přístupy k bance nebo poště nikdy do repozitáře.
- Skript, který mění ostrá data nebo rozesílá e-maily, nespouštěj. Připrav ho a nech spuštění na člověku.

## Vzhled

- Barvy, mezery, zaoblení a velikosti písma jen přes tokeny, nikdy natvrdo.
- Školka mění značkové barvy, pozadí, obrázky a logo. Význam stavů `--state-*` je všude stejný, odstín se drobně liší jen u upozornění (Maata), utlumených šedých a značkového stavu. Stav nikdy nenese jen barva, vždy i text.
- Velikosti písma, řádkování, zaoblení a škála mezer jsou pro všechny školky společné. Výjimka je tvar skvrny s počtem (`--blob-r`) v Jaatě.
- Mezery ber z `--space-*`. Kroky s `-tight` jsou těsnější půlkroky pro husté řádky a štítky.
- Vedení a kuchyň mají neutrální společný vzhled bez obrázků.
- Barvy loga a obrázků z design systému nejsou barvy pro text. Na text a tlačítka ber jen ty s tokenem.
- Písmo: Alegreya pro nadpisy a velká čísla, Lexend pro zbytek.
- Rodič a průvodce jsou navržení pro mobil od 360 px, vedení pro počítač. Hlavní zlom je 900 px.
- Dotykové cíle alespoň 44 × 44 px, kontrast textu alespoň 4,5 : 1, vše ovladatelné klávesnicí a s viditelným zaměřením.
- **Průvodce má telefon v ruce jen na vteřiny.** Dnešní údaje musí být vidět hned po otevření, bez hledání.

## Texty

- Průvodci **tykáme**, rodiči **vykáme**, vedení píšeme neosobně.
- Systém je „IS", ne „intraweb". Role je „Kulturní fond", ne „hospodářka" (klíč `hospodarka` v prototypu je jen historický).
- Do 20:00 předchozího dne „omluveno", potom „neomluveno" s důvodem. Mezistav „nevyřešeno" neexistuje.
- Datum „3. 6. 2026", čas „8:30". Tečka „·" se jako oddělovač nepoužívá.
- Chyba se píše u pole a říká, co s tím.

## Hotovo znamená

- Sedí práva pro všechny role, i při přímém volání serveru.
- Lhůty mají test na hranici: 19:59 ještě včas, 20:00 už po termínu (tak to má prototyp), přechod na letní a zimní čas.
- Vyzkoušeno pro každou školku, které se změna týká, na šířce 360 px i na počítači.
- Prázdný stav, chyba a dlouhé jméno nerozbijí obrazovku.
- Stejné číslo vidí rodič, průvodce, kuchyň i vedení.
- Ke změně je krátký popis pro uživatele: co je nové a co zmizelo.
