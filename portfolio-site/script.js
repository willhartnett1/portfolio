// Smooth scroll nav
document.querySelectorAll('[data-scroll]').forEach(btn=>{
  btn.addEventListener('click', e=>{
    const target = document.querySelector(btn.dataset.scroll);
    if(target){ target.scrollIntoView({behavior:'smooth'}) }
  })
});

// Load projects from JSON
const grid = document.getElementById('grid');
const filtersEl = document.getElementById('filters');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalRole  = document.getElementById('modalRole');
const modalDesc  = document.getElementById('modalDesc');
const modalTags  = document.getElementById('modalTags');
const modalLinks = document.getElementById('modalLinks');
const modalMedia = document.getElementById('modalMedia');

let allProjects = [];
let activeFilter = 'All';

function tagButton(name){
  const b = document.createElement('button');
  b.className = 'nav-link';
  b.textContent = name;
  b.addEventListener('click', ()=>{
    activeFilter = name;
    renderGrid();
    document.querySelectorAll('.filters .nav-link').forEach(n=>n.classList.remove('active'));
    b.classList.add('active');
  });
  return b;
}

function fitTags(projects){
  const tags = new Set(['All']);
  projects.forEach(p => (p.tags||[]).forEach(t=>tags.add(t)));
  filtersEl.innerHTML = '';
  [...tags].forEach((t,i)=>{
    const btn = tagButton(t);
    if(i===0) btn.classList.add('active');
    filtersEl.appendChild(btn);
  });
}

function renderGrid(){
  grid.setAttribute('aria-busy', 'true');
  grid.innerHTML = '';
  const tmpl = document.getElementById('card-template');
  const filtered = activeFilter==='All' ? allProjects : allProjects.filter(p=>p.tags?.includes(activeFilter));
  filtered.forEach(p=>{
    const node = tmpl.content.cloneNode(true);
    const img = node.querySelector('.thumb-img');
    const title = node.querySelector('.card-title');
    const role = node.querySelector('.card-role');
    const badge = node.querySelector('.thumb-badge');
    const tags = node.querySelector('.card-tags');
    img.src = p.thumbnail || 'assets/placeholder.jpg';
    img.alt = p.title + ' thumbnail';
    title.textContent = p.title;
    role.textContent = p.role || '';
    badge.textContent = p.year || '';
    (p.tags||[]).forEach(t=>{
      const span = document.createElement('span');
      span.className = 'tag';
      span.textContent = t;
      tags.appendChild(span);
    });
    node.querySelector('[data-modal="open"]').addEventListener('click', ()=>openModal(p));
    grid.appendChild(node);
  });
  grid.removeAttribute('aria-busy');
}

function openModal(p){
  modalTitle.textContent = p.title;
  modalRole.textContent  = p.role || '';
  modalDesc.textContent  = p.description || '';
  modalTags.innerHTML = '';
  (p.tags||[]).forEach(t=>{
    const span = document.createElement('span');
    span.className = 'tag'; span.textContent = t; modalTags.appendChild(span);
  });
  modalLinks.innerHTML = '';
  if(p.links){
    for(const [label,url] of Object.entries(p.links)){
      const a = document.createElement('a');
      a.href = url; a.target='_blank'; a.rel='noopener';
      a.className='link'; a.textContent = label;
      modalLinks.appendChild(a);
    }
  }
  modalMedia.innerHTML = '';
  if(p.embed){
    const wrap = document.createElement('div');
    wrap.style.width = '100%'; wrap.style.aspectRatio = '16/9';
    wrap.innerHTML = p.embed; // trusted HTML you paste (e.g., Vimeo/YouTube iframe)
    modalMedia.appendChild(wrap);
  }else if(p.still){
    const img = document.createElement('img');
    img.src = p.still; img.alt = p.title + ' still'; img.style.width='100%';
    modalMedia.appendChild(img);
  }else{
    const img = document.createElement('img');
    img.src = p.thumbnail || 'assets/placeholder.jpg';
    img.alt = p.title + ' image'; img.style.width='100%';
    modalMedia.appendChild(img);
  }
  modal.setAttribute('aria-hidden','false');
  document.body.style.overflow = 'hidden';
}

document.querySelectorAll('[data-modal="close"]').forEach(btn=>{
  btn.addEventListener('click', closeModal);
});
function closeModal(){
  modal.setAttribute('aria-hidden','true');
  modalMedia.innerHTML = '';
  document.body.style.overflow = '';
}

document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape' && modal.getAttribute('aria-hidden')==='false'){
    closeModal();
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Fetch projects
fetch('content/works.json')
  .then(r=>r.json())
  .then(data=>{
    allProjects = data.projects || [];
    fitTags(allProjects);
    renderGrid();
  })
  .catch(err=>{
    console.error('Could not load works.json', err);
    grid.innerHTML = '<p style="color:#9aa1ad">Add your projects to <code>content/works.json</code> to see them here.</p>';
  });
