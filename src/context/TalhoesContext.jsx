import { createContext, useContext } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

const TalhoesContext = createContext()

export function TalhoesProvider({ children }) {
  const talhoes = useLiveQuery(() => db.talhoes.toArray(), []) ?? []

  const adicionar = (talhao) => db.talhoes.add(talhao)

  const remover = (id) => db.talhoes.delete(id)

  const editar = (id, dados) => db.talhoes.update(id, dados)

  return (
    <TalhoesContext.Provider value={{ talhoes, adicionar, remover, editar }}>
      {children}
    </TalhoesContext.Provider>
  )
}

export const useTalhoes = () => useContext(TalhoesContext)
