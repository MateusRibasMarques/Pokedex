package com.pokedex.pokemon.dto;

import java.util.List;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public record PokemonRequest(
        @NotBlank String name,
        @NotNull @Valid StatsRequest stats,
        @Size(max = 2) List<@NotNull @Valid PokemonTypeRequest> types) {

    public record StatsRequest(
            @NotNull @Min(1) @Max(255) Integer hp,
            @NotNull @Min(1) @Max(255) Integer attack,
            @NotNull @Min(1) @Max(255) Integer defense,
            @NotNull @Min(1) @Max(255) Integer specialAttack,
            @NotNull @Min(1) @Max(255) Integer specialDefense,
            @NotNull @Min(1) @Max(255) Integer speed) {
    }

    public record PokemonTypeRequest(
            @NotNull @Min(0) @Max(17) Integer id,
            @NotBlank String name) {
    }
}
