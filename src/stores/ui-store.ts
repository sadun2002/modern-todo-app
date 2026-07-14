import { create } from "zustand";

interface UIState {
  sidebarOpen: boolean;
  sidebarCollapsed: boolean;
  commandPaletteOpen: boolean;
  createTaskOpen: boolean;
  createProjectOpen: boolean;
  activeView: "list" | "kanban" | "calendar" | "table";
  
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  toggleSidebarCollapsed: () => void;
  setCommandPaletteOpen: (open: boolean) => void;
  setCreateTaskOpen: (open: boolean) => void;
  setCreateProjectOpen: (open: boolean) => void;
  setActiveView: (view: "list" | "kanban" | "calendar" | "table") => void;
}

export const useUIStore = create<UIState>((set) => ({
  sidebarOpen: true,
  sidebarCollapsed: false,
  commandPaletteOpen: false,
  createTaskOpen: false,
  createProjectOpen: false,
  activeView: "list",
  
  toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  toggleSidebarCollapsed: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  setCreateTaskOpen: (open) => set({ createTaskOpen: open }),
  setCreateProjectOpen: (open) => set({ createProjectOpen: open }),
  setActiveView: (view) => set({ activeView: view }),
}));
