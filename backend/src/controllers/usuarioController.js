const usuarioModel = require("../models/usuarioModel");
const usuarioView = require("../views/usuarioView");

async function cadastrar(req, res){
    try{
        const dadosUsuario = req.body;
        const usuarioCadastrado = await usuarioModel.cadastrar(dadosUsuario);
        usuarioView.sucesso(res, usuarioCadastrado, "OK", 201)
    } catch(erro){
        usuarioView.erroServidor(res, "Não Ok", erro.message)
    }
}

async function excluir(req, res){
    try{
        const dadosUsuario = req.body.id;
        const usuarioExcluido = await usuarioModel.excluir(dadosUsuario);
        usuarioView.sucesso(res, usuarioExcluido, "OK", 200)
    } catch(erro){
        usuarioView.erroServidor(res, "Não Ok", erro.message)
    }
}

module.exports = {
    cadastrar: cadastrar,
    excluir: excluir
}
