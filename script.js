const menuButton=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰'});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰'}));
document.getElementById('year').textContent=new Date().getFullYear();
const photos=[
['assets/memory-1.webp','The little celebrations'],['assets/memory-2.webp','A moment to remember'],['assets/memory-3.webp','Movie-day memories'],['assets/memory-4.webp','On the way together'],['assets/memory-5.webp','DPRY day'],['assets/memory-6.webp','The cake-cutting crew'],['assets/memory-7.webp','A different angle'],['assets/memory-8.webp','Out in the open'],['assets/memory-9.webp','One more memory']];
const lightbox=document.getElementById('lightbox');const lbImg=lightbox.querySelector('img');const caption=lightbox.querySelector('figcaption');let current=0;
function showPhoto(i){current=(i+photos.length)%photos.length;lbImg.src=photos[current][0];lbImg.alt=photos[current][1];caption.textContent=photos[current][1];lightbox.classList.add('open');lightbox.setAttribute('aria-hidden','false');document.body.style.overflow='hidden'}
function closePhoto(){lightbox.classList.remove('open');lightbox.setAttribute('aria-hidden','true');document.body.style.overflow=''}
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>showPhoto(Number(item.dataset.index))));
lightbox.querySelector('.lightbox-close').addEventListener('click',closePhoto);
lightbox.querySelector('.lightbox-prev').addEventListener('click',()=>showPhoto(current-1));
lightbox.querySelector('.lightbox-next').addEventListener('click',()=>showPhoto(current+1));
lightbox.addEventListener('click',e=>{if(e.target===lightbox)closePhoto()});
document.addEventListener('keydown',e=>{if(!lightbox.classList.contains('open'))return;if(e.key==='Escape')closePhoto();if(e.key==='ArrowLeft')showPhoto(current-1);if(e.key==='ArrowRight')showPhoto(current+1)});
