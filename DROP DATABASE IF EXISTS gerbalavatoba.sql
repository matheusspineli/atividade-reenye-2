DROP DATABASE IF EXISTS gerbalavatoba;

CREATE DATABASE gerbalavatoba;

CREATE TABLE clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telefone VARCHAR(11)
);

INSERT INTO clientes (nome, email, telefone) VALUES
("Murilo Jordan", "jordanfresco@gamil.com", "11999999999"),
("Italo Mozer", "italofreefire@gmail.com", "11888888888");

essa aki e pra explicar os serviços da lavanderia
CREATE TABLE servicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome_servico VARCHAR(100) NOT NULL,
    descricao TEXT,
    preco DECIMAL(5,2) NOT NULL
);

INSERT INTO servicos (id,nome_servico, descricao, preco) VALUES
(DEFAULT, "Lavar", "Lavagem simples de roupas", 22.99),
(DEFAULT, "Passar", "Passar roupas", 15.99),
(DEFAULT, "Lavar a seco", "Lavagem a seco", 29.99);		


CREATE TABLE pedidos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    servico_id INT NOT NULL,
    quantidade INT NOT NULL,
    data_entrega DATE NOT NULL,
    FOREIGN KEY (cliente_id) REFERENCES clientes(id),
    FOREIGN KEY (servico_id) REFERENCES servicos(id)
);

INSERT INTO pedidos (id,cliente_id, servico_id, quantidade, data_entrega) VALUES
(1, 1, 3, "2025-11-06"),  
(2, 2, 2, "2025-11-06"); 


SELECT * FROM pedidos INNER JOIN clientes ON clientes.id = pedidos.cliente_id WHERE clientes.nome = "Murilo Jordan";


SELECT * FROM pedidos WHERE data_entrega = "2025-11-06";

SELECT s.nome_servico AS "Serviço", SUM(p.quantidade * s.preco) AS "Faturamento Total (R$)" FROM pedidos p INNER JOIN servicos s ON p.servico_id = s.id GROUP BY s.nome_servico;











