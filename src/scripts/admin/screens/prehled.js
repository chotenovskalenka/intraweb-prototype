/* SCREEN: ADMIN_PREHLED – co vyžaduje akci tento týden (draft-admin 4.1).
   BRIEF chce na dashboardu kapacity, platby, upozornění, náhrady, úkoly, porady a chybějící
   data. Výzkum dává jiné kritérium: dashboard ukazuje, co je potřeba udělat, ne všechno, co
   existuje. Proto: dnes ve školkách i s obsazeností (Terčin dohled) · platby k řešení ·
   výkyvy náhrad · chybějící data. Provozní úkoly (ve výzkumu je nikdo nezmínil) a poslední
   porady (mají vlastní sekci) z přehledu vypadly.
   Kostra jako u průvodců a rodičů (27. 12. 2026): nahoře panel, sloupec = školka, pod ním karty k řešení. */
const vaPata=(lab,onclick)=>`<button class="cardlink" onclick="${onclick}">${lab}<span class="cl-sip" aria-hidden="true">→</span></button>`;
// vysvětlivka u ikonky: ukáže se po najetí, na dotyk i z klávesnice (Esc ji zavře)
const vaTip=(id,text)=>`<span class="va-tip"><button type="button" aria-label="Co znamená nevyřešeno" aria-describedby="tip-${id}" onkeydown="if(event.key==='Escape')this.blur()">i</button><span class="va-tip-t" role="tooltip" id="tip-${id}">${text}</span></span>`;
function renderPrehled(){
  if(vaSkolka)return renderDochSkolky();
  // (a) dnes ve školkách; nevyřešená absence je úkol pro vedoucí, obsazenost = místa ve školce
  let h=`<div class="va-panel">`;
  SKOLKY.forEach(s=>{const d=dochazkaDne(s.id,TODAYD),obs=obsazeno(s),full=obs>=s.kapacita;
    h+=`<div class="va-sk"><div class="ch">${skolkaZn(s.nazev)}</div>`
      +`<div class="va-num">${d.pritomno}<span>z ${obs} dětí dnes</span></div>`
      +`<div class="va-r">${d.omluveno} omluveno</div>`
      +`<div class="va-r">${d.nevyreseno?`<b class="ds-warn">${d.nevyreseno} nevyřešeno</b>${vaTip(s.id,'Dítě nepřišlo a nikdo ho neomluvil. Uzavírá to vedoucí průvodce jako omluveno bez náhrady.')}`:'vše vyřešeno'}</div>`
      +`<div class="va-r">${d.pruvodci} průvodci</div>`
      +`<div class="va-kap"><div class="cap-top"><span>Obsazená místa</span><b class="${full?'ds-warn':''}">${obs} z ${s.kapacita}${full?' (plno)':''}</b></div>`
      +`<div class="cap-bar"><span class="cap-fill skz-${s.id}" style="width:${Math.min(100,Math.round(obs/s.kapacita*100))}%"></span></div>`
      +(s.tridy.length>1?`<div class="cap-sub">${s.tridy.map(t=>`${t.n} ${t.obs} z ${t.kap}`).join(', ')}</div>`:'')+`</div>`+vaPata('Docházka dětí',`openVaSkolku('${s.id}')`)+`</div>`;});
  h+=`</div>`;

  h+=`<div class="va-karty">`;
  // (b) platby k řešení – jen po splatnosti a čekající na spárování (ne všechny neuhrazené)
  const kResi=platbyKResi().sort((a,b)=>b.poDnu-a.poDnu);
  const suma=kResi.reduce((s,p)=>s+(p.castka-(p.uhrazeno||0)),0);
  h+=`<div class="tile"><div class="ch">Platby k řešení</div><div class="dl-big">${kResi.length}<span>celkem ${kc(suma)} Kč</span></div>`;
  kResi.slice(0,4).forEach(p=>{const st=PLATBASTAVY[p.stav];
    h+=`<div class="va-row"><div><b>${p.dite}</b><small>${skolkaZn(p.skolka)}</small><small>${p.obdobi}</small></div>`
      +`<div class="va-pr"><b>${kc(p.castka-(p.uhrazeno||0))} Kč</b><span class="bdg ${st.cls}">${st.lab}</span></div></div>`;});
  h+=vaPata('Všechny platby k řešení','goPlatbyKResi()')+`</div>`;

  // (c) náhrady – výkyvy: zápory a čerpání výrazně nad průměrem (Evička si toho všímá
  // „ve druhém nebo třetím měsíci" – appka to má vidět hned)
  const z=c=>pripsanoPlatne(c)-c.cerpanoH;
  const minus=NAHRADY_DETI.filter(c=>z(c)<0).sort((a,b)=>z(a)-z(b));
  const prum=NAHRADY_DETI.reduce((s,c)=>s+c.cerpanoH,0)/NAHRADY_DETI.length;
  const nad=NAHRADY_DETI.filter(c=>c.cerpanoH>2*prum&&z(c)>=0);
  const kCerp=NAHRADY_DETI.reduce((s,c)=>s+Math.max(0,z(c)),0);
  h+=`<div class="tile"><div class="ch">Výkyvy v náhradách</div><div class="dl-big nh-minus">${minus.length}<span>dětí v záporu</span></div>`
    +minus.slice(0,3).map(c=>`<div class="va-row"><div><b>${c.n} ${c.sur}</b><small>${skolkaZn(c.skN)}</small></div><b class="nh-minus">${fmtHod(z(c))} h</b></div>`).join('')
    +(nad.length?`<div class="va-row"><span>Čerpá víc než dvojnásobek průměru</span><b>${nad.length} ${nad.length===1?'dítě':nad.length<5?'děti':'dětí'}</b></div>`:'')
    +`<div class="va-row"><span>Nevyčerpáno, propadne 30.&nbsp;6.</span><b>${fmtHod(kCerp)} h</b></div>`
    +vaPata('Děti v záporu','goNahradyMinus()')+`</div>`;

  // (d) chybějící data se odvozují z matriky (počty po školkách a polích); ostatní upozornění ze seedu
  const chyb=[];SKOLKY.forEach(s=>MATRIKA_POLE.forEach(([k,l])=>{const n=NAHRADY_DETI.filter(c=>c.skolka===s.id&&matrikaChybi(c).includes(l)).length;
    if(n)chyb.push({typ:'data',text:`U ${n} ${n===1?'dítěte':'dětí'} chybí ${l}`,skolka:s.nazev});}));
  h+=`<div class="tile"><div class="ch">Chybějící data a upozornění</div>`;
  [...chyb,...UPOZORNENI.filter(u=>u.typ!=='data')].forEach(u=>{
    h+=`<div class="va-row"><div><span class="${u.typ==='system'?'va-ok':''}">${u.typ==='system'?'✓ ':''}${u.text.replace('3. 6. 04:00','3.&nbsp;6. 4:00')}</span>${u.skolka?`<small>${skolkaZn(u.skolka)}</small>`:''}</div></div>`;
  });
  h+=vaPata('Doplnit v matrice',"mtNekompl=true;go('deti')")+`</div></div>`;
  return h;
}
/* ── Detail docházky jedné školky (designérka 27. 12. 2026: „co když se bude chtít podívat na detail").
   Jen čtení – docházku zapisuje a nevyřešené uzavírá vedoucí průvodce. Kdo chybí, je nahoře. */
