<!-- README principal da Pokédex — Atividade 04 (DIAW) -->

# 🏷️ Pokédex 👨‍💻

> [!NOTE]
> Uma Pokédex web completa para consultar os 151 Pokémon originais, buscar por nome ou número, filtrar por tipo e gerenciar o catálogo com cadastro, edição e exclusão persistidos em **MongoDB**.  
> Interface inspirada no clássico dispositivo vermelho da franquia, construída com **React + Vite** e uma **API REST em Spring Boot**.

<div align="center">
  <img src="docs/assets/logo.svg" alt="Logo da Pokédex" width="180px"/>
</div>

<table>
  <tr>
    <td width="800px">
      <div align="justify">
        A <b>Pokédex</b> é uma aplicação full stack desenvolvida como atividade da disciplina <b>Desenvolvimento de Interfaces de Aplicações Web (DIAW)</b> do curso de Engenharia de Software da PUC Minas. O projeto resolve um problema clássico de estudo de CRUD: oferecer uma interface agradável e responsiva para consultar um catálogo rico em dados e, ao mesmo tempo, expor uma <i>API REST</i> bem definida, validada e testada. O catálogo inicial é carregado a partir do script SQL oficial da atividade, convertido para documentos no MongoDB, o que permite demonstrar <i>modelagem orientada a documentos</i>, <i>seed de dados</i>, tratamento global de erros, validação de entrada e integração real entre front-end e back-end.
      </div>
    </td>
    <td>
      <div>
        <img src="docs/assets/logo.svg" alt="Logo do Projeto" width="120px"/>
      </div>
    </td>
  </tr>
</table>

---

## 🚧 Project Status

