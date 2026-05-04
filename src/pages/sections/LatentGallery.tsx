import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, PROFILE } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const ProjectCard = ({ project, index }: { project: any; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (videoRef.current) {
          if (entry.isIntersecting && entry.intersectionRatio > 0.5) {
            videoRef.current.play().catch(() => {});
          } else {
            videoRef.current.pause();
          }
        }
      },
      { threshold: [0, 0.5, 1.0] }
    );

    if (cardRef.current) observer.observe(cardRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div 
      ref={cardRef}
      className="flex-none w-[85vw] md:w-[70vw] lg:w-[60vw] snap-center grid lg:grid-cols-[1fr_1.2fr] gap-8 items-center"
    >
      <div className="space-y-6 py-6">
        <div className="space-y-2">
          <span className="font-mono text-[9px] text-accent uppercase tracking-widest">P_0{index + 1}</span>
          <h3 className="text-3xl md:text-5xl font-black uppercase tracking-tighter italic leading-none hover:text-accent transition-colors">
            {project.title}
          </h3>
          <p className="font-mono text-[9px] uppercase tracking-[0.4em] text-white/30">
            {project.category}
          </p>
        </div>

        <p className="text-sm text-white/50 font-light leading-relaxed max-w-sm">
          {project.blurb}
        </p>

        <div className="space-y-4">
          <div className="flex flex-wrap gap-1">
            {project.stack.map((s: string) => (
              <span key={s} className="px-2 py-0.5 bg-white/5 border border-white/10 font-mono text-[8px] uppercase tracking-widest text-white/40">
                {s}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-6">
            <a 
              href={project.github} 
              target="_blank" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black text-[9px] font-mono uppercase tracking-[0.3em] font-black hover:bg-accent hover:text-white transition-all"
            >
              Repo <ArrowUpRight className="w-3 h-3" />
            </a>
            <span className="font-mono text-[9px] text-accent uppercase tracking-widest">
              {project.metric}
            </span>
          </div>
        </div>
      </div>

      <div className="relative aspect-video glass-blueyard overflow-hidden border border-white/10 shadow-xl">
        {project.media ? (
          project.media.type === "video" ? (
            <video
              ref={videoRef}
              src={project.media.url}
              loop
              autoPlay
              playsInline
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <img
              src={project.media.url}
              alt={project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-white/5">
             <span className="text-meta opacity-20 text-[9px]">PENDING</span>
          </div>
        )}
      </div>
    </div>
  );
};

export const LatentGallery = () => {
  const ref = useRef<HTMLElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="latent"
      ref={ref}
      className="relative min-h-[70vh] bg-black py-16 overflow-hidden flex flex-col justify-center border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-12 lg:px-20 mb-10 w-full">
        <div className="flex flex-wrap items-end justify-between border-b border-white/10 pb-6 gap-6">
          <div className="space-y-2">
            <span className="text-meta text-accent uppercase tracking-[0.4em]">04 // PROJECTS</span>
            <h2 className="text-4xl md:text-6xl font-black uppercase italic leading-none">Projects.</h2>
          </div>
          <div className="flex flex-col gap-2 md:text-right pb-2">
             <a 
                href="https://github.com/AURA-stack-svg?tab=repositories" 
                target="_blank"
                className="inline-flex items-center gap-2 text-[9px] font-mono uppercase tracking-[0.3em] text-accent border border-accent/20 px-4 py-2 hover:bg-accent hover:text-black transition-all"
             >
                Explore all repositories <ArrowUpRight className="w-3 h-3" />
             </a>
             <p className="font-mono text-[9px] text-white/20 uppercase tracking-[0.4em]">Scroll Sideways →</p>
          </div>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex overflow-x-auto overflow-y-hidden snap-x snap-mandatory no-scrollbar gap-16 px-6 md:px-12 lg:px-20 pb-10"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {PROJECTS.map((p, index) => (
          <ProjectCard key={p.id} project={p} index={index} />
        ))}

        <div className="flex-none w-[60vw] md:w-[40vw] snap-center flex items-center pr-10">
          <div className="p-10 border border-white/10 bg-white/5 w-full space-y-6">
            <h4 className="text-2xl md:text-4xl font-black uppercase italic leading-none">Full Manifold.</h4>
            <p className="text-sm text-white/40 font-light leading-relaxed">
              Explore the full archive of research and experimental repositories.
            </p>
            <a 
              href="https://github.com/AURA-stack-svg?tab=repositories" 
              target="_blank"
              className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-[10px] font-mono uppercase tracking-[0.4em] text-black font-black hover:bg-white transition-all shadow-xl"
            >
              Launch Archive <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
