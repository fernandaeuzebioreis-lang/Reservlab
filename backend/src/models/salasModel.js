const conexaoMysql = require("../configs/mysql");

async function cadastrar(dadosSalas){
    const nome = dadosSalas.nome;
    const tipo = dadosSalas.tipo;
    const estado = dadosSalas.estado;
    const cidade = dadosSalas.cidade;
    const bairro = dadosSalas.bairro;
    const logradouro = dadosSalas.logradouro;
    const complemento = dadosSalas.complemento;
    const cep = dadosSalas.cep;
    const numero = dadosSalas.numero;
    const contato = dadosSalas.contato;

    const sql = `INSERT INTO salas 
    (nome, tipo, estado, cidade, bairro, logradouro, cep, 
    complemento, numero, contato) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [nome, tipo, estado, cidade, bairro, logradouro, cep,
        complemento, numero, contato];

    const resultado = await conexaoMysql.query(sql, valores);
    return resultado;
}

module.exports = {
    cadastrar: cadastrar
}