const db = require('../data/connection');

const cadastrarServicos = async (req, res) => {
    const { nome_servico, descricao, preco } = req.body;

    try {

        const resultado = await db.query("INSERT INTO servicos (DEFAULT, ?, ?, ?) VALUES", [nome_servico, descricao, preco]);

        const novoServico = {
            id: resultado[0].insertdId,
            nome_servico: nome_servico,
            descricao: descricao,
            preco: quantidade
        };

        res.status(201).json(novoServico).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};

const listarServicos = async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM servicos");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarServicos = async (req, res) => {
    const {nome_servico, descricao, preco} = req.body;

    try {
        const resultado = await db.query("UPDATE servicos SET nome_servico = ?, descricao = ?, preco = ?", [ nome_servico, descricao, preco]);

       const novoServico = {
            id: resultado[0].insertdId,
            nome_servico: nome_servico,
            descricao: descricao,
            preco: quantidade
        };

        res.status(201).json(novoServico).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirServicos = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM servicos WHERE id = ?", [id]);
        res.status(200).json({ msg: "Cliente sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const calcularFaturamento = async (req, res) => {
    try {
        const faturamento = await db.query('SELECT s.nome_servico AS "Serviço", SUM(p.quantidade * s.preco) AS "Faturamento Total (R$)" FROM pedidos p INNER JOIN servicos s ON p.servico_id = s.id GROUP BY s.nome_servico;');
         res.status(200).json(faturamento[0]).end();
    }catch(error){
        res.status(500).json(error).end();
    }
};


module.exports = {
    cadastrarServicos,
    listarServicos,
    atualizarServicos,
    excluirServicos,
    calcularFaturamento
};