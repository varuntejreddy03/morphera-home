
const b=document.querySelector('.menuBtn'),n=document.querySelector('nav.links');
if(b){b.addEventListener('click',()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)});}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&n){n.classList.remove('open')}});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('in')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const f=document.querySelector('form.enquiry');
if(f){f.addEventListener('submit',e=>{e.preventDefault();const d=new FormData(f);
const msg=`Hello Morphera Home, I am ${d.get('name')}. I want to enquire about: ${d.get('product')}. My air fryer size: ${d.get('size')||'not sure'}. ${d.get('message')||''}`;
window.open('https://wa.me/919059878774?text='+encodeURIComponent(msg),'_blank');});}
