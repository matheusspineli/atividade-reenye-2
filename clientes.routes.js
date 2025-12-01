const clientesController = require('../controllers/clientes.controller');

const validate = require("../middlewares/auth");

const express = require('express');

const clientesRoutes = express.Router(); 

clientesRoutes.post('/client/login', clientesController.login);
clientesRoutes.post('/client/sign', validate, clientesController.cadastrarCliente);
clientesRoutes.get('/client/list', validate, clientesController.listarCliente);
clientesRoutes.put('/client/update', validate, clientesController.atualizarCliente);
clientesRoutes.delete('/client/delete/:id', validate, clientesController.excluirCliente);


module.exports = clientesRoutes;