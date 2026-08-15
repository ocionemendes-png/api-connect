const express = require('express');
const router = express.Router();

const userController = require('../controllers/userController');

// POST /users - cadastrar usuário
router.post('/users', userController.create);

// GET /users - listar usuários
router.get('/users', userController.list);

// GET /users/:id - buscar usuário por ID
router.get('/users/:id', userController.getById);

// PUT /users/:id - atualizar usuário
router.put('/users/:id', userController.update);

// DELETE /users/:id - remover usuário
router.delete('/users/:id', userController.remove);

module.exports = router;