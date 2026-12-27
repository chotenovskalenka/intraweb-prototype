/* ÚČTY – ukázka přihlášení a střídání rolí (designérka 27. 12. 2026). Jeden člověk = jeden účet, rolí může mít víc.
   Kdo je přihlášený, nese v prototypu odkaz (?ucet=), nic se neukládá. Lidé i kontakty jsou smyšlení.
   role: [klíč, název, školka (null = ta, ve které se přihlásil), upřesnění]. Kouzlo lesa má účty zvlášť, s MaHaJa se nepotkají. */
const UCTY={
  katerina:{jmeno:'Kateřina Dvořáková',tel:'774512908',mail:'k.dvorakova@email.cz',role:[
    ['rodic','Rodič','vhaaji','Eliška a Matěj'],['hospodarka','Kulturní fond','vhaaji',''],['vedeni','Vedení','spolecna','']]},
  jan:{jmeno:'Jan Dvořák',tel:'603847221',mail:'j.dvorak@email.cz',role:[['rodic','Rodič','vhaaji','Eliška a Matěj']]},
  alice:{jmeno:'Alice Borová',tel:'731200400',mail:'a.borova@email.cz',sit:'kouzlo',role:[
    ['vedeni','Vedení','kouzlo',''],['rodic','Rodič','kouzlo','Eliška a Matěj']]},
};
// od nejvyšší funkce: do první z nich se člověk přihlásí, na ostatní se přepne v menu (designérka 27. 12. 2026)
const ROLE_PORADI=['vedeni','vedouci','hospodarka','pruvodce','kuchyn','rodic'];
Object.values(UCTY).forEach(u=>u.role.sort((a,b)=>ROLE_PORADI.indexOf(a[0])-ROLE_PORADI.indexOf(b[0])));
const UCET_ID=SKOLKA_URL.get('ucet'), UCET=UCTY[UCET_ID]||null;
// v dist/ se soubory jmenují prototyp_*.html, v src/ bez předpony
const appSoubor=n=>(/prototyp_[^/]*$/.test(location.pathname)?'prototyp_':'')+n+'.html';
const skolkaDotaz=id=>id==='spolecna'?'':'skolka='+id;
const urlPrihlaseni=(...x)=>appSoubor('prihlaseni')+'?'+[skolkaDotaz(SKOLA.id==='kouzlo'?'kouzlo':SKOLA.id),...x].filter(Boolean).join('&');
function urlRole(id,[klic,,skolka]){
  const app=klic==='rodic'?'rodic':klic==='vedeni'?'admin':'pruvodce';
  return appSoubor(app)+'?'+[app==='pruvodce'?'role='+klic:'',skolkaDotaz(skolka),'ucet='+id].filter(Boolean).join('&');
}
// role, ve které člověk zrovna je (v menu se nabízejí jen ty ostatní)
const roleTed=document.querySelector('.admin')?'vedeni':/pruvodce\.html$/.test(location.pathname)?SKOLKA_URL.get('role'):'rodic';
// po přihlášení krátce řekne, kde člověk je a že má i jiné role; po obnovení stránky už ne
if(UCET&&SKOLKA_URL.has('nove')){
  const r=UCET.role.find(x=>x[0]===roleTed);SKOLKA_URL.delete('nove');history.replaceState(null,'','?'+SKOLKA_URL);
  if(r&&UCET.role.length>1)setTimeout(()=>showToast(`Přihlášení: ${r[1]}. Další role jsou v menu.`),300);
}
window.odhlasit=()=>{location.href=urlPrihlaseni();};
/* pata menu ve všech appkách: ostatní role přihlášeného člověka rovnou na jedno klepnutí (designérka 27. 12. 2026) a odhlášení.
   Školka u role se píše jen tehdy, když je jiná než ta, kterou má člověk otevřenou. */
const uctyRole=cls=>{
  const dalsi=UCET?UCET.role.filter(r=>r[0]!==roleTed):[];if(!dalsi.length)return '';
  return `<div class="role-pr" role="group" aria-labelledby="rolePr"><span class="role-l" id="rolePr">Přepnout na</span>`+dalsi.map(r=>
    `<a class="${cls}" href="${esc(urlRole(UCET_ID,r))}"><span class="ic">⇄</span><span>${r[1]}${r[2]===SKOLA.id?'':`<small>${r[2]==='spolecna'?'všechny školky':SKOLY[r[2]].nazev}</small>`}</span></a>`).join('')+`</div>`;};
const uctyPata=cls=>uctyRole(cls)
  +`<button class="${cls}" onclick="odhlasit()"><span class="ic">⏻</span>Odhlásit se</button>`;
