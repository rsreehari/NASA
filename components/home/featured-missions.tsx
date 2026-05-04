"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Rocket, Satellite, Globe, Telescope } from "lucide-react"

const missions = [
  {
    id: "artemis",
    title: "Artemis",
    subtitle: "Moon to Mars",
    description: "Landing the first woman and first person of color on the Moon, establishing sustainable exploration for generations to come.",
    image: "/artemis-crew.jpg",
    status: "Active",
    year: "2022-Present",
    color: "from-orange-500/20 to-red-500/20",
    icon: Rocket,
  },
  {
    id: "james-webb",
    title: "James Webb",
    subtitle: "Space Telescope",
    description: "The premier deep space observatory, peering back 13.5 billion years to see the first galaxies forming after the Big Bang.",
    image: "/webb-telescope.jpg",
    status: "Active",
    year: "2021-Present",
    color: "from-purple-500/20 to-blue-500/20",
    icon: Telescope,
  },
  {
    id: "mars-perseverance",
    title: "Perseverance",
    subtitle: "Mars Rover",
    description: "Searching for signs of ancient microbial life on Mars while collecting samples for future return to Earth.",
    image: "/mars-rover.jpg",
    status: "Active",
    year: "2020-Present",
    color: "from-red-500/20 to-orange-500/20",
    icon: Globe,
  },
  {
    id: "iss",
    title: "ISS",
    subtitle: "International Space Station",
    description: "A microgravity research laboratory where astronauts conduct groundbreaking science benefiting life on Earth.",
    image: "/iss-orbit.jpg",
    status: "Active",
    year: "1998-Present",
    color: "from-cyan-500/20 to-blue-500/20",
    icon: Satellite,
  },
]

export function FeaturedMissions() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = itemRefs.current.indexOf(entry.target as HTMLAnchorElement)
          if (entry.isIntersecting && index !== -1) {
            setVisibleItems((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.2, rootMargin: "0px 0px -100px 0px" }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative py-32 lg:py-40 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-20">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6">Explore</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-balance">
              NASA Missions
            </h2>
            <p className="text-lg text-muted-foreground mt-6 max-w-xl">
              From exploring distant galaxies to studying our own planet, NASA&apos;s missions push the boundaries of human knowledge.
            </p>
          </div>
          <Link
            href="/missions"
            className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>View All Missions</span>
            <div className="p-2 bg-muted group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Mission Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {missions.map((mission, index) => {
            const Icon = mission.icon
            const isVisible = visibleItems.has(index)
            
            return (
              <Link
                key={mission.id}
                ref={(el) => { itemRefs.current[index] = el }}
                href={`/missions/${mission.id}`}
                className={`group relative bg-card border border-border overflow-hidden hover:border-accent/50 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${mission.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                
                {/* Image */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={mission.image}
                    alt={mission.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                  
                  {/* Floating Icon */}
                  <div className="absolute top-6 right-6 p-4 bg-background/80 backdrop-blur-sm border border-border group-hover:bg-accent group-hover:border-accent transition-colors duration-300">
                    <Icon className="w-6 h-6 group-hover:text-accent-foreground transition-colors" />
                  </div>
                </div>

                {/* Content */}
                <div className="relative p-8 lg:p-10">
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-2">
                        {mission.subtitle}
                      </p>
                      <h3 className="text-3xl lg:text-4xl font-bold tracking-tight group-hover:text-accent transition-colors">
                        {mission.title}
                      </h3>
                    </div>
                    <ArrowUpRight className="w-6 h-6 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all flex-shrink-0" />
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed mb-8 line-clamp-2">
                    {mission.description}
                  </p>
                  
                  <div className="flex items-center gap-6 pt-6 border-t border-border">
                    <span className="inline-flex items-center gap-2 text-sm">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75" />
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                      </span>
                      <span className="font-medium">{mission.status}</span>
                    </span>
                    <span className="text-sm text-muted-foreground">{mission.year}</span>
                  </div>
                </div>

                {/* Index Number */}
                <div className="absolute top-8 left-8 text-8xl font-bold text-foreground/5 pointer-events-none select-none">
                  {String(index + 1).padStart(2, "0")}
                </div>
              </Link>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="mt-20 text-center">
          <p className="text-muted-foreground mb-6">
            Discover all of NASA&apos;s groundbreaking missions across the solar system and beyond.
          </p>
          <Link
            href="/missions"
            className="inline-flex items-center gap-3 px-8 py-4 border-2 border-foreground/20 font-semibold tracking-wide hover:bg-foreground hover:text-background transition-all duration-300"
          >
            <span>Explore All Missions</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  )
}
