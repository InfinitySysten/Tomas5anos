const CONFIG={mapUrl:'https://maps.google.com/?q=rua+quinze+de+novembro,828,são+francisco,catanduva-sp'};

const mapLink=document.getElementById('mapLink');
if(mapLink) mapLink.href=CONFIG.mapUrl;

const menuToggle=document.querySelector('.menu-toggle');
const mobileNav=document.querySelector('.mobile-nav');
menuToggle?.addEventListener('click',()=>{const open=mobileNav.classList.toggle('open');menuToggle.setAttribute('aria-expanded',String(open));menuToggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
mobileNav?.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{mobileNav.classList.remove('open');menuToggle?.setAttribute('aria-expanded','false')}));

const grid=document.getElementById('photoGrid');
const photos=[...document.querySelectorAll('.photo')];
const dots=document.getElementById('galleryDots');
let current=0;
function visibleCount(){return window.matchMedia('(max-width:520px)').matches?1:3}
function updateGallery(){const count=visibleCount();photos.forEach((photo,index)=>photo.style.opacity=(window.matchMedia('(max-width:520px)').matches&&index!==current)?'0.55':'1');dots?.querySelectorAll('button').forEach((dot,index)=>dot.classList.toggle('active',index===Math.floor(current/count)));}
function moveGallery(direction){const count=visibleCount();current=(current+direction+photos.length)%photos.length;const mobile=window.matchMedia('(max-width:520px)').matches;const step=mobile?1:Math.min(count,photos.length);const target=(Math.floor(current/step)*step)%photos.length;const targetPhoto=photos[target];if(grid&&targetPhoto){const left=mobile?targetPhoto.offsetLeft:targetPhoto.offsetLeft-(grid.clientWidth-targetPhoto.clientWidth)/2;grid.scrollTo({left,behavior:'smooth'})}current=target;updateGallery()}
photos.forEach((_,index)=>{const dot=document.createElement('button');dot.type='button';dot.setAttribute('aria-label',`Ir para grupo de fotos ${index+1}`);dot.addEventListener('click',()=>{current=index;moveGallery(0)});dots?.appendChild(dot)});
document.getElementById('prevPhoto')?.addEventListener('click',()=>moveGallery(-1));document.getElementById('nextPhoto')?.addEventListener('click',()=>moveGallery(1));window.addEventListener('resize',updateGallery);updateGallery();
let carouselTimer=setInterval(()=>moveGallery(1),5000);grid?.addEventListener('pointerdown',()=>clearInterval(carouselTimer));

const lightbox=document.getElementById('lightbox');const lightboxImage=document.getElementById('lightboxImage');const lightboxCaption=document.getElementById('lightboxCaption');let lightboxIndex=0;
function openLightbox(index){lightboxIndex=index;const button=photos[index]?.querySelector('.photo-button');if(!button)return;lightboxImage.src=button.dataset.full;lightboxImage.alt=button.querySelector('img')?.alt||'';lightboxCaption.textContent=button.dataset.caption||'';lightbox.hidden=false;document.body.classList.add('no-scroll');document.getElementById('closeLightbox').focus()}
function closeLightbox(){lightbox.hidden=true;document.body.classList.remove('no-scroll')}
function changeLightbox(direction){lightboxIndex=(lightboxIndex+direction+photos.length)%photos.length;openLightbox(lightboxIndex)}
photos.forEach((photo,index)=>photo.querySelector('.photo-button')?.addEventListener('click',()=>openLightbox(index)));
document.getElementById('closeLightbox')?.addEventListener('click',closeLightbox);document.getElementById('lightboxPrev')?.addEventListener('click',()=>changeLightbox(-1));document.getElementById('lightboxNext')?.addEventListener('click',()=>changeLightbox(1));lightbox?.addEventListener('click',event=>{if(event.target===lightbox)closeLightbox()});document.addEventListener('keydown',event=>{if(lightbox?.hidden)return;if(event.key==='Escape')closeLightbox();if(event.key==='ArrowLeft')changeLightbox(-1);if(event.key==='ArrowRight')changeLightbox(1)});

const video=document.getElementById('flashback');const placeholder=document.getElementById('videoPlaceholder');video?.addEventListener('loadedmetadata',()=>{video.style.display='block';placeholder.style.display='none'});video?.addEventListener('error',()=>{video.style.display='none';placeholder.style.display='grid'});
