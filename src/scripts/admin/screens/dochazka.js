/* SCREEN: ADMIN_DOCHAZKA – docházka dětí po dnech, všechny školky nebo jedna (designérka 27. 12. 2026: má být i v menu).
   Z přehledu se otevírá rovnou s vybranou školkou. Jen čtení – docházku zapisuje a nevyřešené uzavírá
   vedoucí průvodce. Kdo chybí, je nahoře. */
let dsSkolka='vse', dsDen=TODAYD;
const dsReset=()=>{dsSkolka='vse';dsDen=TODAYD;};
window.openVaSkolku=id=>{go('dochazka');dsSkolka=id;render();window.scrollTo(0,0);};
window.setDsSkolka=id=>{dsSkolka=id;render();};
window.dsStepDen=x=>{dsDen=Math.max(1,Math.min(TODAYD,dsDen+x));render();};
// dítě se otevře v matrice a šipka zpět vrátí sem
window.dsDite=id=>{const sk=dsSkolka,d=dsDen;go('deti');mtOpen=id;mtZpet=()=>{go('dochazka');dsSkolka=sk;dsDen=d;render();};render();window.scrollTo(0,0);};
const dsHlavicka=()=>`<div class="dnav"><button onclick="dsStepDen(-1)" ${dsDen<=1?'disabled':''} aria-label="Předchozí den">‹</button><span>${DOW[wd(dsDen)]} ${dsDen}. 6. 2026</span>`
  +`<button onclick="dsStepDen(1)" ${dsDen>=TODAYD?'disabled':''} aria-label="Další den">›</button></div>`;
function renderDochazkaA(){
  const sks=SKOLKY.filter(s=>dsSkolka==='vse'||s.id===dsSkolka), vic=sks.length>1, tridy=!vic&&sks[0].tridy.length>1;
  const dny=sks.map(s=>({s,d:dochazkaDne(s.id,dsDen)})), sum=f=>dny.reduce((n,x)=>n+x.d[f],0);
  const poradi={ne:0,om:1,ok:2};
  const deti=dny.flatMap(({s,d})=>d.deti.map(x=>({...x,sk:s.nazev}))).sort((a,b)=>poradi[a.stav]-poradi[b.stav]);
  const k=(l,n,t,cls='')=>`<div class="tile nh-k"><div class="nh-l">${l}</div><div class="nh-n ${cls}">${n}</div><div class="nh-s">${t}</div></div>`;
  const om=sum('omluveno'), ne=sum('nevyreseno');
  let h=`<div class="filters">`+[['vse','Všechny školky'],...SKOLKY.map(s=>[s.id,s.nazev])].map(([id,l])=>
    `<button class="${dsSkolka===id?'on':''}" aria-pressed="${dsSkolka===id}" onclick="setDsSkolka('${id}')">${id==='vse'?l:skolkaZn(l)}</button>`).join('')+`</div><div class="nh-sum">`
    +k('Ve školce',sum('pritomno'),`z ${deti.length} dětí`)+k('Omluveno',om,om?'důvod je u dítěte':'nikdo')
    +k('Nevyřešeno',ne,ne?'uzavírá vedoucí průvodce':'vše vyřešeno',ne?'ds-warn':'')
    +k('Průvodci',sum('pruvodci'),vic?'ve službě':dny[0].d.jmena.join(', ')||'ve službě')+`</div>`;
  const stav=x=>x.stav==='ok'?'<span class="bdg ok">ve školce</span>':x.stav==='om'?'<span class="bdg wait">omluveno</span>':'<span class="bdg part">nevyřešeno</span>';
  const velke=t=>t.replace(/^./,z=>z.toUpperCase());
  const pozn=x=>x.stav==='om'?`${velke(x.duvod)}<small>${x.kdy}${x.vcas?'':', bez náhrady'}</small>`:x.stav==='ne'?'Nepřišlo, nikdo neomluvil':'';
  h+=`<div class="dtab-wrap"><table class="dtab"><thead><tr>${['Dítě',...(vic?['Školka']:tridy?['Třída']:[]),'Docházka','Do kdy','Stav','Důvod a kdo omluvil'].map(x=>`<th><span>${x}</span></th>`).join('')}</tr></thead><tbody>`
    +deti.map(x=>`<tr onclick="dsDite('${x.c.id}')" ${KLAV}><td class="nm">${x.c.n} ${x.c.sur}</td>${vic?`<td>${skolkaZn(x.sk)}</td>`:tridy?`<td>${x.c.trida}</td>`:''}<td>${REZIM_LAB[dochKod(x.c,dsDen)]}</td><td>${x.stav==='ok'?dochDo(x.c,dsDen):'<span class="dt-no">–</span>'}</td><td>${stav(x)}</td><td>${pozn(x)||'<span class="dt-no">–</span>'}</td></tr>`).join('')+`</tbody></table></div>`;
  h+=`<div class="nh-cards">`+deti.map(x=>`<button class="acard" onclick="dsDite('${x.c.id}')"><span style="flex:1"><span class="aname">${x.c.n} ${x.c.sur}</span><div class="ameta">${x.stav==='om'?`${velke(x.duvod)} (${x.kdy}${x.vcas?'':', bez náhrady'})`:x.stav==='ne'?'Nepřišlo, nikdo neomluvil':`${REZIM_LAB[dochKod(x.c,dsDen)]}, do ${dochDo(x.c,dsDen)}${tridy?`, ${x.c.trida}`:''}`}</div>${vic?`<div class="ameta">${skolkaZn(x.sk)}</div>`:''}</span>${stav(x)}</button>`).join('')+`</div>`;
  return h+`<div class="note2">Docházku zapisují průvodci ve své aplikaci, tady je jen ke čtení. „Bez náhrady" znamená omluvu až po 20:00 předchozího dne. Celodenní docházka je jen v úterý, ostatní dny jsou tyto děti zapsané jako odpolední.</div>`;
}
