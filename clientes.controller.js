const crypto = require('node:crypto');
const db = require('../data/connection');
const jsonwebtoken = require("jsonwebtoken");


const login = async (req, res) => {
    const { email, senha } = req.body;
   
    try {
        const senhahash = crypto.createHash('MD5').update(senha).digest('hex').toString();

        const usuario = await db.query("SELECT * FROM clientes WHERE email = ? AND senha = ?", [email, senhahash]);

        if(usuario[0].length === 0) res.status(401).send({message:'E-mail ou Senha incorretos!'});

        const token = jsonwebtoken.sign(    
            {
                id: usuario[0][0].id,
                nome: usuario[0][0].nome
            },
            process.env.SECRET_JWT,
            { expiresIn: "120min" }
        );

        res.status(200).json({ token : token }).end();
    }catch(err) {
        res.status(500).send(err).end();
    }
   
    res.status(200).end();
};

const cadastrarCliente = async (req, res) => {
    const { nome, email, telefone, senha } = req.body;

    try {
        const senhahash = crypto.createHash('MD5').update(senha).digest('hex').toString();

        const resultado = await db.query("INSERT INTO clientes VALUES(DEFAULT, ?, ?, ?, ?)", [nome, email, telefone, senhahash]);

        const novoCliente = {
            id: resultado[0].insertdId,
            nome: nome,
            email: email,
            telefone: telefone
        };

        res.status(201).json(novoCliente).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};

const listarCliente = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM clientes");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarCliente = async (req, res) => {
    const { id, nome, email, telefone, senha } = req.body;

    try {
        const senhahash = crypto.createHash('MD5').update(senha).digest('hex').toString();

        const resultado = await db.query("UPDATE clientes SET nome = ?, email = ?, telefone = ?, senha = ? WHERE id = ? ", [id ,nome, email, telefone, senhahash]);

        const novoCliente = {
            id: resultado[0].insertdId,
            nome: nome,
            email: email,
            telefone: telefone
        };

        res.status(201).json(novoCliente).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirCliente = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM clientes WHERE id = ?", [id]);
        res.status(200).json({ msg: "Cliente sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

module.exports = {
    login,
    cadastrarCliente,
    listarCliente,
    atualizarCliente,
    excluirCliente
};