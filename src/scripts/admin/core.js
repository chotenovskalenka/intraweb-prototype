/* CORE: ADMIN – stav, sekce, sidebar, render(), go(), úvodní spuštění.
   Desktopový shell: stálý levý sidebar místo mobilního draweru. */
// pořadí podle frekvence použití (draft-admin 4): platby a náhrady jsou měsíční rutina
const SECTIONS=[
  ['prehled','Přehled','⌂'],
  ['platby','Platby','₵'],
  ['nahrady','Náhrady','↻'],
  ['deti','Děti a matrika','☺'],
  ['aktuality','Novinky','✉'],
  ['porady','Porady a evaluace','▤'],
  ['tridnice','Třídnice','▤'],
];
const TITLES=Object.fromEntries(SECTIONS.map(s=>[s[0],s[1]]));

let section='prehled';
// kdo je přihlášený – pata menu, stejně jako v průvodcovské appce
const PRIHLASENA=UCET?{jmeno:UCET.jmeno,role:SKOLA.id==='kouzlo'?'vedení Kouzlo lesa':'vedení'}
  :SKOLA.id==='kouzlo'?{jmeno:'Alice Borová',role:'vedení Kouzlo lesa'}:{jmeno:'Radka Polatová',role:'vedení Maata'};
document.querySelector('.admin').classList.toggle('jedna-skolka',SKOLKY.length===1);

// Sekce mimo 3.1 zatím renderují decentní placeholder (navigace nevede do prázdna).
function renderPlaceholder(){
  return `<div class="tile ph-tile"><div class="ph-ic">🌿</div><div class="ph-t">${TITLES[section]}</div>`
    +`<div class="ph-d">Tato sekce se připravuje v další fázi prototypu.</div></div>`;
}
const RENDER={prehled:renderPrehled,aktuality:renderAktuality,porady:renderPorady,tridnice:renderTridniceA,platby:renderPlatby,nahrady:renderNahrady,deti:renderMatrika};

function renderSidebar(){
  const el=document.getElementById('sidebar');
  el.innerHTML=`<div class="sb-brand">${skolaZnacka()}</div>`
    +`<div class="sb-nav">`+SECTIONS.map(s=>`<button class="sb-item ${section===s[0]?'on':''}" onclick="go('${s[0]}')"><span class="ic">${icon(s[0])||s[2]}</span>${s[1]}</button>`).join('')+`</div>`
    +`<div class="sb-foot"><div class="sb-kdo">${PRIHLASENA.jmeno}<small>${PRIHLASENA.role}</small></div>`
    +uctyPata('sb-item')+`</div>`;
}
// Primární akce sekce – v topbaru vedle nadpisu, stejně jako v průvodcovské appce.
// Dřív to byl pruh .addbig přes celou šířku obsahu; táž akce tak vypadala v každé appce jinak.
const TOPACT={
  prehled:()=>vaSkolka?vaHlavicka():'',
  aktuality:()=>akView==='new'?'':`<button class="btn-primary" onclick="akNew()">+ Nová novinka</button>`,
  porady:()=>poHlavicka(),
  tridnice:()=>traHlavicka(),
  nahrady:()=>nhOpen?'':`<button class="btn-ghost" onclick="exportNahrady()">Stáhnout CSV</button>`,
  platby:()=>plHlavicka(),
  deti:()=>mtOpen?'':`<button class="btn-primary" onclick="exportMsmt()">Export pro MŠMT</button>`,
};
function render(){
  document.getElementById('ttl').textContent=section==='prehled'?(vaSkolka?'Docházka '+SKOLKY.find(s=>s.id===vaSkolka).nazev:'Středa 3. 6. 2026')
    :section==='aktuality'&&akView==='new'?(akEditId?'Upravit novinku':'Nová novinka'):section==='porady'&&poNew?'Nový zápis':TITLES[section];   // přehled má v nadpisu datum jako ostatní appky
  document.getElementById('topact').innerHTML=TOPACT[section]?TOPACT[section]():'';
  renderSidebar();
  document.getElementById('content').innerHTML=RENDER[section]();
}
window.go=s=>{
  // filtry zapnuté proklikem platí jen do odchodu ze sekce, příště se otevře celá
  if(s!==section){if(section==='nahrady')nhJenMinus=false;if(section==='deti')mtNekompl=false;if(section==='platby'){plQuery='';plStav='vse';plSel.clear();}}
  section=s;plKResi=false;if(s!=='aktuality')akView='list';if(s!=='porady'){poOpen=null;poNew=false;}if(s!=='nahrady')nhOpen=null;if(s!=='deti'){mtOpen=null;mtZpet=null;}vaSkolka=null;if(s!=='tridnice')traDetail=null;render();};

render();
