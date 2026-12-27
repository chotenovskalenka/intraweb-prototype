/* CORE: PRUVODCE – stav, sekce, drawer, render(), go(), úvodní spuštění */
const SECTIONS=[
  ['prehled','Přehled','⌂'],
  ['dochazka','Docházka','✓'],
  ['tridnice','Třídnice','▤'],
  ['objednavka','Objednávka','➤'],
  ['jidelnicek','Jídelníček','▯'],
  ['novinky','Novinky','✉'],
  ['vzkazy','Vzkazy','✉'],
  ['akce','Kalendář a akce','✎'],
  ['priprava','Příprava','▤'],
  ['pruvodci','Docházka průvodců','◷'],
  ['deti','Děti','☺'],
  ['fotky','Fotky','▣'],
  ['fond','Kulturní fond','₵'],
  ['kontakty','Kontakty','✆'],
];
const TITLES=Object.fromEntries(SECTIONS.map(s=>[s[0],s[1]]));
TITLES.mujprofil='Můj profil';   // mimo menu – otevírá se z paty menu
// Sekce viditelné pro aktuální roli. Kulturní fond vede hospodářka – řadový průvodce
// ani vedoucí ho v menu nemají (a přímý go('fond') je vrátí na přehled).
const SEKCE_ROLE={fond:()=>jeHospodar(),objednavka:()=>false};   // objednávku obědů má jen kuchyň (níž)
/* Kuchyň (Ksenia, obědy a svačiny) nedělá práci s dětmi – vidí jen svůj přehled porcí,
   jídelníček, který zadává, a kontakty. Ostatní sekce by jí jen překážely v menu. */
const KUCHYN_SEKCE=['prehled','objednavka','jidelnicek','kontakty','mujprofil'];
const sekceVidi=k=>role==='kuchyn'?KUCHYN_SEKCE.includes(k):(!SEKCE_ROLE[k]||SEKCE_ROLE[k]());

let section='prehled', drawerOpen=false, wquery='';
/* Role průvodce. Všichni dělají tutéž práci, liší se jedním právem navíc – proto jedna appka
   se třemi stavy, ne tři appky:
     pruvodce    – běžný; minulé dny docházky jsou zamčené
     vedouci     – vedoucí průvodce (Táňa); smí opravit docházku zpětně
     hospodarka  – hospodářka (bez jména – kdo to je, zatím nevíme); kmenová data dětí a fond
     kuchyn      – kuchyň (Ksenia); přehled porcí a jídelníček (P3 z testování)
   Pro testování se role bere z URL (?role=vedouci) – respondent si ji nemá jak přepnout.
   Bez parametru je štítek v topbaru přepínač, aby šly stavy ukázat při moderaci. */
const ROLE_LABEL={pruvodce:'Průvodce',vedouci:'Průvodce (vedoucí)',hospodarka:'Hospodářka',kuchyn:'Kuchyň'};
/* Role česky pod jménem v patě menu (v horní liště ji designérka zrušila, 28. 10. 2026). */
const ROLE_POPIS={pruvodce:'průvodce',vedouci:'vedoucí průvodce',hospodarka:'kmenová data a fond',kuchyn:'kuchyň'};
const ROLE_URL=(new URLSearchParams(location.search).get('role')||'').toLowerCase();
const ROLE_PINNED=Object.prototype.hasOwnProperty.call(ROLE_LABEL,ROLE_URL);
let role=ROLE_PINNED?ROLE_URL:'hospodarka';
// odvozená práva – obrazovky se ptají na právo, ne na roli
const jeHospodar=()=>role==='hospodarka';
/* Docházku zapisuje jen vedoucí průvodce a hospodářka; řadový průvodce ji čte a kontroluje.
   Nález z testování (srpen 2026): prototyp pouštěl zápis dnešního dne i řadovému průvodci,
   což neodpovídá provozu školky – a sám o to právo nestojí („šlo mi to měnit, ale nedělal
   jsem to, protože nemám proč"). Viz docs/vyzkum-testovani-pruvodci.md, Z1. */
