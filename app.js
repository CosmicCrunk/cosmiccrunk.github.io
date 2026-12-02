let siteData;
const get=(o,p)=>p.split('.').reduce((a,k)=>a&&a[k],o);
function fill(data){
  document.querySelectorAll('[data-content]').forEach(el=>{const v=get(data,el.dataset.content);if(v!==undefined)el.textContent=v});
  document.title=data.brand.name+' | Music & Licensing';
  document.getElementById('services').innerHTML=data.home.services.map((s,i)=>`<article class="card"><span>0${i+1}</span><h2>${s.title}</h2><p>${s.text}</p></article>`).join('');
  document.getElementById('releases').innerHTML=data.music.releases.map(r=>`<article class="release"><span>${r.artist}</span><strong>${r.title}</strong><span>${r.type}</span><span>${r.year}</span></article>`).join('');
  document.getElementById('process').innerHTML=data.about.process.map(p=>`<li>${p}</li>`).join('');
  const email=document.getElementById('contact-email');email.textContent=data.contact.email;email.href='mailto:'+data.contact.email;
}
function route(){const key=location.hash.slice(1)||'home';document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===key));document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+key));document.getElementById('site-nav').classList.remove('open');document.querySelector('.menu-toggle').setAttribute('aria-expanded','false');window.scrollTo(0,0)}
fetch('content.json').then(r=>{if(!r.ok)throw Error();return r.json()}).then(d=>{siteData=d;fill(d);route()}).catch(()=>document.body.innerHTML='<main style="padding:3rem;font-family:Arial"><h1>Content could not be loaded</h1><p>Serve this folder through a web server or GitHub Pages. Opening index.html directly from your computer may block content.json.</p></main>');
window.addEventListener('hashchange',route);
document.querySelector('.menu-toggle').addEventListener('click',e=>{const n=document.getElementById('site-nav');n.classList.toggle('open');e.currentTarget.setAttribute('aria-expanded',String(n.classList.contains('open')))});
document.getElementById('contact-form').addEventListener('submit',async e=>{e.preventDefault();const status=document.getElementById('form-status');const endpoint=siteData.contact.formEndpoint;if(!endpoint){status.textContent='Template mode: add a Formspree endpoint in content.json to activate submissions.';return}status.textContent='Sending…';try{const r=await fetch(endpoint,{method:'POST',body:new FormData(e.currentTarget),headers:{Accept:'application/json'}});if(!r.ok)throw Error();status.textContent='Thank you. Your enquiry has been sent.';e.currentTarget.reset()}catch{status.textContent='The message could not be sent. Please email us directly.'}});
