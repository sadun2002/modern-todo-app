"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Clock,
  Flame,
  Target,
  TrendingUp,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useTaskStore } from "@/stores/task-store";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "positive" | "negative" | "neutral";
  icon: React.ElementType;
  gradient: string;
  delay?: number;
}

function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon: Icon,
  gradient,
  delay = 0,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className={cn(
        "relative overflow-hidden rounded-2xl p-5",
        "bg-[hsl(var(--card))] border border-[hsl(var(--border))]",
        "hover:shadow-xl hover:shadow-black/5 transition-shadow"
      )}
    >
      <div className={cn("absolute top-0 right-0 w-24 h-24 opacity-10", gradient)} 
        style={{ borderRadius: "0 0 0 100%" }}
      />
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[hsl(var(--muted-foreground))] font-medium">
            {title}
          </p>
          <p className="text-3xl font-bold text-[hsl(var(--foreground))] mt-1">
            {value}
          </p>
          {change && (
            <p
              className={cn(
                "text-xs font-medium mt-2 flex items-center gap-1",
                changeType === "positive" && "text-emerald-500",
                changeType === "negative" && "text-red-500",
                changeType === "neutral" && "text-[hsl(var(--muted-foreground))]"
              )}
            >
              <TrendingUp size={12} />
              {change}
            </p>
          )}
        </div>
        <div
          className={cn(
            "p-3 rounded-xl",
            gradient
          )}
        >
          <Icon size={22} className="text-white" />
        </div>
      </div>
    </motion.div>
  );
}

export function StatsCards() {
  const { tasks } = useTaskStore();
  
  const completedCount = tasks.filter((t) => t.status === "done").length;
  const inProgressCount = tasks.filter((t) => t.status === "in_progress").length;
  const highPriorityCount = tasks.filter((t) => t.priority === "high" || t.priority === "urgent").length;
  const upcomingCount = tasks.filter((t) => t.status !== "done" && t.status !== "archived").length;

  const stats = [
    {
      title: "Tasks Completed",
      value: completedCount,
      change: "Lifetime completed",
      changeType: "positive" as const,
      icon: CheckCircle2,
      gradient: "bg-gradient-to-br from-emerald-500 to-emerald-600",
    },
    {
      title: "In Progress",
      value: inProgressCount,
      change: "Active tasks",
      changeType: "neutral" as const,
      icon: Clock,
      gradient: "bg-gradient-to-br from-indigo-500 to-indigo-600",
    },
    {
      title: "High Priority",
      value: highPriorityCount,
      change: "Needs attention",
      changeType: "negative" as const,
      icon: Flame,
      gradient: "bg-gradient-to-br from-orange-500 to-orange-600",
    },
    {
      title: "Total Active",
      value: upcomingCount,
      change: "Across all projects",
      changeType: "neutral" as const,
      icon: Target,
      gradient: "bg-gradient-to-br from-blue-500 to-blue-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <StatCard key={stat.title} {...stat} delay={i * 0.1} />
      ))}
    </div>
  );
}
