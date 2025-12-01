const db = require('../data/connection');

const cadastrarPedidos = async (req, res) => {
    const { cliente_id, servico_id, quantidade, data_entrega } = req.body;

    try {

        const resultado = await db.query("INSERT INTO pedidos VALUES (DEFAULT, ?, ?, ?, ?)", [cliente_id, servico_id, quantidade, data_entrega]);

        const novoPedido = {
            id: resultado[0].insertdId,
            cliente_id: cliente_id,
            servico_id: servico_id,
            quantidade: quantidade,
            data_entrega:data_entrega
        };

        res.status(201).json(novoPedido).end();
    } catch (error) {
        console.log(error);
        res.status(500).json(error).end();
    }
};

const listarPedidos= async (req, res) => {
    try {
        const resultado = await db.query("SELECT * FROM pedidos");
        res.status(200).json(resultado[0]).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const atualizarPedidos = async (req, res) => {
    const { id, cliente_id, servico_id, quantidade, data_entrega  } = req.body;

    try {
        const resultado = await db.query("UPDATE pedidos SET cliente_id = ?, servico_id = ?, quantidade = ?, data_entrega = ? WHERE id = ? ", [ id, cliente_id, servico_id, quantidade, data_entrega]);

        const novoPedido = {
            id: resultado[0].insertdId,
            cliente_id: cliente_id,
            servico_id: servico_id,
            quantidade: quantidade,
            data_entrega: data_entrega
        };

        res.status(201).json(novoPedido).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

const excluirPedidos = async (req, res) => {
    const { id } = req.params;
    try {
         await db.query("DELETE FROM pedidos WHERE id = ?", [id]);
        res.status(200).json({ msg: "Pedido sumido com sucesso" }).end();
    } catch (error) {
        res.status(500).json(error).end();
    }
};

module.exports = {
    cadastrarPedidos,
    listarPedidos,
    atualizarPedidos,
    excluirPedidos
};