import { Faqs } from "@/components/sections/faqs"
import { Features } from "@/components/sections/features"
import { Footer } from "@/components/sections/footer"
import { Header } from "@/components/sections/header"
import { Hero } from "@/components/sections/hero"
import { Intro } from "@/components/sections/intro"
import { Projects } from "@/components/sections/projects"
import { Testimonials } from "@/components/sections/testimonials"
import { Videos } from "@/components/sections/videos"

export default function HomePage() {
  return (
    <>
      <Header />
      <Hero />
      <Features />
      <Projects />
      <Testimonials />
      <Videos />
      <Intro />
      <Faqs />
      <Footer />
    </>
  )
}
