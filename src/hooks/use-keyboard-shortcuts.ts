"use client";

import { useEffect, useCallback } from "react";
import { useUIStore } from "@/stores/ui-store";
import { useRouter } from "next/navigation";

interface ShortcutConfig {
  key: string;
  ctrl?: boolean;
  shift?: boolean;
  alt?: boolean;
  action: () => void;
  description: string;
}

export function useKeyboardShortcuts() {
  const router = useRouter();
  const { setCreateTaskOpen, setCreateProjectOpen, setCommandPaletteOpen } = useUIStore();

  const shortcuts: ShortcutConfig[] = [
    { key: "k", ctrl: true, action: () => setCommandPaletteOpen(true), description: "Open command palette" },
    { key: "n", ctrl: true, action: () => setCreateTaskOpen(true), description: "Create new task" },
    { key: "p", ctrl: true, shift: true, action: () => setCreateProjectOpen(true), description: "Create new project" },
    { key: "1", alt: true, action: () => router.push("/dashboard"), description: "Go to Dashboard" },
    { key: "2", alt: true, action: () => router.push("/projects"), description: "Go to Projects" },
    { key: "3", alt: true, action: () => router.push("/calendar"), description: "Go to Calendar" },
    { key: "4", alt: true, action: () => router.push("/analytics"), description: "Go to Analytics" },
    { key: "5", alt: true, action: () => router.push("/settings"), description: "Go to Settings" },
  ];

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      for (const shortcut of shortcuts) {
        const ctrlMatch = shortcut.ctrl ? (e.ctrlKey || e.metaKey) : !(e.ctrlKey || e.metaKey);
        const shiftMatch = shortcut.shift ? e.shiftKey : !e.shiftKey;
        const altMatch = shortcut.alt ? e.altKey : !e.altKey;

        if (e.key.toLowerCase() === shortcut.key && ctrlMatch && shiftMatch && altMatch) {
          e.preventDefault();
          shortcut.action();
          break;
        }
      }
    },
    [shortcuts]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return shortcuts;
}
