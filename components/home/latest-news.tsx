"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Clock } from "lucide-react"

const news = [
  {
    id: "1",
    category: "Artemis",
    title: "NASA Artemis II Crew Prepares for Historic Lunar Mission",
    excerpt: "The four astronauts of Artemis II continue training as they prepare to become the first humans to fly around the Moon in over 50 years.",
    image: "/artemis-crew.jpg",
    date: "May 2, 2026",
    readTime: "4 min",
    featured: true,
  },
  {
    id: "2",
    category: "Webb",
    title: "James Webb Telescope Captures New Image of Distant Galaxy",
    excerpt: "Webb's infrared capabilities reveal never-before-seen details of a galaxy 13 billion light-years away.",
    image: "/webb-telescope.jpg",
    date: "May 1, 2026",
    readTime: "5 min",
  },
  {
    id: "3",
    category: "Mars",
    title: "Perseverance Rover Discovers New Organic Compounds on Mars",
    excerpt: "Scientists analyze samples revealing complex organic molecules in Jezero Crater.",
    image: "/mars-rover.jpg",
    date: "Apr 30, 2026",
    readTime: "3 min",
  },
  {
    id: "4",
    category: "Earth Science",
    title: "NASA Satellites Track Record-Breaking Hurricane Season",
    excerpt: "Advanced Earth observation technology provides unprecedented data for climate research.",
    image: "/iss-orbit.jpg",
    date: "Apr 29, 2026",
    readTime: "6 min",
  },
]

export function LatestNews() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const featured = news.find((item) => item.featured)
  const otherNews = news.filter((item) => !item.featured)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-32 lg:py-40 bg-card">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] border border-border/20 rounded-full" />
        <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] border border-border/20 rounded-full" />
      </div>

      <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
        {/* Header */}
        <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 transition-all duration-700 ${
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}>
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6">Stay Updated</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
              Latest News
            </h2>
          </div>
          <Link
            href="/news"
            className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors"
          >
            <span>View All News</span>
            <div className="p-2 bg-muted group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Featured Article */}
          {featured && (
            <Link
              href={`/news/${featured.id}`}
              className={`group relative lg:col-span-7 bg-background border border-border overflow-hidden hover:border-accent/50 transition-all duration-700 delay-100 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <img
                  src={featured.image}
                  alt={featured.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
                
                {/* Category Badge */}
                <div className="absolute top-6 left-6">
                  <span className="px-4 py-2 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider">
                    {featured.category}
                  </span>
                </div>
              </div>
              
              <div className="p-8 lg:p-10">
                <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                  <span>{featured.date}</span>
                  <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {featured.readTime}
                  </span>
                </div>
                
                <h3 className="text-2xl lg:text-3xl xl:text-4xl font-bold tracking-tight mb-4 group-hover:text-accent transition-colors leading-tight">
                  {featured.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed text-lg">
                  {featured.excerpt}
                </p>
                
                <div className="flex items-center gap-2 mt-8 text-sm font-semibold group-hover:text-accent transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>
          )}

          {/* Other Articles */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {otherNews.map((item, index) => (
              <Link
                key={item.id}
                href={`/news/${item.id}`}
                className={`group flex gap-6 bg-background border border-border p-5 hover:border-accent/50 transition-all duration-700 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                }`}
                style={{ transitionDelay: `${200 + index * 100}ms` }}
              >
                <div className="w-32 h-28 flex-shrink-0 overflow-hidden img-zoom">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 flex flex-col justify-center min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs uppercase tracking-wider text-accent font-semibold">
                      {item.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{item.readTime}</span>
                  </div>
                  
                  <h3 className="font-bold leading-snug group-hover:text-accent transition-colors line-clamp-2">
                    {item.title}
                  </h3>
                  
                  <p className="text-xs text-muted-foreground mt-2">{item.date}</p>
                </div>
                
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-accent flex-shrink-0 opacity-0 group-hover:opacity-100 transition-all" />
              </Link>
            ))}
            
            {/* View More */}
            <Link
              href="/news"
              className={`group flex items-center justify-center gap-3 p-6 border border-dashed border-border hover:border-accent hover:bg-accent/5 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
              }`}
              style={{ transitionDelay: "500ms" }}
            >
              <span className="text-sm font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                View More Articles
              </span>
              <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
