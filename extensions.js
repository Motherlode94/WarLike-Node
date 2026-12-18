// Script of extensions.html, kept in a file so that the security policy can allow scripts by origin only.
import {NODE_EXTENSION_IDS,NODE_EXTENSION_SCHEMA,NODE_EXTENSION_VERSIONS,validateNodePresetPack} from './node-extension-packs.js';
const APP="Node",ORIGIN="https://warlike-asset-stores.pages.dev",KEY='warlike.extensions.v1';
const ALLOWED=Object.fromEntries(NODE_EXTENSION_IDS.map(id=>[id,NODE_EXTENSION_SCHEMA]));
const $=id=>document.getElementById(id);const channel=new URLSearchParams(location.search).get('channel')||'';
function all(){try{const x=JSON.parse(localStorage.getItem(KEY)||'{}');return x&&typeof x==='object'&&!Array.isArray(x)?x:{}}catch{return {}}}
function save(value){localStorage.setItem(KEY,JSON.stringify(value));window.dispatchEvent(new Event('warlike:extensions-changed'))}
function render(){const list=$('list');list.replaceChildren();const records=all();const keys=Object.keys(records);if(!keys.length){$('status').textContent='Aucune extension installée.';return}$('status').textContent=keys.length+' extension(s) enregistrée(s).';for(const id of keys){const record=records[id],box=document.createElement('section');box.className='item';const name=document.createElement('h2');name.textContent=id;const meta=document.createElement('p');meta.textContent='Version '+record.version+' · '+record.schema+' · '+(record.enabled?'Activée':'Désactivée');const toggle=document.createElement('button');toggle.textContent=record.enabled?'Désactiver':'Activer';toggle.onclick=()=>{const entries=all();entries[id].enabled=!entries[id].enabled;save(entries);render()};const remove=document.createElement('button');remove.textContent='Supprimer';remove.style.marginLeft='8px';remove.onclick=()=>{const entries=all();delete entries[id];save(entries);render()};box.append(name,meta,toggle,remove);list.append(box)}}
function validate(data){
 if(data?.app!==APP||!Object.hasOwn(ALLOWED,data.id)||!NODE_EXTENSION_VERSIONS.includes(data.version))throw Error('Extension non autorisée pour '+APP);
 const payload=data.payload,expected=ALLOWED[data.id];if(!payload||typeof payload!=='object'||Array.isArray(payload)||payload.schema!==expected)throw Error('Schéma de préréglage invalide');
 const json=JSON.stringify(payload);if(json.length>65536)throw Error('Préréglage trop volumineux');
 const array=payload.presets;
 if(!Array.isArray(array)||!array.length||array.length>100)throw Error('Données du préréglage invalides');
 // Chaque graphe passe par le validateur de l'éditeur : un pack illisible est refusé ici, pas au premier usage.
 validateNodePresetPack(payload);
 return {id:data.id,version:data.version,schema:expected,enabled:true,installedAt:new Date().toISOString(),data:payload};
}
function tell(data){if(window.opener&&channel)window.opener.postMessage({...data,channel},ORIGIN)}
window.addEventListener('message',e=>{if(e.origin!==ORIGIN||e.source!==window.opener||!channel||e.data?.channel!==channel)return;
 if(e.data.type==='warlike-extension-ping-v1'){tell({type:'warlike-extension-ready-v1'});return}
 if(e.data.type!=='warlike-extension-install-v1')return;
 try{const record=validate(e.data),entries=all();entries[record.id]=record;save(entries);render();$('status').textContent='✓ '+record.id+' installé dans WarLike '+APP;tell({type:'warlike-extension-installed-v1',ok:true})}catch(error){$('status').textContent=error.message;tell({type:'warlike-extension-installed-v1',ok:false,error:error.message})}
});
render();if(window.opener&&/^[a-f0-9]{32}$/.test(channel))tell({type:'warlike-extension-ready-v1'});
