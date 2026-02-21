import { useEffect, useRef } from 'react'

/**
 * Preloader – Cinematic curtain-reveal with logo entrance
 * Fades/slides out after 2.8 seconds
 */
const Preloader = ({ onComplete }) => {
    const curtainRef = useRef(null)
    const logoRef = useRef(null)

    useEffect(() => {
        // Phase 1: animate logo in
        if (logoRef.current) {
            logoRef.current.style.animation = 'logo-reveal 1.2s cubic-bezier(.16,1,.3,1) forwards'
        }

        // Phase 2: curtain lifts + complete
        const liftTimer = setTimeout(() => {
            if (curtainRef.current) {
                curtainRef.current.style.transition = 'transform 0.9s cubic-bezier(.76,0,.24,1)'
                curtainRef.current.style.transform = 'translateY(-100%)'
            }
            setTimeout(() => onComplete?.(), 900)
        }, 2200)

        return () => clearTimeout(liftTimer)
    }, [onComplete])

    return (
        <div
            ref={curtainRef}
            className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden"
            style={{ backgroundColor: '#0b0b0b' }}
        >
            {/* Deep radial smoke-glow background */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 70% 60% at 50% 60%, rgba(255,45,0,0.1) 0%, rgba(255,106,0,0.05) 35%, transparent 70%)',
                }}
            />

            {/* Smoke orbs */}
            {[
                { w: 500, top: '45%', left: '50%', dur: 6, delay: 0 },
                { w: 350, top: '35%', left: '30%', dur: 8, delay: 1 },
                { w: 280, top: '60%', left: '70%', dur: 7, delay: 0.5 },
            ].map((orb, i) => (
                <div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: orb.w, height: orb.w,
                        background: `radial-gradient(circle, rgba(255,${50 + i * 15},0,0.06) 0%, transparent 70%)`,
                        top: orb.top, left: orb.left,
                        transform: 'translate(-50%,-50%)',
                        filter: 'blur(40px)',
                        animation: `smoke-drift ${orb.dur}s ease-in-out infinite`,
                        animationDelay: `${orb.delay}s`,
                    }}
                />
            ))}

            {/* Ember particles */}
            {Array.from({ length: 12 }, (_, i) => ({
                left: `${15 + (i * 6.2) % 72}%`,
                bottom: `${8 + (i * 7.3) % 40}%`,
                size: i % 3 === 0 ? 3 : 2,
                color: i % 2 === 0 ? '#ff2d00' : '#ff6a00',
                dur: 2.2 + (i * 0.35),
                delay: i * 0.22,
            })).map((p, i) => (
                <div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: p.size, height: p.size,
                        background: p.color,
                        boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
                        left: p.left, bottom: p.bottom,
                        animation: `ember-float ${p.dur}s ease-in-out infinite`,
                        animationDelay: `${p.delay}s`,
                    }}
                />
            ))}

            {/* Logo block */}
            <div
                ref={logoRef}
                className="relative z-10 text-center select-none"
                style={{ opacity: 0 }}
            >
                {/* Fire icon */}
                <div
                    className="text-5xl mb-6 inline-block"
                    style={{ animation: 'flame-flicker 1.6s ease-in-out infinite', fontSize: '3.5rem' }}
                >
                    🔥
                </div>

                {/* Brand name */}
                <h1 className="font-display font-black leading-none tracking-tight">
                    <span
                        className="block"
                        style={{
                            fontSize: 'clamp(2.8rem, 9vw, 6.5rem)',
                            background: 'linear-gradient(135deg, #ffffff 20%, #e8ddd0 80%)',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            letterSpacing: '0.05em',
                        }}
                    >
                        BLACK BBQ
                    </span>
                    <span
                        className="block fire-text"
                        style={{ fontSize: 'clamp(2.6rem, 8vw, 6rem)', letterSpacing: '0.08em' }}
                    >
                        SYLHET
                    </span>
                </h1>

                {/* Tagline */}
                <p
                    className="font-body mt-5 tracking-[0.45em] uppercase text-xs md:text-sm font-light"
                    style={{ color: 'rgba(200,169,106,0.75)' }}
                >
                    Premium Grill Experience
                </p>

                {/* Gold divider */}
                <div className="flex items-center justify-center gap-3 mt-6">
                    <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, transparent, #c8a96a)' }} />
                    <div
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ background: '#c8a96a', boxShadow: '0 0 8px #c8a96a' }}
                    />
                    <div className="h-px w-20" style={{ background: 'linear-gradient(90deg, #c8a96a, transparent)' }} />
                </div>

                {/* Loading dots */}
                <div className="flex justify-center gap-2 mt-7">
                    {[0, 0.25, 0.5].map((delay, i) => (
                        <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full"
                            style={{
                                background: '#ff6a00',
                                boxShadow: '0 0 6px #ff6a00',
                                animation: `glow-pulse 1.4s ease-in-out infinite`,
                                animationDelay: `${delay}s`,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* Bottom line */}
            <div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 font-body text-xs tracking-[0.3em] uppercase"
                style={{ color: 'rgba(255,255,255,0.18)' }}
            >
                Sylhet, Bangladesh
            </div>
        </div>
    )
}

export default Preloader
