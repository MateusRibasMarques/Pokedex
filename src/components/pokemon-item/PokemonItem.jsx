import data from '../../data/pokedex-data.json'
import typeColors from '../../data/typeColors.js'
import styles from './PokemonItem.module.css'

const pokemonById = new Map(data.pokemon.map((pokemon) => [pokemon.id, pokemon]))

const formatName = (name) =>
  name.replace(/-/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase())

const statLabels = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  specialAttack: 'Ataque especial',
  specialDefense: 'Defesa especial',
  speed: 'Velocidade',
}

export default function PokemonItem({ pokemon, open, onToggle }) {
  const details = pokemonById.get(pokemon.id)
  const sprite = `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${pokemon.id}.png`

  return (
    <li className={styles.item}>
      <button
        className={styles.card}
        type="button"
        aria-expanded={open}
        aria-controls={`pokemon-details-${pokemon.id}`}
        onClick={onToggle}
      >
        <img
          className={styles.sprite}
          src={sprite}
          alt=""
          loading="lazy"
          width="56"
          height="56"
        />
        <span className={styles.number}>#{String(pokemon.id).padStart(3, '0')}</span>
        <span className={styles.name}>{formatName(pokemon.name)}</span>
        <span className={styles.toggle}>{open ? '−' : '+'}</span>
      </button>
      {open && details && (
        <div className={styles.details} id={`pokemon-details-${pokemon.id}`}>
          <div className={styles.types} aria-label="Tipos">
            {details.types.map((type) => (
              <span
                className={styles.type}
                key={type.id}
                style={{ backgroundColor: typeColors[type.name.toLowerCase()] ?? '#777' }}
              >
                {type.name}
              </span>
            ))}
          </div>
          <dl className={styles.stats}>
            {Object.entries(details.stats).map(([stat, value]) => (
              <div className={styles.stat} key={stat}>
                <dt>{statLabels[stat] ?? stat}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
    </li>
  )
}