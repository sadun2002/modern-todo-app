import { create } from "zustand";

export type FilterPriority = "all" | "low" | "medium" | "high" | "urgent";
export type FilterStatus = "all" | "todo" | "in_progress" | "done" | "archived";
export type FilterDate = "all" | "today" | "tomorrow" | "this_week" | "overdue" | "no_date";

interface FilterState {
  search: string;
  priority: FilterPriority;
  status: FilterStatus;
  dateFilter: FilterDate;
  projectId: string | null;
  tagIds: string[];
  sortBy: "created_at" | "due_date" | "priority" | "title" | "updated_at";
  sortOrder: "asc" | "desc";
  
  setSearch: (search: string) => void;
  setPriority: (priority: FilterPriority) => void;
  setStatus: (status: FilterStatus) => void;
  setDateFilter: (filter: FilterDate) => void;
  setProjectId: (id: string | null) => void;
  setTagIds: (ids: string[]) => void;
  toggleTag: (id: string) => void;
  setSortBy: (sort: FilterState["sortBy"]) => void;
  setSortOrder: (order: "asc" | "desc") => void;
  resetFilters: () => void;
}

const initialState = {
  search: "",
  priority: "all" as FilterPriority,
  status: "all" as FilterStatus,
  dateFilter: "all" as FilterDate,
  projectId: null as string | null,
  tagIds: [] as string[],
  sortBy: "created_at" as const,
  sortOrder: "desc" as const,
};

export const useFilterStore = create<FilterState>((set) => ({
  ...initialState,
  
  setSearch: (search) => set({ search }),
  setPriority: (priority) => set({ priority }),
  setStatus: (status) => set({ status }),
  setDateFilter: (dateFilter) => set({ dateFilter }),
  setProjectId: (projectId) => set({ projectId }),
  setTagIds: (tagIds) => set({ tagIds }),
  toggleTag: (id) =>
    set((state) => ({
      tagIds: state.tagIds.includes(id)
        ? state.tagIds.filter((t) => t !== id)
        : [...state.tagIds, id],
    })),
  setSortBy: (sortBy) => set({ sortBy }),
  setSortOrder: (sortOrder) => set({ sortOrder }),
  resetFilters: () => set(initialState),
}));
