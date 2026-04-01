import { motion } from "framer-motion";

type MetricCardProps = {
  label: string;
  value: string;
  accent: string;
};

export function MetricCard({ label, value, accent }: MetricCardProps) {
  return (
    <motion.div whileHover={{ y: -6 }} className="glass-panel relative overflow-hidden p-6">
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-40`} />
      <div className="relative space-y-4">
        <p className="text-sm text-slate-700 dark:text-slate-300">{label}</p>
        <p className="font-display text-4xl font-bold text-slate-950 dark:text-white">{value}</p>
      </div>
    </motion.div>
  );
}
