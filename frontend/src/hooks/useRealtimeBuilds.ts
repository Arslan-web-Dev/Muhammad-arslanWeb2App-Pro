import { useEffect, useState } from "react";
import { buildLogFeed } from "../lib/demoData";
import { supabase } from "../lib/supabaseClient";

type BuildMessage = {
  id: string;
  message: string;
};

export function useRealtimeBuilds(buildId = "demo-build") {
  const [messages, setMessages] = useState<BuildMessage[]>(
    buildLogFeed.map((message, index) => ({ id: `seed-${index}`, message }))
  );

  useEffect(() => {
    if (!supabase) {
      return;
    }

    const client = supabase;
    const channel = supabase
      .channel(`build-logs:${buildId}`)
      .on(
        "postgres_changes",
        {
          event: "UPDATE",
          schema: "public",
          table: "builds",
          filter: `id=eq.${buildId}`
        },
        (payload) => {
          const nextLog = String(payload.new.logs ?? "").trim();
          if (!nextLog) {
            return;
          }

          setMessages((current) => [
            ...current,
            { id: `${Date.now()}`, message: nextLog.split("\n").at(-1) ?? nextLog }
          ]);
        }
      )
      .subscribe();

    return () => {
      void client.removeChannel(channel);
    };
  }, [buildId]);

  return messages;
}
