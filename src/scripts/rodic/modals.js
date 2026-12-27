/* MODALS: RODIC – překryvné obrazovky (overlay) a jejich handlery.
   Kulturní fond už není overlay – vypisuje se rovnou na kartě v sekci Platby (viz platby.js). */
function renderAkceDetail(i){const a=akce[i];
  return `<button class="back" onclick="closeOverlay()">← Zpět</button><div class="pname">${a.title}</div><div class="pfull">${a.date}</div>
   <div class="tile"><div class="np"><span>Kdy</span><b>${a.time}</b></div><div class="np"><span>Kde</span><b>${a.place}</b></div></div>
   <div class="tile"><div class="tlab">Info</div><div class="tval">${a.note}</div></div>`;
}
window.openAkce=i=>{overlay={type:'akce',idx:i};render();};
window.closeOverlay=()=>{overlay=null;render();};

/* --- NASTAVENÍ ÚČTU (dole v menu) --- overlay řízený stavem ucetEdit.
   Telefon i e-mail jsou společné pro domácnost (ACCOUNT.telMatka/telOtec/emailMatka/emailOtec) –
   propisují se do profilu obou dětí (PROFIL.*.matka/otec je nedrží). Heslo je jen demo formulář,
   nic reálně neukládá/neověřuje. */
let ucetEdit=null;
function renderUcet(){
  const d=ucetEdit;
  const row=(lbl,f,type)=>`<label class="pf-row"><span class="pf-lbl">${lbl}</span><input class="pf-in" type="${type||'text'}" value="${esc(d[f])}" oninput="ucetSet('${f}',this.value)"></label>`;
  let h=`<div class="pf-head"><button class="back" onclick="ucetCancel()">← Zpět</button><h1 class="dh-t">Nastavení účtu</h1><div class="dh-sub">${ACCOUNT.jmeno}</div></div>`;

  h+=`<div class="tile"><div class="ch">Změna telefonu</div>
    ${row('Telefon – matka','telMatka','tel')}${row('Telefon – otec','telOtec','tel')}
    <div class="note2">Společné pro domácnost – projeví se v profilu obou dětí.</div>
    <button class="btn-primary" onclick="ucetSaveTel()">Uložit telefon</button></div>`;

  h+=`<div class="tile"><div class="ch">Změna e-mailu</div>
    ${row('E-mail – matka','emailMatka')}${row('E-mail – otec','emailOtec')}
    <div class="note2">Společné pro domácnost – projeví se v profilu obou dětí.</div>
    <button class="btn-primary" onclick="ucetSaveEmail()">Uložit e-mail</button></div>`;

  h+=`<div class="tile"><div class="ch">Změna hesla</div>
    ${row('Současné heslo','hesloSoucasne','password')}${row('Nové heslo','hesloNove','password')}${row('Heslo pro kontrolu','hesloKontrola','password')}
    <button class="btn-primary" style="margin-top:var(--space-md-tight)" onclick="ucetSaveHeslo()">Změnit heslo</button></div>`;
  return h;
}
window.openUcet=()=>{
  ucetEdit={telMatka:ACCOUNT.telMatka,telOtec:ACCOUNT.telOtec,
    emailMatka:ACCOUNT.emailMatka,emailOtec:ACCOUNT.emailOtec,
    hesloSoucasne:'',hesloNove:'',hesloKontrola:''};
  drawerOpen=false;overlay={type:'ucet'};render();
};
window.ucetSet=(f,v)=>{ucetEdit[f]=v;};
window.ucetCancel=()=>{ucetEdit=null;overlay=null;render();};
window.ucetSaveTel=()=>{
  const tel=[ucetEdit.telMatka,ucetEdit.telOtec].map(t=>t.trim()).filter(Boolean);
  if(!tel.length){showToast('Nechte prosím aspoň jedno telefonní číslo');return;}
  if(tel.some(t=>!/^\+?[\d ]+$/.test(t)||t.replace(/\D/g,'').length<9)){showToast('Zkontrolujte telefon, má mít aspoň 9 číslic');return;}
  ACCOUNT.telMatka=ucetEdit.telMatka;ACCOUNT.telOtec=ucetEdit.telOtec;
  showToast('Telefon uložen ✓');render();
};
window.ucetSaveEmail=()=>{
  if([ucetEdit.emailMatka,ucetEdit.emailOtec].some(m=>m.trim()&&!/^\S+@\S+\.\S+$/.test(m.trim()))){showToast('Zkontrolujte e-mail, chybí zavináč nebo tečka');return;}
  ACCOUNT.emailMatka=ucetEdit.emailMatka;ACCOUNT.emailOtec=ucetEdit.emailOtec;
  showToast('E-mail uložen ✓');render();
};
window.ucetSaveHeslo=()=>{
  if(!ucetEdit.hesloSoucasne||!ucetEdit.hesloNove||!ucetEdit.hesloKontrola){showToast('Vyplňte všechna pole');return;}
  if(ucetEdit.hesloNove!==ucetEdit.hesloKontrola){showToast('Nové heslo se neshoduje s kontrolou');return;}
  ucetEdit.hesloSoucasne='';ucetEdit.hesloNove='';ucetEdit.hesloKontrola='';
  showToast('Heslo změněno ✓');render();
};

