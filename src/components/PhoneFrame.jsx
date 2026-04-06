import { useState, useEffect } from 'react'

function formatTime(date) {
  return date.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
}

// Ícone de sinal
function SignalIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
      <rect x="0" y="8" width="3" height="4" rx="0.5" opacity="1" />
      <rect x="4.5" y="5.5" width="3" height="6.5" rx="0.5" opacity="1" />
      <rect x="9" y="3" width="3" height="9" rx="0.5" opacity="1" />
      <rect x="13.5" y="0" width="3" height="12" rx="0.5" opacity="0.35" />
    </svg>
  )
}

// Ícone de WiFi
function WifiIcon() {
  return (
    <svg width="16" height="12" viewBox="0 0 24 18" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round">
      <path d="M1 6 C5 1 19 1 23 6" opacity="0.35" />
      <path d="M4.5 9.5 C7 6.5 17 6.5 19.5 9.5" />
      <path d="M8 13 C9.5 11 14.5 11 16 13" />
      <circle cx="12" cy="16.5" r="1.5" fill="white" stroke="none" />
    </svg>
  )
}

// Ícone de bateria
function BatteryIcon() {
  return (
    <svg width="22" height="12" viewBox="0 0 22 12" fill="none">
      <rect x="0.5" y="0.5" width="18" height="11" rx="2.5" stroke="white" strokeWidth="1.2" />
      <rect x="2" y="2" width="13" height="8" rx="1.5" fill="white" />
      <path d="M19.5 4v4a2 2 0 000-4z" fill="white" opacity="0.6" />
    </svg>
  )
}

function StatusBar() {
  const [time, setTime] = useState(() => formatTime(new Date()))

  useEffect(() => {
    const id = setInterval(() => setTime(formatTime(new Date())), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div style={{
      height: '36px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 18px',
      background: '#15803d',
      flexShrink: 0,
    }}>
      <span style={{ fontSize: '13px', fontWeight: '600', color: 'white', letterSpacing: '0.3px' }}>
        {time}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '7px' }}>
        <SignalIcon />
        <WifiIcon />
        <BatteryIcon />
      </div>
    </div>
  )
}

function GestureBar() {
  return (
    <div style={{
      height: '28px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}>
      <div style={{
        width: '110px', height: '4px',
        background: 'rgba(255,255,255,0.28)',
        borderRadius: '2px',
      }} />
    </div>
  )
}

export default function PhoneFrame({ children }) {
  return (
    <div style={{
      width: '390px',
      height: 'min(880px, 95vh)',
      background: '#111111',
      borderRadius: '44px',
      padding: '12px 12px 0 12px',
      boxShadow: '0 40px 100px rgba(0,0,0,0.55), 0 0 0 1px #2a2a2a, inset 0 0 0 1px #3a3a3a',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
    }}>
      {/* Ecrã */}
      <div style={{
        flex: 1,
        background: '#f9fafb',
        borderRadius: '32px',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        position: 'relative',
      }}>
        <StatusBar />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0 }}>
          {children}
        </div>
      </div>
      {/* Barra de gesto Android */}
      <GestureBar />
    </div>
  )
}
