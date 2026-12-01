import typeColors from '../../data/typeColors.js'
import styles from './PokemonItem.module.css'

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

export default function PokemonItem({
  pokemon, open, onToggle, onEdit, onDelete, deleting, deleteError,
}) {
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
          onError={(event) => {
            if (!event.currentTarget.src.endsWith('/favicon.svg')) {
              event.currentTarget.src = '/favicon.svg'
            }
          }}
          width="56"
          height="56"
        />
        <span className={styles.number}>#{String(pokemon.id).padStart(3, '0')}</span>
        <span className={styles.name}>{formatName(pokemon.name)}</span>
        <span className={styles.toggle}>{open ? '−' : '+'}</span>
      </button>
      {open && (
        <div className={styles.details} id={`pokemon-details-${pokemon.id}`}>
          <div className={styles.types} aria-label="Tipos">
            {pokemon.types.map((type) => (
              <span
                className={styles.type}
                key={`${type.id}-${type.name}`}
                style={{ backgroundColor: typeColors[type.name.toLowerCase()] ?? '#777' }}
              >
                {type.name}
              </span>
            ))}
          </div>
          <dl className={styles.stats}>
            {Object.entries(pokemon.stats ?? {}).map(([stat, value]) => (
              <div className={styles.stat} key={stat}>
                <dt>{statLabels[stat] ?? stat}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <div className={styles.actions}>
            <button type="button" disabled={!onEdit} onClick={onEdit}>Editar</button>
            <button type="button" disabled={!onDelete} onClick={onDelete}>
              {deleting ? 'Excluindo...' : 'Excluir'}
            </button>
          </div>
          {deleteError && <p className={styles.error} role="alert">{deleteError}</p>}
        </div>
      )}
    </li>
  )
}
