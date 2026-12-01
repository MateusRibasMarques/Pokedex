package com.pokedex.pokemon.controller;

import java.util.List;

import com.pokedex.pokemon.dto.PokemonRequest;
import com.pokedex.pokemon.dto.PokemonResponse;
import com.pokedex.pokemon.service.PokemonService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

@RestController
@RequestMapping("/api/pokemons")
public class PokemonController {

    private final PokemonService pokemonService;

    public PokemonController(PokemonService pokemonService) {
        this.pokemonService = pokemonService;
    }

    @GetMapping
    public List<PokemonResponse> findAll() {
        return pokemonService.findAll();
    }

    @GetMapping("/{id}")
    public PokemonResponse findById(@PathVariable Integer id) {
        return pokemonService.findById(id);
    }

    @PostMapping
    public ResponseEntity<PokemonResponse> create(@Valid @RequestBody PokemonRequest request) {
        PokemonResponse created = pokemonService.create(request);
        var location = ServletUriComponentsBuilder.fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.id())
                .toUri();
        return ResponseEntity.created(location).body(created);
    }

    @PutMapping("/{id}")
    public PokemonResponse update(
            @PathVariable Integer id,
            @Valid @RequestBody PokemonRequest request) {
        return pokemonService.update(id, request);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Integer id) {
        pokemonService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
