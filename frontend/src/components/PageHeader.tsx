import { motion } from "framer-motion";

type PageHeaderProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="space-y-3"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-coral">
        {eyebrow}
      </p>
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-slate-950 dark:text-white md:text-5xl">
          {title}
        </h1>
        <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300 md:text-base">
          {description}
        </p>
      </div>
    </motion.div>
  );
}
