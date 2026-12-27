/* MODALS: PRUVODCE – renderModalRoot + HTML modálů a jejich handlery */
function d2date(day,o){o=o||AKCE_MESICE[AKCE_AKT];return day?`${o.key}-${String(day).padStart(2,'0')}`:'';}
function renderModalRoot(){
  const r=document.getElementById('modalRoot');
  if(modal){r.innerHTML=akceModalHTML();return;}
  if(shiftM){r.innerHTML=shiftModalHTML();return;}
  if(fondM){r.innerHTML=fondModalHTML();return;}
  if(galM){r.innerHTML=galModalHTML();return;}
  if(cellM){r.innerHTML=cellModalHTML();return;}
  if(detailA){r.innerHTML=akceDetailHTML();return;}
  if(novM){r.innerHTML=novModalHTML();return;}
  if(novForm){r.innerHTML=novFormHTML();return;}
  if(seznamM){r.innerHTML=seznamModalHTML();return;}
  if(vzkazM){r.innerHTML=vzkazModalHTML();return;}
  r.innerHTML='';
}
function akceDetailHTML(){
  const a=AKCE.find(x=>x.id===detailA);if(!a)return '';
  const rows=[['Datum',dayLbl(a)],['Čas',a.time],['Místo',a.place],['Cena z fondu',a.paid?`${a.paid} Kč/dítě`:''],['Poznámka',a.note]].filter(r=>r[1]);
  return `<div class="modal-scrim" onclick="if(event.target===this)closeAkceDetail()"><div class="modal">
    <h3>${esc(a.name)}</h3>
    ${rows.map(r=>`<div class="np"><span>${r[0]}</span><b style="font-weight:500;text-align:right;max-width:62%">${esc(r[1])}</b></div>`).join('')}
    <div class="mbtns"><button class="btn-ghost" onclick="closeAkceDetail()">Zavřít</button><button class="btn-primary" onclick="editFromDetail()">Upravit</button></div>
  </div></div>`;
}
function cellModalHTML(){
  const c=data[cellM.ci],d=cellM.d,today=d===TODAYD;
  // dnešek se řídí stavem, budoucí dny plánovaným kódem docházky – slovník jako v soupisu
  // („nepřišlo" = nevyřešená absence; uzavřít ji s důvodem jde v detailu dítěte v Docházce)
  const opts=today?[['pritomen','Přítomen'],['omluveno','Omluveno'],['neomluveno','Nepřišlo']]
    :[['C','Celodenní'],['D','Dopolední'],['O','Odpolední'],['OM','Omluveno'],['','Nepřítomen']];
  const cur=cellM.oml?(today?'omluveno':'OM'):today?c.status:getCode(c,d);
  return `<div class="modal-scrim" onclick="if(event.target===this)closeCell()"><div class="modal">
    <h3>Docházka – ${c.n}</h3><div class="pl" style="margin-top:calc(-1 * var(--space-2xs))">${DOW[wd(d)]} ${d}. 6.${today?' (dnes)':''}</div>${d<TODAYD?'<div class="note2 note-info" style="padding:var(--space-sm) var(--space-md);border-radius:var(--radius-sm);border:1px solid var(--edge-primary)">Zpětná oprava uzavřeného dne – vidí ji vedení.</div>':''}
    <div class="pchips">${opts.map(o=>`<button class="${cur===o[0]?'on':''}" onclick="setCell('${o[0]}')">${o[1]}</button>`).join('')}</div>
    ${cellM.oml?`<label class="pl" for="cell-duv">Důvod absence</label><select class="pin" id="cell-duv" onchange="cellM.duvod=this.value">${duvodVolby(cellM.duvod)}</select>`:''}
    <div class="mbtns"><button class="btn-ghost" onclick="closeCell()">Zavřít</button>${cellM.oml?'<button class="btn-primary" onclick="saveCellOml()">Uložit omluvu</button>':''}</div>
  </div></div>`;
}
function akceModalHTML(){
  return `<div class="modal-scrim" onclick="if(event.target===this)closeModal()"><div class="modal">
    <h3>${modal.id?'Upravit akci':'Nová akce'}</h3>
    <label class="pl">Název akce</label><input class="pin" value="${esc(modal.name)}" oninput="setMF('name',this.value)" placeholder="napiš název akce…">
    <label class="pl">Datum (od – do)</label><div class="mrow2"><input class="pin" type="date" min="${d2date(1,akceO())}" max="${d2date(daysInMonth(akceO().y,akceO().m-1),akceO())}" value="${d2date(modal.day,akceO())}" oninput="setMDate('day',this.value)"><input class="pin" type="date" min="${d2date(1,akceO())}" max="${d2date(daysInMonth(akceO().y,akceO().m-1),akceO())}" value="${d2date(modal.dayEnd,akceO())}" oninput="setMDate('dayEnd',this.value)"></div>
    <label class="pl">Čas</label><input class="pin" value="${esc(modal.time)}" oninput="setMF('time',this.value)" placeholder="nepovinné, např. 15:30">
    <label class="pl">Místo</label><input class="pin" value="${esc(modal.place)}" oninput="setMF('place',this.value)" placeholder="nepovinné">
    <label class="pl">Cena z fondu (Kč/dítě)</label><input class="pin" type="number" min="0" value="${modal.paid||''}" oninput="setMF('paid',this.value)" placeholder="nepovinné – když je akce placená">
    <label class="pl">Poznámka</label><textarea class="pta" oninput="setMF('note',this.value)" placeholder="nepovinné">${escTa(modal.note)}</textarea>
    <div class="mbtns"><button class="btn-ghost" onclick="closeModal()">Zrušit</button><button class="btn-primary" onclick="saveAkce()">Uložit</button></div>
    ${modal.id?`<button class="btn-del" onclick="delAkce()">Smazat akci</button>`:''}
  </div></div>`;
}
function shiftModalHTML(){
  const m=shiftM,g=shiftTyden(shiftT)[m.gi];
  return `<div class="modal-scrim" onclick="if(event.target===this)closeShift()"><div class="modal">
    <h3>${g.n}</h3><div class="pl" style="margin-top:calc(-1 * var(--space-2xs))">${DOW[m.di]} ${SHIFT_TYDNY[shiftT].od+m.di}. ${SHIFT_TYDNY[shiftT].m}.</div>
    <div class="mini" style="margin-bottom:var(--space-sm-tight)"><button class="${m.on?'on':''}" onclick="setShiftOn(true)">Přijde</button><button class="${!m.on?'on':''}" onclick="setShiftOn(false)">Nepřijde</button></div>
    ${m.on?`<label class="pl">Příchod</label><input class="pin" type="time" value="${m.s}" oninput="setShiftF('s',this.value)"><label class="pl">Odchod</label><input class="pin" type="time" value="${m.e}" oninput="setShiftF('e',this.value)">`
    :`<label class="pl">Důvod (nepovinné)</label><select class="selin" style="width:100%" onchange="setShiftF('reason',this.value)"><option value="">–</option>${OFFREASONS.map(o=>`<option value="${o}" ${m.reason===o?'selected':''}>${o}</option>`).join('')}</select>`}
    <div class="mbtns"><button class="btn-ghost" onclick="closeShift()">Zrušit</button><button class="btn-primary" onclick="saveShift()">Uložit</button></div>
  </div></div>`;
}
/* Ruční čerpání z fondu. V modalu, a ne rozbalené v obsahu: je to úkon (vyplnit + vybrat
   komu + potvrdit), ne něco k prohlížení, a rozbalený formulář odtlačil zůstatky dětí pryč. */
