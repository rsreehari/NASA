"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, Download, Share2, Heart, Expand, Calendar } from "lucide-react"

export function ImageOfTheDay() {
  const [isVisible, setIsVisible] = useState(false)
  const [isLiked, setIsLiked] = useState(false)
  const [showFullscreen, setShowFullscreen] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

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

  const todayImage = {
    title: "The Pillars of Creation",
    subtitle: "Eagle Nebula (M16)",
    description: "NASA's James Webb Space Telescope has captured a lush, highly detailed landscape – the iconic Pillars of Creation – where new stars are forming within dense clouds of gas and dust. The three-dimensional pillars look like majestic rock formations, but are far more permeable. These columns are made up of cool interstellar gas and dust that appear – at times – semi-transparent in near-infrared light.",
    image: "/pillars-creation.jpg",
    credit: "NASA, ESA, CSA, STScI",
    date: "May 4, 2026",
    mission: "James Webb Space Telescope",
  }

  const recentImages = [
    { 
      title: "Jupiter's Great Red Spot", 
      image: "/jupiter-storm.jpg",
      date: "May 3"
    },
    { 
      title: "Saturn's Rings", 
      image: "/saturn-rings.jpg",
      date: "May 2"
    },
    { 
      title: "Andromeda Galaxy", 
      image: "/andromeda.jpg",
      date: "May 1"
    },
    { 
      title: "Crab Nebula", 
      image: "/crab-nebula.jpg",
      date: "Apr 30"
    },
  ]

  return (
    <>
      <section ref={sectionRef} className="relative py-32 lg:py-40 overflow-hidden">
        {/* Background Glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-accent/5 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12">
          {/* Header */}
          <div className={`flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}>
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Calendar className="w-4 h-4 text-accent" />
                <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold">Today</p>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight">
                Image of the Day
              </h2>
            </div>
            <Link
              href="/gallery"
              className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-muted-foreground hover:text-foreground transition-colors"
            >
              <span>View Gallery</span>
              <div className="p-2 bg-muted group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>

          {/* Featured Image */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Main Image */}
            <div className={`lg:col-span-8 transition-all duration-700 delay-100 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}>
              <div 
                className="relative group cursor-pointer"
                onClick={() => setShowFullscreen(true)}
              >
                <div className="relative aspect-[4/3] overflow-hidden img-zoom">
                  <img
                    src={todayImage.image}
                    alt={todayImage.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="p-4 bg-foreground text-background">
                      <Expand className="w-6 h-6" />
                    </div>
                  </div>
                </div>
                
                {/* Image Actions */}
                <div className="absolute top-6 right-6 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button 
                    onClick={(e) => { e.stopPropagation(); setIsLiked(!isLiked); }}
                    className={`p-3 backdrop-blur-sm transition-colors ${
                      isLiked ? "bg-accent text-accent-foreground" : "bg-background/90 hover:bg-background"
                    }`}
                  >
                    <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                  </button>
                  <button 
                    onClick={(e) => e.stopPropagation()}
                    className="p-3 bg-background/90 backdrop-blur-sm hover:bg-background transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={(e) => e.stopPropagation()}
                    className="p-3 bg-background/90 backdrop-blur-sm hover:bg-background transition-colors"
                  >
                    <Download className="w-5 h-5" />
                  </button>
                </div>
                
                {/* Date Badge */}
                <div className="absolute bottom-6 left-6">
                  <div className="px-4 py-2 bg-background/90 backdrop-blur-sm">
                    <p className="text-xs font-mono text-muted-foreground">{todayImage.date}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image Details */}
            <div className={`lg:col-span-4 flex flex-col transition-all duration-700 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}>
              <div className="flex-1">
                <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-4">
                  {todayImage.subtitle}
                </p>
                <h3 className="text-3xl lg:text-4xl font-bold tracking-tight mb-6">
                  {todayImage.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  {todayImage.description}
                </p>
              </div>

              <div className="space-y-4 pt-8 border-t border-border">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Credit</span>
                  <span className="text-sm font-medium text-right">{todayImage.credit}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Mission</span>
                  <span className="text-sm font-medium">{todayImage.mission}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Date</span>
                  <span className="text-sm font-medium">{todayImage.date}</span>
                </div>
              </div>
              
              <Link
                href="/gallery"
                className="mt-8 inline-flex items-center justify-center gap-3 px-6 py-4 bg-foreground text-background font-semibold tracking-wide hover:bg-accent hover:text-accent-foreground transition-colors"
              >
                <span>View Full Gallery</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Recent Images */}
          <div className={`mt-12 transition-all duration-700 delay-300 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
          }`}>
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Recent Images</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {recentImages.map((item) => (
                <Link
                  key={item.title}
                  href="/gallery"
                  className="group relative aspect-square overflow-hidden img-zoom"
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform">
                    <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">{item.date}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fullscreen Modal */}
      {showFullscreen && (
        <div 
          className="fixed inset-0 z-50 bg-background/95 backdrop-blur-xl flex items-center justify-center p-4 cursor-zoom-out"
          onClick={() => setShowFullscreen(false)}
        >
          <button 
            className="absolute top-6 right-6 p-3 bg-card hover:bg-muted transition-colors"
            onClick={() => setShowFullscreen(false)}
          >
            <span className="sr-only">Close</span>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <img
            src={todayImage.image}
            alt={todayImage.title}
            className="max-w-full max-h-full object-contain"
          />
          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-bold">{todayImage.title}</h3>
              <p className="text-muted-foreground">{todayImage.credit}</p>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-3 bg-card hover:bg-muted transition-colors">
                <Download className="w-5 h-5" />
              </button>
              <button className="p-3 bg-card hover:bg-muted transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
