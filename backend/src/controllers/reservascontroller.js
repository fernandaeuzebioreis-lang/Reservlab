const reservasModel = require("../models/reservasModel");
const usuarioView = require("../views/usuarioView");

async function cadastrar(req, res) {
    try {
        const dadosReserva = req.body;
        const reservaCadastrada = await reservasModel.cadastrar(dadosReserva);
        usuarioView.sucesso(res, reservaCadastrada, "Reserva cadastrada com sucesso", 201);
    } catch (erro) {
        usuarioView.erroServidor(res, erro.message, 500);
    }
}

async function listar(req, res) {
    try {
        const reservas = await reservasModel.listar();
        usuarioView.sucesso(res, reservas, "Reservas listadas com sucesso", 200);
    } catch (erro) {
        usuarioView.erroServidor(res, erro.message, 500);
    }
}

async function editar(req, res) {
    try {
        const id = req.params.id;
        const dadosReserva = req.body;
        const resultado = await reservasModel.editar(id, dadosReserva);

        if (resultado.affectedRows === 0) {
            return usuarioView.erroUsuario(res, "Reserva não encontrada", 404);
        }
        usuarioView.sucesso(res, null, "Reserva editada com sucesso", 200);
    } catch (erro) {
        usuarioView.erroServidor(res, erro.message, 500);
    }
}

async function excluir(req, res) {
    try {
        const id = req.params.id;
        const resultado = await reservasModel.excluir(id);

        if (resultado.affectedRows === 0) {
            return usuarioView.erroUsuario(res, "Reserva não encontrada", 404);
        }
        usuarioView.sucesso(res, null, "Reserva excluída com sucesso", 200);
    } catch (erro) {
        usuarioView.erroServidor(res, erro.message, 500);
    }
}

module.exports = {
    cadastrar,
    listar,
    editar,
    excluir
};