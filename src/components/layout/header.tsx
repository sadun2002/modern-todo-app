"use client";

import { Bell, Plus, Menu } from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";

interface HeaderProps {
  title: string;
  description?: string;
}

export function Header({ title, description }: HeaderProps) {
  const { sidebarCollapsed, setCreateTaskOpen, setSidebarOpen } = useUIStore();

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "sticky top-0 z-30 h-16 flex items-center justify-between px-6",
        "bg-[hsl(var(--background))]/80 backdrop-blur-xl",
        "border-b border-[hsl(var(--border))]"
      )}
    >
      <div className="flex items-center gap-4">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden p-2 rounded-lg hover:bg-[hsl(var(--accent))] transition-colors"
        >
          <Menu size={20} />
        </button>
        <div>
          <h1 className="text-xl font-bold text-[hsl(var(--foreground))]">
            {title}
          </h1>
          {description && (
            <p className="text-sm text-[hsl(var(--muted-foreground))]">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2">
        <Link href="/notifications">
          <button
            className={cn(
              "relative p-2.5 rounded-xl transition-colors",
              "hover:bg-[hsl(var(--accent))] text-[hsl(var(--muted-foreground))]"
            )}
          >
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full" />
          </button>
        </Link>

        <button
          onClick={() => setCreateTaskOpen(true)}
          className={cn(
            "flex items-center gap-2 px-4 py-2 rounded-xl",
            "gradient-primary text-white font-medium text-sm",
            "hover:opacity-90 transition-opacity",
            "shadow-lg shadow-indigo-500/25"
          )}
        >
          <Plus size={16} />
          <span className="hidden sm:inline">New Task</span>
        </button>
      </div>
    </motion.header>
  );
}
