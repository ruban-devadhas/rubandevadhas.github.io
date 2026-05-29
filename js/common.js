
document.addEventListener('DOMContentLoaded',()=>{
 let btn=document.getElementById('scrollTopBtn');
 if(!btn){
   btn=document.createElement('button');
   btn.id='scrollTopBtn';
   btn.innerHTML='⬆';
   document.body.appendChild(btn);
 }
 window.addEventListener('scroll',()=>{
   btn.style.display=window.scrollY>200?'block':'none';
 });
 btn.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
});
