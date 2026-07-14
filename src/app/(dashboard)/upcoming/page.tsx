"use client";

import { Header } from "@/components/layout/header";
import { TaskCard } from "@/components/tasks/task-card";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Task } from "@/types/database";
import { useTaskStore } from "@/stores/task-store";

function groupByDate(tasks: Task[]) {
  const groups: Record<string, Task[]> = {};
  tasks.forEach((task) => {
    if (!task.due_date) return;
    const date = new Date(task.due_date).toLocaleDateString("en-US", {
      weekday: "long", month: "long", day: "numeric",
    });
    if (!groups[date]) groups[date] = [];
    groups[date].push(task);
  });
  return groups;
}

export default function UpcomingPage() {
  const { tasks } = useTaskStore();
  
  const upcomingTasks = tasks
    .filter((t) => t.due_date && t.status !== "done" && t.status !== "archived")
    .sort((a, b) => new Date(a.due_date!).getTime() - new Date(b.due_date!).getTime());

  const grouped = groupByDate(upcomingTasks);

  return (
    <div className="min-h-screen">
      <Header title="Upcoming" description="Tasks scheduled for the next days" />
      <div className="p-6 max-w-5xl mx-auto space-y-8">
        {Object.keys(grouped).length === 0 && (
          <div className="text-center py-12 text-[hsl(var(--muted-foreground))]">
            No upcoming tasks scheduled.
          </div>
        )}
        {Object.entries(grouped).map(([date, tasksForDate], groupIdx) => (
          <motion.div
            key={date}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: groupIdx * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 rounded-lg bg-[hsl(var(--accent))]">
                <Calendar size={16} className="text-[hsl(var(--primary))]" />
              </div>
              <h2 className="text-sm font-semibold text-[hsl(var(--foreground))]">{date}</h2>
              <span className="text-xs text-[hsl(var(--muted-foreground))] bg-[hsl(var(--accent))] px-2 py-0.5 rounded-full">
                {tasksForDate.length} {tasksForDate.length === 1 ? "task" : "tasks"}
              </span>
            </div>
            <div className="space-y-2 ml-5 pl-5 border-l-2 border-[hsl(var(--border))]">
              <AnimatePresence mode="popLayout">
                {tasksForDate.map((task) => (
                  <TaskCard key={task.id} task={task} />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
