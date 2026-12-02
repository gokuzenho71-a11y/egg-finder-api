const express = require("express");
const app = express();

app.use(express.json());

let servers = {};

app.get("/", (req, res) => {
  res.json({ ok: true, service: "egg-finder-api" });
});

app.get("/feed", (req, res) => {
  const now = Date.now();
  const active = Object.values(servers).filter((item) => now - item.updatedAt < 120000);
  res.json({ servers: active });
});

app.post("/report", (req, res) => {
  const { jobId, placeId, eggs, players, maxPlayers } = req.body || {};
  if (!jobId) {
    return res.status(400).json({ error: "jobId is required" });
  }
  servers[jobId] = {
    jobId: String(jobId),
    placeId: Number(placeId) || 0,
    eggs: Array.isArray(eggs) ? eggs : [],
    players: Number(players) || 0,
    maxPlayers: Number(maxPlayers) || 0,
    updatedAt: Date.now()
  };
  res.json({ ok: true });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
