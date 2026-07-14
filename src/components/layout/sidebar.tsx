"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  LayoutDashboard,
  CalendarDays,
  FolderKanban,
  BarChart3,
  Settings,
  Bell,
  CreditCard,
  ChevronLeft,
  Plus,
  Clock,
  Star,
  CheckCircle2,
  Search,
  Tag,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useUIStore } from "@/stores/ui-store";
import { useNotificationStore } from "@/stores/notification-store";
import { useFilterStore } from "@/stores/filter-store";
import { useTheme } from "next-themes";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";

const mainNav = [
  { href: "/dashboard", label: "Today", icon: LayoutDashboard },
  { href: "/upcoming", label: "Upcoming", icon: Clock },
  { href: "/calendar", label: "Calendar", icon: CalendarDays },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/analytics", label: "Analytics", icon: BarChart3 },
];

const secondaryNav = [
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/billing", label: "Billing", icon: CreditCard },
];

const quickFilters = [
  { label: "Important", icon: Star, filter: "urgent" },
  { label: "Completed", icon: CheckCircle2, filter: "done" },
  { label: "Pending", icon: Clock, filter: "todo" },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { sidebarCollapsed, toggleSidebarCollapsed, setCreateTaskOpen, setCommandPaletteOpen } = useUIStore();
  const { theme, setTheme } = useTheme();
  const { notifications } = useNotificationStore();
  const { priority, status, setPriority, setStatus, resetFilters } = useFilterStore();
  const { signOut } = useAuth();
  
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  
  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = async () => {
    try {
      await signOut();
      toast.success("Logged out successfully");
      router.push("/login");
    } catch (error: any) {
      toast.error("Error logging out", { description: error.message });
    }
  };

  const toggleFilter = (type: string, value: string) => {
    if (type === "priority") {
      setPriority(priority === value ? "all" : value as any);
    } else if (type === "status") {
      setStatus(status === value ? "all" : value as any);
    }
    // ensure we're on the dashboard
    if (pathname !== "/dashboard") {
      router.push("/dashboard");
    }
  };

  return (
    <motion.aside
      initial={false}
      animate={{ width: sidebarCollapsed ? 72 : 280 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        "fixed left-0 top-0 z-40 h-screen flex flex-col",
        "bg-[hsl(var(--sidebar))] border-r border-[hsl(var(--sidebar-border))]",
        "select-none overflow-hidden"
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 h-16">
        <AnimatePresence mode="wait">
          {!sidebarCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="flex items-center gap-2"
            >
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-sm">T</span>
              </div>
              <span className="font-bold text-lg text-gradient">TaskFlow</span>
            </motion.div>
          )}
        </AnimatePresence>
        <button
          onClick={toggleSidebarCollapsed}
          className={cn(
            "p-1.5 rounded-lg transition-colors",
            "hover:bg-[hsl(var(--accent))] text-[hsl(var(--muted-foreground))]",
            sidebarCollapsed && "mx-auto"
          )}
        >
          <ChevronLeft
            size={18}
            className={cn("transition-transform", sidebarCollapsed && "rotate-180")}
          />
        </button>
      </div>

      {/* Quick Actions */}
      <div className="px-3 mb-2">
        <button
          onClick={() => setCreateTaskOpen(true)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl",
            "gradient-primary text-white font-medium",
            "hover:opacity-90 transition-opacity",
            "shadow-lg shadow-indigo-500/25",
            sidebarCollapsed && "justify-center px-0"
          )}
        >
          <Plus size={18} />
          {!sidebarCollapsed && <span>New Task</span>}
        </button>
      </div>

      {/* Search */}
      <div className="px-3 mb-4">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2 rounded-xl",
            "bg-[hsl(var(--accent))] text-[hsl(var(--muted-foreground))]",
            "hover:text-[hsl(var(--foreground))] transition-colors text-sm",
            sidebarCollapsed && "justify-center px-0"
          )}
        >
          <Search size={16} />
          {!sidebarCollapsed && (
            <>
              <span className="flex-1 text-left">Search...</span>
              <kbd className="text-xs bg-[hsl(var(--background))] px-1.5 py-0.5 rounded border border-[hsl(var(--border))]">
                ⌘K
              </kbd>
            </>
          )}
        </button>
      </div>

      {/* Main Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto scrollbar-thin">
        <div className="mb-4">
          {!sidebarCollapsed && (
            <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider px-3 mb-2">
              Menu
            </p>
          )}
          {mainNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative",
                  isActive
                    ? "text-[hsl(var(--sidebar-accent-foreground))] bg-[hsl(var(--sidebar-accent))] shadow-md shadow-indigo-500/20"
                    : "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--accent))]",
                  sidebarCollapsed && "justify-center px-0"
                )}
              >
                <item.icon size={20} />
                {!sidebarCollapsed && <span>{item.label}</span>}
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="absolute inset-0 rounded-xl gradient-primary opacity-100"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        {/* Quick Filters */}
        <div className="mb-4">
          {!sidebarCollapsed && (
            <div className="flex items-center justify-between px-3 mb-2">
              <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">
                Filters
              </p>
              {(priority !== "all" || status !== "all") && (
                <button 
                  onClick={resetFilters}
                  className="text-xs text-[hsl(var(--primary))] hover:underline"
                >
                  Clear
                </button>
              )}
            </div>
          )}
          {quickFilters.map((item) => {
            const isActive = (item.filter === "urgent" && priority === "urgent") || 
                             (item.filter === "done" && status === "done") ||
                             (item.filter === "todo" && status === "todo");
            
            return (
              <button
                key={item.filter}
                onClick={() => {
                  if (item.filter === "urgent") toggleFilter("priority", "urgent");
                  else if (item.filter === "done") toggleFilter("status", "done");
                  else if (item.filter === "todo") toggleFilter("status", "todo");
                }}
                className={cn(
                  "w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm",
                  isActive 
                    ? "text-[hsl(var(--primary))] bg-[hsl(var(--accent))]" 
                    : "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--accent))] transition-colors",
                  sidebarCollapsed && "justify-center px-0"
                )}
              >
                <item.icon size={18} className={isActive ? "fill-current" : ""} />
                {!sidebarCollapsed && <span>{item.label}</span>}
              </button>
            );
          })}
        </div>

        {/* Secondary Navigation */}
        <div>
          {!sidebarCollapsed && (
            <p className="text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider px-3 mb-2">
              Settings
            </p>
          )}
          {secondaryNav.map((item) => {
            const isNotifications = item.label === "Notifications";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center justify-between px-3 py-2 rounded-xl text-sm transition-colors",
                  pathname === item.href
                    ? "text-[hsl(var(--sidebar-accent))] bg-[hsl(var(--accent))]"
                    : "text-[hsl(var(--sidebar-foreground))] hover:bg-[hsl(var(--accent))]",
                  sidebarCollapsed && "justify-center px-0"
                )}
              >
                <div className="flex items-center gap-3">
                  <item.icon size={18} />
                  {!sidebarCollapsed && <span>{item.label}</span>}
                </div>
                {!sidebarCollapsed && isNotifications && unreadCount > 0 && (
                  <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {unreadCount}
                  </span>
                )}
                {sidebarCollapsed && isNotifications && unreadCount > 0 && (
                  <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500 border border-[hsl(var(--sidebar))]" />
                )}
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Footer */}
      <div className="p-3 border-t border-[hsl(var(--sidebar-border))]">
        <div className={cn("flex items-center gap-2", sidebarCollapsed && "flex-col")}>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--muted-foreground))]"
            title="Toggle theme"
          >
            {mounted && theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          {!sidebarCollapsed && (
            <button 
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-2 p-2 rounded-lg hover:bg-red-500/10 hover:text-red-500 transition-colors text-[hsl(var(--muted-foreground))] text-sm"
            >
              <LogOut size={18} />
              <span>Log out</span>
            </button>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
