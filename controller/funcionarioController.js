const express = require('express');
const router = express.Router();
const repo = require('../repository/funcionarioRepository');

router.get("/funcionarios", async(req, res) => {
    try{
        const lista = await repo.listar();
        res.json(lista);
    } catch (err){
        res.status(500).send("Erro ao listar");
    }
});

router.post("/funcionarios", async (req, res) => {
    try{
        await repo.cadastrar(req.bory);
        res.status(201).send("Cadastrado com sucesso.");
    } catch (err){
        res.status(500).send("Erro ao cadastrar.")
    }
});

module.exports = router;