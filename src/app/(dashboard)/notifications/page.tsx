"use client";

import { Header } from "@/components/layout/header";
import { motion, AnimatePresence } from "framer-motion";
import { cn, formatRelativeDate } from "@/lib/utils";
import { Bell, CheckCircle2, MessageCircle, Users, AlertCircle, Clock } from "lucide-react";
import { useNotificationStore } from "@/stores/notification-store";
import { useState } from "react";

export default function NotificationsPage() {
  const { notifications, markAsRead, markAllAsRead } = useNotificationStore();
  const [activeTab, setActiveTab] = useState<"all" | "unread" | "task" | "comment">("all");

  const getIcon = (type: string) => {
    switch (type) {
      case "task": return { icon: CheckCircle2, color: "text-emerald-500 bg-emerald-500/10" };
      case "comment": return { icon: MessageCircle, color: "text-indigo-500 bg-indigo-500/10" };
      case "reminder": return { icon: Clock, color: "text-orange-500 bg-orange-500/10" };
      case "team": return { icon: Users, color: "text-violet-500 bg-violet-500/10" };
      case "alert": return { icon: AlertCircle, color: "text-red-500 bg-red-500/10" };
      default: return { icon: Bell, color: "text-blue-500 bg-blue-500/10" };
    }
  };

  const filteredNotifications = notifications.filter(n => {
    if (activeTab === "unread") return !n.read;
    if (activeTab === "task") return n.type === "task";
    if (activeTab === "comment") return n.type === "comment";
    return true; // all
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="min-h-screen">
      <Header title="Notifications" description={`${unreadCount} unread`} />
      <div className="p-6 max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div className="flex gap-2">
            {[
              { id: "all", label: "All" },
              { id: "unread", label: "Unread" },
              { id: "task", label: "Tasks" },
              { id: "comment", label: "Comments" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "bg-[hsl(var(--primary))] text-white"
                    : "text-[hsl(var(--muted-foreground))] hover:bg-[hsl(var(--accent))]"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <button 
            onClick={markAllAsRead}
            className="text-sm text-[hsl(var(--primary))] hover:underline"
          >
            Mark all as read
          </button>
        </div>

        <div className="space-y-2">
          <AnimatePresence mode="popLayout">
            {filteredNotifications.length === 0 && (
              <div className="text-center py-12 text-[hsl(var(--muted-foreground))]">
                No notifications to display.
              </div>
            )}
            {filteredNotifications.map((notif, i) => {
              const { icon: Icon, color } = getIcon(notif.type);
              
              return (
                <motion.div
                  key={notif.id}
                  layout
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => markAsRead(notif.id)}
                  className={cn(
                    "flex items-start gap-4 p-4 rounded-xl border transition-colors cursor-pointer hover:bg-[hsl(var(--accent))]/50",
                    notif.read
                      ? "border-[hsl(var(--border))] bg-[hsl(var(--card))]"
                      : "border-[hsl(var(--primary))]/20 bg-[hsl(var(--primary))]/5"
                  )}
                >
                  <div className={cn("p-2 rounded-xl", color)}>
                    <Icon size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-[hsl(var(--foreground))]">{notif.title}</h3>
                      {!notif.read && <div className="w-2 h-2 rounded-full bg-[hsl(var(--primary))]" />}
                    </div>
                    <p className="text-sm text-[hsl(var(--muted-foreground))] mt-0.5">{notif.message}</p>
                    <p className="text-xs text-[hsl(var(--muted-foreground))] mt-1">{formatRelativeDate(new Date(notif.createdAt))}</p>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
