const demoManga=[{title:'Bokutachi',genre:'Action',chapter:'Chapter 10'},{title:'MangaVerse Demo',genre:'Fantasy',chapter:'Chapter 3'}];
const q=document.querySelector('#search'), out=document.querySelector('#results');
function render(){const s=q.value.trim().toLowerCase(); const rows=demoManga.filter(m=>m.title.toLowerCase().includes(s)); out.innerHTML=rows.map(m=>`<article><h2>${m.title}</h2><p>${m.genre} · ${m.chapter}</p></article>`).join('')||'<p>Tidak ditemukan.</p>'}
q.addEventListener('input',render); render();