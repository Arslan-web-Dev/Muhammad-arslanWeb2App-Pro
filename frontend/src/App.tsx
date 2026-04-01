import { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useAuth } from "./hooks/useAuth";
import { AppShell } from "./layouts/AppShell";
import { AuthPage } from "./pages/AuthPage";
import { BuildLogsPage } from "./pages/BuildLogsPage";
import { CreateProjectPage } from "./pages/CreateProjectPage";
import { DashboardPage } from "./pages/DashboardPage";
import { DownloadsPage } from "./pages/DownloadsPage";
import { SettingsPage } from "./pages/SettingsPage";
import { hasSupabaseEnv } from "./lib/supabaseClient";

export default function App() {
  const location = useLocation();
  const { session, loading } = useAuth();
  const [theme, setTheme] = useState<"light" | "dark">("dark");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-mesh-dark text-white">
        <div className="glass-panel flex items-center gap-3 px-6 py-4 text-sm">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-accent-cyan" />
          Syncing Supabase session...
        </div>
      </div>
    );
  }

  if (!hasSupabaseEnv) {
    return (
      <AppShell theme={theme} setTheme={setTheme}>
        <div className="glass-panel mx-auto max-w-3xl space-y-4 p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-coral">
            Vercel setup required
          </p>
          <h1 className="font-display text-4xl font-bold text-slate-950 dark:text-white">
            Add Supabase environment variables to activate the app.
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel project settings, then redeploy.
          </p>
        </div>
      </AppShell>
    );
  }

  if (!session) {
    return <AuthPage theme={theme} setTheme={setTheme} />;
  }

  return (
    <AppShell theme={theme} setTheme={setTheme}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/create" element={<CreateProjectPage />} />
          <Route path="/logs" element={<BuildLogsPage />} />
          <Route path="/downloads" element={<DownloadsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AnimatePresence>
    </AppShell>
  );
}
