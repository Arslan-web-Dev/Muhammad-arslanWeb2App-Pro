import { Router } from "express";
import { enqueueBuild, listBuilds } from "../services/buildQueue.js";

export const buildsRouter = Router();

buildsRouter.get("/", async (_req, res) => {
  const builds = await listBuilds();
  res.json({ builds });
});

buildsRouter.post("/", async (req, res) => {
  const build = await enqueueBuild(req.body);
  res.status(202).json({
    message: "Build queued successfully.",
    build
  });
});
