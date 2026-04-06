import { useState } from 'react'
import { useTalhoes } from '../context/TalhoesContext'
import { useOperacoes } from '../context/OperacoesContext'
import { useLegumes } from '../context/LegumesContext'

const TIPOS_OPERACAO = [
  { valor: 'sementeira', label: 'Sementeira', emoji: '🌱' },
  { valor: 'transplante', label: 'Transplante', emoji: '🪴' },
  { valor: 'rega', label: 'Rega', emoji: '💧' },
  { valor: 'fertilizacao', label: 'Fertilização', emoji: '🌿' },
  { valor: 'tratamento', label: 'Tratamento', emoji: '🧪' },
  { valor: 'colheita', label: 'Colheita', emoji: '🧺' },
  { valor: 'outro', label: 'Outro', emoji: '📝' },
]

const s = {
  // Overlay do modal
  overlay: {
    position: 'fixed', inset: 0,
    background: 'rgba(0,0,0,0.5)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    zIndex: 50,
  },
  // Caixa do modal
  modal: {
    background: 'white',
    borderRadius: '16px',
    width: 'calc(100% - 32px)',
    maxWidth: '352px',
    boxShadow: '0 8px 32px rgba(0,0,0,0.18)',
    padding: '24px',
  },
  // Label dos campos
  label: {
    display: 'block', fontSize: '13px',
    fontWeight: '600', color: '#374151',
    marginBottom: '6px',
  },
  // Inputs e selects
  input: {
    width: '100%', border: '1px solid #e5e7eb',
    borderRadius: '10px', padding: '10px 12px',
    fontSize: '14px', outline: 'none',
    boxSizing: 'border-box', color: '#111827',
  },
}

