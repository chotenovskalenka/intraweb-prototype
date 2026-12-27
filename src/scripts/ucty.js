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
const UCET_ID=SKOLKA_URL.get('ucet'), UCET=UCTY[UCET_ID]||null;
// v dist/ se soubory jmenují prototyp_*.html, v src/ bez předpony
const appSoubor=n=>(/prototyp_[^/]*$/.test(location.pathname)?'prototyp_':'')+n+'.html';
const skolkaDotaz=id=>id==='spolecna'?'':'skolka='+id;
const urlPrihlaseni=(...x)=>appSoubor('prihlaseni')+'?'+[skolkaDotaz(SKOLA.id==='kouzlo'?'kouzlo':SKOLA.id),...x].filter(Boolean).join('&');
function urlRole(id,[klic,,skolka]){
  const app=klic==='rodic'?'rodic':klic==='vedeni'?'admin':'pruvodce';
  return appSoubor(app)+'?'+[app==='pruvodce'?'role='+klic:'',skolkaDotaz(skolka),'ucet='+id].filter(Boolean).join('&');
}
window.odhlasit=()=>{location.href=urlPrihlaseni();};
window.prepnoutRoli=()=>{location.href=urlPrihlaseni('ucet='+UCET_ID);};
/* pata menu ve všech appkách: přepnutí role (jen kdo jich má víc) a odhlášení */
const uctyPata=cls=>(UCET&&UCET.role.length>1?`<button class="${cls}" onclick="prepnoutRoli()"><span class="ic">⇄</span>Přepnout roli</button>`:'')
  +`<button class="${cls}" onclick="odhlasit()"><span class="ic">⏻</span>Odhlásit se</button>`;
