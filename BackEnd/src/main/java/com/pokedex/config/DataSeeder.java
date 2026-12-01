package com.pokedex.config;

import java.io.IOException;
import java.util.List;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.pokedex.pokemon.model.Pokemon;
import com.pokedex.pokemon.repository.PokemonRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.core.io.Resource;
import org.springframework.core.io.ResourceLoader;
import org.springframework.dao.DataAccessException;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger logger = LoggerFactory.getLogger(DataSeeder.class);

    private final PokemonRepository pokemonRepository;
    private final ObjectMapper objectMapper;
    private final ResourceLoader resourceLoader;
    private final boolean enabled;

    public DataSeeder(
            PokemonRepository pokemonRepository,
            ObjectMapper objectMapper,
            ResourceLoader resourceLoader,
            @Value("${app.seed.enabled:true}") boolean enabled) {
        this.pokemonRepository = pokemonRepository;
        this.objectMapper = objectMapper;
        this.resourceLoader = resourceLoader;
        this.enabled = enabled;
    }

    @Override
    public void run(String... args) {
        if (!enabled) {
            return;
        }

        Resource seed = resourceLoader.getResource("classpath:seed/pokedex.json");
        if (!seed.exists()) {
            throw new IllegalStateException("Seed file not found: classpath:seed/pokedex.json");
        }

        List<Pokemon> pokemons;
        try {
            pokemons = objectMapper.readValue(seed.getInputStream(), new TypeReference<>() {});
        } catch (IOException exception) {
            throw new IllegalStateException("Could not read classpath:seed/pokedex.json", exception);
        }

        int inserted = 0;
        int existing = 0;
        try {
            for (Pokemon pokemon : pokemons) {
                if (pokemonRepository.existsById(pokemon.getId())) {
                    existing++;
                } else {
                    pokemonRepository.save(pokemon);
                    inserted++;
                }
            }
        } catch (DataAccessException exception) {
            logger.error("Seed: falha ao acessar o MongoDB; verifique a conexão e tente novamente", exception);
            return;
        }

        logger.info("Seed: {} inseridos, {} já existentes", inserted, existing);
    }
}
