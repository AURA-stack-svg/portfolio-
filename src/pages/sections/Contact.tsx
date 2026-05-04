import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { PROFILE } from "@/data/resume";

gsap.registerPlugin(ScrollTrigger);

export const Contact = () => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".contact-reveal", {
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
      id="contact"
      ref={ref}
      className="relative min-h-screen bg-black px-6 md:px-12 lg:px-20 py-20 overflow-hidden flex flex-col justify-center border-t border-white/10"
    >
      <div className="max-w-[1600px] mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-32 items-end">
          <div className="space-y-16 contact-reveal">
            <div className="space-y-4">
              <span className="text-meta text-accent uppercase tracking-[0.6em]">06 // CONTACT</span>
              <h2 className="text-6xl md:text-giant italic leading-none">Connect.</h2>
            </div>

            <div className="space-y-8">
              <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic leading-tight">
                Let's Build the <br /> <span className="text-accent">Next Manifold.</span>
              </h3>
              <p className="text-lg text-white/40 font-light max-w-md leading-relaxed">
                Currently looking for high-impact internships and collaborative research in AI, Machine Learning, and Scalable Software.
              </p>
            </div>
          </div>

          <div className="space-y-12 contact-reveal">
            <div className="flex flex-col gap-12">
              <a href={`mailto:${PROFILE.email}`} className="group block">
                <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-white/30 group-hover:text-accent transition-colors mb-4">Signal_Secure // Email</p>
                <div className="flex items-center gap-4">
                  <span className="text-xl md:text-3xl font-bold uppercase italic border-b border-white/10 group-hover:border-accent transition-all pb-2">
                    {PROFILE.email}
                  </span>
                  <Mail className="w-5 h-5 text-accent opacity-0 group-hover:opacity-100 transition-all -translate-x-4 group-hover:translate-x-0" />
                </div>
              </a>

              <div className="flex flex-wrap gap-8">
                 <a href={PROFILE.linkedin} target="_blank" className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40 hover:text-white transition-colors">
                   <Linkedin className="w-4 h-4" /> LinkedIn <ArrowUpRight className="w-3 h-3 text-accent" />
                 </a>
                 <a href={PROFILE.github} target="_blank" className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-white/40 hover:text-white transition-colors">
                   <Github className="w-4 h-4" /> GitHub <ArrowUpRight className="w-3 h-3 text-accent" />
                 </a>
                 <a 
                    href="/resume.pdf" 
                    download 
                    className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.4em] text-accent hover:text-white transition-colors border border-accent/20 px-4 py-2 hover:bg-accent hover:text-black transition-all"
                  >
                   <ArrowUpRight className="w-4 h-4 rotate-90" /> Resume.PDF
                 </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-64 pt-10 border-t border-white/5 flex flex-wrap justify-between items-end gap-10 contact-reveal opacity-50">
           <div className="space-y-2">
              <p className="text-[8px] font-mono text-white/20 uppercase tracking-[0.5em]">System_Version</p>
              <p className="text-[10px] font-bold uppercase italic">V2.0_Sync_Active</p>
           </div>
           <p className="text-[8px] font-mono text-white/20 uppercase tracking-widest">
              © 2026 {PROFILE.name} // ALL_SYSTEMS_OPERATIONAL
           </p>
        </div>
      </div>
    </section>
  );
};
