import { useRef, useEffect } from 'react'

const contactItems = [
    { icon: '📍', label: 'Location', value: 'Haq Mansion, Kumarpara, Sylhet', href: 'https://maps.google.com/?q=Sylhet,Bangladesh' },
    { icon: '📞', label: 'Phone', value: '+8801711223344', href: 'tel:+8801XXXXXXXXX' },
    { icon: '📧', label: 'Email', value: 'blackbbqsylhet@gmailcom', href: 'mailto:info@blackbbq.com' },
]

const IconRow = ({ icon, label, value, href }) => (
    <a
        href={href}
        style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', textDecoration: 'none', transition: 'transform 0.3s ease' }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)' }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)' }}
    >
        {/* Icon bubble */}
        <div
            style={{
                flexShrink: 0,
                width: '2.5rem', height: '2.5rem',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1rem',
                background: 'rgba(255,106,0,0.1)',
                border: '1px solid rgba(255,106,0,0.25)',
                boxShadow: '0 0 10px rgba(255,106,0,0.1)',
                transition: 'all 0.3s ease',
            }}
            onMouseEnter={e => {
                e.currentTarget.style.background = 'rgba(255,106,0,0.2)'
                e.currentTarget.style.boxShadow = '0 0 20px rgba(255,106,0,0.35)'
                e.currentTarget.style.borderColor = 'rgba(255,106,0,0.6)'
            }}
            onMouseLeave={e => {
                e.currentTarget.style.background = 'rgba(255,106,0,0.1)'
                e.currentTarget.style.boxShadow = '0 0 10px rgba(255,106,0,0.1)'
                e.currentTarget.style.borderColor = 'rgba(255,106,0,0.25)'
            }}
        >
            {icon}
        </div>
        {/* Text */}
        <div>
            <span style={{ display: 'block', fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(200,169,106,0.5)', marginBottom: '0.2rem' }}>
                {label}
            </span>
            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(232,221,208,0.65)', transition: 'color 0.3s ease' }}
                onMouseEnter={e => { e.currentTarget.style.color = '#c8a96a' }}
                onMouseLeave={e => { e.currentTarget.style.color = 'rgba(232,221,208,0.65)' }}
            >
                {value}
            </span>
        </div>
    </a>
)

const Footer = () => {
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

    return (
        <footer id="footer" style={{ position: 'relative', width: '100%', backgroundColor: '#0b0b0b', overflow: 'hidden' }}>

            {/* Gold top border */}
            <div style={{
                width: '100%', height: '1px',
                background: 'linear-gradient(90deg, transparent 0%, #c8a96a 50%, transparent 100%)',
                boxShadow: '0 0 12px rgba(200,169,106,0.3)',
                animation: 'gold-glow 2s ease-in-out infinite',
            }} />

            {/* Subtle background */}
            <div style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                background: 'radial-gradient(ellipse 80% 40% at 50% 0%, rgba(200,169,106,0.04) 0%, transparent 60%)',
            }} />

            {/* Main content */}
            <div
                ref={sectionRef}
                className="reveal-on-scroll"
                style={{ position: 'relative', zIndex: 10, maxWidth: '1100px', margin: '0 auto', padding: '4.5rem 1.5rem 3.5rem', width: '100%' }}
            >
                {/* 3-column grid */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                    gap: '3rem 2.5rem',
                }}>

                    {/* ── Col 1: Brand ── */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                            <span style={{ fontSize: '1.6rem', animation: 'flame-flicker 1.8s ease-in-out infinite' }}>🔥</span>
                            <div>
                                <span style={{
                                    fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.25rem', display: 'block', lineHeight: 1.2,
                                    background: 'linear-gradient(135deg, #ffffff 20%, #c8a96a 90%)',
                                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                                }}>
                                    Black BBQ
                                </span>
                                <span style={{
                                    fontFamily: 'Playfair Display, serif', fontWeight: 900, fontSize: '1.25rem', display: 'block', lineHeight: 1.2,
                                    background: 'linear-gradient(135deg, #ff2d00 0%, #ff6a00 45%, #c8a96a 80%)',
                                    backgroundSize: '200% auto',
                                    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                                    animation: 'shimmer 4s linear infinite',
                                }}>
                                    Sylhet
                                </span>
                            </div>
                        </div>

                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', lineHeight: 1.7, color: 'rgba(232,221,208,0.38)', maxWidth: '210px', marginBottom: '1.5rem' }}>
                            Premium BBQ &amp; Grill Restaurant, bringing the finest fire-grilled experience to Sylhet.
                        </p>

                        {/* Accent dots */}
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            {['#ff2d00', '#ff6a00', '#c8a96a', 'rgba(255,255,255,0.12)'].map((c, i) => (
                                <div key={i} style={{ width: '8px', height: '8px', borderRadius: '50%', background: c, boxShadow: i < 3 ? `0 0 8px ${c}` : 'none' }} />
                            ))}
                        </div>
                    </div>

                    {/* ── Col 2: Contact ── */}
                    <div>
                        <h4 style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, color: '#ff6a00', marginBottom: '1.75rem' }}>
                            Contact
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                            {contactItems.map((item, i) => (
                                <IconRow key={i} {...item} />
                            ))}
                        </div>
                    </div>

                    {/* ── Col 3: Hours / Social ── */}
                    <div>
                        <h4 style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.35em', textTransform: 'uppercase', fontWeight: 600, color: '#ff6a00', marginBottom: '1.75rem' }}>
                            Opening Soon
                        </h4>

                        <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.875rem', color: 'rgba(232,221,208,0.4)', lineHeight: 1.8, marginBottom: '1.75rem' }}>
                            We&rsquo;re putting the finishing touches on something extraordinary. Stay tuned for our grand opening announcement.
                        </p>

                        {/* Coming Soon badge */}
                        <div style={{
                            display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
                            padding: '0.6rem 1.2rem',
                            borderRadius: '9999px',
                            border: '1px solid rgba(255,106,0,0.3)',
                            background: 'rgba(255,45,0,0.06)',
                            animation: 'border-glow 2.5s ease-in-out infinite',
                        }}>
                            <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#ff6a00', boxShadow: '0 0 8px #ff6a00', animation: 'glow-pulse 1.5s ease-in-out infinite' }} />
                            <span style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.65rem', letterSpacing: '0.3em', textTransform: 'uppercase', color: '#ff6a00' }}>
                                Opening 2026
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Separator */}
            <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.05)' }} />

            {/* Copyright bar */}
            <div style={{
                maxWidth: '1100px', margin: '0 auto', padding: '1.25rem 1.5rem',
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem',
                width: '100%',
            }}>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.2)' }}>
                    © 2026 <span style={{ color: 'rgba(255,106,0,0.6)' }}>Black BBQ Sylhet</span>. All rights reserved.
                </p>
                <p style={{ fontFamily: 'Inter, sans-serif', fontSize: '0.7rem', color: 'rgba(255,255,255,0.15)' }}>
                    Premium Grill Experience · Sylhet, Bangladesh
                </p>
            </div>
        </footer>
    )
}

export default Footer
