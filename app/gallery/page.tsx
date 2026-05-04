"use client"

import { useState, useEffect, useRef } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { StarField } from "@/components/star-field"
import { Search, X, Download, Heart, Share2, ChevronLeft, ChevronRight, Grid, LayoutGrid } from "lucide-react"

const images = [
  {
    id: "1",
    title: "Pillars of Creation - James Webb Infrared",
    category: "Universe",
    date: "May 4, 2026",
    credit: "NASA/ESA/CSA/STScI",
    image: "/pillars-creation.jpg",
  },
  {
    id: "2",
    title: "International Space Station Over Earth",
    category: "ISS",
    date: "May 3, 2026",
    credit: "NASA",
    image: "/iss-orbit.jpg",
  },
  {
    id: "3",
    title: "Lunar Surface Craters",
    category: "Moon",
    date: "May 2, 2026",
    credit: "NASA",
    image: "/lunar-surface.jpg",
  },
  {
    id: "4",
    title: "Mars Perseverance Rover",
    category: "Mars",
    date: "May 1, 2026",
    credit: "NASA/JPL-Caltech",
    image: "/mars-rover.jpg",
  },
  {
    id: "5",
    title: "Earth from Low Orbit",
    category: "Earth",
    date: "April 30, 2026",
    credit: "NASA",
    image: "/earth-from-space.jpg",
  },
  {
    id: "6",
    title: "Jupiter Great Red Spot",
    category: "Solar System",
    date: "April 29, 2026",
    credit: "NASA/JPL-Caltech/SwRI/MSSS",
    image: "/jupiter-storm.jpg",
  },
  {
    id: "7",
    title: "Saturn's Magnificent Rings",
    category: "Solar System",
    date: "April 28, 2026",
    credit: "NASA/JPL-Caltech",
    image: "/saturn-rings.jpg",
  },
  {
    id: "8",
    title: "Artemis II Crew Ready",
    category: "Artemis",
    date: "April 27, 2026",
    credit: "NASA",
    image: "/artemis-crew.jpg",
  },
  {
    id: "9",
    title: "Our Solar System",
    category: "Solar System",
    date: "April 26, 2026",
    credit: "NASA",
    image: "/solar-system.jpg",
  },
  {
    id: "10",
    title: "Andromeda Galaxy",
    category: "Universe",
    date: "April 25, 2026",
    credit: "NASA/ESA/Hubble",
    image: "/andromeda.jpg",
  },
  {
    id: "11",
    title: "Crab Nebula Mosaic",
    category: "Universe",
    date: "April 24, 2026",
    credit: "NASA/ESA/Hubble",
    image: "/crab-nebula.jpg",
  },
  {
    id: "12",
    title: "James Webb Space Telescope",
    category: "Telescopes",
    date: "April 23, 2026",
    credit: "NASA",
    image: "/webb-telescope.jpg",
  },
  {
    id: "13",
    title: "Orion Nebula Star Nursery",
    category: "Universe",
    date: "April 22, 2026",
    credit: "NASA/ESA",
    image: "/orion-nebula.jpg",
  },
  {
    id: "14",
    title: "Black Hole Accretion",
    category: "Universe",
    date: "April 21, 2026",
    credit: "NASA Visualization",
    image: "/black-hole.jpg",
  },
  {
    id: "15",
    title: "Aurora Borealis from Space",
    category: "Earth",
    date: "April 20, 2026",
    credit: "NASA",
    image: "/aurora-earth.jpg",
  },
]

const categories = ["All", "Universe", "Mars", "Artemis", "ISS", "Earth", "Moon", "Solar System", "Telescopes"]

