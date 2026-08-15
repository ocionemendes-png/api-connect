let users = [];

let nextId = 1;

// Retorna todos os usuários
function getUsers() {
    return users;
}

// Adiciona um novo usuário
function createUser(name, email) {
    const user = {
        id: nextId++,
        name,
        email
    };

    users.push(user);

    return user;
}

// Busca um usuário pelo ID
function getUserById(id) {
    return users.find(user => user.id === Number(id));
}

// Atualiza um usuário
function updateUser(id, name, email) {
    const user = getUserById(id);

    if (!user) {
        return null;
    }

    user.name = name;
    user.email = email;

    return user;
}

// Remove um usuário
function deleteUser(id) {
    const index = users.findIndex(user => user.id === Number(id));

    if (index === -1) {
        return null;
    }

    const deletedUser = users[index];
    users.splice(index, 1);

    return deletedUser;
}

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};