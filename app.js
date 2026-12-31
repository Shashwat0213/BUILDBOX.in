const grid=document.getElementById('projectGrid');
const searchInput=document.getElementById('searchInput');
const emptyState=document.getElementById('emptyState');
const dialog=document.getElementById('projectDialog');
const dialogContent=document.getElementById('dialogContent');
let allProjects=[],activeFilter='all';

const safeUrl=(url)=>url && /^https:\/\/(?!.*(?:javascript|data):)/i.test(url) ? url : '';
function link(label,url,primary=false){const safe=safeUrl(url);return safe?`<a class="small-link ${primary?'primary-link':''}" href="${safe}" target="_blank" rel="noopener noreferrer">${label} ↗</a>`:''}
function renderProjects(){
 const q=searchInput.value.trim().toLowerCase();
 const items=allProjects.filter(p=>(activeFilter==='all'||p.category===activeFilter||p.tags?.includes(activeFilter)) && [p.name,p.description,...(p.tags||[])].join(' ').toLowerCase().includes(q));
 grid.innerHTML=items.map(p=>`<article class="project-card">
  <div class="card-visual ${p.visual||''}"><span class="monogram">${p.monogram||'BB'}</span></div>
  <div class="card-body"><div class="card-meta"><span class="category">${p.category==='ai'?'AI PROJECT':p.category}</span><span class="status">${p.status||'Project'}</span></div>
  <h3>${p.name}</h3><p>${p.description}</p>
  <div class="card-actions">${link('Visit',p.website,true)}${link('Download',p.download)}<button class="small-link details-button" data-id="${p.id}">Details +</button></div></div></article>`).join('');
 emptyState.hidden=items.length!==0;
 grid.querySelectorAll('.details-button').forEach(btn=>btn.addEventListener('click',()=>openDetails(btn.dataset.id)));
}
function openDetails(id){
 const p=allProjects.find(x=>x.id===id);if(!p)return;
 dialogContent.innerHTML=`<div class="eyebrow">${p.category.toUpperCase()} / PROJECT</div><h2>${p.name}</h2><p>${p.details||p.description}</p><p><strong>Status:</strong> ${p.status||'Project'} ${p.version?`· ${p.version}`:''}</p><div class="dialog-links">${link('Visit website',p.website,true)}${link('Download app',p.download)}${link('Source code',p.source)}</div>`;
 dialog.showModal();
}
document.getElementById('dialogClose').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');activeFilter=btn.dataset.filter;renderProjects()}));
searchInput.addEventListener('input',renderProjects);
document.getElementById('menuToggle').addEventListener('click',()=>{const nav=document.getElementById('navLinks');nav.classList.toggle('open');document.getElementById('menuToggle').setAttribute('aria-expanded',nav.classList.contains('open'))});
document.querySelectorAll('#navLinks a').forEach(a=>a.addEventListener('click',()=>document.getElementById('navLinks').classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
fetch('data/projects.json').then(r=>{if(!r.ok)throw Error('Could not load project data');return r.json()}).then(data=>{
 allProjects=data.projects||[];document.getElementById('websiteCount').textContent=String(allProjects.filter(p=>p.website).length).padStart(2,'0');
 document.getElementById('appCount').textContent=String(allProjects.filter(p=>p.download||p.tags?.includes('app')).length).padStart(2,'0');
 document.getElementById('milestoneCount').textContent=String((data.milestones||[]).length).padStart(2,'0');
 document.getElementById('timeline').innerHTML=(data.milestones||[]).map(m=>`<article class="milestone"><span class="milestone-type">${m.type}</span><div><h3>${m.title}</h3><p>${m.description}</p></div></article>`).join('');
 renderProjects();
}).catch(err=>{grid.innerHTML='<p class="empty-state">Project catalogue could not be loaded. Please check data/projects.json.</p>';console.error(err)});
