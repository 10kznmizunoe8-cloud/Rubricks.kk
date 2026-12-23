
const header=document.querySelector('header');
addEventListener('scroll',()=>header.classList.toggle('scrolled',scrollY>40),{passive:true});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

const hv=document.querySelector('.hero-visual img');
if(hv && !matchMedia('(prefers-reduced-motion: reduce)').matches){
  const par=()=>{const r=hv.parentElement.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight-r.top)/(innerHeight+r.height)));hv.style.transform=`translateY(${-18*p}%)`;};
  addEventListener('scroll',par,{passive:true});par();
}
