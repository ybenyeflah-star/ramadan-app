/* Mon Ramadan — © 2026. Droits réservés sur les éléments originaux. Voir LICENSE. */
/* Application PWA locale, sans serveur. */
'use strict';
const KEY='mon_ramadan_local_v1';
const TOTAL=604;
const ICONS={
 'calendar-heart':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/><path d="M12 18s-4-2.2-4-4.1c0-1.6 2-2.5 4-.6 2-1.9 4-1 4 .6 0 1.9-4 4.1-4 4.1z"/>',
 'prayer':'<path d="M12 8.5c-1-1.4-3.3-1.6-4.3 0-1.6 2.7 2.8 5.6 4.3 6.4 1.5-.8 5.9-3.7 4.3-6.4-1-1.6-3.3-1.4-4.3 0z"/><path d="M2 14c2.8 0 4 3 6.2 4H12m10-4c-2.8 0-4 3-6.2 4H12M6 17l3 4h6l3-4"/>',
 'history':'<path d="M3 12a9 9 0 1 0 2.8-6.5L3 8M3 3v5h5"/><path d="M12 7v5l4 2"/>',
 'minus':'<path d="M5 12h14"/>',
 'calendar-check':'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18m-12 5 2 2 4-4"/>',
 'rotate-left':'<path d="M3 11a9 9 0 1 1 3 7M3 5v6h6"/>',
 house:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',
 moon:'<path d="M20.5 15.5A8.7 8.7 0 0 1 8.5 3.5 8.8 8.8 0 1 0 20.5 15.5z"/>',
 'moon-star':'<path d="M20.4 15.1A8.5 8.5 0 0 1 8.9 3.6a8.8 8.8 0 1 0 11.5 11.5z"/><path d="m17 2 .6 2 2 .6-2 .6-.6 2-.6-2-2-.6 2-.6z"/>',
 book:'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z"/><path d="M12 6v14"/>',
 'book-open':'<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1z"/><path d="M12 6v14"/>',
 calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18M8 14h3M14 14h3M8 17h3"/>',
 hands:'<path d="M4 17V8c0-1 .6-1.5 1.5-1.5S7 7 7 8V4c0-2 2-2 2 0v3-4c0-2 2-2 2 0v5-3c0-2 2-2 2 0v7c0 5-2 7-5 9"/><path d="M20 17V8c0-1-.6-1.5-1.5-1.5S17 7 17 8V4c0-2-2-2-2 0v6c0 2-1 3-2 4"/>',
 target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
 check:'<path d="m4 12 5 5L20 6"/>',
 'check-circle':'<circle cx="12" cy="12" r="9"/><path d="m7 12 3 3 6-7"/>',
 chevron:'<path d="m9 18 6-6-6-6"/>', back:'<path d="m15 18-6-6 6-6"/>', down:'<path d="m6 9 6 6 6-6"/>',
 plus:'<path d="M12 5v14M5 12h14"/>', trash:'<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m5 4v7m4-7v7"/>', edit:'<path d="m4 17 0 3 3 0L20 7l-3-3L4 17zM15 6l3 3"/>',
 search:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>', settings:'<path d="M9.7 4.3 10.3 2h3.4l.6 2.3 1.8.8 2.1-1.2 2.4 2.4-1.2 2.1.8 1.8 2.3.6v3.4l-2.3.6-.8 1.8 1.2 2.1-2.4 2.4-2.1-1.2-1.8.8-.6 2.3h-3.4l-.6-2.3-1.8-.8-2.1 1.2-2.4-2.4 1.2-2.1-.8-1.8L2 13.7v-3.4l2.3-.6.8-1.8-1.2-2.1 2.4-2.4 2.1 1.2z"/><circle cx="12" cy="12" r="3.2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l4 2"/>', 'shield':'<path d="m12 2 9 4v6c0 5-3.5 8.5-9 10-5.5-1.5-9-5-9-10V6z"/><path d="m8 12 3 3 5-6"/>',
 clipboard:'<rect x="5" y="5" width="14" height="17" rx="2"/><path d="M9 5V3h6v2M8 11h8m-8 4h8"/>',
 'book-marked':'<path d="M6 3h14v18H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM3 18a3 3 0 0 1 3-3h14"/><path d="M10 3v8l3-2 3 2V3"/>',
 'hand-heart':'<path d="M12 21s-7-4.4-9-8.5C1 8.5 6 5 9 8l3 3 3-3c3-3 8 .5 6 4.5S12 21 12 21z"/>',
 'file-text':'<path d="M6 2h9l5 5v15H6zM15 2v5h5M9 12h8M9 16h8"/>',
 'download':'<path d="M12 3v13m-5-5 5 5 5-5M4 19v2h16v-2"/>',
 'upload':'<path d="M12 21V8m-5 5 5-5 5 5M4 5V3h16v2"/>',
 'more':'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
 menu:'<path d="M4 6h16M4 12h16M4 18h16"/>', close:'<path d="M5 5l14 14M19 5 5 19"/>',
 'sunset':'<path d="M2 18h20M4 21h16M12 3v3m-7 2 2 2m10-2-2 2M5 18a7 7 0 0 1 14 0M2 12h3m14 0h3"/>',
 'headphones':'<path d="M3 14v-3a9 9 0 0 1 18 0v3M3 14v5a2 2 0 0 0 2 2h3v-9H5a2 2 0 0 0-2 2m18 0v5a2 2 0 0 1-2 2h-3v-9h3a2 2 0 0 1 2 2"/>', 'heart':'<path d="M12 21S2 15.5 2 8.8C2 4.5 7 3 10 6l2 2 2-2c3-3 8-1.5 8 2.8C22 15.5 12 21 12 21z"/>',
 'pause':'<path d="M8 5v14M16 5v14"/>', 'refresh':'<path d="M20 7V3l-4 4M20 7a9 9 0 0 0-16 2m0 8v4l4-4M4 17a9 9 0 0 0 16-2"/>',
 'alert':'<path d="m12 2 10 19H2zM12 9v5m0 3v.5"/>', 'arrow':'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 'external':'<path d="M14 3h7v7m0-7-10 10"/><path d="M19 13v7H4V5h7"/>', 'sparkles':'<path d="m12 2 2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5z"/>'
};
const icon=(name,cls='')=>`<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]||ICONS.book}</svg>`;
const escapeHTML=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const clamp=(x,a,b)=>Math.min(b,Math.max(a,Number(x)||a));
const pad=n=>String(n).padStart(2,'0');
const todayISO=()=>{const n=new Date();return `${n.getFullYear()}-${pad(n.getMonth()+1)}-${pad(n.getDate())}`;};
function elapsedDays(first,now){let a=new Date(first+'T12:00:00'),b=new Date(now+'T12:00:00');return Math.round((b-a)/86400000);}
const RECOMMENDED_APPS=[
 {name:'Quran',sub:'Lire le Coran',url:'https://quran.com/fr/apps',symbol:'book-open'},
 {name:'Douaas quotidiens',sub:'Invocations du quotidien',url:'https://apps.apple.com/fr/app/invocations-quotidiennes/id1473200391',symbol:'hands'},
 {name:'Quran Pro',sub:'Écouter les récitations',url:'https://apps.apple.com/fr/app/coran-pro-quran-muslim/id537070378',symbol:'headphones'},
 {name:'Al-Muqri’',sub:'Mémoriser par répétition',url:'https://fr.muqri.com/',symbol:'refresh'},
 {name:'MAWAQIT',sub:'Horaires de prière',url:'https://www.mawaqit.net/fr',symbol:'clock'}
];
function recommendedApps(){return `<section class="recommended-apps"><h2 class="section-title">Applications conseillées</h2><p class="small">Quelques outils utiles pour Ramadan · Liens officiels</p><div class="recommend-grid">${RECOMMENDED_APPS.map(a=>`<a class="recommend-card" href="${a.url}" target="_blank" rel="noopener noreferrer"><span class="recommend-icon">${icon(a.symbol)}</span><span class="recommend-copy"><b>${a.name}</b><small>${a.sub}</small></span>${icon('external','sm')}</a>`).join('')}</div></section>`;}
const PRE_FAJR_DHIKR={id:'dhikr-avant-fajr',name:'Avant Fajr · Astaghfirullāh wa atūbu ilayh',frequency:'daily',metric:'check',target:1};
const defaultGoals=[{id:'lecture',name:'Lire le Coran',frequency:'daily'},{id:'adhkar-matin',name:'Adhkâr du matin',frequency:'daily'},{id:'adhkar-soir',name:'Adhkâr du soir',frequency:'daily'},{id:'dhikr',name:'Faire du dhikr',frequency:'daily'},{id:'generosite',name:'Faire une bonne action',frequency:'daily'}];
const fresh=()=>({version:1,schemaVersion:2,preFajrDhikrAdded:true,ramadan:{start:'',days:30},fasting:{},makeups:{},quran:{startPage:1,targetPage:604,mode:'finish',juzCount:5,pagesGoal:120,fixedPages:20,lateMode:'redistribute',autoPause:true,paused:{},readings:[]},goals:defaultGoals.map(g=>({...g})),goalDone:{},backupDate:''});
const BACKUP_KEY=KEY+'_previous';
function isPlainObject(v){return v!==null&&typeof v==='object'&&!Array.isArray(v);}
const allowedFast=new Set(['fasted','period','makeup','excused']);
const allowedFreq=new Set(['daily','weekly','once']);
const safeDay=k=>Number.isInteger(Number(k))&&Number(k)>=1&&Number(k)<=366&&String(Number(k))===String(k);
const validISO=date=>{if(typeof date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(date))return false;const v=new Date(date+'T12:00:00');return !Number.isNaN(v.getTime())&&[v.getFullYear(),pad(v.getMonth()+1),pad(v.getDate())].join('-')===date;};
function validatedData(input){
 if(!isPlainObject(input)||input.version!==1||!isPlainObject(input.ramadan)||!isPlainObject(input.quran)||!isPlainObject(input.fasting)||!Array.isArray(input.goals)||!isPlainObject(input.goalDone)) throw Error('Format incomplet');
 const result=fresh(); result.ramadan.start=validISO(input.ramadan.start)?input.ramadan.start:'';
 result.ramadan.days=input.ramadan.days===29?29:30;
 for(const [k,v] of Object.entries(input.fasting)){if(!safeDay(k)||!allowedFast.has(v))throw Error('Jour de jeûne invalide');result.fasting[k]=v;}
 if(input.makeups!==undefined&&!isPlainObject(input.makeups))throw Error('Rattrapages invalides');
 result.makeups={};for(const [k,v] of Object.entries(input.makeups||{})){
  if(!safeDay(k)||!(result.fasting[k]==='period'||result.fasting[k]==='makeup')||!validISO(v))throw Error('Rattrapage invalide');result.makeups[k]=v;
 }
 const q=input.quran;
 const num=(x,min,max,name)=>{if(!Number.isInteger(x)||x<min||x>max)throw Error(name+' invalide');return x;};
 result.quran.startPage=num(q.startPage,1,604,'Départ');
 result.quran.targetPage=num(q.targetPage,result.quran.startPage,604,'Objectif');
 result.quran.mode=['finish','half','juz','pages','daily'].includes(q.mode)?q.mode:'finish';
 result.quran.juzCount=Number.isInteger(q.juzCount)&&q.juzCount>=1&&q.juzCount<=30?q.juzCount:5;
 result.quran.pagesGoal=Number.isInteger(q.pagesGoal)&&q.pagesGoal>=1&&q.pagesGoal<=604?q.pagesGoal:120;
 result.quran.fixedPages=Number.isInteger(q.fixedPages)&&q.fixedPages>=2&&q.fixedPages<=60?q.fixedPages:20;
 result.quran.lateMode=q.lateMode==='shift'?'shift':'redistribute';
 result.quran.autoPause=Boolean(q.autoPause);
 if(!isPlainObject(q.paused)||!Array.isArray(q.readings)||q.readings.length>365)throw Error('Historique invalide');
 result.quran.paused={};for(const [k,v] of Object.entries(q.paused)){if(!safeDay(k)||typeof v!=='boolean')throw Error('Pause invalide');if(v)result.quran.paused[k]=true;}
 let prior=result.quran.startPage-1,previousDay=0;
 result.quran.readings=q.readings.slice().sort((a,b)=>a.day-b.day).map(r=>{
  if(!isPlainObject(r))throw Error('Lecture invalide');
  const day=num(r.day,1,365,'Jour lecture');
  const start=num(r.start,1,604,'Première page');
  const end=num(r.end,start,result.quran.targetPage,'Dernière page');
  if(day<=previousDay||start!==prior+1)throw Error('Ordre des lectures incompatible');
  previousDay=day;prior=end;
  return {day,start,end};
 });
 if(input.goals.length>150)throw Error('Trop d’objectifs');
 result.goals=[];const usedIds=new Set();
 for(const g of input.goals){
  if(!isPlainObject(g)||typeof g.id!=='string'||g.id.length>120||!g.id||usedIds.has(g.id)||typeof g.name!=='string'||!g.name.trim()||g.name.length>90||!allowedFreq.has(g.frequency))throw Error('Objectif invalide');
  usedIds.add(g.id);
  let metric=g.metric==='count'?'count':'check';let target=metric==='count'?num(g.target,1,9999,'Quantité'):1;
  result.goals.push({id:g.id,name:g.name,frequency:g.frequency,metric,target});
 }
 result.goalDone={};
 for(const [id,entries] of Object.entries(input.goalDone)){
  if(!usedIds.has(id)||!isPlainObject(entries)||Object.keys(entries).length>420)throw Error('Historique d’objectif invalide');
  result.goalDone[id]={};for(const [key,value] of Object.entries(entries)){
   if(!/^(once|day-[1-9]\d{0,2}|week-[1-9]\d{0,2})$/.test(key)||!(typeof value==='boolean'||Number.isInteger(value)&&value>=0&&value<=9999))throw Error('Coche invalide');
   result.goalDone[id][key]=value;
  }
 }
 // Migration douce vers la V5.1 : l'objectif apparaît une fois sur les installations existantes.
 // Le marqueur empêche de le recréer si l'utilisatrice décide ensuite de le supprimer.
 result.preFajrDhikrAdded=true;
 // V5.3: ne plus proposer le dhikr avant Fajr comme objectif personnel.
 // Le dhikr reste disponible dans la rubrique Invocations.
 result.goals=result.goals.filter(g=>g.id!==PRE_FAJR_DHIKR.id);
 delete result.goalDone[PRE_FAJR_DHIKR.id];
 result.schemaVersion=2;
 return result;
}
let data;
try{data=validatedData(JSON.parse(localStorage.getItem(KEY)));}catch(e){try{data=validatedData(JSON.parse(localStorage.getItem(BACKUP_KEY)));}catch(_){data=fresh();}}
let backupWarning=false;
// Débuts des 30 juz dans le mushaf de Médine (604 pages).
// Les objectifs en juz suivent les vraies limites des juz, pas une approximation de 20 pages.
const JUZ_START=[1,22,42,62,82,102,122,142,162,182,202,222,242,262,282,302,322,342,362,382,402,422,442,462,482,502,522,542,562,582,605];
function goalEnd(q,mode=q.mode){
 if(mode==='finish'||mode==='daily')return TOTAL;
 if(mode==='half')return 301; // fin du 15e juz, début du 16e à la page 302
 if(mode==='juz')return JUZ_START[clamp(q.juzCount||1,1,30)]-1;
 if(mode==='pages')return Math.min(TOTAL,q.startPage+clamp(q.pagesGoal||100,1,TOTAL)-1);
 return q.targetPage;
}
function applyQuranPlan(mode,changes={}){
 const candidate={...data.quran,...changes,mode};
 const target=goalEnd(candidate,mode);
 const furthest=allRead();
 if(target<candidate.startPage){showToast('Cet objectif est antérieur à ta page de départ. Ajuste la page ou le nombre de juz.');return false;}
 if(target<furthest){showToast('Cet objectif est déjà dépassé par tes lectures enregistrées. Choisis un objectif plus grand.');return false;}
 Object.assign(data.quran,candidate,{targetPage:target});
 persist();render();return true;
}
function goalTypeName(q=data.quran){return ({finish:'Terminer le Coran',half:'Lire la moitié du Coran',juz:'Lire '+(q.juzCount||1)+' juz’',pages:'Lire '+(q.pagesGoal||100)+' pages',daily:'Lire '+q.fixedPages+' pages par jour'})[q.mode]||'Mon programme';}
data.quran.juzCount=clamp(data.quran.juzCount||5,1,30);data.quran.pagesGoal=clamp(data.quran.pagesGoal||120,1,604);
function persist(){try{
 const old=localStorage.getItem(KEY);const next=JSON.stringify(data);
 if(old&&old!==next)localStorage.setItem(BACKUP_KEY,old);
 localStorage.setItem(KEY,next);
 }catch(e){showToast('Sauvegarde impossible : exporte tes données si possible.');}}

