import { Navigation } from "@/components/sections/navigation"
import { Hero } from "@/components/sections/hero"
import { Problem } from "@/components/sections/problem"
import { Product } from "@/components/sections/product"
import { Features } from "@/components/sections/features"
import { Founders } from "@/components/sections/founders"
import { HowItWorks } from "@/components/sections/how-it-works"
import { CTA } from "@/components/sections/cta"
import { Footer } from "@/components/sections/footer"

export default function Home() {
  return (
    <main className="bg-navy min-h-screen">
      <Navigation />
      <Hero />
      <Problem />
      <Product />
      <section id="features">
        <Features />
      </section>
      <section id="founders">
        <Founders />
      </section>
      <section id="how-it-works">
        <HowItWorks />
      </section>
      <CTA />
      <Footer />
    </main>
  )
}
