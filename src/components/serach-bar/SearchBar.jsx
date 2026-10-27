
import styles from './SearchBar.module.css'

export default function SearchBar({
  mode,
  onModeChange,
  query,
  onQueryChange,
  type,
  onTypeChange,
  types,
}) {
  return (
    <section className={styles.search} aria-label="Buscar Pokémon">
      <div className={styles.modes} role="group" aria-label="Buscar por">
        <button
          className={mode === 'name' ? styles.active : ''}
          type="button"
          aria-pressed={mode === 'name'}
          onClick={() => onModeChange('name')}
        >
          Nome
        </button>
        <button
          className={mode === 'id' ? styles.active : ''}
          type="button"
          aria-pressed={mode === 'id'}
          onClick={() => onModeChange('id')}
        >
          Número
        </button>
      </div>
      <label className={styles.queryLabel} htmlFor="pokemon-query">
        {mode === 'name' ? 'Nome do Pokémon' : 'Número do Pokémon'}
      </label>
      <input
        id="pokemon-query"
        className={styles.query}
        type="search"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        placeholder={mode === 'name' ? 'Ex.: Pikachu' : 'Ex.: 25'}
      />
      <label className={styles.typeLabel} htmlFor="pokemon-type">
        Tipo
      </label>
      <select
        id="pokemon-type"
        className={styles.typeSelect}
        value={type}
        onChange={(event) => onTypeChange(event.target.value)}
      >
        <option value="">Todos os tipos</option>
        {types.map((pokemonType) => (
          <option key={pokemonType.id} value={pokemonType.name}>
            {pokemonType.name}
          </option>
        ))}
      </select>
    </section>
  )
}
