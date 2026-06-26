const conexaoMysql = require("../configs/mysql");

async function listar() {
  const sql = `
    SELECT id, nome, email, contato, cargo
    FROM usuario
    ORDER BY nome ASC
  `;

  const resultado = await conexaoMysql.query(sql);
  return resultado[0];
}

async function buscarPorId(id) {
  const sql = `
    SELECT id, nome, email, contato, cargo
    FROM usuario
    WHERE id = ?
  `;

  const valores = [id];
  const resultado = await conexaoMysql.query(sql, valores);
  const linhas = resultado[0];

  if (linhas.length === 0) {
    return null;
  }

  return linhas[0];
}

async function cadastrar(dadosUsuario) {
  const nome = dadosUsuario.nome;
  const email = dadosUsuario.email;
  const contato = dadosUsuario.contato;
  const cargo = dadosUsuario.cargo;

  const sql = `
    INSERT INTO usuario (nome, email, contato, cargo)
    VALUES (?, ?, ?, ?)
  `;

  const valores = [nome, email, contato, cargo];
  const resultado = await conexaoMysql.query(sql, valores);

  return {
    id: resultado[0].insertId,
    nome: nome,
    email: email,
    contato: contato,
    cargo: cargo
  };
}

async function atualizar(id, dadosUsuario) {
  const nome = dadosUsuario.nome;
  const email = dadosUsuario.email;
  const contato = dadosUsuario.contato;
  const cargo = dadosUsuario.cargo;

  const sql = `
    UPDATE usuario
    SET nome = ?, email = ?, contato = ?, cargo = ?
    WHERE id = ?
  `;

  const valores = [nome, email, contato, cargo, id];
  const resultado = await conexaoMysql.query(sql, valores);

  return resultado[0];
}

async function excluir(id) {
  const sql = `
    DELETE FROM usuario
    WHERE id = ?
  `;

  const valores = [id];
  const resultado = await conexaoMysql.query(sql, valores);

  return resultado[0];
}

module.exports = {
  listar: listar,
  buscarPorId: buscarPorId,
  cadastrar: cadastrar,
  atualizar: atualizar,
  excluir: excluir
};
