/* SCREEN: RODIC_DOCHAZKA */
let bulkCode=null; // vybraný kód pro hromadné uložení (aplikuje se až tlačítkem Uložit)
let bulkDuvod='', bulkPozn=''; // důvod a podrobnosti k hromadné omluvě
function bulkControls(){
  if(!bulk)return `<button class="bulktoggle" onclick="toggleBulk()">Nastavit více dní najednou</button>`;
  let h=`<div class="bulkbar"><div class="top"><span>Hromadné nastavení</span><button class="linkbtn" onclick="toggleBulk()">Hotovo</button></div><div class="bulkactions"><button onclick="selectAll()">Vybrat všechny dny</button><button onclick="clearSel()">Zrušit výběr</button></div>`;
  if(selSet.size){
    h+=`<div class="selinfo">Vybráno: ${selSet.size} ${plural(selSet.size)} – nastavit na:</div>`;
    h+=`<div class="choices">`+[['D','Dopolední'],['O','Odpolední'],['C','Celodenní'],['OM','Omluvit']].map(([k,l])=>{const abs=(k==='OM');return `<button class="${bulkCode===k?'on':''}${abs?' abs':''}" onclick="pickBulkCode('${k}')">${l}</button>`;}).join('')+`</div>`;
    const dny=[...selSet].sort((a,b)=>a-b);
    if(bulkCode==='OM')h+=`<div class="notelab">Důvod absence</div>${duvodSelect(bulkDuvod,'setBulkDuvod(this.value)')}`
      +`<div class="notelab">Podrobnosti – nepovinné</div><textarea class="note" placeholder="Co mají průvodci vědět" oninput="setBulkPozn(this.value)">${escTa(bulkPozn)}</textarea>`;
    if(bulkCode)h+=omInfo(cur(),dny,bulkCode);
    h+=`<button class="savebtn${bulkCode?'':' dis'}" ${bulkCode?'':'disabled'} onclick="saveBulk()">Uložit ${selSet.size} ${plural(selSet.size)}</button>`;
  }
  return h+'</div>';}
// Dnešek má stejná pravidla jako přehled: do 8:30 nahlásí rodič, potom zapisuje vedoucí průvodce.
function renderDen(){
  const c=cur(), kod=code(c,TODAY), absent=kod==='OM'||kod==='NE';
  const dt=`<div class="dt"><span class="wd">Středa 3. června</span>${chip(kod)}</div>`;
  if(absent||poZacatkuProgramu())return `<div class="daycard">${dt}${absent?'':`<div class="small">${PO830}</div>`}</div>`;
  return `<button class="daycard daycard-btn" onclick="pick(${TODAY})">${dt}<div class="dm-open">Nahlásit dnešní absenci ›</div></button>`;}
function renderTyden(){
  const wend=Math.min(weekStart+4,30);
  let h=bulkControls();
  for(let i=0;i<5;i++){const d=weekStart+i;if(d>30)break;const cd=code(cur(),d);const bs=bulk&&selSet.has(d);
    h+=`<div class="wkrow${d===TODAY?' today':''}${!editable(d)?' locked':''}${bs?' bsel':''}"><div class="wkmain" onclick="pick(${d})" ${KLAV} role="button">`+(bulk?`<span class="bchk ${selSet.has(d)?'on':''}"></span>`:'')+`<span class="d">${DOW[wd(d)]} <span>${d}. 6.</span></span><span class="cur">${!editable(d)?'<span class="lockflag">🔒 uzavřeno</span>':''}${chip(cd)}</span></div></div>`;}
  return h;}
function renderMesic(){let h=bulkControls()+'<div class="cal">';
  DOW.forEach(x=>h+=`<div class="h">${x}</div>`);
  for(let d=1;d<=30;d++){if(isWE(d)){h+=`<div class="cell we"><span class="dnum">${d}</span></div>`;continue;}const cd=code(cur(),d),s=bulk?selSet.has(d):sel===d;
    h+=`<div class="cell${d===TODAY?' today':''}${!editable(d)?' lock':''}${s?' sel':''}" onclick="pick(${d})" ${KLAV} role="button"><span class="dnum">${d}</span><span class="mk" style="color:${CODES[cd][1]}">${CODES[cd][0].toLowerCase()}</span></div>`;}
  h+='</div>';
  return h;}