let tab='home',sub='',modal=null,viewDay=null,ruleQuery='',activeRule='';
function currentDay(){if(viewDay!==null)return clamp(viewDay,1,365);if(!data.ramadan.start)return 1;return clamp(elapsedDays(data.ramadan.start,todayISO())+1,1,365);}
function realDayLabel(){if(!data.ramadan.start)return 'Mode préparation';const delta=elapsedDays(data.ramadan.start,todayISO())+1;return delta<1?'Ramadan à venir':delta>data.ramadan.days?'Ramadan terminé':`Jour ${delta} / ${data.ramadan.days}`;}
function fastStatus(day){return data.fasting[String(day)]||'unset';}
function pausedDay(day){return Boolean(data.quran.paused[String(day)])||(data.quran.autoPause&&fastStatus(day)==='period');}
function readBefore(day){return Math.max(data.quran.startPage-1,...(data.quran.readings||[]).filter(r=>r.day<day).map(r=>r.end));}
function allRead(){return Math.max(data.quran.startPage-1,...(data.quran.readings||[]).map(r=>r.end));}
function actualRamadanDay(){if(!data.ramadan.start)return 1;return Math.max(1,Math.min(365,elapsedDays(data.ramadan.start,todayISO())+1));}
function planQuota(q,remaining,available,missedBefore){
 const normal=Math.ceil((q.targetPage-q.startPage+1)/data.ramadan.days/2)*2;
 const base=q.mode==='daily'?q.fixedPages:normal;
 if(q.lateMode==='shift')return base;
 if(q.mode==='daily'&&!missedBefore)return base;
 return available>0?Math.max(q.mode==='daily'?base:2,Math.ceil(remaining/available/2)*2):base;
}
function quranTimeline(){
 const q=data.quran,maxDay=Math.min(365,Math.max(data.ramadan.days+65,actualRamadanDay()+12));
 const latest=actualRamadanDay();
 const indexed=Object.fromEntries((q.readings||[]).map(r=>[r.day,r]));
 const schedule=[];let progress=q.startPage-1,missedBefore=false;
 for(let day=1;day<=maxDay;day++){
  const rec=indexed[day];const paused=pausedDay(day);const remaining=Math.max(0,q.targetPage-progress);
  const available=Array.from({length:Math.max(0,data.ramadan.days-day+1)},(_,i)=>day+i).filter(i=>!pausedDay(i)).length;
  const historical=day<latest;
  const missed=historical&&!paused&&!rec&&remaining>0;
  const quota=planQuota(q,remaining,available,missedBefore);
  const start=Math.min(q.targetPage,progress+1);
  let end=remaining?Math.min(q.targetPage,progress+Math.max(1,quota)):q.targetPage;
  if(rec){end=rec.end;progress=rec.end;}
  else if(paused||missed) {end=remaining?start-1:q.targetPage; if(missed)missedBefore=true;}
  else if(remaining>0){progress=end;}
  schedule.push({day,start,end,record:rec||null,paused,missed,done:remaining<=0,remaining,daily:Math.max(0,end-start+1),activeDays:available,projected:!rec&&!paused&&!missed&&remaining>0});
 }
 return schedule;
}
function quranGoal(day){
 const d=Math.min(365,Math.max(1,day));const item=quranTimeline()[d-1];
 return item||{day:d,start:data.quran.targetPage,end:data.quran.targetPage,record:null,paused:false,missed:false,done:true,remaining:0,daily:0,activeDays:0,projected:false};
}
function lastReading(){return (data.quran.readings||[]).slice().sort((a,b)=>b.day-a.day)[0]||null;}
function makeupDue(){return Object.keys(data.fasting).filter(k=>Number(k)<=data.ramadan.days&&['period','makeup'].includes(data.fasting[k])).map(Number).sort((a,b)=>a-b);}
function makeupStats(){const due=makeupDue(),done=due.filter(n=>Boolean(data.makeups?.[n]));return {due,done,remaining:due.filter(n=>!data.makeups?.[n])};}
function countGoalValue(g,day){const v=(data.goalDone[g.id]||{})[goalKey(g,day)];return v===true?1:v===false||v==null?0:Number(v)||0;}
function safelyCurrentProgress(){return Math.min(data.quran.targetPage-data.quran.startPage+1,Math.max(0,allRead()-(data.quran.startPage-1)));}
function goalDate(day){if(!data.ramadan.start)return 'Jour '+day;const x=new Date(data.ramadan.start+'T12:00:00');x.setDate(x.getDate()+day-1);return x.toLocaleDateString('fr-FR',{day:'2-digit',month:'short',year:'numeric'});}

