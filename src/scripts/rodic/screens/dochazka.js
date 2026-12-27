/* SCREEN: RODIC_DOCHAZKA */
let bulkCode=null; // vybraný kód pro hromadné uložení (aplikuje se až tlačítkem Uložit)
let bulkDuvod='', bulkPozn=''; // důvod a podrobnosti k hromadné omluvě
let dayModal=null; // den otevřený v modalu docházky/omluvy (null = zavřeno)
// Jen dnešek po termínu. Budoucí dny otevírá společné okno openDen (modals.js).
function editor(d){const c=cur();
  const dr=draft[d]||{};
  const cd=dr.code!==undefined?dr.code:code(c,d);
  const note=dr.note!==undefined?dr.note:(c.notes[d]||'');
  // důvod absence je povinný a vybírá se z číselníku (DUVODY); ukládá se do draftu vedle poznámky
  const duv=dr.duvod!==undefined?dr.duvod:(c.duvody[d]||'');
  const duvodPole=`<div class="notelab">Důvod absence</div>${duvodSelect(duv,`draftDuvod(${d},this.value)`)}`
    +`<div class="notelab">Podrobnosti – nepovinné</div><textarea class="note" placeholder="Co mají průvodci vědět" oninput="draftNote(${d},this.value)">${note}</textarea>`;
  const dirty=dr.code!==undefined||dr.note!==undefined||dr.obed!==undefined||dr.duvod!==undefined;
  const jeOml=cd==='OM';
  let h=`<div class="lockwrap"><span class="chip" style="background:${CODES[code(c,d)][2]};color:${CODES[code(c,d)][1]}">${CODES[code(c,d)][0]}</span><div class="lockmsg">🔒 Docházku šlo změnit do 20:00 předchozího dne. Omluvit ještě můžete – náhrada už ale nevznikne.</div>`;
  if(d===TODAY){
    h+=`<div class="choices"><button class="abs ${jeOml?'on':''}" onclick="draftCode(${d},'OM')">Omluvit po termínu</button></div>`;
    if(jeOml){
      const ob=dr.obed!==undefined?dr.obed:(c.obed&&c.obed[d]);
      h+=`<div class="notelab">Vyzvednete si oběd?</div><div class="choices"><button class="${ob===true?'on':''}" onclick="draftObed(${d},true)">Ano</button><button class="${ob===false?'on':''}" onclick="draftObed(${d},false)">Ne</button></div>`;
      h+=duvodPole;
    }
    if(dirty)h+=`<button class="savebtn" onclick="saveDay(${d})">Uložit</button>`;
  }
  return h+'</div>';
}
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
function renderDen(){const c=cur();return `<button class="daycard daycard-btn" onclick="pick(${TODAY})"><div class="dt"><span class="wd">Středa 3. června</span>${chip(code(c,TODAY))}</div><div class="dm-open">Upravit docházku / omluvit ›</div></button>`;}
function renderTyden(){
  const wend=Math.min(weekStart+4,30);
  let h=bulkControls();
  for(let i=0;i<5;i++){const d=weekStart+i;if(d>30)break;const cd=code(cur(),d);const bs=bulk&&selSet.has(d);
    h+=`<div class="wkrow${d===TODAY?' today':''}${!editable(d)?' locked':''}${bs?' bsel':''}"><div class="wkmain" onclick="pick(${d})">`+(bulk?`<span class="bchk ${selSet.has(d)?'on':''}"></span>`:'')+`<span class="d">${DOW[wd(d)]} <span>${d}. 6.</span></span><span class="cur">${!editable(d)?'<span class="lockflag">🔒 uzavřeno</span>':''}${chip(cd)}</span></div></div>`;}
  return h;}
function renderMesic(){let h=bulkControls()+'<div class="cal">';
  DOW.forEach(x=>h+=`<div class="h">${x}</div>`);
  for(let d=1;d<=30;d++){if(isWE(d)){h+=`<div class="cell we"><span class="dnum">${d}</span></div>`;continue;}const cd=code(cur(),d),s=bulk?selSet.has(d):sel===d;
    h+=`<div class="cell${d===TODAY?' today':''}${!editable(d)?' lock':''}${s?' sel':''}" onclick="pick(${d})"><span class="dnum">${d}</span><span class="mk" style="color:${CODES[cd][1]}">${CODES[cd][0].toLowerCase()}</span></div>`;}
  h+='</div>';
  return h;}
