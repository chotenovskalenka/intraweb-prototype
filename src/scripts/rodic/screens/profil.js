/* SCREEN: RODIC_PROFIL – údaje o dítěti, zdraví, dokumenty a záznamy z rozhovorů.
   Desktop: dva sloupce (sloupcový tok, karty jsou různě vysoké).
   Data v PROFIL / CISELNIK / SOUHLASY (data.js). Rodič si Základní údaje a Zdraví a strava
   spravuje sám – tlačítko Upravit → overlay renderProfEdit. Kontakt na rodiče (telefon, e-mail)
   se čte z ACCOUNT (data.js) a edituje se jen v Nastavení účtu (modals.js renderUcet).
   Doporučení, hodnocení a záznamy z konzultací jsou jen ke čtení a jen to, co průvodci sdíleli (P1).
   Fotky prací a vlastní poznámky rodiče vypuštěny (dřív nefunkční prvky). */
function renderProfil(){
  const c=cur(), p=PROFIL[c.n], rezim=CODES[c.base][0];
  const row=(k,v)=>`<div class="mrow"><span class="mk2">${k}</span><span class="mv">${v}</span></div>`, re=(k,v)=>row(k,escTa(v));   // re = text, který píše rodič
  let h=`<div class="doch"><div class="page-cols">`;

  h+=`<div class="tile"><div class="ch">Základní údaje</div>
    ${row('Jméno',c.n)}${row('Příjmení',c.sur)}${row('Narození',p.narozeni)}${row('Rodné číslo',p.rc)}${re('Bydliště',p.adresa)}
    ${re('Jazyky doma',p.jazyky)}${row('Pojišťovna',p.pojistovna)}${row('Spádová MŠ',p.spadova)}
    ${row('Režim',rezim)}${re('Sourozenci',p.sourozenci)}</div>`;

  h+=`<div class="tile"><div class="ch">Rodiče</div>
    ${row('Matka',escTa(ACCOUNT.telMatka)+'<br>'+escTa(ACCOUNT.emailMatka))}${row('Otec',escTa(ACCOUNT.telOtec)+'<br>'+escTa(ACCOUNT.emailOtec))}
    <div class="note2">Telefon i e-mail spravujete v Nastavení účtu.</div></div>`;

  h+=`<div class="tile"><div class="ch">Zdraví a strava</div>
    ${row('Alergie',profAlergie(p))}${re('Léky',profAno(p.leky,p.lekyText))}${re('Brýle',profAno(p.bryle,p.bryleText))}
    ${row('Strava',p.strava)}${re('Dieta',p.dieta)}${re('Usínání',p.usinani)}</div>`;

  h+=`<div class="tile"><div class="ch">Co ${c.ak} baví a jak reaguje</div>
    <div class="rozhov"><div class="rd">Co ${c.ak} baví</div>${escTa(p.bavi)}</div>
    <div class="rozhov"><div class="rd">Když nesouhlasí</div>${escTa(p.nesouhlas)}</div></div>`;


  h+=`<div class="tile"><div class="ch">Dokumenty a souhlasy</div>
    ${SOUHLASY.map((d,i)=>`<button class="doc doc-dl" onclick="downloadDoc(${i})"><span>${d.t}</span><span class="pdf">${d.f} ↓</span></button>`).join('')}</div>`;

  /* P1: rodič vidí jen to, co mu průvodci vědomě nasdíleli (v průvodcovské appce zóna
     „Vidí rodiče"). Depistáž a pozorování jsou pracovní diagnostika týmu – dřív tu byly
     a respondentka z týmu je označila za dokument, který rodičům nepatří. */
  h+=`<div class="tile"><div class="ch">Hodnocení od průvodců</div>
    <button class="doc doc-dl" onclick="downloadDepistaz('Čtvrtletní hodnocení')"><span>Čtvrtletní hodnocení <span class="dt2">1/2026</span></span><span class="pdf">PDF ↓</span></button></div>`;

  h+=`<div class="tile"><div class="ch">Z rozhovorů s rodiči</div>
    <div class="rozhov"><div class="rd">Doporučení od průvodců – na doma</div>
      ${p.doporuceni.map(d=>`<div class="rec"><span class="recdot"></span>${d}</div>`).join('')}</div>
    <div class="rozhov"><div class="rd">Jarní konzultace (16. 4. 2026)</div>Velký pokrok v jemné motorice, baví ho práce se dřevem. Na doma: trénovat samostatné oblékání.</div>
    <div class="rozhov"><div class="rd">Podzimní konzultace (13. 11. 2025)</div>Adaptace v pořádku, dítě se těší. Doma řeší usínání.</div></div>`;

  h+=`</div><div class="note2">Základní údaje, kontakty a zdraví si spravujete sami – držte je prosím aktuální. Hodnocení a záznamy z konzultací vkládají průvodci – vidíte to, co s vámi sdílejí. Demo hodnoty.</div>`;
  return h+`</div>`;
}