function fondModalHTML(){
  const m=fondM,castka=Number(m.amt)||0;
  return `<div class="modal-scrim" onclick="if(event.target===this)closeFond()"><div class="modal modal-wide">
    <h3>Ruční čerpání z fondu</h3>
    <div class="fond-form">
      <div><label class="pl">Co se čerpalo</label><input class="pin" value="${esc(m.name)}" oninput="setFondDraft('name',this.value)" placeholder="např. Výtvarný materiál"></div>
      <div><label class="pl">Kdy</label><select class="pin" onchange="setFondDraft('date',this.value)">${MESICE_ROKU.map(x=>`<option value="${x}" ${m.date===x?'selected':''}>${x}</option>`).join('')}</select></div>
      <div><label class="pl">Částka na dítě (Kč)</label><input class="pin" type="number" min="0" value="${m.amt}" oninput="setFondDraft('amt',this.value)" placeholder="0"></div>
    </div>
    <label class="pl">Komu strhnout</label>
    ${pickerHTML(data.map((c,i)=>({c,i})),m.sel,m.group,'setFondGroup','togFondChild',m.q,'onFondQ')}
    ${souhrnHTML(m.sel.size,castka,'Strhne se celkem','')}
    <div class="mbtns"><button class="btn-ghost" onclick="closeFond()">Zrušit</button><button class="btn-primary" onclick="addFond()">Strhnout vybraným</button></div>
  </div></div>`;
}
/* Nová galerie fotek. Samotné fotky leží na Google Drive – v IS vzniká jen odkaz na složku
   s názvem a obdobím, aby ho rodiče našli ve své appce. */