/* --- OMLUVENKA (Flow 2) --- overlay řízený stavem omDraft */
let omDraft=null;
// už omluvené dny v rozsahu se přeskočí – jinak by se jim náhrada připsala podruhé
const omDays=()=>{const a=[];for(let d=omDraft.od;d<=omDraft.do;d++)if(!isWE(d)&&!jeAbs(cur().att[d]))a.push(d);return a;};
// kalendář „do kdy" – začátek je daný dnem, ze kterého rodič přišel
function omGrid(){
  let h=`<div class="dpcal">`;['P','Ú','S','Č','P','S','N'].forEach(x=>h+=`<div class="dph">${x}</div>`);
  for(let d=1;d<=30;d++){
    if(isWE(d)||d<omDraft.od){h+=`<div class="dpcell we">${d}</div>`;continue;}
    const sel=omDraft.do===d, rng=d>=omDraft.od&&d<=omDraft.do;
    h+=`<div class="dpcell${sel?' sel':rng?' rng':''}" onclick="omPick(${d})" ${KLAV} role="button">${d}</div>`;
  }
  return h+`</div>`;
}
const omDen=d=>`${DOWFULL[wd(d)]} ${d}. 6.`;
// náhrada, která vznikla omluvou konkrétního dne
const nahradaDne=(c,d)=>c.nahrady.find(n=>n.den===d&&n.omId);
// co se uložením stane s náhradami – jedna věta nad tlačítkem (okno dne i hromadné nastavení)
function omInfo(c,days,kod){
  if(!jeAbs(kod)){
    const zr=days.filter(d=>jeAbs(c.att[d])).map(d=>nahradaDne(c,d)).filter(n=>n&&n.h);
    return zr.length?`<div class="tile note-info"><div class="omdrow">${zr.length===1?'Omluva se zruší':'Omluvy se zruší'} a odečte se <b>${fmtHod(zr.reduce((s,n)=>s+n.h,0))} náhrad</b>.</div></div>`:'';
  }
  const nove=days.filter(d=>!jeAbs(c.att[d])), timely=nove.filter(beforeDeadline), late=nove.filter(d=>!beforeDeadline(d));
  if(!nove.length)return '';
  const hod=timely.reduce((s,d)=>s+hodinyNahrady(c,d),0);
  let h=`<div class="tile note-info">`;
  if(timely.length)h+=`<div class="omdrow ok">✓ Omlouváte včas (do 20:00 předchozího dne). ${jeBalik?'Den můžete <b>nahradit z bonusových hodin</b>.':`Připíše se <b>${fmtHod(hod)} náhrad</b>.`}</div>`;
  if(late.length)h+=`<div class="omdrow bad">⚠ Na omluvu na ${late.map(d=>d+'. 6.').join(', ')} už je pozdě (šlo to do 20:00 předchozího dne). Den bude <b>neomluvený</b> a <b>${jeBalik?'nejde nahradit':'náhrada nevznikne'}</b>. Důvod uvidí průvodci.</div>`;
  return h+`</div>`;
}
const omDeadline=()=>omInfo(cur(),jeAbs(omDraft.kod)?omDays():[omDraft.od],omDraft.kod);
/* Docházka a omluva – JEDNO okno pro budoucí den, ať rodič přijde z přehledu, nebo z kalendáře
   v Docházce (designérka 27. 12. 2026). Otevře se nad tím, kde rodič právě je, a po uložení je
   nový stav rovnou vidět pod ním. Den se znovu nevybírá; více dní je volitelné rozbalení. */
