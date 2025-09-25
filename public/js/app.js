import { openDB, addNote, getAllNotes, deleteNote } from './db.js';
const form=document.getElementById('noteForm'); const list=document.getElementById('list'); const installBtn=document.getElementById('installBtn');
let deferredPrompt=null;
window.addEventListener('beforeinstallprompt',(e)=>{e.preventDefault(); deferredPrompt=e; installBtn.hidden=false;});
installBtn.addEventListener('click', async ()=>{installBtn.hidden=true; if(deferredPrompt){deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt=null;}});
function render(notes){list.innerHTML=notes.map(n=>`<article class="note"><h3>${n.title}</h3><p>${n.content}</p><button data-id="${n.id}">Xóa</button></article>`).join('');}
async function refresh(){const notes=await getAllNotes(); render(notes);}
form.addEventListener('submit', async (e)=>{e.preventDefault(); const title=document.getElementById('title').value.trim(); const content=document.getElementById('content').value.trim();
if(!title||!content) return; await addNote(title,content); form.reset(); refresh();});
list.addEventListener('click', async (e)=>{const id=e.target.dataset.id; if(id){await deleteNote(Number(id)); refresh();}});
openDB().then(refresh);