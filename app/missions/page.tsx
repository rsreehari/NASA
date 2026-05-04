"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { StarField } from "@/components/star-field"
import { ArrowUpRight, Filter, Search, Rocket, Satellite, Globe, Telescope } from "lucide-react"

const missions = [
  {
    id: "artemis",
    name: "Artemis Program",
    type: "Human Spaceflight",
    target: "Moon",
    status: "active",
    year: "2022",
    description: "Return humans to the Moon and establish sustainable exploration",
    image: "/artemis-crew.jpg",
    icon: Rocket,
  },
  {
    id: "james-webb",
    name: "James Webb Space Telescope",
    type: "Space Telescope",
    target: "Universe",
    status: "active",
    year: "2021",
    description: "Premier space observatory studying the history of our universe",
    image: "/webb-telescope.jpg",
    icon: Telescope,
  },
  {
    id: "mars-perseverance",
    name: "Mars Perseverance Rover",
    type: "Rover",
    target: "Mars",
    status: "active",
    year: "2020",
    description: "Seeking signs of ancient life and collecting samples on Mars",
    image: "/mars-rover.jpg",
    icon: Globe,
  },
  {
    id: "iss",
    name: "International Space Station",
    type: "Human Spaceflight",
    target: "Earth Orbit",
    status: "active",
    year: "1998",
    description: "Microgravity laboratory for scientific research",
    image: "/iss-orbit.jpg",
    icon: Satellite,
  },
  {
    id: "voyager",
    name: "Voyager 1 & 2",
    type: "Probe",
    target: "Interstellar Space",
    status: "active",
    year: "1977",
    description: "Exploring the outer reaches of our solar system and beyond",
    image: "/solar-system.jpg",
    icon: Rocket,
  },
  {
    id: "hubble",
    name: "Hubble Space Telescope",
    type: "Space Telescope",
    target: "Universe",
    status: "active",
    year: "1990",
    description: "Capturing stunning images of distant galaxies and nebulae",
    image: "/pillars-creation.jpg",
    icon: Telescope,
  },
  {
    id: "psyche",
    name: "Psyche Mission",
    type: "Orbiter",
    target: "Asteroid",
    status: "active",
    year: "2023",
    description: "Journey to a unique metal-rich asteroid",
    image: "/black-hole.jpg",
    icon: Satellite,
  },
  {
    id: "dragonfly",
    name: "Dragonfly",
    type: "Rotorcraft",
    target: "Titan",
    status: "future",
    year: "2028",
    description: "Exploring Saturn's largest moon with a drone-like rotorcraft",
    image: "/saturn-rings.jpg",
    icon: Rocket,
  },
  {
    id: "europa-clipper",
    name: "Europa Clipper",
    type: "Orbiter",
    target: "Europa",
    status: "active",
    year: "2024",
    description: "Investigating whether Europa could harbor conditions suitable for life",
    image: "/jupiter-storm.jpg",
    icon: Satellite,
  },
  {
    id: "curiosity",
    name: "Mars Curiosity Rover",
    type: "Rover",
    target: "Mars",
    status: "active",
    year: "2012",
    description: "Exploring Mars climate and geology",
    image: "/mars-rover.jpg",
    icon: Globe,
  },
  {
    id: "x-59",
    name: "X-59 Quiet SuperSonic",
    type: "Aircraft",
    target: "Earth",
    status: "active",
    year: "2024",
    description: "Revolutionary quiet supersonic aircraft reducing sonic booms",
    image: "/artemis-crew.jpg",
    icon: Rocket,
  },
  {
    id: "lunar-gateway",
    name: "Lunar Gateway",
    type: "Space Station",
    target: "Moon Orbit",
    status: "future",
    year: "2028",
    description: "Outpost orbiting the Moon supporting deep space exploration",
    image: "/lunar-surface.jpg",
    icon: Satellite,
  },
]

const filters = {
  status: ["active", "future", "past"],
}

