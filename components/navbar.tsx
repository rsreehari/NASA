"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, Search, ChevronRight, ExternalLink } from "lucide-react"
import { cn } from "@/lib/utils"
import { NASALogo } from "./nasa-logo"

const navItems = [
  { 
    label: "Missions", 
    href: "/missions",
    description: "Explore our active and upcoming missions",
    submenu: [
      { label: "Artemis Program", href: "/missions/artemis", description: "Return to the Moon" },
      { label: "James Webb", href: "/missions/james-webb", description: "Space Telescope" },
      { label: "Mars 2020", href: "/missions/mars-perseverance", description: "Perseverance Rover" },
      { label: "All Missions", href: "/missions", description: "View complete mission list" },
    ]
  },
  { 
    label: "News", 
    href: "/news",
    description: "Latest updates from NASA",
    submenu: [
      { label: "Latest News", href: "/news", description: "Breaking stories" },
      { label: "Press Releases", href: "/news?type=press", description: "Official announcements" },
      { label: "Blogs", href: "/news?type=blog", description: "In-depth articles" },
    ]
  },
  { 
    label: "Gallery", 
    href: "/gallery",
    description: "Images and videos from space",
    submenu: [
      { label: "Image of the Day", href: "/gallery?featured=true", description: "Featured imagery" },
      { label: "All Images", href: "/gallery", description: "Browse collection" },
      { label: "Videos", href: "/gallery?type=video", description: "Watch missions" },
    ]
  },
  { 
    label: "About", 
    href: "/about",
    description: "Learn about NASA"
  },
]

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState("")
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    setIsOpen(false)
    setActiveSubmenu(null)
    setSearchOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isOpen || searchOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen, searchOpen])

  return (
    <>
      {/* Main Navigation */}
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
          isScrolled 
            ? "bg-background/90 backdrop-blur-xl border-b border-border/50" 
            : "bg-gradient-to-b from-background/80 to-transparent"
        )}
      >
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-20 lg:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-4 group relative z-10">
              <div className="relative">
                <NASALogo className="w-12 h-12 lg:w-14 lg:h-14 transition-transform duration-300 group-hover:scale-105" />
              </div>
              <div className="hidden sm:flex flex-col">
                <span className="text-lg lg:text-xl font-bold tracking-[0.15em]">NASA</span>
                <span className="text-[9px] lg:text-[10px] tracking-[0.2em] text-muted-foreground uppercase leading-tight">
                  National Aeronautics and<br />Space Administration
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => item.submenu && setActiveSubmenu(item.label)}
                  onMouseLeave={() => setActiveSubmenu(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "px-5 py-3 text-sm font-medium tracking-wide transition-all flex items-center gap-2 relative",
                      pathname === item.href || pathname.startsWith(item.href + "/")
                        ? "text-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {item.label}
                    {item.submenu && (
                      <ChevronRight className={cn(
                        "w-3 h-3 transition-transform duration-300",
                        activeSubmenu === item.label && "rotate-90"
                      )} />
                    )}
                    {(pathname === item.href || pathname.startsWith(item.href + "/")) && (
                      <span className="absolute bottom-0 left-5 right-5 h-0.5 bg-accent" />
                    )}
                  </Link>
                  
                  {/* Mega Menu */}
                  {item.submenu && (
                    <div
                      className={cn(
                        "absolute top-full left-0 pt-4 transition-all duration-300",
                        activeSubmenu === item.label
                          ? "opacity-100 translate-y-0 pointer-events-auto"
                          : "opacity-0 -translate-y-4 pointer-events-none"
                      )}
                    >
                      <div className="bg-card/95 backdrop-blur-xl border border-border p-2 min-w-[280px] shadow-2xl">
                        <div className="px-4 py-3 border-b border-border mb-2">
                          <p className="text-xs uppercase tracking-widest text-muted-foreground">{item.description}</p>
                        </div>
                        {item.submenu.map((subitem) => (
                          <Link
                            key={subitem.label}
                            href={subitem.href}
                            className="group flex items-center justify-between px-4 py-3 hover:bg-muted/50 transition-colors"
                          >
                            <div>
                              <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors">{subitem.label}</p>
                              <p className="text-xs text-muted-foreground mt-0.5">{subitem.description}</p>
                            </div>
                            <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-accent group-hover:translate-x-1 transition-all" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-3 text-muted-foreground hover:text-foreground transition-colors hover:bg-muted/50"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <Link
                href="/newsletter"
                className="hidden md:inline-flex items-center gap-2 px-6 py-3 bg-accent text-accent-foreground text-sm font-semibold tracking-wide hover:bg-accent/90 transition-all animate-pulse-glow"
              >
                Subscribe
              </Link>

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-3 text-foreground hover:bg-muted/50 transition-colors"
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "fixed inset-0 z-40 lg:hidden transition-all duration-500",
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div 
          className="absolute inset-0 bg-background/95 backdrop-blur-xl"
          onClick={() => setIsOpen(false)}
        />
        <div className={cn(
          "relative h-full flex flex-col pt-28 px-6 overflow-y-auto transition-transform duration-500",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          <nav className="flex-1 space-y-2">
            {navItems.map((item, index) => (
              <div 
                key={item.label} 
                className={cn(
                  "border-b border-border/50 transition-all duration-500",
                  isOpen ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"
                )}
                style={{ transitionDelay: `${index * 75}ms` }}
              >
                <Link
                  href={item.href}
                  className="flex items-center justify-between py-5"
                  onClick={() => setIsOpen(false)}
                >
                  <div>
                    <span className="text-2xl font-bold tracking-tight block">{item.label}</span>
                    <span className="text-sm text-muted-foreground mt-1">{item.description}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 text-muted-foreground" />
                </Link>
              </div>
            ))}
          </nav>
          
          <div className={cn(
            "py-8 space-y-4 transition-all duration-500 delay-300",
            isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          )}>
            <Link
              href="/newsletter"
              className="flex items-center justify-center w-full py-4 bg-accent text-accent-foreground text-center text-lg font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Subscribe to Updates
            </Link>
            <div className="flex items-center justify-center gap-6 pt-4">
              <a href="https://twitter.com/NASA" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-foreground transition-colors">
                <span className="sr-only">Twitter</span>
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-50 bg-background/98 backdrop-blur-xl transition-all duration-400",
          searchOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
      >
        <div className="max-w-4xl mx-auto px-6 pt-32 lg:pt-40">
          <div className="flex items-center justify-between mb-12">
            <div className="flex items-center gap-4">
              <NASALogo className="w-10 h-10" />
              <span className="text-sm text-muted-foreground uppercase tracking-widest">Search NASA</span>
            </div>
            <button
              onClick={() => setSearchOpen(false)}
              className="p-3 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close search"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
          
          <div className="relative">
            <Search className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search missions, news, images..."
              className="w-full bg-transparent border-b-2 border-border focus:border-accent pl-14 py-6 text-3xl md:text-4xl lg:text-5xl font-light outline-none placeholder:text-muted-foreground/40 transition-colors"
              autoFocus={searchOpen}
            />
          </div>
          
          <div className="mt-16">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6">Popular Searches</p>
            <div className="flex flex-wrap gap-3">
              {["Artemis II", "Mars Perseverance", "James Webb", "ISS", "Hubble", "Europa Clipper", "X-59", "Moon to Mars"].map((term) => (
                <button
                  key={term}
                  onClick={() => setSearchQuery(term)}
                  className="px-5 py-3 border border-border text-sm font-medium hover:bg-muted/50 hover:border-foreground/30 transition-all"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
          
          <div className="mt-12">
            <p className="text-xs text-muted-foreground uppercase tracking-widest mb-6">Quick Links</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { label: "NASA TV Live", href: "/live" },
                { label: "Image of the Day", href: "/gallery?featured=true" },
                { label: "Upcoming Launches", href: "/missions?upcoming=true" },
                { label: "NASA Careers", href: "/about#careers" },
              ].map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setSearchOpen(false)}
                  className="flex items-center justify-between p-4 border border-border hover:bg-muted/50 hover:border-foreground/30 transition-all group"
                >
                  <span className="font-medium">{link.label}</span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
