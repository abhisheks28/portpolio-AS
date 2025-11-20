"use client"

import { motion } from "framer-motion"
import { FileText, ExternalLink } from 'lucide-react'

const publications = [
  {
    title: "Wav2Lip-HQ: High-Resolution Audio-Driven Lip Synchronization for Virtual Avatars",
    journal: "IJRASET",
    year: "2025",
    doi: "https://doi.org/10.22214/ijraset.2025.72934",
    description: "Developed a GAN-based system producing photorealistic lip-synced videos trained on LRS2, CelebAMask-HQ, and DIV2K datasets."
  }
]

export function Research() {
  return (
    <section id="publications" className="py-24 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-4 mb-12"
      >
        <span className="font-mono text-primary text-xl">04.</span>
        <h2 className="text-3xl font-bold text-foreground">Research & Publications</h2>
        <div className="h-[1px] bg-secondary flex-grow max-w-xs ml-4"></div>
      </motion.div>

      <div className="grid gap-6">
        {publications.map((pub, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-card p-8 rounded border border-secondary hover:border-primary/50 transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <FileText className="text-primary w-6 h-6" />
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {pub.title}
                </h3>
              </div>
              <a 
                href={pub.doi} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <ExternalLink size={20} />
              </a>
            </div>
            <p className="text-muted-foreground mb-4">{pub.description}</p>
            <div className="flex gap-4 text-sm font-mono text-primary">
              <span>{pub.journal}</span>
              <span>•</span>
              <span>{pub.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
