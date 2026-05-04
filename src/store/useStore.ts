import { create } from "zustand";

export type Section = "genesis" | "synaptic" | "toolkit" | "latent" | "neural" | "contact";
export type ViewMode = "intro" | "orbit" | "detail";

interface AppState {
  viewMode: ViewMode;
  activeSection: Section;
  selectedEntity: string | null;
  isWarping: boolean;
  hasStarted: boolean;
  scrollProgress: number; // 0 = bio section, 1 = orbit nodes section
  pointer: { x: number; y: number };

  setViewMode: (v: ViewMode) => void;
  setActiveSection: (s: Section) => void;
  setSelectedEntity: (id: string | null) => void;
  setIsWarping: (v: boolean) => void;
  setHasStarted: (v: boolean) => void;
  setScrollProgress: (v: number) => void;
  setPointer: (x: number, y: number) => void;
}

export const useStore = create<AppState>((set) => ({
  viewMode: "intro",
  activeSection: "genesis",
  selectedEntity: null,
  isWarping: false,
  hasStarted: false,
  scrollProgress: 0,
  pointer: { x: 0, y: 0 },

  setViewMode: (v) => set({ viewMode: v }),
  setActiveSection: (s) => set({ activeSection: s }),
  setSelectedEntity: (id) => set({ selectedEntity: id }),
  setIsWarping: (v) => set({ isWarping: v }),
  setHasStarted: (v) => set({ hasStarted: v }),
  setScrollProgress: (v) => set({ scrollProgress: v }),
  setPointer: (x, y) => set({ pointer: { x, y } }),
}));
