export const ContactCSS = `
  /* ── GLOBALS & LAYOUT ── */
  html, body {
    margin: 0;
    padding: 0;
    width: 100%;
    height: 100%;
    overflow-x: hidden;
    font-family: "Inter", "Helvetica Neue", sans-serif;
  }

  .contact-wrap {
    position: relative;
    width: 100%;
    min-height: 100vh;
    padding: 120px 80px 40px;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    z-index: 2;
    overflow: hidden;
  }

  @media (max-width: 768px) {
    .contact-wrap {
      padding: 100px 30px 40px;
    }
  }

  /* ── PAGE HEADER ── */
  .page-header {
    display: flex;
    align-items: center;
    gap: 30px;
    opacity: 0;
    animation: fadeInSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }

  .page-header-nr {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    font-weight: 500;
    color: #fff;
    width: 44px;
    height: 44px;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .page-header-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.15em;
    color: #fff;
    text-transform: uppercase;
  }

  /* ── MASSIVE HERO TITLE ── */
  .contact-hero-title {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(60px, 12vw, 180px);
    font-weight: 700;
    color: #fff;
    line-height: 0.85;
    margin: 40px 0 60px;
    text-transform: uppercase;
    letter-spacing: -0.04em;
    transform-origin: left center;
    will-change: transform, color;
    display: flex;
    flex-wrap: wrap;
    column-gap: 20px;
  }

  /* ── GOD MODE ACCENT HOVER ── */
  /* A deep fluid gradient that reveals on hover */
  .contact-hero-word {
    display: inline-block;
    background: linear-gradient(135deg, #fff 0%, #fff 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    transition: background 0.5s ease;
  }

  .contact-hero-word.glow-hover {
    background: linear-gradient(135deg, #00f5ff 0%, #8b5cf6 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    animation: godModePulse 3s infinite alternate;
  }

  @keyframes godModePulse {
    0% { filter: drop-shadow(0 0 10px rgba(0, 245, 255, 0.4)); }
    100% { filter: drop-shadow(0 0 30px rgba(139, 92, 246, 0.8)); }
  }

  /* ── CONTENT GRID ── */
  .contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 80px;
    margin-top: auto;
  }

  @media (max-width: 1024px) {
    .contact-grid {
      grid-template-columns: 1fr;
      gap: 60px;
    }
  }

  /* ── LEFT COLUMN: DIRECT EMAIL ── */
  .contact-info-block {
    display: flex;
    flex-direction: column;
    gap: 24px;
    opacity: 0;
    animation: fadeInSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards;
  }

  .status-badge {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 10px 20px;
    border: 1px solid rgba(255,255,255,0.2);
    border-radius: 100px;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 14px;
    font-weight: 800;
    text-transform: uppercase;
    letter-spacing: 0.1em;
    color: #fff;
    width: fit-content;
    background: rgba(0,0,0,0.7);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
  }

  .status-dot {
    width: 8px;
    height: 8px;
    background-color: #00f5ff;
    border-radius: 50%;
    box-shadow: 0 0 10px #00f5ff;
    animation: pulse 2s infinite;
  }

  .direct-email {
    font-family: 'Space Grotesk', sans-serif;
    font-size: clamp(24px, 4vw, 48px);
    font-weight: 800;
    color: #00f5ff;
    text-decoration: none;
    position: relative;
    width: fit-content;
    transition: color 0.3s, text-shadow 0.3s;
    text-shadow: 0 4px 20px rgba(0,0,0,0.9);
  }

  .direct-email::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 100%;
    height: 2px;
    background: #00f5ff;
    transform: scaleX(0);
    transform-origin: right;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .direct-email:hover::after {
    transform: scaleX(1);
    transform-origin: left;
  }
  .direct-email:hover {
    color: #00f5ff;
  }

  /* ── RIGHT COLUMN: MAGNETIC LINKS ── */
  .socials-block {
    display: flex;
    flex-direction: column;
    gap: 20px;
    opacity: 0;
    animation: fadeInSlideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) 0.3s forwards;
  }

  .magnetic-button {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 24px 32px;
    background: rgba(0, 0, 0, 0.65);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px solid rgba(255, 255, 255, 0.15);
    border-radius: 16px;
    text-decoration: none;
    color: #fff;
    font-family: 'Space Grotesk', sans-serif;
    font-size: 18px;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    transition: border-color 0.4s ease, background 0.4s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1);
    overflow: hidden;
    will-change: transform;
  }

  .magnetic-button-content {
    display: flex;
    align-items: center;
    gap: 16px;
    pointer-events: none; /* so mouse events go to parent */
    z-index: 2;
  }

  .magnetic-button:hover {
    border-color: rgba(0, 245, 255, 0.6);
    background: rgba(0, 0, 0, 0.85);
  }

  .magnetic-icon {
    width: 24px;
    height: 24px;
    color: rgba(255, 255, 255, 0.9);
    transition: color 0.3s;
  }

  .magnetic-button:hover .magnetic-icon {
    color: #00f5ff;
  }

  .magnetic-arrow {
    width: 20px;
    height: 20px;
    color: #fff;
    transition: transform 0.4s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .magnetic-button:hover .magnetic-arrow {
    transform: translate(6px, -6px);
  }

  /* ── ANIMATIONS ── */
  @keyframes fadeInSlideUp {
    0% {
      opacity: 0;
      transform: translateY(40px);
    }
    100% {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes pulse {
    0% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.5); opacity: 0.5; }
    100% { transform: scale(1); opacity: 1; }
  }

  /* ── FLUID MASK ── */
  .fluid-text-mask {
    -webkit-text-stroke: 1px rgba(255,255,255,0.4);
    color: rgba(255, 255, 255, 0.05); /* Slightly visible fill */
  }
  .fluid-text-mask.active {
    color: #fff;
    -webkit-text-stroke: 0;
  }
`;
