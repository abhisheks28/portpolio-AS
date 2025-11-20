import { Nav } from "@/components/nav"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Projects } from "@/components/projects"
import { Skills } from "@/components/skills"
import { Research } from "@/components/research"
import { Education } from "@/components/education"
import { Achievements } from "@/components/achievements"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"
import { Background } from "@/components/background"

export default function Home() {
  return (
    <main className="relative min-h-screen w-full overflow-x-hidden">
      <Background />
      <Nav />
      <div className="container mx-auto px-4 sm:px-6 md:px-12 lg:px-24">
        <Hero />
        <About />
        <Experience />
        <Skills />
        <Projects />
        <Research />
        <Education />
        <Achievements />
        <Contact />
        <Footer />
      </div>
    </main>
  )
}
