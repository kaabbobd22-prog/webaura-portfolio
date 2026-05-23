/* ══════════════════════════════════════
   main.js — index page logic
══════════════════════════════════════ */

const PAGE_SIZE = 6;
let currentFilter = 'all';
let currentPage = 1;

// ── Build card thumbnail ──
function thumbHTML(project) {
  if (project.image && project.image.trim() !== '') {
    return `<img src="${project.image}" alt="${project.title}" loading="lazy" onerror="this.parentElement.classList.add('thumb--fallback'); this.remove(); this.parentElement.innerHTML += '<span>${project.emoji}</span>'"/>`;
  }
  return `<span>${project.emoji}</span>`;
}

// ── Create simple card ──
function createCard(project) {
  const card = document.createElement('a');
  const hasImage = project.image && project.image.trim() !== '';
  
  card.className = 'project-card';
  card.href = `project.html?id=${project.id}`;
  card.dataset.tag = project.tag;
  
  // Image থাকলে bg gradient দিব না, না থাকলে দিব
  const thumbStyle = hasImage ? '' : `style="background:${project.bg}"`;
  const thumbClass = `project-card__thumb${hasImage ? '' : ' thumb--fallback'}`;
  
  card.innerHTML = `
    <div class="${thumbClass}" ${thumbStyle}>
      ${thumbHTML(project)}
      <span class="project-card__tag">${project.tagLabel}</span>
    </div>
    <div class="project-card__body">
      <div class="project-card__title">${project.title}</div>
      <div class="project-card__short">${project.shortDesc}</div>
    </div>`;
  return card;
}

function getFiltered() {
  return currentFilter === 'all' ? PROJECTS : PROJECTS.filter(p => p.tag === currentFilter);
}

function renderGrid(reset = false) {
  const grid = document.getElementById('portfolioGrid');
  const filtered = getFiltered();
  const start = reset ? 0 : (currentPage - 1) * PAGE_SIZE;
  const slice = filtered.slice(start, start + PAGE_SIZE);

  if (reset) { grid.innerHTML = ''; currentPage = 1; }

  slice.forEach((project, i) => {
    const card = createCard(project);
    card.style.animationDelay = `${i * 0.07}s`;
    grid.appendChild(card);
  });

  const loaded = Math.min(currentPage * PAGE_SIZE, filtered.length);
  const hint = document.getElementById('loadHint');
  const btn = document.getElementById('loadMoreBtn');
  hint.textContent = `Showing ${loaded} of ${filtered.length} projects`;

  if (loaded >= filtered.length) {
    btn.style.display = 'none';
  } else {
    btn.style.display = 'inline-flex';
  }
}

document.getElementById('loadMoreBtn').addEventListener('click', () => { currentPage++; renderGrid(false); });

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderGrid(true);
  });
});

// ── Nav ──
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 30));

const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('mobileDrawer');
hamburger.addEventListener('click', () => { hamburger.classList.toggle('open'); drawer.classList.toggle('open'); });
document.querySelectorAll('.drawer-link').forEach(l => l.addEventListener('click', () => { hamburger.classList.remove('open'); drawer.classList.remove('open'); }));
document.addEventListener('click', (e) => { if (!nav.contains(e.target) && !drawer.contains(e.target)) { hamburger.classList.remove('open'); drawer.classList.remove('open'); } });

renderGrid(true);