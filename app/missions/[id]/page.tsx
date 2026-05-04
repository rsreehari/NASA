import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight, Calendar, MapPin, Rocket, Users } from "lucide-react"
import { notFound } from "next/navigation"

const missions: Record<string, {
  name: string
  subtitle: string
  status: string
  launchDate: string
  target: string
  description: string
  overview: string
  objectives: string[]
  image: string
  gallery: string[]
}> = {
  artemis: {
    name: "Artemis Program",
    subtitle: "Return to the Moon",
    status: "Active",
    launchDate: "2022 - Present",
    target: "Moon",
    description: "Landing the first woman and first person of color on the Moon",
    overview: "The Artemis program is NASA's ambitious initiative to return humans to the Moon and establish a sustainable presence there. Named after Apollo's twin sister in Greek mythology, Artemis will land the first woman and first person of color on the lunar surface. The program will use innovative technologies to explore more of the lunar surface than ever before and establish the first long-term human presence on the Moon. What we learn on and around the Moon will prepare us to take the next giant leap: sending astronauts to Mars.",
    objectives: [
      "Land the first woman and first person of color on the Moon",
      "Establish sustainable lunar exploration by 2028",
      "Build the Gateway lunar space station",
      "Develop technologies for crewed missions to Mars",
      "Inspire a new generation of scientists and engineers",
    ],
    image: "/artemis-crew.jpg",
    gallery: [
      "/lunar-surface.jpg",
      "/iss-orbit.jpg",
      "/earth-from-space.jpg",
    ],
  },
  "james-webb": {
    name: "James Webb Space Telescope",
    subtitle: "Premier Space Observatory",
    status: "Active",
    launchDate: "December 25, 2021",
    target: "L2 Lagrange Point",
    description: "Studying every phase in the history of our Universe",
    overview: "The James Webb Space Telescope is the world's premier space science observatory. Webb is solving mysteries in our solar system, looking beyond to distant worlds around other stars, and probing the mysterious structures and origins of our universe and our place in it. Webb is an international program led by NASA with its partners, ESA (European Space Agency) and CSA (Canadian Space Agency). The telescope's revolutionary technology is observing the most distant objects in the universe, studying the atmospheres of exoplanets, and capturing unprecedented images of cosmic phenomena.",
    objectives: [
      "Search for the first galaxies formed after the Big Bang",
      "Study the formation and evolution of galaxies",
      "Understand the formation of stars and planetary systems",
      "Study planetary systems and the origins of life",
      "Observe exoplanet atmospheres for signs of habitability",
    ],
    image: "/webb-telescope.jpg",
    gallery: [
      "/pillars-creation.jpg",
      "/andromeda.jpg",
      "/orion-nebula.jpg",
    ],
  },
  perseverance: {
    name: "Mars Perseverance Rover",
    subtitle: "Astrobiology Explorer",
    status: "Active",
    launchDate: "July 30, 2020",
    target: "Jezero Crater, Mars",
    description: "Seeking signs of ancient life and collecting samples",
    overview: "The Mars 2020 Perseverance rover is exploring the Jezero Crater region of Mars, searching for signs of ancient microbial life. The rover is collecting rock and soil samples that will be returned to Earth by future missions for detailed analysis. Perseverance is also testing technologies that could pave the way for future human exploration of Mars, including the MOXIE experiment which produces oxygen from Martian atmospheric carbon dioxide. The Ingenuity helicopter, which traveled to Mars with Perseverance, has demonstrated powered flight on another planet for the first time.",
    objectives: [
      "Search for signs of ancient microbial life",
      "Collect and cache rock and soil samples",
      "Test oxygen production from Mars atmosphere",
      "Demonstrate helicopter flight on Mars",
      "Prepare for future human exploration",
    ],
    image: "/mars-rover.jpg",
    gallery: [
      "/jupiter-storm.jpg",
      "/saturn-rings.jpg",
      "/solar-system.jpg",
    ],
  },
  iss: {
    name: "International Space Station",
    subtitle: "Orbital Research Laboratory",
    status: "Active",
    launchDate: "November 20, 1998",
    target: "Low Earth Orbit",
    description: "A microgravity laboratory for scientific research",
    overview: "The International Space Station is a multinational collaborative project involving NASA, Roscosmos, JAXA, ESA, and CSA. It serves as a microgravity and space environment research laboratory in which scientific research is conducted in astrobiology, astronomy, meteorology, physics, and other fields. The ISS is the largest artificial object in space and the largest satellite in low Earth orbit, regularly visible to the naked eye from Earth's surface. It has been continuously occupied since November 2000 and serves as a crucial testbed for future long-duration missions to the Moon and Mars.",
    objectives: [
      "Conduct scientific research in microgravity",
      "Test technologies for deep space exploration",
      "Study the effects of long-duration spaceflight on humans",
      "Foster international cooperation in space",
      "Inspire and educate the next generation",
    ],
    image: "/iss-orbit.jpg",
    gallery: [
      "/earth-from-space.jpg",
      "/aurora-earth.jpg",
      "/black-hole.jpg",
    ],
  },
}

