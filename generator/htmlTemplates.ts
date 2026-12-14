import { MarineEntity, getEntityTypeSlug, getEntityNameSlug, getEntityIdPath, getEntityHtmlPath } from "./types";
import { getResourceById, RESOURCES } from "./resources";
import { PROFILES } from "./profiles";

export function getCssContent(): string {
  return `/* VLIZ Marine Linked Data Portal - Design System */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@400;500;600;700;800&display=swap');

:root {
  --bg-primary: #f8fafc;
  --bg-subtle: #f1f5f9;
  --panel-bg: #ffffff;
  --panel-border: rgba(15, 23, 42, 0.08);
  --text-primary: #0f172a;
  --text-secondary: #334155;
  --text-muted: #64748b;
  
  --vliz-blue: #1b3a6b;
  --vliz-blue-dark: #0f2444;
  --vliz-blue-light: #255091;
  --marine-teal: #0d9488;
  --marine-cyan: #06b6d4;
  --teal-glow: rgba(13, 148, 136, 0.12);
  
  --badge-bg: #e0f2fe;
  --badge-text: #0369a1;
  --badge-border: #bae6fd;
  
  --accent-gold: #f59e0b;
  --success: #10b981;
  --code-bg: #1e293b;
  --code-text: #e2e8f0;
  
  --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02);
  --shadow-md: 0 4px 16px rgba(15, 23, 42, 0.06);
  --shadow-lg: 0 10px 30px rgba(15, 23, 42, 0.08);
  --radius-sm: 6px;
  --radius-md: 10px;
  --radius-lg: 14px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  padding: 0;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  line-height: 1.6;
}

/* Header & Nav */
header {
  background: linear-gradient(135deg, var(--vliz-blue-dark) 0%, var(--vliz-blue) 100%);
  color: #ffffff;
  padding: 1rem 2rem;
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: var(--shadow-md);
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}

.logo-badge {
  background: var(--marine-teal);
  color: #ffffff;
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  padding: 0.35rem 0.75rem;
  border-radius: var(--radius-sm);
  font-size: 0.85rem;
  letter-spacing: 1px;
}

h1.site-title {
  margin: 0;
  font-family: 'Outfit', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: #ffffff;
}

h1.site-title a {
  color: #ffffff;
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 1.5rem;
  align-items: center;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  font-size: 0.95rem;
  font-weight: 500;
  padding: 0.35rem 0.5rem;
  border-radius: var(--radius-sm);
  transition: all 0.2s ease;
}

.nav-links a:hover {
  color: #ffffff;
  background: rgba(255, 255, 255, 0.1);
}

.nav-links a.active {
  color: #ffffff;
  background: rgba(13, 148, 136, 0.4);
  font-weight: 600;
}

/* Hero Section */
.hero {
  background: linear-gradient(180deg, #ffffff 0%, var(--bg-primary) 100%);
  border-bottom: 1px solid var(--panel-border);
  padding: 3.5rem 2rem 2.5rem;
  text-align: center;
}

.hero-container {
  max-width: 900px;
  margin: 0 auto;
}

.hero-tag {
  display: inline-block;
  background: var(--teal-glow);
  color: var(--marine-teal);
  font-weight: 600;
  font-size: 0.85rem;
  padding: 0.3rem 0.85rem;
  border-radius: 9999px;
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.hero h2 {
  font-family: 'Outfit', sans-serif;
  font-size: 2.5rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0 0 1rem;
  line-height: 1.2;
}

.hero p {
  font-size: 1.15rem;
  color: var(--text-secondary);
  margin: 0 0 2rem;
}

.stats-bar {
  display: flex;
  justify-content: center;
  gap: 2.5rem;
  margin-top: 1.5rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
}

.stat-num {
  font-family: 'Outfit', sans-serif;
  font-size: 1.75rem;
  font-weight: 800;
  color: var(--vliz-blue);
}

.stat-label {
  font-size: 0.85rem;
  color: var(--text-muted);
  font-weight: 500;
}

/* Radical Transparency Proposal Bar */
.rt-proposal-bar {
  background: linear-gradient(135deg, #0f2444 0%, #1b3a6b 100%);
  color: #ffffff;
  border-radius: var(--radius-md);
  padding: 1.5rem 2rem;
  margin: 2.25rem auto 0;
  max-width: 950px;
  text-align: left;
  box-shadow: var(--shadow-md);
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.25rem;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.rt-proposal-info h4 {
  margin: 0 0 0.35rem;
  font-family: 'Outfit', sans-serif;
  font-size: 1.15rem;
  color: #ffffff;
}

.rt-proposal-info p {
  margin: 0;
  font-size: 0.9rem;
  color: rgba(255, 255, 255, 0.85);
}

.rt-proposal-buttons {
  display: flex;
  gap: 0.65rem;
  flex-wrap: wrap;
}

.rt-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  background: rgba(255, 255, 255, 0.12);
  color: #ffffff;
  text-decoration: none;
  font-size: 0.85rem;
  font-weight: 600;
  padding: 0.5rem 0.9rem;
  border-radius: var(--radius-sm);
  border: 1px solid rgba(255, 255, 255, 0.2);
  transition: all 0.2s ease;
}

.rt-btn:hover {
  background: #ffffff;
  color: var(--vliz-blue);
  border-color: #ffffff;
}

.rt-btn.primary {
  background: var(--marine-teal);
  border-color: var(--marine-teal);
}

.rt-btn.primary:hover {
  background: #0f766e;
  color: #ffffff;
}

/* Layout */
.main-container {
  max-width: 1400px;
  width: 100%;
  margin: 0 auto;
  padding: 2.5rem 2rem;
  flex: 1;
}

/* Search & Filters */
.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  flex-wrap: wrap;
}

.filter-pills {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.filter-btn {
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  color: var(--text-secondary);
  padding: 0.45rem 1rem;
  border-radius: 9999px;
  font-size: 0.9rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter-btn:hover, .filter-btn.active {
  background: var(--vliz-blue);
  color: #ffffff;
  border-color: var(--vliz-blue);
}

/* Cards Grid */
.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
  gap: 1.5rem;
}

.card {
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  transition: all 0.2s ease;
}

.card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
  border-color: rgba(27, 58, 107, 0.2);
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
}

.card-badge {
  font-size: 0.75rem;
  font-weight: 700;
  text-transform: uppercase;
  padding: 0.25rem 0.6rem;
  border-radius: var(--radius-sm);
  letter-spacing: 0.5px;
}

.card-badge.dataset { background: #dcfce7; color: #166534; }
.card-badge.profile { background: #e0e7ff; color: #4338ca; }
.card-badge.institute { background: #e0f2fe; color: #075985; }
.card-badge.publication { background: #fef3c7; color: #92400e; }
.card-badge.project { background: #f3e8ff; color: #6b21a8; }
.card-badge.api { background: #ffedd5; color: #9a3412; }
.card-badge.person { background: #f1f5f9; color: #334155; }

.card-title {
  font-family: 'Outfit', sans-serif;
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 0.5rem;
  line-height: 1.35;
}

.card-title a {
  color: var(--text-primary);
  text-decoration: none;
}

.card-title a:hover {
  color: var(--vliz-blue);
}

.card-desc {
  font-size: 0.925rem;
  color: var(--text-secondary);
  margin: 0 0 1.25rem;
  flex-grow: 1;
}

.card-tags {
  display: flex;
  gap: 0.4rem;
  flex-wrap: wrap;
  margin-bottom: 1.25rem;
}

.tag {
  background: var(--bg-subtle);
  color: var(--text-muted);
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--panel-border);
  padding-top: 1rem;
  font-size: 0.85rem;
}

.card-link {
  color: var(--vliz-blue);
  font-weight: 600;
  text-decoration: none;
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
}

.card-link:hover {
  text-decoration: underline;
}

/* Detail Page Layout */
.detail-header {
  background: #ffffff;
  border-bottom: 1px solid var(--panel-border);
  padding: 2.5rem 2rem;
  margin-bottom: 2rem;
}

.detail-header-inner {
  max-width: 1400px;
  margin: 0 auto;
}

.detail-title {
  font-family: 'Outfit', sans-serif;
  font-size: 2.25rem;
  font-weight: 800;
  color: var(--text-primary);
  margin: 0.5rem 0 1rem;
  line-height: 1.2;
}

.meta-badges {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 1rem;
}

.meta-badge {
  background: var(--bg-subtle);
  color: var(--text-secondary);
  font-size: 0.85rem;
  font-weight: 500;
  padding: 0.3rem 0.75rem;
  border-radius: var(--radius-sm);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
}

.detail-grid {
  display: grid;
  grid-template-columns: 1fr 380px;
  gap: 2rem;
}

.content-section {
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-md);
  padding: 2rem;
  margin-bottom: 2rem;
  box-shadow: var(--shadow-sm);
}

.section-heading {
  font-family: 'Outfit', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 1.25rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

/* Data Table */
.data-table-container {
  overflow-x: auto;
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-sm);
}

table.data-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.875rem;
  text-align: left;
}

table.data-table th {
  background: var(--bg-subtle);
  color: var(--text-primary);
  font-weight: 600;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--panel-border);
  white-space: nowrap;
}

table.data-table td {
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--panel-border);
  color: var(--text-secondary);
}

table.data-table tr:nth-child(even) {
  background: #fbfdff;
}

/* Distribution Download Cards */
.dist-cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1rem;
}

.dist-card {
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-sm);
  padding: 1.25rem;
  background: #ffffff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.dist-card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.dist-format {
  font-family: 'Outfit', sans-serif;
  font-weight: 800;
  color: var(--marine-teal);
  font-size: 0.95rem;
}

.dist-size {
  font-size: 0.8rem;
  color: var(--text-muted);
}

.dist-title {
  font-weight: 600;
  font-size: 0.95rem;
  margin: 0 0 0.5rem;
}

.dist-desc {
  font-size: 0.85rem;
  color: var(--text-secondary);
  margin: 0 0 1rem;
}

.btn-download {
  background: var(--vliz-blue);
  color: #ffffff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.85rem;
  padding: 0.5rem 1rem;
  border-radius: var(--radius-sm);
  text-align: center;
  transition: background 0.2s ease;
}

.btn-download:hover {
  background: var(--vliz-blue-dark);
}

/* Sidebar Meta Box */
.sidebar-panel {
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
  margin-bottom: 1.5rem;
}

.meta-group {
  margin-bottom: 1.25rem;
}

.meta-group:last-child {
  margin-bottom: 0;
}

.meta-label {
  font-size: 0.8rem;
  text-transform: uppercase;
  font-weight: 700;
  color: var(--text-muted);
  letter-spacing: 0.5px;
  margin-bottom: 0.35rem;
}

.meta-value {
  font-size: 0.95rem;
  color: var(--text-primary);
  font-weight: 500;
}

.meta-value a {
  color: var(--vliz-blue);
  text-decoration: none;
}

.meta-value a:hover {
  text-decoration: underline;
}

.author-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  background: var(--bg-subtle);
  padding: 0.25rem 0.6rem;
  border-radius: 9999px;
  font-size: 0.85rem;
  margin: 0.2rem 0.2rem 0.2rem 0;
  text-decoration: none;
  color: var(--text-primary);
}

.author-pill:hover {
  background: #e2e8f0;
}

/* RDF & Linkset Links Box */
.rt-box {
  background: #f0fdfa;
  border: 1px solid #99f6e4;
  border-radius: var(--radius-md);
  padding: 1.5rem;
}

.rt-box h4 {
  margin: 0 0 0.75rem;
  color: #0f766e;
  font-family: 'Outfit', sans-serif;
  font-size: 1.05rem;
}

.rt-links-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.rt-links-list li {
  margin-bottom: 0.5rem;
  font-size: 0.85rem;
}

.rt-links-list a {
  color: #0d9488;
  font-weight: 600;
  text-decoration: none;
}

.rt-links-list a:hover {
  text-decoration: underline;
}

/* Footer */
footer {
  background: var(--vliz-blue-dark);
  color: rgba(255, 255, 255, 0.7);
  padding: 2.5rem 2rem;
  margin-top: auto;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  font-size: 0.9rem;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1.5rem;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.85);
  text-decoration: none;
  margin-left: 1.5rem;
}

.footer-links a:hover {
  color: #ffffff;
}

@media (max-width: 900px) {
  .detail-grid {
    grid-template-columns: 1fr;
  }
  .cards-grid {
    grid-template-columns: 1fr;
  }
/* Server Cards & Audit Matrix */
.server-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.server-card {
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-md);
  padding: 1.75rem;
  box-shadow: var(--shadow-sm);
  transition: all 0.2s ease;
}

.server-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-md);
}

.server-card.ref {
  border-top: 4px solid var(--success);
}

.server-card.gapped {
  border-top: 4px solid var(--accent-gold);
}

.server-card h3 {
  font-family: 'Outfit', sans-serif;
  font-size: 1.35rem;
  font-weight: 700;
  color: var(--text-primary);
  margin: 0 0 0.5rem;
}

.badge-port {
  display: inline-block;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.82rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: var(--radius-sm);
  background: var(--bg-subtle);
  border: 1px solid var(--panel-border);
  margin-bottom: 0.75rem;
}

.matrix-table-wrap {
  background: var(--panel-bg);
  border: 1px solid var(--panel-border);
  border-radius: var(--radius-lg);
  overflow-x: auto;
  box-shadow: var(--shadow-sm);
  margin-bottom: 2.5rem;
}

table.matrix-table {
  width: 100%;
  border-collapse: collapse;
  text-align: left;
  font-size: 0.9rem;
}

table.matrix-table th {
  background: var(--bg-subtle);
  padding: 0.9rem 1rem;
  font-weight: 700;
  color: var(--text-secondary);
  text-transform: uppercase;
  font-size: 0.78rem;
  letter-spacing: 0.5px;
  border-bottom: 2px solid var(--panel-border);
}

table.matrix-table td {
  padding: 1rem;
  border-bottom: 1px solid var(--panel-border);
  vertical-align: top;
  color: var(--text-secondary);
}

table.matrix-table tr:hover {
  background: rgba(13, 148, 136, 0.03);
}

.status-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 9999px;
  white-space: nowrap;
}

.status-badge.pass {
  background: #dcfce7;
  color: #166534;
  border: 1px solid #bbf7d0;
}

.status-badge.fail {
  background: #fee2e2;
  color: #991b1b;
  border: 1px solid #fecaca;
}

.status-badge.gap {
  background: #fef3c7;
  color: #92400e;
  border: 1px solid #fde68a;
}

.code-box {
  background: var(--code-bg);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: var(--radius-sm);
  padding: 0.6rem 0.85rem;
  font-family: 'JetBrains Mono', monospace;
  font-size: 0.8rem;
  color: #38bdf8;
  margin-top: 0.5rem;
  overflow-x: auto;
  white-space: pre;
  line-height: 1.5;
}
}
`;
}

