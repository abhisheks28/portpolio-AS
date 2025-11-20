"use client"

import { motion } from "framer-motion"
import { Github, ExternalLink, Folder } from 'lucide-react'
import Image from "next/image"

const featuredProjects = [
  {
    title: "AIVisionHire",
    description: "A full-stack AI-powered interview platform that automates technical hiring—from resume parsing and ranking to interview evaluation. Supports structured interviews, audio transcription, and AI-based candidate scoring.",
    tech: ["FastAPI", "React", "Python", "NLP", "PostgreSQL"],
    github: "https://github.com/abhisheks28",
    external: "https://aivisionhire.com/",
    image: "/dark-mode-dashboard.png",
  },
  {
    title: "Agronomics",
    description: "AI-powered multilingual mobile assistant for farmers. Features crop diagnostics, real-time market insights, and weather forecasts. Built during Google's Agentic AI Day 2025.",
    tech: ["React 18", "FastAPI", "Google Gemini", "Firebase", "GCP"],
    github: "https://github.com/abhisheks28",
    external: "https://agronomics-frontend-yyj2izjlga-el.a.run.app",
    image: "/agriculture-app-interface.jpg",
  },
  {
    title: "Disease Prediction System",
    description: "Web-based system capable of predicting multiple diseases (diabetes, heart disease) using machine learning and deep learning models. Integrated Python backend with user-friendly frontend.",
    tech: ["Python", "Scikit-Learn", "Deep Learning", "Flask", "React"],
    github: "https://github.com/abhisheks28",
    external: "#",
    image: "/medical-data-visualization.jpg",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-24 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <span className="font-mono text-primary text-xl">03.</span>
        <h2 className="text-3xl font-bold text-foreground">Some Things I've Built</h2>
        <div className="h-[1px] bg-secondary flex-grow max-w-xs ml-4"></div>
      </motion.div>

      <div className="space-y-24">
        {featuredProjects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className={`relative grid md:grid-cols-12 gap-4 items-center ${
              index % 2 === 0 ? "" : "text-right"
            }`}
          >
            {/* Project Image */}
            <div className={`md:col-span-7 relative h-[300px] md:h-[400px] rounded overflow-hidden group ${
              index % 2 === 0 ? "md:col-start-1" : "md:col-start-6"
            }`}>
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300 z-10"></div>
              <div className="absolute inset-0 bg-secondary/90 mix-blend-multiply group-hover:mix-blend-normal transition-all duration-300 z-10"></div>
              <Image
                src={project.image || "/placeholder.svg"}
                alt={project.title}
                fill
                className="object-cover grayscale group-hover:grayscale-0 transition-all duration-300"
              />
            </div>

            {/* Project Content */}
            <div className={`md:col-span-7 relative z-20 pointer-events-none md:pointer-events-auto ${
              index % 2 === 0 ? "md:col-start-6 text-right" : "md:col-start-1 text-left md:row-start-1"
            }`}>
              <p className="font-mono text-primary text-sm mb-2">Featured Project</p>
              <h3 className="text-2xl font-bold text-foreground mb-4">{project.title}</h3>
              
              <div className="bg-card p-6 rounded shadow-xl mb-4 text-muted-foreground">
                <p>{project.description}</p>
              </div>

              <ul className={`flex flex-wrap gap-4 text-sm font-mono text-muted-foreground mb-8 ${
                index % 2 === 0 ? "justify-end" : "justify-start"
              }`}>
                {project.tech.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className={`flex gap-4 ${index % 2 === 0 ? "justify-end" : "justify-start"}`}>
                <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                  <Github size={20} />
                </a>
                <a href={project.external} target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
                  <ExternalLink size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
