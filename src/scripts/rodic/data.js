/* DATA: RODIC – seed data + čisté datové helpery sdílené více obrazovkami */
const ORDER=['D','O','C','OM','NE'];

/* --- Simulovaný čas + omluvenka/náhrada model (fáze 1) --- */
/* „Teď" = St 3. 6. 2026, 7:40 (žádné Date.now()). Před 8:30, kdy začíná program – do té doby
   smí rodič nahlásit dnešní absenci sám; potom ji zapisuje vedoucí průvodce (viz decision-log). */
const NOW={d:3,h:7,m:40};
/* Po 8:30 (začátek programu) už rodič dnešní absenci nenahlásí – zapíše ji vedoucí průvodce,
   vždy jako neomluveno s důvodem (designérka 27. 12. 2026). */
const poZacatkuProgramu=()=>NOW.h*60+(NOW.m||0)>=8*60+30;
const beforeDeadline=d=>d>NOW.d+1||(d===NOW.d+1&&NOW.h<20);  // omluvit lze do 20:00 předchozího dne (dle reálného intrawebu)
let _uid=1000; const uid=()=>'x'+(++_uid);
const fmtD=dt=>dt.getDate()+'. '+(dt.getMonth()+1)+'. '+dt.getFullYear();
const juneDate=day=>new Date(2026,5,day);
// Náhrada z data vzniku (origin); expiruje koncem školního roku (30. 6.), nepřenáší se dál.
// extra může přepsat id/den/exp/expT ap.
function nahFrom(origin,stav,extra){
  const exp=new Date(origin.getFullYear()+(origin.getMonth()>=8?1:0),5,30);
  return Object.assign({id:uid(),stav,den:null,vznik:fmtD(origin),vznikT:+origin,
    exp:fmtD(exp),expT:+exp,puvod:'omluva '+origin.getDate()+'. '+(origin.getMonth()+1)+'.'},extra||{});
}
const NAHLAB={dostupna:'Dostupná',naplanovana:'Naplánovaná',vyuzita:'Využitá',expirovana:'Expirovaná',nevznikla:'Nevznikla'};
const OMLAB={vcas:'Včas',['po-deadlinu']:'Neomluveno',zrusena:'Zrušena'};
/* Číselník důvodů absence. Výběr je povinný (rozhodnutí 10. 9. 2026) – proto má „jiné"
   zůstat: vynucený výběr bez únikové kategorie vyrábí nepravdivá data, ne lepší. */
const DUVODY=[['nemoc','Nemoc'],['rodinné důvody','Rodinné důvody'],['dovolená','Dovolená'],['jiné','Jiné']];
const DUVODLAB=Object.fromEntries(DUVODY);
// <select> s povinným výběrem – prázdná hodnota drží „Vyberte…", ať nikdo neodešle omylem „Nemoc"
const duvodSelect=(val,onchange)=>`<select class="pin" onchange="${onchange}">`
  +`<option value=""${val?'':' selected'}>Vyberte…</option>`
  +DUVODY.map(([k,l])=>`<option value="${k}"${val===k?' selected':''}>${l}</option>`).join('')+`</select>`;
/* Náhrady v HODINÁCH (rozhodnutí 10. 10. 2026, shodně s adminem). Pravidlo Vhaaji (příručka):
   náhrada = 20 % omluvené absence. Každý včas omluvený den tedy připíše 20 % své délky –
   dopolední 5,5 h → 1,1 h, odpolední 7 h → 1,4 h, celodenní úterý 9 h → 1,8 h. Záznam v poli
   `nahrady` zůstává jeden na omluvený den, jen nese hodiny (`h`). */
