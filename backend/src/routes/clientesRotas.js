const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuariosController');

router.get("/", usuariosController.listar);
router.get("/:id", usuariosController.buscarPorId);
router.post("/", usuariosController.cadastrar);
router.put("/:id", usuariosController.atualizar);
router.delete("/:id", usuariosController.excluir);

module.exports = router;