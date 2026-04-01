import { useEffect } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { PlayCircle } from "lucide-react";
import { BuildLogPanel } from "../components/BuildLogPanel";
import { PageHeader } from "../components/PageHeader";
import { useRealtimeBuilds } from "../hooks/useRealtimeBuilds";

export function BuildLogsPage() {
  const messages = useRealtimeBuilds();

  useEffect(() => {
    if (messages.some((message) => message.message.includes("Uploading build output"))) {
      confetti({ particleCount: 90, spread: 70, origin: { y: 0.6 } });
    }
  }, [messages]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <PageHeader
        eyebrow="Realtime Logs"
        title="Watch build workers publish status updates as they happen."
        description="Supabase Realtime fans log events out to the dashboard so customers do not need to refresh while builds run."
      />

      <section className="grid gap-4 xl:grid-cols-[1.2fr_0.8fr]">
        <BuildLogPanel messages={messages} />

        <div className="glass-panel space-y-5 p-6">
          <div className="inline-flex rounded-full bg-accent-coral/15 p-2 text-accent-coral">
            <PlayCircle className="h-5 w-5" />
          </div>
          <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
            Build job overview
          </h2>
          <div className="space-y-4">
            {[
              ["Current stage", "Artifact upload"],
              ["Platform", "Android APK"],
              ["Worker", "docker-worker-03"],
              ["Retry policy", "2 automatic retries"]
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-center justify-between rounded-2xl border border-slate-900/10 bg-white/50 px-4 py-3 text-sm dark:border-white/10 dark:bg-white/5"
              >
                <span className="text-slate-600 dark:text-slate-300">{label}</span>
                <span className="font-semibold text-slate-950 dark:text-white">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
}