function renderOmluvenka(){
  const c=cur(), {od,kod,vic}=omDraft;
  let h=`<div class="modal-scrim" onclick="if(event.target===this)closeOmluvenka()"><div class="modal modal-wide">`;
  h+=`<h3>Docházka a omluva</h3><div class="abs-sub">${c.n}, ${omDen(od)}${omDraft.do>od?` – ${omDen(omDraft.do)}`:''}</div>`;
  h+=`<div class="choices">`+[['D','Dopolední'],['O','Odpolední'],['C','Celodenní'],absKod(od)==='OM'?['OM','Omluvit']:['NE','Nepřijde']].map(([k,l])=>
    `<button class="${kod===k?'on':''}${jeAbs(k)?' abs':''}" aria-pressed="${kod===k}" onclick="omKod('${k}')">${l}</button>`).join('')+`</div>`;
  if(jeAbs(kod))h+=renderOmluvaPole(vic);
  h+=omDeadline();
  h+=`<div class="mbtns"><button class="btn-ghost" onclick="closeOmluvenka()">Zrušit</button><button class="btn-primary" onclick="omSubmit()">Uložit</button></div>`;
  return h+`</div></div>`;
}
function renderOmluvaPole(vic){
  let h=`<button class="om-vic" onclick="omVic()" aria-expanded="${vic}">${vic?'Jen jeden den':absKod(omDraft.od)==='OM'?'Omluvit i další dny':'Nepřijde i další dny'}</button>`;
  if(vic)h+=`<div class="notelab">Do kdy (včetně)</div>${omGrid()}`;
  // povinný výběr z číselníku (DUVODY); bez předvolby, ať se neodešle „Nemoc" omylem
  h+=`<div class="notelab">Důvod absence</div>${duvodSelect(omDraft.duvod,'omReason(this.value)')}`;
  h+=`<div class="notelab">Podrobnosti – nepovinné</div>`;
  return h+`<textarea class="note" placeholder="Co mají průvodci vědět" oninput="omNote(this.value)">${escTa(omDraft.pozn)}</textarea>`;
}
/* kod = co má být předvybrané; bez něj platí současná docházka dne */
window.openDen=(d,kod)=>{const c=cur(), om=jeAbs(c.att[d])?omluvenkaProDen(c,d):null;
  omDraft={od:d,do:d,kod:kod||code(c,d),duvod:c.duvody[d]||(om?om.duvod:''),pozn:c.notes[d]||'',vic:false};
  omModal=true;render();};
window.openOmluvenka=d=>openDen(d,absKod(d));
window.omKod=k=>{omDraft.kod=k;if(!jeAbs(k)){omDraft.vic=false;omDraft.do=omDraft.od;}render();};
window.closeOmluvenka=()=>{omModal=false;render();};
window.omPick=d=>{omDraft.do=Math.max(d,omDraft.od);render();};
window.omVic=()=>{omDraft.vic=!omDraft.vic;if(!omDraft.vic)omDraft.do=omDraft.od;render();};
window.omReason=k=>{omDraft.duvod=k;render();};
window.omNote=v=>{omDraft.pozn=v;};
/* Den přestal být omluvený: zmizí jeho náhrada a omluvenka se zkrátí, případně rozdělí,
   aby její rozsah dál říkal pravdu. Bez zbylých dní je zrušená. */
function zrusOmluvuDne(c,d){
  const n=nahradaDne(c,d); delete c.duvody[d]; delete c.notes[d]; if(!n)return;
  c.nahrady=c.nahrady.filter(x=>x!==n);
  const om=c.omluvenky.find(o=>o.id===n.omId); if(!om)return;
  const zbyle=c.nahrady.filter(x=>x.omId===om.id&&x.den).sort((a,b)=>a.den-b.den);
  if(!zbyle.length){om.stav='zrusena';om.nahradaIds=[];return;}
  const casti=[zbyle.filter(x=>x.den<d),zbyle.filter(x=>x.den>d)].filter(a=>a.length);
  const nastav=(o,a)=>{o.od=a[0].den;o.do=a[a.length-1].den;o.nahradaIds=a.map(x=>x.id);a.forEach(x=>x.omId=o.id);return o;};
  nastav(om,casti[0]);
  if(casti[1])c.omluvenky.splice(c.omluvenky.indexOf(om),0,nastav({...om,id:uid()},casti[1]));
}
/* Zapíše omluvenku na souvislé dny (dosud neomluvené) včetně náhrad; vrací připsané hodiny.
   Jediné místo, kde omluva vzniká – volá ho okno dne i hromadné nastavení v Docházce. */
