import express from "express";
import { createServer as createViteServer } from "vite";
import Database from "better-sqlite3";
import path from "path";

const db = new Database("primegate.db");

// Initialize database
db.exec(`
  CREATE TABLE IF NOT EXISTS referrals (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    fullName TEXT,
    fatherName TEXT,
    age INTEGER,
    city TEXT,
    activeNumber TEXT,
    email TEXT,
    referralCode TEXT UNIQUE,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API routes
  app.post("/api/referrals", (req, res) => {
    const { fullName, fatherName, age, city, activeNumber, email } = req.body;
    
    // Generate a simple unique code
    const referralCode = "PG-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    try {
      const stmt = db.prepare(`
        INSERT INTO referrals (fullName, fatherName, age, city, activeNumber, email, referralCode)
        VALUES (?, ?, ?, ?, ?, ?, ?)
      `);
      stmt.run(fullName, fatherName, age, city, activeNumber, email, referralCode);
      
      res.json({ success: true, referralCode });
    } catch (error) {
      console.error("Database error:", error);
      res.status(500).json({ success: false, error: "Failed to save referral data" });
    }
  });

  app.get("/api/referrals/export", (req, res) => {
    const rows = db.prepare("SELECT * FROM referrals ORDER BY createdAt DESC").all();
    if (rows.length === 0) {
      return res.status(404).send("No data to export");
    }

    const headers = Object.keys(rows[0]).join(",");
    const csv = [
      headers,
      ...rows.map(row => Object.values(row).map(val => `"${val}"`).join(","))
    ].join("\n");

    res.setHeader("Content-Type", "text/csv");
    res.setHeader("Content-Disposition", "attachment; filename=referrals.csv");
    res.status(200).send(csv);
  });

  app.get("/api/referrals", (req, res) => {
    const rows = db.prepare("SELECT * FROM referrals ORDER BY createdAt DESC").all();
    res.json(rows);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(process.cwd(), "dist")));
    app.get("*", (req, res) => {
      res.sendFile(path.join(process.cwd(), "dist", "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
