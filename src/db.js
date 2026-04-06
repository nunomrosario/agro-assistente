import Dexie from 'dexie'
import { CATALOGO, DEFAULT_CATALOGO_IDS } from './data/catalogo'

export const db = new Dexie('AgroAssistente')

// Versão 1 — schema original (operacoes + talhoes)
db.version(1).stores({
  operacoes: '++id, data, tipo, legume, talhao',
  talhoes: '++id, nome',
})

// Versão 2 — adiciona tabela de legumes ativos
db.version(2).stores({
  operacoes: '++id, data, tipo',
  talhoes: '++id, nome',
  legumes: '++id, nome, catalogo_id',
}).upgrade(tx => {
  const defaults = CATALOGO
    .filter(l => DEFAULT_CATALOGO_IDS.includes(l.id))
    .map(({ id, ...rest }) => ({ catalogo_id: id, ...rest }))
  return tx.table('legumes').bulkAdd(defaults)
})

// Seed para bases de dados novas (primeira instalação)
db.on('populate', () => {
  const defaults = CATALOGO
    .filter(l => DEFAULT_CATALOGO_IDS.includes(l.id))
    .map(({ id, ...rest }) => ({ catalogo_id: id, ...rest }))
  db.legumes.bulkAdd(defaults)
})
