package com.pokedex.pokemon.service;

import java.util.List;

import com.pokedex.common.DuplicateResourceException;
import com.pokedex.common.ResourceNotFoundException;
import com.pokedex.pokemon.dto.PokemonRequest;
import com.pokedex.pokemon.dto.PokemonResponse;
import com.pokedex.pokemon.mapper.PokemonMapper;
import com.pokedex.pokemon.model.Pokemon;
import com.pokedex.pokemon.repository.PokemonRepository;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

@Service
public class PokemonService {

    private final PokemonRepository pokemonRepository;
    private final PokemonMapper pokemonMapper;

    public PokemonService(PokemonRepository pokemonRepository, PokemonMapper pokemonMapper) {
        this.pokemonRepository = pokemonRepository;
        this.pokemonMapper = pokemonMapper;
    }

    public List<PokemonResponse> findAll() {
        return pokemonRepository.findAll(Sort.by(Sort.Direction.ASC, "id")).stream()
                .map(pokemonMapper::toResponse)
                .toList();
    }

    public PokemonResponse findById(Integer id) {
        return pokemonRepository.findById(id)
                .map(pokemonMapper::toResponse)
                .orElseThrow(() -> new ResourceNotFoundException("Pokémon " + id + " não encontrado"));
    }

    public PokemonResponse create(PokemonRequest request) {
        String normalizedName = request.name().trim();
        if (pokemonRepository.existsByNameIgnoreCase(normalizedName)) {
            throw new DuplicateResourceException("Já existe um Pokémon com o nome " + normalizedName);
        }

        Integer id = pokemonRepository.findFirstByOrderByIdDesc()
                .map(pokemon -> pokemon.getId() + 1)
                .orElse(1);
        Pokemon created = pokemonRepository.save(pokemonMapper.toEntity(id, request));
        return pokemonMapper.toResponse(created);
    }

    public PokemonResponse update(Integer id, PokemonRequest request) {
        if (!pokemonRepository.existsById(id)) {
            throw new ResourceNotFoundException("Pokémon " + id + " não encontrado");
        }

        String normalizedName = request.name().trim();
        if (pokemonRepository.existsByNameIgnoreCaseAndIdNot(normalizedName, id)) {
            throw new DuplicateResourceException("Já existe um Pokémon com o nome " + normalizedName);
        }

        Pokemon updated = pokemonRepository.save(pokemonMapper.toEntity(id, request));
        return pokemonMapper.toResponse(updated);
    }

    public void delete(Integer id) {
        if (!pokemonRepository.existsById(id)) {
            throw new ResourceNotFoundException("Pokémon " + id + " não encontrado");
        }
        pokemonRepository.deleteById(id);
    }
}
