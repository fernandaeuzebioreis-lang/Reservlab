const express = require("express");
const router = express.Router();
const reservasController = require("../controllers/reservascontroller");

router.get("/listar", reservasController.listar);
router.post("/", reservasController.cadastrar);
router.put("/editar/:id", reservasController.editar);
router.delete("/excluir/:id", reservasController.excluir);

module.exports = router;