'use strict';
// Project the shared classroom database onto the signed-in account's own portal.
// All records remain accessible to local browser tools: this is not production access control.
const portalRole18=document.body.dataset.role||'Passenger';
const id18=accountId18();
let baseline18=null;
const same18=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const isTripOpen18=r=>r&&['Requested','Confirmed','Arrived','In progress'].includes(r.status);
const newest18=(a,b)=>String(b.createdAt||b.id).localeCompare(String(a.createdAt||a.id));
function view18(d=database18()){
 d={people:d.people||{},rides:d.rides||{},current:d.current||{},alerts:d.alerts||{},reports:d.reports||[],lastResolved:d.lastResolved??null};
 const role=portalRole18,a=ownAccount18(),p=person18(d,a),all=Object.values(d.rides).sort(newest18);let ride=null,history=[],profile=p.profile,reports=[],ownKey=id18||role.toLowerCase(),data={};
 if(role==='Passenger'){ride=d.rides[d.current[id18]]||null;history=all.filter(r=>r.passengerId18===id18&&r.id!==ride?.id);data={contacts:p.contacts||[],autoShare:!!p.autoShare};}
 if(role==='Driver'){const own=all.filter(r=>r.driverId18===id18);ride=own.find(r=>isTripOpen18(r))||own.find(r=>r.status==='Completed'&&!r.payment)||null;if(!ride&&p.verified&&p.online){ride=all.find(r=>r.status==='Requested'&&driverOffers18(d,r).some(o=>o.id===id18))||null;}if(!ride)ride=own.find(r=>r.status==='Completed')||null;history=own.filter(r=>r.id!==ride?.id);data={online:!!p.online,verified:!!p.verified,submitted:!!p.submitted,docs:p.docs||[],evidence:p.evidence||[],driverGender:p.driverGender||'Male',driverVehicle:p.driverVehicle||'',verificationReason:p.verificationReason||'',contacts:p.contacts||[]};if(ride?.status==='Requested'){ride={...ride,...(ride.offers18?.[id18]||{counter:null,manualOffer:false,declined:false})};}}
 if(role==='Admin'){ownKey='admin';history=all;reports=d.reports;data={lastResolved:d.lastResolved};}
 if(role==='Trusted Contact'){ownKey='tracking';const name=(sessionStorage.getItem('safeher_portal_tracking')||'').trim().toLowerCase();const recipient=r=>name&&[...(r.recipients||[]),...(r.arrivalRecipients18||[])].some(n=>String(n).trim().toLowerCase()===name);ride=all.find(r=>isTripOpen18(r)&&r.sharing&&recipient(r))||null;history=all.filter(r=>r.arrivalShared&&r.status==='Completed'&&recipient(r));}
 if(['Passenger','Driver'].includes(role))reports=d.reports.filter(r=>r.owner18===id18);
 return copy18({role,ride,history,reports,contacts:[],online:false,verified:false,docs:[],evidence:[],submitted:false,autoShare:false,events:ride?.events18||[],profile,profiles:{[role]:profile},roleAlerts:{[role]:d.alerts[ownKey]||[]},alerts:d.alerts[ownKey]||[],...data});
}
function load18(){const v=view18();baseline18=copy18(v);return v;}
function save18(state){
 const d=database18(),base=baseline18||view18(d),role=portalRole18,ownKey=id18||role.toLowerCase(),a=ownAccount18();
 if(a){const p=d.people[id18]|| (role==='Driver'?{online:false,verified:false,submitted:false,docs:[],evidence:[],driverGender:'Male',driverVehicle:'',verificationReason:'',contacts:[]}:{contacts:[],autoShare:false});const fields=role==='Driver'?['online','verified','submitted','docs','evidence','driverGender','driverVehicle','verificationReason','contacts']:['contacts','autoShare'];for(const k of fields){if(!same18(state[k],base[k])){if(state[k]===undefined)delete p[k];else p[k]=copy18(state[k]);}}const profile=state.profiles?.[role]||state.profile;if(profile&&!same18(profile,base.profiles?.[role])){p.profile={...profile,email:a.email};if(validPhone18(profile.phone)&&profile.phone!==a.phone){const list=accountList18();const entry=list.find(x=>x.id===id18);if(entry&&!list.some(x=>x.id!==id18&&x.role===a.role&&x.phone===profile.phone)){entry.phone=profile.phone;localStorage.setItem(ACCOUNTS18,JSON.stringify(list));}}}d.people[id18]=p;}
 const r=state.ride,old=base.ride;
 if(role==='Passenger'){
  if(r&&(!old||r.id!==old.id)){if(!d.rides[r.id]){r.passengerId18=id18;r.passengerName18=state.profiles?.Passenger?.name||a?.name||'Passenger';d.rides[r.id]=copy18(r);}d.current[id18]=r.id;}
  if(!r&&old){if(d.current[id18]===old.id){if(old.status==='Requested'&&d.rides[old.id]?.status==='Requested')delete d.rides[old.id];delete d.current[id18];}}
 }
 if(r&&d.rides[r.id]&&['Passenger','Driver'].includes(role)){
  const live=d.rides[r.id];const own=role==='Passenger'?live.passengerId18===id18:live.driverId18===id18;
  if(role==='Driver'&&live.status==='Requested'&&r.status==='Requested'&&old?.id===r.id){const o={counter:r.counter||null,manualOffer:!!r.manualOffer,declined:!!r.declined};if(['counter','manualOffer','declined'].some(k=>!same18(r[k],old[k]))){live.offers18={...(live.offers18||{}),[id18]:o};}}
  else if(own&&old?.id===r.id){for(const k of new Set([...Object.keys(r),...Object.keys(old)])){if(['passengerId18','passengerName18','offers18','events18'].includes(k))continue;if(!same18(r[k],old[k])){if(r[k]===undefined)delete live[k];else live[k]=copy18(r[k]);}}}
  if((own||role==='Driver'&&live.driverId18===id18)&&!same18(state.events,base.events)){live.events18=copy18(state.events);}
  if(live.status==='Completed'&&live.arrivalShared&&!live.arrivalRecipients18)live.arrivalRecipients18=copy18(live.recipients||[]);
 }
 // Existing notifications target roles; map them to the actual trip parties or the admin queue.
 const route=r||old;for(const [target,list] of Object.entries(state.roleAlerts||{})){
  if(same18(list,base.roleAlerts?.[target]||[]))continue;const key=target===role?ownKey:target==='Admin'?'admin':target==='Passenger'?route?.passengerId18:target==='Driver'?route?.driverId18:null;if(!key)continue;
  const previous=base.roleAlerts?.[target]||[];if(target===role)d.alerts[key]=copy18(list).slice(0,50);else{let add=[...list];const tail=previous.length?list.findIndex((_,i)=>same18(list.slice(i),previous.slice(0,list.length-i))):-1;if(tail>=0)add=list.slice(0,tail);d.alerts[key]=[...add,...(d.alerts[key]||[])].slice(0,50);}
 }
 if(role==='Admin'){if(!same18(state.reports,base.reports))d.reports=copy18(state.reports);d.lastResolved=state.lastResolved??null;}else if(['Passenger','Driver'].includes(role)&&!same18(state.reports,base.reports)){for(let i=0;i<state.reports.length;i++){const report=state.reports[i];if(i>=base.reports.length){report.id18=report.id18||crypto.randomUUID();report.owner18=id18;d.reports.push(copy18(report));}else if(!same18(report,base.reports[i])&&report.id18){const index=d.reports.findIndex(x=>x.id18===report.id18&&x.owner18===id18);if(index>=0)d.reports[index]=copy18(report);}}}
 writeDatabase18(d);baseline18=copy18(state);
}