function galModalHTML(){
  const m=galM;
  return `<div class="modal-scrim" onclick="if(event.target===this)closeGal()"><div class="modal">
    <h3>Nová galerie</h3>
    <label class="pl">Název</label><input class="pin" value="${esc(m.nazev)}" oninput="setGalF('nazev',this.value)" placeholder="např. Výlet k rybníku">
    <label class="pl">Období (od – do)</label><div class="mrow2"><input class="pin" type="date" value="${m.od}" oninput="setGalF('od',this.value)"><input class="pin" type="date" value="${m.do}" oninput="setGalF('do',this.value)"></div>
    <label class="pl">Odkaz na složku na Drive</label><input class="pin" value="${esc(m.url)}" oninput="setGalF('url',this.value)" placeholder="https://drive.google.com/drive/folders/…">
    <div class="note2">Fotky nahraj na Drive; sem patří jen odkaz na složku. Rodiče uvidí tutéž galerii.</div>
    <div class="mbtns"><button class="btn-ghost" onclick="closeGal()">Zrušit</button><button class="btn-primary" onclick="saveGal()">Přidat galerii</button></div>
  </div></div>`;
}
window.openGal=()=>{galM={nazev:'',od:'',do:'',url:''};renderModalRoot();};
window.closeGal=()=>{galM=null;renderModalRoot();};
window.setGalF=(f,v)=>{galM[f]=v;};
// '2026-06-02' → [2,6,2026]; FOTO_ALBA drží datum po částech (viz fmtAlbum)
const galDatum=v=>{const p=(v||'').split('-');return p.length===3?[Number(p[2]),Number(p[1]),Number(p[0])]:null;};
window.saveGal=()=>{
  const m=galM,od=galDatum(m.od),doo=galDatum(m.do);
  if(!m.nazev.trim()){showToast('Napiš název galerie');return;}
  if(!od||!doo){showToast('Vyplň období od–do');return;}
  if(!m.url.trim()){showToast('Vlož odkaz na složku');return;}
  FOTO_ALBA.unshift({nazev:m.nazev.trim(),od,do:doo,url:m.url.trim()});
  galM=null;renderModalRoot();render();showToast('Galerie přidána ✓');
};

window.togFond=()=>{fondM={name:'',date:MESIC_TED,amt:'',sel:new Set(data.map((c,i)=>i)),group:'vse',q:''};renderModalRoot();};
window.closeFond=()=>{fondM=null;renderModalRoot();};
// částka mění souhrn → překreslit; text ne, jinak by utekl kurzor
window.setFondDraft=(f,v)=>{fondM[f]=v;if(f==='amt')renderModalRoot();};
window.setFondGroup=g=>{if(g==='vse')fondM.sel=new Set(data.map((c,i)=>i));
  else if(g==='pre')fondM.sel=new Set(data.map((c,i)=>i).filter(i=>data[i].predskolak));
  fondM.group=g;renderModalRoot();};
