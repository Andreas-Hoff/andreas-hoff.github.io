
const modal=document.getElementById('figure-dialog');const large=document.getElementById('large-image');const caption=document.getElementById('dialog-caption');let lastFocus=null;document.querySelectorAll('button.zoom').forEach(button=>button.addEventListener('click',()=>{lastFocus=button;const picture=button.querySelector('img');large.src=picture.src;large.alt=picture.alt;caption.textContent=button.dataset.caption||'';modal.showModal();document.getElementById('close-dialog').focus()}));document.getElementById('close-dialog').addEventListener('click',()=>modal.close());modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});modal.addEventListener('close',()=>lastFocus&&lastFocus.focus());


function followOldLink(){
 const id=location.hash.slice(1);
 const card=Array.from(document.querySelectorAll('.project-card')).find(a=>a.dataset.project===id);
 if(card) location.replace(card.href);
}
followOldLink();
window.addEventListener('hashchange',followOldLink);
if(document.getElementById('featured-link')){
(()=>{
 const link=document.getElementById('featured-link'),media=document.getElementById('featured-media'),title=document.getElementById('featured-title'),toggle=document.getElementById('rotation');
 const slides=['robotics','analog','quadcopter','digital','inverter','communications','hvdc','power-flow'].map(id=>document.querySelector('.project-card[data-project="'+id+'"]'));
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let i=0,playing=!motion.matches,timer;
 function update(){
   clearInterval(timer);
   const label=playing?'Pause slideshow':'Play slideshow';
   toggle.title=label;toggle.setAttribute('aria-label',label);toggle.textContent=playing?'Ⅱ':'▶';
   if(playing&&!document.hidden)timer=setInterval(()=>{
     if(!link.getClientRects().length||document.activeElement===link)return;
     i=(i+1)%slides.length;
     const card=slides[i],picture=card.querySelector('.card-media').cloneNode(true);
     picture.querySelectorAll('img').forEach(im=>im.loading='eager');
     picture.classList.add('fade-photo');media.replaceChildren(picture);
     title.textContent=card.querySelector('h3').textContent;link.href=card.getAttribute('href');
   },5000);
 }
 toggle.hidden=false;toggle.onclick=()=>{playing=!playing;update()};
 document.addEventListener('visibilitychange',update);
 motion.addEventListener('change',()=>{playing=!motion.matches;update()});
 update();
})();

}
