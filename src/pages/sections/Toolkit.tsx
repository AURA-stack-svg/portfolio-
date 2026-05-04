import { useRef } from "react";
import { SKILLS } from "@/data/resume";

export const Toolkit = () => {
  const ref = useRef<HTMLElement>(null);

  const skillGroups: Array<{ label: string; items: string[] }> = [
    { label: "languages", items: SKILLS.languages },
    { label: "mobile architecture", items: SKILLS.mobile },
    { label: "web manifolds", items: SKILLS.web },
    { label: "neural networks", items: SKILLS.ml },
    { label: "cloud compute", items: SKILLS.cloud },
    { label: "terminal tools", items: SKILLS.tools },
  ];

  return (
    <section
      id="toolkit"
      ref={ref}
      className="relative min-h-[60vh] bg-black px-6 md:px-12 lg:px-20 py-16 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-col mb-12 items-center text-center">
          <span className="text-meta mb-2 text-accent uppercase tracking-[0.4em]">03 // CAPABILITIES</span>
          <h2 className="text-4xl md:text-6xl font-black uppercase italic leading-none text-white">Toolkit.</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
           {skillGroups.map((group, index) => (
             <div 
              key={index} 
              className="bg-zinc-900 p-6 border border-white/10 shadow-xl rounded-sm hover:border-accent transition-all duration-300"
             >
                <div className="space-y-6">
                   <div className="flex items-center gap-3 border-b border-white/5 pb-3">
                      <span className="font-mono text-[9px] text-accent">0{index + 1}</span>
                      <h4 className="text-[9px] uppercase tracking-[0.4em] font-mono text-white/50">
                        {group.label}
                      </h4>
                   </div>
                   
                   <div className="grid grid-cols-1 gap-y-2">
                      {group.items.map(skill => (
                        <div key={skill} className="flex items-center gap-3">
                          <div className="w-1 h-1 bg-accent/40 rounded-full" />
                          <span className="text-base md:text-lg font-bold uppercase tracking-tighter italic text-white/80">
                            {skill}
                          </span>
                        </div>
                      ))}
                   </div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </section>
  );
};
