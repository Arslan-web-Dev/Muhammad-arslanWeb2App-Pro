import { supabaseAdmin } from "../services/supabaseAdmin.js";

const stages = [
  { status: "building", logs: "Spawning isolated Docker worker" },
  { status: "building", logs: "Packaging Electron wrapper" },
  { status: "building", logs: "Generating Capacitor Android shell" },
  { status: "success", logs: "Artifacts uploaded to Supabase Storage" }
];

export async function runBuildWorkflow(build) {
  let fullLogs = build.logs;

  for (const stage of stages) {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    fullLogs = `${fullLogs}\n${stage.logs}`;

    if (!supabaseAdmin) {
      build.status = stage.status;
      build.logs = fullLogs;
      continue;
    }

    await supabaseAdmin
      .from("builds")
      .update({
        status: stage.status,
        logs: fullLogs
      })
      .eq("id", build.id);
  }
}
