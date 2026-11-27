/* SCREEN: RODIC_JIDELNICEK – jídelníček od dneška dál, po týdnech (JIDELNICEK v shared.js).
   Stejné čtení jako u průvodců (designérka 28. 10. 2026, rodiče 27. 11. 2026): minulost nikoho
   nezajímá, dnešek je i na přehledu. Desktop: tabulka den × chod; mobil: den jako blok.
   Listování týdny zrušeno – rodič jídelníček neupravuje. */
function jidDnyOdDneska(){
  const out=[];
  for(let d=TODAY;d<=30;d++){
    const t=jidelnicekTyden(d,6); if(!t)continue;      // víkend nebo mimo dodané týdny
    out.push({d,m:t.m,dow:d-t.od,t,den:t.dny[d-t.od]});
  }
  return out;
}
const jidKdyLbl=d=>d===TODAY?'dnes':d===TODAY+1?'zítra':'';
function jidChodHTML(it){
  return `<div class="jid-chod"><div class="jid-k">${it[0]}</div><div class="jid-v">${it[1]||'–'}</div>`
    +(it[2]?`<div class="jid-algs"><span class="alerg">Alergeny ${it[2]}</span></div>`:'')+`</div>`;
}
function renderJidelnicek(){
  const dny=jidDnyOdDneska();
  let h=`<div class="doch jid">`;
  if(!dny.length)h+=`<div class="empty">Na další dny zatím jídelníček není.</div>`;
  const tydny=[];dny.forEach(x=>{if(!tydny.length||tydny[tydny.length-1].t!==x.t)tydny.push({t:x.t,dny:[]});tydny[tydny.length-1].dny.push(x);});
  const datum=x=>{const k=jidKdyLbl(x.d);return `<span class="jid-td">${DOW[x.dow]} ${x.d}. ${x.m}.</span>${k?`<span class="bdg ${x.d===TODAY?'st-ok':'st-muted'}">${k}</span>`:''}`;};
  const bunka=it=>jidChodHTML(it).replace(/<div class="jid-k">.*?<\/div>/,'');
  h+=tydny.map((w,wi)=>{
    const chody=w.dny[0].den.map(it=>it[0]);
    let t=`<div class="tile jid-tw"><div class="ch">${wi?`Týden ${jidTydenLabel(w.t)}`:'Tento týden'}</div>`;
    t+=`<table class="jid-mx"><thead><tr><th scope="col"><span class="vh">Den</span></th>${chody.map(c=>`<th scope="col">${c}</th>`).join('')}</tr></thead><tbody>`
      +w.dny.map(x=>`<tr class="${x.d===TODAY?'dnes':''}"><th scope="row">${datum(x)}</th>${x.den.map(it=>`<td>${bunka(it)}</td>`).join('')}</tr>`).join('')
      +`</tbody></table>`;
    t+=`<div class="jid-ml">`+w.dny.map(x=>`<div class="jid-md${x.d===TODAY?' dnes':''}"><div class="jid-mdh">${datum(x)}</div>${x.den.map(jidChodHTML).join('')}</div>`).join('')+`</div>`;
    return t+`</div>`;
  }).join('');
  h+=`<div class="tile"><div class="ch">Stravné</div><div class="np"><span>Dopolední svačina</span><b>20 Kč</b></div><div class="np"><span>Oběd</span><b>80 Kč</b></div><div class="np"><span>Odpolední svačina</span><b>15 Kč</b></div>`
    +alergenyLegenda(dny.map(x=>x.den).flat())+`</div>`;
  h+=`<div class="note2">Jídelníček dodává Mamafood. Alergeny jsou uvedené čísly dle přílohy vyhlášky. Při omluvě do 20:00 předchozího dne se stravné nepočítá.</div>`;
  return h+`</div>`;
}