function setTab(t,s=''){tab=t;sub=s;modal=null;ruleQuery='';render();window.scrollTo({top:0,behavior:'instant'});}
function header(){
 const title=tab==='home'?'Mon Ramadan':tab==='fast'?(sub==='rules'?'Règles du jeûne':sub==='goals'?'Mes objectifs':sub==='makeups'?'Mes rattrapages':'Mon calendrier'):tab==='quran'?(sub==='signs'?'Signes de lecture':sub==='config'?'Mon objectif Coran':'Lecture du Coran'):tab==='duas'?'Invocations':sub==='goals'?'Mes objectifs':sub==='makeups'?'Rattrapages':sub==='q-history'?'Historique Coran':sub==='settings'?'Paramètres':sub==='about'?'À propos & droits d’auteur':sub==='apps'?'Applications':'Mon Ramadan';
 return `<header class="topline"><div class="header-left"><div class="brand-symbol">${icon('moon-star')}</div><div class="wordmark"><span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span><b>${title}</b></div></div><div class="top-tools"><span class="brand-mark" aria-label="Mon espace Ramadan">✦</span></div></header>`;
}
function bottomNav(){
 const active=(tab==='more'||tab==='fast'&&sub==='rules')?'more':tab;
 const items=[['home','Accueil','house'],['fast','Calendrier','calendar-check'],['quran','Coran','book-open'],['duas','Invocations','prayer'],['more','Plus','more']];
 return `<nav class="bottom-nav" aria-label="Navigation principale">${items.map(([t,label,ico])=>`<button type="button" class="nav-item ${active===t?'active':''}" data-action="go" data-tab="${t}" data-sub="" ${active===t?'aria-current="page"':''} aria-label="${label}"><span class="nav-icon">${icon(ico)}</span><span class="nav-label">${label}</span></button>`).join('')}</nav>`;
}
function heroSVG(){return `<svg class="mosque" viewBox="0 0 430 110" preserveAspectRatio="none" aria-hidden="true"><path fill="currentColor" d="M0 110V78l24-16 23 16v32h18V55c14-25 33-26 47 0v55h22V73l25-16 25 16v37h32V43l30-26 31 26v67h29V65l25-17 23 17v45h19V79l29-16 32 16v31Z"/><path d="M94 10v30M242 2v28M324 19v30" stroke="currentColor" stroke-width="3"/></svg>`;}
function lanternSVG(){return `<svg width="58" height="94" viewBox="0 0 58 94" fill="none" aria-hidden="true"><path d="M29 0v19M20 20h18l5 13-2 37-12 13-12-13-2-37zM20 34h18M18 70h22M29 25v51M22 40h14v22H22z" stroke="currentColor" stroke-width="2"/><path d="M29 84v8" stroke="currentColor" stroke-width="2"/></svg>`;}
function quicktile(iconName,title,t,s=''){return `<button class="shortcut" data-action="go" data-tab="${t}" data-sub="${s}">${icon(iconName)}<span>${title}</span></button>`;}
function progressBar(done,total){const pct=total?Math.max(0,Math.min(100,done/total*100)):0;return `<div class="progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(pct)}"><i style="width:${pct.toFixed(1)}%"></i></div>`;}
function goalProgress(day){const daily=data.goals.filter(g=>g.frequency==='daily');return [daily.filter(g=>isGoalDone(g,day)).length,daily.length];}
function renderHome(){const day=currentDay(),q=quranGoal(day),gp=goalProgress(day),fasted=Object.values(data.fasting).filter(x=>x==='fasted').length;
 const status=data.ramadan.start?realDayLabel():'Un Ramadan à préparer';
 return `<div class="tabcontent home-v4">
 <div class="hero hero-watercolor" role="img" aria-label="Aquarelle de Ramadan : croissant, lanterne, dattes et Coran"><div class="hero-lettering"><div class="hero-title">Ramadan</div><div class="hero-sub">Mon mois de spiritualité</div><div class="flourish">✦ ـــــ ✦</div></div></div>
 <div class="home-overview"><div class="home-overview-top"><div><span class="eyebrow">MON MOIS</span><div class="card-title">${escapeHTML(status)}</div><p class="small">${data.ramadan.start?`${fasted} jour${fasted!==1?'s':''} jeûné${fasted!==1?'s':''} enregistré${fasted!==1?'s':''}`:'Configure les dates une seule fois.'}</p></div><button class="home-overview-action" aria-label="Ouvrir mon calendrier" data-action="go" data-tab="fast">${icon('calendar')}</button></div>${progressBar(data.ramadan.start?Math.min(Math.max(0,day-1),data.ramadan.days):0,data.ramadan.days)}${!data.ramadan.start?`<button class="quiet-link" data-action="go" data-tab="more" data-sub="settings">Configurer les dates ${icon('chevron','sm')}</button>`:''}</div>
 <div class="home-section-head"><div><div class="eyebrow">LECTURE DU CORAN</div><h2 class="section-title">Mon objectif du jour</h2></div>${icon('book-open','lg gold')}</div>
 <div class="card home-reading-card"><div class="row between"><span class="small">Jour ${day} · ${escapeHTML(goalTypeName())}</span><span class="top-badge">604 pages</span></div><div class="q-highlight">${q.record?`${icon('check-circle','lg gold')}<div class="card-title mt8">Lecture enregistrée</div><div class="subtle">Jusqu'à la page ${q.record.end}</div>`:q.paused?`${icon('moon','lg gold')}<div class="card-title mt8">Lecture en pause</div><div class="subtle">Reprise page ${q.start}, sans saut.</div>`:q.done?`${icon('check-circle','lg gold')}<div class="card-title mt8">Objectif atteint !</div>`:`<div class="eyebrow">PAGES À LIRE</div><div class="q-highlight-pages"><span class="number">${q.start}</span> <span class="range">—</span> <span class="number">${q.end}</span></div><div class="subtle">${q.end-q.start+1} pages aujourd'hui</div>`}</div><div class="row between"><span class="small">${Math.max(0,allRead()-(data.quran.startPage-1))} pages lues</span><b class="accent">${Math.round(safelyCurrentProgress()/(data.quran.targetPage-data.quran.startPage+1)*100)} %</b></div>${progressBar(Math.max(0,allRead()-data.quran.startPage+1),data.quran.targetPage-data.quran.startPage+1)}<button class="button gold wide mt12" data-action="go" data-tab="quran">Ouvrir ma lecture ${icon('chevron','sm')}</button></div>

 </div>`;
}

const FAST_OPTIONS=[{id:'fasted',title:'Jeûné',desc:'Jour jeûné normalement',icon:'check-circle'},{id:'period',title:'Menstruations',desc:'Jour à rattraper ; lecture en pause si activée',icon:'moon'},{id:'makeup',title:'À rattraper',desc:'Jour manqué avec rattrapage à suivre',icon:'calendar'},{id:'excused',title:'Autre dispense',desc:'Cas à examiner selon les règles du cours',icon:'shield'},{id:'unset',title:'Effacer le statut',desc:'Revenir à une journée non renseignée',icon:'refresh'}];
function compactGoalItem(g,day){
 const title=escapeHTML(g.name),id=escapeHTML(g.id),value=countGoalValue(g,day);
 return `<div class="calendar-goal-item"><div class="calendar-goal-label ${isGoalDone(g,day)?'done':''}">${title}${g.metric==='count'?`<small>${value} / ${g.target}</small>`:''}</div>${g.metric==='count'?`<div class="count-control"><button type="button" data-action="goal-count" data-id="${id}" data-step="-1" aria-label="Diminuer ${title}">${icon('minus','sm')}</button><button type="button" data-action="goal-count" data-id="${id}" data-step="1" aria-label="Augmenter ${title}">${icon('plus','sm')}</button></div>`:`<input class="goalcheck" aria-label="${title}" type="checkbox" data-goalcheck="${id}" ${isGoalDone(g,day)?'checked':''}/>`}</div>`;
}
function renderFast(){
 const day=Math.min(currentDay(),data.ramadan.days),count=data.ramadan.days,fasted=Object.entries(data.fasting).filter(([k,v])=>Number(k)<=count&&v==='fasted').length,makeup=makeupStats();
 const daily=data.goals.filter(g=>g.frequency==='daily'),done=daily.filter(g=>isGoalDone(g,day)).length;
 return `<div class="tabcontent calendar-compact">
 <div class="sectionhead"><div class="eyebrow">Mon Ramadan</div><h1 class="heading">Mon calendrier</h1><div class="subtle">Mon jeûne et mes objectifs, au même endroit.</div></div>
 <section class="card calendar-main"><div class="row between"><div class="card-title">Ramadan · ${count} jours</div><button class="button outline small" data-action="go" data-tab="more" data-sub="settings">${icon('settings')} Dates</button></div>
 <div class="daygrid">${Array.from({length:count},(_,i)=>{const n=i+1,st=fastStatus(n),label=FAST_OPTIONS.find(x=>x.id===st)?.title||'Non renseigné';return `<button class="day ${st} ${n===day?'today':''}" aria-label="Jour ${n} : ${label}" data-action="fast-day" data-day="${n}">${n}${data.makeups?.[n]?'<span class="day-paid-dot" aria-label="Rattrapé">✓</span>':''}</button>`}).join('')}</div>
 <div class="legend"><span><i class="dot fasted"></i> Jeûné</span><span><i class="dot period"></i> Règles</span><span><i class="dot makeup"></i> À rattraper</span><span><i class="dot excused"></i> Dispense</span></div><p class="small calendar-tap-hint">Appuie sur un jour pour enregistrer son statut.</p></section>
 <div class="calendar-stats"><div><b>${fasted}</b><span>Jeûnés</span></div><div><b>${makeup.remaining.length}</b><span>À rattraper</span></div><div><b>${makeup.done.length}</b><span>Rattrapés</span></div></div>
 <section class="card calendar-goals"><div class="row between"><div><div class="eyebrow">AUJOURD'HUI · JOUR ${day}</div><h2 class="calendar-card-heading">Mes objectifs</h2></div><span class="top-badge">${done} / ${daily.length}</span></div>${progressBar(done,daily.length)}
 ${daily.slice(0,3).map(g=>compactGoalItem(g,day)).join('')||'<p class="small">Aucun objectif quotidien.</p>'}
 <button class="calendar-more-link" data-action="go" data-tab="fast" data-sub="goals">Tous mes objectifs (${data.goals.length}) ${icon('chevron','sm')}</button></section>
 <button class="calendar-action" data-action="go" data-tab="fast" data-sub="makeups"><span class="calendar-action-symbol">${icon('calendar-check')}</span><span><b>Suivre mes rattrapages</b><small>${makeup.remaining.length} restant${makeup.remaining.length!==1?'s':''} · ${makeup.done.length} effectué${makeup.done.length!==1?'s':''}</small></span>${icon('chevron','sm')}</button>
 </div>`;
}
function renderMakeups(){const makeup=makeupStats();return `<div class="tabcontent"><button class="back" data-action="go" data-tab="fast">${icon('back','sm')} Mon calendrier</button><div class="sectionhead"><div class="eyebrow">Après Ramadan</div><h1 class="heading">Mes rattrapages</h1><div class="subtle">Suivre les jours à rattraper sans surcharger le calendrier.</div></div>
 <div class="stats stats-three"><div class="stat"><strong>${makeup.due.length}</strong><span>À l'origine</span></div><div class="stat"><strong>${makeup.done.length}</strong><span>Rattrapés</span></div><div class="stat"><strong>${makeup.remaining.length}</strong><span>Restants</span></div></div>
 <div class="card mt12"><p class="small">Enregistre la date de chaque rattrapage. Pour ajouter un jour à rattraper, sélectionne-le dans le calendrier.</p>${makeup.due.length?makeup.due.map(n=>`<div class="makeup-entry"><div class="row between"><span class="makeup-number">Jour ${n}</span><span class="small">${data.makeups?.[n]?'Rattrapé le '+new Date(data.makeups[n]+'T12:00:00').toLocaleDateString('fr-FR'):'En attente'}</span></div><div class="makeup-actions">${!data.makeups?.[n]?`<input type="date" class="field" id="makeup-date-${n}" aria-label="Date du rattrapage du jour ${n}" value="${todayISO()}">`:''}<button class="button ${data.makeups?.[n]?'outline':'gold'} small" data-action="${data.makeups?.[n]?'undo-makeup':'complete-makeup'}" data-day="${n}">${data.makeups?.[n]?'Annuler':'Marquer rattrapé'}</button></div></div>`).join(''):'<div class="notice info">Aucun jour à rattraper enregistré.</div>'}</div>
 <div class="small">Une « autre dispense » n'est pas automatiquement comptée comme un rattrapage : cela dépend de la situation.</div></div>`;}

