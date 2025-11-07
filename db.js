// db.js — инициализация БД и простые функции
import Database from "better-sqlite3";
const db = new Database("data.db");

// таблица
db.exec(`
  CREATE TABLE IF NOT EXISTS todos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// репозиторий
export const repo = {
  list() {
    return db.prepare("SELECT * FROM todos ORDER BY id DESC").all();
  },
  get(id) {
    return db.prepare("SELECT * FROM todos WHERE id = ?").get(id);
  },
  create(title) {
    const info = db.prepare("INSERT INTO todos (title) VALUES (?)").run(title);
    return this.get(info.lastInsertRowid);
  },
  update(id, { title, done }) {
    const cur = this.get(id);
    if (!cur) return null;
    const t = title ?? cur.title;
    const d = typeof done === "number" ? done : cur.done;
    db.prepare("UPDATE todos SET title = ?, done = ? WHERE id = ?").run(t, d, id);
    return this.get(id);
  },
  remove(id) {
    return db.prepare("DELETE FROM todos WHERE id = ?").run(id).changes > 0;
  }
};