const smiZapisovat=()=>role==='vedouci'||role==='hospodarka';   // výčtem – nová role nesmí zápis zdědit omylem
/* Opravit proběhlý den i naplánovat budoucí je administrativní zásah navíc – jen vedoucí. */
const smiJinyDen=()=>role==='vedouci';
// rozpis služeb kolegů mění jen vedoucí (rozhodnutí 27. 12. 2026)
const smiSmeny=()=>role==='vedouci';
// jídelníček zadává kuchyň (chystá jídlo) a hospodářka
const smiJidelnicek=()=>role==='kuchyn'||role==='hospodarka';
const denEditovatelny=d=>smiZapisovat()&&(d===TODAYD||smiJinyDen());
let jidTyden=jidIndex(TODAYD,6);   // vybraný týden jídelníčku (výchozí = aktuální)
let view='den', open=-1, query='', tab='rano';
let modal=null, shiftM=null, fondM=null, galM=null;
let shiftT=SHIFT_AKT;
let akceM=AKCE_AKT;   // listovaný měsíc akcí   // listovaný týden rozpisu služeb
let detiFilter='all', detiQuery='', detiOpen=-1, odQuery='', kalSel=3, kalY=2026, kalM=5, cellM=null, detailA=null, monthDay=-1, denDay=3, weekStart=1;

const RENDER={prehled:()=>role==='kuchyn'?(kuchDetail?renderKuchSkolku():renderKuchyn()):renderPrehled(),dochazka:renderDochazka,tridnice:renderTridnice,novinky:renderNovinky,vzkazy:renderVzkazy,jidelnicek:renderJidelnicek,objednavka:renderObjednavka,akce:()=>akceView==='mesic'?renderKalendar():renderAkce(),priprava:renderPriprava,pruvodci:renderPruvodci,kalendar:renderKalendar,deti:renderDeti,fotky:renderFotky,fond:renderFond,kontakty:renderKontakty,mujprofil:renderMujProfil};

function renderDrawer(){
  const d=document.getElementById('drawer');
  d.classList.toggle('on',drawerOpen);
  document.getElementById('scrim').classList.toggle('on',drawerOpen);
  d.innerHTML=`<div class="dh"><img class="brand-mark" src="${VHAAJI_LOGO}" alt=""><span class="brand-txt">IS Vhaaji</span><button class="dclose" onclick="closeDrawer()" aria-label="Zavřít menu">✕</button></div>`+SECTIONS.filter(s=>sekceVidi(s[0])).map(s=>`<button class="ditem ${section===s[0]?'on':''}" onclick="go('${s[0]}')"><span class="ic">${icon(s[0])||s[2]}</span>${s[1]}</button>`).join('')
    // pata menu jako v rodičovské appce: kdo je přihlášený (→ profil s výkazem) a odhlášení (P6)
    // pod jménem role – horní lišta ji už neukazuje; přepínač role jen v prototypu bez ?role=
    +`<div class="dfoot"><button class="ditem ${section==='mujprofil'?'on':''}" onclick="go('mujprofil')"><span class="dfoot-acc">${ja().n} ${ja().sur}<small>${ROLE_POPIS[role]}</small></span></button>`
    +(ROLE_PINNED?'':`<button class="ditem" onclick="togHosp()"><span class="ic">⇄</span>Přepnout roli (prototyp)</button>`)
    +`<button class="ditem" onclick="showToast('Odhlášení – jen náhled, v prototypu nefunguje')"><span class="ic">${icon('odhlasit')||'⏻'}</span>Odhlásit se</button></div>`;
}
function render(){
  // Nadpis sekce (H1) do topbaru – v řádku s rolí, ne pod ním v obsahu.
  document.getElementById('dashhead').innerHTML = section==='prehled' ? (role==='kuchyn'&&kuchDetail?kuchDetailHlavicka():renderPrehledHead())
    // Novinka jde všem rodičům; vzkaz jednomu rodiči je vedle, protože ho tu respondentka hledala (P6)
    : section==='novinky' ? `<h1 class="dh-t">Novinky</h1><button class="btn-primary" onclick="openNovForm()">+ Nová novinka</button>`
    // vzkaz jedné rodině má vlastní sekci s evidencí (dřív tlačítko v Novinkách)
    : section==='vzkazy' ? `<h1 class="dh-t">Vzkazy</h1><button class="btn-primary" onclick="openVzkaz(-1)">+ Vzkaz rodiči</button>`
    : section==='fond' ? `<h1 class="dh-t">Kulturní fond</h1>${jeHospodar()?'<button class="btn-primary" onclick="togFond()">+ Přidat čerpání</button>':''}`
    // Docházka: přepínač Den/Týden a listování data v řádku nadpisu, ne pod ním (ladění C, 28. 10. 2026)
    : section==='dochazka' ? `<h1 class="dh-t">Docházka</h1>${renderDochNav()}`
    : section==='tridnice' ? `<h1 class="dh-t">Třídnice</h1>${trHlavicka()}`
    : section==='objednavka' ? `<h1 class="dh-t">Objednávka na ${objDatum()}</h1>${objHlavicka()}`
    : section==='deti' ? detiHlavicka()
    : section==='akce' ? `<h1 class="dh-t">Kalendář a akce</h1>${akceHlavicka()}`
    : section==='priprava' ? `<h1 class="dh-t">Příprava</h1>${temaHlavicka()}`
    : section==='pruvodci' ? `<h1 class="dh-t">Docházka průvodců</h1>${shiftHlavicka()}`
    // Listování týdny jídelníčku – i do minulosti (svačinářka plánuje z toho, co bylo)
    : section==='jidelnicek' ? `<h1 class="dh-t">Jídelníček</h1>${jidHlavicka()}`
    : `<h1 class="dh-t">${TITLES[section]}</h1>`;
  document.getElementById('ttl').textContent='';
  const rc=document.getElementById('rolechip');
  /* Přihlášený člověk jako avatar + jméno + role. Skin Vhaaji štítek skrývá (role je v patě
     menu); bez skinu zůstává a klepnutím se v prototypu přepíná role. */
  if(rc){rc.classList.add('c-who');rc.innerHTML=`<span class="c-av" aria-hidden="true">${ja().n.charAt(0)}</span><span><span class="c-nm">${ja().n}</span><span class="c-rl">${ROLE_POPIS[role]}</span></span>`;
    rc.classList.toggle('role-ro',role==='pruvodce');
    rc.disabled=ROLE_PINNED;rc.title=ROLE_PINNED?'Role je daná odkazem':'Přepnout roli (prototyp)';}
  renderDrawer();
  if(section==='kalendar'){section='akce';akceView='mesic';}   // Kalendář je od 29. 10. 2026 pohled v Akcích
  if(!sekceVidi(section))section='prehled';
  document.getElementById('content').innerHTML=RENDER[section]();
}
/* P6 z testování: „Jak se dostanu zpět? Tam není zpět." Systémové zpět (Android, gesto na
   iPhonu) appku rovnou zavíralo – přepínání obrazovek nezapisovalo historii prohlížeče.
   Každý přechod teď zapíše stav a zpět vrací o jednu obrazovku. URL se nemění, role
   zadaná odkazem (?role=…) tak zůstává. */
