# Nálezy z průchodu prototypem

Testováno 27. 12. 2026 podle [plánu](plan-pruchod-aplikaci.md): rodič, průvodce, vedoucí,
hospodářka, kuchyň a vedení. Technický průchod skriptem v prohlížeči, ne testování s lidmi.

**Výsledek:** žádná obrazovka nespadla, nic nepřetéká do strany, žádné tlačítko nevolá
neexistující funkci. Chyby byly v ukládání, v kontrole formulářů a v údajích, které si mezi
aplikacemi odporovaly. Jasné chyby jsou opravené, matoucí místa rozhodnutá, zbývají drobnosti
a otázky k ukázkovým datům.

## Opraveno

| Kde | Co se dělo | Teď |
|---|---|---|
| Rodič, Docházka | Dnešní absence se jen přebarvila, nevznikla omluvenka. Šla zapsat i po 8:30. | Stejné okno a pravidla jako na přehledu |
| Rodič i průvodce | Znak `<` v textu od uživatele (adresa, akce, novinka, seznam) rozbil obrazovku | Vypíše se jako text |
| Rodič, Nastavení účtu | Uložil se i nesmyslný e-mail | Upozorní a neuloží |
| Rodič, Přehled | „Eliška ve Pá 5. 6." | „Eliška v pátek 5. 6." |
| Vedoucí, Docházka | Po omylem zaškrtnutém a zase odškrtnutém dítěti se z „omluveno" stalo „nepřišlo"; u přítomného dítěte zůstala viset omluva | Omluva od rodiče se vrátí, ruční omluva zmizí |
| Průvodce, Novinky | Každou novinku podepsala Táňa | Podepíše ji ten, kdo ji napsal |
| Průvodce, Akce | Akce založená v září se uložila do června; konec šel zadat před začátkem | Uloží se do zobrazeného měsíce, datum se kontroluje |
| Průvodce, Rozpis | Odchod šel zadat dřív než příchod | Upozorní a neuloží |
| Hospodářka, Fond | Šlo strhnout 0 Kč i zápornou částku; smazání akce uprostřed odečtu shodilo obrazovku | Částka je povinná, rozdělaný odečet se při odchodu zahodí |
| Vedení, Novinky a Porady | Tlačítko zůstalo po vyplnění textu šedé | Odemkne se při psaní |
| Vedení, Platby | „0 faktury označeny"; upomínka počítala faktury místo rodin | Správné počty i tvary |

**Údaje, které si odporovaly:**

- 5. 6. měl kalendář „školka zavřená", novinka „končíme ve 14:00". Platí novinka.
- Rodič viděl dnes ve školce Gabču, průvodci mají v rozpisu Míšu. Platí rozpis.
- Eliška měla v aplikacích různé datum narození a různé omluvené dny.
- Narozeniny v kalendáři neseděly s kartami dětí.
- Plavání „v pondělí 9. 6." je úterý.
- Vzkaz o Kubíkovi byl u Anežky.
- Otcové se jmenovali „Petr Dvořáková", telefony měly šest číslic.
- U některých dětí v matrice neodpovídalo rodné číslo pohlaví.

## Rozhodnutí a otevřené body

**Matoucí** – rozhodnuto a hotovo 27. 12. 2026 (designérka souhlasila se všemi návrhy)

1. **Platby k řešení (vedení).** Klepnutí na přehledu otevře všechny platby k řešení bez ohledu
   na měsíc, od nejstaršího dluhu. Zpět vede „Zobrazit po měsících".
2. **Upomínka (vedení).** Jde poslat jen po splatnosti a k částečně uhrazeným, ostatní vybrané
   faktury se vynechají a hláška řekne kolik.
3. **Omluveno jen s důvodem (vedoucí, hospodářka).** Stav se změní, až když je důvod vybraný.
   Platí i pro budoucí a zpětné dny v týdenní tabulce.
4. **Rozpis průvodců** mění jen vedoucí, ostatní (i hospodářka) ho mají ke čtení.
5. **Oběd při dnešní absenci (rodič).** Bez odpovědi, zda si ho vyzvedne, absence nejde odeslat.
6. **Novinka z přehledu (rodič)** se otevře rovnou, zpět vede na přehled.

**Drobnosti**

7. Pozdní omluvenka se na přehledu jmenuje „Po termínu", v seznamu „Po deadlinu". Návrh: „Po termínu".
8. Rodič může vymazat oba telefony, nebo zaškrtnout „Užívá léky" a nenapsat jaké.
9. Malé plochy na prst (pod 40 px): zaškrtávátka a hledání v docházce, místa a „?" v třídnici,
   řádky novinek, „Otevřít mapu", „PDF", „Poslech".
10. Některé řádky a dny nejdou ovládat klávesnicí: týden a kalendář u rodiče, tabulky akcí, dětí
    a fondu, tabulky ve vedení.
11. Vystavené stravné za květen se v souhrnu Plateb tváří jako vystavené 9. 5. a splatné 23. 5.
12. Filtr zapnutý proklikem z přehledu vedení (neúplná matrika, náhrady v záporu) zůstane zapnutý
    i při příštím otevření sekce.
13. Koncept novinky ve vedení jde uložit úplně prázdný.

**Ukázková data, ke kterým chybí skutečnost**

14. Škola v přírodě probíhá 1.–5. 6., a přitom je dnes ve školce 21 dětí.
15. Průvodci mají 19. 6. Dědečkovský den, kalendář 20. 6. (sobota) Tatínkovský den.
16. Focení na zahradní slavnosti je v novince 20. 6., slavnost v akcích 23. 6., společné focení
    v kalendáři 27. 6. (sobota).
17. Vedení má kromě Elišky a Kuby jiné děti než průvodcovská aplikace, liší se proto i alergie.
    Počty dětí (25, dnes 21) sedí.

## Co sedí napříč aplikacemi

Počty přítomných, omluvených a porcí, dluh Elišky (21 168 Kč) a její náhrady (5,6 h),
texty novinek, jídelníček na dnešek, telefony týmu, vzkaz a informace o vyzvednutí Elišky.

## Co se netestovalo

- Skutečné ukládání, přihlášení a odesílání mailů a zpráv (prototyp je nemá).
- Skutečné telefony a čtečky obrazovky, jen zmenšené okno prohlížeče.
- Vzhled vedení. Tečky „·" jako oddělovače tam zůstávají, je jich víc než dřív odhadovaných 50.
- Příprava a převzetí plánu, fotky, výpis porad a třídnice vedení: prošly se všechny obrazovky
  a tlačítka, ne celý úkol od začátku do konce.
