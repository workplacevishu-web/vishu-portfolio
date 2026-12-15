const menuBtn=document.getElementById('menuBtn'),navlinks=document.getElementById('navlinks');
if(menuBtn && navlinks){
  menuBtn.addEventListener('click',()=>navlinks.classList.toggle('open'));
  navlinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>navlinks.classList.remove('open')));
}
const year=document.getElementById('year');
if(year) year.textContent=new Date().getFullYear();

if ('IntersectionObserver' in window) {
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{
    if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}
  }),{threshold:.12});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
}

// Character follows the pointer smoothly. The CSS transform consumes these values;
// the idle float animation is disabled so it cannot fight the cursor movement.
(() => {
 const hero=document.querySelector('.hero');
 const character=document.querySelector('.hero-orbit');
 if(!hero || !character || !window.matchMedia('(pointer:fine)').matches) return;
 let targetX=0,targetY=0,currentX=0,currentY=0,frame=0;
 const strength=26;
 const animate=()=>{
   currentX+=(targetX-currentX)*.12;
   currentY+=(targetY-currentY)*.12;
   character.style.setProperty('--cursor-x',currentX.toFixed(2)+'px');
   character.style.setProperty('--cursor-y',currentY.toFixed(2)+'px');
   if(Math.abs(targetX-currentX)>.12 || Math.abs(targetY-currentY)>.12){
     frame=requestAnimationFrame(animate);
   } else { frame=0; }
 };
 hero.addEventListener('pointermove',event=>{
   const rect=hero.getBoundingClientRect();
   const nx=((event.clientX-rect.left)/rect.width-.5)*2;
   const ny=((event.clientY-rect.top)/rect.height-.5)*2;
   targetX=Math.max(-1,Math.min(1,nx))*strength;
   targetY=Math.max(-1,Math.min(1,ny))*strength;
   if(!frame) frame=requestAnimationFrame(animate);
 },{passive:true});
 hero.addEventListener('pointerleave',()=>{
   targetX=0;targetY=0;
   if(!frame) frame=requestAnimationFrame(animate);
 },{passive:true});
})();
