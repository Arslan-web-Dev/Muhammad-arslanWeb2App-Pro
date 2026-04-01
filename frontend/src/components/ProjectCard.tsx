import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, LoaderCircle, TimerReset } from "lucide-react";

type ProjectCardProps = {
  name: string;
  source: string;
  status: string;
  progress: number;
  buildType: string;
};

const iconMap = {
  success: CheckCircle2,
  building: LoaderCircle,
  pending: TimerReset
};

export function ProjectCard({ name, source, status, progress, buildType }: ProjectCardProps) {
  const StatusIcon = iconMap[status as keyof typeof iconMap] ?? TimerReset;

  return (
    <motion.div
      whileHover={{ scale: 1.01, y: -4 }}
      className="glass-panel group flex h-full flex-col gap-5 p-6"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="font-display text-xl font-semibold text-slate-950 dark:text-white">
            {name}
          </p>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{source}</p>
        </div>
        <div className="rounded-full border border-white/20 bg-white/10 p-2 text-accent-cyan shadow-neon">
          <StatusIcon className={`h-4 w-4 ${status === "building" ? "animate-spin" : ""}`} />
        </div>
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-slate-600 dark:text-slate-300">{buildType}</span>
          <span className="text-slate-950 dark:text-white">{progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-300/30 dark:bg-white/10">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-coral via-accent-gold to-accent-cyan transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <button className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900 transition group-hover:text-accent-coral dark:text-white">
        Open details
        <ArrowRight className="h-4 w-4" />
      </button>
    </motion.div>
  );
}