function nahRow(n){
  // původ + kolik hodin z něj vzniklo; expirace je jedna pro všechny (30. 6.), proto u řádku není
  return `<div class="nahrow"><div class="nahL"><div class="naho">${n.puvod}</div><div class="nahv">připsáno ${n.vznik}</div></div><b class="nah-h">+ ${fmtHod(n.h||0)}</b></div>`;
}
function renderBalik(c){
  const celkem=balik(c), cerp=balikCerpano(c);
  return `<div class="tile"><div class="ch">Bonusové hodiny</div><div class="nahbig">${fmtHod(celkem-cerp)}</div>`
    +`<div class="nahsub2" style="margin-top:var(--space-2xs)">zbývá z ${fmtHod(celkem)} na školní rok 2025/26</div>`
    +`<div class="nahsub2">Počet hodin vychází z délky docházky, omluvy ho nemění. Nahradit můžete den omluvený do 20:00 předchozího dne. Polovinu hodin je potřeba vyčerpat v 1. pololetí, zbytek do 30. 6. Termín si domluvte předem se školkou.</div>`
    +`<div class="notelab">Vyčerpáno ${fmtHod(cerp)}</div>`
    +c.balikCerp.map(([kdy,co,h])=>`<div class="nahrow"><div class="nahL"><div class="naho">${co[0].toUpperCase()+co.slice(1)}</div><div class="nahv">${kdy}</div></div><b class="nah-h">− ${fmtHod(h)}</b></div>`).join('')+`</div>`;
}
function renderNahrady(c){
  if(jeBalik)return renderBalik(c);
  const av=dostupne(c), pl=naplanovano(c);
  let h=`<div class="tile"><div class="ch">Dostupné náhrady</div><div class="nahbig">${fmtHod(av)}</div>`;
  if(pl)h+=`<div class="nahsub2" style="margin-top:var(--space-2xs)">+ ${fmtHod(pl)} naplánováno (${c.nahrady.filter(n=>n.stav==='naplanovana').map(n=>n.plan).join(', ')})</div>`;
  // pravidlo školky slovy, aby rodič věděl, z čeho čísla jsou
  h+=`<div class="nahsub2">Náhrada je ${Math.round(NAHR.p*100)} % omluvené docházky – za každý den omluvený do 20:00 předchozího dne. Čerpá se odpoledne navíc nebo ${celoden(SKOLA.id).prid} docházkou do 17:00; s plnou docházkou i na příměstský tábor. Propadá 30. 6.</div>`;
  const avail=c.nahrady.filter(n=>n.stav==='dostupna');
  h+=avail.length?avail.map(nahRow).join(''):'<div class="empty">Zatím žádné náhrady. Připíšou se za každý včas omluvený den.</div>';
  return h+`</div>`;
}
function renderOmluvenky(c){
  let h=`<div class="tile"><div class="ch">Omluvenky</div>`;
  if(!c.omluvenky.length)return h+'<div class="empty">Zatím žádné omluvenky. Dítě omluvíte výběrem dne v kalendáři.</div></div>';
  c.omluvenky.forEach(o=>{
    const canCancel=o.od>NOW.d&&o.stav!=='zrusena';
    h+=`<div class="omrow"><div class="omL"><div class="omo">${fmtRange(o.od,o.do)}</div><div class="omv">${DUVODLAB[o.duvod]||o.duvod}${o.pozn?': '+escTa(o.pozn):''}</div></div><span class="bdg om-${o.stav}">${OMLAB[o.stav]}</span>${canCancel?`<button class="omx" onclick="omCancel('${o.id}')">Zrušit</button>`:''}</div>`;
  });
  return h+`</div>`;
}
/* Přepínač Den / Týden / Měsíc a listování obdobím v hlavičce vedle nadpisu – jako Docházka
   u průvodců (6. 11. 2026). Dřív byl přepínač i listování v obsahu pod mezinadpisy. */