const HOD_KODU=dochCasy(SKOLA.id).h, NAHR=NAHR_PRAVIDLA[SKOLA.id];   // pravidlo školky viz skoly.js
/* Maata má pevný balík hodin na školní rok – omluva ho nezvyšuje, jen dovolí den nahradit. */
const jeBalik=NAHR.typ==='balik';
const planKod=(c,d)=>c.base==='C'&&wd(d)!==celoden(SKOLA.id).den?'O':c.base;              // plán dne bez omluvy
const hodinyNahrady=(c,d)=>jeBalik?0:Math.round(HOD_KODU[planKod(c,d)]*NAHR.p*10)/10;
const fmtHod=h=>(Math.round(h*10)/10).toLocaleString('cs-CZ')+' h';
// zůstatek se všude odvozuje z pole – součet hodin dostupných náhrad
const dostupne=c=>Math.round(c.nahrady.filter(n=>n.stav==='dostupna').reduce((s,n)=>s+(n.h||0),0)*10)/10;
const naplanovano=c=>Math.round(c.nahrady.filter(n=>n.stav==='naplanovana').reduce((s,n)=>s+(n.h||0),0)*10)/10;
function nextExp(c){const a=c.nahrady.filter(n=>n.stav==='dostupna'&&isFinite(n.expT)).sort((x,y)=>x.expT-y.expT);return a[0]?a[0].exp:null;}
/* Balík: docházka obou dětí je pět dní v týdnu. Čerpání je ukázkové. */
const balik=c=>balikHodin(NAHR,c.base,5);
const balikCerpano=c=>c.balikCerp.reduce((s,x)=>s+x[2],0);
const nplural=n=>n===1?'náhrada':(n>=2&&n<=4?'náhrady':'náhrad');
const fmtRange=(a,b)=>a===b?`${DOW[wd(a)]} ${a}. 6.`:`${a}. 6. – ${b}. 6.`;

/* --- Faktury: generujeme ~3 školní roky (demo pro filtr rok+stav) --- newest-first.
   Školné každý měsíc Září–Červen. Aktuální rok 2025/26 jen do května 2026 (dnes je 3. 6.).
   unpaid = pole 'obdobi', která zůstávají neuhrazená; zbytek uhrazeno.
   VS = variabilní symbol (číslo dítěte + měsíc); t = řadicí timestamp. */
function skolRok(y0,rok,maxM2){
  const a=[['Září',9],['Říjen',10],['Listopad',11],['Prosinec',12]].map(([mn,m])=>({mn,m,y:y0,rok}));
  [['Leden',1],['Únor',2],['Březen',3],['Duben',4],['Květen',5],['Červen',6]].forEach(([mn,m])=>{if(!maxM2||m<=maxM2)a.push({mn,m,y:y0+1,rok});});
  return a;
}
const FAKT_MESICE=[].concat(skolRok(2023,'2023/24'),skolRok(2024,'2024/25'),skolRok(2025,'2025/26',5));
function genFaktury(cvar,cena,unpaid){
  return FAKT_MESICE.map(({mn,m,y,rok})=>({
    id:`f${cvar}-${y}-${m}`,obdobi:`${mn} ${y}`,rok,cena,sleva:0,
    vystaveno:`9. ${m}. ${y}`,splatnost:`23. ${m}. ${y}`,
    paid:!unpaid.includes(`${mn} ${y}`),vs:`4920${cvar}${String(m).padStart(2,'0')}`,
    t:+new Date(y,m-1,9)})).sort((a,b)=>b.t-a.t);
}
/* Kulturní fond – čerpání per dítě (dřív společné FONDLOG). Zůstatek se odvozuje součtem. */
const fondCerpano=c=>c.fondlog.reduce((s,x)=>s+x[2],0);

