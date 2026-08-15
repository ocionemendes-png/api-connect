const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());

const userRoutes = require('./routes/users');

app.use('/', userRoutes);

app.get('/', (req, res) => {
    res.json({
        mensagem: 'API Connect funcionando corretamente'
    });
});

app.listen(PORT, () => {
    console.log(`Servidor iniciado em http://localhost:${PORT}`);
});