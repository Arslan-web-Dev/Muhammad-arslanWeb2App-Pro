import { type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import { Boxes, Download, LayoutDashboard, Logs, PlusCircle, Settings } from "lucide-react";
import { ParticleField } from "../components/ParticleField";
import { ThemeToggle } from "../components/ThemeToggle";
import { supabase } from "../lib/supabaseClient";

type AppShellProps = {
  children: ReactNode;
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

const navigation = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/create", label: "Create Project", icon: PlusCircle },
  { to: "/logs", label: "Build Logs", icon: Logs },
  { to: "/downloads", label: "Downloads", icon: Download },
  { to: "/settings", label: "Settings", icon: Settings }
];

export function AppShell({ children, theme, setTheme }: AppShellProps) {
  const location = useLocation();

  return (
    <div className="relative min-h-screen overflow-hidden bg-mesh-light text-slate-900 transition-colors duration-500 dark:bg-mesh-dark dark:text-white">
      <ParticleField />
      <div className="mx-auto flex min-h-screen max-w-7xl gap-6 px-4 py-5 md:px-8">
        <aside className="glass-panel hidden w-72 flex-col justify-between p-5 lg:flex">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-gradient-to-br from-accent-coral to-accent-cyan p-3 text-slate-950">
                <Boxes className="h-6 w-6" />
              </div>
              <div>
                <p className="font-display text-xl font-bold">Web2App Pro</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Supabase build control room</p>
              </div>
            </div>
            <nav className="space-y-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const active = location.pathname === item.to;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition ${
                      active
                        ? "bg-slate-950 text-white shadow-neon dark:bg-white dark:text-slate-950"
                        : "text-slate-700 hover:bg-white/70 dark:text-slate-300 dark:hover:bg-white/10"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {item.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="space-y-3">
            <ThemeToggle theme={theme} setTheme={setTheme} />
            <button
              type="button"
              onClick={() => {
                if (supabase) {
                  void supabase.auth.signOut();
                }
              }}
              className="w-full rounded-2xl border border-slate-900/10 px-4 py-3 text-sm font-semibold transition hover:bg-slate-950 hover:text-white dark:border-white/10 dark:hover:bg-white dark:hover:text-slate-950"
            >
              Sign out
            </button>
          </div>
        </aside>

        <main className="flex-1 space-y-6 py-2">
          <div className="glass-panel flex flex-col gap-4 p-4 lg:hidden">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="font-display text-xl font-bold">Web2App Pro</p>
                <p className="text-xs text-slate-600 dark:text-slate-400">Mobile control room</p>
              </div>
              <ThemeToggle theme={theme} setTheme={setTheme} />
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {navigation.map((item) => {
                const active = location.pathname === item.to;

                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
                      active
                        ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                        : "bg-white/70 text-slate-700 dark:bg-white/10 dark:text-slate-200"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>

          {children}
        </main>
      </div>
    </div>
  );
}
