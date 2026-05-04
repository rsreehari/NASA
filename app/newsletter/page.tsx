"use client"

import { useState } from "react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ArrowRight, CheckCircle, Mail, Rocket, Globe, Telescope } from "lucide-react"

const topics = [
  { id: "artemis", label: "Artemis & Moon Missions", icon: Rocket },
  { id: "mars", label: "Mars Exploration", icon: Globe },
  { id: "webb", label: "Webb Telescope", icon: Telescope },
  { id: "iss", label: "International Space Station", icon: Globe },
  { id: "earth", label: "Earth Science", icon: Globe },
  { id: "aeronautics", label: "Aeronautics Research", icon: Rocket },
]

const frequencies = [
  { id: "daily", label: "Daily Digest", description: "Get the latest news every day" },
  { id: "weekly", label: "Weekly Roundup", description: "A summary of the week's top stories" },
  { id: "breaking", label: "Breaking News Only", description: "Only major announcements and discoveries" },
]

export default function NewsletterPage() {
  const [email, setEmail] = useState("")
  const [selectedTopics, setSelectedTopics] = useState<string[]>([])
  const [frequency, setFrequency] = useState("weekly")
  const [submitted, setSubmitted] = useState(false)

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topicId)
        ? prev.filter((t) => t !== topicId)
        : [...prev, topicId]
    )
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <main className="min-h-screen">
      <Navbar />
      
      {/* Hero */}
      <section className="relative pt-32 pb-16 lg:pt-40 lg:pb-24 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/orion-nebula.jpg"
            alt="Deep space"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/90 to-background/60" />
        </div>
        <div className="relative max-w-[1800px] mx-auto px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-widest text-accent mb-4">Stay Connected</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
              Subscribe to NASA Updates
            </h1>
            <p className="text-xl text-muted-foreground">
              Get the latest news, discoveries, and mission updates delivered directly to your inbox.
            </p>
          </div>
        </div>
      </section>

      {/* Subscription Form */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="max-w-[1800px] mx-auto px-6 lg:px-12">
          {submitted ? (
            <div className="max-w-2xl mx-auto text-center py-16">
              <div className="w-20 h-20 mx-auto mb-8 flex items-center justify-center bg-accent/10 rounded-full">
                <CheckCircle className="w-10 h-10 text-accent" />
              </div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">
                Thanks for subscribing!
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                You&apos;ll receive your first newsletter soon. Welcome to the NASA community.
              </p>
              <a
                href="/"
                className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors"
              >
                Return to Homepage
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Form */}
              <div>
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        required
                        className="w-full pl-12 pr-4 py-4 bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
                      />
                    </div>
                  </div>

                  {/* Topics */}
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Topics of Interest
                    </label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {topics.map((topic) => (
                        <button
                          key={topic.id}
                          type="button"
                          onClick={() => toggleTopic(topic.id)}
                          className={`flex items-center gap-3 p-4 border text-left text-sm transition-colors ${
                            selectedTopics.includes(topic.id)
                              ? "border-accent bg-accent/10 text-foreground"
                              : "border-border hover:border-foreground/20"
                          }`}
                        >
                          <topic.icon className={`w-4 h-4 flex-shrink-0 ${
                            selectedTopics.includes(topic.id) ? "text-accent" : "text-muted-foreground"
                          }`} />
                          <span className="line-clamp-1">{topic.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Frequency */}
                  <div>
                    <label className="block text-sm font-medium mb-3">
                      Email Frequency
                    </label>
                    <div className="space-y-3">
                      {frequencies.map((freq) => (
                        <button
                          key={freq.id}
                          type="button"
                          onClick={() => setFrequency(freq.id)}
                          className={`w-full flex items-center justify-between p-4 border text-left transition-colors ${
                            frequency === freq.id
                              ? "border-accent bg-accent/10"
                              : "border-border hover:border-foreground/20"
                          }`}
                        >
                          <div>
                            <p className="font-medium">{freq.label}</p>
                            <p className="text-sm text-muted-foreground">{freq.description}</p>
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            frequency === freq.id ? "border-accent" : "border-muted-foreground"
                          }`}>
                            {frequency === freq.id && (
                              <div className="w-2.5 h-2.5 rounded-full bg-accent" />
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-foreground text-background font-medium tracking-wide hover:bg-foreground/90 transition-colors"
                  >
                    Subscribe
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-muted-foreground text-center">
                    By subscribing, you agree to our Privacy Policy. We will never share your email.
                  </p>
                </form>
              </div>

              {/* Info */}
              <div className="lg:pl-16 lg:border-l lg:border-border">
                <h2 className="text-2xl font-bold tracking-tight mb-6">
                  What You&apos;ll Receive
                </h2>
                <div className="space-y-6">
                  {[
                    {
                      title: "Mission Updates",
                      description: "Real-time updates on NASA's active missions, from Artemis to Mars rovers",
                    },
                    {
                      title: "Scientific Discoveries",
                      description: "Breaking news about new findings from our telescopes and research teams",
                    },
                    {
                      title: "Launch Schedules",
                      description: "Never miss a launch with our advance notifications and live coverage",
                    },
                    {
                      title: "Stunning Imagery",
                      description: "The best photos from our spacecraft, telescopes, and astronauts",
                    },
                  ].map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <CheckCircle className="w-5 h-5 text-accent flex-shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-medium mb-1">{item.title}</h3>
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-12 p-6 bg-card border border-border">
                  <p className="text-sm text-muted-foreground mb-2">Trusted by</p>
                  <p className="text-4xl font-bold tracking-tight text-accent">2.5M+</p>
                  <p className="text-sm text-muted-foreground">subscribers worldwide</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  )
}
