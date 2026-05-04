import { GlassPanel } from "./GlassPanel";

interface ProjectTileProps {
  title: string;
  category: string;
  blurb: string;
  metric: string;
}

export const ProjectTile = ({ title, category, blurb, metric }: ProjectTileProps) => (
  <GlassPanel className="p-6 h-full flex flex-col justify-between group hover:border-primary/40 transition-all duration-500 hover:-translate-y-1">
    <div>
      <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-accent mb-3">
        {category}
      </div>
      <h3 className="text-xl font-semibold mb-2 text-gradient">{title}</h3>
      <p className="text-sm text-foreground/70 leading-relaxed">{blurb}</p>
    </div>
    <div className="mt-6 pt-4 border-t border-border/60 flex items-baseline justify-between">
      <span className="font-mono text-xs text-muted-foreground uppercase tracking-wider">Impact</span>
      <span className="font-mono text-sm text-foreground">{metric}</span>
    </div>
  </GlassPanel>
);
