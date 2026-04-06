import { useState } from 'react'
import { useTalhoes } from '../context/TalhoesContext'
import { useOperacoes } from '../context/OperacoesContext'
import { useLegumes } from '../context/LegumesContext'

const TIPOS_EMOJI = {
  sementeira: '🌱', transplante: '🪴', rega: '💧',
  fertilizacao: '🌿', tratamento: '🧪', colheita: '🧺', outro: '📝',
}

const s = {
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 50,
  },
  modal: {
    background: 'white',
    borderRadius: '16px',
    width: 'calc(100% - 32px)',
    maxWidth: '352px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
    padding: '24px',
  },
  label: {
    display: 'block', fontSize: '13px',
    fontWeight: '600', color: '#374151',
    marginBottom: '6px',
  },
  input: {
    width: '100%', border: '1px solid #e5e7eb',
    borderRadius: '10px', padding: '10px 12px',
    fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', color: '#111827',
  },
}

function FormNovoTalhao({ onGuardar, onCancelar, talhaoEditado }) {
  const [form, setForm] = useState(talhaoEditado
    ? { nome: talhaoEditado.nome, area: talhaoEditado.area, notas: talhaoEditado.notas }
    : { nome: '', area: '', notas: '' }
  )
  const atualizar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))
  const valido = form.nome.trim().length > 0

  return (
    <div style={s.overlay} onClick={onCancelar}>
      <div style={s.modal} onClick={(e) => e.stopPropagation()}>
        <h2 style={{ fontSize: '17px', fontWeight: 'bold', margin: '0 0 20px 0', color: '#111827' }}>
          {talhaoEditado ? 'Editar Talhão' : 'Novo Talhão'}
        </h2>

        <div style={{ marginBottom: '16px' }}>
          <label style={s.label}>Nome *</label>
          <input
            type="text"
            value={form.nome}
            onChange={(e) => atualizar('nome', e.target.value)}
            placeholder="Ex: Canteiro Norte, Estufa, Vasos..."
            style={s.input}
            autoFocus
          />
        </div>

        <div style={{ marginBottom: '16px' }}>
          <label style={s.label}>Área (m²) — opcional</label>
          <input
            type="number"
            value={form.area}
            onChange={(e) => atualizar('area', e.target.value)}
            placeholder="Ex: 4"
            min="0"
            step="0.5"
            style={s.input}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={s.label}>Notas — opcional</label>
          <textarea
            value={form.notas}
            onChange={(e) => atualizar('notas', e.target.value)}
            placeholder="Ex: Solo argiloso, exposição sul, regado por gotejamento..."
            rows={3}
            style={{ ...s.input, resize: 'none', lineHeight: '1.6' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={onCancelar}
            style={{
              flex: 1, padding: '12px', borderRadius: '10px',
              border: '1px solid #e5e7eb', background: 'white',
              color: '#6b7280', fontSize: '14px', fontWeight: '500', cursor: 'pointer',
            }}
          >
            Cancelar
          </button>
          <button
            onClick={() => valido && onGuardar(form)}
            style={{
              flex: 1, padding: '12px', borderRadius: '10px',
              border: 'none', background: valido ? '#16a34a' : '#d1fae5',
              color: 'white', fontSize: '14px', fontWeight: '600',
              cursor: valido ? 'pointer' : 'not-allowed',
            }}
          >
            {talhaoEditado ? 'Guardar alterações' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}

function CardTalhao({ talhao, onRemover, onEditar }) {
  const { operacoes } = useOperacoes()
  const { legumes } = useLegumes()
  const [confirmar, setConfirmar] = useState(false)
  const opsTalhao = operacoes.filter((op) => Number(op.talhao_id) === talhao.id)

  return (
    <div style={{
      background: 'white', borderRadius: '14px',
      border: '1px solid #f3f4f6',
      boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
      overflow: 'hidden',
    }}>
      {/* Cabeçalho do card */}
      <div style={{
        background: 'linear-gradient(135deg, #15803d, #16a34a)',
        padding: '14px 16px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <span style={{ fontSize: '22px' }}>🗺</span>
          <span style={{ color: 'white', fontWeight: '700', fontSize: '16px' }}>
            {talhao.nome}
          </span>
        </div>
        {talhao.area && (
          <span style={{
            background: 'rgba(255,255,255,0.2)', color: 'white',
            fontSize: '12px', fontWeight: '500',
            padding: '3px 10px', borderRadius: '999px',
          }}>
            {talhao.area} m²
          </span>
        )}
      </div>

      {/* Corpo do card */}
      <div style={{ padding: '14px 16px' }}>
        {talhao.notas ? (
          <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.6', margin: '0 0 12px 0' }}>
            {talhao.notas}
          </p>
        ) : (
          <p style={{ fontSize: '13px', color: '#9ca3af', margin: '0 0 12px 0', fontStyle: 'italic' }}>
            Sem notas
          </p>
        )}

        {/* Histórico de operações deste talhão */}
        {opsTalhao.length > 0 && (
          <div style={{ marginBottom: '12px' }}>
            <p style={{ fontSize: '12px', fontWeight: '600', color: '#6b7280', margin: '0 0 8px 0' }}>
              Operações ({opsTalhao.length})
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {opsTalhao.slice(0, 3).map((op) => {
                const legume = legumes.find((l) => l.id === Number(op.legume_id))
                return (
                  <div key={op.id} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    background: '#f9fafb', borderRadius: '8px', padding: '6px 10px',
                  }}>
                    <span style={{ fontSize: '14px' }}>{TIPOS_EMOJI[op.tipo] || '📝'}</span>
                    <span style={{ fontSize: '12px', color: '#374151', flex: 1 }}>
                      {op.tipo.charAt(0).toUpperCase() + op.tipo.slice(1)}
                      {legume && <span style={{ color: '#6b7280' }}> · {legume.emoji} {legume.nome}</span>}
                    </span>
                    <span style={{ fontSize: '11px', color: '#9ca3af' }}>
                      {new Date(op.data).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                )
              })}
              {opsTalhao.length > 3 && (
                <p style={{ fontSize: '11px', color: '#9ca3af', margin: '2px 0 0 0', textAlign: 'center' }}>
                  +{opsTalhao.length - 3} mais no Diário
                </p>
              )}
            </div>
          </div>
        )}

        {/* Botões acção */}
        {!confirmar ? (
          <div style={{ display: 'flex', gap: '8px' }}>
            <button onClick={() => onEditar(talhao)} style={{
              fontSize: '12px', color: '#2563eb', background: 'none',
              border: '1px solid #bfdbfe', borderRadius: '8px',
              padding: '5px 10px', cursor: 'pointer',
            }}>
              Editar
            </button>
            <button onClick={() => setConfirmar(true)} style={{
              fontSize: '12px', color: '#ef4444', background: 'none',
              border: '1px solid #fecaca', borderRadius: '8px',
              padding: '5px 10px', cursor: 'pointer',
            }}>
              Remover
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: '#6b7280' }}>Tens a certeza?</span>
            <button
              onClick={() => onRemover(talhao.id)}
              style={{
                fontSize: '12px', color: 'white', background: '#ef4444',
                border: 'none', borderRadius: '8px',
                padding: '5px 10px', cursor: 'pointer',
              }}
            >
              Sim, remover
            </button>
            <button
              onClick={() => setConfirmar(false)}
              style={{
                fontSize: '12px', color: '#6b7280', background: 'none',
                border: '1px solid #e5e7eb', borderRadius: '8px',
                padding: '5px 10px', cursor: 'pointer',
              }}
            >
              Cancelar
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default function Talhoes() {
  const { talhoes, adicionar, remover, editar } = useTalhoes()
  const [mostrarForm, setMostrarForm] = useState(false)
  const [talhaoEditado, setTalhaoEditado] = useState(null)

  const abrirEditar = (talhao) => {
    setTalhaoEditado(talhao)
    setMostrarForm(true)
  }

  const fecharForm = () => {
    setMostrarForm(false)
    setTalhaoEditado(null)
  }

  const guardar = (form) => {
    if (talhaoEditado) {
      editar(talhaoEditado.id, form)
    } else {
      adicionar(form)
    }
    fecharForm()
  }

  return (
    <div>
      <div style={{ background: '#15803d', color: 'white', padding: '20px 24px 16px 24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Talhões</h1>
        <p style={{ color: '#bbf7d0', fontSize: '12px', margin: 0 }}>Gestão dos locais de cultivo</p>
      </div>

      <div style={{ padding: '16px 16px 24px 16px' }}>
        <button
          onClick={() => setMostrarForm(true)}
          style={{
            width: '100%', padding: '14px', borderRadius: '12px',
            border: 'none', background: '#16a34a', color: 'white',
            fontSize: '15px', fontWeight: '600', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '8px', marginBottom: '16px',
            boxShadow: '0 2px 8px rgba(22,163,74,0.3)',
          }}
        >
          <span style={{ fontSize: '18px' }}>+</span> Novo Talhão
        </button>

        {talhoes.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {talhoes.map((t) => (
              <CardTalhao key={t.id} talhao={t} onRemover={remover} onEditar={abrirEditar} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af' }}>
            <p style={{ fontSize: '48px', margin: '0 0 16px 0' }}>🗺</p>
            <p style={{ fontSize: '15px', fontWeight: '500', color: '#6b7280', margin: '0 0 6px 0' }}>
              Ainda sem talhões
            </p>
            <p style={{ fontSize: '13px', margin: 0 }}>
              Adiciona os teus locais de cultivo!
            </p>
          </div>
        )}
      </div>

      {mostrarForm && (
        <FormNovoTalhao onGuardar={guardar} onCancelar={fecharForm} talhaoEditado={talhaoEditado} />
      )}
    </div>
  )
}
