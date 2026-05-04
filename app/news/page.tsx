"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { StarField } from "@/components/star-field"
import { ArrowUpRight, Search, Clock, User, Calendar, ChevronRight } from "lucide-react"

const newsItems = [
  {
    id: "1",
    category: "Breaking",
    title: "Artemis III Mission Date Confirmed for 2027 Moon Landing",
    excerpt: "NASA officially confirms the target date for the first crewed lunar landing since Apollo 17, marking a new era in human space exploration.",
    image: "/artemis-crew.jpg",
    date: "May 4, 2026",
    readTime: "4 min read",
    author: "NASA Communications",
    featured: true,
  },
  {
    id: "2",
    category: "Science",
    title: "James Webb Discovers New Earth-Like Exoplanet in Habitable Zone",
    excerpt: "The powerful space telescope has identified a potentially habitable world just 40 light-years away, showing signs of an atmosphere.",
    image: "/webb-telescope.jpg",
    date: "May 3, 2026",
    readTime: "6 min read",
    author: "Dr. Sarah Chen",
    featured: true,
  },
  {
    id: "3",
    category: "Mars",
    title: "Perseverance Rover Collects Most Promising Sample Yet",
    excerpt: "The latest sample contains organic molecules that could indicate ancient microbial life on Mars, scientists report.",
    image: "/mars-rover.jpg",
    date: "May 2, 2026",
    readTime: "5 min read",
    author: "JPL News Team",
  },
  {
    id: "4",
    category: "ISS",
    title: "International Space Station Celebrates 28 Years of Continuous Habitation",
    excerpt: "The orbiting laboratory marks another milestone as it continues to host international crews conducting groundbreaking research.",
    image: "/iss-orbit.jpg",
    date: "May 1, 2026",
    readTime: "3 min read",
    author: "NASA Office of Communications",
  },
  {
    id: "5",
    category: "Aeronautics",
    title: "X-59 Completes First Supersonic Flight Over Continental US",
    excerpt: "The quiet supersonic aircraft successfully demonstrated its low-boom technology in a historic flight over Nevada.",
    image: "/earth-from-space.jpg",
    date: "Apr 30, 2026",
    readTime: "4 min read",
    author: "NASA Aeronautics",
  },
  {
    id: "6",
    category: "Science",
    title: "Hubble Captures Stunning New Image of Pillars of Creation",
    excerpt: "The legendary space telescope continues to produce breathtaking imagery, revealing new details in this iconic star-forming region.",
    image: "/pillars-creation.jpg",
    date: "Apr 29, 2026",
    readTime: "3 min read",
    author: "Space Telescope Science Institute",
  },
  {
    id: "7",
    category: "Partnerships",
    title: "NASA Welcomes Morocco as 64th Artemis Accords Signatory",
    excerpt: "Morocco joins the growing international coalition committed to peaceful and sustainable space exploration.",
    image: "/lunar-surface.jpg",
    date: "Apr 28, 2026",
    readTime: "2 min read",
    author: "NASA International Affairs",
  },
  {
    id: "8",
    category: "Earth Science",
    title: "New Satellite Data Reveals Accelerating Ice Sheet Loss",
    excerpt: "NASA satellites document alarming changes in Antarctic ice sheets, providing crucial data for climate models.",
    image: "/aurora-earth.jpg",
    date: "Apr 27, 2026",
    readTime: "5 min read",
    author: "NASA Earth Science",
  },
]

const categories = ["All", "Breaking", "Science", "Mars", "ISS", "Aeronautics", "Earth Science"]

export default function NewsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("All")
  const [visibleItems, setVisibleItems] = useState<Set<number>>(new Set())
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([])

  const filteredNews = newsItems.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.excerpt.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = activeCategory === "All" || item.category === activeCategory
    return matchesSearch && matchesCategory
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
      { threshold: 0.1 }
    )

    itemRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [filteredNews])

  const featuredNews = filteredNews.filter(item => item.featured)
  const regularNews = filteredNews.filter(item => !item.featured)

  return (
    <>
      <StarField />
      <main className="relative z-10 min-h-screen">
        <Navbar />
        
        {/* Hero */}
        <section className="pt-32 pb-16 lg:pt-40 lg:pb-24 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-accent/5 via-transparent to-transparent pointer-events-none" />
          <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6 animate-fade-in-up">Stay Informed</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 animate-fade-in-up delay-100">
              News
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl animate-fade-in-up delay-200">
              The latest updates on NASA missions, discoveries, and advancements 
              in space exploration and aeronautics research.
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
                  placeholder="Search news..."
                  className="w-full pl-12 pr-4 py-3.5 bg-background border border-border text-sm focus:outline-none focus:border-accent transition-colors"
                />
              </div>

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
            </div>
          </div>
        </section>

        {/* Featured News */}
        {featuredNews.length > 0 && (
          <section className="py-16 lg:py-20 border-b border-border">
            <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
                {featuredNews.map((item, index) => (
                  <Link
                    key={item.id}
                    href={`/news/${item.id}`}
                    className="group bg-card border border-border overflow-hidden hover:border-accent/50 transition-all card-lift animate-fade-in-up"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="relative aspect-[16/9] overflow-hidden img-zoom">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-card/30 to-transparent" />
                      
                      {/* Featured Badge */}
                      <div className="absolute top-4 left-4 flex items-center gap-2">
                        <span className="px-3 py-1.5 bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider">
                          Featured
                        </span>
                        <span className="px-3 py-1.5 bg-background/80 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6 lg:p-8">
                      <h3 className="text-2xl lg:text-3xl font-bold tracking-tight mb-4 group-hover:text-accent transition-colors leading-tight">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mb-6 line-clamp-2 leading-relaxed">
                        {item.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-5 border-t border-border">
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1.5">
                            <Calendar className="w-4 h-4" />
                            {item.date}
                          </span>
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-4 h-4" />
                            {item.readTime}
                          </span>
                        </div>
                        <span className="flex items-center gap-1 text-sm font-semibold group-hover:text-accent transition-colors">
                          Read
                          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* News Grid */}
        <section className="py-16 lg:py-24">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-sm text-muted-foreground mb-10">
              Showing <span className="text-foreground font-semibold">{filteredNews.length}</span> articles
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {regularNews.map((item, index) => {
                const isVisible = visibleItems.has(index)
                
                return (
                  <Link
                    key={item.id}
                    ref={(el) => { itemRefs.current[index] = el }}
                    href={`/news/${item.id}`}
                    className={`group bg-card border border-border overflow-hidden hover:border-accent/50 transition-all duration-700 card-lift ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
                    }`}
                    style={{ transitionDelay: `${(index % 6) * 50}ms` }}
                  >
                    <div className="relative aspect-[16/10] overflow-hidden img-zoom">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                      
                      {/* Category Badge */}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1.5 bg-background/80 backdrop-blur-sm text-xs font-semibold uppercase tracking-wider">
                          {item.category}
                        </span>
                      </div>
                    </div>
                    
                    <div className="p-6 lg:p-8">
                      <h3 className="text-xl font-bold tracking-tight mb-3 group-hover:text-accent transition-colors leading-tight line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-5 line-clamp-2 leading-relaxed">
                        {item.excerpt}
                      </p>
                      <div className="flex items-center justify-between pt-5 border-t border-border text-xs text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3.5 h-3.5" />
                            {item.date}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {item.readTime}
                          </span>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </div>
                    </div>
                  </Link>
                )
              })}
            </div>

            {/* Load More */}
            <div className="mt-16 text-center">
              <button className="px-8 py-4 border border-border font-semibold hover:bg-muted transition-colors">
                Load More Articles
              </button>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
