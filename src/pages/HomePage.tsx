import { Hero, ReviewsSection } from '../components/home/Hero'
import { WhyUs } from '../components/home/WhyUs'
import { ServicesGrid } from '../components/home/ServicesGrid'
import { FeaturedService } from '../components/home/FeaturedService'

export function HomePage() {
  return (
    <>
      <Hero />
      <WhyUs />
      <ServicesGrid />
      <FeaturedService />
      <ReviewsSection />
    </>
  )
}
