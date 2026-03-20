const db = require('../server/db');

const listar = async() => {
    const [rows] = await db.query("SELECT * FROM funcionario");
    return rows;
};

const cadastrar = async (funcionario) => {
const {nome, cpf, funcao} = funcionario;
const sql = "INSERT INTO funcionarios (nome, cpf, funcao) VALUES (?, ?, ?)";
const [result] = await db.query(sql, [nome, cpf, funcao]);
return result;
};

module.exports = {listar, cadastrar};