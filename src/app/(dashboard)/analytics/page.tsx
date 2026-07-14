"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  CheckCircle2,
  Clock,
  Flame,
  Target,
  TrendingUp,
  BarChart3,
  Calendar,
  Zap,
} from "lucide-react";
import { useTaskStore } from "@/stores/task-store";

// Dummy data for charts since we don't track historical data in the simple store
const weeklyData = [
  { day: "Mon", tasks: 8, hours: 6.5 },
  { day: "Tue", tasks: 12, hours: 7.2 },
  { day: "Wed", tasks: 6, hours: 5.0 },
  { day: "Thu", tasks: 15, hours: 8.1 },
  { day: "Fri", tasks: 10, hours: 6.8 },
  { day: "Sat", tasks: 3, hours: 2.0 },
  { day: "Sun", tasks: 1, hours: 0.5 },
];

const monthlyTrend = [65, 72, 68, 85, 78, 92, 88, 95, 82, 90, 87, 94];

export default function AnalyticsPage() {
  const { tasks } = useTaskStore();
  const maxTasks = Math.max(...weeklyData.map((d) => d.tasks));

  // Compute real stats from store
  const totalTasks = tasks.filter((t) => t.status !== "archived").length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const inProgressTasks = tasks.filter((t) => t.status === "in_progress").length;
  const pendingTasks = tasks.filter((t) => t.status === "todo").length;
  
  const now = new Date();
  const overdueTasks = tasks.filter(
    (t) => t.due_date && new Date(t.due_date) < now && t.status !== "done"
  ).length;

  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  const taskDistribution = [
    { label: "Completed", value: completedTasks, color: "bg-emerald-500", percent: completionRate },
    { label: "In Progress", value: inProgressTasks, color: "bg-indigo-500", percent: totalTasks > 0 ? Math.round((inProgressTasks / totalTasks) * 100) : 0 },
    { label: "Overdue", value: overdueTasks, color: "bg-red-500", percent: totalTasks > 0 ? Math.round((overdueTasks / totalTasks) * 100) : 0 },
    { label: "Pending", value: pendingTasks, color: "bg-yellow-500", percent: totalTasks > 0 ? Math.round((pendingTasks / totalTasks) * 100) : 0 },
  ];

  return (
    <div className="min-h-screen">
      <Header title="Analytics" description="Your productivity insights" />
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { title: "Total Completed", value: completedTasks.toString(), icon: CheckCircle2, change: "+23%", gradient: "from-emerald-500 to-emerald-600" },
            { title: "Avg Daily Tasks", value: "8.5", icon: BarChart3, change: "+12%", gradient: "from-indigo-500 to-indigo-600" },
            { title: "Current Streak", value: "14 days", icon: Flame, change: "Best!", gradient: "from-orange-500 to-orange-600" },
            { title: "Completion Rate", value: `${completionRate}%`, icon: Target, change: "+5%", gradient: "from-violet-500 to-violet-600" },
          ].map((stat, i) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{stat.title}</p>
                <div className={cn("p-2 rounded-lg bg-gradient-to-br", stat.gradient)}>
                  <stat.icon size={16} className="text-white" />
                </div>
              </div>
              <p className="text-3xl font-bold text-[hsl(var(--foreground))]">{stat.value}</p>
              <p className="text-xs text-emerald-500 mt-1 flex items-center gap-1">
                <TrendingUp size={12} /> {stat.change}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Weekly Activity */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
          >
            <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-6">Weekly Activity</h3>
            <div className="flex items-end gap-3 h-48">
              {weeklyData.map((day, i) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${(day.tasks / maxTasks) * 100}%` }}
                    transition={{ delay: 0.5 + i * 0.05, duration: 0.5 }}
                    className="w-full rounded-xl gradient-primary min-h-[8px]"
                  />
                  <span className="text-xs text-[hsl(var(--muted-foreground))]">{day.day}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Monthly Trend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
          >
            <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-6">Completion Rate Trend</h3>
            <div className="flex items-end gap-2 h-48">
              {monthlyTrend.map((val, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: `${val}%` }}
                    transition={{ delay: 0.6 + i * 0.03, duration: 0.5 }}
                    className="w-full rounded-xl bg-gradient-to-t from-emerald-500 to-emerald-400 min-h-[4px]"
                  />
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-xs text-[hsl(var(--muted-foreground))]">Jan</span>
              <span className="text-xs text-[hsl(var(--muted-foreground))]">Dec</span>
            </div>
          </motion.div>
        </div>

        {/* Productivity breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
        >
          <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-6">Task Distribution</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {taskDistribution.map((item) => (
              <div key={item.label} className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-3">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                    <circle
                      cx="18" cy="18" r="16"
                      fill="none"
                      stroke="hsl(var(--accent))"
                      strokeWidth="3"
                    />
                    <motion.circle
                      cx="18" cy="18" r="16"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray={`${item.percent} ${100 - item.percent}`}
                      strokeLinecap="round"
                      className={item.color.replace("bg-", "text-")}
                      initial={{ strokeDasharray: "0 100" }}
                      animate={{ strokeDasharray: `${item.percent} ${100 - item.percent}` }}
                      transition={{ delay: 0.8, duration: 1 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold text-[hsl(var(--foreground))]">{item.percent}%</span>
                  </div>
                </div>
                <p className="text-sm font-medium text-[hsl(var(--foreground))]">{item.value}</p>
                <p className="text-xs text-[hsl(var(--muted-foreground))]">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