function zapisOmluvu(c,days,duvod,pozn){
  const timely=days.filter(beforeDeadline), late=days.filter(d=>!beforeDeadline(d));
  // zítra už po termínu, další dny ještě včas: dva záznamy, aby každý říkal pravdu
  if(timely.length&&late.length){zapisOmluvu(c,late,duvod,pozn);return zapisOmluvu(c,timely,duvod,pozn);}
  const om={id:uid(),od:days[0],do:days[days.length-1],duvod,pozn,
    stav:beforeDeadline(days[0])?'vcas':'po-deadlinu',nahradaIds:[]};
  days.forEach(d=>{c.att[d]=absKod(d);c.duvody[d]=duvod;if(pozn)c.notes[d]=pozn;});
  timely.forEach(d=>{const n=nahFrom(juneDate(d),'dostupna',{den:d,omId:om.id,h:hodinyNahrady(c,d)});c.nahrady.push(n);om.nahradaIds.push(n.id);});
  late.forEach(d=>{const n=nahFrom(juneDate(d),'nevznikla',{den:d,omId:om.id,exp:'–',expT:Infinity,h:0});c.nahrady.push(n);om.nahradaIds.push(n.id);});
  c.omluvenky.unshift(om);
  return {vcas:timely.length,h:timely.reduce((s,d)=>s+hodinyNahrady(c,d),0)};
}
const omToast=({vcas,h})=>showToast(!vcas?'Absence nahlášena. Den je neomluvený.':jeBalik?'Omluvenka odeslána. Den můžete nahradit.':`Omluvenka odeslána. Připsáno ${fmtHod(h)} náhrad.`);
window.omSubmit=()=>{
  const c=cur(), {od,kod,duvod,pozn}=omDraft, byl=code(c,od);
  if(!jeAbs(kod)){
    if(kod!==byl){if(jeAbs(byl))zrusOmluvuDne(c,od);c.att[od]=kod;}
    omModal=false;render();if(kod!==byl)showToast('Docházka uložena');
    return;
  }
  if(!duvod){showToast('Vyberte důvod absence');return;}
  const days=omDays();
  // den už omluvený je: jen se doplní důvod a poznámka, náhrada zůstává
  if(jeAbs(byl)){
    c.duvody[od]=duvod;c.notes[od]=pozn;
    const om=omluvenkaProDen(c,od); if(om&&om.od===om.do){om.duvod=duvod;om.pozn=pozn;}
    if(!days.length){omModal=false;render();showToast('Omluvenka uložena');return;}
  }
  const pripsano=zapisOmluvu(c,days,duvod,pozn);
  omModal=false;render();omToast(pripsano);
};
window.omCancel=id=>{
  const c=cur(), om=c.omluvenky.find(o=>o.id===id); if(!om)return;
  om.stav='zrusena';
  // jen dny, které založila tahle omluvenka; den z jiné omluvenky uvnitř rozsahu zůstává
  const jeji=c.nahrady.filter(n=>(om.nahradaIds||[]).includes(n.id)&&n.den).map(n=>n.den);
  for(let d=om.od;d<=om.do;d++){if(jeAbs(c.att[d])&&(!jeji.length||jeji.includes(d))){delete c.att[d];delete c.duvody[d];delete c.notes[d];}}
  c.nahrady=c.nahrady.filter(n=>!(om.nahradaIds||[]).includes(n.id));
  render();showToast('Omluvenka zrušena. '+(jeBalik?'':'Její hodiny náhrad jsou odečtené.'));
};

/* --- Modal: Nahlásit dnešní absenci (po 20:00 předchozího dne → neomluveno s důvodem) --- */
let absModal=null;
const PO830='Program už začal (8:30) – dnešní absenci zapíše vedoucí průvodce. Zavolejte prosím do školky.';
window.openAbsDnes=()=>{
  if(jeAbs(cur().att[TODAY])){showToast('Dnešní absence už je nahlášená');return;}
  if(poZacatkuProgramu()){showToast(PO830);return;}
  absModal={obed:null,duvod:'',pozn:''};render();};
