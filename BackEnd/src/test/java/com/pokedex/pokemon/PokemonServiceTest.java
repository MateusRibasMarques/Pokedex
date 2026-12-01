package com.pokedex.pokemon;

import java.util.List;
import java.util.Optional;

import com.pokedex.common.DuplicateResourceException;
import com.pokedex.common.ResourceNotFoundException;
import com.pokedex.pokemon.dto.PokemonRequest;
import com.pokedex.pokemon.mapper.PokemonMapper;
import com.pokedex.pokemon.model.Pokemon;
import com.pokedex.pokemon.model.Stats;
import com.pokedex.pokemon.repository.PokemonRepository;
import com.pokedex.pokemon.service.PokemonService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class PokemonServiceTest {

    @Mock
    private PokemonRepository pokemonRepository;

    private PokemonService pokemonService;

    @BeforeEach
    void setUp() {
        pokemonService = new PokemonService(pokemonRepository, new PokemonMapper());
    }

    @Test
    void createUsesNextIdAndNormalizesName() {
        PokemonRequest request = request(" Eevee ", List.of());
        when(pokemonRepository.existsByNameIgnoreCase("Eevee")).thenReturn(false);
        when(pokemonRepository.findFirstByOrderByIdDesc())
                .thenReturn(Optional.of(new Pokemon(151, "Mew", null, List.of())));
        when(pokemonRepository.save(any(Pokemon.class))).thenAnswer(invocation -> invocation.getArgument(0));

        var created = pokemonService.create(request);

        assertEquals(152, created.id());
        assertEquals("Eevee", created.name());
        verify(pokemonRepository).save(any(Pokemon.class));
    }

    @Test
    void createRejectsDuplicateNameIgnoringCase() {
        when(pokemonRepository.existsByNameIgnoreCase("Pikachu")).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> pokemonService.create(request("Pikachu", List.of())));
        verify(pokemonRepository, never()).findFirstByOrderByIdDesc();
    }

    @Test
    void updateRejectsNameUsedByAnotherPokemon() {
        when(pokemonRepository.existsById(152)).thenReturn(true);
        when(pokemonRepository.existsByNameIgnoreCaseAndIdNot("Pikachu", 152)).thenReturn(true);

        assertThrows(DuplicateResourceException.class, () -> pokemonService.update(152, request(" Pikachu ", List.of())));
        verify(pokemonRepository, never()).save(any(Pokemon.class));
    }

    @Test
    void findByIdThrowsWhenPokemonDoesNotExist() {
        when(pokemonRepository.findById(999)).thenReturn(Optional.empty());

        assertThrows(ResourceNotFoundException.class, () -> pokemonService.findById(999));
    }

    private PokemonRequest request(String name, List<PokemonRequest.PokemonTypeRequest> types) {
        return new PokemonRequest(
                name,
                new PokemonRequest.StatsRequest(1, 2, 3, 4, 5, 6),
                types);
    }
}
