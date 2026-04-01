import { motion } from "framer-motion";
import { BellRing, KeyRound, UserRoundCog } from "lucide-react";
import { PageHeader } from "../components/PageHeader";

const settingsSections = [
  {
    icon: UserRoundCog,
    title: "Profile",
    copy: "Store user metadata, avatar references, and organization context in Supabase."
  },
  {
    icon: KeyRound,
    title: "Build credentials",
    copy: "Keep signing keys and provider secrets in secure server-side environment variables."
  },
  {
    icon: BellRing,
    title: "Notifications",
    copy: "Drive product updates off Realtime channels, cron jobs, or edge functions."
  }
];

export function SettingsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <PageHeader
        eyebrow="Settings"
        title="Tune auth, profile data, and build preferences without leaving the app."
        description="This area is ready for user settings persisted in Supabase and enhanced with edge functions when you need them."
      />

      <section className="grid gap-4 md:grid-cols-3">
        {settingsSections.map((section) => (
          <div key={section.title} className="glass-panel p-6">
            <section.icon className="mb-4 h-5 w-5 text-accent-coral" />
            <h2 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
              {section.title}
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{section.copy}</p>
          </div>
        ))}
      </section>
    </motion.div>
  );
}