window.togFondChild=i=>{fondM.group='vlastni';fondM.sel.has(i)?fondM.sel.delete(i):fondM.sel.add(i);renderModalRoot();};
// hledání uvnitř modalu – vlastní obdoba renderKeepFocus (ta míří na #content)
window.onFondQ=v=>{const a=document.activeElement,pos=a&&a.selectionStart;fondM.q=v;renderModalRoot();
  const inp=document.querySelector('#modalRoot .search');if(inp){inp.focus();try{inp.setSelectionRange(pos,pos);}catch(e){}}};
window.addFond=()=>{
  const m=fondM,n=m.name.trim(),d=m.date.trim(),amt=Number(m.amt)||0;
  if(!n){showToast('Napiš, co se čerpalo');return;}
  if(amt<=0){showToast('Vyplň částku na dítě');return;}
  if(!m.sel.size){showToast('Vyber, komu se má strhnout');return;}
  const idxs=[...m.sel];
  idxs.forEach(i=>{data[i].fond-=amt;data[i].fondLog.unshift({name:n,date:d||'–',amt});});
  FONDHIST.unshift({id:Date.now(),name:n,amt,n:idxs.length,idxs,akceId:null});
  fondM=null;renderModalRoot();render();showToast('Strženo '+pocetDeti(idxs.length)+' ✓');
};

/* Akce se zakládá do měsíce, který je v Seznamu vylistovaný (minulé jsou jen ke čtení → běžící).
   Mimo Seznam akcí (kalendář, přehled) jde vždycky o běžící měsíc. */
const akceCil=()=>section==='akce'&&akceView==='seznam'&&akceM>AKCE_AKT?akceM:AKCE_AKT;
const akceO=()=>AKCE_MESICE[modal&&modal.mi!=null?modal.mi:AKCE_AKT];
window.openAkce=id=>{
  const mi=akceCil();
  if(id){const a=akceMesic(mi).find(x=>x.id===id);modal={mi,id:a.id,name:a.name,day:a.day,dayEnd:a.dayEnd||'',time:a.time||'',place:a.place||'',note:a.note||'',paid:a.paid||''};}
  else{modal={mi,id:null,name:'',day:8,dayEnd:'',time:'',place:'',note:'',paid:''};}
  renderModalRoot();
};
window.closeModal=()=>{modal=null;renderModalRoot();};
window.setMF=(f,v)=>{modal[f]=v;};
window.setMDate=(f,v)=>{modal[f]=v?Number(v.slice(8,10)):'';};
window.saveAkce=()=>{
  if(!modal.name.trim()){showToast('Napiš název akce');return;}
  if(!modal.day){showToast('Vyber datum akce');return;}
  if(modal.dayEnd&&Number(modal.dayEnd)<Number(modal.day)){showToast('Konec akce je dřív než začátek');return;}
  const kam=akceMesic(modal.mi!=null?modal.mi:AKCE_AKT);
  const prev=modal.id?kam.find(x=>x.id===modal.id):null;
  const a={id:modal.id||('a'+(uid++)),name:modal.name.trim(),day:Number(modal.day),dayEnd:modal.dayEnd?Number(modal.dayEnd):null,time:(modal.time||'').trim(),place:(modal.place||'').trim(),note:(modal.note||'').trim(),paid:modal.paid?Number(modal.paid):0,done:prev?prev.done:false};
  if(modal.id){const k=kam.findIndex(x=>x.id===modal.id);if(k>=0)kam[k]=a;}else{kam.push(a);}
  modal=null;renderModalRoot();render();showToast('Uloženo ✓');
};
window.delAkce=()=>{const kam=akceMesic(modal.mi!=null?modal.mi:AKCE_AKT),k=kam.findIndex(x=>x.id===modal.id);if(k>=0)kam.splice(k,1);modal=null;renderModalRoot();render();showToast('Akce smazána');};
// den bez směny (null) se otevírá jako Nepřijde – dřív naskočilo Přijde 7:30–16:00
window.openShift=(gi,di)=>{if(!smiSmeny())return;const d=shiftTyden(shiftT)[gi].days[di];shiftM={gi,di,on:serving(d),s:d&&d.s?d.s:'07:30',e:d&&d.e?d.e:'16:00',reason:d&&d.off?d.off:''};renderModalRoot();};
window.closeShift=()=>{shiftM=null;renderModalRoot();};
window.setShiftOn=b=>{shiftM.on=b;renderModalRoot();};
window.setShiftF=(f,v)=>{shiftM[f]=v;};
window.saveShift=()=>{const m=shiftM;
  if(m.on&&(!m.s||!m.e||m.e<=m.s)){showToast('Odchod musí být později než příchod');return;}
  shiftTyden(shiftT)[m.gi].days[m.di]=m.on?{s:m.s,e:m.e}:(m.reason?{off:m.reason}:null);shiftM=null;renderModalRoot();render();showToast('Uloženo ✓');};