window.absObed=v=>{absModal.obed=v;render();};
window.absDuvod=v=>{absModal.duvod=v;render();};
window.absPozn=v=>{absModal.pozn=v;};
window.absClose=()=>{absModal=null;render();};
window.absSubmit=()=>{
  const c=cur();
  if(!absModal.duvod){showToast('Vyberte důvod absence');return;}
  if(absModal.obed===null){showToast('Vyberte, zda si oběd vyzvednete');return;}
  c.att[TODAY]='NE'; c.duvody[TODAY]=absModal.duvod; if(absModal.pozn)c.notes[TODAY]=absModal.pozn;
  c.obed=c.obed||{}; c.obed[TODAY]=absModal.obed;
  const om={id:uid(),od:TODAY,do:TODAY,duvod:absModal.duvod,pozn:absModal.pozn,stav:'po-deadlinu',nahradaIds:[]};
  const n=nahFrom(juneDate(TODAY),'nevznikla',{den:TODAY,omId:om.id,exp:'–',expT:Infinity,h:0});
  c.nahrady.push(n); om.nahradaIds.push(n.id); c.omluvenky.unshift(om);
  absModal=null; showToast('Absence nahlášena. Den je neomluvený.'); render();
};
function renderAbsModal(){
  const c=cur(), menu=jidelnicekDen(TODAY)||[];
  const obedy=menu.filter(it=>/pol|hlavn/i.test(it[0]));
  let h=`<div class="modal-scrim" onclick="absClose()"><div class="modal" onclick="event.stopPropagation()">`;
  h+=`<h3>Nahlásit dnešní absenci</h3><div class="abs-sub">${c.n}, středa 3. 6.</div>`;
  h+=`<div class="abs-warn">⚠ Omluvit šlo do včerejších 20:00. Den bude <b>neomluvený</b> a <b>${jeBalik?'nejde nahradit':'náhrada za něj nevznikne'}</b>. Důvod uvidí průvodci.</div>`;
  h+=`<div class="notelab">Důvod absence</div>${duvodSelect(absModal.duvod,'absDuvod(this.value)')}`;
  h+=`<div class="notelab">Podrobnosti – nepovinné</div><textarea class="note" placeholder="Co mají průvodci vědět" oninput="absPozn(this.value)">${escTa(absModal.pozn)}</textarea>`;
  h+=`<div class="notelab">Vyzvednete si oběd?</div>`;
  h+=`<div class="abs-menu">`+obedy.map(it=>`<div class="mrow"><span class="mk2">${it[0]}</span><span class="mv">${it[1]}</span></div>`).join('')+`</div>`;
  h+=`<div class="choices"><button class="${absModal.obed===true?'on':''}" onclick="absObed(true)">Ano, vyzvedneme</button><button class="${absModal.obed===false?'on':''}" onclick="absObed(false)">Ne</button></div>`;
  h+=`<div class="abs-hint">Nevyzvednutý oběd propadá.</div>`;
  h+=`<div class="mbtns"><button class="btn-ghost" onclick="absClose()">Zrušit</button><button class="omluvbtn danger" style="margin:0" onclick="absSubmit()">Nahlásit absenci</button></div>`;
  return h+`</div></div>`;
}

/* --- INFORMACE PRO PRŮVODCE --- modal, stejný vzorec jako omluvenka:
   otevře se nad tím, kde rodič právě je, a po odeslání je nový stav rovnou vidět pod ním.
   Na rozdíl od omluvenky tu není deadline – vzkaz na dnešek dává smysl i v 7:50 ráno. */
