"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowUpRight, Users, Rocket, Globe, Sun, Telescope, Plane } from "lucide-react"

const topics = [
  {
    id: "humans-in-space",
    title: "Humans in Space",
    description: "Living and working aboard the ISS and preparing for deep space exploration",
    image: "/iss-orbit.jpg",
    count: "45+",
    unit: "Missions",
    icon: Users,
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: "moon-to-mars",
    title: "Moon to Mars",
    description: "The Artemis program returns humans to the Moon en route to the Red Planet",
    image: "/lunar-surface.jpg",
    count: "12",
    unit: "Active Programs",
    icon: Rocket,
    color: "from-orange-500 to-red-600",
  },
  {
    id: "earth",
    title: "Earth Science",
    description: "Studying our home planet from space to understand climate and ecosystems",
    image: "/earth-from-space.jpg",
    count: "30+",
    unit: "Satellites",
    icon: Globe,
    color: "from-green-500 to-teal-600",
  },
  {
    id: "solar-system",
    title: "Solar System",
    description: "Exploring planets, moons, asteroids, and comets in our cosmic neighborhood",
    image: "/jupiter-storm.jpg",
    count: "20+",
    unit: "Missions",
    icon: Sun,
    color: "from-yellow-500 to-orange-600",
  },
  {
    id: "universe",
    title: "The Universe",
    description: "Peering deep into space to understand the cosmos and our place in it",
    image: "/andromeda.jpg",
    count: "8",
    unit: "Space Telescopes",
    icon: Telescope,
    color: "from-purple-500 to-indigo-600",
  },
  {
    id: "aeronautics",
    title: "Aeronautics",
    description: "Pioneering the future of flight with revolutionary aircraft technology",
    image: "/aurora-earth.jpg",
    count: "15+",
    unit: "Research Programs",
    icon: Plane,
    color: "from-slate-500 to-zinc-600",
  },
]

export function ExploreTopics() {
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const [hoveredItem, setHoveredItem] = useState<string | null>(null)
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
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <section className="relative py-32 lg:py-40 bg-card overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-accent/5 to-transparent" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-blue-500/5 to-transparent" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-20">
          <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6">Discover</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-8">
            Explore Topics
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Dive into the diverse areas of NASA&apos;s research and exploration, 
            from our home planet to the farthest reaches of the universe.
          </p>
        </div>

        {/* Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topics.map((topic, index) => {
            const Icon = topic.icon
            const isVisible = visibleItems.has(index)
            
            return (
              <Link
                key={topic.id}
                ref={(el) => { itemRefs.current[index] = el }}
                href={`/missions?topic=${topic.id}`}
                className={`group relative h-96 overflow-hidden card-lift transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
                onMouseEnter={() => setHoveredItem(topic.id)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={topic.image}
                    alt={topic.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/20" />
                  
                  {/* Color Overlay on Hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${topic.color} opacity-0 group-hover:opacity-30 transition-opacity duration-500`} />
                </div>

                {/* Content */}
                <div className="absolute inset-0 p-8 flex flex-col justify-between">
                  {/* Top - Icon & Stats */}
                  <div className="flex items-start justify-between">
                    <div className={`p-4 bg-background/80 backdrop-blur-sm border border-border group-hover:bg-gradient-to-br ${topic.color} group-hover:border-transparent transition-all duration-300`}>
                      <Icon className="w-6 h-6 group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-right opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                      <p className="text-3xl font-bold">{topic.count}</p>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider">{topic.unit}</p>
                    </div>
                  </div>

                  {/* Bottom - Title & Description */}
                  <div>
                    <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-3 group-hover:text-accent transition-colors">
                      {topic.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4 group-hover:text-foreground/80 transition-colors">
                      {topic.description}
                    </p>
                    
                    {/* Explore Link */}
                    <div className="flex items-center gap-2 text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      <span>Explore Topic</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Corner Arrow */}
                <div className="absolute top-0 right-0 p-1 bg-foreground text-background opacity-0 group-hover:opacity-100 transition-opacity">
                  <ArrowUpRight className="w-4 h-4" />
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
