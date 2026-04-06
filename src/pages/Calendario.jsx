import { useState } from 'react'
import { MESES, getMesAtual } from '../data/legumes'
import { useLegumes } from '../context/LegumesContext'
import DetalheModal from '../components/DetalheModal'

const COR = {
  ideal: '#22c55e',
  possivel: '#facc15',
  colheita: '#f87171',
}

const LEGENDA = [
  { tipo: 'ideal', label: 'Sementeira ideal' },
  { tipo: 'possivel', label: 'Possível' },
  { tipo: 'colheita', label: 'Colheita' },
]

export default function Calendario() {
  const mesAtual = getMesAtual()
  const { legumes } = useLegumes()
  const [detalhe, setDetalhe] = useState(null)
  const [filtro, setFiltro] = useState('')

  const legumesVisiveis = legumes.filter((l) =>
    l.nome.toLowerCase().includes(filtro.toLowerCase())
  )

  return (
    <div>
      {/* Header */}
      <div style={{ background: '#15803d', color: 'white', padding: '20px 24px 16px 24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Calendário de Sementeiras</h1>
        <p style={{ color: '#bbf7d0', fontSize: '12px', margin: 0 }}>Portugal · Clima Mediterrânico</p>
      </div>

      {/* Pesquisa */}
      <div style={{ padding: '10px 12px', background: 'white', borderBottom: '1px solid #e5e7eb', position: 'sticky', top: 0, zIndex: 10 }}>
        <input
          type="search"
          placeholder="Pesquisar legume..."
          value={filtro}
          onChange={(e) => setFiltro(e.target.value)}
          style={{
            width: '100%', border: '1px solid #e5e7eb', borderRadius: '10px',
            padding: '8px 12px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
          }}
        />
      </div>

      {/* Legenda */}
      <div style={{ display: 'flex', gap: '12px', padding: '10px 6px 6px 6px', flexWrap: 'wrap' }}>
        {LEGENDA.map(({ tipo, label }) => (
          <span key={tipo} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#6b7280' }}>
            <span style={{ width: '10px', height: '10px', borderRadius: '2px', background: COR[tipo], display: 'inline-block' }} />
            {label}
          </span>
        ))}
      </div>

      {/* Tabela sem scroll horizontal */}
      <div style={{ padding: '4px 4px 24px 4px' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}>
          <colgroup>
            <col style={{ width: '88px' }} />
            {MESES.map((m) => <col key={m} />)}
          </colgroup>
          <thead>
            <tr>
              <th style={{
                textAlign: 'left', fontSize: '11px', fontWeight: '600',
                color: '#6b7280', padding: '6px 4px 6px 6px',
                background: '#f9fafb', borderBottom: '1px solid #e5e7eb',
                position: 'sticky', left: 0,
              }}>
                Legume
              </th>
              {MESES.map((m, i) => (
                <th key={m} style={{
                  fontSize: '10px', fontWeight: '600', textAlign: 'center',
                  padding: '6px 1px', borderBottom: '1px solid #e5e7eb',
                  background: i + 1 === mesAtual ? '#dcfce7' : '#f9fafb',
                  color: i + 1 === mesAtual ? '#15803d' : '#6b7280',
                }}>
                  {m.slice(0, 1)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {legumesVisiveis.map((legume, idx) => {
              return (
                <tr
                  key={legume.id}
                  onClick={() => setDetalhe(legume)}
                  style={{
                    background: idx % 2 === 0 ? 'white' : '#fafafa',
                    cursor: 'pointer',
                  }}
                >
                  <td style={{
                    padding: '6px 2px 6px 6px',
                    fontSize: '12px', fontWeight: '500', color: '#1f2937',
                    position: 'sticky', left: 0,
                    background: idx % 2 === 0 ? 'white' : '#fafafa',
                    borderRight: '1px solid #f3f4f6',
                    whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis',
                  }}>
                    {legume.emoji} {legume.nome}
                  </td>
                  {Array.from({ length: 12 }, (_, i) => {
                    const mes = i + 1
                    const entrada = legume.sementeira.find((s) => s.mes === mes)
                      || legume.colheita?.find((s) => s.mes === mes)
                    return (
                      <td key={i} style={{
                        height: '32px',
                        background: entrada ? COR[entrada.tipo] : (idx % 2 === 0 ? '#f9fafb' : '#f3f4f6'),
                        border: '1px solid rgba(255,255,255,0.6)',
                      }} />
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
        <p style={{ fontSize: '11px', color: '#9ca3af', textAlign: 'center', marginTop: '8px' }}>
          Toca num legume para ver detalhes
        </p>
      </div>

      <DetalheModal legume={detalhe} onFechar={() => setDetalhe(null)} />
    </div>
  )
}