const children=[
  {n:'Eliška',sur:'Dvořáková',ak:'Elišku',dat:'Elišce',base:'O',spi:true,att:{2:'NE',11:'OM'},notes:{11:'rodinná oslava'},
    wa:'https://chat.whatsapp.com/D8pQz1cVsX0Bm4Kr7NyT2A',
    fond:{rocni:2000},
    fondlog:[['Divadelní představení','říjen 2025',250],['Výlet do ZOO','listopad 2025',350],['Výtvarný materiál','leden 2026',200]],
    faktury:genFaktury('01',10584,['Duben 2026','Květen 2026']),
    nahrady:[
      nahFrom(new Date(2026,4,12),'dostupna',{h:1.4}),
      nahFrom(new Date(2026,4,20),'dostupna',{h:1.4}),
      nahFrom(juneDate(11),'dostupna',{id:'nE-fut',den:11,omId:'omE-fut',h:1.4}),
      nahFrom(new Date(2026,4,26),'naplanovana',{plan:`${celoden(SKOLA.id).nazev} ${15+celoden(SKOLA.id).den}. 6. do 17:00`,h:1.4}),
      nahFrom(new Date(2026,3,8),'vyuzita',{pouzita:`${18+celoden(SKOLA.id).den}. 5. 2026`,h:1.4}),
      nahFrom(new Date(2025,4,20),'expirovana',{h:1.4}),   // z minulého šk. roku – propadla 30. 6. 2025
      nahFrom(juneDate(2),'nevznikla',{id:'nE-nev',den:2,omId:'omE-2',exp:'–',expT:Infinity,h:0}),
    ],
    balikCerp:[['říjen – prosinec 2025','kroužky a odpoledne navíc',46],['leden 2026','prázdninový provoz',29],['únor – květen 2026','odpoledne navíc',32]],
    omluvenky:[
      {id:'omE-fut',od:11,do:11,duvod:'rodinné důvody',pozn:'rodinná oslava',stav:'vcas',nahradaIds:['nE-fut']},
      {id:'omE-2',od:2,do:2,duvod:'nemoc',pozn:'',stav:'po-deadlinu',nahradaIds:['nE-nev']},
    ]},
  {n:'Matěj',sur:'Dvořák',ak:'Matěje',dat:'Matějovi',base:'C',spi:false,att:{},notes:{},
    wa:'https://chat.whatsapp.com/S3fLk9uWpH6Qc1Tz8VbM4E',
    /* celodenní = odpolední docházka + úterý do 17:00; samostatná cena v podkladech není, použita odpolední sazba */
    fond:{rocni:2000},
    fondlog:[['Divadelní představení','říjen 2025',250],['Výlet do ZOO','listopad 2025',350],['Výtvarný materiál','leden 2026',200],['Muzeum a dílna','březen 2026',350],['Jarní výprava','duben 2026',350]],
    faktury:genFaktury('02',10584,[]),   // happy stav – vše uhrazeno
    nahrady:[ nahFrom(new Date(2026,4,15),'dostupna',{h:1.4}) ],
    balikCerp:[['listopad 2025 – leden 2026','odpoledne navíc',75],['březen 2026','prázdninový provoz',40]],
    omluvenky:[]},
];

/* Profil dítěte – údaje z onboarding dotazníku a souhlasů (převzato ze staršího prototypu
   podklady/prototyp_dochazka_rodic.html). Rodič si část údajů spravuje sám (editace v profilu),
   aby zůstávaly aktuální. Jméno/příjmení se nedrží tady – jsou v child.n/child.sur (data.js).
   Režim se nedrží tady – odvozuje se z child.base přes CODES. */
/* Číselníky (výběr z pevného seznamu, ne volný text). */
const CISELNIK={
  pojistovna:['VZP (111)','VoZP (201)','ČPZP (205)','OZP (207)','ZPŠ (209)','ZPMV (211)','RBP (213)'],
  jazyk:['čeština','čeština + angličtina','čeština + slovenština','čeština + ukrajinština','čeština + jiný'],
  alergie:['pyl','prach / roztoči','srst zvířat','laktóza','lepek','ořechy','vejce','včelí a vosí bodnutí','jiné'],
  strava:['Zajištěná školkou','Vlastní (nosí z domu)'],
};
/* Odvozené zobrazení hodnot z profilu. */
const profAlergie=p=>p.alergie.length?p.alergie.join(', '):'žádné';
const profAno=(flag,text)=>flag?('ano'+(text?' – '+text:'')):'ne';

/* Účet (domácnost) – přihlášený rodič spravuje telefon/e-mail/heslo v Nastavení účtu (core.js overlay 'ucet').
   Telefon i e-mail jsou jediný zdroj pravdy pro oba rodiče napříč dětmi – PROFIL.*.matka/otec je nedrží,
   profil dítěte je jen zobrazuje (viz renderProfil). */
const ACCOUNT={jmeno:UCET?UCET.jmeno:'Kateřina Dvořáková',
  telMatka:'+420 774 512 908', telOtec:'+420 603 847 221',
  emailMatka:'k.dvorakova@email.cz', emailOtec:'j.dvorak@email.cz'};

