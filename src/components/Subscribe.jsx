import { useState, useRef, useEffect } from 'react'

const Subscribe = () => {
    const [email, setEmail] = useState('')
    const [focused, setFocused] = useState(false)
    const [sent, setSent] = useState(false)
    const [shake, setShake] = useState(false)
    const sectionRef = useRef(null)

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

    const handleSubmit = (e) => {
        e.preventDefault()
        if (!email.includes('@') || !email.includes('.')) {
            setShake(true)
            setTimeout(() => setShake(false), 600)
            return
        }
        setSent(true)
    }

    return (
        <section
            id="subscribe"
            style={{
                position: 'relative',
                width: '100%',
                backgroundColor: '#0e0d0c',
                padding: '6rem 1.5rem',
                overflow: 'hidden',
            }}
        >
            {/* Top line */}
            <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.3), transparent)',
            }} />

            {/* Background glow */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'radial-gradient(ellipse 60% 60% at 50% 80%, rgba(255,45,0,0.08) 0%, transparent 65%)',
            }} />

            <div
                ref={sectionRef}
                className="reveal-on-scroll"
                style={{ position: 'relative', zIndex: 10, maxWidth: '600px', margin: '0 auto', textAlign: 'center', width: '100%' }}
            >
                {/* Fire icon */}
                <div style={{ fontSize: '2.5rem', marginBottom: '1.5rem', animation: 'flame-flicker 2s ease-in-out infinite', display: 'inline-block' }}>
                    🔥
                </div>

                {/* Heading */}
                <h2 style={{
                    fontFamily: 'Playfair Display, serif',
                    fontWeight: 900,
                    fontSize: 'clamp(1.9rem, 5vw, 3rem)',
                    lineHeight: 1.15,
                    background: 'linear-gradient(135deg, #ffffff 30%, #e8ddd0 90%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    marginBottom: '1rem',
                }}>
                    Be The First To Taste It
                </h2>

                {/* Sub */}
                <p style={{
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 300,
                    color: 'rgba(232,221,208,0.45)',
                    fontSize: '0.95rem',
                    lineHeight: 1.7,
                    marginBottom: '2.5rem',
                    maxWidth: '380px',
                    margin: '0 auto 2.5rem',
                }}>
                    Sign up for exclusive early access, grand opening offers, and updates from our grill.
                </p>

                {/* Form */}
                {!sent ? (
                    <form onSubmit={handleSubmit} style={{ width: '100%' }}>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '0.75rem',
                            width: '100%',
                            animation: shake ? 'shake 0.5s ease-in-out' : 'none',
                        }}>
                            {/* On sm+ screens: row layout */}
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    onFocus={() => setFocused(true)}
                                    onBlur={() => setFocused(false)}
                                    placeholder="your@email.com"
                                    style={{
                                        flex: '1 1 240px',
                                        fontFamily: 'Inter, sans-serif',
                                        fontSize: '0.875rem',
                                        padding: '1rem 1.5rem',
                                        borderRadius: '9999px',
                                        backgroundColor: 'rgba(255,255,255,0.04)',
                                        color: '#e8ddd0',
                                        border: `1px solid ${focused ? 'rgba(255,106,0,0.7)' : 'rgba(255,255,255,0.1)'}`,
                                        boxShadow: focused ? '0 0 0 3px rgba(255,106,0,0.15), 0 0 20px rgba(255,106,0,0.1)' : 'none',
                                        transition: 'border-color 0.3s ease, box-shadow 0.3s ease',
                                        backdropFilter: 'blur(10px)',
                                        outline: 'none',
                                        minWidth: '200px',
                                    }}
                                />
                                <button
                                    type="submit"
                                    style={{
                                        fontFamily: 'Inter, sans-serif',
                                        fontWeight: 600,
                                        fontSize: '0.8rem',
                                        letterSpacing: '0.15em',
                                        textTransform: 'uppercase',
                                        borderRadius: '9999px',
                                        padding: '1rem 2rem',
                                        background: 'linear-gradient(135deg, #ff2d00, #ff6a00, #ff2d00)',
                                        backgroundSize: '200% 200%',
                                        color: '#ffffff',
                                        border: 'none',
                                        cursor: 'pointer',
                                        boxShadow: '0 0 20px rgba(255,45,0,0.4)',
                                        animation: 'btn-sweep 3s linear infinite',
                                        transition: 'box-shadow 0.3s ease, transform 0.2s ease',
                                        whiteSpace: 'nowrap',
                                    }}
                                    onMouseEnter={e => {
                                        e.currentTarget.style.boxShadow = '0 0 40px rgba(255,45,0,0.7), 0 0 80px rgba(255,106,0,0.4)'
                                        e.currentTarget.style.transform = 'scale(1.04)'
                                    }}
                                    onMouseLeave={e => {
                                        e.currentTarget.style.boxShadow = '0 0 20px rgba(255,45,0,0.4)'
                                        e.currentTarget.style.transform = 'scale(1)'
                                    }}
                                >
                                    Notify Me
                                </button>
                            </div>
                        </div>

                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', marginTop: '1rem', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.05em' }}>
                            We respect your privacy. Unsubscribe anytime.
                        </p>
                    </form>
                ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem', padding: '2rem 0', animation: 'fade-in-up 0.7s ease forwards' }}>
                        <div style={{
                            width: '4rem', height: '4rem', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '1.5rem', color: '#fff',
                            background: 'linear-gradient(135deg, #ff2d00, #ff6a00)',
                            boxShadow: '0 0 30px rgba(255,45,0,0.5)',
                        }}>
                            ✓
                        </div>
                        <p style={{ fontFamily: 'Playfair Display, serif', fontWeight: 700, fontSize: '1.25rem', color: '#ffffff' }}>
                            You&rsquo;re on the list!
                        </p>
                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(200,169,106,0.7)', maxWidth: '280px' }}>
                            We&rsquo;ll notify you the moment Black BBQ Sylhet opens its doors.
                        </p>
                    </div>
                )}
            </div>

            {/* Bottom line */}
            <div style={{
                position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, transparent, rgba(200,169,106,0.2), transparent)',
            }} />
        </section>
    )
}

export default Subscribe
