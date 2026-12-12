'use strict';
// Classroom storage only. Do not use real credentials or identity data.
const ACCOUNTS18='safeher_accounts_v18', WORKSPACE18='safeher_workspace_v18';
const copy18=x=>JSON.parse(JSON.stringify(x));
function readJSON18(key,fallback){try{return JSON.parse(localStorage.getItem(key)||'null')||fallback;}catch{return fallback;}}
const validPhone18=value=>/^03\d{9}$/.test(String(value||''));
function localPhone18(value){const v=String(value||'').replace(/[\s()-]/g,'');return /^\+?923\d{9}$/.test(v)?'0'+v.replace(/^\+?92/,''):validPhone18(v)?v:'';}
function accountList18(){let a=readJSON18(ACCOUNTS18,null);if(a&&Array.isArray(a))return a.map(x=>({...x,phone:localPhone18(x.phone)||x.phone||''}));const old=readJSON18('safeher_demo_accounts_v12',{});a=Object.entries(old).filter(([role,x])=>['passenger','driver'].includes(role)&&x?.id&&x.email&&x.hash&&x.salt).map(([role,x])=>({...x,role,phone:localPhone18(x.phone)}));localStorage.setItem(ACCOUNTS18,JSON.stringify(a));return a;}
function accountId18(){return sessionStorage.getItem('safeher_demo_account_id')||'';}
function ownAccount18(role=document.body.dataset.portal){return accountList18().find(a=>a.id===accountId18()&&a.role===role);}
function database18(){const d=readJSON18(WORKSPACE18,{});return {people:d.people||{},rides:d.rides||{},current:d.current||{},alerts:d.alerts||{},reports:d.reports||[],lastResolved:d.lastResolved??null};}
function writeDatabase18(d){localStorage.setItem(WORKSPACE18,JSON.stringify(d));}
function person18(d,a){const p=d.people[a?.id]||{};return {online:false,verified:false,submitted:false,docs:[],evidence:[],driverGender:'Male',driverVehicle:'',contacts:[],...p,contacts:[...new Set((p.contacts||[]).map(localPhone18).filter(Boolean))],profile:{name:a?.name||'Demo account',email:a?.email||'',phone:a?.phone||'',...(p.profile||{}),phone:localPhone18(p.profile?.phone||a?.phone)||p.profile?.phone||a?.phone||''}};}
function busy18(d,id){return Object.values(d.rides).some(r=>r.driverId18===id&&(['Confirmed','Arrived','In progress'].includes(r.status)||(r.status==='Completed'&&!r.payment)));}
function driverOffers18(d,r){if(!r||r.status!=='Requested')return [];let list=accountList18().filter(a=>a.role==='driver').flatMap(a=>{const p=person18(d,a),o=r.offers18?.[a.id]||{};if(!p.verified||!p.online||!p.driverVehicle||!['Female','Male'].includes(p.driverGender)||busy18(d,a.id)||o.declined)return [];return [{id:a.id,name:p.profile.name,gender:p.driverGender,vehicle:p.driverVehicle,rating:'New',eta:6,fare:Number(o.counter||r.fare)}];});const pref=r.preference||(r.female?'only':'any');if(r.noFemaleDemo||pref==='only')list=list.filter(a=>r.noFemaleDemo?a.gender!=='Female':true);if(pref==='only')list=list.filter(a=>a.gender==='Female');if(pref==='prefer')list.sort((a,b)=>Number(b.gender==='Female')-Number(a.gender==='Female'));return list;}
// Strict local-format input; international conversion occurs only when constructing handoff links.
function attachPhone18(el){
 if(!el||el.dataset.phone18)return;
 el.dataset.phone18='1';el.maxLength=11;el.inputMode='numeric';el.pattern='03[0-9]{9}';
 el.title='Enter exactly 11 digits starting with 03 (e.g. 03001234567)';
 const validate=()=>{const raw=el.value;const local=localPhone18(raw);if(local&&local!==raw)el.value=local;el.setCustomValidity(el.value&&!validPhone18(el.value)?'Enter exactly 11 digits starting with 03.':'');};
 validate();el.addEventListener('input',validate);el.addEventListener('change',validate);
 el.addEventListener('paste',e=>{const raw=e.clipboardData?.getData('text');if(raw==null)return;e.preventDefault();const local=localPhone18(raw);if(!local){el.setCustomValidity('Paste a complete 11-digit Pakistani mobile number starting with 03.');el.reportValidity();return;}el.value=local;el.dispatchEvent(new Event('input',{bubbles:true}));});
}
