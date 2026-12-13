import { useState, useEffect } from "react";
import { PROFILE } from "@/data/resume";
import { Nav } from "@/components/dom/Nav";
import { FloatingAI } from "@/components/dom/FloatingAI";
import { TxOut, TxIn } from "@/utils/transition";
import { TVPreloader } from "@/components/dom/TVPreloader";
import { CRTFrame } from "@/components/dom/CRTFrame";
import { GenesisPortal } from "./sections/GenesisPortal";
import { SynapticFabric } from "./sections/SynapticFabric";
import { Toolkit } from "./sections/Toolkit";
import { LatentGallery } from "./sections/LatentGallery";
import "../galekto.css";

const Index = () => {
  const [preloaderDone, setPreloaderDone] = useState(() => {
    if (typeof window === "undefined") return false;
    // Skip preloader ONLY if coming from a page transition (txText exists).
    // This allows the preloader to run normally when first visiting or manually reloading.
    if (sessionStorage.getItem("txText")) {
      return true;
    }
    return false;
  });
  const [isHome, setIsHome] = useState(true);

  useEffect(() => {
    if (preloaderDone && sessionStorage.getItem("txText")) {
      TxIn(); // Slide down the transition overlay if we arrived via TxOut
    } else if (preloaderDone) {
      // If the TV preloader just finished naturally, 
      // we still might need to ensure the init cover is removed.
      // But TV preloader sits above it, or TxIn can handle it safely.
      TxIn(); 
    }
  }, [preloaderDone]);

  useEffect(() => {
    // TVPreloader calls onDone when its internal sequence finishes.
    // No artificial timeout needed.
    
    const handleScroll = () => {
      setIsHome(window.scrollY < window.innerHeight * 0.8);
      
      // Only lock scroll if we are exactly at the top!
      if (window.scrollY <= 10) {
        document.body.style.overflow = "hidden";
      } else {
        document.body.style.overflow = "auto";
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <>
      <title>{`${PROFILE.name} — ${PROFILE.title}`}</title>
      <meta name="description" content={`${PROFILE.name} — full-stack engineer & ML developer.`} />
      <meta name="theme-color" content="#000008" />

      {/* TV/CRT Preloader */}
      {!preloaderDone && (
        <TVPreloader onDone={() => setPreloaderDone(true)} />
      )}

      {/* (Topographic background lives inside GenesisPortal — a second,
          fully hidden copy used to render here at 60fps for nothing) */}

      {/* CRT page overlay: scanlines, grain, vignette, bezel */}
      <CRTFrame />

      {/* Nav: crosshair cursor + morphing dot menu */}
      <Nav />

      {/* Custom hover styles for side labels (from main.txt) */}
      <style>{`
        /* Base states: Container always visible. Text is bold black. Number is faint. */
        .gl-side { opacity: 1; transition: scale 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
        .gl-side .gl-side-nr {
          color: #111111 !important;
          opacity: 0.07 !important;
          transition: color 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), text-shadow 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }
        .gl-side .gl-side-text {
          color: #111111 !important;
          font-weight: 600 !important;
          transition: color 0.5s cubic-bezier(0.22, 1, 0.36, 1), text-shadow 0.5s cubic-bezier(0.22, 1, 0.36, 1) !important;
        }

        /* FARE SOLA (ABOUT ME) GİDİNCE */
        body.cursor-near-left .gl-side--left {
          scale: 1.15;
          opacity: 1;
        }
        body.cursor-near-left .gl-side--left .gl-side-nr {
          writing-mode: horizontal-tb;
          transform: rotate(720deg) scale(1.15) !important;
          color: #ef4444 !important;
          opacity: 1 !important;
          text-shadow: 0 0 28px rgba(239, 68, 68, 0.45), 0 0 60px rgba(239, 68, 68, 0.15) !important;
        }
        body.cursor-near-left .gl-side--left .gl-side-text {
          color: #b91c1c !important;
          text-shadow: 0 0 18px rgba(185, 28, 28, 0.50), 0 0 40px rgba(185, 28, 28, 0.18) !important;
        }

        /* FARE SAĞA (CONTACT) GİDİNCE */
        body.cursor-near-right .gl-side--right {
          scale: 1.15;
          opacity: 1;
        }
        body.cursor-near-right .gl-side--right .gl-side-nr {
          writing-mode: horizontal-tb;
          transform: rotate(360deg) scale(1.15) !important;
          color: #1d4ed8 !important;
          opacity: 1 !important;
          text-shadow: 0 0 28px rgba(29, 78, 216, 0.55), 0 0 60px rgba(29, 78, 216, 0.20) !important;
        }
        body.cursor-near-right .gl-side--right .gl-side-text {
          color: #1d4ed8 !important;
          text-shadow: 0 0 18px rgba(29, 78, 216, 0.50), 0 0 40px rgba(29, 78, 216, 0.18) !important;
        }
        /* ARROW ANIMATION */
        .side-arrow { display: inline-block; }
        body.cursor-near-left .gl-side--left .side-arrow,
        body.cursor-near-right .gl-side--right .side-arrow {
          animation: arrowDrip 1.1s ease-in-out infinite;
        }
        @keyframes arrowDrip {
          0%   { transform: translateY(-4px); opacity: 0.25; }
          45%  { transform: translateY(3px);  opacity: 1;    }
          55%  { transform: translateY(3px);  opacity: 1;    }
          100% { transform: translateY(-4px); opacity: 0.25; }
        }
      `}</style>

      {/* Side labels — only visible on Home page */}
      {isHome && (
        <>
          <a
            href="/about"
            className="gl-side gl-side--left gl-side-hover"
            onClick={e => { 
              e.preventDefault(); 
              TxOut("/about", "ABOUT ME", "#ff003c");
            }}
            aria-label="About Me"
            style={{ cursor: "none", textDecoration: "none", color: "inherit" }}
          >
            <span className="gl-side-text">
              <span className="side-arrow" style={{ marginBottom: 4 }}>←</span>{" "}
              ABOUT ME
            </span>
            <span className="gl-side-nr">01</span>
          </a>

          <a
            href="/contact"
            className="gl-side gl-side--right gl-side-hover"
            onClick={e => { 
              e.preventDefault(); 
              TxOut("/contact", "CONTACT ME", "#ff003c");
            }}
            aria-label="Contact"
            style={{ cursor: "none", textDecoration: "none", color: "inherit" }}
          >
            <span className="gl-side-nr">02</span>
            <span className="gl-side-text">
              CONTACT{" "}
              <span className="side-arrow" style={{ marginBottom: 4 }}>→</span>
            </span>
          </a>
        </>
      )}

      {/* Main content */}
      <main
        className="text-white relative"
        style={{ background: "var(--bg-void)", zIndex: 2 }}
      >
        <GenesisPortal />
        <SynapticFabric />
        <Toolkit />
        <LatentGallery />
      </main>

    </>
  );
};

export default Index;
