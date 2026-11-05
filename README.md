# To-Do List — Frontend

Frontend da aplicação de gerenciamento de tarefas, desenvolvido com HTML, CSS e JavaScript puro (Vanilla JavaScript).

O projeto consome a API REST do TaskAPI para autenticação e gerenciamento das tarefas.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript (ES Modules)
- Fetch API
- Font Awesome

## Funcionalidades

- Cadastro e login de usuários.
- Autenticação por token JWT.
- Exibição do perfil do usuário.
- Criação, edição e exclusão de tarefas.
- Conclusão e reabertura de tarefas.
- Definição de prioridade e prazo.
- Filtragem e ordenação de tarefas.
- Exclusão de múltiplas tarefas.

## Estrutura do projeto

```text
to_do_list/
├── js/
│   ├── api/          # Comunicação com a API
│   ├── config/       # Configurações
│   ├── css           # Estilização da interface
│   ├── dom/          # Manipulação da interface
│   ├── erros/        # Tratamento de erros
│   ├── estado/      # Gerenciamento de estado
│   ├── eventos/     # Eventos da interface
│   ├── servicos/    # Regras e operações da aplicação
│   ├── utils/       # Funções auxiliares
│   └── validacao/   # Validações
├── login.html
└── perfil.html
```

## Configuração

Antes de executar o frontend, é necessário ter o backend TaskAPI em funcionamento.

Configure o endereço da API no arquivo:

```text
js/config/api.js
```

O endereço configurado deve apontar para a instância do backend que será utilizada.

## Como executar

Como o projeto utiliza módulos JavaScript, execute os arquivos HTML por meio de um servidor HTTP local, em vez de abrir diretamente pelo sistema de arquivos.

Uma opção é utilizar a extensão Live Server do Visual Studio Code:

1. Abra a pasta do projeto no VS Code.
2. Inicie o Live Server pelo arquivo `login.html`.
3. Acesse o endereço disponibilizado pelo servidor.

## Integração com o backend

O frontend depende do TaskAPI para autenticação e persistência dos dados.

O token JWT é armazenado no navegador e enviado nas requisições autenticadas.

Consulte a documentação do backend para obter as instruções de instalação, configuração e execução da API.

## Observações

Este projeto foi desenvolvido como projeto de estudo, com o objetivo de praticar HTML, CSS, JavaScript, manipulação do DOM, organização de módulos e integração com uma API REST.