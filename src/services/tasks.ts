import { createClient } from "@/lib/supabase/client";
import type { Task } from "@/types/database";
import type { TaskFormData } from "@/lib/validations";

const supabase = createClient();

export const taskService = {
  async getAll(workspaceId: string) {
    const { data, error } = await (supabase as any)
      .from("tasks")
      .select("*, subtasks(*), tags:task_tags(tag:tags(*))")
      .eq("workspace_id", workspaceId)
      .order("position", { ascending: true });
    return { data, error };
  },

  async getById(id: string) {
    const { data, error } = await (supabase as any)
      .from("tasks")
      .select("*, subtasks(*), tags:task_tags(tag:tags(*)), comments(*, user:profiles(*)), attachments(*)")
      .eq("id", id)
      .single();
    return { data, error };
  },

  async getByProject(projectId: string) {
    const { data, error } = await (supabase as any)
      .from("tasks")
      .select("*, subtasks(*)")
      .eq("project_id", projectId)
      .order("position", { ascending: true });
    return { data, error };
  },

  async getTodayTasks(workspaceId: string) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const { data, error } = await (supabase as any)
      .from("tasks")
      .select("*, subtasks(*)")
      .eq("workspace_id", workspaceId)
      .gte("due_date", today.toISOString())
      .lt("due_date", tomorrow.toISOString())
      .neq("status", "archived")
      .order("priority", { ascending: false });
    return { data, error };
  },

  async create(workspaceId: string, userId: string, task: TaskFormData) {
    const { data, error } = await (supabase as any)
      .from("tasks")
      .insert({
        workspace_id: workspaceId,
        user_id: userId,
        ...task,
      })
      .select()
      .single();
    return { data, error };
  },

  async update(id: string, updates: Partial<Task>) {
    const { data, error } = await (supabase as any)
      .from("tasks")
      .update(updates)
      .eq("id", id)
      .select()
      .single();
    return { data, error };
  },

  async toggleComplete(id: string, currentStatus: string) {
    const newStatus = currentStatus === "done" ? "todo" : "done";
    const { data, error } = await (supabase as any)
      .from("tasks")
      .update({
        status: newStatus,
        completed_at: newStatus === "done" ? new Date().toISOString() : null,
      })
      .eq("id", id)
      .select()
      .single();
    return { data, error };
  },

  async delete(id: string) {
    const { error } = await (supabase as any).from("tasks").delete().eq("id", id);
    return { error };
  },

  async archive(id: string) {
    return this.update(id, { status: "archived" });
  },

  async pin(id: string, isPinned: boolean) {
    return this.update(id, { is_pinned: !isPinned });
  },

  async reorder(tasks: { id: string; position: number }[]) {
    const promises = tasks.map((task) =>
      (supabase as any).from("tasks").update({ position: task.position }).eq("id", task.id)
    );
    await Promise.all(promises);
  },

  async search(workspaceId: string, query: string) {
    const { data, error } = await (supabase as any)
      .from("tasks")
      .select("*")
      .eq("workspace_id", workspaceId)
      .or(`title.ilike.%${query}%,description.ilike.%${query}%`)
      .limit(20);
    return { data, error };
  },
};
