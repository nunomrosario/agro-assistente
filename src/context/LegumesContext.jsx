import { createContext, useContext } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

const LegumesContext = createContext()

export function LegumesProvider({ children }) {
  const legumes = useLiveQuery(
    () => db.legumes.orderBy('nome').toArray(),
    []
  ) ?? []

  const adicionar = (legume) => db.legumes.add(legume)
  const remover = (id) => db.legumes.delete(id)

  return (
    <LegumesContext.Provider value={{ legumes, adicionar, remover }}>
      {children}
    </LegumesContext.Provider>
  )
}

export const useLegumes = () => useContext(LegumesContext)
