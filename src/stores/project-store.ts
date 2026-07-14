import { create } from "zustand";
import type { Project } from "@/types/database";
import { projectService } from "@/services/projects";

interface ProjectState {
  projects: Project[];
  workspaceId: string | null;
  createDialogOpen: boolean;

  fetchProjects: (workspaceId: string) => Promise<void>;
  addProject: (
    project: Omit<Project, "id" | "created_at" | "updated_at" | "position" | "workspace_id">
  ) => Promise<void>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;

  setCreateDialogOpen: (open: boolean) => void;

  getProjectById: (id: string) => Project | undefined;
}

function generateId() {
  return crypto.randomUUID();
}

function now() {
  return new Date().toISOString();
}



export const useProjectStore = create<ProjectState>((set, get) => ({
  projects: [],
  workspaceId: null,
  createDialogOpen: false,

  fetchProjects: async (workspaceId) => {
    const { data, error } = await projectService.getAll(workspaceId);
    if (!error && data) {
      set({ projects: data });
    }
  },

  addProject: async (projectData) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const { data, error } = await projectService.create(wsId, projectData as any);
      if (!error && data) {
        set((state) => ({ projects: [...state.projects, data] }));
      }
    } else {
      const project: Project = {
        ...projectData,
        id: generateId(),
        workspace_id: "ws1",
        position: get().projects.length,
        created_at: now(),
        updated_at: now(),
      } as any;
      set((state) => ({ projects: [...state.projects, project] }));
    }
  },

  updateProject: async (id, updates) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const { data, error } = await projectService.update(id, updates);
      if (!error && data) {
        set((state) => ({
          projects: state.projects.map((p) => (p.id === id ? data : p)),
        }));
      }
    } else {
      set((state) => ({
        projects: state.projects.map((p) =>
          p.id === id ? { ...p, ...updates, updated_at: now() } : p
        ),
      }));
    }
  },

  deleteProject: async (id) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const { error } = await projectService.delete(id);
      if (!error) {
        set((state) => ({
          projects: state.projects.filter((p) => p.id !== id),
        }));
      }
    } else {
      set((state) => ({
        projects: state.projects.filter((p) => p.id !== id),
      }));
    }
  },

  setCreateDialogOpen: (open) => set({ createDialogOpen: open }),

  getProjectById: (id) => {
    return get().projects.find((p) => p.id === id);
  },
}));
