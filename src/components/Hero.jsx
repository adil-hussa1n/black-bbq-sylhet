/**
 * Hero – Full-screen luxury "Coming Soon" section
 * Clean, bold, cinematic. Pure CSS animations — always visible.
 */
const Hero = () => {
    return (
        <section
            id="home"
            style={{
                position: 'relative',
                width: '100%',
                minHeight: '100vh',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: '#0b0b0b',
                overflow: 'hidden',
            }}
        >
            {/* ── Layered background ── */}

            {/* Base animated gradient */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'radial-gradient(ellipse 100% 70% at 50% 100%, rgba(255,45,0,0.18) 0%, rgba(255,106,0,0.08) 35%, transparent 65%)',
            }} />

            {/* Vignette edges */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'radial-gradient(ellipse 120% 80% at 50% 50%, transparent 40%, rgba(0,0,0,0.65) 100%)',
            }} />

            {/* Subtle grid */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                backgroundImage: `
          repeating-linear-gradient(0deg, rgba(255,255,255,0.018) 0, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 44px),
          repeating-linear-gradient(90deg, rgba(255,255,255,0.018) 0, rgba(255,255,255,0.018) 1px, transparent 1px, transparent 44px)
        `,
            }} />

            {/* Ember particles */}
            {Array.from({ length: 14 }, (_, i) => ({
                left: `${10 + (i * 6.5 + Math.sin(i) * 15) % 80}%`,
                bottom: `${4 + (i * 5.3) % 50}%`,
                size: i % 3 === 0 ? 3 : 2,
                color: i % 2 === 0 ? '#ff2d00' : '#ff6a00',
                dur: 2.8 + i * 0.25,
                delay: i * 0.2,
            })).map((p, i) => (
                <div key={i} style={{
                    position: 'absolute', borderRadius: '50%', pointerEvents: 'none',
                    width: p.size, height: p.size,
                    background: p.color,
                    boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
                    left: p.left, bottom: p.bottom,
                    animation: `ember-float ${p.dur}s ease-in-out infinite`,
                    animationDelay: `${p.delay}s`,
                }} />
            ))}

            {/* ── Main content ── */}
            <div style={{
                position: 'relative', zIndex: 10,
                textAlign: 'center',
                padding: '0 1.5rem',
                maxWidth: '860px',
                margin: '0 auto',
                width: '100%',
            }}>

                {/* Top badge */}
                <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
                    marginBottom: '2.5rem',
                    animation: 'fade-in-up 0.8s cubic-bezier(.16,1,.3,1) both',
                    animationDelay: '0.1s',
                }}>
                    <div style={{ height: '1px', width: '2.5rem', background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.6))' }} />
                    <span style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.65rem',
                        fontWeight: 500,
                        letterSpacing: '0.4em',
                        textTransform: 'uppercase',
                        color: 'rgba(200,169,106,0.75)',
                    }}>
                        Sylhet, Bangladesh · Est. 2026
                    </span>
                    <div style={{ height: '1px', width: '2.5rem', background: 'linear-gradient(90deg, rgba(200,169,106,0.6), transparent)' }} />
                </div>

                {/* ── Brand name ── */}
                <div style={{
                    animation: 'fade-in-up 1s cubic-bezier(.16,1,.3,1) both',
                    animationDelay: '0.2s',
                }}>
                    {/* BLACK BBQ */}
                    <h1 style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        fontWeight: 900,
                        fontSize: 'clamp(3.5rem, 11vw, 8.5rem)',
                        lineHeight: 0.92,
                        letterSpacing: '-0.01em',
                        color: '#ffffff',
                        margin: 0,
                        textShadow: '0 2px 40px rgba(0,0,0,0.8)',
                    }}>
                        BLACK BBQ
                    </h1>

                    {/* SYLHET — fire gradient */}
                    <div style={{
                        fontFamily: 'Playfair Display, Georgia, serif',
                        fontWeight: 900,
                        fontSize: 'clamp(3.5rem, 11vw, 8.5rem)',
                        lineHeight: 0.95,
                        letterSpacing: '0.05em',
                        marginBottom: '0.15em',
                        background: 'linear-gradient(135deg, #ff2d00 0%, #ff6a00 50%, #ffa040 100%)',
                        backgroundSize: '200% auto',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text',
                        animation: 'shimmer 4s linear 0.8s infinite',
                    }}>
                        SYLHET
                    </div>
                </div>

                {/* Thin gold line divider */}
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem',
                    margin: '2rem 0',
                    animation: 'fade-in-up 0.8s cubic-bezier(.16,1,.3,1) both',
                    animationDelay: '0.45s',
                }}>
                    <div style={{ height: '1px', flex: '0 0 clamp(3rem, 8vw, 7rem)', background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.5))' }} />
                    <div style={{
                        width: '5px', height: '5px', borderRadius: '50%',
                        background: '#c8a96a',
                        boxShadow: '0 0 8px #c8a96a, 0 0 20px rgba(200,169,106,0.4)',
                        animation: 'gold-glow 2s ease-in-out infinite',
                    }} />
                    <div style={{
                        fontFamily: 'Inter, sans-serif',
                        fontSize: '0.6rem',
                        fontWeight: 500,
                        letterSpacing: '0.45em',
                        textTransform: 'uppercase',
                        color: 'rgba(200,169,106,0.5)',
                        whiteSpace: 'nowrap',
                    }}>
                        Premium Grill Experience
                    </div>
                    <div style={{
                        width: '5px', height: '5px', borderRadius: '50%',
                        background: '#c8a96a',
                        boxShadow: '0 0 8px #c8a96a, 0 0 20px rgba(200,169,106,0.4)',
                        animation: 'gold-glow 2s ease-in-out 0.4s infinite',
                    }} />
                    <div style={{ height: '1px', flex: '0 0 clamp(3rem, 8vw, 7rem)', background: 'linear-gradient(90deg, rgba(200,169,106,0.5), transparent)' }} />
                </div>

                {/* COMING SOON */}
                <div style={{
                    animation: 'fade-in-up 0.9s cubic-bezier(.16,1,.3,1) both',
                    animationDelay: '0.6s',
                    marginBottom: '1.5rem',
                }}>
                    <span style={{
                        display: 'inline-block',
                        fontFamily: 'Inter, sans-serif',
                        fontWeight: 700,
                        fontSize: 'clamp(0.65rem, 1.4vw, 0.85rem)',
                        letterSpacing: '0.65em',
                        textTransform: 'uppercase',
                        color: '#ff6a00',
                        padding: '0.85rem 2.5rem',
                        border: '1px solid rgba(255,106,0,0.4)',
                        borderRadius: '3px',
                        background: 'rgba(255,45,0,0.05)',
                        animation: 'border-glow 2.5s ease-in-out infinite',
                        backdropFilter: 'blur(8px)',
                    }}>
                        Coming Soon
                    </span>
                </div>

                {/* Tagline */}
                <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    fontStyle: 'italic',
                    fontSize: 'clamp(0.875rem, 1.8vw, 1.1rem)',
                    color: 'rgba(232,221,208,0.45)',
                    letterSpacing: '0.04em',
                    margin: '0 0 3.5rem',
                    animation: 'fade-in-up 0.9s cubic-bezier(.16,1,.3,1) both',
                    animationDelay: '0.75s',
                }}>
                    "Something Delicious is Grilling…"
                </p>

                {/* CTA buttons */}
                <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: '1rem', flexWrap: 'wrap',
                    animation: 'fade-in-up 0.9s cubic-bezier(.16,1,.3,1) both',
                    animationDelay: '0.9s',
                }}>
                    <a
                        href="#subscribe"
                        style={{
                            fontFamily: 'Inter, sans-serif', fontWeight: 600,
                            fontSize: '0.78rem', letterSpacing: '0.15em', textTransform: 'uppercase',
                            color: '#0b0b0b', textDecoration: 'none',
                            padding: '0.9rem 2.2rem', borderRadius: '3px',
                            background: 'linear-gradient(135deg, #ff2d00, #ff6a00)',
                            boxShadow: '0 4px 24px rgba(255,45,0,0.45)',
                            transition: 'transform 0.2s ease, box-shadow 0.2s ease',
                            display: 'inline-block',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.transform = 'translateY(-2px)'
                            e.currentTarget.style.boxShadow = '0 8px 32px rgba(255,45,0,0.65)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.transform = 'translateY(0)'
                            e.currentTarget.style.boxShadow = '0 4px 24px rgba(255,45,0,0.45)'
                        }}
                    >
                        Get Notified
                    </a>
                    <a
                        href="#countdown"
                        style={{
                            fontFamily: 'Inter, sans-serif', fontWeight: 500,
                            fontSize: '0.78rem', letterSpacing: '0.12em', textTransform: 'uppercase',
                            color: 'rgba(200,169,106,0.8)', textDecoration: 'none',
                            padding: '0.9rem 2.2rem', borderRadius: '3px',
                            border: '1px solid rgba(200,169,106,0.25)',
                            background: 'rgba(200,169,106,0.04)',
                            transition: 'all 0.25s ease',
                            display: 'inline-block',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.color = '#c8a96a'
                            e.currentTarget.style.borderColor = 'rgba(200,169,106,0.55)'
                            e.currentTarget.style.background = 'rgba(200,169,106,0.09)'
                            e.currentTarget.style.transform = 'translateY(-2px)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.color = 'rgba(200,169,106,0.8)'
                            e.currentTarget.style.borderColor = 'rgba(200,169,106,0.25)'
                            e.currentTarget.style.background = 'rgba(200,169,106,0.04)'
                            e.currentTarget.style.transform = 'translateY(0)'
                        }}
                    >
                        See Countdown ↓
                    </a>
                </div>
            </div>

            {/* Bottom fade into next section */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0,
                height: '120px', pointerEvents: 'none',
                background: 'linear-gradient(to top, #0b0b0b 0%, transparent 100%)',
            }} />

            {/* Scroll indicator */}
            <div style={{
                position: 'absolute', bottom: '2rem', left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px',
                animation: 'fade-in-up 1s cubic-bezier(.16,1,.3,1) both',
                animationDelay: '1.2s',
                zIndex: 10,
            }}>
                <div style={{ width: '1px', height: '36px', background: 'linear-gradient(180deg, rgba(255,106,0,0.6), transparent)' }} />
                <span style={{
                    fontFamily: 'Inter, sans-serif', fontSize: '0.6rem',
                    letterSpacing: '0.35em', textTransform: 'uppercase',
                    color: 'rgba(255,255,255,0.2)',
                }}>Scroll</span>
            </div>
        </section>
    )
}

export default Hero
