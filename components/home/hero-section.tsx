"use client"

import { useEffect, useState, useRef } from "react"
import Link from "next/link"
import { ArrowRight, Play, Volume2, VolumeX } from "lucide-react"

export function HeroSection() {
  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [videoPlaying, setVideoPlaying] = useState(false)
  const heroRef = useRef<HTMLElement>(null)

  useEffect(() => {
    setMounted(true)

    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return
      const rect = heroRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5
      setMousePosition({ x, y })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <section 
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Video/Image with Parallax */}
      <div 
        className="absolute inset-0 scale-110"
        style={{
          transform: `translate(${mousePosition.x * -20}px, ${mousePosition.y * -20}px) scale(1.1)`,
          transition: "transform 0.3s ease-out"
        }}
      >
        <img
          src="https://images.nasa.gov/images/nasaLogo-570x450.png"
          alt=""
          className="absolute top-10 right-10 w-32 h-32 object-contain opacity-10 blur-sm"
          aria-hidden="true"
        />
        <img
          src="/iss-orbit.jpg"
          alt="International Space Station orbiting Earth"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/50 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-transparent" />
      </div>

      {/* Floating Elements */}
      <div 
        className="absolute top-1/4 right-1/4 w-64 h-64 opacity-20 pointer-events-none animate-float"
        style={{ animationDelay: "0s" }}
      >
        <div className="w-full h-full border border-accent/30 rotate-45" />
      </div>
      <div 
        className="absolute bottom-1/3 right-1/3 w-32 h-32 opacity-10 pointer-events-none animate-float"
        style={{ animationDelay: "2s" }}
      >
        <div className="w-full h-full border border-foreground/30 rounded-full" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-[1800px] mx-auto px-6 lg:px-12 py-32 lg:py-40">
        <div className="max-w-4xl">
          {/* Mission Tag */}
          <div 
            className={`inline-flex items-center gap-3 px-5 py-2.5 bg-accent/10 border border-accent/30 backdrop-blur-sm mb-10 transition-all duration-700 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
            </span>
            <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">Mission Active</span>
            <span className="text-xs text-muted-foreground">Artemis II</span>
          </div>

          {/* Main Headline */}
          <h1 className="mb-8">
            <span 
              className={`block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.85] transition-all duration-700 delay-100 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              Humanity&apos;s
            </span>
            <span 
              className={`block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.85] text-transparent bg-clip-text bg-gradient-to-r from-foreground via-accent to-foreground transition-all duration-700 delay-200 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              Next Giant
            </span>
            <span 
              className={`block text-5xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight leading-[0.85] transition-all duration-700 delay-300 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              Leap
            </span>
          </h1>

          {/* Description */}
          <p 
            className={`text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-2xl mb-12 leading-relaxed font-light transition-all duration-700 delay-400 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            The Artemis program will land the first woman and first person of color on the Moon, 
            using innovative technologies to explore more of the lunar surface than ever before.
          </p>

          {/* CTAs */}
          <div 
            className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 delay-500 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <Link
              href="/missions/artemis"
              className="group inline-flex items-center gap-4 px-8 py-5 bg-foreground text-background font-semibold tracking-wide hover:bg-accent hover:text-accent-foreground transition-all duration-300"
            >
              <span>Explore Artemis</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </Link>
            <button 
              onClick={() => setVideoPlaying(!videoPlaying)}
              className="group inline-flex items-center gap-4 px-8 py-5 border-2 border-foreground/20 text-foreground font-semibold tracking-wide hover:border-foreground/50 hover:bg-foreground/5 transition-all duration-300"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 rounded-full animate-ping" />
                <Play className="w-5 h-5 relative" fill="currentColor" />
              </div>
              <span>Watch Trailer</span>
            </button>
          </div>
        </div>

        {/* Stats Bar */}
        <div 
          className={`mt-20 lg:mt-32 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 border-t border-border/30 pt-10 transition-all duration-700 delay-700 ${
            mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {[
            { value: "66", suffix: "+", label: "Years of Discovery" },
            { value: "200", suffix: "+", label: "Active Missions" },
            { value: "18", suffix: "K+", label: "NASA Employees" },
            { value: "45", suffix: "", label: "Artemis Accord Nations" },
          ].map((stat, index) => (
            <div 
              key={stat.label}
              className={`transition-all duration-500`}
              style={{ transitionDelay: `${800 + index * 100}ms` }}
            >
              <div className="flex items-baseline gap-1">
                <span className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">{stat.value}</span>
                <span className="text-2xl md:text-3xl font-bold text-accent">{stat.suffix}</span>
              </div>
              <p className="text-sm text-muted-foreground mt-2 tracking-wide">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 transition-all duration-700 delay-1000 ${
        mounted ? "opacity-100" : "opacity-0"
      }`}>
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Explore</span>
        <div className="relative w-6 h-10 border-2 border-muted-foreground/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-accent rounded-full animate-bounce" />
        </div>
      </div>

      {/* Side Mission Info */}
      <div className={`hidden xl:flex absolute right-12 top-1/2 -translate-y-1/2 flex-col items-end gap-6 transition-all duration-700 delay-600 ${
        mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"
      }`}>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Current Mission</p>
          <p className="text-sm font-semibold">ISS Expedition 72</p>
        </div>
        <div className="w-px h-16 bg-gradient-to-b from-border to-transparent" />
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">Next Launch</p>
          <p className="text-sm font-semibold">Artemis II</p>
          <p className="text-xs text-accent mt-1">September 2025</p>
        </div>
      </div>
    </section>
  )
}
