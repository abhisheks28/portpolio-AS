"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react'

export function Contact() {
  return (
    <section id="contact" className="py-24 max-w-4xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <span className="font-mono text-primary text-lg mb-4 block">05. What's Next?</span>
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Get In Touch</h2>
        <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-12">
          I'm currently looking for new opportunities. Whether you have a question or just want to say hi, I'll try my best to get back to you!
        </p>

        <div className="flex flex-col md:flex-row justify-center gap-8 mb-12">
          <a href="mailto:abhishekmys03@gmail.com" className="flex items-center justify-center gap-3 text-muted-foreground hover:text-primary transition-colors">
            <Mail size={20} />
            <span>abhishekmys03@gmail.com</span>
          </a>
          <a href="tel:8861298407" className="flex items-center justify-center gap-3 text-muted-foreground hover:text-primary transition-colors">
            <Phone size={20} />
            <span>+91 8861298407</span>
          </a>
          <div className="flex items-center justify-center gap-3 text-muted-foreground">
            <MapPin size={20} />
            <span>Mysore, India</span>
          </div>
        </div>

        <a
          href="mailto:abhishekmys03@gmail.com"
          className="inline-block px-8 py-4 text-primary border border-primary rounded hover:bg-primary/10 transition-all duration-300"
        >
          Say Hello
        </a>

        <div className="mt-24 flex justify-center gap-8">
          <a href="https://github.com/abhisheks28" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all">
            <Github size={24} />
          </a>
          <a href="https://www.linkedin.com/in/abhisheks" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary hover:-translate-y-1 transition-all">
            <Linkedin size={24} />
          </a>
        </div>
      </motion.div>
    </section>
  )
}
