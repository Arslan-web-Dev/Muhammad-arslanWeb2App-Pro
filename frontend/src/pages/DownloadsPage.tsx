import { motion } from "framer-motion";
import { DownloadCloud, PackageCheck } from "lucide-react";
import { PageHeader } from "../components/PageHeader";

const assets = [
  { name: "marketing-hub-installer.exe", channel: "Desktop", size: "88 MB" },
  { name: "storefront-mobile-release.apk", channel: "APK", size: "42 MB" },
  { name: "docs-portal-macos.dmg", channel: "Desktop", size: "95 MB" }
];

export function DownloadsPage() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8"
    >
      <PageHeader
        eyebrow="Artifacts"
        title="Deliver finished installers from Supabase Storage buckets."
        description="Successful build records can point directly at signed URLs or public storage paths depending on your deployment model."
      />

      <section className="glass-panel p-6">
        <div className="grid gap-4">
          {assets.map((asset) => (
            <div
              key={asset.name}
              className="flex flex-col gap-4 rounded-[1.75rem] border border-slate-900/10 bg-white/50 p-5 dark:border-white/10 dark:bg-white/5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <div className="rounded-2xl bg-accent-lime/15 p-3 text-accent-lime">
                  <PackageCheck className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-semibold text-slate-950 dark:text-white">{asset.name}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    {asset.channel} export • {asset.size}
                  </p>
                </div>
              </div>
              <button type="button" className="secondary-button">
                <DownloadCloud className="h-4 w-4" />
                Download
              </button>
            </div>
          ))}
        </div>
      </section>
    </motion.div>
  );
}
