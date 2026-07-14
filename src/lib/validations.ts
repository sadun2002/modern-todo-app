import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200, "Title too long"),
  description: z.string().max(5000).optional().nullable(),
  status: z.enum(["todo", "in_progress", "done", "archived"]).default("todo"),
  priority: z.enum(["low", "medium", "high", "urgent"]).default("medium"),
  due_date: z.preprocess((val) => {
    if (!val || val === "") return null;
    try {
      return new Date(val as string).toISOString();
    } catch {
      return null;
    }
  }, z.string().datetime().optional().nullable()),
  project_id: z.preprocess((val) => val === "" ? null : val, z.string().optional().nullable()),
  assigned_to: z.preprocess((val) => val === "" ? null : val, z.string().optional().nullable()),
  estimated_time: z.preprocess((val) => {
    if (val === "" || val === null || val === undefined) return null;
    const num = Number(val);
    return isNaN(num) ? null : num;
  }, z.number().min(0).optional().nullable()),
  is_pinned: z.boolean().default(false),
  is_recurring: z.boolean().default(false),
  recurrence_rule: z.string().optional().nullable(),
  color: z.string().optional().nullable(),
  parent_task_id: z.preprocess((val) => val === "" ? null : val, z.string().optional().nullable()),
});

export const subtaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(200),
  completed: z.boolean().default(false),
});

export const projectSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(1000).optional().nullable(),
  color: z.string().default("#6366f1"),
  icon: z.string().default("📁"),
  status: z.enum(["active", "archived", "completed"]).default("active"),
  deadline: z.preprocess((val) => {
    if (!val || val === "") return null;
    try {
      return new Date(val as string).toISOString();
    } catch {
      return null;
    }
  }, z.string().datetime().optional().nullable()),
});

export const tagSchema = z.object({
  name: z.string().min(1, "Name is required").max(50),
  color: z.string().default("#8b5cf6"),
});

export const commentSchema = z.object({
  content: z.string().min(1, "Comment is required").max(2000),
});

export const profileSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  timezone: z.string().optional(),
  theme: z.enum(["light", "dark", "system"]).optional(),
  language: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

export const forgotPasswordSchema = z.object({
  email: z.string().email("Invalid email address"),
});

export type TaskFormData = z.infer<typeof taskSchema>;
export type SubtaskFormData = z.infer<typeof subtaskSchema>;
export type ProjectFormData = z.infer<typeof projectSchema>;
export type TagFormData = z.infer<typeof tagSchema>;
export type CommentFormData = z.infer<typeof commentSchema>;
export type ProfileFormData = z.infer<typeof profileSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type RegisterFormData = z.infer<typeof registerSchema>;
export type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;