export function renderHeader(activeNav: string): string {
  return `
  <header>
    <div class="logo-container">
      <span class="logo-badge">LOD</span>
      <h1 class="site-title"><a href="/">VLIZ Marine Data Portal</a></h1>
    </div>
    <nav class="nav-links">
      <a href="/" class="${activeNav === 'datasets' ? 'active' : ''}">Datasets</a>
      <a href="/catalog/" class="${activeNav === 'catalog' ? 'active' : ''}">DCAT Catalog</a>
      <a href="/id/profiles" class="${activeNav === 'profiles' ? 'active' : ''}">Semantic Profiles</a>
      <a href="/api/observations/v1/docs/" class="${activeNav === 'api' ? 'active' : ''}">Subsetting API</a>
      <a href="/id/publication/ro-crate-paper.html" class="${activeNav === 'publications' ? 'active' : ''}">Publications</a>
      <a href="/map.html" class="${activeNav === 'map' ? 'active' : ''}">Metro Map</a>
      <a href="/audit.html" class="${activeNav === 'audit' ? 'active' : ''}">Gap Audit</a>
      <a href="/id/institute/vliz.html" class="${activeNav === 'institutes' ? 'active' : ''}">Institute</a>
    </nav>
  </header>`;
}

export function renderFooter(): string {
  return `
  <footer>
    <div class="footer-container">
      <div>
        <strong>VLIZ Marine Linked Data Portal</strong> — Live Reference Implementation implementing the <a href="https://radical-transparency-net.github.io/spec-linkset-usage-patterns/" target="_blank" style="color: #ffffff; text-decoration: underline;">Radical Transparency (RT) Linkset Usage Patterns</a> (<a href="https://radical-transparency.net/semantic-assets/weblink/" target="_blank" style="color: #ffffff; text-decoration: underline;">rtwl: Semantic Assets</a>; RFC 8288, RFC 9264, RFC 9727, RFC 6906, RFC 6573, RFC 8574, RFC 5829).
      </div>
      <div class="footer-links">
        <a href="https://radical-transparency-net.github.io/spec-linkset-usage-patterns/" target="_blank" title="Radical Transparency Linkset Usage Patterns (RT-P01 to RT-P09)">📋 RT Spec (RT-P01..09)</a>
        <a href="https://github.com/radical-transparency-net/spec-linkset-usage-patterns" target="_blank" title="Radical Transparency Spec Repository on GitHub">🐙 RT Spec Repo (GitHub)</a>
        <a href="https://radical-transparency.net/semantic-assets/weblink/" target="_blank" title="rtwl: Radical Transparency WebLink Vocabulary">🔗 rtwl: WebLink Vocab</a>
        <a href="/map.html">🗺️ Metro Map</a>
        <a href="/audit.html">📊 Gap Audit</a>
        <a href="/id/profiles">📑 Profiles</a>
        <a href="https://open-science.vliz.be/papers/2026-radical-transparency-position/2026-radical-transparency-position.pdf" target="_blank" title="Radical Transparency Position Paper">📄 Position Paper</a>
        <a href="https://docs.google.com/presentation/d/1-dJbI4bJfCL5JKKE9QHYsqayXkZkOjy1rxcYCuu2ou8/edit" target="_blank" title="Presentation Slides">📊 Slides</a>
        <a href="https://www.iana.org/assignments/link-relations" target="_blank" title="IANA Link Relations Registry">🌐 IANA Link Relations</a>
        <a href="/catalog/dcat.ttl">DCAT Turtle</a>
        <a href="/.well-known/api-catalog">API Catalog</a>
        <a href="/sitemap.xml">Sitemap (rs:ln)</a>
        <a href="https://github.com/vliz-be-opsci/lod_docker_webserver">GitHub Repo</a>
      </div>
    </div>
  </footer>`;
}