const navStav=()=>({s:section,dite:detiOpen,fc:fondChild,ks:kuchDetail});
function navPush(){const st=navStav(),h=history.state;
  if(h&&h.s===st.s&&h.dite===st.dite&&h.fc===st.fc&&h.ks===st.ks)return;history.pushState(st,'');}
window.addEventListener('popstate',e=>{const st=e.state||{s:'prehled',dite:-1,fc:-1};
  section=sekceVidi(st.s)?st.s:'prehled';detiOpen=st.dite>=0?st.dite:-1;fondChild=st.fc>=0?st.fc:-1;kuchDetail=st.ks||null;
  drawerOpen=false;kuchEdit=null;kuchDraft=null;odecet=null;render();});
// z detailu dítěte / fondu jde tlačítko „Zpět" tou samou cestou jako systémové zpět
window.navZpet=()=>{if(history.state&&(history.state.dite>=0||history.state.fc>=0||history.state.ks))history.back();
  else{detiOpen=-1;fondChild=-1;kuchDetail=null;render();}};
window.go=s=>{if(!sekceVidi(s))s='prehled';kuchDetail=null;kuchEdit=null;kuchDraft=null;section=s;drawerOpen=false;detiOpen=-1;fondChild=-1;odecet=null;render();navPush();};
window.togHosp=()=>{if(ROLE_PINNED)return;
  const p=['pruvodce','vedouci','hospodarka','kuchyn'];role=p[(p.indexOf(role)+1)%p.length];kuchDetail=null;
  render();showToast('Role: '+ROLE_LABEL[role]);};
window.openDrawer=()=>{drawerOpen=true;render();};
window.closeDrawer=()=>{drawerOpen=false;render();};

// ?sekce=tridnice – odkaz rovnou na obrazovku (srovnávací stránky v docs/)
{const sk=(new URLSearchParams(location.search).get('sekce')||'');if(TITLES[sk]&&sekceVidi(sk))section=sk;}
history.replaceState(navStav(),'');
renderModalRoot();render();
