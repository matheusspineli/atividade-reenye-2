require("dotenv").config();

const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

const clientesRoutes = require('./src/routes/clientes.routes');
const pedidosRoutes = require('./src/routes/pedidos.routes');
const servicosRoutes = require('./src/routes/servicos.routes');

app.use(express.json());
app.use(cors());

app.use(clientesRoutes);
app.use(pedidosRoutes);
app.use(servicosRoutes);


app.listen(port, () => {
    console.log('Servidor online na '+ port);
});