const PROFIL={
  'Eliška':{
    narozeni:'14. 3. 2021', rc:'215314/1001', adresa:'Nad Rokoskou 1230/8, 182 00 Praha 8 – Libeň',
    jazyky:'čeština', pojistovna:'VZP (111)', spadova:'MŠ Ďáblice', sourozenci:'Adam (2018), Matěj (2019)',
    alergie:[], leky:false, lekyText:'', bryle:false, bryleText:'',
    strava:'Zajištěná školkou', dieta:'bez omezení', usinani:'pohlazení po zádech',
    bavi:'Kreslení, malování a modelování, stavění z LEGA, zvířata (hlavně kočky), zpívání písniček.',
    nesouhlas:'Hlasitě si vynucuje, co chce. Doma se snažíme neustoupit.',
    doporuceni:['Trénovat samostatné oblékání (bunda, boty).',
                'Krátké, jasné loučení u brány – pomáhá hladšímu příchodu.']},
  'Matěj':{
    narozeni:'2. 9. 2019', rc:'190902/1004', adresa:'Nad Rokoskou 1230/8, 182 00 Praha 8 – Libeň',
    jazyky:'čeština', pojistovna:'VZP (111)', spadova:'MŠ Ďáblice', sourozenci:'Eliška (2021), Adam (2018)',
    alergie:['pyl'], leky:false, lekyText:'', bryle:true, bryleText:'na blízko',
    strava:'Zajištěná školkou', dieta:'bez omezení', usinani:'nespí',
    bavi:'Stavby z klacků a kamenů, pozorování brouků, běhání a šplhání.',
    nesouhlas:'Stáhne se a mlčí. Pomáhá dát mu chvíli a pak se vrátit.',
    doporuceni:['Podpořit samostatné stolování.',
                'Připomínat pití během dne – sám se nehlásí.']},
};

/* Dokumenty a souhlasy – společné pro celou školku (stejná sada pro každé dítě). */
const SOUHLASY=[
  {t:'Žádost o přijetí',f:'PDF'},
  {t:'Smlouva s rodiči 2025/26',f:'PDF'},
  {t:'Plná moc',f:'DOCX'},
  {t:'Souhlas s pořizováním fotografií',f:'DOCX'},
  {t:'Potvrzení od lékaře',f:'DOCX'},
];

/* Fotky – alba na Google Drive (mimo IS), nepravidelná perioda (týden až měsíc).
   IS jen odkazuje ven; přístup řídí sdílení na Drive (viditelné pro všechny rodiče). Nejnovější první.
   od/do jako [den,měsíc,rok] – zobrazení řeší fmtAlbum() ve fotky.js (zkracuje shodný měsíc/rok). */

/* Básnička a písnička aktuálního týdne (texty shodné s průvodcovskou appkou).
   url = proklik (YouTube / jiný odkaz) – reálné vyhledávací odkazy, žádná smyšlená videa. */
const TYDEN={
  basnicka:{t:'Uvijeme věneček ze všech našich kytiček. Kvítek, lístek i větvičku, uvijeme do věnečku. Jaké jméno máš? Tak pojď mezi nás.',
    url:'https://www.youtube.com/results?search_query=Uvijeme+v%C4%9Bne%C4%8Dek+%C5%99%C3%ADkanka'},
  pisnicka:{t:'Šel zahradník do zahrady s motykou, s motykou. Vykopal tam rozmarýnu velikou, velikou.',
    url:'https://www.youtube.com/results?search_query=%C5%A0el+zahradn%C3%ADk+do+zahrady+p%C3%ADsni%C4%8Dka'}
};
/* Novinky (dřív aktuality): t = titulek do seznamů, full = celý text (detail),
   img = úvodní foto (placeholder tint jako sekce Fotky), imgs = fotky v detailu.
   from/time se rodiči nezobrazují (vidí je průvodce ve své appce). */
