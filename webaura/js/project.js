/* ══════════════════════════════════════
   project.js — Detail page logic
══════════════════════════════════════ */

function getProjectId() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'), 10);
}

function renderProject(project) {
  const main = document.getElementById('projectMain');

  const techPills = project.tech.map(t => `<span class="tech-pill">${t}</span>`).join('');
  const featureItems = project.features.map(f => `<li><i class="fas fa-check-circle"></i> ${f}</li>`).join('');

  const hasImage = project.image && project.image.trim() !== '';
  
  const heroThumb = hasImage
    ? `<img src="${project.image}" alt="${project.title}" class="detail-hero__img" onerror="this.parentElement.classList.add('thumb--fallback'); this.remove(); this.parentElement.innerHTML='<span class=\\'detail-emoji\\'>${project.emoji}</span>'">`
    : `<span class="detail-emoji">${project.emoji}</span>`;

  // Image থাকলে bg gradient দিব না
  const heroStyle = hasImage ? '' : `style="background:${project.bg}"`;

  main.innerHTML = `
    <!-- Breadcrumb -->
    <div class="detail-breadcrumb">
      <a href="index.html"><i class="fas fa-arrow-left"></i> Back to Portfolio</a>
      <span>/</span>
      <span>${project.title}</span>
    </div>

    <!-- Hero Image -->
    <div class="detail-hero" ${heroStyle}>
      ${heroThumb}
    </div>

    <!-- Body -->
    <div class="detail-body">

      <!-- Left: main info -->
      <div class="detail-main">
        <span class="project-card__tag" style="margin-bottom:14px;display:inline-block">${project.tagLabel}</span>
        <h1 class="detail-title">${project.title}</h1>
        <p class="detail-desc">${project.fullDesc}</p>

        <div class="detail-section">
          <h2 class="detail-section-title">Key Features</h2>
          <ul class="feature-list">
            ${featureItems}
          </ul>
        </div>

        <div class="detail-section">
          <h2 class="detail-section-title">Tech Stack</h2>
          <div class="tech-pills-group">${techPills}</div>
        </div>
      </div>

      <!-- Right: meta sidebar -->
      <aside class="detail-sidebar">
        <div class="sidebar-card">
          <div class="sidebar-item">
            <div class="sidebar-label">Category</div>
            <div class="sidebar-value">${project.tagLabel}</div>
          </div>
          <div class="sidebar-item">
            <div class="sidebar-label">Duration</div>
            <div class="sidebar-value">${project.duration}</div>
          </div>
          <div class="sidebar-item">
            <div class="sidebar-label">Year</div>
            <div class="sidebar-value">${project.year}</div>
          </div>
          ${project.liveUrl && project.liveUrl !== '#' ? `
          <div class="sidebar-item">
            <div class="sidebar-label">Live URL</div>
            <div class="sidebar-value"><a href="${project.liveUrl}" target="_blank" class="live-link"><i class="fas fa-external-link-alt"></i> View Live</a></div>
          </div>` : ''}
        </div>

        <div class="sidebar-cta">
          <p>Want something similar?</p>
          <a href="https://wa.me/message/RCC6DXZBTFCCE1" target="_blank" class="btn btn--primary" style="width:100%;justify-content:center">
            <i class="fab fa-whatsapp"></i> Let's Talk
          </a>
          <a href="tel:01818486486" class="btn btn--ghost" style="width:100%;justify-content:center;margin-top:10px">
            <i class="fas fa-phone"></i> Call Us
          </a>
        </div>
      </aside>
    </div>

    <!-- Other Projects -->
    <div class="other-projects">
      <h2 class="section-title" style="margin-bottom:28px">Other Projects</h2>
      <div class="other-grid" id="otherGrid"></div>
    </div>
  `;

  // Render other projects (exclude current)
  const others = PROJECTS.filter(p => p.id !== project.id).slice(0, 3);
  const otherGrid = document.getElementById('otherGrid');
  others.forEach(p => {
    const a = document.createElement('a');
    const otherHasImage = p.image && p.image.trim() !== '';
    
    a.className = 'project-card';
    a.href = `project.html?id=${p.id}`;
    
    const otherThumbStyle = otherHasImage ? '' : `style="background:${p.bg}"`;
    const otherThumbClass = `project-card__thumb${otherHasImage ? '' : ' thumb--fallback'}`;
    
    a.innerHTML = `
      <div class="${otherThumbClass}" ${otherThumbStyle}>
        ${otherHasImage ? `<img src="${p.image}" alt="${p.title}" loading="lazy">` : `<span>${p.emoji}</span>`}
        <span class="project-card__tag">${p.tagLabel}</span>
      </div>
      <div class="project-card__body">
        <div class="project-card__title">${p.title}</div>
        <div class="project-card__short">${p.shortDesc}</div>
      </div>`;
    otherGrid.appendChild(a);
  });
}

function init() {
  const id = getProjectId();
  const project = PROJECTS.find(p => p.id === id);

  if (!project) {
    document.getElementById('projectMain').innerHTML = `
      <div class="detail-not-found">
        <div style="font-size:3rem">🔍</div>
        <h2>Project Not Found</h2>
        <p>This project doesn't exist or may have been removed.</p>
        <a href="index.html" class="btn btn--primary" style="margin-top:20px">Back to Portfolio</a>
      </div>`;
    return;
  }

  document.title = `${project.title} — WebAura`;
  renderProject(project);
}

init();