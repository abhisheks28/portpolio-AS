"use client"

import { useEffect, useRef } from "react"
import { motion, useMotionValue, useSpring } from "framer-motion"

export function Background() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { damping: 25, stiffness: 150 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight

    canvas.width = width
    canvas.height = height

    const particles: Particle[] = []
    const particleCount = 80
    const connectionDistance = 150
    const mouseDistance = 200

    const getParticleColor = () => {
      const isDark = document.documentElement.classList.contains('dark')
      return isDark ? 'rgba(100, 255, 218, 0.5)' : 'rgba(14, 165, 233, 0.6)'
    }

    const getLineColor = (opacity: number) => {
      const isDark = document.documentElement.classList.contains('dark')
      return isDark ? `rgba(100, 255, 218, ${opacity})` : `rgba(14, 165, 233, ${opacity})`
    }

    class Particle {
      x: number
      y: number
      vx: number
      vy: number
      size: number
      baseX: number
      baseY: number

      constructor() {
        this.x = Math.random() * width
        this.y = Math.random() * height
        this.baseX = this.x
        this.baseY = this.y
        this.vx = (Math.random() - 0.5) * 0.5
        this.vy = (Math.random() - 0.5) * 0.5
        this.size = Math.random() * 2 + 1
      }

      update(mouseX: number, mouseY: number) {
        // Mouse interaction
        const dx = mouseX - this.x
        const dy = mouseY - this.y
        const distance = Math.sqrt(dx * dx + dy * dy)
        
        if (distance < mouseDistance) {
          const forceDirectionX = dx / distance
          const forceDirectionY = dy / distance
          const force = (mouseDistance - distance) / mouseDistance
          const directionX = forceDirectionX * force * 3
          const directionY = forceDirectionY * force * 3
          
          this.vx -= directionX * 0.05
          this.vy -= directionY * 0.05
        }

        // Movement
        this.x += this.vx
        this.y += this.vy

        // Friction
        this.vx *= 0.99
        this.vy *= 0.99

        // Return to base speed if too slow
        if (Math.abs(this.vx) < 0.1) this.vx += (Math.random() - 0.5) * 0.01
        if (Math.abs(this.vy) < 0.1) this.vy += (Math.random() - 0.5) * 0.01

        // Bounce off walls
        if (this.x < 0 || this.x > width) this.vx *= -1
        if (this.y < 0 || this.y > height) this.vy *= -1
      }

      draw() {
        if (!ctx) return
        ctx.fillStyle = getParticleColor()
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle())
    }

    function animate() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)

      const currentMouseX = springX.get()
      const currentMouseY = springY.get()

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < connectionDistance) {
            ctx.beginPath()
            ctx.strokeStyle = getLineColor(0.1 * (1 - distance / connectionDistance))
            ctx.lineWidth = 1
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
          }
        }
      }

      particles.forEach((particle) => {
        particle.update(currentMouseX, currentMouseY)
        particle.draw()
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [springX, springY])

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] bg-primary/30 dark:bg-primary/20 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.5, 1],
          rotate: [0, -60, 0],
          opacity: [0.25, 0.45, 0.25],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute top-[40%] -right-[10%] w-[40vw] h-[40vw] bg-blue-500/30 dark:bg-blue-500/20 rounded-full blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: [0, 100, 0],
          y: [0, -50, 0],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear",
        }}
        className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] bg-purple-500/30 dark:bg-purple-500/20 rounded-full blur-[120px]"
      />
      
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
    </div>
  )
}
