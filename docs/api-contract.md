# Contrato da API Pokédex

A base local é `http://localhost:8080/api/pokemons`. Pelo proxy de desenvolvimento do Vite, use `/api/pokemons`. Envie `Content-Type: application/json` no POST e no PUT.

| Método e caminho | Corpo da requisição | Resposta de sucesso |
| --- | --- | --- |
| `GET /api/pokemons` | — | 200, array de Pokémon em ordem crescente de ID. Uma coleção vazia retorna `[]`. |
| `GET /api/pokemons/{id}` | — | 200, Pokémon solicitado. |
| `POST /api/pokemons` | Pokémon sem `id` | 201, Pokémon criado com `id`, e `Location` para o recurso. |
| `PUT /api/pokemons/{id}` | Pokémon sem `id` | 200, Pokémon atualizado com o mesmo ID. |
| `DELETE /api/pokemons/{id}` | — | 204, sem corpo. |

## Cadastro e edição

O PUT recebe o conjunto completo de campos, assim como o POST. O ID da edição vem do caminho. O backend atribui o ID para novos registros.

```json
{
  "name": "Pokémon de exemplo",
  "stats": {
    "hp": 45,
    "attack": 49,
    "defense": 49,
    "specialAttack": 65,
    "specialDefense": 65,
    "speed": 45
  },
  "types": [
    { "id": 4, "name": "Grass" },
    { "id": 8, "name": "Poison" }
  ]
}
```

- `name` deve ser preenchido. O backend remove espaços das extremidades e verifica duplicidade sem distinguir maiúsculas de minúsculas. Na edição, a verificação ignora o próprio registro.
- `stats` e os seis campos são obrigatórios. Envie inteiros de 1 a 255.
- `types` pode ser omitido, ser nulo ou conter de zero a dois itens. Cada item exige um `id` inteiro de 0 a 17 e um `name` preenchido. Para novas seleções, o frontend usa os pares do SQL oficial. Na edição, os pares já gravados ficam disponíveis pelo nome para preservar os tipos de documentos legados. O formulário impede repetir o mesmo nome de tipo. A API valida o intervalo do ID e o preenchimento do nome.
- As respostas usam os mesmos campos e acrescentam `id` numérico. Tipos ausentes são devolvidos como `[]`. Um documento legado sem stats pode retornar `stats: null`; o formulário exige stats completas para salvá-lo.

## Erros

| Status | Condição |
| --- | --- |
| 400 | Corpo inválido ou campos que não passam na validação. |
| 404 | ID inexistente no GET por ID, PUT ou DELETE. |
| 409 | Nome já usado por outro registro no POST ou PUT. |
| 500 | Falha inesperada no backend. |

Os erros tratados pelo controller retornam um objeto JSON com `timestamp`, `status`, `error`, `message` e `path`. Exemplo para um ID ausente:

```json
{
  "timestamp": "2026-12-01T12:00:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Pokémon 999 não encontrado",
  "path": "/api/pokemons/999"
}
```

A interface exibe `message` quando a API a fornece.