let vaSkolka=null, vaDen=TODAYD;
window.openVaSkolku=id=>{vaSkolka=id;vaDen=TODAYD;render();window.scrollTo(0,0);};
window.closeVaSkolku=()=>{vaSkolka=null;render();window.scrollTo(0,0);};
window.vaStepDen=x=>{vaDen=Math.max(1,Math.min(TODAYD,vaDen+x));render();};
// dítě se otevře v matrice a šipka zpět vrátí sem
window.vaDite=id=>{const sk=vaSkolka,d=vaDen;go('deti');mtOpen=id;mtZpet=()=>{go('prehled');vaSkolka=sk;vaDen=d;render();};render();window.scrollTo(0,0);};
const vaHlavicka=()=>`<div class="dnav"><button onclick="vaStepDen(-1)" ${vaDen<=1?'disabled':''} aria-label="Předchozí den">‹</button><span>${DOW[wd(vaDen)]} ${vaDen}. 6. 2026</span>`
  +`<button onclick="vaStepDen(1)" ${vaDen>=TODAYD?'disabled':''} aria-label="Další den">›</button></div>`;
function renderDochSkolky(){
  const s=SKOLKY.find(x=>x.id===vaSkolka), d=dochazkaDne(s.id,vaDen), tridy=s.tridy.length>1;
  const k=(l,n,t,cls='')=>`<div class="tile nh-k"><div class="nh-l">${l}</div><div class="nh-n ${cls}">${n}</div><div class="nh-s">${t}</div></div>`;
  let h=`<button class="back" onclick="closeVaSkolku()">← Zpět na přehled</button><div class="nh-sum">`
    +k('Ve školce',d.pritomno,`z ${d.deti.length} dětí`)+k('Omluveno',d.omluveno,d.omluveno?'důvod je u dítěte':'nikdo')
    +k('Nevyřešeno',d.nevyreseno,d.nevyreseno?'uzavírá vedoucí průvodce':'vše vyřešeno',d.nevyreseno?'ds-warn':'')
    +k('Průvodci',d.pruvodci,d.jmena.join(', ')||'ve službě')+`</div>`;
  const stav=x=>x.stav==='ok'?'<span class="bdg ok">ve školce</span>':x.stav==='om'?'<span class="bdg wait">omluveno</span>':'<span class="bdg part">nevyřešeno</span>';
  const pozn=x=>x.stav==='om'?`${x.duvod.replace(/^./,z=>z.toUpperCase())}<small>${x.kdy}${x.vcas?'':', bez náhrady'}</small>`:x.stav==='ne'?'Nepřišlo, nikdo neomluvil':'';
  h+=`<div class="dtab-wrap"><table class="dtab"><thead><tr>${['Dítě',...(tridy?['Třída']:[]),'Docházka','Do kdy','Stav','Důvod a kdo omluvil'].map(x=>`<th><span>${x}</span></th>`).join('')}</tr></thead><tbody>`
    +d.deti.map(x=>`<tr onclick="vaDite('${x.c.id}')" ${KLAV}><td class="nm">${x.c.n} ${x.c.sur}</td>${tridy?`<td>${x.c.trida}</td>`:''}<td>${REZIM_LAB[dochKod(x.c,vaDen)]}</td><td>${x.stav==='ok'?dochDo(x.c,vaDen):'<span class="dt-no">–</span>'}</td><td>${stav(x)}</td><td>${pozn(x)||'<span class="dt-no">–</span>'}</td></tr>`).join('')+`</tbody></table></div>`;
  h+=`<div class="nh-cards">`+d.deti.map(x=>`<button class="acard" onclick="vaDite('${x.c.id}')"><span style="flex:1"><span class="aname">${x.c.n} ${x.c.sur}</span><div class="ameta">${x.stav==='om'?`${x.duvod.replace(/^./,z=>z.toUpperCase())} (${x.kdy}${x.vcas?'':', bez náhrady'})`:x.stav==='ne'?'Nepřišlo, nikdo neomluvil':`${REZIM_LAB[dochKod(x.c,vaDen)]}, do ${dochDo(x.c,vaDen)}${tridy?`, ${x.c.trida}`:''}`}</div></span>${stav(x)}</button>`).join('')+`</div>`;
  return h+`<div class="note2">Docházku zapisují průvodci ve své aplikaci, tady je jen ke čtení. „Bez náhrady" znamená omluvu až po 20:00 předchozího dne. Celodenní docházka je jen v úterý, ostatní dny jsou tyto děti zapsané jako odpolední.</div>`;
}
const kc=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
window.goNahradyMinus=()=>{nhSkolka='vse';nhJenMinus=true;nhJenBez=false;nhOpen=null;go('nahrady');};