function dochHlavicka(){
  const tog=`<div class="switch dsw">`+[['den','Den'],['tyden','Týden'],['mesic','Měsíc']].map(v=>`<button class="${view===v[0]?'on':''}" onclick="setView('${v[0]}')">${v[1]}</button>`).join('')+`</div>`;
  const wend=Math.min(weekStart+4,30);
  const nav=view==='tyden'?`<div class="dnav"><button onclick="stepWeek(-1)" ${weekStart<=1?'disabled':''} aria-label="Předchozí týden">‹</button><span>${weekStart}.–${wend}. 6.</span><button onclick="stepWeek(1)" ${weekStart+7>30?'disabled':''} aria-label="Další týden">›</button></div>`
    :view==='mesic'?`<div class="dnav"><button onclick="stepMonth(-1)" aria-label="Předchozí měsíc">‹</button><span>Červen 2026</span><button onclick="stepMonth(1)" aria-label="Další měsíc">›</button></div>`
    :`<div class="dnav"><span>St 3. 6. (dnes)</span></div>`;
  return `<div class="dfield">${tog}${nav}</div>`;
}
function renderDochazka(){
  const c=cur();
  // Desktop: velký nadpis + dva sloupce – vlevo kalendář docházky, vpravo náhrady/omluvenky. Mobil: stoh.
  // Omlouvání probíhá přímo v kalendáři (výběr dne/týdne/měsíce → omluva); samostatné tlačítko zrušeno.
  let h=`<div class="doch">`;
  h+=`<div class="doch-den">`;
  h+=`<div class="doch-main">`;
  h+=view==='den'?renderDen():view==='tyden'?renderTyden():renderMesic();
  h+=`</div>`;
  h+=`<aside class="doch-side">${renderNahrady(c)}${renderOmluvenky(c)}</aside>`;
  h+=`</div></div>`;
  return h;
}
window.setView=v=>{view=v;sel=(v==='den')?TODAY:sel;bulk=false;selSet.clear();bulkCode=null;render();};
window.pick=d=>{if(bulk){if(!editable(d))return;selSet.has(d)?selSet.delete(d):selSet.add(d);render();return;}if(editable(d))openDen(d);else if(d===TODAY)openAbsDnes();};
window.stepWeek=dir=>{let w=weekStart+dir*7;if(w<1)w=1;if(w>29)w=29;weekStart=w;render();};
window.stepMonth=dir=>{showToast('Prototyp pracuje jen s červnem 2026');};
window.toggleBulk=()=>{bulk=!bulk;bulkDuvod='';bulkPozn='';selSet.clear();bulkCode=null;sel=-1;render();};
window.selectAll=()=>{const days=view==='tyden'?[0,1,2,3,4].map(i=>weekStart+i).filter(d=>d<=30):[...Array(30)].map((_,i)=>i+1);days.filter(d=>!isWE(d)&&editable(d)).forEach(d=>selSet.add(d));render();};
window.clearSel=()=>{selSet.clear();bulkCode=null;render();};
window.pickBulkCode=k=>{bulkCode=(bulkCode===k?null:k);render();};
window.setBulkDuvod=v=>{bulkDuvod=v;render();};
window.setBulkPozn=v=>{bulkPozn=v;};
/* Stejná pravidla jako okno jednoho dne: omluva potřebuje důvod, založí omluvenku a náhrady,
   změna omluveného dne je zase odečte. Nesouvislý výběr = jedna omluvenka na každý úsek. */
window.saveBulk=()=>{
  if(!bulkCode||!selSet.size)return;
  const c=cur(), dny=[...selSet].sort((a,b)=>a-b), n=dny.length;
  if(bulkCode==='OM'){
    if(!bulkDuvod){showToast('Vyberte důvod absence');return;}
    const nove=dny.filter(d=>c.att[d]!=='OM');
    if(!nove.length){showToast('Vybrané dny už jsou omluvené');return;}
    const useky=[];
    nove.forEach(d=>{const u=useky[useky.length-1];let p=d-1;while(p>0&&isWE(p))p--;
      if(u&&u[u.length-1]===p)u.push(d);else useky.push([d]);});
    const h=useky.reverse().map(u=>zapisOmluvu(c,u,bulkDuvod,bulkPozn)).reduce((s,x)=>({vcas:s.vcas+x.vcas,h:s.h+x.h}),{vcas:0,h:0});
    selSet.clear();bulkCode=null;bulkDuvod='';bulkPozn='';render();omToast(h);return;
  }
  dny.forEach(d=>{if(c.att[d]==='OM')zrusOmluvuDne(c,d);c.att[d]=bulkCode;});
  selSet.clear();bulkCode=null;render();showToast('Docházka uložena ('+n+' '+plural(n)+')');
};