const NEWS=[
  {id:'nw1',t:'Roupy ve třídě',from:'Táňa',time:'7:40',date:'2. 6.',until:5,urgent:true,
   full:'Ve třídě se vyskytly roupy. Prosíme, zkontrolujte dnes večer dítě – svědění, neklidný spánek. Pokud roupy najdete, nechte prosím dítě doma do přeléčení (přípravek poradí každá lékárna, léčba je rychlá).\n\nVe školce jsme vyměnili ručníky i povlečení a vše vyprali na 90 °C. Prosíme také o krátké ostříhání nehtíků. Kdybyste si nebyli jistí, ozvěte se Táně – děkujeme za spolupráci.'},
  {id:'nw2',t:'V pátek 5. 6. končíme už ve 14:00',from:'Táňa',time:'16:12',date:'1. 6.',until:5,urgent:true,
   full:'V pátek 5. 6. končí provoz školky už ve 14:00 – máme celotýmovou pedagogickou poradu.\n\nProsíme, vyzvedněte si děti nejpozději do 14:00. Odpolední svačinu dostanou děti s sebou v krabičce. Pokud by vyzvednutí do 14:00 bylo neřešitelné, napište nám prosím co nejdřív, domluvíme se individuálně. Děkujeme za pochopení.'},
  {id:'nw3',t:'Sbíráme víčka od PET lahví',from:'Darča',time:'9:05',date:'28. 5.',until:30,img:NEWSFOTO.VICKA,
   full:'Od června sbíráme víčka od PET lahví – budeme z nich s dětmi tvořit velkou letní mozaiku na plot zahrady.\n\nSběrný koš najdete u vchodu do maringotky. Hodí se všechny barvy, čím pestřejší, tím lepší. Sbíráme do konce června; hotovou mozaiku pak slavnostně odhalíme na zahradní slavnosti.'},
  {id:'nw4',t:'Fotky z výpravy na Okoř',from:'Honza',time:'18:30',date:'26. 5.',until:12,img:NEWSFOTO.OKOR,
   full:'Výprava na Okoř se vydařila – počasí nám přálo, děti zvládly celou trasu a zřícenina sklidila obrovský úspěch (stejně jako svačiny od vás, děkujeme!).\n\nFotky z celého dne najdete ve složce Fotky. Pokud byste některou chtěli v plném rozlišení, napište Honzovi.'},
  {id:'nw5',t:'Brigáda na zahradě 13. 6.',from:'Míša',time:'20:15',date:'25. 5.',until:13,img:NEWSFOTO.BRIGADA,
   full:'V sobotu 13. 6. od 9:00 chystáme brigádu na zahradě – čeká nás stavba nového záhonu, oprava vrbového tunelu a nátěr herních prvků.\n\nHlaste se prosím v tabulce (odkaz jsme posílali e-mailem), ať víme počty na občerstvení. Nářadí máme, hodí se ale vlastní rukavice. Děti jsou vítané – pro malé pomocníky bude připravený dětský koutek.'},
  {id:'nw6',t:'Nový jídelníček na červen',from:'Míša',time:'8:10',date:'23. 5.',until:30,
   full:'Jídelníček na červen najdete v appce v sekci Přehled → Co bude dítě jíst, případně přímo v Jídelníčku (proklik z dnešního dne).\n\nDodává ho stále Mamafood, alergeny jsou uvedené čísly dle přílohy vyhlášky.'},
  {id:'nw7',t:'Prohlídka zoubků 5. 6.',from:'Táňa',time:'15:40',date:'22. 5.',until:6,
   full:'V pátek 5. 6. dopoledne k nám přijede dentální hygienistka na krátkou preventivní prohlídku a povídání o čištění zoubků.\n\nNejde o lékařský zákrok, jen o motivační program – kdo nechce, nemusí se účastnit. Dejte prosím vědět Táně, pokud dítě účast nechcete.'},
  {id:'nw8',t:'Plavání pro předškoláky od 9. 6.',from:'Honza',time:'19:20',date:'21. 5.',until:9,
   full:'Od úterý 9. 6. začíná čtyřtýdenní kurz plavání pro předškoláky v bazénu na Šutce. Odjezd vždy v 9:00, návrat do oběda.\n\nPřihlášené děti už máme v seznamu, plavky a ručník stačí přibalit v úterý ráno.'},
  {id:'nw9',t:'Uzavírka příjezdové cesty 27.–28. 5.',from:'Darča',time:'17:05',date:'20. 5.',until:28,
   full:'Kvůli opravě vodovodu bude 27. a 28. 5. uzavřená příjezdová cesta k maringotce od hlavní silnice. Objízdná trasa vede přes cestu od hřiště.\n\nPočítejte prosím s pár minutami navíc při ranním předávání.'},
  {id:'nw10',t:'Sbírka pro útulek pokračuje',from:'Míša',time:'16:00',date:'19. 5.',until:20,
   full:'Sbírka krmiva a konzerv pro místní útulek stále běží, sběrná krabice je u vstupu. Za dosavadní příspěvky moc děkujeme, útulek už si jednu dávku vyzvedl.\n\nSbíráme až do konce června, poslední odvoz plánujeme na začátku prázdnin.'},
  {id:'nw11',t:'Sběr papíru: 340 kg',from:'Honza',time:'14:30',date:'16. 5.',until:25,
   full:'Za dubnovo-květnové kolo sběru papíru jsme dohromady odevzdali 340 kg. Výtěžek půjde na doplnění výtvarných potřeb a nářadí na zahradu.\n\nDěkujeme všem, kdo nosili – zvlášť rodinám, které to táhly ve velkém.'},
  {id:'nw12',t:'Focení na zahradní slavnosti 23. 6.',from:'Táňa',time:'13:15',date:'15. 5.',until:23,
   full:'Fotografka dorazí 23. 6. na zahradní slavnost do Jaaty, kdy proběhne i společné focení tříd. Pokud nechcete, aby bylo vaše dítě na společné fotce, dejte prosím vědět předem.\n\nJednotlivé portréty dětí budou k objednání zvlášť, informace pošleme s předstihem.'},
  {id:'nw13',t:'Od září nový průvodce',from:'Darča',time:'11:50',date:'14. 5.',until:30,
   full:'Od září k nám nastoupí nový průvodce, momentálně dokončuje kurz lesní pedagogiky. Během června se s dětmi postupně seznámí na pár návštěvách.\n\nVíc informací pošleme, jakmile bude jasný rozvrh na příští školní rok.'},
  {id:'nw14',t:'Dětský den se povedl',from:'Míša',time:'18:45',date:'2. 5.',until:15,
   full:'Děkujeme všem, kdo pomohli s přípravou i průběhem dětského dne – soutěžní stanoviště, opékání i hledání pokladu se moc povedly.\n\nFotky z akce zpracováváme, album přidáme do sekce Fotky v nejbližších dnech.'},
];
bezSester(NEWS);
const ALERTS=[
  {text:'Ve třídě se vyskytly roupy. Prosíme, zkontrolujte dítě.',until:5},
];
const EVENTS={
  3:{title:'Společné putování Ďábličákem',place:'Vozovna Kobylisy',time:'8:00–8:30',note:'Na oběd jsme zpět ve školce.',sbalit:'pláštěnku a náhradní ponožky',map:'https://mapy.com/s/papobonuzu',gps:'50.1339225N, 14.4545787E'},
  4:{title:'Výlet předškoláků – horolezení',place:'Jungle Sport park, Letňany',time:'8:00–8:30',note:'Na oběd zpět do školky. Děti odpoledne nespí.',sbalit:'sportovní boty a pití',map:'',gps:''},
};
/* Denní program (činnost) dle dne v týdnu – zdroj: Pro rodiče 25_26 vhaaji.xlsx, tab ČERVEN.
   Každý pracovní den má téma; speciální akce (výlety, sraz) navíc v EVENTS. */
