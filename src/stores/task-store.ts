import { create } from "zustand";
import type { Task } from "@/types/database";
import { taskService } from "@/services/tasks";

interface TaskState {
  tasks: Task[];
  selectedTaskId: string | null;
  detailOpen: boolean;
  userId: string | null;
  workspaceId: string | null;

  // CRUD
  fetchTasks: (workspaceId: string) => Promise<void>;
  addTask: (task: Omit<Task, "id" | "created_at" | "updated_at" | "position">) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  toggleComplete: (id: string) => Promise<void>;
  pinTask: (id: string) => Promise<void>;
  archiveTask: (id: string) => Promise<void>;
  duplicateTask: (id: string) => Promise<void>;

  // Detail
  openDetail: (id: string) => void;
  closeDetail: () => void;

  // Getters
  getTaskById: (id: string) => Task | undefined;
}

function generateId() {
  return crypto.randomUUID();
}

function now() {
  return new Date().toISOString();
}



export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  selectedTaskId: null,
  detailOpen: false,
  userId: null,
  workspaceId: null,

  fetchTasks: async (workspaceId) => {
    const { data, error } = await taskService.getAll(workspaceId);
    if (!error && data) {
      set({ tasks: data });
    }
  },

  addTask: async (taskData) => {
    const wsId = get().workspaceId;
    const uId = get().userId;
    if (wsId && uId) {
      const { data, error } = await taskService.create(wsId, uId, taskData as any);
      if (!error && data) {
        set((state) => ({ tasks: [data, ...state.tasks] }));
      }
    } else {
      const task: Task = {
        ...taskData,
        id: generateId(),
        position: get().tasks.length,
        created_at: now(),
        updated_at: now(),
      } as any;
      set((state) => ({ tasks: [task, ...state.tasks] }));
    }
  },

  updateTask: async (id, updates) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const { data, error } = await taskService.update(id, updates);
      if (!error && data) {
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? data : t)),
        }));
      }
    } else {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id ? { ...t, ...updates, updated_at: now() } : t
        ),
      }));
    }
  },

  deleteTask: async (id) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const { error } = await taskService.delete(id);
      if (!error) {
        set((state) => ({
          tasks: state.tasks.filter((t) => t.id !== id),
          selectedTaskId: state.selectedTaskId === id ? null : state.selectedTaskId,
          detailOpen: state.selectedTaskId === id ? false : state.detailOpen,
        }));
      }
    } else {
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
        selectedTaskId: state.selectedTaskId === id ? null : state.selectedTaskId,
        detailOpen: state.selectedTaskId === id ? false : state.detailOpen,
      }));
    }
  },

  toggleComplete: async (id) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const task = get().tasks.find((t) => t.id === id);
      if (task) {
        const { data, error } = await taskService.toggleComplete(id, task.status);
        if (!error && data) {
          set((state) => ({
            tasks: state.tasks.map((t) => (t.id === id ? data : t)),
          }));
        }
      }
    } else {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id
            ? {
                ...t,
                status: t.status === "done" ? "todo" : "done",
                completed_at: t.status === "done" ? null : now(),
                updated_at: now(),
              }
            : t
        ),
      }));
    }
  },

  pinTask: async (id) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const task = get().tasks.find((t) => t.id === id);
      if (task) {
        const { data, error } = await taskService.pin(id, task.is_pinned);
        if (!error && data) {
          set((state) => ({
            tasks: state.tasks.map((t) => (t.id === id ? data : t)),
          }));
        }
      }
    } else {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id ? { ...t, is_pinned: !t.is_pinned, updated_at: now() } : t
        ),
      }));
    }
  },

  archiveTask: async (id) => {
    const wsId = get().workspaceId;
    if (wsId) {
      const { data, error } = await taskService.archive(id);
      if (!error && data) {
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? data : t)),
        }));
      }
    } else {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id ? { ...t, status: "archived" as const, updated_at: now() } : t
        ),
      }));
    }
  },

  duplicateTask: async (id) => {
    const original = get().tasks.find((t) => t.id === id);
    if (!original) return;
    const wsId = get().workspaceId;
    const uId = get().userId;
    if (wsId && uId) {
      const { data, error } = await taskService.create(wsId, uId, {
        title: `${original.title} (copy)`,
        description: original.description,
        status: "todo",
        priority: original.priority,
        due_date: original.due_date,
        is_pinned: false,
        is_recurring: original.is_recurring,
        recurrence_rule: original.recurrence_rule,
        estimated_time: original.estimated_time,
        color: original.color,
        parent_task_id: original.parent_task_id,
        project_id: original.project_id,
      } as any);
      if (!error && data) {
        set((state) => ({ tasks: [data, ...state.tasks] }));
      }
    } else {
      const duplicate: Task = {
        ...original,
        id: generateId(),
        title: `${original.title} (copy)`,
        status: "todo",
        completed_at: null,
        is_pinned: false,
        position: get().tasks.length,
        created_at: now(),
        updated_at: now(),
      } as any;
      set((state) => ({ tasks: [duplicate, ...state.tasks] }));
    }
  },

  openDetail: (id) => {
    set({ selectedTaskId: id, detailOpen: true });
  },

  closeDetail: () => {
    set({ detailOpen: false, selectedTaskId: null });
  },

  getTaskById: (id) => {
    return get().tasks.find((t) => t.id === id);
  },
}));
