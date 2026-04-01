import { motion } from "framer-motion";
import { CloudUpload, FolderArchive, Github, Globe2, Sparkles } from "lucide-react";
import { PageHeader } from "../components/PageHeader";

const sourceTypes = [
  { icon: Globe2, label: "Website URL", helper: "Wrap a live site in Electron or Capacitor." },
  { icon: Github, label: "GitHub Repo", helper: "Clone source before build jobs begin." },
  { icon: FolderArchive, label: "ZIP Upload", helper: "Drop prepacked frontend bundles into storage." }
];

export function CreateProjectPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <PageHeader
        eyebrow="New Project"
        title="Ingest URLs, repositories, or archives with a drag-and-build flow."
        description="This screen is designed to map directly to Supabase tables, storage buckets, and build engine dispatch."
      />

      <section className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <form className="glass-panel space-y-5 p-6">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Project name</span>
              <input className="input-field" placeholder="Brand Portal" />
            </label>
            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Source URL</span>
              <input className="input-field" placeholder="https://example.com" />
            </label>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {sourceTypes.map((item) => (
              <button
                key={item.label}
                type="button"
                className="rounded-3xl border border-slate-900/10 bg-white/50 p-5 text-left transition hover:-translate-y-1 hover:border-accent-cyan/40 hover:shadow-neon dark:border-white/10 dark:bg-white/5"
              >
                <item.icon className="mb-4 h-5 w-5 text-accent-coral" />
                <p className="font-display text-lg font-semibold text-slate-950 dark:text-white">
                  {item.label}
                </p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.helper}</p>
              </button>
            ))}
          </div>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Build targets</span>
            <div className="grid gap-3 md:grid-cols-3">
              {["Windows/macOS/Linux", "Android APK", "Both targets"].map((target) => (
                <button key={target} type="button" className="secondary-button justify-center">
                  {target}
                </button>
              ))}
            </div>
          </label>

          <div className="rounded-[2rem] border border-dashed border-accent-cyan/30 bg-accent-cyan/5 p-8 text-center">
            <CloudUpload className="mx-auto mb-4 h-8 w-8 text-accent-cyan" />
            <p className="font-display text-xl font-semibold text-slate-950 dark:text-white">
              Drag and drop a ZIP bundle
            </p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              This area maps to Supabase Storage uploads for `apps/` and `icons/`.
            </p>
          </div>

          <button type="button" className="primary-button">
            Queue build job
          </button>
        </form>

        <div className="space-y-4">
          <div className="glass-panel p-6">
            <div className="mb-4 inline-flex rounded-full bg-accent-gold/15 p-2 text-accent-gold">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
              AI-assisted metadata
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Suggest app names, descriptions, and optimization notes before builds are dispatched.
            </p>
            <div className="mt-5 space-y-3">
              {[
                "App name: Brand Portal Go",
                "Description: Turn your customer hub into a polished desktop shell.",
                "Optimization: Add a mobile-first nav breakpoint before APK export."
              ].map((tip) => (
                <div
                  key={tip}
                  className="rounded-2xl border border-slate-900/10 bg-white/50 px-4 py-3 text-sm text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tip}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel p-6">
            <h3 className="font-display text-2xl font-semibold text-slate-950 dark:text-white">
              Pipeline stages
            </h3>
            <div className="mt-5 space-y-4 text-sm text-slate-600 dark:text-slate-300">
              {[
                "1. Save project metadata in Supabase",
                "2. Store uploads and icons in buckets",
                "3. Create pending build records",
                "4. Dispatch Node.js build worker",
                "5. Stream status back through Realtime"
              ].map((item) => (
                <p key={item} className="rounded-2xl bg-white/50 px-4 py-3 dark:bg-white/5">
                  {item}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
