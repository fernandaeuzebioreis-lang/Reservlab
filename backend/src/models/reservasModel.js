const conexaoMysql = require("../configs/mysql");

async function cadastrar(dadosReserva) {
    const { usuario_id, sala_id, data_reserva, hora_inicio, hora_fim, motivo, status_reserva, obs, limpeza_pos } = dadosReserva;

    const sql = `INSERT INTO reserva_salas (usuario_id, sala_id, data_reserva, hora_inicio, hora_fim, motivo, status_reserva, obs, limpeza_pos) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [usuario_id, sala_id, data_reserva, hora_inicio, hora_fim, motivo, status_reserva, obs, limpeza_pos];

    const resultado = await conexaoMysql.query(sql, valores);
    return resultado;
}

async function listar() {
    const sql = "SELECT reserva_salas.id, reserva_salas.usuario_id, reserva_salas.sala_id, usuario.nome AS usuario_nome, salas.nome AS sala_nome, reserva_salas.data_reserva, reserva_salas.hora_inicio, reserva_salas.hora_fim, reserva_salas.motivo, reserva_salas.status_reserva, reserva_salas.obs, reserva_salas.limpeza_pos FROM reserva_salas LEFT JOIN usuario ON usuario.id = reserva_salas.usuario_id LEFT JOIN salas ON salas.id = reserva_salas.sala_id ORDER BY reserva_salas.data_reserva ASC, reserva_salas.hora_inicio ASC";

    const resultado = await conexaoMysql.query(sql);
    return resultado[0];
}

async function editar(id, dadosReserva) {
    const { usuario_id, sala_id, data_reserva, hora_inicio, hora_fim, motivo, status_reserva, obs, limpeza_pos } = dadosReserva;

    const sql = `UPDATE reserva_salas SET usuario_id=?, sala_id=?, data_reserva=?, hora_inicio=?, hora_fim=?, motivo=?, status_reserva=?, obs=?, limpeza_pos=? WHERE id=?`;

    const valores = [usuario_id, sala_id, data_reserva, hora_inicio, hora_fim, motivo, status_reserva, obs, limpeza_pos, id];

    const resultado = await conexaoMysql.query(sql, valores);
    return resultado[0];
}

async function excluir(id) {
    const sql = `DELETE FROM reserva_salas WHERE id = ?`;
    const resultado = await conexaoMysql.query(sql, [id]);
    return resultado[0];
}

module.exports = {
    cadastrar,
    listar,
    editar,
    excluir
};