// Modal docházky/omluvy pro vybraný den (editor je uvnitř). Otevírá se z kalendáře přes pick(d).
function renderDayModal(){
  const d=dayModal, c=cur();
  let h=`<div class="modal-scrim" onclick="closeDayModal()"><div class="modal" onclick="event.stopPropagation()">`;
  h+=`<h3>Docházka a omluva</h3><div class="abs-sub">${c.n}, ${DOWFULL[wd(d)]} ${d}. 6.</div>`;
  h+=`<div class="dm-editor">${editor(d)}</div>`;
  h+=`<div class="mbtns"><button class="btn-ghost" onclick="closeDayModal()">Zavřít</button></div>`;
  return h+`</div></div>`;}
function nahRow(n){
  // původ + kolik hodin z něj vzniklo; expirace je jedna pro všechny (30. 6.), proto u řádku není
  return `<div class="nahrow"><div class="nahL"><div class="naho">${n.puvod}</div><div class="nahv">připsáno ${n.vznik}</div></div><b class="nah-h">+ ${fmtHod(n.h||0)}</b></div>`;
}
function renderNahrady(c){
  const av=dostupne(c), pl=naplanovano(c);
  let h=`<div class="tile"><div class="ch">Dostupné náhrady</div><div class="nahbig">${fmtHod(av)}</div>`;
  if(pl)h+=`<div class="nahsub2" style="margin-top:2px">+ ${fmtHod(pl)} naplánováno (${c.nahrady.filter(n=>n.stav==='naplanovana').map(n=>n.plan).join(', ')})</div>`;
  // pravidlo z příručky Vhaaji, aby rodič věděl, z čeho čísla jsou
  h+=`<div class="nahsub2">Náhrada je 20 % omluvené docházky – za každý den omluvený do 20:00 předchozího dne. Čerpá se odpoledne navíc nebo úterní docházkou do 17:00; s plnou docházkou i na příměstský tábor. Propadá 30. 6.</div>`;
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
window.pick=d=>{if(bulk){if(!editable(d))return;selSet.has(d)?selSet.delete(d):selSet.add(d);render();return;}if(editable(d))openDen(d);else if(d===TODAY){dayModal=d;render();}};
window.closeDayModal=()=>{dayModal=null;render();};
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
    const h=useky.reverse().reduce((s,u)=>s+zapisOmluvu(c,u,bulkDuvod,bulkPozn),0);
    selSet.clear();bulkCode=null;bulkDuvod='';bulkPozn='';render();omToast(h);return;
  }
  dny.forEach(d=>{if(c.att[d]==='OM')zrusOmluvuDne(c,d);c.att[d]=bulkCode;});
  selSet.clear();bulkCode=null;render();showToast('Docházka uložena ('+n+' '+plural(n)+')');
};
window.draftCode=(d,k)=>{draft[d]={...(draft[d]||{}),code:k};render();};
window.draftNote=(d,v)=>{draft[d]={...(draft[d]||{}),note:v};};
window.draftDuvod=(d,v)=>{draft[d]={...(draft[d]||{}),duvod:v};render();};
window.draftObed=(d,v)=>{draft[d]={...(draft[d]||{}),obed:v};render();};
window.saveDay=d=>{const dr=draft[d]||{};
  // důvod absence je povinný – bez něj se omluvení neuloží (rozhodnutí 10. 9. 2026)
  const kod=dr.code!==undefined?dr.code:code(cur(),d);
  if(kod==='OM'&&!(dr.duvod||cur().duvody[d])){showToast('Vyberte důvod absence');return;}
  if(dr.duvod!==undefined)cur().duvody[d]=dr.duvod;
  if(dr.code!==undefined)cur().att[d]=dr.code;if(dr.note!==undefined)cur().notes[d]=dr.note;if(dr.obed!==undefined){cur().obed=cur().obed||{};cur().obed[d]=dr.obed;}delete draft[d];dayModal=null;render();showToast('Docházka uložena ✓');};
window.setCode=(d,k)=>{cur().att[d]=k;render();};
window.setNote=(d,v)=>{cur().notes[d]=v;};
