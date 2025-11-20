"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { cn } from "@/lib/utils"

const experiences = [
  {
    company: "Snipe Tech Pvt. Ltd",
    role: "Software Developer",
    period: "June 2025 – Present",
    description: [
      "Developing a full-stack AI-based interview platform with automated question generation, candidate evaluation, and resume ranking.",
      "Trained and fine-tuned seven machine learning and deep learning models for resume screening and scoring.",
      "Built end-to-end backend APIs for real-time candidate assessment and scoring logic.",
      "Designed and implemented a responsive frontend for candidate interaction and admin control.",
    ],
  },
  {
    company: "Snipe Tech (Intern)",
    role: "R&D Intern",
    period: "Jan 2025 – May 2025",
    description: [
      "Contributed to multiple AI research and development projects in healthcare and NLP domains.",
      "Developed an AI-based pipeline for kidney stone detection from CT/X-ray images using STONE-NetX deep learning model.",
      "Conducted image-based disease detection and localization in areca nut and leaf plants.",
      "Developed a hybrid AI model combining extractive and abstractive techniques for multi-source content summarization.",
    ],
  },
]

export function Experience() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="experience" className="py-24 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <span className="font-mono text-primary text-xl">02.</span>
        <h2 className="text-3xl font-bold text-foreground">Where I've Worked</h2>
        <div className="h-[1px] bg-secondary flex-grow max-w-xs ml-4"></div>
      </motion.div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Tab List */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-secondary min-w-max">
          {experiences.map((exp, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={cn(
                "px-6 py-3 text-left font-mono text-sm transition-all duration-300 hover:bg-secondary/50 hover:text-primary whitespace-nowrap",
                activeTab === index
                  ? "text-primary border-b-2 md:border-b-0 md:border-l-2 border-primary bg-secondary/10 -mb-[2px] md:-mb-0 md:-ml-[2px]"
                  : "text-muted-foreground"
              )}
            >
              {exp.company}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 min-h-[300px]">
          {experiences.map((exp, index) => (
            activeTab === index && (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {exp.role} <span className="text-primary">@ {exp.company}</span>
                </h3>
                <p className="font-mono text-sm text-muted-foreground mb-6">{exp.period}</p>
                <ul className="space-y-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-muted-foreground">
                      <span className="text-primary mt-1.5">▹</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )
          ))}
        </div>
      </div>
    </section>
  )
}