window.openAkceDetail=id=>{detailA=id;renderModalRoot();};
window.closeAkceDetail=()=>{detailA=null;renderModalRoot();};
window.editFromDetail=()=>{const id=detailA;detailA=null;openAkce(id);};
window.openCell=(ci,d)=>{if(!denEditovatelny(d))return;
  // omluvený den se otevře i s důvodem; omluvu od rodiče vedoucí nepřepisuje
  const c=data[ci],dnes=d===TODAYD,o=dnes?c.guideExcuse&&{duvod:c.guideExcuse.reason}:omluvaDne(c,d);
  cellM={ci,d,oml:dnes?c.status==='omluveno'&&!c.parentExcuse:getCode(c,d)==='OM',duvod:o?o.duvod:''};renderModalRoot();};
window.closeCell=()=>{cellM=null;renderModalRoot();};
window.saveCellOml=()=>{const {ci,d,duvod}=cellM,c=data[ci];
  if(!duvod){showToast('Vyber důvod absence');return;}
  cellM=null;renderModalRoot();
  if(d===TODAYD){setGuideReason(ci,duvod);return;}
  c.att[d]='OM';(c.omluvy=c.omluvy||{})[d]={duvod,kdo:ja().n};render();showToast('Docházka uložena ✓');};
window.setCell=code=>{const d=cellM.d,c=data[cellM.ci];
  if(code==='OM'||(code==='omluveno'&&!c.parentExcuse)){cellM.oml=true;renderModalRoot();return;}
  if(d===TODAYD)nastavStav(c,code);else c.att[d]=code;cellM=null;renderModalRoot();render();showToast('Docházka uložena ✓');};

/* --- P4: nový seznam dětí (kroužek, výjezd, …) --- název + zaškrtnutí dětí. */
let seznamM=null;
function seznamModalHTML(){
  const m=seznamM;
  const rows=data.map((c,i)=>({c,i})).sort(byAlpha).map(({c,i})=>`<div class="row"><div class="rmain" onclick="togSeznamDite(${i})" ${KLAV}><span class="chk ${m.deti.has(i)?'on':''}" role="checkbox" aria-checked="${m.deti.has(i)}">${m.deti.has(i)?'✓':''}</span>${avatar(c,26)}<span class="nm">${full(c)}</span></div></div>`).join('');
  return `<div class="modal-scrim" onclick="if(event.target===this)closeSeznam()"><div class="modal">
    <h3>Nový seznam dětí</h3>
    <label class="pl">Název</label><input class="pin" id="sez-nazev" value="${esc(m.nazev)}" placeholder="např. Tanečky, výjezd do ZOO" oninput="seznamM.nazev=this.value">
    <label class="pl" style="margin-top:var(--space-md-tight)">Děti <span class="cnt">${m.deti.size}</span></label>
    <div class="rosterbox sez-box">${rows}</div>
    <div class="mbtns"><button class="btn-ghost" onclick="closeSeznam()">Zrušit</button><button class="btn-primary" onclick="ulozSeznam()">Uložit seznam</button></div>
  </div></div>`;
}
window.openSeznam=()=>{seznamM={nazev:'',deti:new Set()};renderModalRoot();};
window.closeSeznam=()=>{seznamM=null;renderModalRoot();};
window.togSeznamDite=i=>{seznamM.deti.has(i)?seznamM.deti.delete(i):seznamM.deti.add(i);
  const y=document.querySelector('.sez-box')?.scrollTop||0;renderModalRoot();const b=document.querySelector('.sez-box');if(b)b.scrollTop=y;};
