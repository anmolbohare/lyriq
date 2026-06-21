import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Hero = () => {
  const navigate = useNavigate()
  const [flipped, setFlipped] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setFlipped(prev => !prev)
    }, 2500)
    return () => clearInterval(interval)
  }, [])

  const bars = [14, 28, 20, 36, 24, 40, 18, 32, 26, 38, 16, 30, 22, 36, 20, 28, 34, 18]

  return (
    <div style={{
      background: '#0a0a0a',
      minHeight: '520px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 2rem',
      position: 'relative',
      overflow: 'hidden',
      borderRadius: '12px',
    }}>

      {/* Dot grid background */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
        backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.035) 1px, transparent 1px)',
        backgroundSize: '28px 28px',
        pointerEvents: 'none'
      }} />

      {/* Pink glow left */}
      <div style={{
        position: 'absolute', top: '30%', left: '-80px',
        width: '300px', height: '300px',
        background: 'radial-gradient(circle, rgba(233,30,140,0.12) 0%, transparent 70%)',
        pointerEvents: 'none'
      }} />

      {/* Content wrapper — left: tshirt, right: text */}
      <div style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '80px',
        width: '100%',
        maxWidth: '1000px',
        position: 'relative',
        zIndex: 1,
      }}>

        {/* LEFT — T-shirt flip card */}
        <div style={{ flexShrink: 0, perspective: '1000px' }}>
          <div onClick={() => setFlipped(p => !p)} style={{
            width: '200px',
            height: '220px',
            position: 'relative',
            cursor: 'pointer',
            transformStyle: 'preserve-3d',
            transition: 'transform 0.6s ease',
            transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
          }}>

            {/* FRONT */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
            }}>
              <TShirtShape>
                <p style={{ color: '#fff', fontSize: '30px', fontWeight: 800, letterSpacing: '3px', fontFamily: 'monospace', margin: '0 0 6px' }}>3:59</p>
                <div style={{ width: '90px', height: '75px', background: '#1a1a1a', border: '1px solid #444', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 8px' }}>
                  <p style={{ color: '#aaa', fontSize: '9px', textAlign: 'center', lineHeight: 1.5, fontFamily: 'monospace', margin: 0 }}>DIVINE<br />PUNYA<br />PAAP</p>
                </div>
                {/* <p style={{ color: '#e91e8c', fontSize: '11px', fontWeight: 700, letterSpacing: '4px', fontFamily: 'monospace', margin: 0 }}>DIVINE</p> */}
              </TShirtShape>
            </div>

            {/* BACK */}
            <div style={{
              position: 'absolute', inset: 0,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}>
              <TShirtShape>
                <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '7.5px', lineHeight: 2.1, fontFamily: 'monospace', margin: 0, letterSpacing: '0.5px', textAlign: 'center', padding: '0 6px' }}>
                  Sab kuch apan risk karte<br />
                  Tootata tara dikhe,<br />
                  toh abhi bhi hum wish karte<br />
                  Aasman ko dekh kar<br />
                  abhi hum kiss karte
                </p>
              </TShirtShape>
            </div>

          </div>

          {/* Flip hint */}
          <p style={{ color: 'rgba(255,255,255,0.25)', fontSize: '10px', textAlign: 'center', marginTop: '12px', letterSpacing: '2px', fontFamily: 'monospace' }}>CLICK TO FLIP</p>
        </div>

        {/* RIGHT — Text content */}
        <div style={{ maxWidth: '360px' }}>
          <p style={{ color: '#e91e8c', fontSize: '10px', letterSpacing: '4px', marginBottom: '16px', fontFamily: 'monospace' }}>NEW DROP</p>

          <h1 style={{
            color: '#fff',
            fontSize: '46px',
            fontWeight: 700,
            lineHeight: 1.15,
            marginBottom: '16px',
            fontFamily: 'system-ui, sans-serif',
            letterSpacing: '-0.5px'
          }}>
            Wear your<br />
            <span style={{ color: '#e91e8c' }}>favorite</span> song
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: '14px', lineHeight: 1.7, marginBottom: '32px' }}>
            Clothing inspired by the music you live by.<br />
            Every lyric. Every memory. On fabric.
          </p>

          <button
            onClick={() => navigate('/collection')}
            onMouseEnter={e => { e.target.style.background = '#e91e8c'; e.target.style.color = '#fff'; e.target.style.borderColor = '#e91e8c' }}
            onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.color = '#fff'; e.target.style.borderColor = 'rgba(255,255,255,0.4)' }}
            style={{
              background: 'transparent',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.4)',
              padding: '13px 32px',
              fontSize: '11px',
              fontWeight: 600,
              cursor: 'pointer',
              letterSpacing: '3px',
              borderRadius: '2px',
              transition: 'all 0.2s ease',
              marginBottom: '32px',
            }}>
            SHOP NOW
          </button>

          {/* Soundwave */}
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: '5px', height: '44px' }}>
            {bars.map((h, i) => (
              <div key={i} style={{
                width: '3px',
                height: `${h}px`,
                background: i % 3 === 0 ? '#e91e8c' : 'rgba(255,255,255,0.2)',
                borderRadius: '2px',
                animation: `wave 1.2s ease-in-out ${(i * 0.08).toFixed(2)}s infinite`,
                transformOrigin: 'bottom'
              }} />
            ))}
          </div>
        </div>

      </div>

      <style>{`
        @keyframes wave {
          0%, 100% { transform: scaleY(0.4); }
          50% { transform: scaleY(1); }
        }
      `}</style>
    </div>
  )
}

/* T-shirt SVG shape wrapper */
const TShirtShape = ({ children }) => (
  <div style={{ position: 'relative', width: '200px', height: '220px' }}>
    <svg viewBox="0 0 200 220" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <path d="M60,10 L10,50 L40,65 L40,200 L160,200 L160,65 L190,50 L140,10 Q120,28 100,28 Q80,28 60,10 Z"
        fill="#1a1a1a" stroke="#333" strokeWidth="1.5" />
    </svg>
    <div style={{
      position: 'absolute',
      top: '55px', left: '50%',
      transform: 'translateX(-50%)',
      textAlign: 'center',
      width: '120px',
    }}>
      {children}
    </div>
  </div>
)

export default Hero