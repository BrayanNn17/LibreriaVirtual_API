const mongoose = require('mongoose');

const BookSchema = new mongoose.Schema({
  titulo: { type: String, required: true },
  autor: { type: String, required: true },
  anio: { type: Number, required: true },
  estado: { type: String, enum: ['disponible','reservado'], default: 'disponible' }
}, { timestamps: true });

module.exports = mongoose.model('Book', BookSchema);