function FormNovaOperacao({ onGuardar, onCancelar, operacaoEditada }) {
  const { talhoes } = useTalhoes()
  const { legumes } = useLegumes()
  const [form, setForm] = useState(operacaoEditada ? {
    data: operacaoEditada.data,
    tipo: operacaoEditada.tipo,
    legume_id: operacaoEditada.legume_id,
    talhao_id: operacaoEditada.talhao_id,
    notas: operacaoEditada.notas,
  } : {
    data: new Date().toISOString().split('T')[0],
    tipo: 'sementeira',
    legume_id: '',
    talhao_id: '',
    notas: '',
  })

  const atualizar = (campo, valor) => setForm((f) => ({ ...f, [campo]: valor }))

  return (
    <div style={s.overlay} onClick={onCancelar}>
      <div style={s.modal} onClick={(e) => e.stopPropagation()}>

        <h2 style={{ fontSize: '17px', fontWeight: 'bold', margin: '0 0 20px 0', color: '#111827' }}>
          {operacaoEditada ? 'Editar Operação' : 'Nova Operação'}
        </h2>

        {/* Data */}
        <div style={{ marginBottom: '16px' }}>
          <label style={s.label}>Data</label>
          <input
            type="date"
            value={form.data}
            onChange={(e) => atualizar('data', e.target.value)}
            style={s.input}
          />
        </div>

        {/* Tipo */}
        <div style={{ marginBottom: '16px' }}>
          <label style={s.label}>Tipo de operação</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
            {TIPOS_OPERACAO.map((t) => (
              <button
                key={t.valor}
                onClick={() => atualizar('tipo', t.valor)}
                style={{
                  display: 'flex', flexDirection: 'column',
                  alignItems: 'center', gap: '4px',
                  padding: '10px 4px', borderRadius: '10px',
                  border: form.tipo === t.valor ? '2px solid #16a34a' : '1px solid #e5e7eb',
                  background: form.tipo === t.valor ? '#f0fdf4' : 'white',
                  color: form.tipo === t.valor ? '#15803d' : '#6b7280',
                  fontSize: '11px', fontWeight: '500',
                  cursor: 'pointer',
                }}
              >
                <span style={{ fontSize: '20px' }}>{t.emoji}</span>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Cultura */}
        <div style={{ marginBottom: '16px' }}>
          <label style={s.label}>Cultura (opcional)</label>
          <select
            value={form.legume_id}
            onChange={(e) => atualizar('legume_id', e.target.value)}
            style={{ ...s.input, background: 'white' }}
          >
            <option value="">— Selecionar —</option>
            {legumes.map((l) => (
              <option key={l.id} value={l.id}>{l.emoji} {l.nome}</option>
            ))}
          </select>
        </div>

        {/* Talhão */}
        <div style={{ marginBottom: '16px' }}>
          <label style={s.label}>Talhão (opcional)</label>
          <select
            value={form.talhao_id}
            onChange={(e) => atualizar('talhao_id', e.target.value)}
            style={{ ...s.input, background: 'white' }}
          >
            <option value="">— Selecionar —</option>
            {talhoes.length === 0 && (
              <option disabled>Ainda sem talhões criados</option>
            )}
            {talhoes.map((t) => (
              <option key={t.id} value={t.id}>🗺 {t.nome}{t.area ? ` (${t.area} m²)` : ''}</option>
            ))}
          </select>
        </div>

        {/* Notas */}
        <div style={{ marginBottom: '20px' }}>
          <label style={s.label}>Notas</label>
          <textarea
            value={form.notas}
            onChange={(e) => atualizar('notas', e.target.value)}
            placeholder="Descreve o que fizeste..."
            rows={3}
            style={{ ...s.input, resize: 'none', lineHeight: '1.6' }}
          />
        </div>

        {/* Botões */}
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
            onClick={() => onGuardar(form)}
            style={{
              flex: 1, padding: '12px', borderRadius: '10px',
              border: 'none', background: '#16a34a',
              color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            }}
          >
            {operacaoEditada ? 'Guardar alterações' : 'Guardar'}
          </button>
        </div>
      </div>
    </div>
  )
}

function CardOperacao({ op, ultimo, onEditar }) {
  const { talhoes } = useTalhoes()
  const { remover } = useOperacoes()
  const { legumes } = useLegumes()
  const [confirmar, setConfirmar] = useState(false)
  const tipo = TIPOS_OPERACAO.find((t) => t.valor === op.tipo) || TIPOS_OPERACAO[6]
  const legume = legumes.find((l) => l.id === Number(op.legume_id))
  const talhao = talhoes.find((t) => t.id === Number(op.talhao_id))
  const data = new Date(op.data).toLocaleDateString('pt-PT', { day: 'numeric', month: 'short', year: 'numeric' })

  return (
    <div style={{
      padding: '14px 16px',
      borderBottom: ultimo ? 'none' : '1px solid #f3f4f6',
    }}>
      <div style={{ display: 'flex', gap: '14px' }}>
        {/* Ícone */}
        <div style={{
          flexShrink: 0, width: '44px', height: '44px',
          borderRadius: '50%', background: '#f0fdf4',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '22px',
        }}>
          {tipo.emoji}
        </div>

        {/* Texto */}
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>{tipo.label}</span>
            {legume && (
              <span style={{
                fontSize: '12px', background: '#f3f4f6', color: '#4b5563',
                padding: '2px 8px', borderRadius: '999px',
              }}>
                {legume.emoji} {legume.nome}
              </span>
            )}
            {talhao && (
              <span style={{
                fontSize: '12px', background: '#f0fdf4', color: '#166534',
                padding: '2px 8px', borderRadius: '999px',
              }}>
                🗺 {talhao.nome}
              </span>
            )}
          </div>
          <p style={{ fontSize: '12px', color: '#9ca3af', margin: '0 0 6px 0' }}>{data}</p>
          {op.notas && (
            <p style={{ fontSize: '13px', color: '#4b5563', lineHeight: '1.6', margin: 0 }}>{op.notas}</p>
          )}
        </div>
      </div>

      {/* Acções */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '10px', marginLeft: '58px' }}>
        {!confirmar ? (
          <>
            <button onClick={() => onEditar(op)} style={{
              fontSize: '12px', color: '#2563eb', background: 'none',
              border: '1px solid #bfdbfe', borderRadius: '8px',
              padding: '4px 10px', cursor: 'pointer',
            }}>
              Editar
            </button>
            <button onClick={() => setConfirmar(true)} style={{
              fontSize: '12px', color: '#ef4444', background: 'none',
              border: '1px solid #fecaca', borderRadius: '8px',
              padding: '4px 10px', cursor: 'pointer',
            }}>
              Remover
            </button>
          </>
        ) : (
          <>
            <span style={{ fontSize: '12px', color: '#6b7280', alignSelf: 'center' }}>Tens a certeza?</span>
            <button onClick={() => remover(op.id)} style={{
              fontSize: '12px', color: 'white', background: '#ef4444',
              border: 'none', borderRadius: '8px', padding: '4px 10px', cursor: 'pointer',
            }}>
              Sim
            </button>
            <button onClick={() => setConfirmar(false)} style={{
              fontSize: '12px', color: '#6b7280', background: 'none',
              border: '1px solid #e5e7eb', borderRadius: '8px',
              padding: '4px 10px', cursor: 'pointer',
            }}>
              Cancelar
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default function Diario() {
  const { operacoes, adicionar, editar } = useOperacoes()
  const [mostrarForm, setMostrarForm] = useState(false)
  const [operacaoEditada, setOperacaoEditada] = useState(null)

  const abrirEditar = (op) => {
    setOperacaoEditada(op)
    setMostrarForm(true)
  }

  const fecharForm = () => {
    setMostrarForm(false)
    setOperacaoEditada(null)
  }

  const guardarOperacao = (form) => {
    if (operacaoEditada) {
      editar(operacaoEditada.id, form)
    } else {
      adicionar(form)
    }
    fecharForm()
  }

  return (
    <div>
      {/* Header */}
      <div style={{ background: '#15803d', color: 'white', padding: '20px 24px 16px 24px' }}>
        <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>Diário Agrícola</h1>
        <p style={{ color: '#bbf7d0', fontSize: '12px', margin: 0 }}>Registo de operações</p>
      </div>

      <div style={{ padding: '16px 16px 24px 16px' }}>
        {/* Botão nova operação */}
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
          <span style={{ fontSize: '18px' }}>+</span> Nova Operação
        </button>

        {/* Lista de operações */}
        {operacoes.length > 0 ? (
          <div style={{
            background: 'white', borderRadius: '14px',
            border: '1px solid #f3f4f6',
            boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
            overflow: 'hidden',
          }}>
            {operacoes.map((op, idx) => (
              <CardOperacao key={op.id} op={op} ultimo={idx === operacoes.length - 1} onEditar={abrirEditar} />
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#9ca3af' }}>
            <p style={{ fontSize: '48px', margin: '0 0 16px 0' }}>📖</p>
            <p style={{ fontSize: '15px', fontWeight: '500', color: '#6b7280', margin: '0 0 6px 0' }}>Diário vazio</p>
            <p style={{ fontSize: '13px', margin: 0 }}>Regista a tua primeira operação!</p>
          </div>
        )}
      </div>

      {mostrarForm && (
        <FormNovaOperacao
          onGuardar={guardarOperacao}
          onCancelar={fecharForm}
          operacaoEditada={operacaoEditada}
        />
      )}
    </div>
  )
}
