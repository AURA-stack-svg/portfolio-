import { GlassPanel } from "./GlassPanel";
import { ArrowUpRight } from "lucide-react";

interface ExperienceCardProps {
  year: string;
  role: string;
  company: string;
  description: string;
  stack: string[];
}

export const ExperienceCard = ({ year, role, company, description, stack }: ExperienceCardProps) => {
  return (
    <GlassPanel className="p-7 group hover:border-accent/40 transition-colors duration-500 cursor-pointer">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <div className="font-mono text-xs uppercase tracking-widest text-accent mb-2">{year}</div>
          <h3 className="text-2xl font-semibold text-foreground">{role}</h3>
          <p className="font-mono text-sm text-muted-foreground mt-1">{company}</p>
        </div>
        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent group-hover:-translate-y-1 group-hover:translate-x-1 transition-all duration-300" />
      </div>
      <p className="text-foreground/80 leading-relaxed mb-5">{description}</p>
      <div className="flex flex-wrap gap-2">
        {stack.map((tag) => (
          <span
            key={tag}
            className="font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-md bg-secondary/60 text-foreground/70 border border-border"
          >
            {tag}
          </span>
        ))}
      </div>
    </GlassPanel>
  );
};
