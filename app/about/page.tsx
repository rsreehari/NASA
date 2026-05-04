"use client"

import { useEffect, useRef, useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { StarField } from "@/components/star-field"
import { ArrowUpRight, MapPin, Users, Rocket, Globe, Mail, Building, Phone } from "lucide-react"
import Link from "next/link"

const stats = [
  { value: "1958", label: "Founded", icon: Rocket },
  { value: "18,000+", label: "Employees", icon: Users },
  { value: "10", label: "Centers", icon: MapPin },
  { value: "64", label: "Partner Nations", icon: Globe },
]

const centers = [
  { name: "Kennedy Space Center", location: "Florida", focus: "Launch Operations" },
  { name: "Johnson Space Center", location: "Texas", focus: "Human Spaceflight" },
  { name: "Jet Propulsion Laboratory", location: "California", focus: "Robotic Exploration" },
  { name: "Goddard Space Flight Center", location: "Maryland", focus: "Earth & Space Science" },
  { name: "Marshall Space Flight Center", location: "Alabama", focus: "Propulsion Systems" },
  { name: "Ames Research Center", location: "California", focus: "Aeronautics Research" },
  { name: "Langley Research Center", location: "Virginia", focus: "Aerospace Research" },
  { name: "Glenn Research Center", location: "Ohio", focus: "Propulsion & Communications" },
  { name: "Stennis Space Center", location: "Mississippi", focus: "Rocket Testing" },
  { name: "Armstrong Flight Research", location: "California", focus: "Atmospheric Flight" },
]

const milestones = [
  { year: "1958", event: "NASA Established", description: "The National Aeronautics and Space Administration begins operations" },
  { year: "1969", event: "Moon Landing", description: "Apollo 11 lands first humans on the Moon" },
  { year: "1981", event: "Space Shuttle Era", description: "First Space Shuttle Columbia launches" },
  { year: "1998", event: "ISS Assembly", description: "International Space Station construction begins" },
  { year: "2021", event: "James Webb", description: "Most powerful space telescope launches" },
  { year: "2024", event: "Artemis Era", description: "Return to the Moon program accelerates" },
]

export default function AboutPage() {
  const [visibleStats, setVisibleStats] = useState<Set<number>>(new Set())
  const [visibleCenters, setVisibleCenters] = useState<Set<number>>(new Set())
  const statsRef = useRef<HTMLDivElement>(null)
  const centerRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target === statsRef.current) {
            stats.forEach((_, i) => {
              setTimeout(() => {
                setVisibleStats((prev) => new Set(prev).add(i))
              }, i * 150)
            })
          }
        })
      },
      { threshold: 0.3 }
    )

    if (statsRef.current) observer.observe(statsRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = centerRefs.current.indexOf(entry.target as HTMLDivElement)
          if (entry.isIntersecting && index !== -1) {
            setVisibleCenters((prev) => new Set(prev).add(index))
          }
        })
      },
      { threshold: 0.1 }
    )

    centerRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <StarField />
      <main className="relative z-10 min-h-screen">
        <Navbar />
        
        {/* Hero */}
        <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-40 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/earth-from-space.jpg"
              alt="Earth from space"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
          </div>
          <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6 animate-fade-in-up">About</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-8 max-w-5xl animate-fade-in-up delay-100">
              Exploring the Unknown in Air and Space
            </h1>
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-2xl animate-fade-in-up delay-200">
              For more than six decades, NASA has led the peaceful exploration of space, 
              making discoveries about our planet, our solar system, and our universe.
            </p>
          </div>
        </section>

        {/* Stats */}
        <section ref={statsRef} className="border-y border-border bg-card/80 backdrop-blur-lg">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-2 lg:grid-cols-4">
              {stats.map((stat, index) => {
                const isVisible = visibleStats.has(index)
                return (
                  <div 
                    key={stat.label}
                    className={`py-12 lg:py-20 border-b lg:border-b-0 ${
                      index !== stats.length - 1 ? "lg:border-r border-border" : ""
                    } ${index % 2 === 0 ? "border-r lg:border-r" : ""} border-border transition-all duration-700 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className="px-4 lg:px-12 text-center lg:text-left">
                      <stat.icon className="w-8 h-8 text-accent mb-4 mx-auto lg:mx-0" />
                      <p className="text-4xl lg:text-6xl font-bold tracking-tight mb-2">{stat.value}</p>
                      <p className="text-muted-foreground text-sm uppercase tracking-wider">{stat.label}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-24 lg:py-40">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6">Our Mission</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-10 leading-tight">
                  Driving advances in science, technology, and exploration
                </h2>
                <div className="space-y-6 text-muted-foreground leading-relaxed text-lg">
                  <p>
                    The National Aeronautics and Space Administration (NASA) is America&apos;s 
                    civil space program and the global leader in space exploration. The 
                    agency has a diverse workforce of just under 18,000 civil servants, 
                    and works with many more U.S. contractors, academia, and international 
                    and commercial partners.
                  </p>
                  <p>
                    With a budget of $25.4 billion, NASA oversees the U.S. civilian space 
                    program and aeronautics research. The agency leads the Artemis program, 
                    a series of ambitious missions that will land the first woman and first 
                    person of color on the Moon.
                  </p>
                </div>
              </div>
              
              <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden img-zoom">
                <img
                    src="/artemis-crew.jpg"
                    alt="Artemis II Crew"
                    className="w-full h-full object-cover"
                  />
              </div>
              <div className="absolute -bottom-8 -left-8 w-1/2 aspect-[4/3] border-4 border-background overflow-hidden img-zoom">
                <img
                    src="/lunar-surface.jpg"
                    alt="Artemis Launch"
                    className="w-full h-full object-cover"
                  />
              </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-24 lg:py-32 bg-card border-y border-border">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="text-center mb-16 lg:mb-24">
              <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">History</p>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Key Milestones
              </h2>
            </div>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-border" />
              
              <div className="space-y-12 lg:space-y-0">
                {milestones.map((milestone, index) => (
                  <div 
                    key={milestone.year}
                    className={`relative lg:grid lg:grid-cols-2 lg:gap-16 ${
                      index % 2 === 0 ? "" : "lg:direction-rtl"
                    }`}
                  >
                    <div className={`${index % 2 === 0 ? "lg:text-right lg:pr-16" : "lg:text-left lg:pl-16 lg:col-start-2"}`}>
                      <div className="p-6 lg:p-8 border border-border bg-background hover:border-accent/50 transition-colors">
                        <span className="text-accent text-sm font-mono font-bold">{milestone.year}</span>
                        <h3 className="text-2xl font-bold tracking-tight mt-2 mb-3">{milestone.event}</h3>
                        <p className="text-muted-foreground">{milestone.description}</p>
                      </div>
                    </div>
                    
                    {/* Timeline dot */}
                    <div className="hidden lg:flex absolute left-1/2 top-8 -translate-x-1/2 w-4 h-4 bg-accent" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Centers */}
        <section id="centers" className="py-24 lg:py-40">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-4">Locations</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                  NASA Centers
                </h2>
              </div>
              <p className="text-muted-foreground max-w-md">
                Ten major research and space flight centers across the United States
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
              {centers.map((center, index) => {
                const isVisible = visibleCenters.has(index)
                return (
                  <div 
                    key={center.name}
                    ref={(el) => { centerRefs.current[index] = el }}
                    className={`group p-6 border border-border hover:border-accent hover:bg-accent/5 transition-all duration-700 ${
                      isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                    }`}
                    style={{ transitionDelay: `${(index % 5) * 50}ms` }}
                  >
                    <MapPin className="w-5 h-5 text-accent mb-4" />
                    <h3 className="font-bold tracking-tight mb-2 leading-tight">{center.name}</h3>
                    <p className="text-sm text-muted-foreground mb-1">{center.location}</p>
                    <p className="text-xs text-accent uppercase tracking-wider font-semibold">{center.focus}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 lg:py-32 bg-card border-y border-border">
          <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6">Get in Touch</p>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-10">
                  Contact NASA
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-12">
                  Have questions about NASA missions, research, or educational programs? 
                  We&apos;d love to hear from you.
                </p>
                
                <div className="space-y-4">
                  <a href="mailto:public-inquiries@hq.nasa.gov" className="group flex items-start gap-4 p-5 border border-border hover:border-accent hover:bg-accent/5 transition-colors">
                    <Mail className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">General Inquiries</p>
                      <p className="font-semibold group-hover:text-accent transition-colors">public-inquiries@hq.nasa.gov</p>
                    </div>
                  </a>
                  <a href="mailto:media@hq.nasa.gov" className="group flex items-start gap-4 p-5 border border-border hover:border-accent hover:bg-accent/5 transition-colors">
                    <Phone className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Media Inquiries</p>
                      <p className="font-semibold group-hover:text-accent transition-colors">media@hq.nasa.gov</p>
                    </div>
                  </a>
                  <div className="flex items-start gap-4 p-5 border border-border">
                    <Building className="w-5 h-5 text-accent mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Headquarters</p>
                      <p className="font-semibold">300 E Street SW, Washington, DC 20546</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="relative aspect-square lg:aspect-auto overflow-hidden img-zoom">
                <img
                  src="/pillars-creation.jpg"
                  alt="Pillars of Creation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Careers CTA */}
        <section id="careers" className="relative py-32 lg:py-48 overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="/andromeda.jpg"
              alt="Deep Field"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-background/85" />
          </div>
          <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12 text-center">
            <p className="text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-6">Join Us</p>
            <h2 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-8 max-w-4xl mx-auto">
              Build the Future of Space Exploration
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
              NASA is always looking for talented individuals to join our mission. 
              Explore career opportunities across engineering, science, and operations.
            </p>
            <Link
              href="https://www.nasa.gov/careers"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-10 py-5 bg-accent text-accent-foreground font-semibold tracking-wide hover:bg-accent/90 transition-colors"
            >
              Explore Careers
              <ArrowUpRight className="w-5 h-5" />
            </Link>
          </div>
        </section>

        <Footer />
      </main>
    </>
  )
}
