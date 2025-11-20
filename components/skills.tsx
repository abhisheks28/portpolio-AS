"use client"

import { motion } from "framer-motion"

const skills = {
  "Languages": ["Python", "JavaScript", "TypeScript", "HTML", "CSS", "SQL"],
  "Web Technology": ["Next.js", "React", "VITE", "HTML", "CSS", "JavaScript"],
  "Databases": ["SQL", "PostgreSQL", "MongoDB"],
  "Machine Learning": ["Scikit-Learn", "PyTorch", "XGBoost", "Keras"],
  "Computer Vision": ["OpenCV", "YOLOv5", "Object Detection", "Image Classification"],
  "AI & LLM": ["Hugging Face", "OpenAI API", "NLP", "Transformers"],
  "Tools & Platforms": ["Power BI", "Azure", "GCP", "Linux", "Git/GitHub", "Jupyter", "VS Code"]
}

export function Skills() {
  return (
    <section id="skills" className="py-16 sm:py-24 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-12 sm:mb-16"
      >
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Technical Skills</h2>
        <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto px-4">
          Here are the technologies and tools I work with regularly:
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
        {Object.entries(skills).map(([category, items], index) => (
          <motion.div
            key={category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="bg-card p-4 sm:p-6 rounded border border-secondary hover:border-primary/50 transition-colors group"
          >
            <h3 className="text-primary font-mono text-base sm:text-lg mb-3 sm:mb-4 group-hover:text-glow">{category}</h3>
            <ul className="space-y-2">
              {items.map((skill) => (
                <li key={skill} className="flex items-center gap-2 text-muted-foreground text-xs sm:text-sm">
                  <span className="text-primary text-xs">▹</span>
                  {skill}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
