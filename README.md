# Bookmarked Backend

Uma API RESTful para gerenciar coleções pessoais de livros, construída com Node.js, Express e Sequelize.

## Funcionalidades

- Autenticação e autorização de usuário com JWT
- Gerenciamento de livros com uploads de imagens de capa
- Criação e gerenciamento de coleções
- Adicionar livros às coleções
- Manipulação de uploads de arquivos para capas de livros
- Banco de dados PostgreSQL com migrações

## Pilha Tecnológica

- **Backend**: Node.js, Express.js
- **Banco de dados**: PostgreSQL
- **ORM**: Sequelize
- **Autenticação**: JWT (JSON Web Tokens)
- **Uploads de arquivos**: Multer
- **Validação**: Yup
- **Containerização**: Docker & Docker Compose

## Pré-requisitos

- Docker e Docker Compose instalados no seu sistema
- Node.js (para desenvolvimento local, opcional)

## Instalação

1. Clone o repositório:

   ```bash
   git clone <repository-url>
   cd backend
   ```

2. Inicie os serviços usando Docker Compose:

   ```bash
   docker-compose up --build
   ```

   Isso iniciará:
   - Banco de dados PostgreSQL na porta 5432
   - Servidor da API na porta 3000

3. A API estará disponível em `http://localhost:3000`

## Variáveis de Ambiente

A aplicação usa as seguintes variáveis de ambiente (configuradas em docker-compose.yml):

- `PG_HOST`: Host do PostgreSQL
- `PG_USER`: Usuário do banco de dados
- `PG_PASS`: Senha do banco de dados
- `PG_NAME`: Nome do banco de dados
- `SERVER_PORT`: Porta do servidor da API
- `JWT_SECRET`: Chave secreta JWT

## Endpoints da API

### Autenticação

- `POST /login` - Login do usuário
- `POST /users` - Registro de usuário

### Usuários (Protegidos)

- `PUT /users` - Atualizar perfil do usuário
- `DELETE /users` - Excluir conta do usuário

### Livros

- `POST /books` - Criar um novo livro (com upload de imagem de capa)
- `GET /books` - Obter todos os livros
- `DELETE /books/:id` - Excluir um livro

### Coleções

- `POST /collections` - Criar uma nova coleção
- `GET /collections` - Obter todas as coleções
- `PUT /collections/:id` - Atualizar uma coleção
- `DELETE /collections/:id` - Excluir uma coleção
- `POST /collections/books` - Adicionar um livro a uma coleção

### Servir Arquivos

- `/cover-file/*` - Servir imagens de capas de livros enviadas

## Migrações do Banco de Dados

O projeto usa Sequelize CLI para migrações de banco de dados. As migrações estão localizadas em `src/database/migrations/`.

Para executar migrações manualmente (se não estiver usando Docker):

```bash
npx sequelize-cli db:migrate
```

## Desenvolvimento

Para desenvolvimento local sem Docker:

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Configure um banco de dados PostgreSQL local

3. Configure variáveis de ambiente em um arquivo `.env`

4. Execute o servidor:
   ```bash
   npm run server
   ```

## Estrutura do Projeto

```
src/
├── app/
│   ├── controllers/     # Manipuladores de requisições
│   ├── models/         # Modelos Sequelize
│   ├── repositories/   # Camada de acesso a dados
│   └── services/       # Lógica de negócio
├── config/             # Arquivos de configuração
├── database/           # Configuração do banco de dados e migrações
├── middlewares/        # Middlewares Express
├── routes/             # Rotas da API
└── uploads/            # Arquivos enviados
```

## Contribuição

1. Faça um fork do repositório
2. Crie uma branch de funcionalidade
3. Faça suas alterações
4. Adicione testes se aplicável
5. Envie um pull request

## Licença

Este projeto está licenciado sob a Licença ISC.
