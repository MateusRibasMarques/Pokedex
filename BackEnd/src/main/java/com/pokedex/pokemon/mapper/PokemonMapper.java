package com.pokedex.pokemon.mapper;

import java.util.List;
import java.util.Locale;

import com.pokedex.pokemon.dto.PokemonRequest;
import com.pokedex.pokemon.dto.PokemonResponse;
import com.pokedex.pokemon.model.Pokemon;
import com.pokedex.pokemon.model.PokemonType;
import com.pokedex.pokemon.model.Stats;
import org.springframework.stereotype.Component;

@Component
public class PokemonMapper {

    public PokemonResponse toResponse(Pokemon pokemon) {
        Stats stats = pokemon.getStats();
        PokemonResponse.StatsResponse statsResponse = stats == null
                ? null
                : new PokemonResponse.StatsResponse(
                        stats.getHp(),
                        stats.getAttack(),
                        stats.getDefense(),
                        stats.getSpecialAttack(),
                        stats.getSpecialDefense(),
                        stats.getSpeed());

        List<PokemonResponse.PokemonTypeResponse> types = pokemon.getTypes() == null
                ? List.of()
                : pokemon.getTypes().stream()
                        .map(type -> new PokemonResponse.PokemonTypeResponse(type.getId(), type.getName()))
                        .toList();

        return new PokemonResponse(pokemon.getId(), pokemon.getName(), statsResponse, types);
    }

    public Pokemon toEntity(Integer id, PokemonRequest request) {
        PokemonRequest.StatsRequest sourceStats = request.stats();
        Stats stats = new Stats(
                sourceStats.hp(),
                sourceStats.attack(),
                sourceStats.defense(),
                sourceStats.specialAttack(),
                sourceStats.specialDefense(),
                sourceStats.speed());

        List<PokemonType> types = request.types() == null
                ? List.of()
                : request.types().stream()
                        .map(type -> new PokemonType(type.id(), normalizeTypeName(type.name())))
                        .toList();

        return new Pokemon(id, request.name().trim(), stats, types);
    }

    private String normalizeTypeName(String name) {
        String normalized = name.trim();
        return normalized.substring(0, 1).toUpperCase(Locale.ROOT) + normalized.substring(1);
    }
}
