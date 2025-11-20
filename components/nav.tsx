"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from 'lucide-react'
import Link from "next/link"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "./theme-toggle"

const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Publications", href: "#publications" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Certifications", href: "#certifications" },
  { name: "Contact", href: "#contact" },
]

export function Nav() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out",
        isScrolled ? "h-16 glass shadow-lg" : "h-20 md:h-24 bg-transparent"
      )}
    >
      <div className="container mx-auto h-full px-4 sm:px-6 md:px-12 flex items-center justify-between">
        <Link href="/" className="text-primary font-mono text-lg sm:text-xl font-bold tracking-tighter">
          &lt;AS /&gt;
        </Link>

        {/* Desktop Nav - Removed number prefixes */}
        <nav className="hidden xl:flex items-center gap-6 lg:gap-8">
          <ol className="flex gap-6 lg:gap-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <Link
                  href={link.href}
                  className="group flex items-center gap-1 text-sm font-mono text-foreground hover:text-primary transition-colors"
                >
                  <span className="group-hover:underline decoration-primary decoration-2 underline-offset-4">
                    {link.name}
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <ThemeToggle />
          <a
            href="/final.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 text-sm font-mono text-primary border border-primary rounded hover:bg-primary/10 transition-colors"
          >
            Resume
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-3 xl:hidden">
          <ThemeToggle />
          <button
            className="text-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav - Removed number prefixes */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex items-center justify-center bg-background/95 backdrop-blur-xl xl:hidden"
          >
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-mono text-foreground hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <a
                href="https://www.linkedin.com/in/abhisheks"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 px-8 py-3 text-base font-mono text-primary border border-primary rounded hover:bg-primary/10 transition-colors"
              >
                Resume
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
