import { useEffect, useRef } from 'react'

const Home = ({ visible }) => {
    const contentRef = useRef(null)

    useEffect(() => {
        if (visible && contentRef.current) {
            contentRef.current.style.opacity = '1'
            contentRef.current.style.transform = 'translateY(0)'
        }
    }, [visible])

    return (
        <section
            className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
            style={{ backgroundColor: '#0f0f0f' }}
            id="home"
        >
            {/* Background gradient layers */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 80% 60% at 50% 100%, rgba(255,60,0,0.12) 0%, transparent 60%)',
                }}
            />
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 60% 40% at 50% 110%, rgba(255,106,0,0.08) 0%, transparent 50%)',
                }}
            />

            {/* Grill texture grid overlay */}
            <div
                className="absolute inset-0 pointer-events-none opacity-[0.04]"
                style={{
                    backgroundImage: `
            repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(255,255,255,0.6) 30px, rgba(255,255,255,0.6) 31px),
            repeating-linear-gradient(90deg, transparent, transparent 30px, rgba(255,255,255,0.6) 30px, rgba(255,255,255,0.6) 31px)
          `,
                }}
            />

            {/* Animated smoke orbs */}
            {[...Array(4)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: `${300 + i * 150}px`,
                        height: `${300 + i * 150}px`,
                        background: `radial-gradient(circle, rgba(255,${60 + i * 10},0,0.05) 0%, transparent 70%)`,
                        top: `${40 + i * 10}%`,
                        left: `${20 + i * 15}%`,
                        transform: 'translate(-50%, -50%)',
                        animation: `smoke-drift ${5 + i}s ease-in-out infinite`,
                        animationDelay: `${i * 0.8}s`,
                    }}
                />
            ))}

            {/* Floating ember dots */}
            {[...Array(10)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        width: i % 3 === 0 ? '3px' : '2px',
                        height: i % 3 === 0 ? '3px' : '2px',
                        background: i % 2 === 0 ? '#ff6a00' : '#ff3c00',
                        boxShadow: `0 0 ${4 + i}px ${i % 2 === 0 ? '#ff6a00' : '#ff3c00'}`,
                        left: `${5 + Math.abs(Math.sin(i * 37)) * 90}%`,
                        bottom: `${5 + Math.abs(Math.cos(i * 53)) * 50}%`,
                        animation: `ember-float ${2.5 + i * 0.3}s ease-in-out infinite`,
                        animationDelay: `${i * 0.25}s`,
                    }}
                />
            ))}

            {/* Main content */}
            <div
                ref={contentRef}
                className="relative z-10 text-center px-6 max-w-4xl mx-auto"
                style={{
                    opacity: 0,
                    transform: 'translateY(30px)',
                    transition: 'opacity 1.2s ease-out, transform 1.2s ease-out',
                }}
            >
                {/* Fire badge */}
                <div className="inline-flex items-center gap-2 mb-8">
                    <span
                        className="text-3xl"
                        style={{ animation: 'flame-flicker 1.5s ease-in-out infinite alternate' }}
                    >
                        🔥
                    </span>
                    <span
                        className="text-xs font-body tracking-[0.3em] uppercase font-medium px-4 py-2 rounded-full border"
                        style={{
                            color: '#ffb347',
                            borderColor: 'rgba(255,179,71,0.3)',
                            background: 'rgba(255,60,0,0.08)',
                            letterSpacing: '0.3em',
                        }}
                    >
                        Est. 2026 · Sylhet
                    </span>
                    <span
                        className="text-3xl"
                        style={{ animation: 'flame-flicker 1.5s ease-in-out infinite alternate', animationDelay: '0.3s' }}
                    >
                        🔥
                    </span>
                </div>

                {/* Heading */}
                <h1
                    className="font-display font-black leading-none tracking-tight mb-6"
                    style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
                >
                    <span style={{ color: '#ffffff', display: 'block' }}>Black BBQ</span>
                    <span
                        style={{
                            display: 'block',
                            background: 'linear-gradient(135deg, #ff3c00 0%, #ff6a00 40%, #ffb347 70%, #ff6a00 100%)',
                            backgroundSize: '200% auto',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                            animation: 'shimmer 3s linear infinite',
                        }}
                    >
                        Sylhet
                    </span>
                </h1>

                {/* Divider */}
                <div className="flex items-center justify-center gap-4 mb-8">
                    <div
                        className="h-px flex-1 max-w-24"
                        style={{ background: 'linear-gradient(90deg, transparent, #ff3c00)' }}
                    />
                    <div
                        className="w-2 h-2 rounded-full"
                        style={{
                            background: '#ff6a00',
                            boxShadow: '0 0 10px #ff6a00, 0 0 20px #ff3c00',
                            animation: 'glow-pulse 1.5s ease-in-out infinite',
                        }}
                    />
                    <div
                        className="h-px flex-1 max-w-24"
                        style={{ background: 'linear-gradient(90deg, #ff3c00, transparent)' }}
                    />
                </div>

                {/* Coming Soon */}
                <div className="mb-6">
                    <h2
                        className="font-body text-4xl md:text-6xl font-semibold tracking-[0.15em] uppercase"
                        style={{ color: 'rgba(255,255,255,0.9)' }}
                    >
                        Coming Soon
                    </h2>
                </div>

                {/* Tagline */}
                <p
                    className="font-body text-base md:text-xl font-light italic mb-12"
                    style={{ color: 'rgba(255,179,71,0.8)' }}
                >
                    "Something Delicious is Grilling…"
                </p>

                {/* CTA Button (decorative) */}
                <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
                    <button
                        className="relative group px-8 py-4 rounded-full font-body font-semibold text-sm tracking-widest uppercase overflow-hidden transition-all duration-500"
                        style={{
                            background: 'linear-gradient(135deg, #ff3c00, #ff6a00)',
                            color: '#ffffff',
                            boxShadow: '0 0 20px rgba(255,60,0,0.4), 0 0 60px rgba(255,106,0,0.2)',
                            border: '1px solid rgba(255,100,0,0.5)',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.boxShadow = '0 0 40px rgba(255,60,0,0.7), 0 0 80px rgba(255,106,0,0.4)'
                            e.currentTarget.style.transform = 'scale(1.05)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.boxShadow = '0 0 20px rgba(255,60,0,0.4), 0 0 60px rgba(255,106,0,0.2)'
                            e.currentTarget.style.transform = 'scale(1)'
                        }}
                    >
                        <span className="relative z-10">Notify Me</span>
                    </button>

                    <a
                        href="#footer"
                        className="px-8 py-4 rounded-full font-body font-medium text-sm tracking-widest uppercase transition-all duration-300"
                        style={{
                            color: 'rgba(255,179,71,0.9)',
                            border: '1px solid rgba(255,100,0,0.3)',
                            background: 'rgba(255,60,0,0.06)',
                        }}
                        onMouseEnter={e => {
                            e.currentTarget.style.background = 'rgba(255,60,0,0.15)'
                            e.currentTarget.style.borderColor = 'rgba(255,100,0,0.6)'
                        }}
                        onMouseLeave={e => {
                            e.currentTarget.style.background = 'rgba(255,60,0,0.06)'
                            e.currentTarget.style.borderColor = 'rgba(255,100,0,0.3)'
                        }}
                    >
                        Learn More ↓
                    </a>
                </div>

                {/* Bottom tagline */}
                <p
                    className="mt-16 text-xs tracking-[0.3em] uppercase"
                    style={{ color: 'rgba(255,255,255,0.2)', fontFamily: 'Inter, sans-serif' }}
                >
                    Premium BBQ & Grill · Sylhet, Bangladesh
                </p>
            </div>

            {/* Bottom glow */}
            <div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 pointer-events-none"
                style={{
                    width: '800px',
                    height: '300px',
                    background: 'radial-gradient(ellipse at bottom, rgba(255,60,0,0.1) 0%, transparent 70%)',
                }}
            />
        </section>
    )
}

export default Home
