// salascontroller.js
const salasModel = require("../models/salasModel");
const usuarioView = require("../views/usuarioView");

async function cadastrar(req, res) {
  try {
    const dadosSalas = req.body;
    
    // ✅ VALIDAR CAMPOS OBRIGATÓRIOS
    if (!dadosSalas.nome || !dadosSalas.tipo || !dadosSalas.estado || 
        !dadosSalas.cidade || !dadosSalas.bairro || !dadosSalas.logradouro || 
        !dadosSalas.numero || !dadosSalas.cep || !dadosSalas.contato) {
        
        return usuarioView.erroUsuario(res, "Preencha todos os campos obrigatórios", 400);
    }

    const salaCadastrada = await salasModel.cadastrar(dadosSalas);
    usuarioView.sucesso(res, salaCadastrada, "Sala cadastrada com sucesso", 201);
  } catch (erro) {
    usuarioView.erroServidor(res, "Erro ao cadastrar sala: " + erro.message, 500);
  }
}

module.exports = {
  cadastrar: cadastrar,
};