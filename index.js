import { fetchJSON, renderProjects } from './global.js';

async function init() {
  const container = document.querySelector('.featured-projects:not(.recent-projects)');
  const projects = await fetchJSON('./lib/projects.json');
  renderProjects(projects.filter(p => p.recent), document.querySelector('.recent-projects'));
  renderProjects(projects.filter(p => p.featured), container);

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
}

init();
