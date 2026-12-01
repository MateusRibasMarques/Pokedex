import { useEffect, useMemo, useState } from 'react'
import data from '../../data/pokedex-data.json'
import SearchBar from '../../components/serach-bar/SearchBar.jsx'
import PokemonItem from '../../components/pokemon-item/PokemonItem.jsx'
import styles from './Home.module.css'

const API = 'https://pokeapi.co/api/v2'
const LIMIT = 151

const idFromUrl = (url) => Number(url.split('/').filter(Boolean).pop())
const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim()

export default function Home() {
  const [pokemons, setPokemons] = useState([])
  const [status, setStatus] = useState('loading')
  const [mode, setMode] = useState('name')
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [typeIds, setTypeIds] = useState(null)
  const [openId, setOpenId] = useState(null)

  const types = data.types.filter((t) => t.id !== 0)

  useEffect(() => {
    fetch(`${API}/pokemon?limit=${LIMIT}`)
      .then((res) => {
        if (!res.ok) throw new Error(`PokéAPI respondeu com status ${res.status}`)
        return res.json()
      })
      .then((json) => {
        setPokemons(json.results.map((p) => ({ id: idFromUrl(p.url), name: p.name })))
        setStatus('ok')
      })
      .catch(() => setStatus('error'))
  }, [])

  useEffect(() => {
    if (!type) return
    let cancelled = false
    fetch(`${API}/type/${type.toLowerCase()}`)
      .then((res) => {
        if (!res.ok) throw new Error(`PokéAPI respondeu com status ${res.status}`)
        return res.json()
      })
      .then((json) => {
        if (!cancelled) {
          setTypeIds({
            type,
            ids: new Set(json.pokemon.map((p) => idFromUrl(p.pokemon.url))),
          })
        }
      })
      .catch(() => {
        if (!cancelled) setTypeIds(null)
      })
    return () => {
      cancelled = true
    }
  }, [type])

  const filtered = useMemo(() => {
    const text = normalize(query).replace('#', '')
    return pokemons.filter((p) => {
      if (typeIds?.type === type && !typeIds.ids.has(p.id)) return false
      if (!text) return true
      return mode === 'id' ? String(p.id).startsWith(text) : p.name.includes(text)
    })
  }, [pokemons, query, mode, type, typeIds])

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
        types={types}
      />

      <p className={styles.count}>
        {status === 'ok' ? `${filtered.length} de ${pokemons.length} Pokémon` : ''}
      </p>

      <ul className={styles.list}>
        {status === 'loading' && <li className={styles.message}>Carregando Pokémon...</li>}
        {status === 'error' && (
          <li className={styles.message}>
            Não foi possível carregar a lista. Verifique sua conexão e recarregue.
          </li>
        )}
        {status === 'ok' && filtered.length === 0 && (
          <li className={styles.message}>Nenhum Pokémon encontrado.</li>
        )}
        {filtered.map((pokemon) => (
          <PokemonItem
            key={pokemon.id}
            pokemon={pokemon}
            open={openId === pokemon.id}
            onToggle={() => setOpenId(openId === pokemon.id ? null : pokemon.id)}
          />
        ))}
      </ul>
    </main>
  )
}