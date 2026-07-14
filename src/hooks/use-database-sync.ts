import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { useTaskStore } from "@/stores/task-store";
import { useProjectStore } from "@/stores/project-store";

export function useDatabaseSync() {
  const supabase = createClient();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const user = session.user;
        try {
          // Get or create workspace
          let { data: workspaces } = await (supabase.from("workspaces") as any)
            .select("*")
            .eq("owner_id", user.id);

          let ws = workspaces?.[0];
          if (!ws) {
            const { data: newWs, error: wsError } = await (supabase.from("workspaces") as any)
              .insert({
                owner_id: user.id,
                name: "My Workspace",
                plan: "free",
              })
              .select()
              .single();

            if (wsError) throw wsError;
            ws = newWs;

            if (ws) {
              const { error: memberError } = await (supabase.from("members") as any).insert({
                workspace_id: ws.id,
                user_id: user.id,
                role: "owner",
              });
              if (memberError) throw memberError;
            }
          }

          if (ws) {
            // Set store states
            useTaskStore.setState({ userId: user.id, workspaceId: ws.id });
            useProjectStore.setState({ workspaceId: ws.id });

            // Fetch tasks and projects from DB
            await (useTaskStore.getState() as any).fetchTasks(ws.id);
            await (useProjectStore.getState() as any).fetchProjects(ws.id);
          }
        } catch (err) {
          console.error("Database sync error:", err);
        }
      } else {
        // Reset to initial demo states on logout
        useTaskStore.setState({
          userId: null,
          workspaceId: null,
        });
        useProjectStore.setState({
          workspaceId: null,
        });
      }
    });

    return () => subscription.unsubscribe();
  }, []);
}
