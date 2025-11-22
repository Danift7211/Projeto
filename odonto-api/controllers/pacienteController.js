const Paciente = require('../models/models/Paciente');

// Cadastrar paciente
exports.criarPaciente = async (req, res) => {
  try {
    const novoPaciente = new Paciente(req.body);
    await novoPaciente.save();
    res.status(201).json(novoPaciente);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Listar todos os pacientes
exports.listarPacientes = async (req, res) => {
  try {
    const pacientes = await Paciente.find();
    res.json(pacientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Atualizar paciente
exports.atualizarPaciente = async (req, res) => {
  try {
    const pacienteAtualizado = await Paciente.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    res.json(pacienteAtualizado);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Deletar paciente
exports.deletarPaciente = async (req, res) => {
  try {
    await Paciente.findByIdAndDelete(req.params.id);
    res.json({ message: 'Paciente removido com sucesso' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};
