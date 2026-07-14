export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          name: string | null;
          avatar: string | null;
          email: string;
          timezone: string;
          theme: "light" | "dark" | "system";
          language: string;
          notification_settings: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          name?: string | null;
          avatar?: string | null;
          email: string;
          timezone?: string;
          theme?: "light" | "dark" | "system";
          language?: string;
          notification_settings?: Json;
        };
        Update: {
          name?: string | null;
          avatar?: string | null;
          timezone?: string;
          theme?: "light" | "dark" | "system";
          language?: string;
          notification_settings?: Json;
        };
      };
      workspaces: {
        Row: {
          id: string;
          owner_id: string;
          name: string;
          logo: string | null;
          plan: "free" | "pro" | "business" | "enterprise";
          stripe_customer_id: string | null;
          stripe_subscription_id: string | null;
          settings: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          owner_id: string;
          name: string;
          logo?: string | null;
          plan?: "free" | "pro" | "business" | "enterprise";
        };
        Update: {
          name?: string;
          logo?: string | null;
          plan?: "free" | "pro" | "business" | "enterprise";
          settings?: Json;
        };
      };
      members: {
        Row: {
          id: string;
          workspace_id: string;
          user_id: string;
          role: "owner" | "admin" | "member" | "viewer";
          joined_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          user_id: string;
          role?: "owner" | "admin" | "member" | "viewer";
        };
        Update: {
          role?: "owner" | "admin" | "member" | "viewer";
        };
      };
      projects: {
        Row: {
          id: string;
          workspace_id: string;
          name: string;
          color: string;
          icon: string;
          description: string | null;
          status: "active" | "archived" | "completed";
          deadline: string | null;
          position: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          name: string;
          color?: string;
          icon?: string;
          description?: string | null;
          status?: "active" | "archived" | "completed";
          deadline?: string | null;
          position?: number;
        };
        Update: {
          name?: string;
          color?: string;
          icon?: string;
          description?: string | null;
          status?: "active" | "archived" | "completed";
          deadline?: string | null;
          position?: number;
        };
      };
      tasks: {
        Row: {
          id: string;
          project_id: string | null;
          workspace_id: string;
          user_id: string | null;
          assigned_to: string | null;
          title: string;
          description: string | null;
          status: "todo" | "in_progress" | "done" | "archived";
          priority: "low" | "medium" | "high" | "urgent";
          due_date: string | null;
          completed_at: string | null;
          is_pinned: boolean;
          is_recurring: boolean;
          recurrence_rule: string | null;
          estimated_time: number | null;
          actual_time: number | null;
          color: string | null;
          parent_task_id: string | null;
          position: number;
          template_id: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          project_id?: string | null;
          workspace_id: string;
          user_id?: string | null;
          assigned_to?: string | null;
          title: string;
          description?: string | null;
          status?: "todo" | "in_progress" | "done" | "archived";
          priority?: "low" | "medium" | "high" | "urgent";
          due_date?: string | null;
          is_pinned?: boolean;
          is_recurring?: boolean;
          recurrence_rule?: string | null;
          estimated_time?: number | null;
          actual_time?: number | null;
          color?: string | null;
          parent_task_id?: string | null;
          position?: number;
          template_id?: string | null;
        };
        Update: {
          project_id?: string | null;
          assigned_to?: string | null;
          title?: string;
          description?: string | null;
          status?: "todo" | "in_progress" | "done" | "archived";
          priority?: "low" | "medium" | "high" | "urgent";
          due_date?: string | null;
          completed_at?: string | null;
          is_pinned?: boolean;
          is_recurring?: boolean;
          recurrence_rule?: string | null;
          estimated_time?: number | null;
          actual_time?: number | null;
          color?: string | null;
          parent_task_id?: string | null;
          position?: number;
        };
      };
      subtasks: {
        Row: {
          id: string;
          task_id: string;
          title: string;
          completed: boolean;
          position: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          task_id: string;
          title: string;
          completed?: boolean;
          position?: number;
        };
        Update: {
          title?: string;
          completed?: boolean;
          position?: number;
        };
      };
      tags: {
        Row: {
          id: string;
          workspace_id: string;
          name: string;
          color: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          name: string;
          color?: string;
        };
        Update: {
          name?: string;
          color?: string;
        };
      };
      task_tags: {
        Row: {
          task_id: string;
          tag_id: string;
        };
        Insert: {
          task_id: string;
          tag_id: string;
        };
        Update: never;
      };
      comments: {
        Row: {
          id: string;
          task_id: string;
          user_id: string | null;
          content: string;
          mentions: string[];
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          task_id: string;
          user_id?: string | null;
          content: string;
          mentions?: string[];
        };
        Update: {
          content?: string;
          mentions?: string[];
        };
      };
      attachments: {
        Row: {
          id: string;
          task_id: string;
          user_id: string | null;
          file_url: string;
          file_name: string;
          file_size: number | null;
          file_type: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          task_id: string;
          user_id?: string | null;
          file_url: string;
          file_name: string;
          file_size?: number | null;
          file_type?: string | null;
        };
        Update: never;
      };
      reminders: {
        Row: {
          id: string;
          task_id: string;
          user_id: string;
          remind_at: string;
          sent: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          task_id: string;
          user_id: string;
          remind_at: string;
          sent?: boolean;
        };
        Update: {
          remind_at?: string;
          sent?: boolean;
        };
      };
      activity_logs: {
        Row: {
          id: string;
          workspace_id: string;
          user_id: string | null;
          action: string;
          target_type: string;
          target_id: string | null;
          metadata: Json;
          created_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          user_id?: string | null;
          action: string;
          target_type: string;
          target_id?: string | null;
          metadata?: Json;
        };
        Update: never;
      };
      task_templates: {
        Row: {
          id: string;
          workspace_id: string;
          name: string;
          description: string | null;
          default_priority: string;
          checklist: Json;
          tags: string[];
          created_at: string;
        };
        Insert: {
          id?: string;
          workspace_id: string;
          name: string;
          description?: string | null;
          default_priority?: string;
          checklist?: Json;
          tags?: string[];
        };
        Update: {
          name?: string;
          description?: string | null;
          default_priority?: string;
          checklist?: Json;
          tags?: string[];
        };
      };
    };
    Views: Record<string, never>;
    Functions: {
      get_project_progress: {
        Args: { p_project_id: string };
        Returns: number;
      };
    };
    Enums: Record<string, never>;
  };
}

