const {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
} = require('../data/users');

// Cadastro de usuário com validação
function create(req, res) {
    const { name, email } = req.body;

    // Validação dos campos obrigatórios
    if (!name || !email) {
        return res.status(400).json({
            error: "Nome e e-mail são obrigatórios"
        });
    }

    // Cria o usuário
    const user = createUser(name, email);

    // Resposta padronizada de sucesso
    res.status(201).json({
        data: user
    });
}

// Listagem de usuários
function list(req, res) {
    const users = getUsers();

    res.status(200).json(users);
}

// Busca um usuário pelo ID
function getById(req, res) {
    const user = getUserById(req.params.id);

    if (!user) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(200).json(user);
}

// Atualiza um usuário
function update(req, res) {
    const { name, email } = req.body;

    const user = updateUser(req.params.id, name, email);

    if (!user) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(200).json(user);
}

// Remove um usuário
function remove(req, res) {
    const user = deleteUser(req.params.id);

    if (!user) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(204).send();
}

module.exports = {
    create,
    list,
    getById,
    update,
    remove
};