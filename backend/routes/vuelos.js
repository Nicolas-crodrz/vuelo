import express from "express";
import { listVuelos, getVuelo, createVuelo, updateVuelo, deleteVuelo } from "../controllers/vueloController.js";
import jwt from "jsonwebtoken";

const router = express.Router();

router.get("/", listVuelos); // lista todos los vuelos (incluye histórico según fecha)
router.get("/:id", getVuelo);
router.post("/", createVuelo);

// Eliminar un rol específico de un vuelo (por índice)
router.delete("/:id/rol/:rolidx", async (req, res) => {
  try {
    const vuelo = await (await import("../models/Vuelo.js")).default.findById(req.params.id);
    if (!vuelo) return res.status(404).json({ message: "Vuelo no encontrado" });
    const idx = parseInt(req.params.rolidx, 10);
    if (isNaN(idx) || idx < 0 || idx >= (vuelo.roles?.length || 0)) {
      return res.status(400).json({ message: "Índice de rol inválido" });
    }
    vuelo.roles.splice(idx, 1);
    await vuelo.save();
    res.json({ ok: true, vuelo });
  } catch (err) {
    res.status(500).json({ message: "Error al eliminar rol" });
  }
});

router.put("/:id", updateVuelo);
router.delete("/:id", deleteVuelo);

export default router;