// Convenience types
export type Profile = Database["public"]["Tables"]["profiles"]["Row"];
export type Workspace = Database["public"]["Tables"]["workspaces"]["Row"];
export type Member = Database["public"]["Tables"]["members"]["Row"];
export type Project = Database["public"]["Tables"]["projects"]["Row"];
export type Task = Database["public"]["Tables"]["tasks"]["Row"];
export type Subtask = Database["public"]["Tables"]["subtasks"]["Row"];
export type Tag = Database["public"]["Tables"]["tags"]["Row"];
export type Comment = Database["public"]["Tables"]["comments"]["Row"];
export type Attachment = Database["public"]["Tables"]["attachments"]["Row"];
export type Reminder = Database["public"]["Tables"]["reminders"]["Row"];
export type ActivityLog = Database["public"]["Tables"]["activity_logs"]["Row"];
export type TaskTemplate = Database["public"]["Tables"]["task_templates"]["Row"];

// Extended types with relations
export type TaskWithRelations = Task & {
  subtasks?: Subtask[];
  tags?: Tag[];
  comments?: Comment[];
  attachments?: Attachment[];
  project?: Project | null;
  assigned_user?: Profile | null;
};

export type ProjectWithRelations = Project & {
  tasks?: Task[];
  progress?: number;
};

export type WorkspaceWithRelations = Workspace & {
  members?: (Member & { profile?: Profile })[];
  projects?: Project[];
};
