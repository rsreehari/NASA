import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { StarField } from "@/components/star-field"
import { HeroSection } from "@/components/home/hero-section"
import { FeaturedMissions } from "@/components/home/featured-missions"
import { LatestNews } from "@/components/home/latest-news"
import { ImageOfTheDay } from "@/components/home/image-of-the-day"
import { ExploreTopics } from "@/components/home/explore-topics"
import { NewsletterSection } from "@/components/home/newsletter-section"

export default function HomePage() {
  return (
    <>
      {/* Animated Star Background */}
      <StarField />
      
      <main className="relative z-10 min-h-screen">
        <Navbar />
        <HeroSection />
        <FeaturedMissions />
        <LatestNews />
        <ImageOfTheDay />
        <ExploreTopics />
        <NewsletterSection />
        <Footer />
      </main>
    </>
  )
}
