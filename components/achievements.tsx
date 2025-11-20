"use client"

import { motion } from "framer-motion"
import { Trophy, Award } from 'lucide-react'

const hackathons = [
  {
    name: "Innothon – Hindustan College",
    achievement: "2nd Prize",
    description: "Built AI exam app for visually impaired students using Speech-to-Text & Text-to-Speech."
  },
  {
    name: "Google Cloud Agentic AI Day",
    achievement: "Finalist",
    description: "Developed 'AgroNomic,' an AI farming assistant with voice-enabled regional support."
  },
  {
    name: "Vedantu Hackathon 2025",
    achievement: "3rd Prize",
    description: "Created 'EduMate – MindDigest,' an AI system that summarizes educational media into study notes."
  }
]

const certifications = [
  "AI Research and Development Internship – Snipe Tech Pvt. Ltd.",
  "Certified in Python, SQL, NoSQL",
  "Data Analytics Certification",
  "Data Engineering Certification",
  "Data Science Certification"
]

export function Achievements() {
  return (
    <section id="hackathons" className="py-16 sm:py-24 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8 sm:mb-12"
      >
        <span className="font-mono text-primary text-lg sm:text-xl">06.</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Achievements & Certifications</h2>
        <div className="h-[1px] bg-secondary flex-grow max-w-[150px] sm:max-w-xs ml-4"></div>
      </motion.div>

      <div className="grid lg:grid-cols-2 gap-8 sm:gap-12">
        {/* Hackathons */}
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Trophy className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
            Hackathons
          </h3>
          <div className="space-y-4 sm:space-y-6">
            {hackathons.map((hackathon, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-card p-4 sm:p-6 rounded border border-secondary hover:border-primary/50 transition-all group"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {hackathon.name}
                  </h4>
                  <span className="text-primary font-mono text-xs sm:text-sm whitespace-nowrap">{hackathon.achievement}</span>
                </div>
                <p className="text-muted-foreground text-xs sm:text-sm">{hackathon.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications */}
        <div id="certifications" className="scroll-mt-24">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-6 flex items-center gap-3">
            <Award className="text-primary w-5 h-5 sm:w-6 sm:h-6" />
            Certifications
          </h3>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card p-4 sm:p-6 rounded border border-secondary hover:border-primary/50 transition-all"
          >
            <ul className="space-y-3 sm:space-y-4">
              {certifications.map((cert, index) => (
                <li key={index} className="flex items-start gap-3 text-muted-foreground text-xs sm:text-sm">
                  <span className="text-primary mt-1.5 text-xs">▹</span>
                  <span>{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
