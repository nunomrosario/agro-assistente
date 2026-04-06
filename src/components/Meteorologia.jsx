import { useState, useEffect } from 'react'

const WMO_EMOJI = (code) => {
  if (code === 0) return { emoji: '☀️', desc: 'Céu limpo' }
  if (code <= 2) return { emoji: '🌤', desc: 'Parcialmente nublado' }
  if (code === 3) return { emoji: '☁️', desc: 'Nublado' }
  if (code <= 48) return { emoji: '🌫', desc: 'Nevoeiro' }
  if (code <= 55) return { emoji: '🌦', desc: 'Chuvisco' }
  if (code <= 65) return { emoji: '🌧', desc: 'Chuva' }
  if (code <= 75) return { emoji: '🌨', desc: 'Neve' }
  if (code <= 82) return { emoji: '🌦', desc: 'Aguaceiros' }
  return { emoji: '⛈', desc: 'Trovoada' }
}

const DIAS_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb']

async function buscarMeteo(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,weather_code,apparent_temperature,precipitation` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum` +
    `&timezone=auto&forecast_days=3`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Falha na API')
  return res.json()
}

function PopupMeteo({ meteo, localizacao, onFechar }) {
  const cur = meteo.current
  const daily = meteo.daily
  const agora = WMO_EMOJI(cur.weather_code)

  return (
    <div
      onClick={onFechar}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        zIndex: 50,
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: 'linear-gradient(160deg, #0369a1 0%, #0284c7 100%)',
          borderRadius: '20px',
          width: 'calc(100% - 32px)',
          maxWidth: '352px',
          padding: '24px',
          color: 'white',
          boxShadow: '0 8px 32px rgba(0,0,0,0.25)',
        }}
      >
        {/* Cabeçalho */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <p style={{ fontSize: '12px', color: '#bae6fd', margin: '0 0 4px 0' }}>{localizacao}</p>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px' }}>
              <span style={{ fontSize: '48px', fontWeight: 'bold', lineHeight: 1 }}>
                {Math.round(cur.temperature_2m)}°
              </span>
              <span style={{ fontSize: '14px', color: '#bae6fd', paddingBottom: '6px' }}>
                {agora.desc}
              </span>
            </div>
            <p style={{ fontSize: '13px', color: '#bae6fd', margin: '6px 0 0 0' }}>
              Sensação {Math.round(cur.apparent_temperature)}°
              {cur.precipitation > 0 && ` · Chuva ${cur.precipitation} mm`}
            </p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
            <span style={{ fontSize: '52px', lineHeight: 1 }}>{agora.emoji}</span>
            <button
              onClick={onFechar}
              style={{
                width: '28px', height: '28px', borderRadius: '50%',
                background: 'rgba(255,255,255,0.2)', border: 'none',
                color: 'white', fontSize: '16px', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >×</button>
          </div>
        </div>

        {/* Divisor */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.2)', marginBottom: '16px' }} />

        {/* Previsão 3 dias */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
          {daily.time.map((dataStr, i) => {
            const d = new Date(dataStr)
            const nomeDia = i === 0 ? 'Hoje' : i === 1 ? 'Amanhã' : DIAS_SEMANA[d.getDay()]
            const previsao = WMO_EMOJI(daily.weather_code[i])
            const chuva = daily.precipitation_sum[i]
            return (
              <div key={dataStr} style={{
                textAlign: 'center',
                background: i === 0 ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.07)',
                borderRadius: '12px', padding: '12px 4px',
              }}>
                <p style={{ fontSize: '12px', color: '#bae6fd', margin: '0 0 6px 0', fontWeight: i === 0 ? '700' : '400' }}>
                  {nomeDia}
                </p>
                <p style={{ fontSize: '26px', margin: '0 0 6px 0' }}>{previsao.emoji}</p>
                <p style={{ fontSize: '13px', margin: '0 0 4px 0', fontWeight: '600' }}>
                  {Math.round(daily.temperature_2m_max[i])}°
                  <span style={{ color: '#bae6fd', fontWeight: '400' }}> / {Math.round(daily.temperature_2m_min[i])}°</span>
                </p>
                {chuva > 0 ? (
                  <p style={{ fontSize: '11px', color: '#bae6fd', margin: 0 }}>💧 {chuva.toFixed(1)}mm</p>
                ) : (
                  <p style={{ fontSize: '11px', color: 'rgba(186,230,253,0.5)', margin: 0 }}>Sem chuva</p>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Meteorologia() {
  const [meteo, setMeteo] = useState(null)
  const [erro, setErro] = useState(false)
  const [localizacao, setLocalizacao] = useState('')
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    const obterDados = async (lat, lon, nomeLoc) => {
      try {
        const dados = await buscarMeteo(lat, lon)
        setMeteo(dados)
        setLocalizacao(nomeLoc)
      } catch {
        setErro(true)
      }
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => obterDados(pos.coords.latitude, pos.coords.longitude, 'A tua localização'),
        () => obterDados(38.7169, -9.1399, 'Lisboa'),
        { timeout: 5000 }
      )
    } else {
      obterDados(38.7169, -9.1399, 'Lisboa')
    }
  }, [])

  if (erro) return null

  if (!meteo) {
    return (
      <div style={{
        background: 'white', borderRadius: '12px',
        boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
        padding: '12px 16px',
        color: '#9ca3af', fontSize: '13px',
      }}>
        🌤 A carregar meteorologia...
      </div>
    )
  }

  const cur = meteo.current
  const daily = meteo.daily
  const agora = WMO_EMOJI(cur.weather_code)

  return (
    <>
      {/* Card compacto */}
      <div
        onClick={() => setAberto(true)}
        style={{
          background: 'linear-gradient(135deg, #0369a1 0%, #0284c7 100%)',
          borderRadius: '14px',
          boxShadow: '0 2px 10px rgba(3,105,161,0.2)',
          padding: '12px 16px',
          color: 'white',
          cursor: 'pointer',
          userSelect: 'none',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          {/* Esquerda: emoji + temp + descrição */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '28px', lineHeight: 1 }}>{agora.emoji}</span>
            <div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '6px' }}>
                <span style={{ fontSize: '22px', fontWeight: 'bold', lineHeight: 1 }}>
                  {Math.round(cur.temperature_2m)}°
                </span>
                <span style={{ fontSize: '13px', color: '#bae6fd' }}>{agora.desc}</span>
              </div>
              <p style={{ fontSize: '11px', color: '#bae6fd', margin: '3px 0 0 0' }}>
                {localizacao} · Máx {Math.round(daily.temperature_2m_max[0])}° / Mín {Math.round(daily.temperature_2m_min[0])}°
              </p>
            </div>
          </div>
          {/* Direita: seta */}
          <span style={{ fontSize: '16px', color: 'rgba(255,255,255,0.6)' }}>›</span>
        </div>
      </div>

      {/* Popup com detalhe */}
      {aberto && (
        <PopupMeteo meteo={meteo} localizacao={localizacao} onFechar={() => setAberto(false)} />
      )}
    </>
  )
}