function renderRtBox(resourceId: string, isDataset = false): string {
  const resource = getResourceById(resourceId);
  const typeSlug = resource ? getEntityTypeSlug(resource) : (resourceId.startsWith("profile-") ? "profile" : "dataset");
  const nameSlug = resource ? getEntityNameSlug(resource) : getEntityNameSlug(resourceId);
  const idPath = resource ? getEntityIdPath(resource) : `/id/${typeSlug}/${nameSlug}`;

  return `
        <div class="rt-box">
          <h4>🌐 Radical Transparency Links</h4>
          <p style="font-size: 0.85rem; color: #134e4a; margin: 0 0 0.85rem;">
            This resource implements RFC 8288 web linking, RFC 9264 JSON linksets, <code>rtwl:</code> lifted RDF, and content negotiation.
          </p>
          <ul class="rt-links-list">
            <li>🐢 <a href="${idPath}.ttl">Download Turtle (RDF)</a></li>
            <li>📜 <a href="${idPath}.jsonld">Download JSON-LD</a></li>
            <li>🏷️ <a href="${idPath}.rdf">Download RDF/XML</a></li>
            <li>🔗 <a href="${idPath}.linkset.json">RFC 9264 Linkset JSON</a></li>
            <li>🧬 <a href="${idPath}.weblinks.ttl">WebLinks RDF (rtwl: Turtle)</a></li>
            <li>🧩 <a href="${idPath}.weblinks.jsonld">WebLinks RDF (rtwl: JSON-LD)</a></li>
            ${isDataset ? `<li>⚡ <a href="/api/observations/v1/docs/">Subsetting API Explorer</a></li>` : ''}
            <li>🗺️ <a href="/map.html"><strong>Interactive Protocol Metro Map</strong></a></li>
            <li style="border-top: 1px dashed #99f6e4; margin-top: 0.75rem; padding-top: 0.75rem;">📄 <a href="https://open-science.vliz.be/papers/2026-radical-transparency-position/2026-radical-transparency-position.pdf" target="_blank">RT Position Paper (PDF)</a></li>
            <li>📊 <a href="https://docs.google.com/presentation/d/1-dJbI4bJfCL5JKKE9QHYsqayXkZkOjy1rxcYCuu2ou8/edit" target="_blank">Presentation Slides (Google Docs)</a></li>
            <li>📋 <a href="https://radical-transparency-net.github.io/spec-linkset-usage-patterns/" target="_blank">RT Linkset Patterns Spec (ReSpec)</a></li>
            <li>🐙 <a href="https://github.com/radical-transparency-net/spec-linkset-usage-patterns" target="_blank">RT Spec Repo (GitHub)</a></li>
            <li>🔗 <a href="https://radical-transparency.net/semantic-assets/weblink/" target="_blank">rtwl: WebLink Vocabulary</a></li>
            <li>🌐 <a href="https://www.iana.org/assignments/link-relations" target="_blank">IANA Link Relations Registry</a></li>
          </ul>
        </div>`;
}

