const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const usuarioRotas = require("./routes/usuarioRotas");
const salasRotas = require("./routes/salasRotas");
const reservasRotas = require("./routes/reservasRotas");
const conexaoMysql = require("./configs/mysql");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../../frontend")));

const PORTA = process.env.PORTA || 3000;

app.get("/", function (req, res) {
  res.send("API reservlab funcionando");
});

app.use("/usuario", usuarioRotas);
app.use("/salas", salasRotas);
app.use("/reservas", reservasRotas);

app.get("/teste-mysql", async function (req, res) {
  try {
    const [resultado] = await conexaoMysql.query("SELECT 1 AS teste");
    res.json({
      mensagem: "Conexão com MySQL bem sucedida",
      resultado: resultado
    });
  } catch (e) {
    res.status(500).json({
      mensagem: "Conexão inviável",
      erro: e.message
    });
  }
});

app.listen(PORTA, function () {
  console.log(`Servidor rodando na porta ${PORTA}`);
});