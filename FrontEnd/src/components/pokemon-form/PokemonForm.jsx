import { useEffect, useRef, useState } from 'react'
import pokemonTypes from '../../data/pokemonTypes.js'
import styles from './PokemonForm.module.css'

const statFields = [
  ['hp', 'HP'],
  ['attack', 'Ataque'],
  ['defense', 'Defesa'],
  ['specialAttack', 'Ataque especial'],
  ['specialDefense', 'Defesa especial'],
  ['speed', 'Velocidade'],
]

const typeKey = (type) => type.name.toLowerCase()

export default function PokemonForm({ pokemon, onSave, onCancel }) {
  const nameInput = useRef(null)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const typeOptions = new Map(pokemonTypes.map((type) => [typeKey(type), type]))
  // Legacy documents can use different IDs for the same type name.
  for (const type of pokemon?.types ?? []) {
    typeOptions.set(typeKey(type), type)
  }

  useEffect(() => {
    nameInput.current?.focus()
  }, [])

  async function handleSubmit(event) {
    event.preventDefault()
    if (saving) return

    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const stats = Object.fromEntries(
      statFields.map(([key]) => [key, Number(data.get(key))]),
    )
    const selectedTypes = [data.get('type1'), data.get('type2')].filter(Boolean)

    if (!name) {
      setError('Informe o nome do Pokémon.')
      return
    }
    if (Object.values(stats).some((value) => !Number.isInteger(value) || value < 1 || value > 255)) {
      setError('Preencha todos os atributos com números inteiros de 1 a 255.')
      return
    }
    if (new Set(selectedTypes).size !== selectedTypes.length) {
      setError('Escolha tipos diferentes.')
      return
    }

    const types = selectedTypes.map((key) => typeOptions.get(key))
    setError('')
    setSaving(true)
    try {
      await onSave({ name, stats, types })
    } catch (error) {
      setError(error instanceof TypeError ? 'Não foi possível conectar à API.' : error.message)
      setSaving(false)
    }
  }

  return (
    <form
      className={styles.form}
      onSubmit={handleSubmit}
      aria-label={pokemon ? 'Editar Pokémon' : 'Cadastrar Pokémon'}
      noValidate
    >
      <fieldset className={styles.fields} disabled={saving}>
        <label className={styles.name}>
          Nome
          <input ref={nameInput} name="name" defaultValue={pokemon?.name} required />
        </label>
        {statFields.map(([key, label]) => (
          <label key={key}>
            {label}
            <input
              name={key}
              type="number"
              min="1"
              max="255"
              step="1"
              defaultValue={pokemon?.stats?.[key]}
              required
            />
          </label>
        ))}
        {[1, 2].map((position) => (
          <label key={position}>
            Tipo {position}
            <select
              name={`type${position}`}
              defaultValue={pokemon?.types[position - 1]?.name.toLowerCase() ?? ''}
            >
              <option value="">Sem seleção</option>
              {Array.from(typeOptions, ([key, { name }]) => (
                <option key={key} value={key}>{name}</option>
              ))}
            </select>
          </label>
        ))}
      </fieldset>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <div className={styles.actions}>
        <button type="button" onClick={onCancel} disabled={saving}>Cancelar</button>
        <button type="submit" disabled={saving}>{saving ? 'Salvando...' : 'Salvar'}</button>
      </div>
    </form>
  )
}
