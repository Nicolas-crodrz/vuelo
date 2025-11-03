import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "secret_dev";
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "7d";

// Registro deshabilitado
export async function register(req, res) {
  return res.status(403).json({ message: "Registro deshabilitado" });
}

export async function login(req, res) {
  try {
    const { username, password } = req.body;
    if (username !== "JoseManuel" || password !== "Jmmh111170") {
      return res.status(400).json({ message: "Usuario o contraseña inválidos" });
    }
    // Generar token simple (sin usuario en BD)
    const token = jwt.sign({ username }, JWT_SECRET);
    res.json({ ok: true, token });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
}
