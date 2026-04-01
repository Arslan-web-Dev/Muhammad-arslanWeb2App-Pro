import { motion } from "framer-motion";
import { TerminalSquare } from "lucide-react";

type BuildLogPanelProps = {
  messages: Array<{ id: string; message: string }>;
};

export function BuildLogPanel({ messages }: BuildLogPanelProps) {
  return (
    <div className="glass-panel overflow-hidden">
      <div className="flex items-center gap-3 border-b border-slate-900/10 px-5 py-4 dark:border-white/10">
        <div className="rounded-full bg-accent-cyan/15 p-2 text-accent-cyan">
          <TerminalSquare className="h-4 w-4" />
        </div>
        <div>
          <p className="font-semibold text-slate-950 dark:text-white">Realtime Build Logs</p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Supabase Realtime stream for worker updates
          </p>
        </div>
      </div>
      <div className="space-y-3 p-5 font-mono text-sm">
        {messages.map((entry, index) => (
          <motion.p
            key={entry.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.03 }}
            className="rounded-xl border border-slate-900/10 bg-white/50 px-4 py-3 text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
          >
            {entry.message}
          </motion.p>
        ))}
      </div>
    </div>
  );
}
