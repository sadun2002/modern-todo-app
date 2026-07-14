"use client";

import { Header } from "@/components/layout/header";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { TaskCard } from "@/components/tasks/task-card";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ListFilter, LayoutGrid, List, Kanban } from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import { useTaskStore } from "@/stores/task-store";
import { useFilterStore } from "@/stores/filter-store";

const viewOptions = [
  { value: "list", icon: List, label: "List" },
  { value: "kanban", icon: Kanban, label: "Kanban" },
  { value: "table", icon: LayoutGrid, label: "Grid" },
];

export default function DashboardPage() {
  const { activeView, setActiveView, setCreateTaskOpen, setCommandPaletteOpen } = useUIStore();
  const { tasks } = useTaskStore();
  const { search, priority, status, sortBy, sortOrder } = useFilterStore();

  // Filter tasks
  let filtered = tasks.filter((t) => t.status !== "archived");

  if (search) {
    const q = search.toLowerCase();
    filtered = filtered.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.description?.toLowerCase().includes(q)
    );
  }

  if (priority !== "all") {
    filtered = filtered.filter((t) => t.priority === priority);
  }

  if (status !== "all") {
    filtered = filtered.filter((t) => t.status === status);
  }

  // Sort tasks
  const priorityOrder = { urgent: 0, high: 1, medium: 2, low: 3 };
  filtered.sort((a, b) => {
    let cmp = 0;
    switch (sortBy) {
      case "priority":
        cmp =
          (priorityOrder[a.priority as keyof typeof priorityOrder] ?? 4) -
          (priorityOrder[b.priority as keyof typeof priorityOrder] ?? 4);
        break;
      case "due_date":
        cmp =
          (a.due_date ? new Date(a.due_date).getTime() : Infinity) -
          (b.due_date ? new Date(b.due_date).getTime() : Infinity);
        break;
      case "title":
        cmp = a.title.localeCompare(b.title);
        break;
      case "updated_at":
        cmp =
          new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime();
        break;
      default:
        cmp =
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    }
    return sortOrder === "desc" ? -cmp : cmp;
  });

  // Pin to top
  const pinned = filtered.filter((t) => t.is_pinned && t.status !== "done");
  const unpinned = filtered.filter((t) => !t.is_pinned || t.status === "done");

  const activeTasks = [
    ...pinned.filter((t) => t.status !== "done"),
    ...unpinned.filter((t) => t.status !== "done"),
  ];
  const completedTasks = filtered.filter((t) => t.status === "done");

  const today = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen">
      <Header title="Today" description={today} />

      <div className="p-6 space-y-6 max-w-5xl mx-auto">
        {/* Stats */}
        <StatsCards />

        {/* Task Section Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[hsl(var(--foreground))]">
              My Tasks
            </h2>
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              {activeTasks.length} active · {completedTasks.length} completed
            </p>
          </div>

          <div className="flex items-center gap-2">
            {/* View Switcher */}
            <div className="flex gap-1 p-1 rounded-xl bg-[hsl(var(--accent))]">
              {viewOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() =>
                    setActiveView(opt.value as "list" | "kanban" | "table")
                  }
                  className={cn(
                    "p-2 rounded-lg transition-all",
                    activeView === opt.value
                      ? "bg-[hsl(var(--background))] text-[hsl(var(--foreground))] shadow-sm"
                      : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                  )}
                  title={opt.label}
                >
                  <opt.icon size={16} />
                </button>
              ))}
            </div>

            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="p-2 rounded-xl hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--muted-foreground))]"
            >
              <ListFilter size={18} />
            </button>
          </div>
        </div>

        {/* Active Tasks */}
        {activeView === "list" && (
          <div className="space-y-2">
            <AnimatePresence mode="popLayout">
              {activeTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </AnimatePresence>
          </div>
        )}

        {activeView === "table" && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence mode="popLayout">
              {activeTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </AnimatePresence>
          </div>
        )}

        {activeView === "kanban" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
            {["todo", "in_progress", "done"].map((statusCol) => {
              const colTasks = [...activeTasks, ...completedTasks].filter(
                (t) => t.status === statusCol
              );
              return (
                <div key={statusCol} className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold capitalize text-[hsl(var(--foreground))]">
                      {statusCol.replace("_", " ")}
                    </h3>
                    <span className="text-xs bg-[hsl(var(--accent))] text-[hsl(var(--muted-foreground))] px-2 py-1 rounded-full">
                      {colTasks.length}
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 min-h-[200px] p-3 rounded-xl bg-[hsl(var(--accent))]/30">
                    <AnimatePresence mode="popLayout">
                      {colTasks.map((task) => (
                        <TaskCard key={task.id} task={task} />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>
        )}

          {/* Add Task Button */}
          <motion.button
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => setCreateTaskOpen(true)}
            className={cn(
              "w-full flex items-center gap-3 p-4 rounded-xl",
              "border-2 border-dashed border-[hsl(var(--border))]",
              "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]",
              "hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--accent))]",
              "transition-all"
            )}
          >
            <Plus size={18} />
            <span className="text-sm font-medium">Add a task</span>
          </motion.button>

        {/* Completed Tasks */}
        {completedTasks.length > 0 && (
          <div>
            <h3 className="text-sm font-semibold text-[hsl(var(--muted-foreground))] mb-2">
              Completed ({completedTasks.length})
            </h3>
            <div className="space-y-2">
              <AnimatePresence mode="popLayout">
                {completedTasks.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
