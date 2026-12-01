package com.pokedex.pokemon;

import java.util.List;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.pokedex.common.DuplicateResourceException;
import com.pokedex.common.GlobalExceptionHandler;
import com.pokedex.common.ResourceNotFoundException;
import com.pokedex.pokemon.controller.PokemonController;
import com.pokedex.pokemon.dto.PokemonRequest;
import com.pokedex.pokemon.dto.PokemonResponse;
import com.pokedex.pokemon.service.PokemonService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.context.annotation.Import;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.when;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(PokemonController.class)
@Import(GlobalExceptionHandler.class)
class PokemonControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @MockBean
    private PokemonService pokemonService;

    @Test
    void getByIdReturnsPokemon() throws Exception {
        when(pokemonService.findById(25)).thenReturn(new PokemonResponse(
                25,
                "Pikachu",
                new PokemonResponse.StatsResponse(35, 55, 30, 50, 40, 90),
                List.of(new PokemonResponse.PokemonTypeResponse(5, "Electric"))));

        mockMvc.perform(get("/api/pokemons/25"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value(25))
                .andExpect(jsonPath("$.name").value("Pikachu"))
                .andExpect(jsonPath("$.types[0].name").value("Electric"));
    }

    @Test
    void getMissingPokemonReturnsErrorEnvelope() throws Exception {
        when(pokemonService.findById(999))
                .thenThrow(new ResourceNotFoundException("Pokémon 999 não encontrado"));

        mockMvc.perform(get("/api/pokemons/999"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.status").value(404))
                .andExpect(jsonPath("$.message").value("Pokémon 999 não encontrado"))
                .andExpect(jsonPath("$.path").value("/api/pokemons/999"));
    }

    @Test
    void invalidRequestReturnsBadRequestEnvelope() throws Exception {
        String body = """
                {
                  "name": " ",
                  "stats": {
                    "hp": 35, "attack": 55, "defense": 30,
                    "specialAttack": 50, "specialDefense": 40, "speed": 90
                  },
                  "types": []
                }
                """;

        mockMvc.perform(post("/api/pokemons")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(objectMapper.readTree(body))))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.message").isNotEmpty())
                .andExpect(jsonPath("$.path").value("/api/pokemons"));
    }

    @Test
    void requestWithMoreThanTwoTypesReturnsBadRequest() throws Exception {
        String body = """
                {
                  "name": "Eevee",
                  "stats": {
                    "hp": 55, "attack": 55, "defense": 50,
                    "specialAttack": 45, "specialDefense": 65, "speed": 55
                  },
                  "types": [
                    {"id": 5, "name": "Electric"},
                    {"id": 10, "name": "Rock"},
                    {"id": 11, "name": "Ground"}
                  ]
                }
                """;

        mockMvc.perform(post("/api/pokemons")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400));
    }

    @Test
    void duplicateNameReturnsConflict() throws Exception {
        String body = """
                {
                  "name": "Pikachu",
                  "stats": {
                    "hp": 35, "attack": 55, "defense": 30,
                    "specialAttack": 50, "specialDefense": 40, "speed": 90
                  },
                  "types": [{"id": 5, "name": "Electric"}]
                }
                """;
        when(pokemonService.create(any(PokemonRequest.class)))
                .thenThrow(new DuplicateResourceException("Já existe um Pokémon com o nome Pikachu"));

        mockMvc.perform(post("/api/pokemons")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isConflict())
                .andExpect(jsonPath("$.status").value(409));
    }

    @Test
    void createReturnsCreatedAndLocationHeader() throws Exception {
        String body = """
                {
                  "name": "Eevee",
                  "stats": {
                    "hp": 55, "attack": 55, "defense": 50,
                    "specialAttack": 45, "specialDefense": 65, "speed": 55
                  },
                  "types": []
                }
                """;
        when(pokemonService.create(any(PokemonRequest.class))).thenReturn(new PokemonResponse(
                152,
                "Eevee",
                new PokemonResponse.StatsResponse(55, 55, 50, 45, 65, 55),
                List.of()));

        mockMvc.perform(post("/api/pokemons")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isCreated())
                .andExpect(header().string("Location", "http://localhost/api/pokemons/152"))
                .andExpect(jsonPath("$.id").value(152));
    }
}
