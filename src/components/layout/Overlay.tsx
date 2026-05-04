import { useEffect, useRef } from "react";
import { useStore, Section } from "@/store/useStore";
import { Nav } from "@/components/dom/Nav";
import { GenesisPortal } from "@/pages/sections/GenesisPortal";
import { SynapticFabric } from "@/pages/sections/SynapticFabric";
import { Toolkit } from "@/pages/sections/Toolkit";
import { LatentGallery } from "@/pages/sections/LatentGallery";
import { NeuralHub } from "@/pages/sections/NeuralHub";
import { PROJECTS, EXPERIENCES, PROFILE } from "@/data/resume";
import { AnimatePresence, motion } from "framer-motion";
import { Binary, Briefcase, Cpu, Layout, Sparkles, MessageCircle } from "lucide-react";

// ─── Section nodes — positioned to float over the nebula ring ─────────────────
const ORBIT_NODES: Array<{
  id: Section; category: string; title: string;
  x: string; y: string;
}> = [
  { id: "synaptic", category: "PROFESSIONAL",  title: "EXPERIENCE",   x: "52%", y: "18%" },
  { id: "toolkit",  category: "TECHNICAL",     title: "TOOLKIT",      x: "80%", y: "25%" },
  { id: "neural",   category: "AGENTIC",       title: "AI & CONTACT", x: "88%", y: "55%" },
  { id: "latent",   category: "PROJECT",       title: "MANIFOLD",     x: "60%", y: "72%" },
];

const ICONS: Record<Section, React.ElementType> = {
  genesis: Binary, synaptic: Briefcase, toolkit: Cpu,
  latent: Layout, neural: Sparkles, contact: MessageCircle,
};

// ─── Individual orbit node (BlueYard style) ───────────────────────────────────
const OrbitNode = ({ node, delay }: { node: typeof ORBIT_NODES[number]; delay: number }) => {
  const { setActiveSection, setViewMode, setIsWarping } = useStore();
  const Icon = ICONS[node.id];

  const handleClick = () => {
    setIsWarping(true);
    setActiveSection(node.id);
    setViewMode("detail");
    // Reset scroll to top
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => setIsWarping(false), 1500);
  };

  return (
    <motion.button
      onClick={handleClick}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, delay }}
      className="absolute flex flex-col items-center gap-2 group pointer-events-auto"
      style={{ left: node.x, top: node.y, transform: "translate(-50%, -50%)" }}
    >
      <span className="font-mono text-[8px] uppercase tracking-[0.45em] text-white/35 group-hover:text-white/60 transition-colors">
        {node.category}
      </span>
      <span className="text-xl md:text-2xl font-bold uppercase tracking-tight text-white group-hover:text-cyan-300 transition-colors leading-none">
        {node.title}
      </span>
      <div className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center group-hover:border-cyan-400/80 group-hover:bg-cyan-400/5 transition-all duration-400 mt-1">
        <Icon className="w-4 h-4 text-white/30 group-hover:text-cyan-400 transition-colors" />
      </div>
    </motion.button>
  );
};

