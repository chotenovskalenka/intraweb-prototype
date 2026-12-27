# Plán: průchod a otestování celého prototypu

Sepsáno 27. 12. 2026, před předáním na vývoj. Jde o technický a obsahový průchod (funguje to,
sedí čísla, drží vzhled), ne o testování s respondenty.

## Co se testuje

| Aplikace | Role | Obrazovky | Šířky |
|---|---|---|---|
| Rodič | rodič (obě děti) | 10 sekcí, nastavení účtu, všechna okna | 375 a 1280 px |
| Průvodce | průvodce, vedoucí, hospodářka | až 13 sekcí a můj profil | 375 a 1280 px |
| Průvodce | kuchyň | přehled, objednávka, jídelníček, kontakty, můj profil | 375 a 1280 px |
| Vedení | vedení (4 školky) | 7 sekcí | 1280 a 1024 px |

## Kolo 1: Projde se všechno (automaticky)

Skript otevře každou sekci v každé roli a šířce a hlídá:

- chyby v konzoli a prázdné nebo nedokreslené obrazovky (`undefined`, `NaN`),
- přetečení do strany a uříznutý text,
- tlačítka, která nic nedělají nebo volají neexistující funkci,
- malé dotykové plochy (pod 44 px) na mobilu, tlačítka bez popisku,
- tečku „·" jako oddělovač, tykání a vykání, formát data.

## Kolo 2: Úkoly od začátku do konce

**Rodič**
1. Omluvit zítřek z přehledu; omluvit týden; omluvu vrátit zpět.
2. Nahlásit dnešní absenci (do 8:30 a po 8:30) a oběd.
3. Hromadně nastavit docházku; zkontrolovat, že sedí náhrady a omluvenky.
4. Poslat informaci průvodcům a stáhnout ji.
5. Přečíst novinku a vzkaz, najít akci v kalendáři, jídlo na příští týden, nezaplacenou fakturu.
6. Upravit profil dítěte a údaje účtu; přepnout dítě a ověřit, že se data nemíchají.

**Průvodce a vedoucí**
1. Ranní docházka: příchody, absence, uzavření, oprava zpětně (smí jen vedoucí).
2. Napsat zápis do třídnice, dětské poznámky, dohledat starší týden.
3. Vytvořit a sdílet novinku; poslat vzkaz rodiči; dohledat starší vzkaz.
4. Připravit tematický plán; vytvořit a upravit akci.
5. Směny průvodců, detail dítěte, fotky, kontakty.

**Hospodářka:** kmenová data dítěte, kulturní fond, strhnutí za akci jen přítomným dětem.

**Kuchyň:** upravit porce jedné školky, alergie (PDF), objednávka na zítra, stav po 21:00, historie.

**Vedení:** přepínání školek, platby, náhrady s pravidlem školky, matrika, novinka, porada,
třídnice (co chybí, tisk týdne).

## Kolo 3: Sedí to dohromady?

- Stejná čísla na všech místech: přítomní, porce, alergie, zůstatek náhrad, dluh na fakturách.
- Stejné údaje mezi aplikacemi: jména, role, akce, jídelníček, náhrady Elišky.
- Okrajové stavy: prázdný seznam, dlouhý text, víkend, začátek a konec června, zamčený minulý den.
- Každá role vidí jen své; nikde nejsou interní poznámky o dětech pro rodiče ani v tisku.
- Zpět, zavření okna a menu fungují všude stejně.

## Kolo 4: Kontrola výsledku

Znovu kolo 1 na sestavených souborech v `dist/`, které se posílají a zveřejňují.

## Co z toho bude

Zpráva `docs/testovani/nalezy-pruchod.md`, nálezy seřazené podle závažnosti:

- **Chyba** – nefunguje, ztratí data nebo ukáže špatné číslo.
- **Matoucí** – funguje, ale uživatel se splete nebo zasekne.
- **Drobnost** – vzhled, text, nejednotnost.

U každého nálezu: kde, jak ho vyvolat, co se stane, návrh.

**Opravy:** jasné chyby rovnou, každá vlastním commitem. Vzhled, texty a pravidla provozu se
nemění bez rozhodnutí designérky – jdou do zprávy jako otázky.

## Co se netestuje

- Skutečné ukládání, přihlášení a přenos dat mezi aplikacemi (prototyp je nemá).
- Odeslání e-mailu a WhatsApp zprávy – jen že se připraví správný text.
- Vzhled aplikace vedení se neposuzuje, dokud není rozhodnuto, jestli bude neutrální, nebo ve
  vzhledu Vhaaji. Hlásí se jen to, co je rozbité. Asi 50 teček „·" je tam známých.
- Skutečné telefony a čtečky obrazovky – jen simulovaná šířka v prohlížeči.

## Pořadí

Rodič → průvodce a vedoucí → hospodářka a kuchyň → vedení → souhrn. Rodič první, protože se
právě změnilo omlouvání a čeká na zveřejnění.