function renderFastModal(){const day=modal.day;return `<div class="modalshade" data-action="close-modal"><div class="sheet" role="dialog" aria-modal="true" aria-label="Statut du jour ${day}"><div class="row between"><h3>Jour ${day}</h3><button class="icon-button" data-action="close-modal" aria-label="Fermer">×</button></div><div class="small">Quel statut souhaites-tu enregistrer ?</div><div class="choice-list">${FAST_OPTIONS.map(o=>`<button class="choice ${fastStatus(day)===o.id?'selected':''}" data-action="set-fast" data-day="${day}" data-status="${o.id}">${icon(o.icon)}<div class="grow"><b>${o.title}</b><div class="small">${o.desc}</div></div>${fastStatus(day)===o.id?icon('check','sm'):''}</button>`).join('')}</div>${data.quran.autoPause?'<div class="notice">En choisissant « Menstruations », la lecture du Coran est reportée automatiquement. Tu peux désactiver ce lien dans les réglages.</div>':''}</div></div>`;}
function daySwitch(day){return `<div class="row between"><button class="icon-button" aria-label="Jour précédent" data-action="day-prev" ${day<=1?'disabled':''}>${icon('back')}</button><div class="center"><span class="eyebrow">Jour affiché</span><div class="mini-date">${day<=data.ramadan.days?day+' / '+data.ramadan.days:'Jour '+day+' · après Ramadan'}</div></div><button class="icon-button" aria-label="Jour suivant" data-action="day-next" ${day>=365?'disabled':''}>${icon('chevron')}</button></div>`;}
function renderQuran(){
 const day=currentDay(),q=quranGoal(day),done=safelyCurrentProgress(),record=data.quran.readings.find(r=>r.day===day),latest=lastReading();
 const size=data.quran.targetPage-data.quran.startPage+1;
 return `<div class="tabcontent q-daily"><div class="sectionhead"><div class="eyebrow">Mushaf de Médine · 604 pages</div><h1 class="heading">Lecture du Coran</h1></div>
 <button class="q-goal-link" data-action="go" data-tab="quran" data-sub="config"><span class="q-goal-link-icon">${icon('target')}</span><span class="q-goal-link-copy"><small>01 · MON PROGRAMME</small><b>${escapeHTML(goalTypeName())}</b><span>Pages ${data.quran.startPage} à ${data.quran.targetPage} · Modifier l’objectif et voir le planning</span></span>${icon('chevron','sm')}</button>
 <section class="card gold-light q-today"><div class="row between"><div><div class="eyebrow">02 · MA LECTURE</div><div class="card-title">${goalDate(day)}</div></div>${icon('book-open','gold')}</div>
 ${daySwitch(day)}
 <div class="q-highlight">${record?`${icon('check-circle','lg gold')}<h2 class="subheading mt8">Lecture enregistrée</h2><div class="subtle">Jusqu’à la page <b>${record.end}</b>.</div>`:q.paused?`${icon('moon','lg gold')}<h2 class="subheading mt8">Lecture en pause</h2><div class="subtle">Reprise prévue à la page <b>${q.start}</b>.</div>`:q.missed?`${icon('history','lg gold')}<h2 class="subheading mt8">Journée passée</h2><div class="subtle">Aucune lecture enregistrée ce jour-là. Le programme conserve les pages non lues.</div>`:q.done?`${icon('check-circle','lg gold')}<h2 class="subheading mt8">Objectif atteint !</h2>`:`<div class="eyebrow">Pages du jour</div><div style="margin-top:7px"><span class="number">${q.start}</span> <span class="range">—</span> <span class="number">${q.end}</span></div><div class="subtle">${q.end-q.start+1} pages à lire ${day>data.ramadan.days?'après Ramadan':''}</div>`}</div>
 <div class="row between"><span class="small">${done} / ${size} pages</span><b class="accent">${Math.round(done/size*100)} %</b></div>${progressBar(done,size)}
 <div class="q-last-read">${icon('bookmark-check' in ICONS?'bookmark-check':'book-marked','sm')} <span>Dernière page réellement lue : <strong>${allRead()>=(data.quran.startPage)?allRead():'aucune'}</strong></span></div>
 </section>
 ${!q.paused&&!q.done&&!record&&!q.missed&&day===actualRamadanDay()?`<section class="card q-save"><div class="card-title">Enregistrer ma lecture</div><label class="field-label" for="q-complete">Dernière page lue aujourd'hui</label><input id="q-complete" type="number" class="field" inputmode="numeric" min="${q.start}" max="${data.quran.targetPage}" value="${q.end}"/><button class="button gold wide mt12" data-action="complete-quran">${icon('check')} Enregistrer ma lecture</button><p class="small">Tu peux lire moins ou plus que prévu : la suite s'ajuste.</p></section>`:''}
 ${record?`<section class="card q-save"><div class="row between"><div><b>Lecture enregistrée</b><div class="small">Pages ${record.start} à ${record.end}</div></div>${record.day===latest?.day?`<button class="button outline small" data-action="undo-quran" data-day="${day}">Annuler</button>`:''}</div>${record.day===latest?.day?`<label class="field-label" for="q-edit">Corriger la dernière page lue</label><div class="row edit-row"><input id="q-edit" class="field" type="number" inputmode="numeric" min="${record.start}" max="${data.quran.targetPage}" value="${record.end}"/><button class="button gold" data-action="edit-last-reading">Modifier</button></div>`:''}</section>`:''}
 <section class="card q-pause"><div class="row between"><div class="card-title">${icon('pause','sm')} Pause de lecture</div><span class="small">Facultatif</span></div><p class="small">En cas de pause, aucune page n’est sautée.</p><button class="button ${data.quran.paused[String(day)]?'gold':'outline'} wide" data-action="toggle-pause">${icon(data.quran.paused[String(day)]?'refresh':'pause')} ${data.quran.paused[String(day)]?'Reprendre la lecture':'Mettre la lecture en pause'}</button><label class="q-inline-toggle"><span>Pause automatique si « règles » dans le calendrier</span><input type="checkbox" class="switch" aria-label="Pause du programme liée aux règles" data-setting="q-autopause" ${data.quran.autoPause?'checked':''}/></label></section>
 <button class="q-mini-link" data-action="go" data-tab="quran" data-sub="signs"><span class="q-mini-icon">${icon('book-marked')}</span><span><b>Signes de lecture</b><small>Arrêts et liaisons du Coran</small></span>${icon('chevron','sm')}</button>
 <div class="q-app-shortcuts"><div class="eyebrow">APPLICATIONS POUR LE CORAN</div><a href="https://quran.com/fr/apps" target="_blank" rel="noopener noreferrer" class="q-app-link">${icon('book-open')} <span>Ouvrir Quran</span>${icon('external','sm')}</a><a href="https://apps.apple.com/fr/app/coran-pro-quran-muslim/id537070378" target="_blank" rel="noopener noreferrer" class="q-app-link">${icon('headphones')} <span>Écouter sur Quran Pro</span>${icon('external','sm')}</a></div>
 </div>`;
}
function renderQuranConfig(){
 const q=data.quran,mode=q.mode,day=currentDay(),now=quranGoal(day),days=quranTimeline().slice(0,data.ramadan.days);
 const auto=mode!=='daily';
 return `<div class="tabcontent q-setup"><button class="back" data-action="go" data-tab="quran">${icon('back','sm')} Retour à ma lecture</button><div class="sectionhead"><div class="eyebrow">Mon programme personnalisé</div><h1 class="heading">Configurer mon objectif</h1><p class="subtle">Choisis ton objectif et visualise automatiquement tout ton mois.</p></div>
 <section class="card"><div class="card-title">Mon objectif de lecture</div><label class="field-label" for="q-mode">Type d'objectif</label><select id="q-mode" class="field" data-setting="q-mode"><option value="finish" ${mode==='finish'?'selected':''}>Terminer tout le Coran</option><option value="half" ${mode==='half'?'selected':''}>Lire la moitié du Coran · 15 juz’</option><option value="juz" ${mode==='juz'?'selected':''}>Lire un nombre de juz’</option><option value="pages" ${mode==='pages'?'selected':''}>Lire un nombre de pages</option><option value="daily" ${mode==='daily'?'selected':''}>Choisir des pages par jour</option></select>
 ${mode==='juz'?`<label class="field-label" for="q-juz-count">Nombre de juz’</label><select id="q-juz-count" class="field" data-setting="q-juz-count">${Array.from({length:30},(_,i)=>i+1).map(n=>`<option value="${n}" ${q.juzCount===n?'selected':''}>${n} juz’</option>`).join('')}</select><p class="small">Répartition selon le mushaf de Médine.</p>`:''}
 ${mode==='pages'?`<label class="field-label" for="q-pages-goal">Nombre de pages à lire</label><input id="q-pages-goal" class="field" type="number" inputmode="numeric" min="1" max="604" value="${q.pagesGoal}" data-setting="q-pages-goal"/>`:''}
 ${mode==='daily'?`<div class="slider-setting"><label class="field-label" for="q-fixed">Pages par jour</label><div class="slider-value"><strong id="q-fixed-label">${q.fixedPages}</strong> <span>pages par jour</span></div><input type="range" id="q-fixed" class="reading-slider" data-setting="q-fixed" min="2" max="60" step="2" value="${q.fixedPages}" aria-label="Pages à lire par jour"/><div class="slider-scale"><span>2 pages</span><span>30 pages</span><span>60 pages</span></div></div>`:''}
 <label class="field-label" for="q-start-page">Ma page de départ</label><input type="number" inputmode="numeric" class="field" id="q-start-page" data-setting="q-start-page" min="1" max="604" value="${q.startPage}"/>
 <div class="plan-preview"><div class="eyebrow">RÉCAPITULATIF</div><b>${escapeHTML(goalTypeName())}</b><span>Pages ${q.startPage} à ${q.targetPage}</span><div class="plan-daily">${now.done?'Objectif déjà atteint':`${now.daily} pages proposées · ${now.activeDays} journées disponibles`}</div></div>
 <div class="divider"></div><div class="label">Après une pause</div><div class="segment"><button class="${q.lateMode==='redistribute'?'active':''}" data-action="late-mode" data-mode="redistribute">Répartir le retard</button><button class="${q.lateMode==='shift'?'active':''}" data-action="late-mode" data-mode="shift">Décaler la fin</button></div><p class="small">Le planning s'adapte aux pages vraiment lues, sans perdre les pages reportées.</p></section>
 <section class="card q-monthly"><div class="row between"><div><div class="eyebrow">APERÇU DU MOIS</div><div class="card-title">Mon planning de lecture</div></div>${icon('calendar','gold')}</div><p class="small">Les ${data.ramadan.days} journées du Ramadan, avec les pages prévues. Les pauses futures restent inconnues.</p>
 <div class="q-month-grid">${days.map(x=>`<div class="q-month-day ${x.record?'record':x.paused?'paused':x.missed?'missed':''}"><strong>J${x.day}</strong><span>${x.record?`${x.record.start}–${x.record.end}`:x.paused?'Pause':x.missed?'Report':x.done?'✓':`${x.start}–${x.end}`}</span></div>`).join('')}</div>
 <details class="details-plan"><summary>Voir le détail de chaque journée ${icon('down','sm')}</summary><div class="plan-list">${days.map(x=>`<button class="plan-row" data-action="q-day" data-day="${x.day}"><span class="plan-day">J${x.day}</span><span class="plan-date">${x.record?'Lu':x.paused?'Pause':x.missed?'Non enregistré':x.done?'Terminé':'Prévu'}</span><span class="plan-range">${x.record?`${x.record.start}–${x.record.end}`:x.paused?'Report':x.missed?'—':x.done?'✓':`${x.start}–${x.end}`}</span>${icon('chevron','sm')}</button>`).join('')}</div></details><div class="small mt12">Un planning prévisionnel : la date de Ramadan et les journées à venir peuvent évoluer.</div></section>
 <button class="button gold wide" data-action="go" data-tab="quran">${icon('check')} Revenir à ma lecture</button></div>`;
}

