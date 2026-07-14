"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { X, Palette, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useProjectStore } from "@/stores/project-store";
import { projectSchema, type ProjectFormData } from "@/lib/validations";
import { useState } from "react";
import { toast } from "sonner";

const colors = [
  "#6366f1",
  "#f43f5e",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#ec4899",
  "#84cc16",
  "#14b8a6",
  "#f97316",
];

const icons = ["📁", "🎨", "📱", "📝", "⚡", "🎯", "🔒", "🚀", "💡", "🎮", "📊", "🛠️"];

export function CreateProjectDialog() {
  const { createDialogOpen, setCreateDialogOpen, addProject } =
    useProjectStore();
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [selectedIcon, setSelectedIcon] = useState(icons[0]);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      name: "",
      description: "",
      color: colors[0],
      icon: icons[0],
      status: "active",
      deadline: null,
    },
  });

  const onSubmit = (data: ProjectFormData) => {
    addProject({
      name: data.name,
      description: data.description || null,
      color: selectedColor,
      icon: selectedIcon,
      status: data.status,
      deadline: data.deadline || null,
    });
    toast.success("Project created!", {
      description: `"${data.name}" has been added to your projects.`,
    });
    reset();
    setSelectedColor(colors[0]);
    setSelectedIcon(icons[0]);
    setCreateDialogOpen(false);
  };

  const handleClose = () => {
    reset();
    setSelectedColor(colors[0]);
    setSelectedIcon(icons[0]);
    setCreateDialogOpen(false);
  };

  return (
    <AnimatePresence>
      {createDialogOpen && (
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
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-lg -translate-x-1/2 -translate-y-1/2"
          >
            <div className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] shadow-2xl shadow-black/20 overflow-hidden">
              {/* Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[hsl(var(--border))]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                    <Sparkles size={16} className="text-white" />
                  </div>
                  <h2 className="text-lg font-semibold text-[hsl(var(--foreground))]">
                    New Project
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
              <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5">
                {/* Name */}
                <div>
                  <input
                    {...register("name")}
                    placeholder="Project name"
                    autoFocus
                    className={cn(
                      "w-full text-lg font-medium bg-transparent outline-none",
                      "text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]"
                    )}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                {/* Description */}
                <textarea
                  {...register("description")}
                  placeholder="Add a description..."
                  rows={2}
                  className={cn(
                    "w-full px-3 py-2 rounded-xl text-sm bg-[hsl(var(--accent))]",
                    "text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
                    "outline-none resize-none border border-[hsl(var(--border))]",
                    "focus:border-[hsl(var(--ring))] transition-colors"
                  )}
                />

                {/* Icon Picker */}
                <div>
                  <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-2 block">
                    Icon
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {icons.map((icon) => (
                      <button
                        key={icon}
                        type="button"
                        onClick={() => setSelectedIcon(icon)}
                        className={cn(
                          "w-10 h-10 rounded-xl flex items-center justify-center text-lg transition-all",
                          selectedIcon === icon
                            ? "bg-[hsl(var(--primary))]/10 ring-2 ring-[hsl(var(--primary))] scale-110"
                            : "bg-[hsl(var(--accent))] hover:bg-[hsl(var(--accent))]/80"
                        )}
                      >
                        {icon}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color Picker */}
                <div>
                  <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-2 flex items-center gap-1">
                    <Palette size={12} />
                    Color
                  </label>
                  <div className="flex gap-2">
                    {colors.map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                          "w-8 h-8 rounded-full transition-all",
                          selectedColor === color && "scale-110"
                        )}
                        style={{
                          backgroundColor: color,
                          ...(selectedColor === color ? { boxShadow: `0 0 0 2px hsl(var(--card)), 0 0 0 4px ${color}` } : {})
                        }}
                      />
                    ))}
                  </div>
                </div>

                {/* Deadline */}
                <div>
                  <label className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider mb-2 block">
                    Deadline (optional)
                  </label>
                  <input
                    type="date"
                    {...register("deadline")}
                    className={cn(
                      "w-full px-3 py-2 rounded-xl text-sm",
                      "bg-[hsl(var(--accent))] text-[hsl(var(--foreground))]",
                      "border border-[hsl(var(--border))] outline-none",
                      "focus:border-[hsl(var(--ring))] transition-colors"
                    )}
                  />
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
                    Create Project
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
