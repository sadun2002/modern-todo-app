"use client";

import { Sidebar } from "@/components/layout/sidebar";
import { CommandPalette } from "@/components/layout/command-palette";
import { CreateTaskDialog } from "@/components/tasks/create-task-dialog";
import { CreateProjectDialog } from "@/components/projects/create-project-dialog";
import { TaskDetailSheet } from "@/components/tasks/task-detail-sheet";
import { KeyboardShortcuts } from "@/components/keyboard-shortcuts";
import { useUIStore } from "@/stores/ui-store";
import { cn } from "@/lib/utils";
import { useDatabaseSync } from "@/hooks/use-database-sync";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sidebarCollapsed } = useUIStore();
  useDatabaseSync();

  return (
    <div className="min-h-screen bg-[hsl(var(--background))]">
      <Sidebar />
      <main
        className={cn(
          "transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
          sidebarCollapsed ? "lg:ml-[72px]" : "lg:ml-[280px]"
        )}
      >
        {children}
      </main>
      <CommandPalette />
      <CreateTaskDialog />
      <CreateProjectDialog />
      <TaskDetailSheet />
      <KeyboardShortcuts />
    </div>
  );
}
