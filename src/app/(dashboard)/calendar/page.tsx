"use client";

import { Header } from "@/components/layout/header";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";
import { useTaskStore } from "@/stores/task-store";
import { useUIStore } from "@/stores/ui-store";
import type { Task } from "@/types/database";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function getDaysInMonth(year: number, month: number) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year: number, month: number) {
  return new Date(year, month, 1).getDay();
}

export default function CalendarPage() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const { tasks, openDetail } = useTaskStore();
  const { setCreateTaskOpen } = useUIStore();

  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrevMonth = getDaysInMonth(year, month - 1);

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));
  const goToday = () => setCurrentDate(new Date());

  const isToday = (day: number) => {
    const t = new Date();
    return day === t.getDate() && month === t.getMonth() && year === t.getFullYear();
  };

  const cells = [];
  // Previous month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrevMonth - i, currentMonth: false, monthOffset: -1 });
  }
  // Current month
  for (let i = 1; i <= daysInMonth; i++) {
    cells.push({ day: i, currentMonth: true, monthOffset: 0 });
  }
  // Next month padding
  const remaining = 42 - cells.length;
  for (let i = 1; i <= remaining; i++) {
    cells.push({ day: i, currentMonth: false, monthOffset: 1 });
  }

  // Group tasks by date string YYYY-M-D
  const eventsByDate = tasks.reduce((acc: Record<string, Task[]>, task) => {
    if (task.due_date && task.status !== "archived") {
      const d = new Date(task.due_date);
      const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
      if (!acc[key]) acc[key] = [];
      acc[key].push(task);
    }
    return acc;
  }, {});

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent": return "bg-red-500";
      case "high": return "bg-orange-500";
      case "medium": return "bg-yellow-500 text-yellow-900";
      case "low": return "bg-blue-500";
      default: return "bg-slate-500";
    }
  };

  return (
    <div className="min-h-screen">
      <Header title="Calendar" description="Month view" />
      <div className="p-6 max-w-6xl mx-auto">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-[hsl(var(--foreground))]">
              {MONTHS[month]} {year}
            </h2>
            <button
              onClick={goToday}
              className="px-3 py-1 rounded-lg text-sm font-medium text-[hsl(var(--primary))] hover:bg-[hsl(var(--accent))] transition-colors"
            >
              Today
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setCreateTaskOpen(true)} className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium gradient-primary text-white hover:opacity-90 transition-opacity shadow-sm mr-2">
              <Plus size={16} /> New Task
            </button>
            <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--muted-foreground))]">
              <ChevronLeft size={20} />
            </button>
            <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-[hsl(var(--accent))] transition-colors text-[hsl(var(--muted-foreground))]">
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Calendar Grid */}
        <motion.div
          key={`${year}-${month}`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="rounded-2xl border border-[hsl(var(--border))] bg-[hsl(var(--card))] overflow-hidden"
        >
          {/* Day Headers */}
          <div className="grid grid-cols-7 border-b border-[hsl(var(--border))]">
            {DAYS.map((day) => (
              <div key={day} className="py-3 text-center text-xs font-semibold text-[hsl(var(--muted-foreground))] uppercase tracking-wider">
                {day}
              </div>
            ))}
          </div>

          {/* Cells */}
          <div className="grid grid-cols-7">
            {cells.map((cell, i) => {
              const cellMonth = new Date(year, month + cell.monthOffset, 1).getMonth();
              const cellYear = new Date(year, month + cell.monthOffset, 1).getFullYear();
              const eventKey = `${cellYear}-${cellMonth}-${cell.day}`;
              const dayEvents = eventsByDate[eventKey] || [];

              return (
                <div
                  key={i}
                  className={cn(
                    "min-h-[100px] p-2 border-b border-r border-[hsl(var(--border))]",
                    "hover:bg-[hsl(var(--accent))]/50 transition-colors cursor-pointer",
                    !cell.currentMonth && "opacity-30"
                  )}
                  onClick={() => {
                    if (cell.currentMonth && dayEvents.length === 0) {
                      // Maybe preset the date for create task? 
                      setCreateTaskOpen(true);
                    }
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={cn(
                        "w-7 h-7 flex items-center justify-center rounded-full text-sm",
                        isToday(cell.day) && cell.currentMonth
                          ? "gradient-primary text-white font-bold"
                          : "text-[hsl(var(--foreground))]"
                      )}
                    >
                      {cell.day}
                    </span>
                  </div>
                  <div className="mt-1 space-y-1 max-h-[80px] overflow-y-auto scrollbar-none">
                    {dayEvents.map((task) => (
                      <div
                        key={task.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          openDetail(task.id);
                        }}
                        className={cn(
                          "px-2 py-0.5 rounded text-xs font-medium truncate cursor-pointer hover:opacity-80 transition-opacity",
                          getPriorityColor(task.priority),
                          task.status === "done" && "line-through opacity-50 text-white"
                        )}
                      >
                        {task.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
