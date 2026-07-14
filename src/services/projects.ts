import { createClient } from "@/lib/supabase/client";
import type { ProjectFormData } from "@/lib/validations";

const supabase = createClient();

export const projectService = {
  async getAll(workspaceId: string) {
    const { data, error } = await (supabase as any)
      .from("projects")
      .select("*")
      .eq("workspace_id", workspaceId)
      .order("position", { ascending: true });
    return { data, error };
  },

  async getById(id: string) {
    const { data, error } = await (supabase as any)
      .from("projects")
      .select("*, tasks(*, subtasks(*))")
      .eq("id", id)
      .single();
    return { data, error };
  },

  async create(workspaceId: string, project: ProjectFormData) {
    const { data, error } = await (supabase as any)
      .from("projects")
      .insert({ workspace_id: workspaceId, ...project })
      .select()
      .single();
    return { data, error };
  },

  async update(id: string, updates: Partial<ProjectFormData>) {
    const { data, error } = await (supabase as any)
      .from("projects")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    return { data, error };
  },

  async delete(id: string) {
    const { error } = await (supabase as any).from("projects").delete().eq("id", id);
    return { error };
  },

  async getProgress(id: string) {
    const { data, error } = await (supabase as any).rpc("get_project_progress", {
      p_project_id: id,
    });
    return { data, error };
  },
};