const DENNI=['Rytmika','Putování','Pohyb','Tvorba','Hrátky s pohádkou'];
/* Průvodci – skutečná jména a telefony. `plne` = formální křestní jméno pro kontakty;
   jinde se používá `n`, tedy jméno, kterým průvodce oslovuje školka i rodiče. photo = klíč do PHOTOS (kdo nemá, dostane generovaný avatar).
   h = dnešní hodiny (jen u těch v GUIDES_TODAY, pro dashboard „Průvodci dnes"). */
// zaz = zázemí (vedení, obědy, účetnictví); pracovní e-maily tým nemá (6. 11. 2026, jako u průvodců)
const guides=[
  {n:'Tereza',sur:'Vavrečková',fce:'vedení',zaz:true,phone:'+420 603 200 512'},
  {n:'Gabča',plne:'Gabriela',sur:'Vašíčková',photo:'Gabča',phone:'+420 604 553 246'},
  {n:'Darča',plne:'Darina',sur:'Mikolášová',photo:'Darča',h:'7:30–16:00',phone:'+420 603 290 593',uspava:true},
  {n:'Honza',plne:'Jan',sur:'Kolář',photo:'Honza',h:'8:00–16:30',phone:'+420 605 426 333'},
  {n:'Ksenia',sur:'Andramanova',fce:'obědy a svačiny',zaz:true,photo:'Ksenia',phone:'+420 721 472 219'},
  {n:'Eva',sur:'Sionová',fce:'účetnictví',zaz:true,phone:'+420 777 752 533'},
  {n:'Míša',plne:'Michaela',sur:'Hrubínová',photo:'Míša',h:'8:20–15:00',phone:'+420 733 142 437'},
  {n:'Táňa',sur:'Kynclová',fce:'vedoucí průvodce',photo:'Táňa',h:'7:30–16:00',phone:'+420 775 241 758'},
];
const GUIDES_TODAY=[7,2,3,6];   // dnes ve školce (Táňa, Darča, Honza, Míša) – sedí s GUIDESHIFT průvodců, – dashboard „Průvodci dnes"
const SCHOOL={name:SKOLA.plny,email:'jsme@vhaaji.cz',phone:'+420 603 200 512',adresa:'Ďáblický háj, Praha 8',
  wa:'https://chat.whatsapp.com/K7mQx2vLpR4Nt9wYh3Jd6F',...SKOLA.kontakt};
