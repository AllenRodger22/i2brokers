const mongoose = require("mongoose");
const leadSchema = new mongoose.Schema({
  nome: String,
  email: String,
  telefone: String,
  status: { type: String, default: "novo" },
  valor: Number
}, { timestamps: true });

module.exports = mongoose.model("Lead", leadSchema);