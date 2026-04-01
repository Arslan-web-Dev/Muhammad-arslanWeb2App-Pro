export const dashboardStats = [
  { label: "Apps Built", value: "128", accent: "from-accent-coral/70 to-accent-gold/50" },
  { label: "Realtime Workers", value: "16", accent: "from-accent-cyan/70 to-white/30" },
  { label: "Success Rate", value: "98.7%", accent: "from-accent-lime/70 to-accent-cyan/40" }
];

export const recentProjects = [
  {
    id: "proj-1",
    name: "Marketing Hub",
    source: "https://marketing.example.com",
    status: "building",
    progress: 74,
    buildType: "Desktop"
  },
  {
    id: "proj-2",
    name: "Storefront PWA",
    source: "https://shop.example.com",
    status: "success",
    progress: 100,
    buildType: "APK"
  },
  {
    id: "proj-3",
    name: "Docs Portal",
    source: "github.com/example/docs-portal",
    status: "pending",
    progress: 18,
    buildType: "Desktop + APK"
  }
];

export const buildLogFeed = [
  "[14:02:10] Pulling repository metadata",
  "[14:02:14] Resolving app icon and manifest",
  "[14:02:29] Booting Android build worker",
  "[14:03:02] Generating signed release artifact",
  "[14:03:10] Uploading build output to Supabase Storage"
];