[![GitHub last commit](https://img.shields.io/github/last-commit/MateusRibasMarques/Pokedex?style=for-the-badge&logo=clockify&color=007ec6)](https://github.com/MateusRibasMarques/Pokedex/commits/main)
[![GitHub repo size](https://img.shields.io/github/repo-size/MateusRibasMarques/Pokedex?style=for-the-badge&logo=files&color=007ec6)](https://github.com/MateusRibasMarques/Pokedex)
[![GitHub stars](https://img.shields.io/github/stars/MateusRibasMarques/Pokedex?style=for-the-badge&logo=github&color=007ec6)](https://github.com/MateusRibasMarques/Pokedex/stargazers)

![React](https://img.shields.io/badge/React-19.3.1-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8.3.5-007ec6?style=for-the-badge&logo=vite&logoColor=white)
![Java](https://img.shields.io/badge/Java-21-007ec6?style=for-the-badge&logo=openjdk&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-3.3.5-007ec6?style=for-the-badge&logo=springboot&logoColor=white)
![Maven](https://img.shields.io/badge/Maven-3.9.9-007ec6?style=for-the-badge&logo=apachemaven&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-007ec6?style=for-the-badge&logo=mongodb&logoColor=white)
![Status](https://img.shields.io/badge/Status-Conclu%C3%ADdo-2ea44f?style=for-the-badge)

---

## 📚 Sumário

- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Principais Funcionalidades](#-principais-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Arquitetura](#-arquitetura)
  - [Visão geral](#visão-geral)
  - [Back-end em camadas](#back-end-em-camadas)
  - [Modelo de dados](#modelo-de-dados)
  - [Fluxo de uma requisição](#fluxo-de-uma-requisição)
- [Instalação e Execução](#-instalação-e-execução)
  - [Pré-requisitos](#pré-requisitos)
  - [Variáveis de Ambiente](#-variáveis-de-ambiente)
  - [Instalação das Dependências](#-instalação-das-dependências)
  - [Inicialização do MongoDB e do Seed](#-inicialização-do-mongodb-e-do-seed)
  - [Como Rodar a Aplicação](#-como-rodar-a-aplicação)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [API REST](#-api-rest)
- [Testes](#-testes)
- [Documentação Utilizada](#-documentação-utilizada)
- [Autores](#-autores)
- [Contribuição](#-contribuição)
- [Agradecimentos](#-agradecimentos)
- [Licença](#-licença)

---

## 🔗 Links Úteis

* 🚀 **Repositório:** [github.com/MateusRibasMarques/Pokedex](https://github.com/MateusRibasMarques/Pokedex)
  > 💻 **Descrição:** Código-fonte completo do front-end, do back-end, do script SQL e da documentação.
* 📖 **Contrato da API:** [docs/api-contract.md](docs/api-contract.md)
  > 📚 **Descrição:** Especificação de endpoints, payloads, validações e códigos de erro da API REST.
* 🗄️ **Script de origem dos dados:** [database/Script_Pokedex.sql](database/Script_Pokedex.sql)
  > 🧬 **Descrição:** Script SQL oficial com os 151 Pokémon, tipos e relações utilizados para gerar o seed.

---

## 📝 Sobre o Projeto

A **Pokédex** nasceu como resposta à Atividade 04 da disciplina de DIAW. O objetivo era construir uma aplicação capaz de **listar e manipular um catálogo de Pokémon**, exercitando na prática:

- **Por que existe** — para consolidar os conceitos de React, consumo de API REST, Spring Boot, MongoDB e documentação técnica em um projeto único.
- **Qual problema resolve** — oferece uma forma simples, rápida e visual de consultar dados de Pokémon sem depender de planilhas ou consultas manuais ao banco.
- **Qual o contexto** — projeto acadêmico, desenvolvido em grupo, com foco em boas práticas de arquitetura, validação e testes.
- **Onde pode ser usado** — como base de estudo para CRUDs full stack, como exemplo de integração React ↔ Spring Boot e como catálogo pessoal de Pokémon.

O diferencial está na combinação de uma **interface temática e acessível** com um **back-end enxuto e bem separado em camadas**. O catálogo já vem populado com os **151 Pokémon da primeira geração**, mas o usuário pode criar, editar e excluir registros livremente.

> [!NOTE]
> O back-end atribui automaticamente ao novo Pokémon o **maior ID existente + 1** (ou `1` se a coleção estiver vazia), preservando a numeração da Pokédex.

---

## ✨ Principais Funcionalidades

- 🔎 **Busca inteligente:** pesquisa por **nome** (ignorando acentos e maiúsculas) ou por **número** da Pokédex.
- 🎨 **Filtro por tipo:** combina o filtro de tipo com a busca textual para refinar os resultados.
- 📋 **Lista completa:** exibe número, nome, sprite oficial e tipos com cores características.
- 📖 **Detalhes expansíveis:** ao clicar em um Pokémon, são exibidos os seis atributos (HP, Ataque, Defesa, Ataque Especial, Defesa Especial e Velocidade).
- ➕ **Cadastro (Create):** formulário validado com nome, seis stats obrigatórios (1–255) e até dois tipos.
- ✏️ **Edição (Update):** reaproveita o formulário com os dados atuais e preserva o ID do Pokémon.
- 🗑️ **Exclusão (Delete):** confirmação antes de remover e feedback de erro em caso de falha.
- 🚫 **Validação de duplicidade:** impede nomes repetidos, sem diferenciar maiúsculas de minúsculas.
- 🧩 **Seed automático:** carrega os 151 Pokémon iniciais a partir de `pokedex.json` na primeira execução.
- 🌐 **API REST documentada:** respostas padronizadas, códigos HTTP corretos e mensagens de erro claras.
- ♿ **Acessibilidade básica:** uso de `aria-expanded`, `aria-controls`, `role="alert"` e foco automático no formulário.
- 📱 **Layout responsivo:** interface centralizada com identidade visual de Pokédex, adaptada a diferentes larguras de tela.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end

* **Framework/Library:** [React 19.3](https://react.dev/)
* **Linguagem:** JavaScript (ES Modules) + JSX
* **Build Tool:** [Vite 8.3](https://vite.dev/)
* **Estilização:** CSS Modules (arquivos `*.module.css`)
* **Linting:** [oxlint](https://oxc.rs/docs/guide/usage/linter)
* **Comunicação HTTP:** Fetch API nativa
* **Imagens:** sprites oficiais servidos pelo repositório [PokeAPI/sprites](https://github.com/PokeAPI/sprites)

### 🖥️ Back-end

* **Linguagem/Runtime:** Java 21 (JDK)
* **Framework:** [Spring Boot 3.3.5](https://spring.io/projects/spring-boot)
* **Persistência:** Spring Data MongoDB
* **Banco de dados:** [MongoDB Atlas](https://www.mongodb.com/atlas) (ou MongoDB local)
* **Validação:** Jakarta Bean Validation (`@NotBlank`, `@NotNull`, `@Min`, `@Max`, `@Size`)
* **Build:** Maven (com Maven Wrapper)
* **Testes:** JUnit 5, Mockito e Spring MockMvc

### ⚙️ Infraestrutura & DevOps

* **Versionamento:** Git + GitHub
* **CI/CD:** GitHub Actions (opcional — o projeto está pronto para pipelines de build/teste)
* **Configuração:** variáveis de ambiente carregadas por `.env`

---

## 🏗 Arquitetura

O projeto adota uma arquitetura **cliente-servidor em camadas**, com separação clara entre a SPA (Single Page Application) e a API REST. No back-end, o padrão é o **MVC enxuto do Spring**, complementado por **DTOs**, **Mapper** e **Service Layer**.

### Visão geral

```mermaid
flowchart LR
    U([Usuário]) -->|navegador| FE["Front-end React + Vite<br/>SPA na porta 5173"]
    FE -->|"HTTP JSON /api (proxy em dev)"| BE["Back-end Spring Boot<br/>API REST na porta 8080"]
    BE --> SVC[PokemonService<br/>regras de negócio]
    SVC --> MAP[PokemonMapper<br/>Entity ↔ DTO]
    SVC --> REPO[PokemonRepository]
    REPO --> DB[(MongoDB Atlas<br/>coleção pokemons)]
    SEED[DataSeeder] -->|151 documentos iniciais| DB
    FE -.->|sprites| POKEAPI[PokeAPI/sprites]
```

**Por que essa arquitetura?**

- **Front-end desacoplado:** a SPA consome a API por HTTP, permitindo hospedar front-end e back-end separadamente.
- **Camadas bem definidas:** controller recebe e devolve DTOs; service concentra regras (duplicidade, próximo ID); repository isola o acesso ao MongoDB.
- **Modelo orientado a documentos:** stats e tipos são **incorporados** ao documento do Pokémon, evitando joins e simplificando a leitura.
- **Tratamento centralizado de erros:** `@RestControllerAdvice` garante respostas JSON consistentes para 400, 404, 409 e 500.

### Back-end em camadas

| Camada | Pacote | Responsabilidade |
| --- | --- | --- |
| **Controller** | `com.pokedex.pokemon.controller` | Expõe os endpoints REST, valida o corpo e monta o `Location` no `201 Created`. |
| **Service** | `com.pokedex.pokemon.service` | Regras de negócio: nome normalizado, detecção de duplicidade, geração do próximo ID e verificação de existência. |
| **Mapper** | `com.pokedex.pokemon.mapper` | Converte `PokemonRequest` → `Pokemon` e `Pokemon` → `PokemonResponse`. |
| **Repository** | `com.pokedex.pokemon.repository` | Interface `MongoRepository` com consultas derivadas (`existsByNameIgnoreCase`, `findFirstByOrderByIdDesc`). |
| **Model** | `com.pokedex.pokemon.model` | Entidades `Pokemon`, `Stats` e `PokemonType` anotadas para o MongoDB. |
| **DTO** | `com.pokedex.pokemon.dto` | Records de entrada e saída, com validações declarativas. |
| **Common** | `com.pokedex.common` | Exceções de domínio (`ResourceNotFoundException`, `DuplicateResourceException`), `ApiError` e handler global. |
| **Config** | `com.pokedex.config` | CORS configurável e `DataSeeder` para carga inicial. |

**Padrões adotados:** Repository, Service Layer, DTO, Mapper, Dependency Injection e Global Exception Handler.

### Modelo de dados

O MongoDB armazena **um documento por Pokémon** na coleção `pokemons`. O ID do documento é o próprio número da Pokédex. Stats e tipos são incorporados ao documento:

```mermaid
erDiagram
    POKEMON {
        int id PK "número da Pokédex"
        string name "nome único (case-insensitive)"
        object stats "seis atributos embutidos"
        array types "0 a 2 tipos {id, name}"
    }
    STATS {
        int hp
        int attack
        int defense
        int specialAttack
        int specialDefense
        int speed
    }
    POKEMON ||--|| STATS : incorpora
```

**Decisões e trade-offs:**

- ✅ Leitura de um Pokémon em uma única consulta, sem `join`.
- ✅ Tipos são copiados para o documento (`{ id, name }`), preservando nomes mesmo em registros legados.
- ⚠️ Não há normalização da tabela de tipos; a lista canônica vive no front-end (`pokemonTypes.js`) e é validada pelo intervalo de IDs (0–17) na API.
- ⚠️ O ID é gerado por “maior ID + 1”, o que é suficiente para o escopo acadêmico, mas não é atômico sob concorrência alta.

### Fluxo de uma requisição

```mermaid
sequenceDiagram
    participant U as Usuário
    participant R as React (Home)
    participant A as API Spring Boot
    participant S as PokemonService
    participant M as MongoDB

    U->>R: Preenche o formulário e clica em "Salvar"
    R->>A: POST /api/pokemons (JSON)
    A->>A: Valida o corpo (@Valid)
    A->>S: create(PokemonRequest)
    S->>M: existsByNameIgnoreCase(nome)?
    alt Nome duplicado
        M-->>S: true
        S-->>A: DuplicateResourceException
        A-->>R: 409 Conflict + ApiError
        R-->>U: Exibe a mensagem de erro
    else Nome disponível
        S->>M: findFirstByOrderByIdDesc()
        M-->>S: último Pokémon
        S->>M: save(novo Pokémon com id + 1)
        M-->>S: documento salvo
        S-->>A: PokemonResponse
        A-->>R: 201 Created + Location
        R->>A: GET /api/pokemons (recarrega a lista)
        R-->>U: Lista atualizada
    end
```

---

## 🔧 Instalação e Execução

### Pré-requisitos

* **Java JDK 21** (ou superior) — o `pom.xml` define `java.version=21`.
* **Maven 3.9+** — ou use o **Maven Wrapper** (`mvnw` / `mvnw.cmd`) incluído no projeto.
* **Node.js 20.19+** ou **22.12+** e **npm** — exigência do Vite 8.
* **MongoDB Atlas** (recomendado) ou uma instância local do MongoDB.
* **Git** para clonar o repositório.

### 🔑 Variáveis de Ambiente

O back-end lê as configurações de variáveis de ambiente. O arquivo de exemplo fica na **raiz do projeto** (`.env.example`).

| Variável | Obrigatória | Descrição | Exemplo |
| :--- | :---: | :--- | :--- |
| `MONGODB_URI` | ✅ | String de conexão do MongoDB Atlas/local. | `mongodb+srv://user:pass@cluster.mongodb.net/pokedex?retryWrites=true&w=majority` |
| `MONGODB_DATABASE` | ❌ | Nome do banco. Padrão: `pokedex`. | `pokedex` |
| `PORT` | ❌ | Porta do back-end. Padrão: `8080`. | `8080` |
| `SEED_ENABLED` | ❌ | Ativa a carga inicial dos 151 Pokémon. Padrão: `true`. | `true` |
| `CORS_ORIGINS` | ❌ | Origens permitidas, separadas por vírgula. Padrão: `http://localhost:5173`. | `http://localhost:5173` |

**Front-end (opcional):** crie um `.env.local` dentro de `FrontEnd/` apenas se o front-end for chamar a API diretamente (sem proxy do Vite):

```env
# Base completa da API, incluindo /api
VITE_API_URL=http://localhost:8080/api
```

> [!IMPORTANT]
> Sem `VITE_API_URL`, o front-end usa `/api` e o **proxy do Vite** encaminha as requisições para `http://localhost:8080`. Nesse caso, não é necessário configurar CORS em desenvolvimento.

**Configuração do MongoDB Atlas:**

1. Crie um cluster e um usuário de banco com permissão de leitura/escrita.
2. Adicione seu IP à lista de acesso de rede do Atlas.
3. Na raiz do projeto, copie o arquivo de exemplo:

```bash
cp .env.example .env
```

4. Edite `.env` com a string de conexão real. Codifique caracteres reservados da senha e mantenha o arquivo fora do Git (já contemplado no `.gitignore`).

### 📦 Instalação das Dependências

```bash
# 1. Clone o repositório
git clone https://github.com/MateusRibasMarques/Pokedex.git
cd Pokedex

# 2. Front-end
cd FrontEnd
npm ci
cd ..

# 3. Back-end (baixa as dependências Maven)
cd BackEnd
./mvnw clean install
cd ..
```

> No Windows, use `mvnw.cmd clean install` no lugar de `./mvnw`.

### 💾 Inicialização do MongoDB e do Seed

Não é necessário criar a coleção manualmente. O `DataSeeder` lê `BackEnd/src/main/resources/seed/pokedex.json` na inicialização e insere os Pokémon que ainda não existem.

- Com `SEED_ENABLED=true` (padrão), a primeira execução em um banco vazio carrega **os 151 Pokémon originais**.
- O seed **preserva documentos existentes** e apenas insere IDs ausentes.
- Para usar o CRUD em um catálogo já populado, recomenda-se definir `SEED_ENABLED=false` e reiniciar o back-end.

Os dados foram convertidos do script oficial [`database/Script_Pokedex.sql`](database/Script_Pokedex.sql), usando as tabelas `Pokemon`, `Types` e `Rel_Pokemon_Type`.

### ⚡ Como Rodar a Aplicação

Abra **dois terminais** na raiz do repositório.

#### Terminal 1 — Back-end (Spring Boot)

```bash
cd BackEnd
set -a
. ./.env
set +a
./mvnw spring-boot:run
```

> **PowerShell (Windows):** carregue o `.env` antes de iniciar:
>
> ```powershell
> cd BackEnd
> Get-Content .env | ForEach-Object {
>   if ($_ -match '^\s*([^#=]+)=(.*)$') { Set-Item "Env:$($matches[1])" $matches[2] }
> }
> .\mvnw.cmd spring-boot:run
> ```

🚀 A API estará disponível em **http://localhost:8080**. Teste com:

```bash
curl http://localhost:8080/api/pokemons
```

#### Terminal 2 — Front-end (React + Vite)

```bash
cd FrontEnd
npm run dev
```

🎨 A aplicação estará disponível em **http://localhost:5173** (ou na porta exibida pelo Vite). O proxy `/api` encaminha as chamadas ao back-end em `http://localhost:8080`.

> 💡 **Dica:** se preferir executar o back-end sem carregar variáveis no shell, configure `MONGODB_URI` como variável de ambiente do sistema ou no arquivo `application.yml` (não versionado com credenciais).

---

## 🚀 Deploy

O projeto pode ser publicado separando o **front-end estático** do **back-end Java**.

1. **Gerar os artefatos:**

```bash
# Front-end: gera a pasta FrontEnd/dist com arquivos estáticos
cd FrontEnd
npm run build

# Back-end: gera o JAR executável em BackEnd/target
cd ../BackEnd
./mvnw clean package
```

2. **Configurar o back-end em produção:**

Defina as variáveis `MONGODB_URI`, `MONGODB_DATABASE`, `PORT`, `SEED_ENABLED` e `CORS_ORIGINS` no provedor escolhido (Railway, Render, Fly.io, AWS, etc.). Em `CORS_ORIGINS`, informe a URL pública do front-end.

3. **Executar o back-end:**

```bash
java -jar BackEnd/target/pokedex-api-0.0.1-SNAPSHOT.jar
```

4. **Publicar o front-end:**

Hospede a pasta `FrontEnd/dist` em **Vercel**, **Netlify**, **GitHub Pages** ou um servidor Nginx. Configure `VITE_API_URL` no momento do build:

```env
VITE_API_URL=https://sua-api.exemplo.com/api
```

> [!WARNING]
> Ao usar um domínio diferente para o front-end, não esqueça de incluí-lo em `CORS_ORIGINS` no back-end.

---

## 📂 Estrutura de Pastas

```text
.
├── .env.example                  # 🧩 Exemplo das variáveis de ambiente (sem credenciais)
├── .gitignore                    # 🧹 Ignora .env, target/ e arquivos locais
├── README.md                     # 📘 Documentação principal
├── database/
│   └── Script_Pokedex.sql        # 🗄️ Script SQL oficial (fonte dos 151 Pokémon)
├── docs/
│   ├── api-contract.md           # 📄 Contrato completo da API REST
│   └── assets/
│       ├── logo.svg              # 🖼️ Logo do projeto
│       └── preview.svg           # 🖥️ Prévia ilustrativa da interface
│
├── BackEnd/                      # ☕ API REST em Spring Boot
│   ├── mvnw / mvnw.cmd           # 🔧 Maven Wrapper
│   ├── pom.xml                   # 📦 Dependências e build
│   └── src/
│       ├── main/
│       │   ├── java/com/pokedex/
│       │   │   ├── PokedexApplication.java
│       │   │   ├── common/       # 💥 Exceções, ApiError e GlobalExceptionHandler
│       │   │   ├── config/       # ⚙️ CorsConfig e DataSeeder
│       │   │   └── pokemon/
│       │   │       ├── controller/   # 🎮 Endpoints REST
│       │   │       ├── dto/          # ✉️ PokemonRequest e PokemonResponse
│       │   │       ├── mapper/       # 🔄 Entity ↔ DTO
│       │   │       ├── model/        # 🧬 Pokémon, Stats e PokemonType
│       │   │       ├── repository/   # 🗄️ MongoRepository
│       │   │       └── service/      # ⚙️ Regras de negócio
│       │   └── resources/
│       │       ├── application.yml   # 🔧 Configuração da aplicação
│       │       └── seed/
│       │           └── pokedex.json  # 🌱 Carga inicial com 151 Pokémon
│       └── test/java/com/pokedex/pokemon/
│           ├── PokemonControllerTest.java  # 🧪 Testes de contrato HTTP
│           └── PokemonServiceTest.java     # 🧪 Testes de regras de negócio
│
└── FrontEnd/                     # ⚛️ SPA em React + Vite
    ├── index.html
    ├── package.json              # 📦 Dependências e scripts
    ├── vite.config.js            # ⚙️ Proxy /api → localhost:8080
    ├── public/                   # 🖼️ Favicon, ícones e imagens estáticas
    └── src/
        ├── main.jsx              # 🚀 Bootstrap do React
        ├── App.jsx               # 🧩 Componente raiz
        ├── components/
        │   ├── pokemon-form/     # 📝 Formulário de cadastro/edição
        │   ├── pokemon-item/     # 🃏 Card expansível do Pokémon
        │   └── serach-bar/       # 🔎 Barra de busca e filtro por tipo
        ├── data/
        │   ├── pokemonTypes.js   # 🧾 Lista canônica de tipos
        │   └── typeColors.js     # 🎨 Cores por tipo
        ├── pages/
        │   └── home/             # 🏠 Página principal e orquestração de estado
        └── services/
            └── pokemonApi.js     # 🔌 Cliente HTTP da API
```

---

## 🎥 Demonstração

Interface temática com identidade visual inspirada no dispositivo Pokédex: fundo vermelho, lente azul, LEDs de status e cartões claros para os Pokémon.

<div align="center">
  <img src="docs/assets/preview.svg" alt="Prévia ilustrativa da interface da Pokédex" width="760px"/>
</div>

| Tela | Descrição |
| :---: | :--- |
| **Home / Lista** | Lista dos Pokémon com número, nome, sprite e contador de resultados. |
| **Busca e Filtros** | Alternância entre busca por nome e por número, além do filtro por tipo. |
| **Detalhes** | Card expandido com tipos coloridos e os seis atributos. |
| **Cadastro / Edição** | Formulário validado com nome, stats e até dois tipos. |

> [!TIP]
> A imagem acima é uma **prévia ilustrativa** criada em SVG. Para usar capturas reais, salve os prints em `docs/assets/screenshots/` e substitua o `src` da imagem. Prefira PNGs otimizados ou GIFs hospedados em CDN/GitHub Pages para evitar links quebrados.

### 💻 Exemplo de uso da API

```bash
# Lista todos os Pokémon
curl http://localhost:8080/api/pokemons

# Consulta um Pokémon específico
curl http://localhost:8080/api/pokemons/25

# Cria um novo Pokémon
curl -X POST http://localhost:8080/api/pokemons \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Eevee",
    "stats": {
      "hp": 55, "attack": 55, "defense": 50,
      "specialAttack": 45, "specialDefense": 65, "speed": 55
    },
    "types": [{ "id": 1, "name": "Normal" }]
  }'
```

**Resposta esperada (201 Created):**

```json
{
  "id": 152,
  "name": "Eevee",
  "stats": {
    "hp": 55,
    "attack": 55,
    "defense": 50,
    "specialAttack": 45,
    "specialDefense": 65,
    "speed": 55
  },
  "types": [{ "id": 1, "name": "Normal" }]
}
```

**Exemplo de erro (404 Not Found):**

```json
{
  "timestamp": "2026-12-01T12:00:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Pokémon 999 não encontrado",
  "path": "/api/pokemons/999"
}
```

---

## 🔌 API REST

Base local: `http://localhost:8080/api/pokemons`.

| Método | Rota | Corpo | Sucesso |
| :---: | :--- | :--- | :--- |
| `GET` | `/api/pokemons` | — | `200 OK` com a lista ordenada por ID |
| `GET` | `/api/pokemons/{id}` | — | `200 OK` com o Pokémon |
| `POST` | `/api/pokemons` | Pokémon sem `id` | `201 Created` + cabeçalho `Location` |
| `PUT` | `/api/pokemons/{id}` | Pokémon sem `id` | `200 OK` com o Pokémon atualizado |
| `DELETE` | `/api/pokemons/{id}` | — | `204 No Content` |

**Códigos de erro:** `400` para corpo inválido, `404` para ID inexistente, `409` para nome duplicado e `500` para falhas inesperadas. O contrato completo está em [`docs/api-contract.md`](docs/api-contract.md).

---

## 🧪 Testes

### Back-end

Os testes cobrem as regras de negócio e o contrato HTTP da API:

```bash
cd BackEnd
./mvnw test
```

* **`PokemonServiceTest`** — geração do próximo ID, normalização de nome, bloqueio de duplicidade, atualização e `404`.
* **`PokemonControllerTest`** — `GET` por ID, envelope de erro, validação, limite de dois tipos, conflito e `201 Created` com `Location`.

*Ferramentas: JUnit 5, Mockito e Spring MockMvc.*

### Front-end

O front-end não possui suíte de testes unitários; a verificação é feita por lint e build de produção:

```bash
cd FrontEnd
npm run lint
npm run build
```

> [!NOTE]
> `npm run build` também valida a resolução de imports e a geração do bundle final em `FrontEnd/dist`.

---

## 🔗 Documentação Utilizada

* 📖 **React:** [Documentação oficial](https://react.dev/reference/react)
* 📖 **Vite:** [Guia de configuração](https://vite.dev/config/)
* 📖 **Spring Boot:** [Documentação oficial](https://docs.spring.io/spring-boot/docs/current/reference/html/)
* 📖 **Spring Data MongoDB:** [Referência](https://docs.spring.io/spring-data/mongodb/docs/current/reference/html/)
* 📖 **MongoDB Atlas:** [Documentação oficial](https://www.mongodb.com/docs/atlas/)
* 📖 **Jakarta Bean Validation:** [Especificação](https://beanvalidation.org/)
* 📖 **PokeAPI Sprites:** [Repositório de sprites](https://github.com/PokeAPI/sprites)
* 📖 **Conventional Commits:** [Padrão de mensagens de commit](https://www.conventionalcommits.org/en/v1.0.0/)
* 📄 **Contrato interno da API:** [`docs/api-contract.md`](docs/api-contract.md)

---

## 👥 Autores

| 👤 Nome | 🖼️ Foto | :octocat: GitHub | 💼 LinkedIn | 📤 Gmail |
|---------|----------|-----------------|-------------|-----------|
| João Pedro | <div align="center"><img src="docs/assets/logo.svg" width="70px" height="70px"></div> | <div align="center">—</div> | <div align="center">—</div> | <div align="center"><a href="mailto:jplisboa.dev@gmail.com"><img src="https://joaopauloaramuni.github.io/image/gmail3.png" width="50px" height="50px"></a></div> |
| Mateus Ribas Marques | <div align="center"><img src="docs/assets/logo.svg" width="70px" height="70px"></div> | <div align="center"><a href="https://github.com/MateusRibasMarques"><img src="https://joaopauloaramuni.github.io/image/github6.png" width="50px" height="50px"></a></div> | <div align="center">—</div> | <div align="center"><a href="mailto:1583479@sga.pucminas.br"><img src="https://joaopauloaramuni.github.io/image/gmail3.png" width="50px" height="50px"></a></div> |

> [!TIP]
> 💡 Substitua as imagens de avatar e os links de LinkedIn pelos perfis reais dos integrantes.

---

## 🤝 Contribuição

1. Faça um **fork** do projeto.
2. Crie uma branch para sua feature:

```bash
git checkout -b feature/minha-feature
```

3. Commit seguindo o padrão [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/):

```bash
git commit -m "feat: adiciona filtro por geração"
```

4. Envie a branch:

```bash
git push origin feature/minha-feature
```

5. Abra um **Pull Request** descrevendo a mudança e evidências de teste.

> [!IMPORTANT]
> Mantenha o padrão de código existente, execute `npm run lint`/`npm run build` no front-end e `./mvnw test` no back-end antes de abrir o PR. Nunca comite o arquivo `.env` com credenciais.

---

## 🙏 Agradecimentos

* [**Engenharia de Software — PUC Minas**](https://www.instagram.com/engsoftwarepucminas/) — pelo suporte institucional e estrutura acadêmica.
* [**Prof. Dr. João Paulo Aramuni**](https://github.com/joaopauloaramuni) — pelos ensinamentos de Arquitetura de Software, boas práticas e documentação.
* [**PokeAPI**](https://pokeapi.co/) — pela disponibilização dos sprites oficiais utilizados na interface.
* [**MongoDB**](https://www.mongodb.com/) — pela plataforma Atlas e documentação de referência.
* [**Comunidade Spring**](https://spring.io/community) — pelo ecossistema e materiais de apoio.

---

## 📄 Licença

Projeto desenvolvido para fins **acadêmicos** na disciplina de **Desenvolvimento de Interfaces de Aplicações Web (DIAW)** da PUC Minas.

O código pode ser estudado e reutilizado para aprendizado, com atribuição aos autores. Para outros usos, entre em contato com os responsáveis.

---
