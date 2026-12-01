# Pokédex — Atividade 04

Pokédex com busca por nome ou número, filtro por tipo e detalhes de cada Pokémon. O cadastro, a edição e a exclusão usam a API REST e persistem no MongoDB.

## Stack e estrutura

| Caminho | Tecnologia e responsabilidade |
| --- | --- |
| `FrontEnd/` | React 19 e Vite 8. Contém os componentes, a Home e o cliente da API. |
| `BackEnd/` | Java 17, Spring Boot 3.3.5, Maven e Spring Data MongoDB. Expõe a API REST e inclui a carga inicial. |
| `database/Script_Pokedex.sql` | Fonte dos 151 Pokémon iniciais, dos tipos e das relações entre eles. |
| `docs/api-contract.md` | [Contrato da API](docs/api-contract.md). |

## Configurar o MongoDB Atlas

1. Crie um cluster no Atlas e um usuário de banco com acesso de leitura e escrita ao banco da aplicação.
2. Adicione seu IP de execução à lista de acesso de rede do Atlas.
3. Na raiz do projeto, execute `cp -n BackEnd/.env.example BackEnd/.env`.
4. Em `BackEnd/.env`, configure `MONGODB_URI` com a string SRV do cluster, entre aspas simples para o shell interpretar literalmente caracteres como `&`. Preencha as credenciais localmente e codifique caracteres reservados da senha na URI. Mantenha o arquivo fora do Git.

| Variável | Finalidade |
| --- | --- |
| `MONGODB_URI` | URI de conexão obrigatória. |
| `MONGODB_DATABASE` | Nome do banco. Padrão `pokedex`. |
| `PORT` | Porta do backend. Padrão `8080`, usada pelo proxy de desenvolvimento. |
| `SEED_ENABLED` | Ativa a carga inicial. Padrão `true`. |
| `CORS_ORIGINS` | Origens permitidas para chamadas diretas à API, separadas por vírgula. Padrão `http://localhost:5173`. |

## Executar localmente

Use JDK 17, Maven e Node.js 20.19+ na série 20 ou 22.12+. Confirme que `mvn -v` aponta para Java 17. No macOS com Homebrew, o JDK 17 pode ser selecionado antes de iniciar o backend com `export JAVA_HOME="$(brew --prefix openjdk@17)/libexec/openjdk.jdk/Contents/Home"` e `export PATH="$JAVA_HOME/bin:$PATH"`.

No primeiro terminal, a partir da raiz do repositório:

```sh
cd BackEnd
set -a
. ./.env
set +a
mvn spring-boot:run
```

Em outro terminal, a partir da raiz:

```sh
curl -fsS http://localhost:8080/api/pokemons
cd FrontEnd
npm ci
npm run dev
```

Use `npm ci` para preparar um checkout sem dependências instaladas. Abra o endereço exibido pelo Vite, normalmente `http://localhost:5173`. O Vite encaminha `/api` ao backend na porta 8080 e preserva o host do navegador. Para um frontend hospedado em outra origem que chama a API diretamente, defina `VITE_API_URL` com a base da API, incluindo `/api`, e configure a origem do frontend em `CORS_ORIGINS`.

## Endpoints

| Método | Rota | Sucesso |
| --- | --- | --- |
| GET | `/api/pokemons` | 200 com a lista |
| GET | `/api/pokemons/{id}` | 200 com o Pokémon |
| POST | `/api/pokemons` | 201 com o Pokémon e cabeçalho `Location` |
| PUT | `/api/pokemons/{id}` | 200 com o Pokémon atualizado |
| DELETE | `/api/pokemons/{id}` | 204 sem corpo |

## Origem dos dados e modelagem

O seed em `BackEnd/src/main/resources/seed/pokedex.json` foi convertido do `database/Script_Pokedex.sql` oficial da Atividade 04. A conversão usa as tabelas `Pokemon`, `Types` e `Rel_Pokemon_Type`. A lista de tipos do frontend usa os pares de ID e nome da tabela `Types`. Mew não tem vínculo na tabela de relações e é carregado com `types: []`.

O MongoDB armazena um documento por Pokémon na coleção `pokemons`. O número da Pokédex é o ID do documento. Cada documento incorpora as seis stats e até dois tipos no formato `{ id, name }`. O backend atribui ao cadastro o maior ID existente mais um, ou 1 se a coleção estiver vazia.

Para carregar os dados oficiais, aponte para um banco vazio com `SEED_ENABLED=true` e inicie o backend. Confirme que a API lista os 151 Pokémon iniciais. Em seguida, defina `SEED_ENABLED=false` e reinicie o backend antes de usar o CRUD. Enquanto está ativo, o seed preserva documentos existentes e reinsere IDs iniciais ausentes a cada inicialização. Uma base com dados anteriores conserva seus documentos e IDs de tipo.

## Verificações

Na pasta `FrontEnd`, execute `npm run build` e `npm run lint`. Na pasta `BackEnd`, execute `mvn test` com JDK 17.
