// app.js — REST API
import express from "express";
import { repo } from "./db.js";

const app = express();
app.use(express.json());

// health
app.get("/health", (req, res) => res.json({ ok: true }));

// CRUD
app.get("/api/todos", (req, res) => {
  res.json(repo.list());
});

app.get("/api/todos/:id", (req, res) => {
  const row = repo.get(Number(req.params.id));
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
});

app.post("/api/todos", (req, res) => {
  const { title } = req.body || {};
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "title (string) required" });
  }
  res.status(201).json(repo.create(title));
});

app.put("/api/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, done } = req.body || {};
  const normalizedDone =
    typeof done === "boolean" ? (done ? 1 : 0) :
    typeof done === "number" ? (done ? 1 : 0) : undefined;

  const row = repo.update(id, { title, done: normalizedDone });
  if (!row) return res.status(404).json({ error: "Not found" });
  res.json(row);
});

app.delete("/api/todos/:id", (req, res) => {
  const ok = repo.remove(Number(req.params.id));
  if (!ok) return res.status(404).json({ error: "Not found" });
  res.status(204).end();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`http://localhost:${PORT}`));