/* --- Stahování dokumentů (demo) --- helpery downloadBlob/makePDF/dlName jsou ve shared.js.
   PDF = validní minimální PDF, DOCX = textový stub s příponou .docx. */
window.downloadDoc=i=>{
  const d=SOUHLASY[i], c=cur(), title=`${d.t} – ${c.n} ${c.sur}`;
  if(d.f==='PDF')downloadBlob(dlName(d.t)+'.pdf',makePDF(title),'application/pdf');
  else downloadBlob(dlName(d.t)+'.docx',`${title}\n\nDemo dokument – ${SKOLA.plny}.`,'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
  showToast('Stahuji '+d.t+' ✓');
};
window.downloadDepistaz=t=>{const c=cur();downloadBlob(dlName(t)+'.pdf',makePDF(`${t} – ${c.n} ${c.sur}`),'application/pdf');showToast('Stahuji '+t+' ✓');};

/* --- Editace profilu (rodič spravuje své údaje) --- overlay řízený stavem pfEdit --- */
function renderProfEdit(){
  const c=cur(), d=pfEdit;
  const inp=(f,ph)=>`<input class="pf-in" value="${esc(d[f])}" placeholder="${ph||''}" oninput="pfSet('${f}',this.value)">`;
  const sel=(f,opts)=>`<select class="pf-in" onchange="pfSet('${f}',this.value);render()">${opts.map(o=>`<option${o===d[f]?' selected':''}>${o}</option>`).join('')}</select>`;
  let h=`<div class="pf-head"><button class="back" onclick="profCancel()">← Zpět</button><div class="dh-id">${avatar(c,38)}<h1 class="dh-t">Upravit údaje</h1></div><div class="dh-sub">${c.n}. Držte prosím informace aktuální.</div></div>`;

  h+=`<div class="tile"><div class="ch">Základní údaje</div>
    <label class="pf-row"><span class="pf-lbl">Bydliště</span>${inp('adresa','ulice, PSČ, obec')}</label>
    <label class="pf-row"><span class="pf-lbl">Jazyky doma</span>${sel('jazyky',CISELNIK.jazyk)}</label>
    <label class="pf-row"><span class="pf-lbl">Pojišťovna</span>${sel('pojistovna',CISELNIK.pojistovna)}</label>
    <label class="pf-row"><span class="pf-lbl">Sourozenci</span>${inp('sourozenci','jméno (rok)')}</label></div>`;

  const alergieVolne=CISELNIK.alergie.filter(a=>!d.alergie.includes(a));
  h+=`<div class="tile"><div class="ch">Zdraví a strava</div>
    <label class="pf-row"><span class="pf-lbl">Alergie</span>
      <select class="pf-in" onchange="pfAddAlergie(this.value)"${alergieVolne.length?'':' disabled'}>
        <option value="">${alergieVolne.length?'+ Přidat alergii…':'vše přidáno'}</option>
        ${alergieVolne.map(a=>`<option value="${esc(a)}">${a}</option>`).join('')}
      </select></label>
    ${d.alergie.length?`<div class="pf-tags">${d.alergie.map(a=>`<button class="pf-tag" onclick="pfDelAlergie('${a}')">${a} ✕</button>`).join('')}</div>`:`<div class="pf-none">Žádné alergie</div>`}
    <label class="pf-check"><input type="checkbox" ${d.leky?'checked':''} onchange="pfCheck('leky',this.checked)"> Užívá léky</label>
    ${d.leky?`<label class="pf-row pf-sub"><span class="pf-lbl">Jaké</span>${inp('lekyText','název, dávkování')}</label>`:''}
    <label class="pf-check"><input type="checkbox" ${d.bryle?'checked':''} onchange="pfCheck('bryle',this.checked)"> Nosí brýle</label>
    ${d.bryle?`<label class="pf-row pf-sub"><span class="pf-lbl">Poznámka</span>${inp('bryleText','např. na blízko')}</label>`:''}
    <label class="pf-row"><span class="pf-lbl">Strava</span>${sel('strava',CISELNIK.strava)}</label>
    <label class="pf-row"><span class="pf-lbl">Dieta</span>${inp('dieta','bez omezení / …')}</label>
    <label class="pf-row"><span class="pf-lbl">Usínání</span>${inp('usinani','jak dítě usíná')}</label></div>`;

  h+=`<div class="tile"><div class="ch">Co ${c.ak} baví a jak reaguje</div>
    <div class="pf-lbl" style="margin-bottom:var(--space-xs)">Co ${c.ak} baví</div>
    <textarea class="note" oninput="pfSet('bavi',this.value)">${escTa(d.bavi)}</textarea>
    <div class="pf-lbl" style="margin:var(--space-md-tight) 0 var(--space-xs)">Když nesouhlasí</div>
    <textarea class="note" oninput="pfSet('nesouhlas',this.value)">${escTa(d.nesouhlas)}</textarea></div>`;

  h+=`<div class="mbtns"><button class="btn-ghost" onclick="profCancel()">Zrušit</button><button class="btn-primary" onclick="profSave()">Uložit</button></div>`;
  return h;
}
window.openProfEdit=()=>{
  const p=PROFIL[cur().n];
  pfEdit={adresa:p.adresa,jazyky:p.jazyky,pojistovna:p.pojistovna,sourozenci:p.sourozenci,
    alergie:p.alergie.slice(),leky:p.leky,lekyText:p.lekyText,bryle:p.bryle,bryleText:p.bryleText,
    strava:p.strava,dieta:p.dieta,usinani:p.usinani,bavi:p.bavi,nesouhlas:p.nesouhlas};
  overlay={type:'profedit'};render();
};
window.pfSet=(f,v)=>{pfEdit[f]=v;};                 // text/textarea/select – bez re-renderu (drží focus)
window.pfCheck=(f,v)=>{pfEdit[f]=v;render();};      // checkbox – re-render kvůli detailu
window.pfAddAlergie=a=>{if(a&&!pfEdit.alergie.includes(a))pfEdit.alergie.push(a);render();};
window.pfDelAlergie=a=>{const i=pfEdit.alergie.indexOf(a);if(i>=0)pfEdit.alergie.splice(i,1);render();};
window.profCancel=()=>{pfEdit=null;overlay=null;render();};
window.profSave=()=>{
  const p=PROFIL[cur().n], d=pfEdit;
  if(d.leky&&!d.lekyText.trim()){showToast('Doplňte, jaké léky dítě užívá');return;}
  p.adresa=d.adresa;p.jazyky=d.jazyky;p.pojistovna=d.pojistovna;p.sourozenci=d.sourozenci;
  p.alergie=d.alergie.slice();p.leky=d.leky;p.lekyText=d.leky?d.lekyText:'';p.bryle=d.bryle;p.bryleText=d.bryle?d.bryleText:'';
  p.strava=d.strava;p.dieta=d.dieta;p.usinani=d.usinani;p.bavi=d.bavi;p.nesouhlas=d.nesouhlas;
  pfEdit=null;overlay=null;showToast('Údaje uloženy ✓');render();
};
