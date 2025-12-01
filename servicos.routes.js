const servicosController = require('../controllers/servicos.controller');

const express = require('express');
const validate = require('../middlewares/auth');

const servicosRoutes = express.Router();    

servicosRoutes.post('/sign', validate, servicosController.cadastrarServicos );
servicosRoutes.get('/list', validate, servicosController.listarServicos);
servicosRoutes.put('/update', validate, servicosController.atualizarServicos);
servicosRoutes.delete('/delete/:id', validate, servicosController.excluirServicos);
servicosRoutes.get('/faturamento', validate, servicosController.calcularFaturamento);


module.exports = servicosRoutes;