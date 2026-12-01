import { useEffect, useMemo, useState } from 'react'
import { createPokemon, deletePokemon, listPokemons, updatePokemon } from '../../services/pokemonApi.js'
import pokemonTypes from '../../data/pokemonTypes.js'
import SearchBar from '../../components/serach-bar/SearchBar.jsx'
import PokemonItem from '../../components/pokemon-item/PokemonItem.jsx'
import PokemonForm from '../../components/pokemon-form/PokemonForm.jsx'
import styles from './Home.module.css'

const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()

export default function Home() {
  const [pokemons, setPokemons] = useState([])
  const [status, setStatus] = useState('loading')
  const [mode, setMode] = useState('name')
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [openId, setOpenId] = useState(null)
  const [form, setForm] = useState(null)
  const [listRevision, setListRevision] = useState(0)
  const [deletingId, setDeletingId] = useState(null)
  const [deleteError, setDeleteError] = useState(null)

  useEffect(() => {
    let cancelled = false

    listPokemons()
      .then((items) => {
        if (cancelled) return
        setPokemons(items)
        setStatus('ok')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })

    return () => {
      cancelled = true
    }
  }, [listRevision])

  async function handleSave(pokemon) {
    if (form.pokemon) {
      await updatePokemon(form.pokemon.id, pokemon)
    } else {
      await createPokemon(pokemon)
    }
    setForm(null)
    reloadList()
  }

  function reloadList() {
    setStatus('loading')
    setListRevision((revision) => revision + 1)
  }

  async function handleDelete(pokemon) {
    if (!window.confirm(`Excluir ${pokemon.name} da Pokédex?`)) return

    setDeleteError(null)
    setDeletingId(pokemon.id)
    try {
      await deletePokemon(pokemon.id)
      setPokemons((items) => items.filter((item) => item.id !== pokemon.id))
      setOpenId((id) => id === pokemon.id ? null : id)
      reloadList()
    } catch (error) {
      setDeleteError({
        id: pokemon.id,
        message: error instanceof TypeError ? 'Não foi possível conectar à API.' : error.message,
      })
    } finally {
      setDeletingId(null)
    }
  }

  const filtered = useMemo(() => {
    const text = normalize(query).replace('#', '')
    return pokemons.filter((p) => {
      if (
        type &&
        !p.types.some((pokemonType) => normalize(pokemonType.name) === normalize(type))
      ) {
        return false
      }
      if (!text) return true
      return mode === 'id'
        ? String(p.id).startsWith(text)
        : normalize(p.name).includes(text)
    })
  }, [pokemons, query, mode, type])

  const actionsDisabled = status !== 'ok' || form !== null || deletingId !== null

  return (
    <main className={styles.dex}>
      <header className={styles.top}>
        <span className={styles.lens} />
        <i className={`${styles.led} ${styles.red}`} />
        <i className={`${styles.led} ${styles.yellow}`} />
        <i className={`${styles.led} ${styles.green}`} />
        <h1 className={styles.title}>Pokédex</h1>
      </header>

      <SearchBar
        mode={mode}
        onModeChange={setMode}
        query={query}
        onQueryChange={setQuery}
        type={type}
        onTypeChange={setType}
        types={pokemonTypes}
      />

      {form ? (
        <PokemonForm
          pokemon={form.pokemon}
          onSave={handleSave}
          onCancel={() => setForm(null)}
        />
      ) : (
        <button
          type="button"
          className={styles.create}
          onClick={() => setForm({ pokemon: null })}
          disabled={actionsDisabled}
        >
          Novo Pokémon
        </button>
      )}

      <p className={styles.count} role="status">
        {status === 'ok' ? `${filtered.length} de ${pokemons.length} Pokémon` : ''}
      </p>

      <ul className={styles.list} aria-busy={status === 'loading'}>
        {status === 'loading' && <li className={styles.message}>Carregando Pokémon...</li>}
        {status === 'error' && (
          <li className={styles.message}>
            <p role="alert">Não foi possível carregar a lista de Pokémon.</p>
            <button type="button" onClick={reloadList}>Tentar novamente</button>
          </li>
        )}
        {status === 'ok' && filtered.length === 0 && (
          <li className={styles.message}>
            {pokemons.length === 0
              ? 'Nenhum Pokémon cadastrado.'
              : 'Nenhum Pokémon corresponde aos filtros.'}
          </li>
        )}
        {filtered.map((pokemon) => (
          <PokemonItem
            key={pokemon.id}
            pokemon={pokemon}
            open={openId === pokemon.id}
            onToggle={() => setOpenId(openId === pokemon.id ? null : pokemon.id)}
            onEdit={actionsDisabled ? undefined : () => setForm({ pokemon })}
            onDelete={actionsDisabled ? undefined : () => handleDelete(pokemon)}
            deleting={deletingId === pokemon.id}
            deleteError={deleteError?.id === pokemon.id ? deleteError.message : null}
          />
        ))}
      </ul>
    </main>
  )
}
