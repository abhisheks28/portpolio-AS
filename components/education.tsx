"use client"

import { motion } from "framer-motion"
import { GraduationCap } from 'lucide-react'

const education = [
  {
    degree: "Bachelor of Engineering in Computer Science and Engineering",
    institution: "Mysore College of Engineering and Management, Mysore",
    period: "2021 - 2025",
    grade: "CGPA: 8.4 / 10"
  },
  {
    degree: "Senior Secondary (XII), Karnataka State Board",
    institution: "Seshadripuram PU College, Mysore",
    period: "2021",
    grade: "Percentage: 68.33%"
  },
  {
    degree: "Secondary (X), Karnataka State Board",
    institution: "Mahaveer High School, Mysore",
    period: "2019",
    grade: "Percentage: 64.80%"
  }
]

export function Education() {
  return (
    <section id="education" className="py-16 sm:py-24 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8 sm:mb-12"
      >
        <span className="font-mono text-primary text-lg sm:text-xl">05.</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">Education</h2>
        <div className="h-[1px] bg-secondary flex-grow max-w-[200px] sm:max-w-xs ml-4"></div>
      </motion.div>

      <div className="space-y-6 sm:space-y-8">
        {education.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card p-4 sm:p-6 rounded border border-secondary hover:border-primary/50 transition-all group"
          >
            <div className="flex items-start gap-3 sm:gap-4">
              <GraduationCap className="text-primary w-5 h-5 sm:w-6 sm:h-6 mt-1 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <h3 className="text-base sm:text-lg font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                  {edu.degree}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base mb-2">{edu.institution}</p>
                <div className="flex flex-col sm:flex-row sm:gap-4 text-xs sm:text-sm font-mono text-primary">
                  <span>{edu.period}</span>
                  <span className="hidden sm:inline">•</span>
                  <span>{edu.grade}</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
