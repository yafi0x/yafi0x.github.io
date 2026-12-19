'use strict';
const PROJECTS = [
  {
    title: 'ReconX — Reconnaissance Toolkit',
    description: 'A Python-based toolkit for DNS and WHOIS lookups, passive Certificate Transparency subdomain discovery, TLS inspection, HTTPS security-header checks, and web technology fingerprinting.',
    objective: 'Practice reconnaissance and understand publicly observable information during authorized security assessments.',
    methodology: 'Combines passive data sources and targeted HTTPS checks, with CLI and PySide6 desktop interfaces plus JSON and HTML reports.',
    tech: ['Python', 'PySide6', 'Rich', 'Pytest'],
    repo: 'https://github.com/yafi0x/ReconX'
  },
  {
    title: 'Personal Portfolio Website',
    description: 'A responsive static website presenting my background, technical interests, and project work.',
    objective: 'Provide a clear, accessible overview of my learning journey and software projects.',
    methodology: 'Built with semantic HTML, CSS, and vanilla JavaScript, with responsive navigation and project cards.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/yafi0x/yafi0x.github.io'
  }
];
const CERTS = [];
const $ = s => document.querySelector(s);
const el = (t,c,h) => {const e=document.createElement(t); if(c)e.className=c; e.innerHTML=h||''; return e;};
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const grid = $('#projectGrid');
if (PROJECTS.length) {
  PROJECTS.forEach(p => grid.append(el('article','card proj',
    `<h4>${esc(p.title)}</h4><p>${esc(p.description)}</p>
     <dl><div><dt>Objective</dt><dd>${esc(p.objective)}</dd></div><div><dt>Methodology</dt><dd>${esc(p.methodology)}</dd></div></dl>
     <div class="tags">${(p.tech||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>
     ${p.repo?`<a class="link" href="${esc(p.repo)}" target="_blank" rel="noopener noreferrer">View on GitHub</a>`:''}`)));
} else 
  grid.append(el('p','empty','Project write-ups and lab documentation are published on <a href="https://github.com/yafi0x" target="_blank" rel="noopener noreferrer">GitHub</a>.'));


$('#certs').append(el('li','',CERTS.length ? CERTS.map(([n,i,y])=>`${esc(n)}, ${esc(i)} (${esc(y)})`).join('<br>') : 'Certifications will be listed here once verified.'));

const burger = $('.burger'), menu = $('#menu');
burger.addEventListener('click',()=>{const o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o);});
menu.addEventListener('click',e=>{if(e.target.tagName==='A'){menu.classList.remove('open');burger.setAttribute('aria-expanded',false);}});
const links=[...menu.querySelectorAll('a')];
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('main section[id]').forEach(s=>io.observe(s));
const top=$('#top');
addEventListener('scroll',()=>top.classList.toggle('show',scrollY>600),{passive:true});
top.addEventListener('click',()=>scrollTo({top:0}));
$('#yr').textContent=new Date().getFullYear();
