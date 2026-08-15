# API Connect

## Descrição

API REST desenvolvida em Node.js com Express para gerenciamento de usuários. O projeto implementa as operações CRUD de cadastro, listagem, consulta por ID, atualização e remoção de usuários.

A persistência dos dados é simulada em memória por meio do arquivo `data/users.js`.

## Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- JSON
- Thunder Client para testes dos endpoints

## Estrutura do projeto

```text
api-connect/
├── controllers/
│   └── userController.js
├── data/
│   └── users.js
├── routes/
│   └── users.js
├── node_modules/
├── package-lock.json
├── package.json
└── server.js
```

## Como executar

### 1. Instalar as dependências

No terminal, dentro da pasta do projeto:

```bash
npm install
```

### 2. Iniciar o servidor

```bash
node server.js
```

O servidor será iniciado em:

```text
http://localhost:3000
```

Ao iniciar corretamente, o terminal apresenta:

```text
Servidor iniciado em http://localhost:3000
```

## Endpoint de teste

### GET /

Verifica se a API está funcionando.

**Resposta:**

```json
{
  "mensagem": "API Connect funcionando corretamente"
}
```

## Endpoints de usuários

### 1. Cadastrar usuário

**POST** `/users`

Envie no corpo da requisição:

```json
{
  "name": "Maria Souza",
  "email": "maria.souza@email.com"
}
```

**Resposta de sucesso — HTTP 201:**

```json
{
  "data": {
    "id": 1,
    "name": "Maria Souza",
    "email": "maria.souza@email.com"
  }
}
```

A API valida a presença dos campos `name` e `email`.

### 2. Listar usuários

**GET** `/users`

**Resposta — HTTP 200:**

```json
[
  {
    "id": 1,
    "name": "Maria Souza",
    "email": "maria.souza@email.com"
  }
]
```

### 3. Buscar usuário por ID

**GET** `/users/:id`

Exemplo:

```text
GET /users/1
```

**Resposta de sucesso — HTTP 200:**

```json
{
  "id": 1,
  "name": "Maria Souza",
  "email": "maria.souza@email.com"
}
```

Quando o ID não existe, a API retorna **HTTP 404**:

```json
{
  "mensagem": "Usuário não encontrado"
}
```

### 4. Atualizar usuário

**PUT** `/users/:id`

Exemplo:

```text
PUT /users/1
```

Corpo da requisição:

```json
{
  "name": "Maria da Silva",
  "email": "maria.silva@email.com"
}
```

**Resposta de sucesso — HTTP 200:**

```json
{
  "id": 1,
  "name": "Maria da Silva",
  "email": "maria.silva@email.com"
}
```

Caso o usuário não exista, a API retorna **HTTP 404**:

```json
{
  "mensagem": "Usuário não encontrado"
}
```

### 5. Remover usuário

**DELETE** `/users/:id`

Exemplo:

```text
DELETE /users/1
```

Quando a remoção é realizada com sucesso, a API retorna **HTTP 204 (No Content)**.

Caso o usuário não exista, retorna **HTTP 404**:

```json
{
  "mensagem": "Usuário não encontrado"
}
```

## Validação de dados

No cadastro, os campos `name` e `email` são obrigatórios.

Exemplo de requisição inválida:

```json
{
  "name": "Carlos Oliveira"
}
```

**Resposta — HTTP 400:**

```json
{
  "error": "Nome e e-mail são obrigatórios"
}
```

## Testes realizados

Os endpoints foram testados utilizando o Thunder Client.

### Teste 1 — Criação com sucesso

- Método: `POST`
- Endpoint: `/users`
- Resultado esperado: **201 Created**
- Situação: realizado com sucesso.

### Teste 2 — Falha na criação por validação

- Método: `POST`
- Endpoint: `/users`
- Corpo sem o campo `email`
- Resultado esperado: **400 Bad Request**
- Situação: realizado com sucesso.

### Teste 3 — Listagem geral

- Método: `GET`
- Endpoint: `/users`
- Resultado esperado: **200 OK**
- Situação: realizado com sucesso.

### Teste 4 — Busca de usuário inexistente

- Método: `GET`
- Endpoint: `/users/999`
- Resultado esperado: **404 Not Found**
- Situação: realizado com sucesso.

## Observação sobre a persistência

Os usuários são armazenados em uma estrutura de dados em memória. Dessa forma, os registros permanecem disponíveis enquanto o servidor estiver em execução. Ao reiniciar a aplicação, os dados são reinicializados.

## Autor

Projeto desenvolvido como parte da Experiência Prática 2 — Desenvolvimento Back-end.
