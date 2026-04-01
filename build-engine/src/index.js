import "dotenv/config";
import cors from "cors";
import express from "express";
import { buildsRouter } from "./routes/builds.js";

const app = express();
const port = Number(process.env.PORT || 4000);

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    ok: true,
    service: "web2app-pro-build-engine",
    timestamp: new Date().toISOString()
  });
});

app.use("/builds", buildsRouter);

app.listen(port, () => {
  console.log(`Build engine listening on http://localhost:${port}`);
});
