(()=>{const links=[...document.querySelectorAll('.hb-tabs a')];if(!links.length||!('IntersectionObserver' in window))return;
const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));let current=null;
const set=id=>{if(id===current)return;current=id;links.forEach(a=>a.removeAttribute('aria-current'));
 const a=map.get(id);if(!a)return;a.setAttribute('aria-current','true');
 const bar=a.parentElement;bar.scrollTo({left:a.offsetLeft-(bar.clientWidth-a.offsetWidth)/2,behavior:'smooth'});};
const seen=new Map();
const io=new IntersectionObserver(es=>{es.forEach(e=>seen.set(e.target.id,e.isIntersecting));
 const first=[...map.keys()].find(id=>seen.get(id));if(first)set(first);},{rootMargin:'-80px 0px -55% 0px'});
map.forEach((a,id)=>{const el=document.getElementById(id);if(el)io.observe(el);});})();
