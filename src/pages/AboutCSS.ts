export const GalektoAboutCSS = `
/* ── PAGE HEADER (Right side) ── */
.page-header {
  position: fixed;
  top: 50%;
  right: 48px;
  transform: translateY(-50%);
  z-index: 10;
  text-align: right;
  pointer-events: none;
  user-select: none;
}
.page-header-nr {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.70rem;
  font-weight: 600;
  letter-spacing: 0.12em;
  color: #fff;
  margin-bottom: 6px;
}
.page-header-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(1.8rem, 3.5vw, 3.5rem);
  text-transform: uppercase;
  line-height: 0.88;
  color: rgba(255, 255, 255, 0.08);
  letter-spacing: 0.02em;
}

/* ── HERO TITLE ── */
.projects-hero-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(4.5rem, 11vw, 13rem);
  text-transform: uppercase;
  line-height: 0.82;
  letter-spacing: -0.01em;
  margin: 0 0 40px 0;
  color: rgba(255, 255, 255, 0.85);
  background-image: linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* ── PAGE INTRO ── */
.page-intro {
  width: 100%;
  padding: 0;
  margin-bottom: 48px;
}
.page-intro-text {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1.1rem, 2.2vw, 2.2rem);
  font-weight: 700;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
  margin: 0;
  text-transform: uppercase;
  letter-spacing: 0.02em;
  width: 100%;
}

/* ── SYSTEMATIC INTRO GRID ── */
.intro-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px 48px;
  max-width: 900px;
}
.intro-grid-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.intro-label {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.65rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.45);
  margin-bottom: 2px;
}
.intro-value {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1.4rem, 2.5vw, 2.5rem);
  font-weight: 900;
  color: #fff;
  line-height: 1.1;
  letter-spacing: 0.02em;
}
.intro-sub {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.8rem;
  font-weight: 500;
  color: rgba(255, 255, 255, 0.75);
}

@media (max-width: 768px) {
  .intro-grid { grid-template-columns: 1fr; gap: 24px; }
}

/* ── VIEW CV LINK (FLUID) ── */
.about-cv-link {
  display: inline-block;
  margin-top: 64px;
  text-decoration: none;
  cursor: none;
  transition: transform 0.3s ease;
}
.about-cv-link:hover {
  transform: translateX(10px);
}
.about-cv-text {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(3rem, 6vw, 5rem);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  line-height: 0.9;
  color: #000 !important;
  border-bottom: 3px solid rgba(0, 0, 0, 0.5);
  padding-bottom: 8px;
}

/* ── PROJECTS WRAP ── */
.projects-wrap {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  padding: 120px 64px 0 48px;
  overflow-x: hidden;
  overflow-y: auto;
  scrollbar-width: none;
  touch-action: pan-y;
  background-color: #ef4444; /* Start Red */
  transition: background-color 0.1s;
}
.projects-wrap::-webkit-scrollbar { display: none; }

/* ── PROJECT LIST ── */
.projects-list {
  width: 100%;
  list-style: none;
  margin: 0 0 32px 0;
  padding: 0;
}
.project-row-link {
  display: block;
  text-decoration: none;
  color: inherit;
}
.project-row {
  border-top: 1px solid rgba(255,255,255,0.18);
  cursor: none;
  transition: border-color 0.3s;
}
.project-row:last-child {
  border-bottom: 1px solid rgba(255,255,255,0.18);
}
.project-row-head {
  display: flex;
  align-items: center;
  gap: 0;
  padding: 22px 0;
  transition: padding 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.project-row-nr {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1.4rem, 2.2vw, 2.2rem);
  font-weight: 900;
  letter-spacing: 0.04em;
  color: rgba(255, 255, 255, 0.65);
  width: 72px;
  flex-shrink: 0;
  line-height: 1;
  transition: color 0.35s;
}
.project-row-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(2.2rem, 5vw, 5.5rem);
  text-transform: uppercase;
  line-height: 0.9;
  letter-spacing: 0.01em;
  color: rgba(255, 255, 255, 0.70);
  flex: 1;
  transition: color 0.35s, letter-spacing 0.35s cubic-bezier(0.22, 1, 0.36, 1);
}
.project-row-cat,
.project-row-client {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 700;
  font-size: clamp(1.1rem, 2.2vw, 2.2rem);
  text-transform: uppercase;
  line-height: 1;
  letter-spacing: 0.02em;
  color: rgba(255, 255, 255, 0.55);
  flex-shrink: 0;
  padding: 0 20px;
  transition: color 0.35s;
}
.project-row-year {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.68rem;
  font-weight: 500;
  letter-spacing: 0.08em;
  color: rgba(255, 255, 255, 0.75);
  flex-shrink: 0;
  padding-top: 4px;
  transition: color 0.35s;
}
/* hover states — text turns dark */
.project-row:hover .project-row-title { color: #0d0d0d; letter-spacing: 0.03em; }
.project-row:hover .project-row-nr { color: #0d0d0d; }
.project-row:hover .project-row-cat { color: #0d0d0d; }
.project-row:hover .project-row-client { color: #0d0d0d; }
.project-row:hover .project-row-year { color: rgba(0, 0, 0, 0.45); }

/* ── PROJECTS (DARK TEXT ON GRAY BG) ── */
.projects-dark .project-row {
  border-top: 1px solid rgba(28, 25, 23, 0.10);
}
.projects-dark .project-row:last-child {
  border-bottom: 1px solid rgba(28, 25, 23, 0.10);
}
.projects-dark .project-row-nr {
  color: #1c1917;
  opacity: 0.85;
}
.projects-dark .project-row-title {
  color: #1c1917;
}
.projects-dark .project-row-cat,
.projects-dark .project-row-client,
.projects-dark .project-row-year {
  color: rgba(28, 25, 23, 0.75);
}
.projects-dark .project-row:hover .project-row-title,
.projects-dark .project-row:hover .project-row-nr,
.projects-dark .project-row:hover .project-row-cat,
.projects-dark .project-row:hover .project-row-client {
  color: #ef4444; /* hover color turns red to match theme */
}


/* ── JOURNEY SECTION ── */
.journey-section {
  margin-top: 80px;
  padding: 0 0 64px;
}
.journey-hero {
  padding: 0 0 24px 0;
  margin-bottom: 0;
  display: flex;
  flex-direction: column;
}
.journey-hero-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(4.5rem, 11vw, 13rem);
  text-transform: uppercase;
  line-height: 0.82;
  letter-spacing: -0.01em;
  color: #ef4444; /* Matches red bg, reveals when bg turns gray */
  margin: 0 0 48px 0;
}
.journey-hero-sub {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1rem, 1.8vw, 1.6rem);
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: rgba(28, 25, 23, 0.75);
  margin: 0;
}

.journey-entry {
  border-top: 1px solid rgba(28, 25, 23, 0.10);
  padding: 28px 0;
  position: relative;
}
.journey-entry:last-child {
  border-bottom: 1px solid rgba(28, 25, 23, 0.10);
}
.journey-entry-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 10px;
}
.journey-nr {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1rem, 1.6vw, 1.8rem);
  font-weight: 900;
  letter-spacing: 0.04em;
  color: #1c1917;
  opacity: 0.85;
  line-height: 1;
  flex-shrink: 0;
  width: 32px;
}

/* ── ACHIEVEMENTS GALLERY (CARD DECK FAN) ── */
.achievements-gallery {
  position: relative;
  width: 100%;
  max-width: 600px;
  height: 350px;
  margin: 64px auto;
  display: flex;
  justify-content: center;
  align-items: center;
}
.achievement-card {
  position: absolute;
  width: 380px;
  height: 260px;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.4);
  transition: all 0.6s cubic-bezier(0.25, 1, 0.5, 1);
  cursor: none;
  background: #000;
  border: 1px solid rgba(255,255,255,0.1);
  transform-origin: bottom center;
}

/* Default Stacked Positions */
.card-1 { transform: rotate(-4deg) translateX(-15px) translateY(10px); z-index: 1; filter: brightness(0.6); }
.card-2 { transform: rotate(0deg) translateX(0) translateY(0); z-index: 2; filter: brightness(0.9); }
.card-3 { transform: rotate(4deg) translateX(15px) translateY(10px); z-index: 0; filter: brightness(0.4); }

/* Hover Fan Out Animation */
.achievements-gallery:hover .card-1 {
  transform: rotate(-12deg) translateX(-160px) translateY(-10px) scale(1.05);
  z-index: 3;
  filter: brightness(1);
  box-shadow: 0 20px 40px rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.3);
}
.achievements-gallery:hover .card-2 {
  transform: rotate(0deg) translateX(0) translateY(-30px) scale(1.1);
  z-index: 4;
  filter: brightness(1.1);
  box-shadow: 0 30px 60px rgba(239, 68, 68, 0.35);
  border-color: rgba(239, 68, 68, 0.5);
}
.achievements-gallery:hover .card-3 {
  transform: rotate(12deg) translateX(160px) translateY(-10px) scale(1.05);
  z-index: 3;
  filter: brightness(1);
  box-shadow: 0 20px 40px rgba(239, 68, 68, 0.2);
  border-color: rgba(239, 68, 68, 0.3);
}

.achievement-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  pointer-events: none;
}

.journey-company {
  font-family: 'Barlow Condensed', sans-serif;
  font-weight: 900;
  font-size: clamp(1.9rem, 3.5vw, 4rem);
  text-transform: uppercase;
  line-height: 0.88;
  letter-spacing: 0.01em;
  color: #1c1917;
  margin: 0;
}
.journey-period {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  color: #1c1917;
  opacity: 0.75;
  flex-shrink: 0;
  margin-left: auto;
}
.journey-entry-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-left: 44px;
}
.journey-role {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1rem, 1.6vw, 1.5rem);
  font-weight: 900;
  text-transform: uppercase;
  letter-spacing: 0.03em;
  color: #1c1917;
  opacity: 0.85;
}
.journey-cat {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.58rem;
  font-weight: 700;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  color: #f4f2ee;
  background: #1c1917;
  padding: 5px 12px;
  border-radius: 2px;
  flex-shrink: 0;
  align-self: center;
  margin-bottom: 0;
}
.journey-desc {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.82rem;
  font-weight: 600;
  line-height: 1.7;
  color: #1c1917;
  opacity: 0.68;
  margin: 0;
  max-width: 820px;
}

/* ── SKILLS ── */
.journey-skills-wrap {
  padding: 40px 0 0 0;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.journey-skills-label {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1rem, 1.8vw, 1.6rem);
  font-weight: 700;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  color: rgba(28, 25, 23, 0.75);
}
.journey-skills {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}
.skill-tag {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.62rem;
  font-weight: 600;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  color: #1c1917;
  border: 1px solid rgba(28, 25, 23, 0.22);
  padding: 6px 16px;
  border-radius: 2px;
}
.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32px;
}
.skill-category {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.skill-cat-title {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1rem, 1.4vw, 1.2rem);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: #1c1917;
  opacity: 0.85;
  margin: 0;
  border-bottom: 1px solid rgba(28, 25, 23, 0.10);
  padding-bottom: 8px;
}

/* ── FOOTER ── */
.site-footer {
  margin-left: -48px;
  margin-right: -64px;
  padding: 36px 64px 48px 48px;
  background: #1c1917;
  margin-top: 40px;
}
.footer-inner {
  display: flex;
  flex-direction: column;
  gap: 48px;
}
.footer-main {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 32px;
}
.footer-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.footer-nav-link {
  font-family: 'Barlow Condensed', sans-serif;
  font-size: clamp(1.1rem, 1.8vw, 2rem);
  font-weight: 900;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  line-height: 1;
  color: rgba(255, 255, 255, 0.40);
  text-decoration: none;
  transition: color 0.25s;
}
.footer-nav-link:hover { color: #fff; }
.footer-right {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 10px;
  padding-top: 4px;
}
.footer-location {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.65rem;
  font-weight: 500;
  letter-spacing: 0.10em;
  text-transform: uppercase;
  color: #aaaaaa;
}
.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.07);
  padding-top: 20px;
  text-align: center;
}
.footer-copy {
  font-family: 'Space Grotesk', sans-serif;
  font-size: 0.63rem;
  font-weight: 400;
  letter-spacing: 0.04em;
  color: #888888;
}

/* Responsive Overrides */
@media (max-width: 768px) {
  .projects-wrap { padding: 80px 24px 0 24px; }
  .projects-hero-title { font-size: clamp(3.5rem, 16vw, 6rem); margin-bottom: 28px; }
  .page-intro { margin-bottom: 40px; }
  .page-header { display: none; }
  .projects-list { margin-bottom: 48px; }
  .project-row-cat, .project-row-client { display: none; }
  
  .journey-hero { padding: 0 0 16px 0; }
  .journey-hero-title { font-size: clamp(3.5rem, 16vw, 6rem); margin-bottom: 32px; }
  .skills-grid { grid-template-columns: 1fr; }
  .journey-entry { padding: 20px 0; }
  .journey-entry-head { flex-wrap: wrap; gap: 8px; }
  .journey-nr { font-size: 0.85rem; width: 20px; }
  .journey-company { font-size: clamp(1.8rem, 7vw, 2.6rem); flex: 1; }
  .journey-period { width: 100%; padding-left: 26px; margin-left: 0; margin-top: 2px; }
  .journey-entry-body { padding-left: 26px; gap: 6px; }
`;
