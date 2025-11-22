const express = require('express');
const router = express.Router();
const pacienteController = require('../controllers/pacienteController');

// Rotas CRUD
router.post('/', pacienteController.criarPaciente);
router.get('/', pacienteController.listarPacientes);
router.put('/:id', pacienteController.atualizarPaciente);
router.delete('/:id', pacienteController.deletarPaciente);

module.exports = router;
