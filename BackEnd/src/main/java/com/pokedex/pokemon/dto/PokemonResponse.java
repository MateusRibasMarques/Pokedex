package com.pokedex.pokemon.dto;

import java.util.List;

public record PokemonResponse(
        Integer id,
        String name,
        StatsResponse stats,
        List<PokemonTypeResponse> types) {

    public record StatsResponse(
            Integer hp,
            Integer attack,
            Integer defense,
            Integer specialAttack,
            Integer specialDefense,
            Integer speed) {
    }

    public record PokemonTypeResponse(Integer id, String name) {
    }
}
