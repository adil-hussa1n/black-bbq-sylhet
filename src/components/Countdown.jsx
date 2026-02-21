import { useState, useEffect, useRef } from 'react'

const TARGET = new Date('2026-03-15T00:00:00+06:00').getTime()
const pad = (n) => String(n).padStart(2, '0')

const getTimeLeft = () => {
    const diff = Math.max(0, TARGET - Date.now())
    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / (1000 * 60)) % 60),
        seconds: Math.floor((diff / 1000) % 60),
    }
}

const CountBox = ({ value, label }) => {
    const [prevVal, setPrevVal] = useState(value)
    const [popping, setPopping] = useState(false)

    useEffect(() => {
        if (value !== prevVal) {
            setPopping(true)
            const t = setTimeout(() => setPopping(false), 300)
            setPrevVal(value)
            return () => clearTimeout(t)
        }
    }, [value, prevVal])

    return (
        <div
            style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '0.75rem',
                background: 'rgba(255,255,255,0.03)',
                backdropFilter: 'blur(20px)',
                WebkitBackdropFilter: 'blur(20px)',
                border: '1px solid rgba(255,106,0,0.15)',
                borderRadius: '1rem',
                padding: 'clamp(1rem, 3vw, 2rem) clamp(1.2rem, 3.5vw, 2.2rem)',
                minWidth: 'clamp(70px, 15vw, 115px)',
                boxShadow: '0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(255,106,0,0.06)',
            }}
        >
            <span
                style={{
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 900,
                    fontSize: 'clamp(2rem, 5.5vw, 3.8rem)',
                    lineHeight: 1,
                    background: 'linear-gradient(135deg, #ffffff 20%, #ffb36b 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    animation: popping ? 'num-pop 0.3s ease-out forwards' : 'none',
                    display: 'block',
                }}
            >
                {pad(value)}
            </span>
            <div style={{ width: '100%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.4), transparent)' }} />
            <span
                style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 500,
                    fontSize: 'clamp(0.55rem, 1vw, 0.65rem)',
                    letterSpacing: '0.25em',
                    textTransform: 'uppercase',
                    color: 'rgba(200,169,106,0.65)',
                }}
            >
                {label}
            </span>
        </div>
    )
}

const Sep = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignSelf: 'center', marginBottom: '1.5rem' }}>
        {[0, 1].map(i => (
            <div
                key={i}
                style={{
                    width: '6px', height: '6px', borderRadius: '50%',
                    background: '#ff6a00',
                    boxShadow: '0 0 8px #ff6a00',
                    animation: `glow-pulse ${1.2 + i * 0.3}s ease-in-out infinite`,
                    animationDelay: `${i * 0.2}s`,
                }}
            />
        ))}
    </div>
)

const Countdown = () => {
    const [time, setTime] = useState(getTimeLeft())
    const sectionRef = useRef(null)

    useEffect(() => {
        const interval = setInterval(() => setTime(getTimeLeft()), 1000)
        return () => clearInterval(interval)
    }, [])

    useEffect(() => {
        const el = sectionRef.current
        if (!el) return
        const obs = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) { el.classList.add('revealed'); obs.disconnect() } },
            { threshold: 0.1 }
        )
        obs.observe(el)
        return () => obs.disconnect()
    }, [])

    return (
        <section
            style={{
                position: 'relative',
                width: '100%',
                backgroundColor: '#0b0b0b',
                padding: '6rem 1.5rem',
                overflow: 'hidden',
            }}
            id="countdown"
        >
            {/* Background glow */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(255,45,0,0.07) 0%, transparent 65%)',
            }} />

            {/* Top divider */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.25), transparent)',
            }} />

            <div
                ref={sectionRef}
                className="reveal-on-scroll"
                style={{ position: 'relative', zIndex: 10, maxWidth: '900px', margin: '0 auto', textAlign: 'center', width: '100%' }}
            >
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', letterSpacing: '0.4em', textTransform: 'uppercase', color: '#ff6a00', marginBottom: '1rem' }}>
                    ✦ &nbsp; Limited Time &nbsp; ✦
                </p>
                <h2
                    style={{
                        fontFamily: 'Playfair Display, serif',
                        fontWeight: 900,
                        fontSize: 'clamp(1.8rem, 5vw, 3.2rem)',
                        background: 'linear-gradient(135deg, #ffffff 30%, #e8ddd0 90%)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        marginBottom: '0.75rem',
                    }}
                >
                    Grand Opening Countdown
                </h2>
                <p style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300, color: 'rgba(232,221,208,0.45)', fontSize: '0.95rem', marginBottom: '3.5rem', maxWidth: '400px', margin: '0 auto 3.5rem' }}>
                    Mark your calendar — something extraordinary is about to begin.
                </p>

                {/* Timer */}
                <div style={{ display: 'flex', alignItems: 'stretch', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                    <CountBox value={time.days} label="Days" />
                    <Sep />
                    <CountBox value={time.hours} label="Hours" />
                    <Sep />
                    <CountBox value={time.minutes} label="Minutes" />
                    <Sep />
                    <CountBox value={time.seconds} label="Seconds" />
                </div>
            </div>

            {/* Bottom divider */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(255,106,0,0.2), transparent)',
            }} />
        </section>
    )
}

export default Countdown