let zpDraft=null;
function renderZprava(){
  const c=cur(), p=zpPotrebuje(zpDraft.typ);
  let h=`<div class="modal-scrim" onclick="if(event.target===this)closeZprava()"><div class="modal modal-wide">`;
  h+=`<h3>Informace pro průvodce</h3><div class="abs-sub">${c.n}. Uvidí to průvodci, kteří jsou ten den ve školce, na svém přehledu.</div>`;
  h+=`<div class="notelab">Čeho se to týká</div><select class="pin" onchange="zpTyp(this.value)">`
    +`<option value=""${zpDraft.typ?'':' selected'}>Vyberte…</option>`
    +ZPRAVA_TYPY.map(([k,l])=>`<option value="${k}"${zpDraft.typ===k?' selected':''}>${l}</option>`).join('')+`</select>`;
  /* Navazující pole se objeví teprve po výběru – prázdný formulář se šesti poli
     nutí rodiče přečíst všechno, než pochopí, že polovina se ho netýká. */
  if(zpDraft.typ){
    if(p==='kdo')h+=`<div class="notelab">Kdo ${c.ak} vyzvedne</div><input class="pin" value="${esc(zpDraft.kdo)}" placeholder="jméno a vztah – např. babička Jana Nováková" oninput="zpSet('kdo',this.value)">`;
    if(p==='cas')h+=`<div class="notelab">V kolik hodin</div><input class="pin" type="time" value="${esc(zpDraft.cas)}" oninput="zpSet('cas',this.value)">`;
    h+=`<div class="notelab">Podrobnosti${p?' – nepovinné':''}</div>`;
    h+=`<textarea class="note" placeholder="Co mají průvodci vědět" oninput="zpSet('text',this.value)">${escTa(zpDraft.text)}</textarea>`;
    h+=`<div class="notelab">Na který den</div><input class="pin" type="date" value="${zpISO(zpDraft.den)}" min="${zpISO(NOW.d)}" max="${zpISO(30)}" onchange="zpDatum(this.value)">`;
  }
  h+=`<div class="mbtns"><button class="btn-ghost" onclick="closeZprava()">Zrušit</button><button class="btn-primary" onclick="zpSubmit()">Odeslat průvodcům</button></div>`;
  return h+`</div></div>`;
}
// Prototyp žije v červnu 2026 – převod den ↔ hodnota <input type="date">.
const zpISO=d=>`2026-06-${String(d).padStart(2,'0')}`;
window.openZprava=day=>{const d=(day>=NOW.d&&day<=30&&!isWE(day))?day:TODAY;
  zpDraft={den:d,typ:'',kdo:'',cas:'',text:''};zpModal=true;render();};
window.closeZprava=()=>{zpModal=false;render();};
/* Datum z nativního pickeru. Víkend jde v pickeru vybrat (zakázat konkrétní dny neumí),
   proto se odmítá tady – s vysvětlením, ne tichým přeskočením. */
window.zpDatum=v=>{const d=+String(v).slice(-2);
  if(!d||d<NOW.d||d>30){showToast('Vyberte den v červnu, ode dneška dál');render();return;}
  if(isWE(d)){showToast('O víkendu se do školky nechodí');render();return;}
  zpDraft.den=d;render();};
window.zpTyp=k=>{zpDraft.typ=k;render();};
/* Bez render() – překreslení by zničilo <input> a rodič by přišel o kurzor uprostřed psaní
   (týž důvod, proč hledání používá renderKeepFocus). */
window.zpSet=(f,v)=>{zpDraft[f]=v;};
window.zpSubmit=()=>{
  const c=cur(), p=zpPotrebuje(zpDraft.typ);
  if(!zpDraft.typ){showToast('Vyberte, čeho se to týká');return;}
  if(p==='kdo'&&!zpDraft.kdo.trim()){showToast('Doplňte, kdo dítě vyzvedne');return;}
  if(p==='cas'&&!zpDraft.cas.trim()){showToast('Doplňte čas');return;}
  if(!p&&!zpDraft.text.trim()){showToast('Napište, co mají průvodci vědět');return;}
  c.zpravy.unshift({id:uid(),den:zpDraft.den,typ:zpDraft.typ,kdo:zpDraft.kdo.trim(),
    cas:zpDraft.cas.trim(),text:zpDraft.text.trim(),odeslano:zpDraft.den===TODAY?'dnes':`${zpDraft.den}. 6.`});
  // ať je nový vzkaz vidět bez hledání – dashboard přepneme na den, kterého se týká
  if(section==='prehled')dashDay=zpDraft.den;
  zpModal=false;render();
  showToast('Informace odeslána průvodcům');
};
window.zpSmazat=id=>{const c=cur();c.zpravy=c.zpravy.filter(z=>z.id!==id);render();showToast('Informace stažena');};
