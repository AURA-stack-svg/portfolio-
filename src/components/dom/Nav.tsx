import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

export const Nav = () => {
  const { viewMode, setViewMode, setIsWarping, setScrollProgress } = useStore();

  // Only render in detail mode — for the Back to Orbit button
  if (viewMode !== "detail") return null;

  const handleBackToOrbit = () => {
    setIsWarping(true);
    setViewMode("orbit");
    setScrollProgress(0);
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => setIsWarping(false), 1500);
  };

  return (
    <div className="fixed top-10 left-10 z-[100] pointer-events-auto">
      <button
        onClick={handleBackToOrbit}
        className="group flex items-center gap-4 text-[10px] font-mono uppercase tracking-[0.45em] text-white/40 hover:text-white transition-colors duration-500"
      >
        <span className="w-8 h-[1px] bg-white/20 group-hover:w-14 group-hover:bg-cyan-400 transition-all duration-500" />
        Back to Orbit
      </button>
    </div>
  );
};
