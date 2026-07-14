"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  X,
  Calendar,
  Flag,
  Clock,
  AlignLeft,
  Sparkles,
  FolderKanban,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import { useTaskStore } from "@/stores/task-store";
import { useProjectStore } from "@/stores/project-store";
import { taskSchema, type TaskFormData } from "@/lib/validations";
import { useState } from "react";
import { toast } from "sonner";

const priorities = [
  { value: "low", label: "Low", color: "text-blue-500 bg-blue-500/10" },
  { value: "medium", label: "Medium", color: "text-yellow-500 bg-yellow-500/10" },
  { value: "high", label: "High", color: "text-orange-500 bg-orange-500/10" },
  { value: "urgent", label: "Urgent", color: "text-red-500 bg-red-500/10" },
];

export function CreateTaskDialog() {
  const { createTaskOpen, setCreateTaskOpen } = useUIStore();
  const { addTask } = useTaskStore();
  const { projects } = useProjectStore();
  const [showDescription, setShowDescription] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      description: "",
      priority: "medium",
      status: "todo",
      due_date: null,
      estimated_time: null,
      project_id: null,
    },
  });

  const selectedPriority = watch("priority");

  const onSubmit = async (data: TaskFormData) => {
    await addTask(data as any);
    toast.success("Task created!", {
      description: `"${data.title}" has been added to your tasks.`,
    });
    reset();
    setCreateTaskOpen(false);
    setShowDescription(false);
  };

  const handleClose = () => {
    reset();
    setCreateTaskOpen(false);
    setShowDescription(false);
  };

  return (
    <AnimatePresence>
      {createTaskOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-xl -translate-x-1/2 -translate-y-1/2"
          >
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl shadow-black/20 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[hsl(var(--border))]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-[hsl(var(--foreground))]">
                    Create Task
                  </h2>
                </div>
                <button
                  onClick={handleClose}
                  className="p-2 rounded-lg hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--muted-foreground))]"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
                {/* Title */}
                <div>
                  <input
                    {...register("title")}
                    placeholder="What needs to be done?"
                    autoFocus
                    className={cn(
                      "w-full text-lg font-medium bg-transparent outline-none",
                      "text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]"
                    )}
                  />
                  {errors.title && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.title.message}
                    </p>
                  )}
                </div>

                {/* Description Toggle */}
                {!showDescription ? (
                  <button
                    type="button"
                    onClick={() => setShowDescription(true)}
                    className="flex items-center gap-2 text-sm text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors"
                  >
                    <AlignLeft size={14} />
                    Add description
                  </button>
                ) : (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                  >
                    <textarea
                      {...register("description")}
                      placeholder="Add a description..."
                      rows={3}
                      className={cn(
                        "w-full px-3 py-2 rounded-xl text-sm bg-[hsl(var(--accent))]",
                        "text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
                        "outline-none resize-none border border-[hsl(var(--border))]",
                        "focus:border-[hsl(var(--ring))] transition-colors"
                      )}
                    />
                  </motion.div>
                )}

                {/* Options Row */}
                <div className="flex flex-wrap gap-2">
                  {/* Priority */}
                  <div className="flex gap-1 p-1 rounded-xl bg-[hsl(var(--accent))]">
                    {priorities.map((p) => (
                      <button
                        key={p.value}
                        type="button"
                        onClick={() =>
                          setValue("priority", p.value as TaskFormData["priority"])
                        }
                        className={cn(
                          "flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all",
                          selectedPriority === p.value
                            ? p.color
                            : "text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))]"
                        )}
                      >
                        <Flag size={12} />
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Additional Fields */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Due Date */}
                  <div className="relative">
                    <Calendar
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                    />
                    <input
                      type="datetime-local"
                      {...register("due_date")}
                      className={cn(
                        "w-full pl-9 pr-3 py-2 rounded-xl text-sm",
                        "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                        "border border-[hsl(var(--border))] outline-none",
                        "focus:border-[hsl(var(--ring))] transition-colors"
                      )}
                    />
                  </div>

                  {/* Estimated Time */}
                  <div className="relative">
                    <Clock
                      size={14}
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                    />
                    <input
                      type="number"
                      {...register("estimated_time", { valueAsNumber: true })}
                      placeholder="Time (min)"
                      className={cn(
                        "w-full pl-9 pr-3 py-2 rounded-xl text-sm",
                        "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                        "placeholder:text-[hsl(var(--muted-foreground))]",
                        "border border-[hsl(var(--border))] outline-none",
                        "focus:border-[hsl(var(--ring))] transition-colors"
                      )}
                    />
                  </div>
                </div>

                {/* Project Selector */}
                <div className="relative">
                  <FolderKanban
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-[hsl(var(--muted-foreground))]"
                  />
                  <select
                    {...register("project_id")}
                    className={cn(
                      "w-full pl-9 pr-3 py-2 rounded-xl text-sm appearance-none",
                      "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                      "border border-[hsl(var(--border))] outline-none",
                      "focus:border-[hsl(var(--ring))] transition-colors"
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

                {/* Actions */}
                <div className="flex items-center justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleClose}
                    className="px-4 py-2 rounded-xl text-sm font-medium text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))] transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={cn(
                      "px-6 py-2 rounded-xl text-sm font-medium",
                      "gradient-primary text-white",
                      "hover:opacity-90 transition-opacity",
                      "shadow-lg shadow-indigo-500/25"
                    )}
                  >
                    Create Task
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
