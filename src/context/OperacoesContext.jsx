import { createContext, useContext } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { db } from '../db'

const OperacoesContext = createContext()

export function OperacoesProvider({ children }) {
  const operacoes = useLiveQuery(() => db.operacoes.orderBy('id').reverse().toArray(), []) ?? []

  const adicionar = (op) => db.operacoes.add(op)

  const remover = (id) => db.operacoes.delete(id)

  const editar = (id, dados) => db.operacoes.update(id, dados)

  return (
    <OperacoesContext.Provider value={{ operacoes, adicionar, remover, editar }}>
      {children}
    </OperacoesContext.Provider>
  )
}

export const useOperacoes = () => useContext(OperacoesContext)