function renderQuranHistory(){
 const readings=data.quran.readings.slice().sort((a,b)=>b.day-a.day);
 return `<div class="tabcontent"><button class="back" data-action="go" data-tab="more">${icon('back','sm')} Retour à Plus</button><div class="sectionhead"><div class="eyebrow">Mon suivi Coran</div><h1 class="heading">Historique des lectures</h1><div class="subtle">Retrouve et consulte tes journées de lecture.</div></div>
 <div class="card"><div class="row between"><div class="card-title">${readings.length} séance${readings.length!==1?'s':''} enregistrée${readings.length!==1?'s':''}</div>${icon('history','gold')}</div>${readings.length?readings.map(r=>`<button class="q-history-row" data-action="q-day" data-day="${r.day}"><span class="grow"><b>Jour ${r.day}</b><small>${goalDate(r.day)} · Pages ${r.start} à ${r.end}</small></span>${icon('chevron','sm')}</button>`).join(''):'<p class="small">Aucune lecture enregistrée pour le moment.</p>'}</div>
 <p class="small">Pour corriger une lecture, ouvre sa journée. La dernière lecture peut être modifiée directement.</p></div>`;
}

const DUAS=[{title:'À la rupture du jeûne',when:'Après avoir rompu le jeûne',arabic:'ذَهَبَ الظَّمَأُ وَابْتَلَّتِ الْعُرُوقُ وَثَبَتَ الْأَجْرُ إِنْ شَاءَ اللَّهُ',phonetic:'Dhahaba adh-dhama’u wabtallati-l-‘urûqu wa thabata-l-ajru in shâ’ Allâh.',fr:'La soif s’est dissipée, les veines se sont abreuvées et la récompense est confirmée, si Allah le veut.',source:'Sunan Abû Dâwûd, n° 2357 (jugé hasan par Al-Albânî).',link:'https://sunnah.com/abudawud:2357'},{title:'Pendant les dix dernières nuits',when:'Invocation enseignée pour Laylat al-Qadr',arabic:'اللَّهُمَّ إِنَّكَ عَفُوٌّ كَرِيمٌ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',phonetic:'Allâhumma innaka ‘afuwwun karîmun tuhibbu-l-‘afwa fa‘fu ‘annî.',fr:'Ô Allah, Tu es Celui qui pardonne, Généreux, Tu aimes le pardon, alors pardonne-moi.',source:'Jâmi‘ At-Tirmidhî, n° 3513. Le mot « karîm » est présenté entre crochets dans certaines éditions.',link:'https://sunnah.com/tirmidhi:3513'}];
function renderDuas(){return `<div class="tabcontent"><div class="sectionhead"><div class="eyebrow">Rappels et invocations</div><h1 class="heading">Mes invocations</h1><div class="subtle">Invocations et dhikr à retrouver facilement.</div></div>
 <article class="card pre-fajr-dhikr"><div class="row between"><div class="eyebrow">DHIKR · AVANT FAJR</div>${icon('moon-star','lg gold')}</div><h2 class="subheading mt12">Demander pardon à Allah</h2><p class="verse" lang="ar" dir="rtl">أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ</p><p class="phono">Astaghfirullāha wa atūbu ilayh.</p><p class="translation">« Je demande pardon à Allah et je me repens à Lui. »</p><p class="small">Dhikr à retrouver avant Fajr, sans nombre de répétitions imposé.</p><button class="button outline wide mt12" data-action="copy-pre-fajr">${icon('clipboard')} Copier en arabe</button></article>
 ${DUAS.map((d,i)=>`<article class="card"><div class="row between"><div class="eyebrow">${i===0?'Iftâr':'Laylat al-Qadr'}</div>${icon(i?'moon-star':'sunset','lg gold')}</div><h2 class="subheading mt12">${d.title}</h2><div class="small">${d.when}</div><div class="gold-divider">✦ ـــــ ✦</div><p class="verse" lang="ar" dir="rtl">${d.arabic}</p><p class="phono">${d.phonetic}</p><p class="translation">« ${d.fr} »</p><div class="source">${d.source} <a href="${d.link}" target="_blank" rel="noopener noreferrer">Lire la référence ↗</a></div><button class="button outline wide mt12" data-action="copy-dua" data-id="${i}">${icon('clipboard')} Copier l'arabe</button></article>`).join('')}</div>`;}
const SIGNS=[{s:'م',title:'Arrêt obligatoire',info:'S’arrêter à cet endroit.',color:'#b74647'},{s:'س',title:'Arrêt silencieux',info:'Arrêt sans reprendre son souffle.',color:'#4674b6'},{s:'قلى',title:'Arrêt prioritaire',info:'La liaison est autorisée.',color:'#be8a3b'},{s:'ج',title:'Arrêt ou liaison',info:'Les deux sont autorisés.',color:'#be8a3b'},{s:'صلى',title:'Liaison prioritaire',info:'L’arrêt est autorisé.',color:'#3d865d'},{s:'لا',title:'Liaison obligatoire',info:'Ne pas s’arrêter.',color:'#3d865d'}];
function renderSigns(){return `<div class="tabcontent"><button class="back" data-action="go" data-tab="quran">${icon('back','sm')} Retour à ma lecture</button><div class="sectionhead"><div class="eyebrow">Aide-mémoire</div><h1 class="heading">Signes de lecture</h1><div class="subtle">Signes d'arrêt et de liaison dans le Coran.</div></div><div class="card">${SIGNS.map(s=>`<div class="sign-item"><div class="sign-char" style="border-color:${s.color};color:${s.color}" lang="ar" dir="rtl">${s.s}</div><div class="grow"><div class="item-title">${s.title}</div><div class="item-desc">${s.info}</div></div></div>`).join('')}<div class="sign-item"><div class="sign-char" style="border-color:#ab80ca;color:#8f5faf">∴</div><div class="grow"><div class="item-title">Deux groupes de trois points</div><div class="item-desc">Possibilité de s'arrêter à l'un des deux groupes, mais pas aux deux.</div></div></div><div class="source">Fiche visuelle d’après Mémo-Rise.</div></div></div>`;}
const RULES=[
 {id:'definition',name:'Le jeûne : sens et importance',body:`<p>Le jeûne de Ramadan est une adoration obligatoire et l'un des cinq piliers de l'islam. Il consiste à s'abstenir de manger, de boire et de rapports sexuels <b>du Sobh au Maghrib</b>, avec l'intention de se rapprocher d'Allah.</p><p>Le jeûne vise aussi à renforcer la piété, la patience, le repentir, le bon comportement et la relation à Allah.</p><p><b>Preuve mentionnée :</b> sourate Al-Baqara, verset 185.</p>`},
 {id:'piliers',name:'Les deux piliers du jeûne',body:`<p><b>1. L'abstention :</b> s'abstenir de ce qui rompt le jeûne du Sobh jusqu'au Maghrib, notamment manger, boire et avoir des rapports sexuels.</p><p><b>2. L'intention :</b> elle est indispensable à la validité du jeûne, doit être présente dans le cœur, ferme et placée avant le Sobh. Elle ne se prononce pas avec la langue.</p><p><b>Précision malékite :</b> une intention avant le début du mois peut suffire pour tout Ramadan. En cas d'interruption, notamment pendant les menstruations, il faut la renouveler avant la reprise.</p>`},
 {id:'obligation',name:'Qui est tenu de jeûner ?',body:`<p>Les conditions énumérées sont : <b>être musulman, pubère, doué de raison, capable de jeûner et résident</b>.</p><p><b>Cas en cours de journée :</b> si un enfant atteint la puberté, si une personne embrasse l'islam ou retrouve la raison, le cours indique de s'abstenir à partir de ce moment jusqu'au Maghrib, sans rattraper cette journée.</p><p>Le voyageur fait l'objet d'une dispense particulière.</p>`},
 {id:'voyage',name:'Voyage et jeûne',body:`<p>Le voyageur a le droit de ne pas jeûner, mais peut aussi choisir de jeûner.</p><p>Les journées non jeûnées pour une excuse valable sont à rattraper ultérieurement. La sourate Al-Baqara, versets 184 et 185, est citée dans le chapitre.</p>`},
 {id:'maladie-durable',name:'Maladie permanente',body:`<p>Pour la personne atteinte d'une maladie permanente ne permettant plus de jeûner, le cours prévoit de <b>nourrir un pauvre pour chaque jour</b> : chaque soir, ou 29/30 pauvres à la fin du mois.</p><p>Il y est précisé que, si l'argent est envoyé dans un autre pays, il doit servir à fournir des repas aux pauvres plutôt qu'être distribué simplement comme une somme d'argent.</p><p>Cette règle est distincte de celle d'une maladie dont on espère la guérison.</p>`},
 {id:'maladie-temporaire',name:'Maladie temporaire : trois situations',body:`<p><b>1. Petit rhume ou petite migraine :</b> le cours indique que la personne doit jeûner.</p><p><b>2. Maladie provoquant une gêne réelle sans être très grave :</b> le cours présente le fait de jeûner comme détestable.</p><p><b>3. Maladie grave susceptible de guérir mais que le jeûne pourrait aggraver :</b> le cours indique de ne pas jeûner.</p><p>La situation médicale et ses risques doivent être appréciés sérieusement.</p>`},
 {id:'menstruations',name:'Menstruations : les trois cas',body:`<p><b>Règles qui débutent avant le Maghrib :</b> le jeûne de cette journée est interrompu et doit être rattrapé. En cas de doute sur l'apparition avant ou après le Maghrib, le document donne une précision particulière à examiner dans ce cas précis.</p><p><b>Règles terminées avant le Sobh :</b> intention avant le Sobh, puis jeûne valable même si les grandes ablutions sont accomplies après l'appel à la prière.</p><p><b>Fin constatée après le Sobh :</b> le cours indique de s'abstenir jusqu'au Maghrib et de rattraper la journée. L'intention ne doit pas précéder la fin effective des règles.</p>`},
 {id:'grossesse',name:'Grossesse et allaitement',body:`<p>Lorsque le jeûne ne présente pas de risque et que la femme en est capable, le cours indique de jeûner. En cas de crainte d'un danger pour elle-même, l'enfant, ou les deux, une dispense peut s'appliquer ; le document recommande de demander un avis médical.</p><p><b>Grossesse :</b> les jours manqués sont rattrapés.</p><p><b>Allaitement :</b> l'avis malékite présenté est le rattrapage accompagné du fait de nourrir un pauvre par jour manqué. Un autre avis mentionné dans le cours retient seulement le rattrapage.</p>`},
 {id:'pas-annules-accidents',name:'Ce qui n’annule pas : actes involontaires',body:`<p>La synthèse classe parmi les actes n'annulant pas le jeûne : avaler involontairement de la fumée ; avaler involontairement un insecte, de la poussière ou du sable ; vomir involontairement <b>sans rien ravaler</b>.</p><p>Elle mentionne également une érection sans éjaculation et le fait de se trouver en état de janâba à l'aube.</p><p><b>Attention :</b> ne pas annuler le jeûne ne signifie pas nécessairement que l'acte est permis.</p>`},
 {id:'pas-annules-gestes',name:'Ce qui n’annule pas : soins et gestes',body:`<p>Les exemples présentés sont : injection d'insuline ; henné, huile ou gel sans goût ressenti dans la gorge ; gouttes dans les yeux ou les oreilles sans goût dans la gorge ; prise de sang ; sentir du parfum ; dentifrice sans en avaler ; hijâma.</p><p><b>Précautions :</b> le dentifrice est présenté comme déconseillé et il ne faut rien avaler ; la hijâma est déconseillée si elle affaiblit et interdite si elle conduit à rompre le jeûne.</p>`},
 {id:'comportements',name:'Comportements interdits et jeûne',body:`<p>Mentir, insulter, calomnier et se battre sont cités parmi les actes qui <b>n'annulent pas en eux-mêmes le jeûne</b>, mais demeurent interdits.</p><p>Le Ramadan doit aussi être un temps d'amélioration du comportement, de patience, de repentir et de générosité.</p>`},
 {id:'annule',name:'Ce qui annule le jeûne',body:`<p>La synthèse cite notamment parmi les actes volontaires qui rompent le jeûne : manger ; boire ; avaler du dentifrice ; avoir des rapports sexuels ; provoquer une éjaculation par masturbation ; éjaculer lors de préliminaires ; se faire vomir volontairement puis ravaler le vomi.</p><p><b>Injection nutritive :</b> elle est assimilée à la nourriture et annule le jeûne ; le cours précise qu'elle n'exige pas de kaffâra.</p><p>Il faut distinguer le fait qu'un acte annule le jeûne de l'obligation éventuelle d'un simple rattrapage ou d'une expiation.</p>`},
 {id:'kaffara',name:'L’expiation (kaffâra)',body:`<p>La <b>kaffâra</b> concerne les ruptures volontaires spécifiques exposées dans le chapitre. Elle ne se confond pas avec le rattrapage dû à une excuse valable.</p><p>Les possibilités présentées sont : <b>nourrir soixante pauvres</b>, <b>libérer un esclave</b> ou <b>jeûner deux mois consécutifs</b>. Le cours relève une préférence accordée par certains au fait de nourrir les pauvres.</p><p>Pour un cas personnel, il faut vérifier la qualification exacte de la rupture et la règle applicable avant de conclure à une kaffâra.</p>`},
 {id:'rattrapage',name:'Jours manqués et rattrapage',body:`<p>Les jours de Ramadan manqués doivent être rattrapés avant le Ramadan suivant, sauf si une excuse valable continue d'empêcher le rattrapage.</p><p><b>Retard par négligence malgré la capacité de rattraper :</b> rattraper les journées et nourrir un pauvre pour chacune des journées concernées, selon la règle étudiée.</p><p>Le document évoque les lundis, jeudis, jours blancs, dix jours de Dhoul-Hijja, ‘Arafat et ‘Achoura comme jours durant lesquels un rattrapage peut être fait, avec l'espoir d'une récompense supplémentaire.</p>`}
];
function renderRules(){const q=normalize(ruleQuery);const arr=RULES.filter(r=>!q||normalize(r.name+' '+r.body).includes(q));const prepCards=[['Se repentir sincèrement','Reconnaître ses péchés, les abandonner, demander pardon à Allah et prendre la résolution de ne pas y retourner.'],['Prendre une ferme résolution','Passer des bonnes intentions aux actes et éviter de remettre les œuvres à plus tard.'],['Augmenter les bonnes actions','Lire et étudier le Coran, multiplier les adorations, donner et être utile aux autres.'],['Apprendre les règles du jeûne','Connaître conditions, piliers, dispenses, annulatifs, rattrapages et expiations.']];return `<div class="tabcontent"><button class="back" data-action="go" data-tab="fast">${icon('back','sm')} Retour au calendrier</button><div class="sectionhead"><div class="eyebrow">Fiqh malékite</div><h1 class="heading">Les règles du jeûne</h1><div class="subtle">Les connaissances essentielles, avec les précisions et cas particuliers.</div></div>
 <details class="accordion prep-accordion" ${activeRule==='preparation'?'open':''}><summary>Préparation & rappels ${icon('down','sm')}</summary><div class="inner"><p><b>Accueillir Ramadan :</b> un mois de jeûne, de Coran, de patience, de générosité et de repentir.</p>${prepCards.map(([t,d])=>`<div class="prep-item"><b>${t}</b><p>${d}</p></div>`).join('')}<p>« Allah veut pour vous la facilité, Il ne veut pas pour vous la difficulté. » — Al-Baqara, 185.</p></div></details>
 <div class="card"><div class="row">${icon('search','gold')}<input id="rules-search" class="field grow" type="search" placeholder="Ex. règles, intention, maladie…" value="${escapeHTML(ruleQuery)}" aria-label="Rechercher une règle" /></div><p class="small mb0">${arr.length} fiche${arr.length>1?'s':''} de règles</p></div>${arr.length?arr.map(r=>`<details class="accordion" ${activeRule===r.id?'open':''}><summary>${r.name}${icon('down','sm')}</summary><div class="inner">${r.body}</div></details>`).join(''):'<div class="notice">Aucun résultat dans les fiches actuelles.</div>'}<div class="notice">Résumé de jurisprudence malékite : les exceptions peuvent demander une vérification et un avis compétent pour une situation personnelle.</div></div>`;}

function renderPrep(){return renderRules();}

function normalize(s){return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function goalKey(g,day){if(g.frequency==='once')return 'once';if(g.frequency==='weekly')return 'week-'+Math.ceil(day/7);return 'day-'+day;}
function isGoalDone(g,day){return countGoalValue(g,day)>=(g.metric==='count'?(g.target||1):1);}
function renderGoals(){const day=Math.min(currentDay(),data.ramadan.days),daily=data.goals.filter(g=>g.frequency==='daily'),weekly=data.goals.filter(g=>g.frequency==='weekly'),once=data.goals.filter(g=>g.frequency==='once'),count=daily.filter(g=>isGoalDone(g,day)).length;
 const group=(items,label)=>!items.length?'':`<div class="card"><div class="row between"><div class="card-title">${label}</div><span class="top-badge">${items.filter(g=>isGoalDone(g,day)).length} / ${items.length}</span></div>${items.map(g=>`<div class="listcheck"><div class="grow"><div class="${isGoalDone(g,day)?'done':''}">${escapeHTML(g.name)}</div>${g.metric==='count'?`<div class="small">${countGoalValue(g,day)} / ${g.target}</div>`:''}</div>${g.metric==='count'?`<div class="count-control"><button type="button" aria-label="Moins : ${escapeHTML(g.name)}" data-action="goal-count" data-id="${escapeHTML(g.id)}" data-step="-1">${icon('minus','sm')}</button><button type="button" aria-label="Plus : ${escapeHTML(g.name)}" data-action="goal-count" data-id="${escapeHTML(g.id)}" data-step="1">${icon('plus','sm')}</button>${g.target>=20?`<button type="button" aria-label="Ajouter dix : ${escapeHTML(g.name)}" data-action="goal-count" data-id="${escapeHTML(g.id)}" data-step="10">+10</button>`:''}</div>`:`<input class="goalcheck" aria-label="${escapeHTML(g.name)}" type="checkbox" data-goalcheck="${escapeHTML(g.id)}" ${isGoalDone(g,day)?'checked':''}/>`}<button type="button" class="tiny-action" data-action="edit-goal" data-id="${escapeHTML(g.id)}" aria-label="Modifier l'objectif ${escapeHTML(g.name)}">${icon('edit')}</button><button type="button" class="tiny-action" data-action="delete-goal" data-id="${escapeHTML(g.id)}" aria-label="Supprimer l'objectif">${icon('trash')}</button></div>`).join('')}</div>`;
 return `<div class="tabcontent"><button class="back" data-action="go" data-tab="fast">${icon('back','sm')} Mon calendrier</button><div class="sectionhead"><div class="eyebrow">Mon cheminement</div><h1 class="heading">Mes objectifs</h1><div class="subtle">Objectifs à cocher ou quantités à atteindre, à ton rythme.</div></div><div class="card gold-light"><div class="row between"><b>Jour ${day} · Objectifs du jour</b><span class="top-badge">${count}/${daily.length}</span></div><div class="spacer15"></div>${progressBar(count,daily.length)}</div>${group(daily,'Chaque jour')}${group(weekly,'Chaque semaine')}${group(once,'Pendant Ramadan')}
 <div class="card"><div class="card-title">Historique des 7 derniers jours</div><div class="history-week">${Array.from({length:7},(_,i)=>Math.max(1,day-6+i)).filter((v,i,a)=>a.indexOf(v)===i).map(d=>{const done=daily.filter(g=>isGoalDone(g,d)).length;return `<button class="history-day" data-action="goals-day" data-day="${d}"><b>J${d}</b><span>${done}/${daily.length}</span><i style="height:${daily.length?Math.max(6,Math.round(done/daily.length*38)):6}px"></i></button>`}).join('')}</div><div class="small mt12">Tu peux consulter une journée passée et corriger ses coches.</div></div>
 <div class="card"><div class="card-title">Ajouter un objectif</div><label class="field-label" for="new-goal">Nom</label><input class="field" id="new-goal" maxlength="90" placeholder="Ex. Faire du dhikr"/><div class="fieldpair"><div><label class="field-label" for="new-frequency">Fréquence</label><select class="field" id="new-frequency"><option value="daily">Chaque jour</option><option value="weekly">Chaque semaine</option><option value="once">Une fois pendant Ramadan</option></select></div><div><label class="field-label" for="new-metric">Suivi</label><select class="field" id="new-metric" data-setting="goal-metric"><option value="check">Case à cocher</option><option value="count">Quantité</option></select></div></div><div id="goal-qty-field" class="hidden"><label class="field-label" for="new-target">Quantité à atteindre</label><input class="field" id="new-target" type="number" min="1" max="9999" value="10"/></div><button class="button gold wide mt12" data-action="add-goal">${icon('plus')} Ajouter</button></div></div>`;
}

function renderMore(){
 if(sub==='q-history')return renderQuranHistory();if(sub==='settings')return renderSettings();
 if(sub==='preparation'){tab='fast';sub='rules';return renderRules();}
 if(sub==='about')return renderAbout();
 if(sub==='apps')return `<div class="tabcontent"><button class="back" data-action="go" data-tab="more">${icon('back','sm')} Retour</button><div class="sectionhead"><div class="eyebrow">Ressources externes</div><h1 class="heading">Applications conseillées</h1></div>${recommendedApps()}</div>`;
 const items=[{t:'more',s:'q-history',ico:'history',name:'Historique des lectures',desc:'Toutes mes lectures du Coran'},{t:'fast',s:'rules',ico:'book-marked',name:'Règles du jeûne',desc:'Apprendre et retrouver une règle'},{t:'quran',s:'signs',ico:'book-open',name:'Signes de lecture',desc:'Arrêts et liaisons du Coran'},{t:'more',s:'apps',ico:'external',name:'Applications conseillées',desc:'Quran, MAWAQIT et autres outils'},{t:'more',s:'settings',ico:'settings',name:'Paramètres',desc:'Dates, mushaf et sauvegardes'},{t:'more',s:'about',ico:'shield',name:'À propos & droits d’auteur',desc:'Création, réutilisation et confidentialité'}];
 return `<div class="tabcontent more-v4"><div class="sectionhead"><div class="eyebrow">MES RESSOURCES</div><h1 class="heading">À découvrir</h1><div class="subtle">Retrouve tes lectures, les règles et les réglages de l’application.</div></div><div class="card more-card">${items.map(x=>`<button class="more-link" data-action="go" data-tab="${x.t}" data-sub="${x.s}"><span class="more-icon">${icon(x.ico)}</span><span class="more-copy"><b>${x.name}</b><small>${x.desc}</small></span>${icon('chevron','sm')}</button>`).join('')}</div><p class="micro center copyright-line">© 2026 Mon Ramadan · Tous droits réservés sur les éléments originaux</p></div>`;
}

function renderSettings(){return `<div class="tabcontent"><button class="back" data-action="go" data-tab="more">${icon('back','sm')} Retour</button><div class="sectionhead"><div class="eyebrow">Personnalisation</div><h1 class="heading">Mes paramètres</h1><div class="subtle">Les dates et les objectifs peuvent être ajustés sans perdre tes suivis.</div></div><div class="card"><div class="card-title">Mon Ramadan</div><label class="field-label" for="ramadan-start">Premier jour du Ramadan (date locale)</label><input class="field" type="date" id="ramadan-start" data-setting="ramadan-start" value="${escapeHTML(data.ramadan.start)}"/><p class="small">La date n'est pas fixée automatiquement : elle peut varier selon l'annonce du début du mois.</p><label class="field-label" for="ramadan-days">Durée du mois</label><select class="field" id="ramadan-days" data-setting="ramadan-days"><option value="29" ${data.ramadan.days===29?'selected':''}>29 jours</option><option value="30" ${data.ramadan.days===30?'selected':''}>30 jours</option></select></div><div class="card"><div class="card-title">Mon mushaf</div><p class="small">Édition prise en charge dans cette version : Mushaf de Médine, 604 pages. Les éditions de pagination différente seront proposées ultérieurement.</p><div class="fieldpair"><div><label class="field-label" for="start-page">Page de départ</label><input class="field" type="number" min="1" max="604" data-setting="q-start-page" id="start-page" value="${data.quran.startPage}"/></div><div><label class="field-label" for="target-page">Dernière page visée</label><input class="field" type="number" min="1" max="604" data-setting="q-target-page" id="target-page" value="${data.quran.targetPage}"/></div></div><div class="notice">Choisis ton type d’objectif dans Lecture du Coran. Les limites de juz’ correspondent au mushaf de Médine de 604 pages.</div></div><div class="card"><div class="card-title">Confidentialité et sauvegarde</div><p class="small">Tes suivis sont stockés dans ce navigateur, sur cet appareil. Sans synchronisation en ligne, un changement de téléphone ou la suppression des données du navigateur peut les effacer.</p><div class="button-row"><button class="button outline" data-action="export">${icon('download')} Exporter</button><button class="button outline" data-action="pick-import">${icon('upload')} Importer</button></div><p class="small">Chaque modification conserve également une copie locale de l’état précédent. Cette copie ne protège pas contre l’effacement complet du navigateur.</p><button class="button outline wide" data-action="restore-previous">${icon('rotate-left')} Restaurer l’état précédent</button><div class="notice warning">Export conseillé après les grands changements : le fichier JSON est la seule copie indépendante de ce navigateur.</div><input class="hidden" type="file" id="import-file" accept=".json,application/json"/><div class="divider"></div><button class="button danger wide" data-action="reset-confirm">Réinitialiser tous mes suivis</button></div></div>`;}
function renderAbout(){return `<div class="tabcontent legal-view"><button class="back" data-action="go" data-tab="more">${icon('back','sm')} Retour à Plus</button><div class="sectionhead"><div class="eyebrow">MON RAMADAN</div><h1 class="heading">À propos & droits d’auteur</h1><p class="subtle">Quelques informations sur l’application et la réutilisation de ses créations.</p></div>
 <section class="card legal-identity"><div class="legal-mark">${icon('moon-star','lg gold')}</div><h2 class="legal-title">Mon Ramadan</h2><p class="small">Un espace personnel pour accompagner le mois de Ramadan.</p><div class="legal-copyright">© 2026 Mon Ramadan</div><p class="small">Tous droits réservés sur les éléments originaux de l’application, dans la mesure permise par la loi.</p></section>
 <section class="card"><div class="card-title">Respect de la création</div><p class="subtle">Le code, la composition graphique et les éléments originaux de cette application ne sont pas placés sous licence libre. Leur reprise, adaptation ou redistribution nécessite une autorisation du titulaire des droits, sous réserve des exceptions prévues par la loi.</p><p class="small">La consultation de l’application ne constitue pas une autorisation de la reproduire dans un autre projet.</p><a class="legal-doc" href="./LICENSE" target="_blank" rel="noopener noreferrer">${icon('file-text')} Lire les conditions de réutilisation ${icon('external','sm')}</a></section>
 <section class="card"><div class="card-title">Sources et contenus extérieurs</div><p class="subtle">Les versets coraniques, hadiths, règles religieuses, invocations et connaissances de tradition religieuse ne sont pas revendiqués comme des créations originales de cette application. Les traductions, illustrations, marques et ressources provenant de tiers restent soumises à leurs droits respectifs.</p><p class="small">Les liens vers Quran, Quran Pro, MAWAQIT et d’autres applications sont indépendants de Mon Ramadan. Les droits sur l’aquarelle utilisée dans l’accueil doivent être vérifiés avant une diffusion publique si elle ne t’appartient pas.</p></section>
 <section class="card"><div class="card-title">Confidentialité des suivis</div><p class="subtle">Le calendrier de jeûne, les objectifs et les lectures du Coran sont sauvegardés dans ce navigateur. Aucune connexion privée ni synchronisation entre appareils n’est fournie dans cette version.</p><p class="small">Une application publiée sur GitHub Pages reste publiquement consultable, même si les données personnelles enregistrées localement ne sont pas publiées avec le code. Pense à exporter régulièrement ton fichier de sauvegarde.</p></section>
 <p class="micro center">Mon Ramadan · Version 5.4</p></div>`;}
function render(){const app=document.getElementById('app');let content;if(tab==='home')content=renderHome();else if(tab==='fast')content=sub==='rules'?renderRules():sub==='goals'?renderGoals():sub==='makeups'?renderMakeups():renderFast();else if(tab==='quran')content=sub==='signs'?renderSigns():sub==='config'?renderQuranConfig():renderQuran();else if(tab==='duas')content=renderDuas();else content=renderMore();app.innerHTML=`<div class="phone">${header()}<main class="content" id="main">${content}</main>${bottomNav()}</div>${modal?.type==='fast'?renderFastModal():modal?.type==='goal-edit'?renderGoalEditModal():''}<div id="toast" class="toast hidden" role="status" aria-live="polite"></div>`;}

let toastTimer=0;function showToast(message){const el=document.getElementById('toast');if(!el)return;el.textContent=message;el.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.add('hidden'),3400);}
function importData(file){if(!file)return;
 if(file.size>2_000_000){showToast('Fichier trop volumineux (maximum 2 Mo).');return;}
 const reader=new FileReader();reader.onload=()=>{let parsed;try{parsed=validatedData(JSON.parse(reader.result));}catch(e){showToast('Fichier invalide : '+e.message);return;}
 if(!confirm('Une copie de l’ancien état sera conservée localement. Importer cette sauvegarde et remplacer le suivi actuel ?'))return;
 data=parsed;persist();viewDay=null;setTab('home');showToast('Sauvegarde restaurée et vérifiée.');
 };reader.onerror=()=>showToast('Lecture du fichier impossible.');reader.readAsText(file);}

function downloadJSON(){const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='sauvegarde-mon-ramadan-'+todayISO()+'.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('Sauvegarde exportée.');}
function completeQuran(){const day=currentDay(),goal=quranGoal(day),input=document.getElementById('q-complete'),end=Number(input?.value);
 if(goal.paused)return showToast('Lecture en pause : retire la pause avant d’enregistrer une lecture.');
 if(goal.missed||day!==actualRamadanDay())return showToast('Ce jour est une prévision ou une journée passée. Enregistre une lecture depuis la journée actuelle.');
 const past=readBefore(day),start=past+1;
 if(!Number.isInteger(end)||end<start||end>data.quran.targetPage)return showToast(`Choisis une page entre ${start} et ${data.quran.targetPage}.`);
 if(data.quran.readings.some(r=>r.day>=day))return showToast('Une lecture existe déjà ce jour ou après : corrige d’abord la plus récente.');
 data.quran.readings.push({day,start,end});data.quran.readings.sort((a,b)=>a.day-b.day);persist();render();showToast('Lecture enregistrée, planning actualisé.');}
function editLastReading(){const record=lastReading(),day=currentDay(),val=Number(document.getElementById('q-edit')?.value);
 if(!record||record.day!==day)return showToast('Seule la lecture la plus récente peut être corrigée.');
 if(!Number.isInteger(val)||val<record.start||val>data.quran.targetPage)return showToast(`Choisis une page entre ${record.start} et ${data.quran.targetPage}.`);
 record.end=val;persist();render();showToast('Dernière lecture corrigée.');}

function deleteGoal(id){data.goals=data.goals.filter(g=>g.id!==id);delete data.goalDone[id];persist();render();}
function addGoal(){const name=document.getElementById('new-goal')?.value.trim(),frequency=document.getElementById('new-frequency')?.value,metric=document.getElementById('new-metric')?.value;
 if(!name)return showToast('Donne un nom à ton objectif.');if(name.length>90)return showToast('Le nom est trop long.');
 const target=metric==='count'?Number(document.getElementById('new-target')?.value):1;
 if(!Number.isInteger(target)||target<1||target>9999)return showToast('Choisis une quantité entre 1 et 9999.');
 data.goals.push({id:'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,7),name,frequency:allowedFreq.has(frequency)?frequency:'daily',metric:metric==='count'?'count':'check',target});
 persist();render();showToast('Objectif ajouté.');}
function editGoal(id){
 if(!data.goals.some(g=>g.id===id))return;
 modal={type:'goal-edit',id};render();
}
function renderGoalEditModal(){const g=data.goals.find(x=>x.id===modal.id);if(!g)return '';
 return `<div class="modalshade" data-action="close-modal"><div class="sheet" role="dialog" aria-modal="true" aria-label="Modifier mon objectif"><div class="row between"><h3>Modifier l'objectif</h3><button class="icon-button" data-action="close-modal" aria-label="Fermer">×</button></div>
 <label class="field-label" for="goal-edit-name">Nom</label><input id="goal-edit-name" class="field" maxlength="90" value="${escapeHTML(g.name)}"/>
 <label class="field-label" for="goal-edit-frequency">Fréquence</label><select id="goal-edit-frequency" class="field"><option value="daily" ${g.frequency==='daily'?'selected':''}>Chaque jour</option><option value="weekly" ${g.frequency==='weekly'?'selected':''}>Chaque semaine</option><option value="once" ${g.frequency==='once'?'selected':''}>Une fois pendant Ramadan</option></select>
 <label class="field-label" for="goal-edit-metric">Type de suivi</label><select id="goal-edit-metric" class="field" data-setting="goal-edit-metric"><option value="check" ${g.metric!=='count'?'selected':''}>Case à cocher</option><option value="count" ${g.metric==='count'?'selected':''}>Quantité</option></select>
 <div id="goal-edit-qty" class="${g.metric==='count'?'':'hidden'}"><label class="field-label" for="goal-edit-target">Quantité cible</label><input id="goal-edit-target" class="field" type="number" min="1" max="9999" value="${g.target||1}"/></div>
 <button class="button gold wide mt12" data-action="save-goal-edit" data-id="${escapeHTML(g.id)}">${icon('check')} Enregistrer les modifications</button></div></div>`;
}
function saveGoalEdit(id){const g=data.goals.find(x=>x.id===id);if(!g)return;
 const name=document.getElementById('goal-edit-name')?.value.trim();const frequency=document.getElementById('goal-edit-frequency')?.value;const metric=document.getElementById('goal-edit-metric')?.value;
 const target=metric==='count'?Number(document.getElementById('goal-edit-target')?.value):1;
 if(!name||name.length>90||!allowedFreq.has(frequency)||!['check','count'].includes(metric)||!Number.isInteger(target)||target<1||target>9999)return showToast('Vérifie les champs de ton objectif.');
 if(g.frequency!==frequency&&!confirm('Changer la fréquence peut modifier l’affichage des anciennes coches. Confirmer ?'))return;
 Object.assign(g,{name,frequency,metric,target});modal=null;persist();render();showToast('Objectif modifié.');
}
function incrementGoal(id,step){const g=data.goals.find(x=>x.id===id);if(!g||g.metric!=='count')return;
 const day=Math.min(currentDay(),data.ramadan.days),key=goalKey(g,day);
 data.goalDone[g.id]=data.goalDone[g.id]||{};
 data.goalDone[g.id][key]=Math.max(0,Math.min(g.target,countGoalValue(g,day)+step));persist();render();}
function restorePrevious(){let old;try{old=validatedData(JSON.parse(localStorage.getItem(BACKUP_KEY)));}catch(e){showToast('Aucune sauvegarde précédente valide.');return;}
 if(!confirm('Restaurer la version locale précédente ? Les modifications les plus récentes seront remplacées.'))return;
 const now=localStorage.getItem(KEY);data=old;
 try{localStorage.setItem(KEY,JSON.stringify(old));if(now)localStorage.setItem(BACKUP_KEY,now);}catch(e){showToast('Restauration impossible.');return;}
 viewDay=null;setTab('home');showToast('État précédent restauré.');}

function handleAction(button){const action=button.dataset.action,day=currentDay();
 if(action==='copy-pre-fajr'){
  const text='أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ';
  if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(()=>showToast('Dhikr copié.')).catch(()=>showToast('Copie indisponible sur ce navigateur.'));}
  else showToast('Copie disponible après publication en HTTPS.');
  return;
 }
 if(action==='go') {viewDay=null;return setTab(button.dataset.tab,button.dataset.sub||'');}
 if(action==='fast-day'){viewDay=Number(button.dataset.day);modal={type:'fast',day:viewDay};return render();}
 if(action==='close-modal'){modal=null;return render();}
 if(action==='set-fast'){
  const d=button.dataset.day,s=button.dataset.status;
  if(!safeDay(d)||Number(d)>data.ramadan.days||!['unset',...allowedFast].includes(s))return showToast('Statut invalide.');
  if(s==='unset')delete data.fasting[d];else data.fasting[d]=s;
  if(!['period','makeup'].includes(s))delete data.makeups[d];
  modal=null;persist();render();return showToast(s==='period'&&data.quran.autoPause?'Journée notée. Lecture du Coran reportée.':'Statut enregistré.');
 }
 if(action==='complete-makeup'){
  const d=button.dataset.day;
  if(!makeupDue().includes(Number(d)))return showToast('Aucun rattrapage attendu pour ce jour.');
  const date=document.getElementById('makeup-date-'+d)?.value;
  const parsed=/^\d{4}-\d{2}-\d{2}$/.test(date||'')?new Date(date+'T12:00:00'):null;
  if(!parsed||Number.isNaN(parsed.getTime())||[parsed.getFullYear(),pad(parsed.getMonth()+1),pad(parsed.getDate())].join('-')!==date)return showToast('Date invalide.');
  data.makeups[d]=date;persist();render();return showToast('Rattrapage enregistré.');
 }
 if(action==='undo-makeup'){
  if(!confirm('Marquer ce jour comme non encore rattrapé ?'))return;
  delete data.makeups[button.dataset.day];persist();render();return showToast('Rattrapage remis en attente.');
 }
 if(action==='day-prev'){viewDay=Math.max(1,day-1);return render();}
 if(action==='day-next'){viewDay=Math.min(365,day+1);return render();}
 if(action==='q-day'){viewDay=Number(button.dataset.day);tab='quran';sub='';modal=null;render();window.scrollTo({top:0,behavior:'instant'});return;}
 if(action==='complete-quran')return completeQuran();
 if(action==='edit-last-reading')return editLastReading();
 if(action==='undo-quran'){
  const d=Number(button.dataset.day);if(!Number.isInteger(d)||d!==lastReading()?.day)return showToast('Corrige d’abord les lectures des jours suivants.');
  data.quran.readings=data.quran.readings.filter(r=>r.day!==d);persist();render();return showToast('Dernière lecture annulée.');
 }
 if(action==='toggle-pause'){
  if(data.quran.readings.some(r=>r.day===day))return showToast('Annule d’abord la lecture enregistrée ce jour.');
  if(pausedDay(day)&&fastStatus(day)==='period'&&data.quran.autoPause&&!data.quran.paused[String(day)])return showToast('La pause vient du calendrier. Désactive la pause automatique ou modifie ce jour.');
  data.quran.paused[String(day)]=!data.quran.paused[String(day)];persist();render();return showToast('Programme actualisé.');
 }
 if(action==='late-mode'){data.quran.lateMode=button.dataset.mode==='shift'?'shift':'redistribute';persist();render();return;}
 if(action==='copy-dua'){const val=DUAS[Number(button.dataset.id)]?.arabic;if(!val)return;const fallback=()=>{const box=document.createElement('textarea');box.value=val;document.body.appendChild(box);box.select();try{document.execCommand('copy');showToast('Texte arabe copié.');}catch(e){showToast('Copie non disponible.');}box.remove();};if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(val).then(()=>showToast('Texte arabe copié.')).catch(fallback);else fallback();return;}
 if(action==='delete-goal'){if(confirm('Supprimer cet objectif et ses coches ?'))deleteGoal(button.dataset.id);return;}
 if(action==='add-goal')return addGoal();
 if(action==='edit-goal')return editGoal(button.dataset.id);
 if(action==='save-goal-edit')return saveGoalEdit(button.dataset.id);
 if(action==='goal-count')return incrementGoal(button.dataset.id,Number(button.dataset.step));
 if(action==='goals-day'){viewDay=Number(button.dataset.day);tab='fast';sub='goals';return render();}
 if(action==='export')return downloadJSON();
 if(action==='pick-import')return document.getElementById('import-file')?.click();
 if(action==='restore-previous')return restorePrevious();
 if(action==='reset-confirm'){
  if(confirm('Supprimer tous tes suivis et objectifs enregistrés sur cet appareil ? Une copie de l’état précédent sera conservée localement jusqu’à la prochaine modification.')){
   data=fresh();persist();viewDay=null;setTab('home');showToast('Suivis réinitialisés.');}
  return;
 }
}

document.addEventListener('click',e=>{const button=e.target.closest('[data-action]');if(!button)return;if(button.classList.contains('modalshade')&&e.target!==button)return;handleAction(button);});
document.addEventListener('change',e=>{const t=e.target,s=t.dataset.setting;if(t.id==='import-file')return importData(t.files?.[0]);if(t.dataset.goalcheck){const id=t.dataset.goalcheck,g=data.goals.find(x=>x.id===id);if(!g)return;const d=currentDay(),key=goalKey(g,d);data.goalDone[id]=data.goalDone[id]||{};data.goalDone[id][key]=t.checked;persist();render();return;}if(!s)return;
 if(s==='ramadan-start'){if(t.value&&!validISO(t.value)){showToast('Date invalide.');return render();}data.ramadan.start=t.value;viewDay=null;}
 if(s==='ramadan-days'){data.ramadan.days=Number(t.value)===29?29:30;viewDay=null;}
 if(s==='q-mode'){return applyQuranPlan(['finish','half','juz','pages','daily'].includes(t.value)?t.value:'finish');}
 if(s==='q-fixed'){return applyQuranPlan('daily',{fixedPages:clamp(t.value,2,60)});}
 if(s==='q-juz-count'){return applyQuranPlan('juz',{juzCount:clamp(t.value,1,30)});}
 if(s==='q-pages-goal'){return applyQuranPlan('pages',{pagesGoal:clamp(t.value,1,604)});}
 if(s==='q-autopause'){data.quran.autoPause=t.checked;}
 if(s==='goal-metric'){document.getElementById('goal-qty-field')?.classList.toggle('hidden',t.value!=='count');return;}
 if(s==='goal-edit-metric'){document.getElementById('goal-edit-qty')?.classList.toggle('hidden',t.value!=='count');return;}
 if(s==='q-start-page'){let v=clamp(t.value,1,604);if(v>data.quran.targetPage){v=data.quran.targetPage;showToast('La page de départ doit précéder la page cible.');}if(data.quran.readings.length&&!confirm('Changer la page de départ effacera ton historique de lecture. Continuer ?'))return render();data.quran.startPage=v;data.quran.readings=[];data.quran.targetPage=Math.max(v,goalEnd(data.quran));}
 if(s==='q-target-page'){let v=clamp(t.value,1,604);if(v<data.quran.startPage){v=data.quran.startPage;showToast('La page cible doit suivre la page de départ.');}if(v<allRead()&&data.quran.readings.length&&!confirm('Changer la page cible effacera ton historique de lecture. Continuer ?'))return render();data.quran.targetPage=v;data.quran.mode='pages';data.quran.pagesGoal=v-data.quran.startPage+1;if(data.quran.readings.some(r=>r.end>v))data.quran.readings=[];}
 persist();render();});
document.addEventListener('input',e=>{if(e.target.id==='q-fixed'){const label=document.getElementById('q-fixed-label');if(label)label.textContent=e.target.value;e.target.setAttribute('aria-valuetext',e.target.value+' pages par jour');return;}if(e.target.id!=='rules-search')return;ruleQuery=e.target.value;const pos=e.target.selectionStart;const root=document.querySelector('#main');const scroll=window.scrollY;render();const box=document.getElementById('rules-search');box?.focus({preventScroll:true});box?.setSelectionRange(pos,pos);window.scrollTo(0,scroll);});
document.addEventListener('toggle',e=>{if(e.target.matches?.('.accordion')&&e.target.open)activeRule=RULES.find(r=>e.target.textContent.includes(r.name))?.id||'';},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&modal){modal=null;render();}});
persist();
render();
if('serviceWorker' in navigator && location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js').catch(()=>{});
