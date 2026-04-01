import { motion } from "framer-motion";
import { MetricCard } from "../components/MetricCard";
import { PageHeader } from "../components/PageHeader";
import { ProjectCard } from "../components/ProjectCard";
import { dashboardStats, recentProjects } from "../lib/demoData";

export function DashboardPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <PageHeader
        eyebrow="Mission Control"
        title="Ship desktop installers and APKs from one animated dashboard."
        description="Monitor build velocity, inspect realtime worker progress, and launch new projects without leaving the same control room."
      />

      <section className="grid gap-4 md:grid-cols-3">
        {dashboardStats.map((stat) => (
          <MetricCard key={stat.label} {...stat} />
        ))}
      </section>

      <section className="space-y-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
            Active projects
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Three-card layout with build status at a glance.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {recentProjects.map((project) => (
            <ProjectCard key={project.id} {...project} />
          ))}
        </div>
      </section>
    </motion.div>
  );
}
