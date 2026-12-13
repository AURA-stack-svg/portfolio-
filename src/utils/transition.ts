/**
 * Page transition — exact replica of galekto.com's TxOut / TxIn system.
 *
 * HOW IT WORKS:
 *  TxOut(url, text, color)
 *    → Builds the 3-panel overlay in the DOM
 *    → Center panel slides up first, then side panels follow
 *    → Filled text clip-path animates from bottom to reveal text, then drains from top
 *    → After navDelay ms, does window.location.href = url (full navigation, NOT React Router)
 *
 *  TxIn()
 *    → Called on mount of the arriving page
 *    → Removes the #txInitCover (created by the inline head script before React renders)
 *    → Slides that cover DOWN off screen to reveal the new page
 *
 * IMPORTANT: Always use window.location.href — never React Router navigate().
 * React Router tears down the component tree immediately, killing the DOM animation.
 */

const CFG = {
  panelMs:     600,
  sideDelay:   100,
  fillDelay:   460,
  fillMs:      820,
  unfillDelay: 1340,
  unfillMs:    580,
  navDelay:    2050,  // navigate after animation fully completes
  exitMs:      680,   // slide-down duration on arriving page
  exitDelay:   80,    // short pause before slide-down starts
};

// ─── Build the overlay DOM ────────────────────────────────────────────────────
function buildOverlay(text: string, bgColor: string): HTMLElement {
  // Remove any stale overlay
  const old = document.getElementById("txOverlay");
  if (old) old.remove();

  // How many word rows to fill the screen height
  const rowCount = window.innerWidth <= 768 ? 8 : 14;

  let rowsOutline = "";
  let rowsFilled  = "";
  for (let i = 0; i < rowCount; i++) {
    rowsOutline += `<span class="tx-word">${text}</span>`;
    rowsFilled  += `<span class="tx-word">${text}</span>`;
  }

  const el = document.createElement("div");
  el.id = "txOverlay";
  el.setAttribute("aria-hidden", "true");
  el.innerHTML = `
    <div class="tx-panels">
      <div class="tx-p tx-p--l" style="background:${bgColor}"></div>
      <div class="tx-p tx-p--c" style="background:${bgColor}"></div>
      <div class="tx-p tx-p--r" style="background:${bgColor}"></div>
    </div>
    <div class="tx-text">
      <div class="tx-words tx-words--o">${rowsOutline}</div>
      <div class="tx-words tx-words--f">${rowsFilled}</div>
    </div>
  `;

  // Append to body — CSS gives it z-index 9900 (INSIDE the CRT frame at 9918-9921)
  document.body.appendChild(el);
  return el;
}

// ─── Animate panels + text ────────────────────────────────────────────────────
function runEnterAnimation(el: HTMLElement): void {
  const center  = el.querySelector(".tx-p--c") as HTMLElement;
  const left    = el.querySelector(".tx-p--l") as HTMLElement;
  const right   = el.querySelector(".tx-p--r") as HTMLElement;
  const filled  = el.querySelector(".tx-words--f") as HTMLElement;

  // Start all panels below the screen
  [center, left, right].forEach(p => {
    p.style.transition = "none";
    p.style.transform  = "translateY(110%)";
  });
  // Filled text starts clipped (CSS already sets this, but enforce in JS too)
  filled.style.transition = "none";
  filled.style.clipPath   = "inset(0 0 100% 0)";

  // Make overlay visible
  el.style.visibility = "visible";
  void el.offsetHeight; // force reflow so the transition styles apply

  // ① Center panel slides up
  setTimeout(() => {
    center.style.transition = `transform ${CFG.panelMs}ms cubic-bezier(0.77,0,0.18,1)`;
    center.style.transform  = "translateY(0)";
  }, 10);

  // ② Side panels follow slightly after
  setTimeout(() => {
    left.style.transition   = `transform ${CFG.panelMs}ms cubic-bezier(0.77,0,0.18,1)`;
    right.style.transition  = `transform ${CFG.panelMs}ms cubic-bezier(0.77,0,0.18,1)`;
    left.style.transform    = "translateY(0)";
    right.style.transform   = "translateY(0)";
  }, CFG.sideDelay);

  // ③ Filled text sweeps up from bottom (reveal)
  setTimeout(() => {
    filled.style.transition = `clip-path ${CFG.fillMs}ms cubic-bezier(0.65,0,0.35,1)`;
    filled.style.clipPath   = "inset(0 0 0% 0)";
  }, CFG.fillDelay);

  // ④ Filled text drains from top (disappear)
  setTimeout(() => {
    filled.style.transition = `clip-path ${CFG.unfillMs}ms cubic-bezier(0.65,0,0.35,1)`;
    filled.style.clipPath   = "inset(100% 0 0 0)";
  }, CFG.unfillDelay);
}

