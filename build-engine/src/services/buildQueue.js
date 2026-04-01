import { randomUUID } from "node:crypto";
import { runBuildWorkflow } from "../workers/runBuildWorkflow.js";
import { supabaseAdmin } from "./supabaseAdmin.js";

const inMemoryBuilds = [
  {
    id: "demo-build",
    project_id: "proj-1",
    type: "APK",
    status: "building",
    logs: "Worker booted",
    download_url: null
  }
];

export async function listBuilds() {
  if (!supabaseAdmin) {
    return inMemoryBuilds;
  }

  const { data, error } = await supabaseAdmin
    .from("builds")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    throw error;
  }

  return data;
}

export async function enqueueBuild(payload) {
  const build = {
    id: randomUUID(),
    project_id: payload.project_id ?? "unknown-project",
    type: payload.type ?? "Desktop",
    status: "pending",
    logs: "Queued build request",
    download_url: null
  };

  if (!supabaseAdmin) {
    inMemoryBuilds.unshift(build);
    await runBuildWorkflow(build);
    return build;
  }

  const { data, error } = await supabaseAdmin.from("builds").insert(build).select().single();

  if (error) {
    throw error;
  }

  void runBuildWorkflow(data);
  return data;
}
