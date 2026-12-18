let i=0;
function move(d){
  const s=document.querySelector('.slides');
  if(!s)return;
  const n=s.children.length;
  i=(i+d+n)%n;
  s.style.transform='translateX(-'+i*100+'%)';
}
if(document.querySelector('.slides'))setInterval(()=>move(1),4000);

const obs=new IntersectionObserver(es=>{
  es.forEach(e=>{
    if(!e.isIntersecting)return;
    e.target.classList.add('show');
    if(e.target.classList.contains('stat')){
      const c=e.target.querySelector('.count'),to=+c.dataset.to;
      let n=0;
      const t=setInterval(()=>{n+=Math.ceil(to/50);if(n>=to){n=to;clearInterval(t)}c.textContent=n},30);
    }
    obs.unobserve(e.target);
  });
},{threshold:.2});
document.querySelectorAll('.reveal,.stat').forEach(el=>obs.observe(el));