// ─── Orbit scrollable layout ───────────────────────────────────────────────────
// 200vh: first 100vh = bio, second 100vh = section nodes
const OrbitLayout = () => {
  const { setScrollProgress } = useStore();
  const scrollProgress = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const p = Math.min(window.scrollY / window.innerHeight, 1);
      if (Math.abs(p - scrollProgress.current) > 0.002) {
        scrollProgress.current = p;
        setScrollProgress(p);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // reset
    window.scrollTo(0, 0);
    setScrollProgress(0);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.scrollTo(0, 0);
      setScrollProgress(0);
    };
  }, [setScrollProgress]);

  return (
    // 200vh scroll container — canvas is fixed behind it
    <div className="w-full" style={{ height: "200vh" }}>


      {/* ── SECTION 1 (0-100vh): Bio text left + nebula right ── */}
      <div className="h-screen flex items-center pointer-events-none">
        {/* Dark gradient curtain behind text so it's always readable */}
        <div className="absolute left-0 top-0 bottom-0 w-[55%] bg-gradient-to-r from-black via-black/80 to-transparent pointer-events-none z-10" />

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
          className="relative z-20 max-w-md space-y-8 pointer-events-auto px-12 md:px-16"
        >
          <div className="space-y-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.5em] text-white/35">
              DEVELOPING THE SYSTEMS THAT POWER
            </p>
            <h2 className="text-5xl md:text-[5.5rem] font-black uppercase tracking-tighter leading-[0.85] text-white drop-shadow-2xl">
              THE FABRIC<br />OF YOUR<br />FUTURE.
            </h2>
          </div>
          <p className="text-sm md:text-base text-white/55 font-light leading-relaxed">
            Computer science undergraduate building scalable, end-to-end
            software — AI-powered systems, mobile platforms, and real-time
            CV pipelines. Engineering the next generation of agentic systems.
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.5em] text-white/25">
            ↓ Scroll to explore
          </p>
        </motion.div>
      </div>

      {/* ── SECTION 2 (100-200vh): Orbit nodes over full nebula ── */}
      {/* Sticky inner so nodes stay centred while user scrolls through this section */}
      <div className="h-screen sticky top-0 pointer-events-none">
        <AnimatePresence>
          {ORBIT_NODES.map((node, i) => (
            <OrbitNode key={node.id} node={node} delay={i * 0.08} />
          ))}
        </AnimatePresence>

        {/* Subtle scroll-up hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-[9px] uppercase tracking-[0.5em] text-white/20">
          Click a node to explore
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
//  Main Overlay
// ─────────────────────────────────────────────────────────────────────────────
export const Overlay = () => {
  const { viewMode, activeSection, selectedEntity, setPointer } = useStore();

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      setPointer(
        (e.clientX / window.innerWidth) * 2 - 1,
        -((e.clientY / window.innerHeight) * 2 - 1),
      );
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [setPointer]);

  return (
    <>
      {/* Fixed nav — always on top */}
      <div className="fixed inset-0 z-10 pointer-events-none">
        <Nav />
      </div>

      {/* Scrollable content layer */}
      <div className="relative z-10">
        <AnimatePresence mode="wait">

          {/* ── INTRO ── */}
          {viewMode === "intro" && (
            <motion.div key="intro" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 pointer-events-auto">
              <GenesisPortal />
            </motion.div>
          )}

          {/* ── ORBIT (scroll-driven) ── */}
          {viewMode === "orbit" && (
            <motion.div key="orbit" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.8 }}>
              <OrbitLayout />
            </motion.div>
          )}

          {/* ── DETAIL ── */}
          {viewMode === "detail" && (
            <motion.div key="detail"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="fixed inset-0 pointer-events-auto overflow-y-auto"
            >
              <div className="min-h-screen px-10 md:px-20 py-24">
                {activeSection === "genesis"  && <GenesisPortal />}
                {activeSection === "synaptic" && <SynapticFabric />}
                {activeSection === "toolkit"  && <Toolkit />}
                {activeSection === "latent"   && <LatentGallery />}
                {activeSection === "neural"   && <NeuralHub />}
                {activeSection === "contact"  && (
                  <div className="flex flex-col justify-center min-h-screen space-y-12">
                    <div className="space-y-4">
                      <span className="font-mono text-[10px] text-white/40 uppercase tracking-[0.5em]">06 // ESTABLISH_SIGNAL</span>
                      <h2 className="text-6xl md:text-9xl font-black uppercase tracking-tighter italic">Contact.</h2>
                    </div>
                    <div className="grid md:grid-cols-2 gap-10 max-w-4xl">
                      <div className="space-y-2">
                        <p className="text-white/40 font-mono text-[10px] uppercase tracking-[0.3em]">Direct Email</p>
                        <a href={`mailto:${PROFILE.email}`} className="text-2xl md:text-4xl font-bold hover:text-cyan-400 transition-colors">{PROFILE.email}</a>
                      </div>
                      <div className="space-y-2">
                        <p className="text-white/40 font-mono text-[10px] uppercase tracking-[0.3em]">Location</p>
                        <p className="text-2xl md:text-4xl font-bold">{PROFILE.location}</p>
                      </div>
                    </div>
                    <div className="flex gap-10">
                      <a href={PROFILE.github}   target="_blank" className="text-xs font-mono uppercase tracking-[0.4em] hover:text-cyan-400 transition-colors">GitHub</a>
                      <a href={PROFILE.linkedin} target="_blank" className="text-xs font-mono uppercase tracking-[0.4em] hover:text-cyan-400 transition-colors">LinkedIn</a>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </div>

      {/* ── SELECTED ENTITY PANEL ── */}
      <AnimatePresence>
        {selectedEntity && (
          <motion.div
            initial={{ opacity: 0, y: 60 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 60 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[60] w-[90vw] max-w-4xl p-10 bg-black/85 backdrop-blur-xl border border-white/10 pointer-events-auto"
          >
            <button onClick={() => useStore.getState().setSelectedEntity(null)}
              className="absolute top-5 right-5 text-[10px] font-mono text-white/30 uppercase hover:text-white">✕ Close</button>
            {(() => {
              const project    = PROJECTS.find(p => p.id === selectedEntity);
              const experience = EXPERIENCES.find(e => e.company === selectedEntity);
              return (
                <div className="space-y-5">
                  <span className="font-mono text-[9px] text-cyan-400 uppercase tracking-[0.4em]">ENTITY // {selectedEntity.toUpperCase()}</span>
                  <h3 className="text-3xl md:text-5xl font-bold uppercase tracking-tighter italic">
                    {project?.title ?? experience?.role ?? selectedEntity}
                  </h3>
                  <p className="text-lg text-white/55 font-light leading-relaxed">
                    {project?.blurb ?? experience?.description ?? "No data."}
                  </p>
                  {project?.stack && (
                    <div className="flex flex-wrap gap-2 pt-2">
                      {project.stack.map(s => (
                        <span key={s} className="px-3 py-1 bg-white/5 text-[10px] font-mono uppercase tracking-widest text-white/35 border border-white/10">{s}</span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })()}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
