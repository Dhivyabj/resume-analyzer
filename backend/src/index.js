import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import * as pool from "./db/pool.js"; // adjust path to your db connection

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Root test
app.get("/", (req, res) => {
  res.send(" Resume Analyzer Backend is running!");
});

// DB test
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json({ time: result.rows[0] });
  } catch (err) {
    console.error(err);
    res.status(500).send(" DB connection failed");
  }
});

app.listen(PORT, () => {
  console.log(` Server running on port ${PORT}`);
});
