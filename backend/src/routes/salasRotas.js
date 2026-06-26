const express = require("express");
const router = express.Router();
const salasController = require("../controllers/salascontroller");

router.post("/", salasController.cadastrar);

module.exports = router;