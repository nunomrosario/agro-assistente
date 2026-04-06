import { MESES } from '../data/legumes'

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

export default function DetalheModal({ legume, onFechar }) {
  if (!legume) return null

  return (
    <div
      onClick={onFechar}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 50,
        overflowY: 'auto',
        padding: '16px 0',
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'white',
          borderRadius: '16px',
          width: 'calc(100% - 32px)',
          maxWidth: '352px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
          padding: '24px',
        }}
      >
        {/* Cabeçalho */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
          <span style={{ fontSize: '36px' }}>{legume.emoji}</span>
          <div style={{ flex: 1 }}>
            <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 2px 0' }}>{legume.nome}</h2>
            <span style={{ fontSize: '13px', color: '#6b7280' }}>{legume.familia}</span>
          </div>
          <button
            onClick={onFechar}
            style={{
              width: '32px', height: '32px', borderRadius: '50%',
              background: '#f3f4f6', border: 'none', cursor: 'pointer',
              fontSize: '20px', color: '#6b7280', display: 'flex',
              alignItems: 'center', justifyContent: 'center',
            }}
          >×</button>
        </div>

        {/* Grelha de meses */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '12px' }}>
          {MESES.map((m, i) => {
            const mes = i + 1
            const sem = legume.sementeira.find((s) => s.mes === mes)
            const col = legume.colheita?.find((s) => s.mes === mes)
            const entrada = sem || col
            return (
              <div key={m} style={{
                borderRadius: '8px', padding: '8px 4px',
                textAlign: 'center', fontSize: '12px', fontWeight: '600',
                background: entrada ? COR[entrada.tipo] : '#f3f4f6',
                color: entrada ? 'white' : '#9ca3af',
              }}>
                {m}
              </div>
            )
          })}
        </div>

        {/* Legenda */}
        <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', flexWrap: 'wrap' }}>
          {LEGENDA.map(({ tipo, label }) => (
            <span key={tipo} style={{ display: 'flex', alignItems: 'center', gap: '5px', fontSize: '11px', color: '#374151' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '3px', background: COR[tipo], display: 'inline-block' }} />
              {label}
            </span>
          ))}
        </div>

        {/* Notas de cultivo */}
        {legume.notas && (
          <div style={{ marginBottom: '16px' }}>
            <p style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', margin: '0 0 6px 0' }}>
              Notas de cultivo
            </p>
            <p style={{
              fontSize: '13px', color: '#4b5563', lineHeight: '1.6',
              background: '#f9fafb', borderRadius: '10px', padding: '10px 12px', margin: 0,
            }}>{legume.notas}</p>
          </div>
        )}

        {/* Pragas e doenças */}
        {legume.pragas && legume.pragas.length > 0 && (
          <div>
            <p style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', margin: '0 0 8px 0' }}>
              🐛 Pragas e doenças comuns
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {legume.pragas.map((p, i) => (
                <div key={i} style={{
                  borderRadius: '10px', overflow: 'hidden',
                  border: '1px solid #fee2e2',
                }}>
                  <div style={{
                    background: '#fef2f2', padding: '6px 12px',
                    fontSize: '13px', fontWeight: '600', color: '#991b1b',
                  }}>
                    {p.nome}
                  </div>
                  <div style={{
                    padding: '8px 12px',
                    fontSize: '12px', color: '#4b5563', lineHeight: '1.6',
                  }}>
                    <span style={{ color: '#16a34a', fontWeight: '600' }}>Como combater: </span>
                    {p.como}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
