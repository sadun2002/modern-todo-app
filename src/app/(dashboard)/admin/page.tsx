"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
  Users,
  BarChart3,
  Shield,
  Settings,
  AlertTriangle,
  TrendingUp,
  Activity,
  Database,
} from "lucide-react";

const adminStats = [
  { label: "Total Users", value: "1,247", change: "+52 this week", icon: Users, gradient: "from-indigo-500 to-indigo-600" },
  { label: "Active Workspaces", value: "328", change: "+18 this week", icon: Database, gradient: "from-emerald-500 to-emerald-600" },
  { label: "Tasks Created", value: "45,892", change: "+2,431 today", icon: Activity, gradient: "from-orange-500 to-orange-600" },
  { label: "Revenue", value: "$12,450", change: "+12% MoM", icon: TrendingUp, gradient: "from-violet-500 to-violet-600" },
];

const recentUsers = [
  { name: "Sarah Johnson", email: "sarah@example.com", plan: "Pro", joined: "2 hours ago" },
  { name: "Mike Chen", email: "mike@example.com", plan: "Free", joined: "5 hours ago" },
  { name: "Emily Davis", email: "emily@example.com", plan: "Business", joined: "1 day ago" },
  { name: "Alex Kim", email: "alex@example.com", plan: "Pro", joined: "2 days ago" },
  { name: "Jordan Lee", email: "jordan@example.com", plan: "Free", joined: "3 days ago" },
];

export default function AdminPage() {
  return (
    <div className="min-h-screen">
      <Header title="Admin Dashboard" description="System overview and management" />
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {adminStats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="p-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
            >
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{stat.label}</p>
                <div className={cn("p-2 rounded-lg bg-gradient-to-br", stat.gradient)}>
                  <stat.icon size={16} className="text-white" />
                </div>
              </div>
              <p className="text-2xl font-bold text-[hsl(var(--foreground))]">{stat.value}</p>
              <p className="text-xs text-emerald-500 mt-1">{stat.change}</p>
            </motion.div>
          ))}
        </div>

        {/* Recent Users */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="p-6 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))]"
        >
          <h3 className="text-lg font-semibold text-[hsl(var(--foreground))] mb-4">Recent Users</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-[hsl(var(--border))]">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase">User</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase">Plan</th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase">Joined</th>
                  <th className="text-right py-3 px-4 text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((user) => (
                  <tr key={user.email} className="border-b border-[hsl(var(--border))] last:border-0 hover:bg-[hsl(var(--accent))]/50">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold">
                          {user.name.split(" ").map(n => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[hsl(var(--foreground))]">{user.name}</p>
                          <p className="text-xs text-[hsl(var(--muted-foreground))]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={cn(
                        "px-2 py-1 rounded-full text-xs font-medium",
                        user.plan === "Pro" ? "bg-indigo-500/10 text-indigo-500" :
                        user.plan === "Business" ? "bg-violet-500/10 text-violet-500" :
                        "bg-[hsl(var(--accent))] text-[hsl(var(--muted-foreground))]"
                      )}>
                        {user.plan}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-[hsl(var(--muted-foreground))]">{user.joined}</td>
                    <td className="py-3 px-4 text-right">
                      <button className="text-sm text-[hsl(var(--primary))] hover:underline">View</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { title: "User Management", desc: "Manage users, roles, and permissions", icon: Users, color: "text-indigo-500" },
            { title: "Feature Flags", desc: "Toggle features for specific plans", icon: Settings, color: "text-emerald-500" },
            { title: "System Alerts", desc: "View and manage system notifications", icon: AlertTriangle, color: "text-orange-500" },
          ].map((action) => (
            <motion.button
              key={action.title}
              whileHover={{ y: -2 }}
              className="p-5 rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] text-left hover:shadow-lg transition-shadow"
            >
              <action.icon size={24} className={action.color} />
              <h4 className="text-sm font-semibold text-[hsl(var(--foreground))] mt-3">{action.title}</h4>
              <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{action.desc}</p>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
