const pedidosController = require('../controllers/pedidos.controller');

const validate = require("../middlewares/auth");

const express = require('express');

const pedidosRoutes = express.Router();    

pedidosRoutes.post('/pedido/sign', validate, pedidosController.cadastrarPedidos);
pedidosRoutes.get('/pedido/list', validate, pedidosController.listarPedidos);
pedidosRoutes.put('/pedido/update', validate, pedidosController.atualizarPedidos);
pedidosRoutes.delete('/pedido/delete/:id', validate, pedidosController.excluirPedidos);


module.exports = pedidosRoutes;