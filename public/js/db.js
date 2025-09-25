export const DB_NAME='notes-db'; export const STORE='notes'; let db;
export function openDB(){return new Promise((resolve,reject)=>{const req=indexedDB.open(DB_NAME,1);
req.onupgradeneeded=e=>{db=e.target.result;if(!db.objectStoreNames.contains(STORE)){db.createObjectStore(STORE,{keyPath:'id',autoIncrement:true})}};
req.onsuccess=e=>{db=e.target.result;resolve()}; req.onerror=e=>reject(e)});}
export function addNote(title,content){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).add({title,content,createdAt:Date.now()});
tx.oncomplete=()=>resolve(); tx.onerror=e=>reject(e)});}
export function getAllNotes(){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readonly');const req=tx.objectStore(STORE).getAll(); req.onsuccess=()=>resolve(req.result||[]); req.onerror=e=>reject(e)});}
export function deleteNote(id){return new Promise((resolve,reject)=>{const tx=db.transaction(STORE,'readwrite');tx.objectStore(STORE).delete(id); tx.oncomplete=()=>resolve(); tx.onerror=e=>reject(e)});}
