let i=0;
function move(d){
  const s=document.querySelector('.slides');
  if(!s)return;
  const n=s.children.length;
  i=(i+d+n)%n;
  s.style.transform='translateX(-'+i*100+'%)';
}
if(document.querySelector('.slides'))setInterval(()=>move(1),4000);