export default function MissionsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeStatus, setActiveStatus] = useState<string | null>(null)
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])

  const filteredMissions = missions.filter((mission) => {
    const matchesSearch = mission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mission.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = !activeStatus || mission.status === activeStatus
    return matchesSearch && matchesStatus
  })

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
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [filteredMissions])

  return (
    <>
      <StarField />
      <main className="relative z-10 min-h-screen">
        <Navbar />
        
        {/* Hero */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent pointer-events-none" />
          <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6 animate-fade-in-up">Explore</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 animate-fade-in-up delay-100">
              Missions
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl animate-fade-in-up delay-200">
              From the surface of Mars to the edge of our solar system, 
              NASA missions are expanding our understanding of the cosmos.
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-y border-border bg-card/80 backdrop-blur-lg sticky top-20 lg:top-24 z-30">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12 py-5">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-lg">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search missions..."
                  className="w-full pl-12 pr-4 py-3.5 bg-background border border-border text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              {/* Status Filters */}
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground uppercase tracking-wider hidden lg:block">Filter:</span>
                <button
                  onClick={() => setActiveStatus(null)}
                  className={`px-5 py-2.5 text-sm font-medium transition-all ${
                    !activeStatus 
                      ? "bg-accent text-accent-foreground" 
                      : "border border-border hover:bg-muted"
                  }`}
                >
                  All
                </button>
                {filters.status.map((status) => (
                  <button
                    key={status}
                    onClick={() => setActiveStatus(status)}
                    className={`px-5 py-2.5 text-sm font-medium capitalize transition-all ${
                      activeStatus === status 
                        ? "bg-accent text-accent-foreground" 
                        : "border border-border hover:bg-muted"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Missions Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-sm text-muted-foreground mb-10">
              Showing <span className="text-foreground font-semibold">{filteredMissions.length}</span> missions
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredMissions.map((mission, index) => {
                const Icon = mission.icon
                const isVisible = visibleItems.has(index)
                
                return (
                  <Link
                    key={mission.id}
                    ref={(el) => { itemRefs.current[index] = el }}
                    href={`/missions/${mission.id}`}
                    className={`group bg-card border border-border overflow-hidden hover:border-accent/50 transition-all duration-700 card-lift ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                    }`}
                    style={{ transitionDelay: `${(index % 6) * 50}ms` }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden img-zoom">
                      <img
                        src={mission.image}
                        alt={mission.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-transparent" />
                      
                      {/* Icon Badge */}
                      <div className="absolute top-4 right-4 p-3 bg-background/80 backdrop-blur-sm border border-border group-hover:bg-accent group-hover:border-accent transition-colors">
                        <Icon className="w-5 h-5 group-hover:text-accent-foreground transition-colors" />
                      </div>
                    </div>
                    
                    <div className="p-6 lg:p-8">
                      <div className="flex items-center gap-3 mb-4">
                        <span className={`inline-flex items-center gap-2 text-xs uppercase tracking-wider font-semibold ${
                          mission.status === "active" ? "text-green-400" :
                          mission.status === "future" ? "text-accent" : "text-muted-foreground"
                        }`}>
                          <span className="relative flex h-2 w-2">
                            {mission.status === "active" && (
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                            )}
                            <span className={`relative inline-flex rounded-full h-2 w-2 ${
                              mission.status === "active" ? "bg-green-400" :
                              mission.status === "future" ? "bg-accent" : "bg-muted-foreground"
                            }`} />
                          </span>
                          {mission.status}
                        </span>
                        <span className="text-xs text-muted-foreground">{mission.year}</span>
                      </div>
                      
                      <h3 className="text-xl lg:text-2xl font-bold tracking-tight mb-3 group-hover:text-accent transition-colors">
                        {mission.name}
                      </h3>
                      
                      <p className="text-sm text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
                        {mission.description}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs pt-5 border-t border-border">
                        <span className="text-muted-foreground">{mission.type}</span>
                        <span className="flex items-center gap-2 font-semibold group-hover:text-accent transition-colors">
                          {mission.target}
                          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
