interface SectionLabelProps {
  index: string;
  label: string;
}

export const SectionLabel = ({ index, label }: SectionLabelProps) => (
  <div className="font-mono text-xs uppercase tracking-[0.3em] text-accent flex items-center gap-3">
    <span className="text-muted-foreground">{index}</span>
    <span className="h-px w-10 bg-gradient-to-r from-accent to-transparent" />
    <span>{label}</span>
  </div>
);
