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
const kc=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
window.goNahradyMinus=()=>{nhSkolka='vse';nhJenMinus=true;nhJenBez=false;nhOpen=null;go('nahrady');};
