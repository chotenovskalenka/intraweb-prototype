/* Děti z Vhaaji – jediný zdroj jmen, docházky, narození, předškoláků, alergií a rodičů.
   Čte ho průvodcovská appka (data.js) i vedení (admin/data.js), ať se nerozejdou: dřív mělo
   vedení ve Vhaaji jiné děti a jiný počet alergiků než průvodci (27. 12. 2026).
   Ostatní školky mají jen smyšlený seed ve vedení. Jména i kontakty jsou smyšlené. */
const raw=[
  ['Meda','Nováková','odpolední',true],['Tonička','Procházková','celodenní',true],['Kuba','Svoboda','celodenní',false],
  ['Eliška','Dvořáková','odpolední',true],['Matěj','Černý','celodenní',true],['Róza','Veselá','dopolední',false],
  ['Áda','Horáková','celodenní',true],['Vojta','Němec','celodenní',false],['Mína','Marková','celodenní',true],
  ['Bára','Pospíšilová','celodenní',true],['Šimon','Král','celodenní',false],['Lukáš','Jelínek','celodenní',true],
  ['Anežka','Kučerová','celodenní',true],['Tobiáš','Veselý','celodenní',false],['Klárka','Fialová','odpolední',true],
  ['Vilém','Růžička','dopolední',false],['Stela','Doležalová','celodenní',true],['Jonáš','Sedláček','celodenní',false],
  ['Mia','Pokorná','celodenní',true],['Kryštof','Zeman','celodenní',false],['Linda','Kolářová','dopolední',false],
  ['Oskar','Urban','celodenní',true],['Zuzka','Malá','celodenní',true],['Edita','Bláhová','celodenní',false],
  ['Damián','Tichý','dopolední',false],
];
/* [předškolák, alergie]. Alergie na mléko má pět dětí – ve školce je to nejčastější alergen
   a zároveň to drží obrazovku Jídelníček u reálného nejhoršího případu: mléčná svačina se
   týká pětice, ne jednotlivce. Eliška zůstává bez alergie, ať sedí s rodičovským seedem. */
const meta=[[false,''],[true,''],[false,'lepek'],[false,''],[true,''],[false,'mléko'],[true,''],[false,'mléko, vejce'],
  [false,''],[true,'mléko'],[false,''],[false,''],[false,''],[false,''],[true,'arašídy'],[false,''],[true,'mléko'],[false,''],
  [false,''],[false,''],[false,'celer'],[true,''],[false,'mléko'],[false,''],[false,'']];
const DETI_VHAAJI=raw.map(([n,sur,plan,spi],i)=>({n,sur,plan,spi,predskolak:meta[i][0],alergie:meta[i][1],
  nar:n==='Eliška'?'14. 3. 2021':`${((i*7)%27)+1}. ${((i*5)%12)+1}. ${meta[i][0]?2020:2021}`}));   // Eliška sedí s rodičovskou appkou
/* Příjmení rodičů: dítě má jen svůj tvar, druhý se dohledá v tabulce (jinak vznikal „Petr Dvořáková"). */
const PRIJMENI=[['Novák','Nováková'],['Procházka','Procházková'],['Svoboda','Svobodová'],['Dvořák','Dvořáková'],['Černý','Černá'],['Veselý','Veselá'],
  ['Horák','Horáková'],['Němec','Němcová'],['Marek','Marková'],['Pospíšil','Pospíšilová'],['Král','Králová'],['Jelínek','Jelínková'],['Kučera','Kučerová'],
  ['Fiala','Fialová'],['Růžička','Růžičková'],['Doležal','Doležalová'],['Sedláček','Sedláčková'],['Pokorný','Pokorná'],['Zeman','Zemanová'],['Kolář','Kolářová'],
  ['Urban','Urbanová'],['Malý','Malá'],['Bláha','Bláhová'],['Tichý','Tichá']];
const telRodice=(pred,klic)=>`+420 ${pred} ${100+avHash(klic)%900} ${100+avHash(klic+pred)%900}`;
function parentsFor(c){
  if(c.n==='Eliška'&&c.sur==='Dvořáková')return [   // stejné jako účet v rodičovské appce
    {role:'Matka',name:'Kateřina Dvořáková',phone:'+420 774 512 908',email:'k.dvorakova@email.cz'},
    {role:'Otec',name:'Jan Dvořák',phone:'+420 603 847 221',email:'j.dvorak@email.cz'}];
  const [otec,matka]=PRIJMENI.find(p=>p.includes(c.sur))||[c.sur,c.sur];const base=c.n.normalize('NFD').replace(/[^a-zA-Z]/g,'').toLowerCase();return [
  {role:'Matka',name:'Jana '+matka,phone:telRodice('605',c.n),email:base+'.matka@email.cz'},
  {role:'Otec',name:'Petr '+otec,phone:telRodice('606',c.sur),email:base+'.otec@email.cz'},
];}
