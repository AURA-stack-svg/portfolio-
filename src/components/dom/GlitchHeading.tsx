import { useRef, useState } from "react";

interface GlitchHeadingProps {
  text: string;
  className?: string;
  style?: React.CSSProperties;
}

export const GlitchHeading = ({ text, className = "", style = {} }: GlitchHeadingProps) => {
  const [glitching, setGlitching] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = () => {
    setGlitching(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setGlitching(false), 400);
  };

  const handleMouseLeave = () => {
    if (timer.current) clearTimeout(timer.current);
    setGlitching(false);
  };

  return (
    <h2
      className={`text-giant text-white relative select-none ${className}`}
      style={{ letterSpacing: "-0.04em", cursor: "none", ...style }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Cyan glitch layer */}
      {glitching && (
        <span
          aria-hidden
          className="absolute inset-0 text-giant"
          style={{
            color: "#00f5ff",
            clipPath: "inset(15% 0 55% 0)",
            transform: "translate(-5px, 0)",
            opacity: 0.85,
            pointerEvents: "none",
          }}
        >
          {text}
        </span>
      )}
      {/* Magenta glitch layer */}
      {glitching && (
        <span
          aria-hidden
          className="absolute inset-0 text-giant"
          style={{
            color: "#ff2d6b",
            clipPath: "inset(55% 0 10% 0)",
            transform: "translate(5px, 0)",
            opacity: 0.65,
            pointerEvents: "none",
          }}
        >
          {text}
        </span>
      )}
      {/* Main text */}
      <span
        style={{
          display: "inline-block",
          textShadow: glitching ? "0 0 30px rgba(0,245,255,0.4)" : "none",
          transition: "text-shadow 0.15s ease",
        }}
      >
        {text}
      </span>
    </h2>
  );
};
