const mongoose = require('mongoose');

const agendamentoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  email: { type: String, required: true },
  data: { type: String, required: true },
  hora: { type: String, required: true },
  servico: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Agendamento', agendamentoSchema);