export function renderCatalogHomeHtml(resources: MarineEntity[], baseUrl: string): string {
  const datasets = resources.filter(r => r.category === "dataset");
  const pubs = resources.filter(r => r.category === "publication");
  const services = resources.filter(r => r.category === "service" || r.category === "api");
  const institutes = resources.filter(r => r.category === "institute");
  const people = resources.filter(r => r.category === "person");

  let cardsHtml = "";
  for (const res of resources) {
    const typeSlug = getEntityTypeSlug(res);
    const nameSlug = getEntityNameSlug(res);
    const href = getEntityHtmlPath(res);
    const pidUri = getEntityIdPath(res);

    let badgeText = res.category || res.type;
    let seriesBadge = "";
    if (res.latestVersionId) {
      badgeText = "Dataset Series";
      seriesBadge = `<span class="tag" style="background:#7c3aed;color:#fff;font-weight:600;">RT-P09 Series</span>`;
    } else if (res.seriesId && res.version) {
      badgeText = `Release v${res.version}`;
      if (res.version === "2.1") {
        seriesBadge = `<span class="tag" style="background:#059669;color:#fff;font-weight:600;">Latest Release</span>`;
      }
    }

    const tagFormats = res.distributions ? res.distributions.map(d => `<span class="tag">${d.format}</span>`).join(" ") : `<span class="tag">RDF / HTML</span>`;

    cardsHtml += `
      <div class="card" data-category="${res.category || 'other'}">
        <div class="card-header">
          <span class="card-badge ${res.category || 'other'}">${badgeText}</span>
          ${seriesBadge}
          ${res.doi ? `<span class="tag">DOI</span>` : ''}
        </div>
        <h3 class="card-title"><a href="${href}">${res.title}</a></h3>
        <p class="card-desc">${res.description}</p>
        <div class="card-tags">
          ${tagFormats}
        </div>
        <div class="card-footer">
          <span style="color: var(--text-muted); font-size: 0.8rem;">URI: ${pidUri}</span>
          <a href="${href}" class="card-link">Explore Resource &rarr;</a>
        </div>
      </div>`;
  }

  // Add Semantic Profiles to cards
  for (const prof of PROFILES) {
    const badgeText = prof.isAtomic ? "Atomic Profile" : "Composite Profile";
    const subCount = prof.composedProfiles ? prof.composedProfiles.length : 0;
    const tagsHtml = prof.isAtomic
      ? `<span class="tag">W3C SHACL</span> <span class="tag">Atomic</span>`
      : `<span class="tag">RT-P02 Composite (${subCount} sub-profiles)</span> <span class="tag">W3C SHACL</span>`;

    cardsHtml += `
      <div class="card" data-category="profile">
        <div class="card-header">
          <span class="card-badge profile">${badgeText}</span>
          <span class="tag">${prof.isAtomic ? 'RFC 6906' : 'RT-P02'}</span>
        </div>
        <h3 class="card-title"><a href="/id/profile/${prof.id}.html">${prof.title}</a></h3>
        <p class="card-desc">${prof.description}</p>
        <div class="card-tags">
          ${tagsHtml}
        </div>
        <div class="card-footer">
          <span style="color: var(--text-muted); font-size: 0.8rem;">URI: /id/profile/${prof.id}</span>
          <a href="/id/profile/${prof.id}.html" class="card-link">Explore Profile &rarr;</a>
        </div>
      </div>`;
  }

  const totalCount = resources.length + PROFILES.length;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>VLIZ Marine Linked Data Portal & Research Catalogue</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="alternate" type="text/turtle" href="/catalog/dcat.ttl">
  <link rel="alternate" type="application/ld+json" href="/catalog/dcat.jsonld">
  <link rel="api-catalog" type="application/linkset+json" href="/.well-known/api-catalog">
</head>
<body>
  ${renderHeader('datasets')}

  <section class="hero">
    <div class="hero-container">
      <span class="hero-tag">Radical Transparency &bull; Linked Open Data</span>
      <h2>VLIZ Marine Research Data Portal</h2>
      <p>Discover, explore, and programmatically access high-fidelity marine genomic datasets, continuous sensor telemetry, species occurrences, semantic profiles, and scientific publications.</p>
      
      <div class="stats-bar">
        <div class="stat-item">
          <span class="stat-num">${datasets.length}</span>
          <span class="stat-label">Datasets</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">${PROFILES.length}</span>
          <span class="stat-label">Profiles</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">${pubs.length}</span>
          <span class="stat-label">Publications</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">${services.length}</span>
          <span class="stat-label">Data Services</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">${institutes.length}</span>
          <span class="stat-label">Institutes</span>
        </div>
        <div class="stat-item">
          <span class="stat-num">${people.length}</span>
          <span class="stat-label">Researchers</span>
        </div>
      </div>

      <div class="rt-proposal-bar">
        <div class="rt-proposal-info">
          <h4>Radical Transparency Specifications & Proposals</h4>
          <p>Practical interoperability via RFC 8288 web linking, RFC 9264 linksets, and bootstrap conventions.</p>
        </div>
        <div class="rt-proposal-buttons">
          <a href="/map.html" class="rt-btn" style="background: rgba(13, 148, 136, 0.5); border-color: #0d9488;">
            🗺️ RT Metro Map
          </a>
          <a href="/id/profiles" class="rt-btn" style="background: rgba(99, 102, 241, 0.4); border-color: #6366f1;">
            📑 Profiles Registry
          </a>
          <a href="https://open-science.vliz.be/papers/2026-radical-transparency-position/2026-radical-transparency-position.pdf" target="_blank" class="rt-btn primary">
            📄 Position Paper (PDF)
          </a>
          <a href="https://docs.google.com/presentation/d/1-dJbI4bJfCL5JKKE9QHYsqayXkZkOjy1rxcYCuu2ou8/edit" target="_blank" class="rt-btn">
            📊 Slides (Google Docs)
          </a>
          <a href="https://radical-transparency-net.github.io/spec-linkset-usage-patterns/" target="_blank" class="rt-btn">
            📋 RT Spec (ReSpec)
          </a>
          <a href="https://github.com/radical-transparency-net/spec-linkset-usage-patterns" target="_blank" class="rt-btn">
            🐙 RT Spec Repo
          </a>
          <a href="https://radical-transparency.net/semantic-assets/weblink/" target="_blank" class="rt-btn">
            🔗 rtwl: WebLink Vocab
          </a>
          <a href="https://www.iana.org/assignments/link-relations" target="_blank" class="rt-btn">
            🌐 IANA Link Relations
          </a>
        </div>
      </div>
    </div>
  </section>

  <main class="main-container">
    <div class="filter-bar">
      <div class="filter-pills">
        <button class="filter-btn active" onclick="filterCards('all')">All Resources (${totalCount})</button>
        <button class="filter-btn" onclick="filterCards('dataset')">Datasets (${datasets.length})</button>
        <button class="filter-btn" onclick="filterCards('profile')">Profiles (${PROFILES.length})</button>
        <button class="filter-btn" onclick="filterCards('publication')">Publications (${pubs.length})</button>
        <button class="filter-btn" onclick="filterCards('service')">Data Services (${services.length})</button>
        <button class="filter-btn" onclick="filterCards('institute')">Institutes (${institutes.length})</button>
        <button class="filter-btn" onclick="filterCards('person')">People (${people.length})</button>
      </div>
      <div>
        <input type="text" id="searchInput" placeholder="Search datasets, profiles, taxa, keywords..." onkeyup="searchCards()" style="padding: 0.5rem 1rem; border: 1px solid var(--panel-border); border-radius: var(--radius-sm); font-size: 0.9rem; width: 300px;">
      </div>
    </div>

    <div class="cards-grid" id="cardsGrid">
      ${cardsHtml}
    </div>
  </main>

  ${renderFooter()}

  <script>
    function filterCards(cat) {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      event.target.classList.add('active');
      const cards = document.querySelectorAll('.card');
      cards.forEach(c => {
        if (cat === 'all' || c.getAttribute('data-category') === cat || (cat === 'service' && c.getAttribute('data-category') === 'api')) {
          c.style.display = 'flex';
        } else {
          c.style.display = 'none';
        }
      });
    }

    function searchCards() {
      const q = document.getElementById('searchInput').value.toLowerCase();
      const cards = document.querySelectorAll('.card');
      cards.forEach(c => {
        const text = c.innerText.toLowerCase();
        if (text.includes(q)) {
          c.style.display = 'flex';
        } else {
          c.style.display = 'none';
        }
      });
    }
  </script>
</body>
</html>`;
}

export function renderDatasetPageHtml(dataset: MarineEntity, baseUrl: string): string {
  const publisher = dataset.publisher ? getResourceById(dataset.publisher) : undefined;
  const creators = (dataset.creators || []).map(c => getResourceById(c)).filter(Boolean) as MarineEntity[];
  const slug = getEntityNameSlug(dataset);
  const typeSlug = getEntityTypeSlug(dataset);

  // Table Preview Markup
  let tableHtml = "";
  if (dataset.sampleData && dataset.sampleData.rows.length > 0) {
    const cols = dataset.sampleData.columns;
    tableHtml = `
      <div class="content-section">
        <h3 class="section-heading">📊 Live Data Preview (${dataset.sampleData.rows.length} Sample Records)</h3>
        <p style="color: var(--text-secondary); font-size: 0.9rem; margin-bottom: 1rem;">
          Representative observation sample from the underlying dataset distribution.
        </p>
        <div class="data-table-container">
          <table class="data-table">
            <thead>
              <tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${dataset.sampleData.rows.map(row => `
                <tr>${cols.map(c => `<td>${row[c] !== undefined ? row[c] : ''}</td>`).join('')}</tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>`;
  }

  // Distribution Cards Markup
  let distsHtml = "";
  if (dataset.distributions && dataset.distributions.length > 0) {
    distsHtml = `
      <div class="content-section">
        <h3 class="section-heading">📥 Download Center & Available Distributions</h3>
        <div class="dist-cards">
          ${dataset.distributions.map(d => `
            <div class="dist-card">
              <div>
                <div class="dist-card-header">
                  <span class="dist-format">${d.format}</span>
                  <span class="dist-size">${d.byteSize ? (d.byteSize / 1024).toFixed(1) + ' KB' : 'Standard'}</span>
                </div>
                <h4 class="dist-title">${d.title}</h4>
                <p class="dist-desc">${d.description}</p>
              </div>
              <a href="${d.downloadUrl}" class="btn-download" download>Download ${d.format}</a>
            </div>
          `).join('')}
        </div>
      </div>`;
  }

  const creatorsPills = creators.map(c => `
    <a href="${getEntityHtmlPath(c)}" class="author-pill">👤 ${c.title}</a>
  `).join('');

  const entityIdPath = getEntityIdPath(dataset);

  // RT-P09 Version Navigation Banners
  let versionBannerHtml = "";
  if (dataset.latestVersionId) {
    const latestRes = getResourceById(dataset.latestVersionId);
    const latestPath = latestRes ? getEntityHtmlPath(latestRes) : `/id/${typeSlug}/${slug}/v2.1.html`;
    const historyPath = `/id/${typeSlug}/${slug}/history.html`;
    versionBannerHtml = `
      <div style="background: #eff6ff; border: 1px solid #bfdbfe; border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.5rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem;">
        <div>
          <span style="background: #2563eb; color: #fff; font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 9999px; text-transform: uppercase;">Conceptual Series (RT-P09)</span>
          <h4 style="margin: 0.4rem 0 0.2rem; font-size: 1.05rem; color: #1e3a8a;">Latest Authoritative Release Available</h4>
          <p style="margin: 0; font-size: 0.85rem; color: #1e40af;">This URI represents the evolving dataset series. For persistent citation and reproducible analysis, refer to specific releases.</p>
        </div>
        <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
          <a href="${latestPath}" class="btn-download" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; background: #2563eb;">View Latest (${latestRes?.version ? 'v' + latestRes.version : 'v2.1'}) &rarr;</a>
          <a href="${historyPath}" class="btn-download" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; background: #475569;"><i class="fa-solid fa-clock-rotate-left"></i> Version History Archive</a>
        </div>
      </div>
    `;
  } else if (dataset.seriesId) {
    const seriesRes = getResourceById(dataset.seriesId);
    const seriesPath = seriesRes ? getEntityHtmlPath(seriesRes) : `/id/${typeSlug}/${getEntityNameSlug(dataset.seriesId)}.html`;
    const historyPath = `/id/${typeSlug}/${getEntityNameSlug(dataset.seriesId)}/history.html`;
    const predRes = dataset.predecessorVersionId ? getResourceById(dataset.predecessorVersionId) : undefined;
    const succRes = dataset.successorVersionId ? getResourceById(dataset.successorVersionId) : undefined;
    versionBannerHtml = `
      <div style="background: #f8fafc; border: 1px solid #cbd5e1; border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.5rem;">
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem;">
          <div>
            <span style="background: #0d9488; color: #fff; font-size: 0.75rem; font-weight: 700; padding: 0.2rem 0.5rem; border-radius: 9999px; text-transform: uppercase;">Immutable Snapshot Release v${dataset.version || ''}</span>
            <h4 style="margin: 0.4rem 0 0.2rem; font-size: 1.05rem; color: #0f172a;">Part of Series: <a href="${seriesPath}" style="color: var(--vliz-blue); text-decoration: none;">${seriesRes?.title || 'Dataset Series'}</a></h4>
            <p style="margin: 0; font-size: 0.85rem; color: var(--text-secondary);">Released on ${dataset.releaseDate || 'N/A'} with permanent Release DOI: <code>${dataset.doi || ''}</code></p>
          </div>
          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            ${predRes ? `<a href="${getEntityHtmlPath(predRes)}" class="btn-download" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; background: #64748b;">&larr; Predecessor Version (v${predRes.version})</a>` : ''}
            ${succRes ? `<a href="${getEntityHtmlPath(succRes)}" class="btn-download" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; background: #0284c7;">Successor Version (v${succRes.version}) &rarr;</a>` : ''}
            <a href="${historyPath}" class="btn-download" style="padding: 0.4rem 0.8rem; font-size: 0.85rem; background: #475569;"><i class="fa-solid fa-clock-rotate-left"></i> All Releases</a>
          </div>
        </div>
      </div>
    `;
  }

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${dataset.title} - VLIZ Marine Data Portal</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="type" href="https://schema.org/Dataset">
  ${dataset.profileId ? `<link rel="profile" href="/id/profile/${dataset.profileId}">` : ''}
  <link rel="describedby" type="text/turtle" href="${entityIdPath}.ttl">
  <link rel="alternate" type="application/ld+json" href="${entityIdPath}.jsonld">
  <link rel="alternate" type="application/rdf+xml" href="${entityIdPath}.rdf">
  <link rel="linkset" type="application/linkset+json" href="${entityIdPath}.linkset.json">
</head>
<body>
  ${renderHeader('datasets')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <a href="/" style="color: var(--vliz-blue); text-decoration: none; font-weight: 600; font-size: 0.9rem;">&larr; Back to Catalogue</a>
      <h2 class="detail-title">${dataset.title}</h2>
      <div class="meta-badges">
        <span class="card-badge dataset">Dataset</span>
        ${dataset.doi ? `<span class="meta-badge">🔗 DOI: <a href="${dataset.doi}" target="_blank" style="color: inherit;">${dataset.doi.replace('https://doi.org/', '')}</a></span>` : ''}
        ${dataset.license ? `<span class="meta-badge">⚖️ ${dataset.license}</span>` : ''}
        ${dataset.temporalCoverage ? `<span class="meta-badge">📅 ${dataset.temporalCoverage}</span>` : ''}
        ${dataset.spatialCoverage ? `<span class="meta-badge">📍 ${dataset.spatialCoverage}</span>` : ''}
        ${dataset.profileId ? `<a href="/id/profile/${dataset.profileId}.html" class="meta-badge" style="background: #f0fdf4; color: #166534; text-decoration: none;">📑 Profile: ${dataset.profileId}</a>` : ''}
      </div>
    </div>
  </div>

  <main class="main-container">
    <div class="detail-grid">
      <div>
        ${versionBannerHtml}

        <div class="content-section">
          <h3 class="section-heading">📝 Abstract & Description</h3>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--text-secondary); margin: 0;">
            ${dataset.description}
          </p>
        </div>

        ${tableHtml}
        ${distsHtml}
      </div>

      <aside>
        <div class="sidebar-panel">
          <div class="meta-group">
            <div class="meta-label">Publisher</div>
            <div class="meta-value">
              ${publisher ? `<a href="${getEntityHtmlPath(publisher)}">🏛️ ${publisher.title}</a>` : 'VLIZ'}
            </div>
          </div>

          <div class="meta-group">
            <div class="meta-label">Creators / Authors</div>
            <div class="meta-value">
              ${creatorsPills || 'VLIZ Science Team'}
            </div>
          </div>

          <div class="meta-group">
            <div class="meta-label">Permanent Persistent Identifier</div>
            <div class="meta-value" style="word-break: break-all;">
              <code>${baseUrl}${entityIdPath}</code>
            </div>
          </div>

          ${dataset.sourceUri ? `
          <div class="meta-group">
            <div class="meta-label">Upstream Provenance Source</div>
            <div class="meta-value">
              <a href="${dataset.sourceUri}" target="_blank">${dataset.sourceUri}</a>
            </div>
          </div>` : ''}
        </div>

        ${renderRtBox(dataset.id, true)}
      </aside>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}

export function renderHistoryPageHtml(series: MarineEntity, releases: MarineEntity[], baseUrl: string): string {
  const typeSlug = getEntityTypeSlug(series);
  const nameSlug = getEntityNameSlug(series);
  const seriesPath = getEntityHtmlPath(series);
  const historyPath = `${getEntityIdPath(series)}/history`;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Version History Archive - ${series.title} - VLIZ</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
  <link rel="describedby" href="${seriesPath}">
  <link rel="profile" href="https://www.rfc-editor.org/info/rfc5829">
  <link rel="linkset" type="application/linkset+json" href="${historyPath}.linkset.json">
</head>
<body>
  ${renderHeader('datasets')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <a href="${seriesPath}" style="color: var(--vliz-blue); text-decoration: none; font-weight: 600; font-size: 0.9rem;">&larr; Back to Series Overview</a>
      <span class="hero-tag" style="display: block; margin-top: 0.5rem; background: #eff6ff; color: #1d4ed8; border-color: #bfdbfe;">Lifecycle Navigation & RFC 5829 History Archive</span>
      <h2 class="detail-title">🕰️ Version History Archive: ${series.title}</h2>
      <p style="font-size: 1.05rem; color: var(--text-secondary); margin: 0.5rem 0 0; max-width: 900px;">
        Chronological archive of all immutable snapshot releases, associated persistent identifiers (PIDs), and data download matrices.
      </p>
    </div>
  </div>

  <main class="main-container" style="max-width: 1100px; margin: 2rem auto; padding: 0 1.5rem;">
    <div style="background: var(--panel-bg); border: 1px solid var(--panel-border); border-radius: var(--radius-lg); padding: 2rem; box-shadow: var(--shadow-md);">
      <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; border-bottom: 1px solid var(--panel-border); padding-bottom: 1rem; margin-bottom: 2rem;">
        <div>
          <div style="font-size: 0.8rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase;">History Resource Endpoint</div>
          <code style="font-size: 0.95rem; color: var(--vliz-blue); background: var(--bg-subtle); padding: 0.2rem 0.5rem; border-radius: var(--radius-sm); margin-top: 0.35rem; display: inline-block;">${baseUrl}${historyPath}</code>
        </div>
        <div style="display: flex; gap: 0.5rem;">
          <a href="${historyPath}.linkset.json" class="btn-download" style="padding: 0.4rem 0.8rem; font-size: 0.85rem;"><i class="fa-solid fa-link"></i> RFC 9264 History Linkset</a>
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        ${releases.map(rel => {
          const relPath = getEntityHtmlPath(rel);
          const isLatest = rel.id === series.latestVersionId;
          return `
            <div style="border: 1px solid ${isLatest ? '#3b82f6' : 'var(--panel-border)'}; background: ${isLatest ? '#f8fafc' : '#ffffff'}; border-radius: var(--radius-md); padding: 1.5rem; box-shadow: var(--shadow-sm);">
              <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 0.75rem;">
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                  <span style="background: ${isLatest ? '#2563eb' : '#64748b'}; color: #fff; font-weight: 700; font-size: 0.85rem; padding: 0.2rem 0.6rem; border-radius: 9999px;">v${rel.version} (${rel.releaseDate})</span>
                  ${isLatest ? '<span style="background: #dbeafe; color: #1e40af; font-weight: 600; font-size: 0.75rem; padding: 0.2rem 0.5rem; border-radius: 4px; text-transform: uppercase;">Latest Authoritative Release</span>' : ''}
                </div>
                ${rel.doi ? `<div><span style="font-size: 0.8rem; color: var(--text-muted);">Release DOI:</span> <a href="${rel.doi}" target="_blank" style="font-family: monospace; font-size: 0.85rem; color: var(--vliz-blue); font-weight: 600;">${rel.doi.replace('https://doi.org/', '')}</a></div>` : ''}
              </div>
              <h4 style="font-size: 1.15rem; margin: 0 0 0.5rem;"><a href="${relPath}" style="color: var(--text-primary); text-decoration: none;">${rel.title}</a></h4>
              <p style="font-size: 0.95rem; color: var(--text-secondary); margin: 0 0 1rem;">${rel.description}</p>
              <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
                <a href="${relPath}" class="btn-download" style="padding: 0.35rem 0.75rem; font-size: 0.85rem;">View Snapshot &rarr;</a>
                ${rel.distributions && rel.distributions.length > 0 ? `<a href="${rel.distributions[0].downloadUrl}" class="btn-download" style="padding: 0.35rem 0.75rem; font-size: 0.85rem; background: #0d9488;"><i class="fa-solid fa-download"></i> Download CSV</a>` : ''}
                <a href="${getEntityIdPath(rel)}.ttl" class="btn-download" style="padding: 0.35rem 0.75rem; font-size: 0.85rem; background: #475569;">Turtle RDF</a>
                <a href="${getEntityIdPath(rel)}.linkset.json" class="btn-download" style="padding: 0.35rem 0.75rem; font-size: 0.85rem; background: #475569;">Linkset JSON</a>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}

export function renderInstitutePageHtml(institute: MarineEntity, baseUrl: string): string {
  const slug = getEntityNameSlug(institute);
  const typeSlug = getEntityTypeSlug(institute);
  const members = (RESOURCES.filter(r => r.category === "person" && (r.properties["schema:worksFor"] === institute.id || (institute.properties["schema:member"] as string[] || []).includes(r.id))));
  const datasets = RESOURCES.filter(r => r.category === "dataset" && r.publisher === institute.id);

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${institute.title} - VLIZ Marine Data Portal</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="type" href="https://schema.org/Organization">
  <link rel="describedby" type="text/turtle" href="/id/${typeSlug}/${slug}.ttl">
  <link rel="alternate" type="application/ld+json" href="/id/${typeSlug}/${slug}.jsonld">
  <link rel="alternate" type="application/rdf+xml" href="/id/${typeSlug}/${slug}.rdf">
  <link rel="linkset" type="application/linkset+json" href="/id/${typeSlug}/${slug}.linkset.json">
</head>
<body>
  ${renderHeader('institutes')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <a href="/" style="color: var(--vliz-blue); text-decoration: none; font-weight: 600; font-size: 0.9rem;">&larr; Back to Catalogue</a>
      <h2 class="detail-title">${institute.title}</h2>
      <div class="meta-badges">
        <span class="card-badge institute">Research Organization</span>
        ${institute.doi ? `<span class="meta-badge">🏛️ ROR ID: <a href="${institute.doi}" target="_blank" style="color: inherit;">${institute.doi}</a></span>` : ''}
        <span class="meta-badge">📍 Oostende, Belgium</span>
      </div>
    </div>
  </div>

  <main class="main-container">
    <div class="detail-grid">
      <div>
        <div class="content-section">
          <h3 class="section-heading">🏛️ About the Organization</h3>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--text-secondary); margin: 0;">
            ${institute.description}
          </p>
        </div>

        <div class="content-section">
          <h3 class="section-heading">📦 Published Datasets (${datasets.length})</h3>
          <div class="dist-cards">
            ${datasets.map(ds => `
              <div class="dist-card">
                <div>
                  <span class="dist-format">Dataset</span>
                  <h4 class="dist-title">${ds.title}</h4>
                  <p class="dist-desc">${ds.description.substring(0, 120)}...</p>
                </div>
                <a href="${getEntityHtmlPath(ds)}" class="btn-download">View Dataset &rarr;</a>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="content-section">
          <h3 class="section-heading">👥 Research Staff & Data Officers (${members.length})</h3>
          <div class="meta-badges">
            ${members.map(m => `
              <a href="${getEntityHtmlPath(m)}" class="author-pill" style="padding: 0.4rem 0.8rem;">
                👤 <strong>${m.title}</strong> &bull; ${m.properties["schema:jobTitle"] || 'Scientist'}
              </a>
            `).join('')}
          </div>
        </div>
      </div>

      <aside>
        <div class="sidebar-panel">
          <div class="meta-group">
            <div class="meta-label">Location</div>
            <div class="meta-value">${institute.properties["schema:location"] || 'Oostende, Belgium'}</div>
          </div>
          <div class="meta-group">
            <div class="meta-label">Official Website</div>
            <div class="meta-value"><a href="https://www.vliz.be" target="_blank">www.vliz.be</a></div>
          </div>
          <div class="meta-group">
            <div class="meta-label">Persistent Identifier</div>
            <div class="meta-value"><code>${baseUrl}/id/${typeSlug}/${slug}</code></div>
          </div>
        </div>

        ${renderRtBox(institute.id, false)}
      </aside>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}

export function renderPublicationPageHtml(pub: MarineEntity, baseUrl: string): string {
  const slug = getEntityNameSlug(pub);
  const typeSlug = getEntityTypeSlug(pub);
  const authors = (pub.properties["schema:author"] as string[] || []).map(a => getResourceById(a)).filter(Boolean) as MarineEntity[];
  const aboutDataset = pub.properties["schema:about"] ? getResourceById(pub.properties["schema:about"] as string) : undefined;

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${pub.title} - VLIZ Marine Data Portal</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="type" href="https://schema.org/ScholarlyArticle">
  <link rel="describedby" type="text/turtle" href="/id/${typeSlug}/${slug}.ttl">
  <link rel="alternate" type="application/ld+json" href="/id/${typeSlug}/${slug}.jsonld">
  <link rel="alternate" type="application/rdf+xml" href="/id/${typeSlug}/${slug}.rdf">
  <link rel="linkset" type="application/linkset+json" href="/id/${typeSlug}/${slug}.linkset.json">
  <link rel="alternate" type="application/pdf" href="/data/ro-crate-paper.pdf">
</head>
<body>
  ${renderHeader('publications')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <a href="/" style="color: var(--vliz-blue); text-decoration: none; font-weight: 600; font-size: 0.9rem;">&larr; Back to Catalogue</a>
      <h2 class="detail-title">${pub.title}</h2>
      <div class="meta-badges">
        <span class="card-badge publication">Scientific Publication</span>
        ${pub.doi ? `<span class="meta-badge">📄 DOI: <a href="${pub.doi}" target="_blank" style="color: inherit;">${pub.doi.replace('https://doi.org/', '')}</a></span>` : ''}
        <span class="meta-badge">📅 Published: ${pub.properties["schema:datePublished"] || '2022-10-12'}</span>
        <span class="meta-badge">📖 Pensoft Publishers &bull; BISS</span>
      </div>
    </div>
  </div>

  <main class="main-container">
    <div class="detail-grid">
      <div>
        <div class="content-section">
          <h3 class="section-heading">📝 Abstract</h3>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--text-secondary); margin: 0;">
            ${pub.description}
          </p>
        </div>

        <div class="content-section">
          <h3 class="section-heading">📥 Full Article Download</h3>
          <div class="dist-cards">
            <div class="dist-card">
              <div>
                <span class="dist-format">PDF Article</span>
                <h4 class="dist-title">Peer-Reviewed Publication (Open Access)</h4>
                <p class="dist-desc">Official PDF document detailing RO-Crate and GitHub Actions data pipelines.</p>
              </div>
              <a href="/data/ro-crate-paper.pdf" class="btn-download" download>Download Article PDF (210 KB)</a>
            </div>
          </div>
        </div>

        ${aboutDataset ? `
        <div class="content-section">
          <h3 class="section-heading">🔗 Linked Underlying Dataset</h3>
          <div class="dist-card">
            <div>
              <span class="dist-format">Dataset</span>
              <h4 class="dist-title">${aboutDataset.title}</h4>
              <p class="dist-desc">${aboutDataset.description}</p>
            </div>
            <a href="${getEntityHtmlPath(aboutDataset)}" class="btn-download">Explore ARMS-MBON Dataset &rarr;</a>
          </div>
        </div>` : ''}
      </div>

      <aside>
        <div class="sidebar-panel">
          <div class="meta-group">
            <div class="meta-label">Authors</div>
            <div class="meta-value">
              ${authors.map(a => `<a href="${getEntityHtmlPath(a)}" class="author-pill">👤 ${a.title}</a>`).join('')}
            </div>
          </div>

          <div class="meta-group">
            <div class="meta-label">Persistent Identifier</div>
            <div class="meta-value"><code>${baseUrl}/id/${typeSlug}/${slug}</code></div>
          </div>

          <div class="meta-group">
            <div class="meta-label">Citation (BibTeX)</div>
            <pre style="background: var(--bg-subtle); padding: 0.75rem; border-radius: var(--radius-sm); font-size: 0.75rem; overflow-x: auto;">@article{portier2022rocrate,
  title={Contemporary data management for biodiversity observation networks},
  author={Portier, Marc and Decruw, Cedric and Exter, Katrina and Van Maldeghem, Laurian},
  journal={Biodiversity Information Science and Standards},
  volume={6},
  pages={e94630},
  year={2022},
  publisher={Pensoft Publishers}
}</pre>
          </div>
        </div>

        ${renderRtBox(pub.id, false)}
      </aside>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}

export function renderProjectPageHtml(proj: MarineEntity, baseUrl: string): string {
  const slug = getEntityNameSlug(proj);
  const typeSlug = getEntityTypeSlug(proj);
  const parts = (proj.properties["schema:hasPart"] as string[] || []).map(p => getResourceById(p)).filter(Boolean) as MarineEntity[];

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${proj.title} - VLIZ Marine Data Portal</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="type" href="https://schema.org/Project">
  <link rel="describedby" type="text/turtle" href="/id/${typeSlug}/${slug}.ttl">
  <link rel="alternate" type="application/ld+json" href="/id/${typeSlug}/${slug}.jsonld">
  <link rel="alternate" type="application/rdf+xml" href="/id/${typeSlug}/${slug}.rdf">
  <link rel="linkset" type="application/linkset+json" href="/id/${typeSlug}/${slug}.linkset.json">
</head>
<body>
  ${renderHeader('datasets')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <a href="/" style="color: var(--vliz-blue); text-decoration: none; font-weight: 600; font-size: 0.9rem;">&larr; Back to Catalogue</a>
      <h2 class="detail-title">${proj.title}</h2>
      <div class="meta-badges">
        <span class="card-badge project">Research Initiative</span>
        <span class="meta-badge">🏛️ Sponsor: Flanders Marine Institute (VLIZ)</span>
      </div>
    </div>
  </div>

  <main class="main-container">
    <div class="detail-grid">
      <div>
        <div class="content-section">
          <h3 class="section-heading">🎯 Project Objective</h3>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--text-secondary); margin: 0;">
            ${proj.description}
          </p>
        </div>

        <div class="content-section">
          <h3 class="section-heading">📦 Associated Datasets (${parts.length})</h3>
          <div class="dist-cards">
            ${parts.map(p => `
              <div class="dist-card">
                <div>
                  <span class="dist-format">Dataset</span>
                  <h4 class="dist-title">${p.title}</h4>
                  <p class="dist-desc">${p.description.substring(0, 100)}...</p>
                </div>
                <a href="${getEntityHtmlPath(p)}" class="btn-download">Explore Dataset &rarr;</a>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <aside>
        <div class="sidebar-panel">
          <div class="meta-group">
            <div class="meta-label">Persistent Identifier</div>
            <div class="meta-value"><code>${baseUrl}/id/${typeSlug}/${slug}</code></div>
          </div>
        </div>
        ${renderRtBox(proj.id, false)}
      </aside>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}

export function renderPersonPageHtml(person: MarineEntity, baseUrl: string): string {
  const slug = getEntityNameSlug(person);
  const typeSlug = getEntityTypeSlug(person);
  const orcid = person.properties["owl:sameAs"] as string;
  const authoredDatasets = RESOURCES.filter(r => r.category === "dataset" && (r.creators || []).includes(person.id));
  const authoredPubs = RESOURCES.filter(r => r.category === "publication" && ((r.properties["schema:author"] as string[] || []).includes(person.id)));

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>${person.title} - VLIZ Marine Data Portal</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="type" href="https://schema.org/Person">
  <link rel="describedby" type="text/turtle" href="/id/${typeSlug}/${slug}.ttl">
  <link rel="alternate" type="application/ld+json" href="/id/${typeSlug}/${slug}.jsonld">
  <link rel="alternate" type="application/rdf+xml" href="/id/${typeSlug}/${slug}.rdf">
  <link rel="linkset" type="application/linkset+json" href="/id/${typeSlug}/${slug}.linkset.json">
</head>
<body>
  ${renderHeader('datasets')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <a href="/" style="color: var(--vliz-blue); text-decoration: none; font-weight: 600; font-size: 0.9rem;">&larr; Back to Catalogue</a>
      <h2 class="detail-title">👤 ${person.title}</h2>
      <div class="meta-badges">
        <span class="card-badge person">${person.properties["schema:jobTitle"] || 'Researcher'}</span>
        ${orcid ? `<span class="meta-badge">🟢 ORCID: <a href="${orcid}" target="_blank" style="color: inherit;">${orcid.replace('https://orcid.org/', '')}</a></span>` : ''}
        <span class="meta-badge"><a href="/id/institute/vliz.html" style="color: inherit; text-decoration: none;">🏛️ Flanders Marine Institute</a></span>
      </div>
    </div>
  </div>

  <main class="main-container">
    <div class="detail-grid">
      <div>
        <div class="content-section">
          <h3 class="section-heading">📋 Biography</h3>
          <p style="font-size: 1.05rem; line-height: 1.7; color: var(--text-secondary); margin: 0;">
            ${person.description}
          </p>
        </div>

        ${authoredDatasets.length > 0 ? `
        <div class="content-section">
          <h3 class="section-heading">📦 Authored & Curated Datasets (${authoredDatasets.length})</h3>
          <div class="dist-cards">
            ${authoredDatasets.map(d => `
              <div class="dist-card">
                <div>
                  <span class="dist-format">Dataset</span>
                  <h4 class="dist-title">${d.title}</h4>
                </div>
                <a href="${getEntityHtmlPath(d)}" class="btn-download">View Dataset &rarr;</a>
              </div>
            `).join('')}
          </div>
        </div>` : ''}

        ${authoredPubs.length > 0 ? `
        <div class="content-section">
          <h3 class="section-heading">📄 Publications (${authoredPubs.length})</h3>
          <div class="dist-cards">
            ${authoredPubs.map(p => `
              <div class="dist-card">
                <div>
                  <span class="dist-format">Publication</span>
                  <h4 class="dist-title">${p.title}</h4>
                </div>
                <a href="${getEntityHtmlPath(p)}" class="btn-download">View Publication &rarr;</a>
              </div>
            `).join('')}
          </div>
        </div>` : ''}
      </div>

      <aside>
        <div class="sidebar-panel">
          <div class="meta-group">
            <div class="meta-label">Persistent Identifier</div>
            <div class="meta-value"><code>${baseUrl}/id/${typeSlug}/${slug}</code></div>
          </div>
        </div>
        ${renderRtBox(person.id, false)}
      </aside>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}

export function renderDcatHtml(resources: MarineEntity[], baseUrl: string): string {
  const datasets = resources.filter(r => r.category === "dataset");
  const services = resources.filter(r => r.category === "service" || r.category === "api");

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>DCAT Data Catalogue - VLIZ Marine Linked Data Portal</title>
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <link rel="stylesheet" href="/style.css">
  <link rel="type" href="http://www.w3.org/ns/dcat#Catalog">
  <link rel="profile" href="https://www.w3.org/TR/vocab-dcat/">
  <link rel="alternate" type="text/turtle" href="/catalog/dcat.ttl">
  <link rel="alternate" type="application/ld+json" href="/catalog/dcat.jsonld">
</head>
<body>
  ${renderHeader('catalog')}

  <div class="detail-header">
    <div class="detail-header-inner">
      <h2 class="detail-title">📚 W3C DCAT-3 Data Catalogue</h2>
      <p style="color: var(--text-secondary); font-size: 1.1rem; margin: 0 0 1rem;">
        Standardized DCAT-AP v2 / DCAT-3 catalogue describing marine data assets, distributions, and APIs published by Flanders Marine Institute (VLIZ).
      </p>
      <div class="meta-badges">
        <a href="/catalog/dcat.ttl" class="meta-badge" download>🐢 Download dcat.ttl (Turtle)</a>
        <a href="/catalog/dcat.jsonld" class="meta-badge" download>📜 Download dcat.jsonld (JSON-LD)</a>
      </div>
    </div>
  </div>

  <main class="main-container">
    <div class="content-section">
      <h3 class="section-heading">📦 Catalogue Datasets (${datasets.length})</h3>
      <div class="cards-grid">
        ${datasets.map(ds => `
          <div class="card">
            <h3 class="card-title"><a href="${getEntityHtmlPath(ds)}">${ds.title}</a></h3>
            <p class="card-desc">${ds.description}</p>
            <div class="card-tags">
              ${(ds.distributions || []).map(d => `<span class="tag">${d.format}</span>`).join(' ')}
            </div>
            <div class="card-footer">
              <a href="${getEntityHtmlPath(ds)}" class="card-link">View Dataset Details &rarr;</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <div class="content-section">
      <h3 class="section-heading">⚡ Data Services / APIs (${services.length})</h3>
      <div class="cards-grid">
        ${services.map(api => `
          <div class="card">
            <h3 class="card-title"><a href="/api/docs/">${api.title}</a></h3>
            <p class="card-desc">${api.description}</p>
            <div class="card-tags">
              <span class="tag">OpenAPI 3.0</span>
              <span class="tag">JSON Subsetting</span>
            </div>
            <div class="card-footer">
              <a href="/api/docs/" class="card-link">Explore Swagger UI &rarr;</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  </main>

  ${renderFooter()}
</body>
</html>`;
}
