"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Calendar,
  Flag,
  Clock,
  CheckCircle2,
  Circle,
  Tag,
  Trash2,
  Pin,
  FolderKanban,
  AlignLeft,
  Plus,
} from "lucide-react";
import { cn, formatRelativeDate } from "@/lib/utils";
import { useTaskStore } from "@/stores/task-store";
import { useProjectStore } from "@/stores/project-store";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const priorities = [
  { value: "low", label: "Low", color: "text-blue-500 bg-blue-500/10" },
  {
    value: "medium",
    label: "Medium",
    color: "text-yellow-500 bg-yellow-500/10",
  },
  { value: "high", label: "High", color: "text-orange-500 bg-orange-500/10" },
  { value: "urgent", label: "Urgent", color: "text-red-500 bg-red-500/10" },
];

const statuses = [
  { value: "todo", label: "To Do", color: "text-slate-500" },
  { value: "in_progress", label: "In Progress", color: "text-indigo-500" },
  { value: "done", label: "Done", color: "text-emerald-500" },
];

export function TaskDetailSheet() {
  const {
    selectedTaskId,
    detailOpen,
    closeDetail,
    getTaskById,
    updateTask,
    deleteTask,
    toggleComplete,
    pinTask,
  } = useTaskStore();
  const { projects } = useProjectStore();

  const task = selectedTaskId ? getTaskById(selectedTaskId) : null;

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [subtaskInput, setSubtaskInput] = useState("");
  const [subtasks, setSubtasks] = useState<
    { id: string; title: string; completed: boolean }[]
  >([]);

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description || "");
    }
  }, [task]);

  if (!task) return null;

  const project = task.project_id
    ? projects.find((p) => p.id === task.project_id)
    : null;

  const handleSaveTitle = () => {
    if (title.trim() && title !== task.title) {
      updateTask(task.id, { title: title.trim() });
    }
  };

  const handleSaveDescription = () => {
    if (description !== (task.description || "")) {
      updateTask(task.id, { description: description || null });
    }
  };

  const handleDelete = () => {
    deleteTask(task.id);
    toast.success("Task deleted");
    closeDetail();
  };

  const handleAddSubtask = () => {
    if (!subtaskInput.trim()) return;
    setSubtasks((prev) => [
      ...prev,
      { id: crypto.randomUUID(), title: subtaskInput.trim(), completed: false },
    ]);
    setSubtaskInput("");
  };

  const toggleSubtask = (id: string) => {
    setSubtasks((prev) =>
      prev.map((s) => (s.id === id ? { ...s, completed: !s.completed } : s))
    );
  };

  const deleteSubtask = (id: string) => {
    setSubtasks((prev) => prev.filter((s) => s.id !== id));
  };

  return (
    <AnimatePresence>
      {detailOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={closeDetail}
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 z-50 h-screen w-full max-w-lg border-l border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl overflow-y-auto scrollbar-thin"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b border-[hsl(var(--border))] bg-[hsl(var(--card))]">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => toggleComplete(task.id)}
                  className="flex-shrink-0"
                >
                  {task.status === "done" ? (
                    <CheckCircle2
                      size={24}
                      className="text-emerald-500"
                    />
                  ) : (
                    <Circle
                      size={24}
                      className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
                    />
                  )}
                </button>
                <span className="text-sm font-medium text-[hsl(var(--muted-foreground))]">
                  Task Details
                </span>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => pinTask(task.id)}
                  className={cn(
                    "p-2 rounded-lg transition-colors",
                    task.is_pinned
                      ? "text-amber-500"
                      : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                  )}
                  title={task.is_pinned ? "Unpin" : "Pin"}
                >
                  <Pin
                    size={16}
                    className={task.is_pinned ? "fill-amber-500" : ""}
                  />
                </button>
                <button
                  onClick={handleDelete}
                  className="p-2 rounded-lg text-[hsl(var(--muted-foreground))] hover:text-red-500 transition-colors"
                  title="Delete task"
                >
                  <Trash2 size={16} />
                </button>
                <button
                  onClick={closeDetail}
                  className="p-2 rounded-lg hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--muted-foreground))]"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Title */}
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                onBlur={handleSaveTitle}
                onKeyDown={(e) => e.key === "Enter" && handleSaveTitle()}
                className={cn(
                  "w-full text-xl font-bold bg-transparent outline-none",
                  "text-[hsl(var(--foreground))]",
                  task.status === "done" && "line-through opacity-60"
                )}
              />

              {/* Description */}
              <div>
                <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-2 flex items-center gap-1">
                  <AlignLeft size={12} />
                  Description
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  onBlur={handleSaveDescription}
                  placeholder="Add a description..."
                  rows={3}
                  className={cn(
                    "w-full px-3 py-2 rounded-xl text-sm bg-[hsl(var(--accent))]",
                    "text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
                    "outline-none resize-none border border-[hsl(var(--border))]",
                    "focus:border-[hsl(var(--ring))] transition-colors"
                  )}
                />
              </div>

              {/* Properties */}
              <div className="space-y-4">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[hsl(var(--muted-foreground))] font-medium">
                    Status
                  </label>
                  <div className="flex gap-1 p-0.5 rounded-lg bg-[hsl(var(--accent))]">
                    {statuses.map((s) => (
                      <button
                        key={s.value}
                        onClick={() =>
                          updateTask(task.id, {
                            status: s.value as "todo" | "in_progress" | "done",
                            completed_at:
                              s.value === "done"
                                ? new Date().toISOString()
                                : null,
                          })
                        }
                        className={cn(
                          "px-3 py-1 rounded-md text-xs font-medium transition-all",
                          task.status === s.value
                            ? `${s.color} bg-[hsl(var(--background))] shadow-sm`
                            : "text-[hsl(var(--muted-foreground))]"
                        )}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Priority */}
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[hsl(var(--muted-foreground))] font-medium flex items-center gap-1.5">
                    <Flag size={14} />
                    Priority
                  </label>
                  <div className="flex gap-1 p-0.5 rounded-lg bg-[hsl(var(--accent))]">
                    {priorities.map((p) => (
                      <button
                        key={p.value}
                        onClick={() =>
                          updateTask(task.id, {
                            priority: p.value as
                              | "low"
                              | "medium"
                              | "high"
                              | "urgent",
                          })
                        }
                        className={cn(
                          "px-2.5 py-1 rounded-md text-xs font-medium transition-all",
                          task.priority === p.value
                            ? p.color
                            : "text-[hsl(var(--muted-foreground))]"
                        )}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Due Date */}
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[hsl(var(--muted-foreground))] font-medium flex items-center gap-1.5">
                    <Calendar size={14} />
                    Due Date
                  </label>
                  <div className="flex items-center gap-2">
                    {task.due_date && (
                      <span
                        className={cn(
                          "text-xs font-medium",
                          new Date(task.due_date) < new Date() &&
                            task.status !== "done"
                            ? "text-red-500"
                            : "text-[hsl(var(--muted-foreground))]"
                        )}
                      >
                        {formatRelativeDate(task.due_date)}
                      </span>
                    )}
                    <input
                      type="datetime-local"
                      value={
                        task.due_date
                          ? new Date(task.due_date).toISOString().slice(0, 16)
                          : ""
                      }
                      onChange={(e) =>
                        updateTask(task.id, {
                          due_date: e.target.value
                            ? new Date(e.target.value).toISOString()
                            : null,
                        })
                      }
                      className={cn(
                        "px-2 py-1 rounded-lg text-xs",
                        "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                        "border border-[hsl(var(--border))] outline-none"
                      )}
                    />
                  </div>
                </div>

                {/* Project */}
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[hsl(var(--muted-foreground))] font-medium flex items-center gap-1.5">
                    <FolderKanban size={14} />
                    Project
                  </label>
                  <select
                    value={task.project_id || ""}
                    onChange={(e) =>
                      updateTask(task.id, {
                        project_id: e.target.value || null,
                      })
                    }
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-medium",
                      "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                      "border border-[hsl(var(--border))] outline-none"
                    )}
                  >
                    <option value="">No project</option>
                    {projects.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.icon} {p.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Estimated Time */}
                <div className="flex items-center justify-between">
                  <label className="text-sm text-[hsl(var(--muted-foreground))] font-medium flex items-center gap-1.5">
                    <Clock size={14} />
                    Estimated Time
                  </label>
                  <div className="flex items-center gap-1">
                    <input
                      type="number"
                      value={task.estimated_time || ""}
                      onChange={(e) =>
                        updateTask(task.id, {
                          estimated_time: e.target.value
                            ? parseInt(e.target.value)
                            : null,
                        })
                      }
                      placeholder="0"
                      className={cn(
                        "w-16 px-2 py-1 rounded-lg text-xs text-right",
                        "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                        "border border-[hsl(var(--border))] outline-none"
                      )}
                    />
                    <span className="text-xs text-[hsl(var(--muted-foreground))]">
                      min
                    </span>
                  </div>
                </div>
              </div>

              {/* Subtasks */}
              <div>
                <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-3 flex items-center gap-1">
                  <CheckCircle2 size={12} />
                  Subtasks
                  {subtasks.length > 0 && (
                    <span className="text-[hsl(var(--primary))]">
                      ({subtasks.filter((s) => s.completed).length}/
                      {subtasks.length})
                    </span>
                  )}
                </label>

                {/* Subtask list */}
                <div className="space-y-1.5 mb-3">
                  {subtasks.map((subtask) => (
                    <div
                      key={subtask.id}
                      className="flex items-center gap-2 group"
                    >
                      <button
                        onClick={() => toggleSubtask(subtask.id)}
                        className="flex-shrink-0"
                      >
                        {subtask.completed ? (
                          <CheckCircle2
                            size={16}
                            className="text-emerald-500"
                          />
                        ) : (
                          <Circle
                            size={16}
                            className="text-[hsl(var(--muted-foreground))]"
                          />
                        )}
                      </button>
                      <span
                        className={cn(
                          "text-sm flex-1",
                          subtask.completed &&
                            "line-through text-[hsl(var(--muted-foreground))]"
                        )}
                      >
                        {subtask.title}
                      </span>
                      <button
                        onClick={() => deleteSubtask(subtask.id)}
                        className="opacity-0 group-hover:opacity-100 p-1 rounded text-[hsl(var(--muted-foreground))] hover:text-red-500 transition-all"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Add subtask */}
                <div className="flex items-center gap-2">
                  <Plus
                    size={16}
                    className="text-[hsl(var(--muted-foreground))]"
                  />
                  <input
                    value={subtaskInput}
                    onChange={(e) => setSubtaskInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleAddSubtask()}
                    placeholder="Add a subtask..."
                    className={cn(
                      "flex-1 text-sm bg-transparent outline-none",
                      "text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]"
                    )}
                  />
                </div>
              </div>

              {/* Metadata */}
              {project && (
                <div className="pt-4 border-t border-[hsl(var(--border))]">
                  <div className="flex items-center gap-2 text-xs text-[hsl(var(--muted-foreground))]">
                    <div
                      className="w-3 h-3 rounded"
                      style={{ background: project.color }}
                    />
                    <span>
                      {project.icon} {project.name}
                    </span>
                  </div>
                </div>
              )}

              <div className="pt-2 border-t border-[hsl(var(--border))] text-xs text-[hsl(var(--muted-foreground))] space-y-1">
                <p>
                  Created{" "}
                  {new Date(task.created_at).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                    year: "numeric",
                    hour: "numeric",
                    minute: "2-digit",
                  })}
                </p>
                {task.completed_at && (
                  <p>
                    Completed{" "}
                    {new Date(task.completed_at).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                      hour: "numeric",
                      minute: "2-digit",
                    })}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
