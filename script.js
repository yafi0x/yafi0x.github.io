'use strict';

const PROJECTS = [
  {
    title: 'ReconX — Reconnaissance & Automation Toolkit',
    status: 'Developed',
    description: 'A Python-based toolkit for DNS and WHOIS information gathering, passive subdomain discovery through multiple Certificate Transparency providers, TLS inspection, HTTPS security-header analysis, and web technology fingerprinting.',
    objective: 'Practice reconnaissance and support learning and authorized security assessments.',
    methodology: 'Includes command-line and PySide6 desktop interfaces, provider-resilient CT discovery, and JSON and HTML report generation.',
    tech: ['Python', 'PySide6', 'Rich', 'Pytest'],
    repo: 'https://github.com/yafi0x/ReconX'
  },
  {
    title: 'Travel Agency Management System',
    status: 'Completed',
    description: 'A software development project focused on building a management application for travel-agency workflows.',
    objective: 'Apply programming, object-oriented design, and database concepts to a practical application.',
    methodology: 'Developed as a hands-on application project.',
    tech: ['Python', 'PySide6', 'SQLite']
  },
  {
    title: 'Library & Student Management Systems',
    status: 'In progress',
    description: 'Two ongoing application projects focused on managing library-related and student-related records.',
    objective: 'Strengthen application development, data handling, and database skills through practical implementation.',
    methodology: 'Currently under development.',
    tech: ['Python', 'SQLite', 'OOP']
  },
  {
    title: 'Personal Portfolio Website',
    status: 'Published',
    description: 'A responsive personal website presenting my background, technical skills, cybersecurity interests, and software projects.',
    objective: 'Create a central place to document my work and learning journey.',
    methodology: 'Built with semantic HTML, custom CSS, and vanilla JavaScript.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    repo: 'https://github.com/yafi0x/yafi0x.github.io'
  }
];

const $ = selector => document.querySelector(selector);
const escapeHTML = value => String(value).replace(/[&<>"]/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'
}[char]));

const grid = $('#projectGrid');
PROJECTS.forEach(project => {
  const card = document.createElement('article');
  card.className = 'card proj';
  const status = project.status ? `<span class="project-status">${escapeHTML(project.status)}</span>` : '';
  const tags = (project.tech || []).map(tech => `<span>${escapeHTML(tech)}</span>`).join('');
  const link = project.repo
    ? `<a class="link" href="${escapeHTML(project.repo)}" target="_blank" rel="noopener noreferrer">View project on GitHub ↗</a>`
    : '';
  card.innerHTML = `
    <div class="project-heading"><h4>${escapeHTML(project.title)}</h4>${status}</div>
    <p>${escapeHTML(project.description)}</p>
    <dl>
      <div><dt>Objective</dt><dd>${escapeHTML(project.objective)}</dd></div>
      <div><dt>Work</dt><dd>${escapeHTML(project.methodology)}</dd></div>
    </dl>
    <div class="tags">${tags}</div>
    ${link}`;
  grid.append(card);
});

const burger = $('.burger');
const menu = $('#menu');
burger.addEventListener('click', () => {
  const isOpen = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(isOpen));
});
menu.addEventListener('click', event => {
  if (event.target.closest('a')) {
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});

const links = [...menu.querySelectorAll('a')];
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        links.forEach(link => link.classList.toggle('on', link.hash === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(section => observer.observe(section));
}

const backToTop = $('#top');
addEventListener('scroll', () => backToTop.classList.toggle('show', scrollY > 600), { passive: true });
backToTop.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
$('#yr').textContent = new Date().getFullYear();
