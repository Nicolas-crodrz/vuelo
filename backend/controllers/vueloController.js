import Vuelo from "../models/Vuelo.js";

export async function listVuelos(req, res) {
  try {
    const vuelos = await Vuelo.find({}).sort({ fecha: 1, hora: 1 });
    res.json({ ok: true, vuelos });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
}

export async function getVuelo(req, res) {
  try {
    const vuelo = await Vuelo.findById(req.params.id);
    if (!vuelo) return res.status(404).json({ message: "Vuelo no encontrado" });
    res.json({ ok: true, vuelo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
}

export async function createVuelo(req, res) {
  try {
    const { codigo, hora, fecha, necesarios, roles } = req.body;
    let vuelo = await Vuelo.findOne({ codigo });
    if (vuelo) {
      // Si el vuelo ya existe, solo agregar el nuevo rol si se proporciona
      if (roles && roles.length > 0) {
        vuelo.roles = [...(vuelo.roles || []), ...roles];
        await vuelo.save();
        return res.json({ ok: true, vuelo });
      } else {
        return res.status(400).json({ message: "El vuelo ya existe y no se proporcionó ningún rol nuevo" });
      }
    }
    // Si no existe, crear vuelo nuevo (requiere hora y necesarios)
    if (!hora || !necesarios) {
      return res.status(400).json({ message: "Faltan datos obligatorios para crear un vuelo nuevo" });
    }
    vuelo = await Vuelo.create({ codigo, hora, fecha, necesarios, roles });
    res.json({ ok: true, vuelo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
}

export async function updateVuelo(req, res) {
  try {
    const vuelo = await Vuelo.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!vuelo) return res.status(404).json({ message: "Vuelo no encontrado" });
    res.json({ ok: true, vuelo });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
}

export async function deleteVuelo(req, res) {
  try {
    const vuelo = await Vuelo.findByIdAndDelete(req.params.id);
    if (!vuelo) return res.status(404).json({ message: "Vuelo no encontrado" });
    res.json({ ok: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error del servidor" });
  }
}
