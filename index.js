require('dotenv').config();
const express = require('express');
const cors = require('cors');
const app = express();
const controller = require('./controller/funcionarioController');

app.use(cors());
app.use(express.json());
app.use("/", controller);

const PORT = process.env.PORT || 3071;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));