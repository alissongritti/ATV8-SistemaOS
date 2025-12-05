Sistema de Controle de Ordens de Serviço

Um sistema corporativo fullstack para gerenciamento de solicitações de serviço, desenvolvido com foco em escalabilidade e organização de código.

🚀 Tecnologias Utilizadas

Backend: Node.js, Express, TypeScript

Database: MongoDB, Mongoose

Frontend: HTML5, CSS3 (Design Moderno), JavaScript (Fetch API)

📋 Funcionalidades

CRUD Completo: Criação, Leitura, Atualização e Exclusão de Ordens de Serviço.

Filtros Avançados: Filtragem dinâmica por Título, Status e Prioridade.

Design Responsivo: Interface moderna e adaptável a diferentes tamanhos de tela.

Feedback Visual: Indicadores de status por cores (Badges) e validação de formulários.

📦 Como Rodar o Projeto

Clone o repositório:

git clone [https://github.com/SEU-USUARIO/nome-do-repo.git](https://github.com/SEU-USUARIO/nome-do-repo.git)
cd nome-do-repo


Instale as dependências:

npm install


Configure as Variáveis de Ambiente:
Crie um arquivo .env na raiz do projeto e configure a URL do seu MongoDB:

MONGODB_URI=mongodb://localhost:27017/ordens_servico
PORT=3000


Inicie o servidor:

npm run dev


Acesse o sistema:
Abra seu navegador em http://localhost:3000

🛠 Estrutura do Projeto

/src
  /controllers  # Lógica de negócios
  /models       # Schemas do MongoDB
  /routes       # Rotas da API
  server.ts     # Entrada do Servidor
/public
  /css          # Estilos
  /js           # Scripts do Frontend
  index.html    # Interface do Usuário


Desenvolvido para fins de estudo em Desenvolvimento Web III.
