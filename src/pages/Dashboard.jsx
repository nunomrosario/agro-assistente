import { useState } from 'react'
import { getLegumesParaSemearEm, getMesAtual } from '../data/legumes'
import Meteorologia from '../components/Meteorologia'
import DetalheModal from '../components/DetalheModal'
import { useOperacoes } from '../context/OperacoesContext'
import { useTalhoes } from '../context/TalhoesContext'
import { useLegumes } from '../context/LegumesContext'

const NOMES_MESES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
]

const TIPOS_EMOJI = {
  sementeira: '🌱', transplante: '🪴', rega: '💧',
  fertilizacao: '🌿', tratamento: '🧪', colheita: '🧺', outro: '📝',
}

const SAUDACOES = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Bom dia'
  if (h < 19) return 'Boa tarde'
  return 'Boa noite'
}

export default function Dashboard() {
  const mes = getMesAtual()
  const { legumes } = useLegumes()
  const legumesHoje = getLegumesParaSemearEm(legumes, mes)
  const nomeMes = NOMES_MESES[mes - 1]
  const { operacoes } = useOperacoes()
  const { talhoes } = useTalhoes()
  const ultimas = operacoes.slice(0, 3)
  const [legumeDetalhe, setLegumeDetalhe] = useState(null)
  const [opDetalhe, setOpDetalhe] = useState(null)

  return (
    <div>
      <div style={{ background: '#15803d', color: 'white', padding: '20px 24px 16px 24px' }}>
        <p style={{ color: '#bbf7d0', fontSize: '13px', margin: '0 0 4px 0' }}>{SAUDACOES()}</p>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>AgroAssistente</h1>
        <p style={{ color: '#bbf7d0', fontSize: '12px', margin: 0 }}>
          {new Date().toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      <div style={{ padding: '16px 16px 24px 16px', display: 'flex', flexDirection: 'column', gap: '14px' }}>

        <Meteorologia />

        {/* Semear agora */}
        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '22px' }}>🌱</span>
            <div>
              <p style={{ fontWeight: 'bold', fontSize: '15px', margin: 0 }}>Semear agora</p>
              <p style={{ color: '#6b7280', fontSize: '12px', margin: '2px 0 0 0' }}>{nomeMes} · Sementeiras ideais</p>
            </div>
          </div>
          {legumesHoje.length > 0 ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '7px' }}>
              {legumesHoje.map((l) => (
                <span
                  key={l.id}
                  onClick={() => setLegumeDetalhe(l)}
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '5px',
                    background: '#f0fdf4', color: '#166534', fontSize: '12px', fontWeight: '500',
                    padding: '5px 10px', borderRadius: '999px', border: '1px solid #bbf7d0',
                    cursor: 'pointer',
                  }}
                >
                  {l.emoji} {l.nome}
                </span>
              ))}
            </div>
          ) : (
            <p style={{ color: '#9ca3af', fontSize: '13px' }}>Nenhuma sementeira ideal este mês.</p>
          )}
        </div>

        {/* Diário — últimas operações */}
        <div style={{ background: 'white', borderRadius: '16px', boxShadow: '0 2px 12px rgba(0,0,0,0.08)', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <span style={{ fontSize: '22px' }}>📖</span>
            <div>
              <p style={{ fontWeight: 'bold', fontSize: '15px', margin: 0 }}>Diário</p>
              <p style={{ color: '#6b7280', fontSize: '12px', margin: '2px 0 0 0' }}>Últimas operações</p>
            </div>
          </div>
          {ultimas.length > 0 ? (
            <div>
              {ultimas.map((op, idx) => {
                const legume = legumes.find((l) => l.id === Number(op.legume_id))
                const talhao = talhoes.find((t) => t.id === Number(op.talhao_id))
                const data = new Date(op.data).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' })
                return (
                  <div
                    key={op.id}
                    onClick={() => setOpDetalhe({ op, legume, talhao })}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '10px',
                      padding: '8px 4px',
                      borderBottom: idx < ultimas.length - 1 ? '1px solid #f3f4f6' : 'none',
                      cursor: 'pointer', borderRadius: '8px',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = '#f9fafb'}
                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                  >
                    <span style={{ fontSize: '20px' }}>{TIPOS_EMOJI[op.tipo] || '📝'}</span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#111827' }}>
                        {op.tipo.charAt(0).toUpperCase() + op.tipo.slice(1)}
                      </span>
                      {legume && (
                        <span style={{ fontSize: '12px', color: '#6b7280' }}> · {legume.emoji} {legume.nome}</span>
                      )}
                      {talhao && (
                        <span style={{ fontSize: '12px', color: '#6b7280' }}> · 🗺 {talhao.nome}</span>
                      )}
                    </div>
                    <span style={{ fontSize: '11px', color: '#9ca3af', flexShrink: 0 }}>{data}</span>
                  </div>
                )
              })}
            </div>
          ) : (
            <p style={{ color: '#9ca3af', fontSize: '13px', textAlign: 'center', padding: '16px 0' }}>
              Ainda sem registos. Vai ao Diário para adicionar!
            </p>
          )}
        </div>

        {/* Dica */}
        <div style={{ background: '#fffbeb', border: '1px solid #fde68a', borderRadius: '16px', padding: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
            <span style={{ fontSize: '20px' }}>💡</span>
            <div>
              <p style={{ fontWeight: '600', color: '#78350f', fontSize: '13px', margin: '0 0 5px 0' }}>Dica do mês</p>
              <p style={{ color: '#92400e', fontSize: '13px', lineHeight: '1.6', margin: 0 }}>
                {mes >= 2 && mes <= 4
                  ? 'Março a Abril é excelente para iniciar tomateiros e pimentos em estufa antes de transplantar.'
                  : mes >= 9 && mes <= 11
                  ? 'Setembro a Novembro: planta alhos e favas para colher na primavera.'
                  : 'Consulta o calendário para ver o que podes semear este mês!'}
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #f3f4f6', padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#16a34a', margin: '0 0 4px 0' }}>{legumes.length}</p>
            <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>Legumes na base de dados</p>
          </div>
          <div style={{ background: 'white', borderRadius: '16px', border: '1px solid #f3f4f6', padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#2563eb', margin: '0 0 4px 0' }}>{operacoes.length}</p>
            <p style={{ fontSize: '11px', color: '#6b7280', margin: 0 }}>Operações registadas</p>
          </div>
        </div>

      </div>

      {opDetalhe && (
        <div
          style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}
          onClick={() => setOpDetalhe(null)}
        >
          <div
            style={{ background: 'white', borderRadius: '16px', width: 'calc(100% - 24px)', padding: '24px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)' }}
            onClick={e => e.stopPropagation()}
          >
            {/* sem puxador — modal centrado */}

            {/* Cabeçalho */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', background: '#f0fdf4', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', flexShrink: 0 }}>
                {TIPOS_EMOJI[opDetalhe.op.tipo] || '📝'}
              </div>
              <div>
                <p style={{ fontSize: '17px', fontWeight: 'bold', color: '#111827', margin: '0 0 2px 0' }}>
                  {opDetalhe.op.tipo.charAt(0).toUpperCase() + opDetalhe.op.tipo.slice(1)}
                </p>
                <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>
                  {new Date(opDetalhe.op.data).toLocaleDateString('pt-PT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              </div>
            </div>

            {/* Detalhes */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {opDetalhe.legume && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f9fafb', borderRadius: '10px', padding: '10px 14px' }}>
                  <span style={{ fontSize: '20px' }}>{opDetalhe.legume.emoji}</span>
                  <div>
                    <p style={{ fontSize: '11px', color: '#9ca3af', margin: '0 0 1px 0' }}>Cultura</p>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: 0 }}>{opDetalhe.legume.nome}</p>
                  </div>
                </div>
              )}
              {opDetalhe.talhao && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#f9fafb', borderRadius: '10px', padding: '10px 14px' }}>
                  <span style={{ fontSize: '20px' }}>🗺</span>
                  <div>
                    <p style={{ fontSize: '11px', color: '#9ca3af', margin: '0 0 1px 0' }}>Talhão</p>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: 0 }}>{opDetalhe.talhao.nome}</p>
                  </div>
                </div>
              )}
              {opDetalhe.op.notas ? (
                <div style={{ background: '#f9fafb', borderRadius: '10px', padding: '10px 14px' }}>
                  <p style={{ fontSize: '11px', color: '#9ca3af', margin: '0 0 4px 0' }}>Notas</p>
                  <p style={{ fontSize: '14px', color: '#374151', lineHeight: '1.6', margin: 0 }}>{opDetalhe.op.notas}</p>
                </div>
              ) : (
                <p style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', padding: '8px 0' }}>Sem notas adicionais.</p>
              )}
            </div>

            <button
              onClick={() => setOpDetalhe(null)}
              style={{ width: '100%', marginTop: '20px', padding: '13px', borderRadius: '12px', border: 'none', background: '#f3f4f6', color: '#374151', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}
            >
              Fechar
            </button>
          </div>
        </div>
      )}

      <DetalheModal legume={legumeDetalhe} onFechar={() => setLegumeDetalhe(null)} />
    </div>
  )
}