window.addEventListener('click',e=>{const el=e.target.closest('[data-act],[data-select9],[data-confirm9],[data-comm],[data-call10],[data-quick8],[data-pay13],[data-post10],[data-safety17]');if(!el||typeof s==='undefined'||!['Passenger','Driver'].includes(portalRole18))return;const act=el.dataset.act?.split(':')[0],isTrip=['arrive','pin','finish','advance','deviation','chat','edit','editbooking','cancel','cancelyes','counter','decline','driveraccept','counteraccept','counteryes','receipt','share','toggleShare','check','safe','copy'].includes(act)||el.hasAttribute('data-select9')||el.hasAttribute('data-confirm9')||el.hasAttribute('data-comm')||el.hasAttribute('data-call10')||el.hasAttribute('data-quick8')||el.hasAttribute('data-pay13')||el.hasAttribute('data-post10')||['share','checklist','mismatch'].includes(el.dataset.safety17);if(!isTrip)return;const latest=view18();if(latest.ride?.id!==s.ride?.id||latest.ride?.status!==s.ride?.status||latest.ride?.payment!==s.ride?.payment){e.preventDefault();e.stopImmediatePropagation();if($('modal').open)$('modal').close();refresh10();render();note('Trip changed. Review the current screen before trying again.');}},true);
window.addEventListener('submit',e=>{if(typeof s==='undefined'||!['Passenger','Driver'].includes(portalRole18))return;const f=e.target.id;if(['accountform','driverprofile'].includes(f)){const input=document.getElementById('accountphone')||document.getElementById('driverphone');if(!input||!validPhone18(input.value)||accountList18().some(a=>a.id!==id18&&a.role===document.body.dataset.portal&&a.phone===input.value)){e.preventDefault();e.stopImmediatePropagation();if(input){input.setCustomValidity(validPhone18(input.value)?'This demo number is already registered for this role.':'Enter exactly 11 digits starting with 03.');input.reportValidity();}return;}}if(!['registration','booking','counterform','pinform','editform','pay13','rating10','postreport10','checklist17','chat8form'].includes(f))return;const latest=view18();if(f==='registration'){if(busy18(database18(),id18)){$('docerr').textContent='Complete your assigned trip and its payment before changing verification details.';e.preventDefault();e.stopImmediatePropagation();}return;}if(latest.ride?.id!==s.ride?.id||latest.ride?.status!==s.ride?.status||latest.ride?.payment!==s.ride?.payment){e.preventDefault();e.stopImmediatePropagation();if($('modal').open)$('modal').close();refresh10();render();note('Trip changed. Review the current screen before trying again.');}},true);
