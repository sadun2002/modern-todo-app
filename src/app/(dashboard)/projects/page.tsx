"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Plus, MoreHorizontal, Users, CheckCircle2, Clock } from "lucide-react";
import { useProjectStore } from "@/stores/project-store";
import { useTaskStore } from "@/stores/task-store";

export default function ProjectsPage() {
  const { projects, setCreateDialogOpen } = useProjectStore();
  const { tasks } = useTaskStore();

  return (
    <div className="min-h-screen">
      <Header title="Projects" description={`${projects.length} active projects`} />
      <div className="p-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project, i) => {
            const projectTasks = tasks.filter((t) => t.project_id === project.id);
            const tasksDone = projectTasks.filter((t) => t.status === "done").length;
            const tasksTotal = projectTasks.length;
            const progress = tasksTotal === 0 ? 0 : Math.round((tasksDone / tasksTotal) * 100);
            
            const deadline = project.deadline 
              ? new Date(project.deadline).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })
              : "No deadline";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className={cn(
                  "group relative p-5 rounded-2xl border border-[hsl(var(--border))]",
                  "bg-[hsl(var(--card))] hover:shadow-xl hover:shadow-black/5",
                  "transition-shadow cursor-pointer overflow-hidden"
                )}
              >
                <div
                  className="absolute top-0 left-0 w-full h-1 rounded-t-2xl"
                  style={{ background: project.color || "#ccc" }}
                />
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{project.icon || "📁"}</span>
                    <div>
                      <h3 className="font-semibold text-[hsl(var(--foreground))]">{project.name}</h3>
                      <p className="text-xs text-[hsl(var(--muted-foreground))] mt-0.5">{project.description || "No description"}</p>
                    </div>
                  </div>
                  <button className="opacity-0 group-hover:opacity-100 p-1 rounded-lg hover:bg-[hsl(var(--accent))] transition-all text-[hsl(var(--muted-foreground))]">
                    <MoreHorizontal size={16} />
                  </button>
                </div>

                {/* Progress */}
                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[hsl(var(--muted-foreground))]">Progress</span>
                    <span className="font-medium text-[hsl(var(--foreground))]">{progress}%</span>
                  </div>
                  <div className="h-2 rounded-full bg-[hsl(var(--accent))] overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 1, delay: i * 0.1 }}
                      className="h-full rounded-full"
                      style={{ background: project.color || "#ccc" }}
                    />
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between text-xs text-[hsl(var(--muted-foreground))]">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center gap-1">
                      <CheckCircle2 size={12} />
                      {tasksDone}/{tasksTotal}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users size={12} />
                      1
                    </span>
                  </div>
                  <span className="flex items-center gap-1">
                    <Clock size={12} />
                    {deadline}
                  </span>
                </div>
              </motion.div>
            );
          })}

          {/* Add Project Card */}
          <motion.button
            onClick={() => setCreateDialogOpen(true)}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: projects.length * 0.05 }}
            whileHover={{ y: -4, scale: 1.02 }}
            className={cn(
              "flex flex-col items-center justify-center gap-3 p-8 rounded-2xl",
              "border-2 border-dashed border-[hsl(var(--border))]",
              "hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--accent))]",
              "transition-all cursor-pointer min-h-[180px]"
            )}
          >
            <div className="w-12 h-12 rounded-xl bg-[hsl(var(--accent))] flex items-center justify-center">
              <Plus size={24} className="text-[hsl(var(--muted-foreground))]" />
            </div>
            <span className="text-sm font-medium text-[hsl(var(--muted-foreground))]">New Project</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
