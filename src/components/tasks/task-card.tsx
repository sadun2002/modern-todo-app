"use client";

import { motion } from "framer-motion";
import {
  CheckCircle2,
  Circle,
  Clock,
  GripVertical,
  MoreHorizontal,
  Calendar,
  Flag,
  Trash2,
  Edit3,
  Copy,
  Archive,
  Pin,
} from "lucide-react";
import { cn, formatRelativeDate } from "@/lib/utils";
import { useState } from "react";
import { useTaskStore } from "@/stores/task-store";
import type { Task } from "@/types/database";
import { toast } from "sonner";

interface TaskCardProps {
  task: Task;
}

export function TaskCard({ task }: TaskCardProps) {
  const [showMenu, setShowMenu] = useState(false);
  const { toggleComplete, deleteTask, pinTask, archiveTask, duplicateTask, openDetail } =
    useTaskStore();
  const isDone = task.status === "done";

  const priorityColors: Record<string, string> = {
    urgent: "border-l-red-500 bg-red-500/5",
    high: "border-l-orange-500 bg-orange-500/5",
    medium: "border-l-yellow-500 bg-yellow-500/5",
    low: "border-l-blue-500 bg-blue-500/5",
  };

  const priorityBadge: Record<string, string> = {
    urgent: "bg-red-500/10 text-red-500",
    high: "bg-orange-500/10 text-orange-500",
    medium: "bg-yellow-500/10 text-yellow-500",
    low: "bg-blue-500/10 text-blue-500",
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10, scale: 0.95 }}
      whileHover={{ scale: 1.01 }}
      transition={{ duration: 0.2 }}
      onClick={() => openDetail(task.id)}
      className={cn(
        "group relative flex items-start gap-3 p-4 rounded-xl border-l-4 border border-[hsl(var(--border))]",
        "bg-[hsl(var(--card))] hover:shadow-lg hover:shadow-black/5",
        "transition-shadow cursor-pointer",
        priorityColors[task.priority],
        isDone && "opacity-60"
      )}
    >
      {/* Drag Handle */}
      <div className="opacity-0 group-hover:opacity-100 transition-opacity cursor-grab active:cursor-grabbing pt-0.5">
        <GripVertical size={16} className="text-[hsl(var(--muted-foreground))]" />
      </div>

      {/* Checkbox */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          toggleComplete(task.id);
        }}
        className="mt-0.5 flex-shrink-0"
      >
        {isDone ? (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500 }}
          >
            <CheckCircle2 size={22} className="text-emerald-500" />
          </motion.div>
        ) : (
          <Circle
            size={22}
            className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--primary))] transition-colors"
          />
        )}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          {task.is_pinned && (
            <Pin size={14} className="text-amber-500 fill-amber-500" />
          )}
          <h3
            className={cn(
              "font-medium text-[hsl(var(--foreground))] truncate",
              isDone && "line-through text-[hsl(var(--muted-foreground))]"
            )}
          >
            {task.title}
          </h3>
        </div>

        {task.description && (
          <p className="text-sm text-[hsl(var(--muted-foreground))] mt-1 line-clamp-2">
            {task.description}
          </p>
        )}

        <div className="flex items-center gap-3 mt-2 flex-wrap">
          {/* Priority Badge */}
          <span
            className={cn(
              "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium",
              priorityBadge[task.priority]
            )}
          >
            <Flag size={10} />
            {task.priority}
          </span>

          {/* Due Date */}
          {task.due_date && (
            <span
              className={cn(
                "inline-flex items-center gap-1 text-xs",
                new Date(task.due_date) < new Date() && task.status !== "done"
                  ? "text-red-500"
                  : "text-[hsl(var(--muted-foreground))]"
              )}
            >
              <Calendar size={12} />
              {formatRelativeDate(task.due_date)}
            </span>
          )}

          {/* Estimated Time */}
          {task.estimated_time && (
            <span className="inline-flex items-center gap-1 text-xs text-[hsl(var(--muted-foreground))]">
              <Clock size={12} />
              {task.estimated_time}m
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="relative">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg hover:bg-[hsl(var(--accent))] transition-all text-[hsl(var(--muted-foreground))]"
        >
          <MoreHorizontal size={16} />
        </button>

        {showMenu && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={(e) => {
                e.stopPropagation();
                setShowMenu(false);
              }}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute right-0 top-8 z-50 w-48 py-1.5 rounded-xl border border-[hsl(var(--border))] bg-[hsl(var(--popover))] shadow-xl"
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  openDetail(task.id);
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--foreground))]"
              >
                <Edit3 size={14} />
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  pinTask(task.id);
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--foreground))]"
              >
                <Pin size={14} />
                {task.is_pinned ? "Unpin" : "Pin"}
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  duplicateTask(task.id);
                  toast.success("Task duplicated");
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--foreground))]"
              >
                <Copy size={14} />
                Duplicate
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  archiveTask(task.id);
                  toast.success("Task archived");
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--foreground))]"
              >
                <Archive size={14} />
                Archive
              </button>
              <div className="h-px bg-[hsl(var(--border))] my-1" />
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteTask(task.id);
                  toast.success("Task deleted");
                  setShowMenu(false);
                }}
                className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-red-500/10 transition-colors text-red-500"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </motion.div>
          </>
        )}
      </div>
    </motion.div>
  );
}