const WEATHER={
  3:{icon:'🌦',t9:14,t17:19,desc:'přeháňky během dne',nightRain:true},
  4:{icon:'☀️',t9:15,t17:23,desc:'slunečno',nightRain:false},
  5:{icon:'⛅',t9:13,t17:20,desc:'polojasno',nightRain:false},
  8:{icon:'🌧',t9:12,t17:16,desc:'déšť',nightRain:true},
};
const WDEF={icon:'⛅',t9:14,t17:21,desc:'polojasno',nightRain:false};
/* Výlet předškoláků je každý měsíc 1. čtvrtek (v červnu horolezení v Letňanech). */
const akce=[
  {title:'Výlet předškoláků – horolezení',date:'čt 4. 6.',time:'8:00–8:30',place:'Jungle Sport park, Letňany',note:'Sraz na místě, na oběd zpět do školky. Děti odpoledne nespí.'},
  {title:'Brigáda na zahradě',date:'so 13. 6.',time:'9:00–12:00',place:'Zahrada školky',note:'Společné hrabání a sázení pro rodiče i děti. Občerstvení zajištěno.'},
];

const TODAY=3;
const TODAY_M=5;   // měsíc „dneška" (0=leden … 5=červen) – zdroj pro dynamické nadpisy „…v červnu"
// 6. pád (lokativ) pro nadpisy typu „Co se děje v červnu / Narozeniny v červnu"
const MONTHS_V=['lednu','únoru','březnu','dubnu','květnu','červnu','červenci','srpnu','září','říjnu','listopadu','prosinci'];
const editable=d=>d>TODAY;

// celodenní docházka je jen jeden den v týdnu (celoden v skoly.js) – v ostatní dny platí odpolední
const code=(c,d)=>c.att[d]||(c.base==='C'&&wd(d)!==celoden(SKOLA.id).den?'O':c.base);
/* Do 20:00 předchozího dne OM (omluveno, vznikne náhrada), potom NE (neomluveno s důvodem, bez náhrady). */
const jeAbs=k=>k==='OM'||k==='NE';
const absKod=d=>beforeDeadline(d)?'OM':'NE';
// omluvenka nebo pozdní hlášení, které pokrývá daný den
const omluvenkaProDen=(c,d)=>(c.omluvenky||[]).find(o=>o.stav!=='zrusena'&&d>=o.od&&d<=o.do);
const chip=cd=>`<span class="chip" style="background:${CODES[cd][2]};color:${CODES[cd][1]}">${CODES[cd][0]}</span>`;
const cur=()=>children[ci];
const plural=n=>n===1?'den':(n>=2&&n<=4?'dny':'dní');
const kc=n=>n.toLocaleString('cs-CZ');

const zpravyProDen=(c,d)=>(c.zpravy||[]).filter(z=>z.den===d);
children.forEach(c=>{c.zpravy=c.zpravy||[];c.duvody=c.duvody||{};});   // duvody: důvod absence per den
// Seed: jedna informace na dnešek, ať je vidět, jak se to průvodcům ukáže.
/* Vzkaz od průvodců jen pro toto dítě (zrcadlo seedu v průvodcovské appce). */
children.forEach(c=>{c.vzkazy=c.vzkazy||[];});
children[0].vzkazy.push({den:4,text:'Zítra jdeme k potoku. Prosíme přibalit holínky a náhradní ponožky.',kdo:'Táňa',cas:'včera 17:30'});
children[0].zpravy.push({id:uid(),den:TODAY,typ:'vyzvednuti',kdo:'babička Jana Dvořáková',cas:'',text:'Přijde kolem 14:30.',odeslano:'dnes 7:12'});
