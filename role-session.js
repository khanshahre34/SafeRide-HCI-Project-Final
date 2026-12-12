'use strict';
// Frontend-only role session. Never treat this as server authentication.
const portalNames=['passenger','driver','admin','tracking'];
const rolePortal=document.body.dataset.portal;
function endRoleSession(){for(const p of portalNames)sessionStorage.removeItem('safeher_portal_'+p);sessionStorage.removeItem('safeher_active_portal');sessionStorage.removeItem('safeher_demo_account_id');sessionStorage.removeItem('safeher_booking_draft');}
function enterRole(p,name,id){endRoleSession();sessionStorage.setItem('safeher_active_portal',p);if(id)sessionStorage.setItem('safeher_demo_account_id',id);sessionStorage.setItem('safeher_portal_'+p,name);try{const records=JSON.parse(localStorage.getItem('safeher_accounts')||'{}');records[p]={name,seen:new Date().toISOString()};localStorage.setItem('safeher_accounts',JSON.stringify(records));}catch{}location.replace(p+'.html');}
function allowedPortal(){if(['passenger','driver'].includes(rolePortal)){try{const a=ownAccount18(rolePortal);if(!a||a.id!==sessionStorage.getItem('safeher_demo_account_id'))return false;}catch{return false;}}return sessionStorage.getItem('safeher_active_portal')===rolePortal&&!!sessionStorage.getItem('safeher_portal_'+rolePortal);}
if(rolePortal&&!allowedPortal()){document.documentElement.style.visibility='hidden';location.replace(rolePortal+'-login.html');}
if(rolePortal)window.addEventListener('pageshow',()=>{if(!allowedPortal())location.replace(rolePortal+'-login.html');});
