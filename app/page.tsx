import Hero from "@/components/hero"
import ServicesOverview from "@/components/services-overview"
import FeaturedWork from "@/components/featured-work"
import CtaBanner from "@/components/cta-banner"

export default function Home() {
  return (
    <main className="mx-auto w-full max-w-[64rem] px-6">
      <Hero />
      <ServicesOverview />
      <FeaturedWork />
      <CtaBanner />
    </main>
  )
}