window.ulozSeznam=()=>{const n=(seznamM.nazev||'').trim();
  if(!n){showToast('Pojmenuj seznam');return;}
  if(!seznamM.deti.size){showToast('Vyber aspoň jedno dítě');return;}
  const id='s'+(SEZNAMY.length+1);   // bez Date.now() – prototyp čas nesimuluje přes hodiny
  SEZNAMY.push({id,nazev:n,deti:[...seznamM.deti]});seznamM=null;renderModalRoot();
  detiFilter=id;render();showToast(`Seznam „${n}“ uložen`);};

/* --- P6: vzkaz jednomu rodiči (na konkrétní den). Z profilu dítěte je dítě dané,
   z Novinek se vybírá. Datum nativním pickerem, stejně jako u vzkazů od rodičů. --- */
let vzkazM=null;
const vzISO=d=>`2026-06-${String(d).padStart(2,'0')}`;
function vzkazModalHTML(){
  const m=vzkazM, c=m.i>=0?data[m.i]:null;
  const vyber=m.pevne?'':`<label class="pl">Komu – rodičům dítěte</label><select class="pin" onchange="vzkazM.i=+this.value;renderModalRoot()">`
    +`<option value="-1"${m.i<0?' selected':''}>Vyber dítě…</option>`
    +data.map((x,i)=>({x,i})).sort((a,b)=>a.x.n.localeCompare(b.x.n,'cs')).map(({x,i})=>`<option value="${i}"${m.i===i?' selected':''}>${full(x)}</option>`).join('')+`</select>`;
  return `<div class="modal-scrim" onclick="if(event.target===this)closeVzkaz()"><div class="modal">
    <h3>Vzkaz rodičům${c&&m.pevne?` – ${kratke(c)}`:''}</h3><div class="abs-sub">Uvidí ho jen rodiče tohoto dítěte, na přehledu v aplikaci.</div>
    ${vyber}
    <label class="pl" style="margin-top:var(--space-md-tight)">Na který den</label><input class="pin" type="date" value="${vzISO(m.den)}" min="${vzISO(TODAYD)}" max="${vzISO(30)}" onchange="vzkazDen(this.value)">
    <label class="pl" style="margin-top:var(--space-md-tight)">Vzkaz</label><textarea class="pta" id="vzk-text" placeholder="např. zítra prosíme holínky a náhradní ponožky" oninput="vzkazM.text=this.value">${esc(m.text)}</textarea>
    <div class="mbtns"><button class="btn-ghost" onclick="closeVzkaz()">Zrušit</button><button class="btn-primary" onclick="ulozVzkaz()">Odeslat rodičům</button></div>
  </div></div>`;
}
window.openVzkaz=i=>{let d=TODAYD+1;while(isWE(d)&&d<30)d++;vzkazM={i,pevne:i>=0,den:d,text:''};renderModalRoot();};
window.closeVzkaz=()=>{vzkazM=null;renderModalRoot();};
window.vzkazDen=v=>{const d=+String(v).slice(-2);
  if(!d||d<TODAYD||d>30){showToast('Vyber den v červnu, ode dneška dál');renderModalRoot();return;}
  if(isWE(d)){showToast('O víkendu se do školky nechodí');renderModalRoot();return;}
  vzkazM.den=d;renderModalRoot();};
window.ulozVzkaz=()=>{const m=vzkazM,t=(m.text||'').trim();
  if(m.i<0){showToast('Vyber dítě');return;}
  if(!t){showToast('Napiš vzkaz');return;}
  vzkazyFor(m.i).unshift({den:m.den,text:t,kdo:ja().n,cas:'dnes '+TEDCAS});
  const c=data[m.i];vzkazM=null;renderModalRoot();render();
  showToast(`Odesláno. Rodiče ${kratke(c)} ho uvidí na ${denLbl(m.den)}.`);};

