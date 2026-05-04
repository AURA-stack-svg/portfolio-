import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GenUIChatbot } from "@/components/dom/GenUIChatbot";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { PROFILE, ACHIEVEMENTS } from "@/data/resume";

gsap.registerPlugin(ScrollTrigger);

export const NeuralHub = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".neural-reveal", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.1,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 80%",
        },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="neural"
      ref={ref}
      className="relative min-h-screen bg-black px-6 md:px-12 lg:px-20 py-32 overflow-hidden"
    >
      <div className="max-w-[1600px] mx-auto">
        <div className="flex flex-col mb-20 neural-reveal">
          <span className="text-meta mb-4">05 // AI_CONTACT</span>
          <h2 className="text-giant">AI & Contact.</h2>
        </div>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-20 items-start">
          <div className="neural-reveal">
             <GenUIChatbot />
          </div>

          <div className="space-y-12 neural-reveal">
             <div className="glass-blueyard p-10 border border-white/20">
                <span className="text-meta mb-6 block text-accent">Signal_Status</span>
                <h3 className="text-3xl font-bold uppercase mb-4 italic leading-tight">Connect with the digital twin.</h3>
                <p className="text-white/60 font-light leading-relaxed mb-8">
                  {PROFILE.status}. Reach out for neural collaborations or architectural deep-dives.
                </p>
                
                <div className="space-y-4 font-mono text-[10px] uppercase tracking-[0.2em]">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-4 hover:text-accent transition-colors">
                    <Mail className="w-4 h-4 text-accent" /> {PROFILE.email}
                  </a>
                  <a href={PROFILE.linkedin} target="_blank" className="flex items-center gap-4 hover:text-accent transition-colors">
                    <Linkedin className="w-4 h-4 text-accent" /> linkedin.com/in/{PROFILE.handle}
                  </a>
                  <a href={PROFILE.github} target="_blank" className="flex items-center gap-4 hover:text-accent transition-colors">
                    <Github className="w-4 h-4 text-accent" /> github.com/{PROFILE.handle}
                  </a>
                </div>
             </div>

             <div className="space-y-6">
                <span className="text-meta text-accent">Protocol_Achievements</span>
                <ul className="space-y-3">
                   {ACHIEVEMENTS.map((a, i) => (
                     <li key={i} className="flex gap-4 text-white/40 font-mono text-[9px] uppercase tracking-widest leading-relaxed">
                        <span className="text-accent">[{i+1}]</span>
                        <span>{a}</span>
                     </li>
                   ))}
                </ul>
             </div>
          </div>
        </div>

        <div className="mt-40 pt-10 border-t border-white/5 flex flex-wrap justify-between items-end gap-10">
           <div className="space-y-2">
              <p className="text-[8px] font-mono text-white/20 uppercase tracking-[0.5em]">System_Version</p>
              <p className="text-xs font-bold uppercase italic">Latent_Manifold_v1.0</p>
           </div>
           <p className="text-[8px] font-mono text-white/20 uppercase tracking-widest">
              Built with React / Three.js / GSAP // 2026 {PROFILE.name}
           </p>
        </div>
      </div>
    </section>
  );
};
