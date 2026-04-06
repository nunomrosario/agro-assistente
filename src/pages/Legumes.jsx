import { useState } from 'react'
import { useLegumes } from '../context/LegumesContext'
import { CATALOGO } from '../data/catalogo'

const MESES_NOMES = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez']

// ─── Modal para adicionar do catálogo ou criar personalizado ──────────────────

function ModalAdicionar({ legumesAtivos, onAdicionar, onFechar }) {
  const [pesquisa, setPesquisa] = useState('')
  const [modoPersonalizado, setModoPersonalizado] = useState(false)
  const [form, setForm] = useState({ nome: '', emoji: '🌱', notas: '', sementeira: [], colheita: [] })

  const idsAtivos = new Set(legumesAtivos.map(l => l.catalogo_id).filter(Boolean))

  const sugestoes = CATALOGO.filter(c =>
    !idsAtivos.has(c.id) &&
    c.nome.toLowerCase().includes(pesquisa.toLowerCase())
  )

  const adicionarDoCatalogo = (item) => {
    const { id, ...resto } = item
    onAdicionar({ catalogo_id: id, ...resto })
  }

  const adicionarPersonalizado = () => {
    if (!form.nome.trim()) return
    onAdicionar({
      catalogo_id: null,
      nome: form.nome.trim(),
      emoji: form.emoji || '🌱',
      familia: null,
      sementeira: form.sementeira.map(mes => ({ mes, tipo: 'ideal' })),
      colheita: form.colheita.map(mes => ({ mes, tipo: 'colheita' })),
      notas: form.notas,
      pragas: [],
    })
  }

  const toggleMes = (campo, mes) => {
    setForm(f => ({
      ...f,
      [campo]: f[campo].includes(mes)
        ? f[campo].filter(m => m !== mes)
        : [...f[campo], mes],
    }))
  }

  return (
    <div
      style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 50 }}
      onClick={onFechar}
    >
      <div
        style={{ background: 'white', borderRadius: '16px', width: 'calc(100% - 32px)', maxWidth: '352px', boxShadow: '0 8px 32px rgba(0,0,0,0.18)', maxHeight: '85vh', display: 'flex', flexDirection: 'column' }}
        onClick={e => e.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div style={{ padding: '20px 20px 16px 20px', borderBottom: '1px solid #f3f4f6' }}>
          <h2 style={{ fontSize: '17px', fontWeight: 'bold', margin: '0 0 4px 0', color: '#111827' }}>
            {modoPersonalizado ? 'Legume Personalizado' : 'Adicionar Legume'}
          </h2>
          {!modoPersonalizado && (
            <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
              Pesquisa no catálogo de {CATALOGO.length} legumes
            </p>
          )}
        </div>

        {/* Corpo com scroll */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px' }}>

          {!modoPersonalizado ? (
            <>
              {/* Campo de pesquisa */}
              <input
                type="search"
                placeholder="Escreve para pesquisar..."
                value={pesquisa}
                onChange={e => setPesquisa(e.target.value)}
                autoFocus
                style={{
                  width: '100%', border: '1px solid #e5e7eb', borderRadius: '10px',
                  padding: '10px 12px', fontSize: '14px', outline: 'none',
                  boxSizing: 'border-box', marginBottom: '12px',
                }}
              />

              {/* Lista de sugestões */}
              {sugestoes.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {sugestoes.map(item => (
                    <button
                      key={item.id}
                      onClick={() => adicionarDoCatalogo(item)}
                      style={{
                        display: 'flex', alignItems: 'center', gap: '10px',
                        padding: '10px 12px', borderRadius: '10px',
                        border: '1px solid #e5e7eb', background: 'white',
                        cursor: 'pointer', textAlign: 'left',
                        transition: 'background 0.1s',
                      }}
                      onMouseEnter={e => e.currentTarget.style.background = '#f0fdf4'}
                      onMouseLeave={e => e.currentTarget.style.background = 'white'}
                    >
                      <span style={{ fontSize: '22px', flexShrink: 0 }}>{item.emoji}</span>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: '0 0 2px 0' }}>{item.nome}</p>
                        {item.familia && (
                          <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>{item.familia}</p>
                        )}
                      </div>
                      <span style={{ fontSize: '18px', color: '#16a34a', flexShrink: 0 }}>+</span>
                    </button>
                  ))}
                </div>
              ) : pesquisa.length > 0 ? (
                <p style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', padding: '16px 0' }}>
                  Nenhum resultado para "{pesquisa}"
                </p>
              ) : idsAtivos.size === CATALOGO.length ? (
                <p style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', padding: '16px 0' }}>
                  Já tens todos os legumes do catálogo!
                </p>
              ) : (
                <p style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', padding: '16px 0' }}>
                  Começa a escrever para pesquisar...
                </p>
              )}

              {/* Link para modo personalizado */}
              <div style={{ borderTop: '1px solid #f3f4f6', marginTop: '16px', paddingTop: '12px', textAlign: 'center' }}>
                <button
                  onClick={() => setModoPersonalizado(true)}
                  style={{ fontSize: '13px', color: '#2563eb', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  Não encontras? Criar legume personalizado →
                </button>
              </div>
            </>
          ) : (
            <>
              {/* Formulário personalizado */}
              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Nome *
                </label>
                <input
                  type="text"
                  value={form.nome}
                  onChange={e => setForm(f => ({ ...f, nome: e.target.value }))}
                  placeholder="Ex: Morango, Framboesa..."
                  autoFocus
                  style={{
                    width: '100%', border: '1px solid #e5e7eb', borderRadius: '10px',
                    padding: '10px 12px', fontSize: '14px', outline: 'none', boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Emoji
                </label>
                <input
                  type="text"
                  value={form.emoji}
                  onChange={e => setForm(f => ({ ...f, emoji: e.target.value }))}
                  placeholder="🌱"
                  style={{
                    width: '80px', border: '1px solid #e5e7eb', borderRadius: '10px',
                    padding: '10px 12px', fontSize: '20px', outline: 'none', boxSizing: 'border-box',
                  }}
                />
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Meses de sementeira
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {MESES_NOMES.map((m, i) => {
                    const mes = i + 1
                    const ativo = form.sementeira.includes(mes)
                    return (
                      <button
                        key={mes}
                        onClick={() => toggleMes('sementeira', mes)}
                        style={{
                          padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '500',
                          border: ativo ? '2px solid #16a34a' : '1px solid #e5e7eb',
                          background: ativo ? '#dcfce7' : 'white',
                          color: ativo ? '#15803d' : '#6b7280',
                          cursor: 'pointer',
                        }}
                      >
                        {m}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Meses de colheita
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
                  {MESES_NOMES.map((m, i) => {
                    const mes = i + 1
                    const ativo = form.colheita.includes(mes)
                    return (
                      <button
                        key={mes}
                        onClick={() => toggleMes('colheita', mes)}
                        style={{
                          padding: '4px 8px', borderRadius: '6px', fontSize: '12px', fontWeight: '500',
                          border: ativo ? '2px solid #f87171' : '1px solid #e5e7eb',
                          background: ativo ? '#fee2e2' : 'white',
                          color: ativo ? '#dc2626' : '#6b7280',
                          cursor: 'pointer',
                        }}
                      >
                        {m}
                      </button>
                    )
                  })}
                </div>
              </div>

              <div style={{ marginBottom: '14px' }}>
                <label style={{ display: 'block', fontSize: '13px', fontWeight: '600', color: '#374151', marginBottom: '6px' }}>
                  Notas (opcional)
                </label>
                <textarea
                  value={form.notas}
                  onChange={e => setForm(f => ({ ...f, notas: e.target.value }))}
                  placeholder="Dicas de cultivo, variedades, etc."
                  rows={3}
                  style={{
                    width: '100%', border: '1px solid #e5e7eb', borderRadius: '10px',
                    padding: '10px 12px', fontSize: '14px', outline: 'none',
                    boxSizing: 'border-box', resize: 'none', lineHeight: '1.6',
                  }}
                />
              </div>
            </>
          )}
        </div>

        {/* Rodapé com botões */}
        <div style={{ padding: '12px 20px 20px 20px', borderTop: '1px solid #f3f4f6', display: 'flex', gap: '10px' }}>
          {modoPersonalizado ? (
            <>
              <button
                onClick={() => setModoPersonalizado(false)}
                style={{
                  flex: 1, padding: '11px', borderRadius: '10px',
                  border: '1px solid #e5e7eb', background: 'white',
                  color: '#6b7280', fontSize: '14px', fontWeight: '500', cursor: 'pointer',
                }}
              >
                ← Voltar
              </button>
              <button
                onClick={adicionarPersonalizado}
                disabled={!form.nome.trim()}
                style={{
                  flex: 1, padding: '11px', borderRadius: '10px',
                  border: 'none',
                  background: form.nome.trim() ? '#16a34a' : '#d1fae5',
                  color: 'white', fontSize: '14px', fontWeight: '600',
                  cursor: form.nome.trim() ? 'pointer' : 'not-allowed',
                }}
              >
                Guardar
              </button>
            </>
          ) : (
            <button
              onClick={onFechar}
              style={{
                flex: 1, padding: '11px', borderRadius: '10px',
                border: '1px solid #e5e7eb', background: 'white',
                color: '#6b7280', fontSize: '14px', fontWeight: '500', cursor: 'pointer',
              }}
            >
              Fechar
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── Página principal ─────────────────────────────────────────────────────────

export default function Legumes() {
  const { legumes, adicionar, remover } = useLegumes()
  const [mostrarModal, setMostrarModal] = useState(false)
  const [confirmarId, setConfirmarId] = useState(null)

  const handleAdicionar = async (legume) => {
    await adicionar(legume)
    setMostrarModal(false)
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: '#15803d', color: 'white', padding: '20px 24px 16px 24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Os Meus Legumes</h1>
        <p style={{ color: '#bbf7d0', fontSize: '12px', margin: 0 }}>
          {legumes.length === 0 ? 'Ainda sem legumes' : `${legumes.length} legume${legumes.length !== 1 ? 's' : ''} no teu horto`}
        </p>
      </div>

      <div style={{ padding: '16px 16px 24px 16px' }}>
        {/* Botão adicionar */}
        <button
          onClick={() => setMostrarModal(true)}
          style={{
            width: '100%', padding: '14px', borderRadius: '12px',
            border: 'none', background: '#16a34a', color: 'white',
            fontSize: '15px', fontWeight: '600', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '8px', marginBottom: '16px',
            boxShadow: '0 2px 8px rgba(22,163,74,0.3)',
          }}
        >
          <span style={{ fontSize: '18px' }}>+</span> Adicionar Legume
        </button>

        {/* Lista */}
        {legumes.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {legumes.map(l => (
              <div
                key={l.id}
                style={{
                  background: 'white', borderRadius: '12px',
                  border: '1px solid #f3f4f6',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.05)',
                  padding: '12px 14px',
                  display: 'flex', alignItems: 'center', gap: '12px',
                }}
              >
                <span style={{ fontSize: '24px', flexShrink: 0 }}>{l.emoji}</span>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: '#111827', margin: '0 0 2px 0' }}>
                    {l.nome}
                    {!l.catalogo_id && (
                      <span style={{ fontSize: '10px', color: '#6b7280', fontWeight: '400', marginLeft: '6px' }}>personalizado</span>
                    )}
                  </p>
                  {l.familia && (
                    <p style={{ fontSize: '11px', color: '#9ca3af', margin: 0 }}>{l.familia}</p>
                  )}
                </div>

                {/* Confirmar remoção */}
                {confirmarId === l.id ? (
                  <div style={{ display: 'flex', gap: '6px', alignItems: 'center', flexShrink: 0 }}>
                    <span style={{ fontSize: '11px', color: '#6b7280' }}>Tens a certeza?</span>
                    <button
                      onClick={() => { remover(l.id); setConfirmarId(null) }}
                      style={{ fontSize: '11px', color: 'white', background: '#ef4444', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer' }}
                    >
                      Sim
                    </button>
                    <button
                      onClick={() => setConfirmarId(null)}
                      style={{ fontSize: '11px', color: '#6b7280', background: 'none', border: '1px solid #e5e7eb', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer' }}
                    >
                      Não
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmarId(l.id)}
                    style={{ fontSize: '12px', color: '#ef4444', background: 'none', border: '1px solid #fecaca', borderRadius: '8px', padding: '5px 10px', cursor: 'pointer', flexShrink: 0 }}
                  >
                    Remover
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af' }}>
            <p style={{ fontSize: '48px', margin: '0 0 16px 0' }}>🌱</p>
            <p style={{ fontSize: '15px', fontWeight: '500', color: '#6b7280', margin: '0 0 6px 0' }}>Ainda sem legumes</p>
            <p style={{ fontSize: '13px', margin: 0 }}>Adiciona os legumes do teu horto!</p>
          </div>
        )}
      </div>

      {mostrarModal && (
        <ModalAdicionar
          legumesAtivos={legumes}
          onAdicionar={handleAdicionar}
          onFechar={() => setMostrarModal(false)}
        />
      )}
    </div>
  )
}
