import express from "express";
import cors from "cors";
import { existsSync, readFileSync, writeFileSync } from "node:fs";

const FILE = "complaints.json";
const load = () => existsSync(FILE) ? JSON.parse(readFileSync(FILE, "utf8")) : null;
const save = (list) => writeFileSync(FILE, JSON.stringify(list, null, 2));

const app = express();
app.use(cors({ origin: /^http:\/\/localhost:\d+$/ }));
app.use(express.json({ limit: "5mb" }));

app.get("/api/complaints", (req, res) => res.json(load()));
app.put("/api/complaints", (req, res) => { save(req.body); res.sendStatus(204); });
app.post("/api/complaints", (req, res) => {
  save([req.body, ...(load() ?? [])]);
  res.sendStatus(201);
});
app.patch("/api/complaints/:id", (req, res) => {
  save((load() ?? []).map((c) => c.id === req.params.id ? { ...c, ...req.body } : c));
  res.sendStatus(204);
});

app.listen(5000, () => console.log("API on http://localhost:5000"));