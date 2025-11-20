"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export function About() {
  return (
    <section id="about" className="py-16 sm:py-24 md:py-32 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-8 sm:mb-12"
      >
        <span className="font-mono text-primary text-lg sm:text-xl">01.</span>
        <h2 className="text-2xl sm:text-3xl font-bold text-foreground">About Me</h2>
        <div className="h-[1px] bg-secondary flex-grow max-w-[200px] sm:max-w-xs ml-4"></div>
      </motion.div>

      <div className="grid md:grid-cols-[3fr_2fr] gap-8 sm:gap-12">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="space-y-4 text-muted-foreground leading-relaxed text-sm sm:text-base"
        >
          <p>
            Hello! I'm Abhishek, based in <span className="text-primary">Mysore, India</span>. I'm passionate about creating intelligent systems that solve real-world problems. My journey in AI and machine learning started during my Computer Science Engineering degree, where I discovered the power of combining deep learning with practical applications.
          </p>
          <p>
            I've had the privilege of working on diverse projects ranging from <span className="text-primary">medical imaging</span> and <span className="text-primary">plant pathology</span> to building full-stack AI platforms. My work spans healthcare diagnostics, agricultural AI assistants, and automated recruitment systems.
          </p>
          <p>
            Currently, I'm working as a <span className="text-primary">Software Developer at Snipe Tech Pvt. Ltd</span>, where I'm developing an AI-powered interview platform that automates technical hiring from resume parsing to candidate evaluation. I've trained and fine-tuned seven ML/DL models for this system.
          </p>
          <p>
            I also enjoy participating in hackathons and have won prizes at <span className="text-primary">Innothon</span>, <span className="text-primary">Google Cloud Agentic AI Day</span>, and <span className="text-primary">Vedantu Hackathon 2025</span>.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative group"
        >
          <div className="relative w-full aspect-square max-w-[250px] sm:max-w-[300px] mx-auto">
            <div className="absolute inset-0 border-2 border-primary rounded translate-x-3 translate-y-3 sm:translate-x-4 sm:translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
            <div className="relative h-full w-full bg-secondary rounded overflow-hidden grayscale hover:grayscale-0 transition-all duration-300">
              <Image
                src="/cropped-abhi.jpg"
                alt="Abhishek S"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors duration-300"></div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