export default function GalleryPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<typeof images[0] | null>(null)
  const [isLargeGrid, setIsLargeGrid] = useState(true)
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([])

  const filteredImages = images.filter((img) => {
    const matchesSearch = img.title.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "All" || img.category === activeCategory
    return matchesSearch && matchesCategory
  })

  const currentIndex = selectedImage ? filteredImages.findIndex(img => img.id === selectedImage.id) : -1

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = itemRefs.current.indexOf(entry.target as HTMLButtonElement)
          if (entry.isIntersecting && index !== -1) {
            setVisibleItems((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.1 }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [filteredImages])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedImage) return
      if (e.key === "ArrowLeft" && currentIndex > 0) {
        setSelectedImage(filteredImages[currentIndex - 1])
      } else if (e.key === "ArrowRight" && currentIndex < filteredImages.length - 1) {
        setSelectedImage(filteredImages[currentIndex + 1])
      } else if (e.key === "Escape") {
        setSelectedImage(null)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedImage, currentIndex, filteredImages])

  const goToPrevious = () => {
    if (currentIndex > 0) {
      setSelectedImage(filteredImages[currentIndex - 1])
    }
  }

  const goToNext = () => {
    if (currentIndex < filteredImages.length - 1) {
      setSelectedImage(filteredImages[currentIndex + 1])
    }
  }

  return (
    <>
      <StarField />
      <main className="relative z-10 min-h-screen">
        <Navbar />
        
        {/* Hero */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent pointer-events-none" />
          <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6 animate-fade-in-up">Visual Archive</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 animate-fade-in-up delay-100">
              Gallery
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl animate-fade-in-up delay-200">
              Stunning imagery from NASA missions, telescopes, and observatories 
              capturing the beauty and mystery of our universe.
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
                  placeholder="Search images..."
                  className="w-full pl-12 pr-4 py-3.5 bg-background border border-border text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>

              <div className="flex items-center gap-4">
                {/* Category Filters */}
                <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => setActiveCategory(category)}
                      className={`px-4 py-2.5 text-sm font-medium whitespace-nowrap transition-all ${
                        activeCategory === category 
                          ? "bg-accent text-accent-foreground" 
                          : "border border-border hover:bg-muted"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
                
                {/* Grid Toggle */}
                <div className="hidden lg:flex items-center border border-border">
                  <button
                    onClick={() => setIsLargeGrid(true)}
                    className={`p-2.5 transition-colors ${isLargeGrid ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}
                    aria-label="Large grid"
                  >
                    <LayoutGrid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setIsLargeGrid(false)}
                    className={`p-2.5 transition-colors ${!isLargeGrid ? "bg-accent text-accent-foreground" : "hover:bg-muted"}`}
                    aria-label="Small grid"
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-sm text-muted-foreground mb-10">
              Showing <span className="text-foreground font-semibold">{filteredImages.length}</span> images
            </p>
            
            <div className={`grid gap-4 ${
              isLargeGrid 
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" 
                : "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5"
            }`}>
              {filteredImages.map((img, index) => {
                const isVisible = visibleItems.has(index)
                const isFeature = isLargeGrid && index % 5 === 0
                
                return (
                  <button
                    key={img.id}
                    ref={(el) => { itemRefs.current[index] = el }}
                    onClick={() => setSelectedImage(img)}
                    className={`group relative overflow-hidden img-zoom transition-all duration-700 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                    } ${isFeature ? "sm:col-span-2 sm:row-span-2" : ""}`}
                    style={{ transitionDelay: `${(index % 8) * 50}ms` }}
                  >
                    <div className={`${isFeature ? "aspect-square" : "aspect-[4/3]"} overflow-hidden`}>
                      <img
                        src={img.image}
                        alt={img.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">{img.category}</p>
                      <p className={`font-bold leading-snug ${isFeature ? "text-xl lg:text-2xl" : "text-sm lg:text-base"}`}>
                        {img.title}
                      </p>
                    </div>
                    
                    {/* Corner indicator */}
                    <div className="absolute top-4 right-4 w-8 h-8 bg-foreground/20 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="text-xs font-mono">{index + 1}</span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </section>

        <Footer />
      </main>

      {/* Lightbox */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-background/98 backdrop-blur-xl">
          <div className="absolute inset-0 flex items-center justify-center p-6 lg:p-16">
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-w-full max-h-[70vh] object-contain animate-scale-in"
            />
          </div>

          {/* Close Button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-6 right-6 p-3 bg-card hover:bg-muted transition-colors"
            aria-label="Close"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Navigation */}
          <button
            onClick={goToPrevious}
            disabled={currentIndex === 0}
            className="absolute left-6 top-1/2 -translate-y-1/2 p-4 bg-card hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Previous"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={goToNext}
            disabled={currentIndex === filteredImages.length - 1}
            className="absolute right-6 top-1/2 -translate-y-1/2 p-4 bg-card hover:bg-muted transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            aria-label="Next"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          
          {/* Counter */}
          <div className="absolute top-6 left-6 px-4 py-2 bg-card text-sm font-mono">
            {currentIndex + 1} / {filteredImages.length}
          </div>

          {/* Image Info */}
          <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-12 bg-gradient-to-t from-background via-background/80 to-transparent">
            <div className="max-w-4xl">
              <p className="text-xs uppercase tracking-[0.2em] text-accent font-semibold mb-3">{selectedImage.category}</p>
              <h3 className="text-2xl lg:text-4xl font-bold tracking-tight mb-4">{selectedImage.title}</h3>
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground mb-8">
                <span>{selectedImage.date}</span>
                <span className="w-1 h-1 bg-muted-foreground rounded-full" />
                <span>Credit: {selectedImage.credit}</span>
              </div>
              <div className="flex items-center gap-3">
                <button className="flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground text-sm font-semibold hover:bg-accent/90 transition-colors">
                  <Download className="w-4 h-4" />
                  Download
                </button>
                <button className="p-3 border border-border hover:bg-muted transition-colors">
                  <Heart className="w-5 h-5" />
                </button>
                <button className="p-3 border border-border hover:bg-muted transition-colors">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
