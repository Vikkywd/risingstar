import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Programs } from "@/components/programs"
import { Facilities } from "@/components/facilities"
import { ExtraClasses } from "@/components/extra-classes"
import { Gallery } from "@/components/gallery"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <ExtraClasses />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  )
}