export default async function MissionDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const mission = missions[id]

  if (!mission) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end pb-16 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={mission.image}
            alt={mission.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-transparent" />
        </div>
        <div className="relative z-10 max-w-[1800px] mx-auto px-6 lg:px-12 w-full">
          {/* Back Link */}
          <Link
            href="/missions"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Missions
          </Link>

          <div className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/20 text-green-400 text-xs font-medium uppercase tracking-wider">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              {mission.status}
            </span>
          </div>

          <p className="text-xs uppercase tracking-widest text-accent mb-4">{mission.subtitle}</p>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            {mission.name}
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl">
            {mission.description}
          </p>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="border-y border-border bg-card">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border">
            {[
              { icon: Calendar, label: "Launch Date", value: mission.launchDate },
              { icon: MapPin, label: "Target", value: mission.target },
              { icon: Rocket, label: "Status", value: mission.status },
              { icon: Users, label: "Program", value: "NASA" },
            ].map((stat) => (
              <div key={stat.label} className="py-8 px-6 lg:px-12">
                <stat.icon className="w-5 h-5 text-accent mb-3" />
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="font-medium">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Overview */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <p className="text-xs uppercase tracking-widest text-accent mb-4">Overview</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">
                Mission Details
              </h2>
              <p className="text-muted-foreground leading-relaxed text-lg">
                {mission.overview}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-widest text-accent mb-4">Objectives</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-8">
                Key Goals
              </h2>
              <ul className="space-y-4">
                {mission.objectives.map((objective, index) => (
                  <li key={index} className="flex gap-4">
                    <span className="text-accent font-mono text-sm mt-1">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="text-muted-foreground">{objective}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 lg:py-32 bg-card">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Images</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Mission Gallery
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              View Full Gallery
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mission.gallery.map((image, index) => (
              <div key={index} className="aspect-[4/3] overflow-hidden group">
                <img
                  src={image}
                  alt={`${mission.name} gallery image ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Missions */}
      <section className="py-24 lg:py-32 bg-background">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">Explore More</p>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Related Missions
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(missions)
              .filter(([key]) => key !== id)
              .slice(0, 3)
              .map(([key, m]) => (
                <Link
                  key={key}
                  href={`/missions/${key}`}
                  className="group bg-card border border-border overflow-hidden hover:border-foreground/20 transition-colors"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={m.image}
                      alt={m.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <p className="text-xs uppercase tracking-wider text-accent mb-2">{m.subtitle}</p>
                    <h3 className="text-xl font-bold tracking-tight group-hover:text-accent transition-colors">
                      {m.name}
                    </h3>
                  </div>
                </Link>
              ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