// ─── PUBLIC: trigger exit transition and navigate ─────────────────────────────
export const TxOut = (url: string, text: string, bgColor: string): void => {
  // Store for the arriving page's TxIn to use
  sessionStorage.setItem("txText",  text  || "LOADING");
  sessionStorage.setItem("txColor", bgColor || "#1a1614");

  // While leaving, the old page must stop reacting to the mouse (e.g. the
  // Projects hover preview sits above the transition panels).
  document.body.classList.add("tx-leaving");

  const el = buildOverlay(text || "LOADING", bgColor || "#1a1614");
  runEnterAnimation(el);

  // Navigate with full page load AFTER animation completes
  // Using window.location.href — NOT React Router navigate() — so the
  // DOM animation isn't killed by React's component teardown.
  setTimeout(() => {
    window.location.href = url;
  }, CFG.navDelay);
};

// ─── PUBLIC: run page-enter reveal on the arriving page ───────────────────────
export const TxIn = (): void => {
  const text  = sessionStorage.getItem("txText");
  const color = sessionStorage.getItem("txColor") || "#1a1614";

  // Always clear — even if we don't animate, clean up storage
  sessionStorage.removeItem("txText");
  sessionStorage.removeItem("txColor");

  // The inline <head> script created #txInitCover before React rendered.
  // Now slide it DOWN to reveal the page.
  const cover = document.getElementById("txInitCover");
  if (cover) {
    void cover.offsetHeight;
    setTimeout(() => {
      cover.style.transition = `transform ${CFG.exitMs}ms cubic-bezier(0.77,0,0.18,1)`;
      cover.style.transform  = "translateY(100%)";
    }, CFG.exitDelay);
    setTimeout(() => {
      if (cover.parentNode) cover.parentNode.removeChild(cover);
    }, CFG.exitDelay + CFG.exitMs + 40);
    return;
  }

  // Fallback: if no txInitCover (e.g. direct URL load or hard refresh),
  // still do the slide-down if txText was set
  if (!text) return;

  const old = document.getElementById("txOverlay");
  if (old) old.remove();

  const el = document.createElement("div");
  el.id = "txOverlay";
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = `
    position:fixed;inset:0;z-index:9900;
    background:${color};
    transform:translateY(0);
    visibility:visible;
    pointer-events:none;
    overflow:hidden;
  `;
  document.body.appendChild(el);
  void el.offsetHeight;

  setTimeout(() => {
    el.style.transition = `transform ${CFG.exitMs}ms cubic-bezier(0.77,0,0.18,1)`;
    el.style.transform  = "translateY(100%)";
  }, CFG.exitDelay);

  setTimeout(() => {
    if (el.parentNode) el.parentNode.removeChild(el);
  }, CFG.exitDelay + CFG.exitMs + 40);
};

// Browser Back/Forward can restore a page straight from memory, frozen
// mid-transition. Clean the leftover overlay so the page is usable again.
if (typeof window !== "undefined") {
  window.addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    document.body.classList.remove("tx-leaving");
    document.getElementById("txOverlay")?.remove();
  });
}
