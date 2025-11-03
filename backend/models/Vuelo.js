import mongoose from "mongoose";

const RolSchema = new mongoose.Schema(
  {
    rol: String,
    presente: String,
  },
  { _id: false }
);

const VueloSchema = new mongoose.Schema(
  {
    codigo: { type: String, required: true, unique: true },
    hora: String,
    fecha: String,
    necesarios: Number,
    roles: [RolSchema],
    createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Vuelo", VueloSchema);
