"use client";

import { useEffect, useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  LayoutDashboard,
  CalendarDays,
  FolderKanban,
  BarChart3,
  Settings,
  Plus,
  Sun,
  Moon,
  Bell,
} from "lucide-react";
import { useUIStore } from "@/stores/ui-store";
import { useTheme } from "next-themes";

const pages = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Calendar", href: "/calendar", icon: CalendarDays },
  { name: "Projects", href: "/projects", icon: FolderKanban },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Settings", href: "/settings", icon: Settings },
  { name: "Notifications", href: "/notifications", icon: Bell },
];

export function CommandPalette() {
  const router = useRouter();
  const { commandPaletteOpen, setCommandPaletteOpen, setCreateTaskOpen, setCreateProjectOpen } = useUIStore();
  const { theme, setTheme } = useTheme();
  const [search, setSearch] = useState("");

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandPaletteOpen(!commandPaletteOpen);
      }
    },
    [commandPaletteOpen, setCommandPaletteOpen]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  const runCommand = useCallback(
    (command: () => void) => {
      setCommandPaletteOpen(false);
      setSearch("");
      command();
    },
    [setCommandPaletteOpen]
  );

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            onClick={() => setCommandPaletteOpen(false)}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.15 }}
            className="fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2"
          >
            <Command
              className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--popover))] shadow-2xl shadow-black/20 overflow-hidden"
              loop
            >
              <div className="flex items-center border-b border-[hsl(var(--border))] px-4">
                <Search className="mr-2 h-4 w-4 shrink-0 text-[hsl(var(--muted-foreground))]" />
                <Command.Input
                  value={search}
                  onValueChange={setSearch}
                  placeholder="Type a command or search..."
                  className="flex h-12 w-full bg-transparent py-3 text-sm outline-none placeholder:text-[hsl(var(--muted-foreground))] text-[hsl(var(--foreground))]"
                />
              </div>
              <Command.List className="max-h-80 overflow-y-auto p-2">
                <Command.Empty className="py-6 text-center text-sm text-[hsl(var(--muted-foreground))]">
                  No results found.
                </Command.Empty>

                <Command.Group
                  heading="Quick Actions"
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[hsl(var(--muted-foreground))] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider"
                >
                  <Command.Item
                    onSelect={() => runCommand(() => setCreateTaskOpen(true))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-[hsl(var(--foreground))] aria-selected:bg-[hsl(var(--accent))]"
                  >
                    <Plus size={16} />
                    New Task
                  </Command.Item>
                  <Command.Item
                    onSelect={() => runCommand(() => setCreateProjectOpen(true))}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-[hsl(var(--foreground))] aria-selected:bg-[hsl(var(--accent))]"
                  >
                    <FolderKanban size={16} />
                    New Project
                  </Command.Item>
                  <Command.Item
                    onSelect={() =>
                      runCommand(() => setTheme(theme === "dark" ? "light" : "dark"))
                    }
                    className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-[hsl(var(--foreground))] aria-selected:bg-[hsl(var(--accent))]"
                  >
                    {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                    Toggle Theme
                  </Command.Item>
                </Command.Group>

                <Command.Separator className="my-2 h-px bg-[hsl(var(--border))]" />

                <Command.Group
                  heading="Navigation"
                  className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-semibold [&_[cmdk-group-heading]]:text-[hsl(var(--muted-foreground))] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider"
                >
                  {pages.map((page) => (
                    <Command.Item
                      key={page.href}
                      onSelect={() => runCommand(() => router.push(page.href))}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-pointer text-sm text-[hsl(var(--foreground))] aria-selected:bg-[hsl(var(--accent))]"
                    >
                      <page.icon size={16} />
                      {page.name}
                    </Command.Item>
                  ))}
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
