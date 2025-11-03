import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";
import authRoutes from "./routes/auth.js";
import vueloRoutes from "./routes/vuelos.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;

// Rutas
app.use("/api/auth", authRoutes);
app.use("/api/vuelos", vueloRoutes);

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../personal_asignado_app.html"));
});

async function start() {
  try {
    const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/vuelos_db";
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Conectado a MongoDB");
    app.listen(PORT, () => console.log(`Servidor escuchando en puerto ${PORT}`));
  } catch (err) {
    console.error("Error al iniciar servidor:", err.message);
    process.exit(1);
  }
}

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servir frontend estatico desde la raíz del proyecto
app.use("/", express.static(path.join(__dirname, "../")));

// Si no es API, servir index (SPA fallback)
app.get("*", (req, res) => {
  if (req.path.startsWith("/api/")) return res.status(404).json({ message: "Not found" });
  res.sendFile(path.join(__dirname, "../personal_asignado_app.html"));
});

start();
