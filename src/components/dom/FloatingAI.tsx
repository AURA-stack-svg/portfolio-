import { useState, useEffect } from "react";
import { Sparkles, X } from "lucide-react";
import { GenUIChatbot } from "./GenUIChatbot";
import { gsap } from "gsap";

export const FloatingAI = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showHint, setShowHint] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setShowHint(false);
      gsap.fromTo(
        ".chat-window",
        { y: 50, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: "power4.out" }
      );
    }
  }, [isOpen]);

  return (
    <div className="fixed bottom-8 right-8 z-[9999] flex flex-col items-end gap-4">
      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window w-[90vw] md:w-[450px] shadow-2xl origin-bottom-right">
          <GenUIChatbot />
        </div>
      )}

      {/* Trigger & Hint Group */}
      <div className="flex items-center gap-4">
        {/* Call to Action Hint */}
        {showHint && !isOpen && (
          <div className="bg-accent text-black font-mono text-[10px] font-black uppercase tracking-wider px-4 py-2 rounded-full shadow-[0_0_20px_rgba(0,238,255,0.4)] animate-bounce-horizontal">
            ASK MY DIGITAL TWIN →
          </div>
        )}

        {/* Trigger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`group relative w-16 h-16 rounded-full flex items-center justify-center transition-all duration-500 shadow-[0_0_30px_rgba(0,238,255,0.3)] hover:shadow-[0_0_50px_rgba(0,238,255,0.6)] ${
            isOpen ? "bg-red-500 rotate-90" : "bg-gradient-electric"
          }`}
        >
          {/* Glow effect */}
          <div className="absolute inset-0 rounded-full bg-accent opacity-20 animate-pulse blur-xl" />
          
          {isOpen ? (
            <X className="w-8 h-8 text-white relative z-10" />
          ) : (
            <Sparkles className="w-8 h-8 text-black relative z-10 group-hover:scale-110 transition-transform" />
          )}
        </button>
      </div>
    </div>
  );
};
