import { useState } from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { ArrowRight, Github, Globe2 } from "lucide-react";
import { ParticleField } from "../components/ParticleField";
import { ThemeToggle } from "../components/ThemeToggle";
import pulseOrb from "../animations/pulseOrb";
import { hasSupabaseEnv, supabase } from "../lib/supabaseClient";

type AuthPageProps = {
  theme: "light" | "dark";
  setTheme: (theme: "light" | "dark") => void;
};

export function AuthPage({ theme, setTheme }: AuthPageProps) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleAuth = async () => {
    if (!supabase) {
      setStatus("Supabase environment variables are missing.");
      return;
    }

    if (mode === "signup") {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { name }
        }
      });
      setStatus(error?.message ?? "Check your inbox to verify the new account.");
      return;
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setStatus(error?.message ?? "Welcome back.");
  };

  const handleGoogleAuth = async () => {
    if (!supabase) {
      setStatus("Supabase environment variables are missing.");
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: "google"
    });
    setStatus(error?.message ?? "Redirecting to Google...");
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-mesh-light transition-colors duration-500 dark:bg-mesh-dark">
      <ParticleField />
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col gap-8 px-4 py-6 md:px-8 lg:flex-row lg:items-center">
        <div className="flex justify-end lg:hidden">
          <ThemeToggle theme={theme} setTheme={setTheme} />
        </div>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 space-y-8"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/70 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-slate-700 dark:border-white/10 dark:bg-white/10 dark:text-slate-200">
            Build once. Ship everywhere.
          </div>
          <div className="space-y-5">
            <h1 className="max-w-2xl font-display text-5xl font-bold leading-tight text-slate-950 dark:text-white md:text-7xl">
              Animated web-to-app delivery powered by Supabase.
            </h1>
            <p className="max-w-xl text-base text-slate-700 dark:text-slate-300 md:text-lg">
              Convert URLs, GitHub repos, or ZIP uploads into desktop installers and Android APKs with realtime logs, storage, and auth baked in.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: Globe2, title: "URL to app", copy: "Instant Electron and Capacitor wrappers." },
              { icon: Github, title: "GitHub import", copy: "Point builds at a repository with one click." },
              { icon: ArrowRight, title: "Realtime feedback", copy: "Watch builds update live through Supabase." }
            ].map((item) => (
              <div key={item.title} className="glass-panel p-5">
                <item.icon className="mb-4 h-5 w-5 text-accent-coral" />
                <p className="font-display text-lg font-semibold text-slate-950 dark:text-white">{item.title}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.copy}</p>
              </div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, x: 24 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-panel relative w-full max-w-xl overflow-hidden p-8"
        >
          <div className="absolute right-0 top-0 hidden h-52 w-52 opacity-60 md:block">
            <Lottie animationData={pulseOrb} loop />
          </div>
          <div className="mb-8 flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-accent-coral">
                {mode === "login" ? "Welcome back" : "Create account"}
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold text-slate-950 dark:text-white">
                {mode === "login" ? "Access the control room" : "Launch your workspace"}
              </h2>
            </div>
            <div className="hidden lg:block">
              <ThemeToggle theme={theme} setTheme={setTheme} />
            </div>
          </div>

          <div className="space-y-4">
            {mode === "signup" && (
              <label className="block space-y-2">
                <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</span>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="input-field"
                  placeholder="Alex Carter"
                />
              </label>
            )}

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</span>
              <input
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="input-field"
                placeholder="you@company.com"
              />
            </label>

            <label className="block space-y-2">
              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Password</span>
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="input-field"
                placeholder="••••••••"
              />
            </label>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={handleAuth}
              disabled={!hasSupabaseEnv}
              className="primary-button w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {mode === "login" ? "Sign in" : "Create account"}
            </button>
            <button
              type="button"
              onClick={handleGoogleAuth}
              disabled={!hasSupabaseEnv}
              className="secondary-button w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              Continue with Google
            </button>
          </div>

          {status && (
            <p className="mt-4 rounded-2xl border border-accent-cyan/20 bg-accent-cyan/10 px-4 py-3 text-sm text-slate-700 dark:text-slate-200">
              {status}
            </p>
          )}

          <button
            type="button"
            onClick={() => setMode(mode === "login" ? "signup" : "login")}
            className="mt-6 text-sm font-semibold text-slate-700 transition hover:text-accent-coral dark:text-slate-200"
          >
            {mode === "login" ? "Need an account? Sign up" : "Already have an account? Log in"}
          </button>
        </motion.section>
      </div>
    </div>
  );
}
