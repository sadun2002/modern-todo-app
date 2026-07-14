"use client";

import { useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Task } from "@/types/database";

type RealtimeCallback = (payload: {
  eventType: "INSERT" | "UPDATE" | "DELETE";
  new: Task;
  old: Task;
}) => void;

export function useRealtime(
  table: string,
  workspaceId: string | null,
  callback: RealtimeCallback
) {
  const supabase = createClient();

  useEffect(() => {
    if (!workspaceId) return;

    const channel = supabase
      .channel(`${table}-${workspaceId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: table,
          filter: `workspace_id=eq.${workspaceId}`,
        },
        (payload) => {
          callback({
            eventType: payload.eventType as "INSERT" | "UPDATE" | "DELETE",
            new: payload.new as Task,
            old: payload.old as Task,
          });
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [table, workspaceId, callback]);
}
