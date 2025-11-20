"use client"

import { motion } from "framer-motion"
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col justify-center pt-16 sm:pt-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <span className="font-mono text-primary text-base sm:text-lg mb-4 block">Hi, my name is</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-tight">
          Abhishek S
        </h1>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
      >
        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-muted mb-6 sm:mb-8 tracking-tight">
          I build intelligent AI systems.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="max-w-xl"
      >
        <p className="text-muted-foreground text-base sm:text-lg mb-8 sm:mb-12 leading-relaxed">
          I'm a disciplined and technically proficient <span className="text-primary">AI Engineer</span> with a strong background in Python, machine learning, and applied AI research. Currently developing end-to-end AI solutions at <span className="text-primary">Snipe Tech Pvt. Ltd</span>, specializing in healthcare, NLP, and recruitment domains.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="flex flex-col sm:flex-row gap-4 items-start sm:items-center"
      >
        <a
          href="#projects"
          className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 text-sm sm:text-base text-primary border border-primary rounded hover:bg-primary/10 transition-all duration-300 group"
        >
          Check out my work
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
        
        <div className="flex gap-4">
          <a
            href="https://github.com/abhisheks28"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 text-foreground hover:text-primary border border-border hover:border-primary rounded transition-all duration-300"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
          <a
            href="https://www.linkedin.com/in/abhisheks"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 text-foreground hover:text-primary border border-border hover:border-primary rounded transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href="mailto:abhishekmys03@gmail.com"
            className="p-3 text-foreground hover:text-primary border border-border hover:border-primary rounded transition-all duration-300"
            aria-label="Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
