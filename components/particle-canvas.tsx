"use client"

import { useEffect, useRef, memo } from "react"
import { useTheme } from "next-themes"

export const ParticleCanvas = memo(function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const animationRef = useRef<number>()
  const particlesRef = useRef<any[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let particles: any[] = []
    particlesRef.current = particles

    const resizeCanvas = () => {
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initParticles()
    }

    class Particle {
      x: number
      y: number
      size: number
      speedX: number
      speedY: number
      color: string
      type: string

      constructor() {
        this.x = Math.random() * canvas.width
        this.y = Math.random() * canvas.height
        this.size = Math.random() * 3 + 0.5
        this.speedX = Math.random() * 0.5 - 0.25
        this.speedY = Math.random() * 0.5 - 0.25

        // Randomly assign particle type (AI or blockchain)
        this.type = Math.random() > 0.5 ? "ai" : "blockchain"

        if (this.type === "ai") {
          this.color =
            theme === "dark"
              ? `rgba(${59 + Math.random() * 40}, ${130 + Math.random() * 40}, ${246 + Math.random() * 10}, ${0.3 + Math.random() * 0.3})`
              : `rgba(${59 + Math.random() * 40}, ${130 + Math.random() * 40}, ${246 + Math.random() * 10}, ${0.1 + Math.random() * 0.2})`
        } else {
          this.color =
            theme === "dark"
              ? `rgba(${5 + Math.random() * 20}, ${150 + Math.random() * 40}, ${105 + Math.random() * 20}, ${0.3 + Math.random() * 0.3})`
              : `rgba(${5 + Math.random() * 20}, ${150 + Math.random() * 40}, ${105 + Math.random() * 20}, ${0.1 + Math.random() * 0.2})`
        }
      }

      update() {
        this.x += this.speedX
        this.y += this.speedY

        if (this.x > canvas.width) this.x = 0
        else if (this.x < 0) this.x = canvas.width

        if (this.y > canvas.height) this.y = 0
        else if (this.y < 0) this.y = canvas.height
      }

      draw() {
        if (!ctx) return
        ctx.fillStyle = this.color
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    function initParticles() {
      particles = []
      // Reduce the number of particles for better performance
      const particleCount = Math.floor((canvas.width * canvas.height) / 15000)
      const maxParticles = 100 // Cap the maximum number of particles

      for (let i = 0; i < Math.min(particleCount, maxParticles); i++) {
        particles.push(new Particle())
      }

      particlesRef.current = particles
    }

    function connectParticles() {
      if (!ctx) return
      const maxDistance = 150

      // Only connect a subset of particles for better performance
      const particleSubset = particlesRef.current.filter(() => Math.random() > 0.7)

      for (let a = 0; a < particleSubset.length; a++) {
        for (let b = a; b < particleSubset.length; b++) {
          const dx = particleSubset[a].x - particleSubset[b].x
          const dy = particleSubset[a].y - particleSubset[b].y
          const distance = Math.sqrt(dx * dx + dy * dy)

          if (distance < maxDistance) {
            const opacity = 1 - distance / maxDistance

            // Different colors for connections between different types of particles
            if (particleSubset[a].type === "ai" && particleSubset[b].type === "ai") {
              ctx.strokeStyle =
                theme === "dark" ? `rgba(59, 130, 246, ${opacity * 0.2})` : `rgba(59, 130, 246, ${opacity * 0.1})`
            } else if (particleSubset[a].type === "blockchain" && particleSubset[b].type === "blockchain") {
              ctx.strokeStyle =
                theme === "dark" ? `rgba(5, 150, 105, ${opacity * 0.2})` : `rgba(5, 150, 105, ${opacity * 0.1})`
            } else {
              // Mixed connections (AI to blockchain)
              ctx.strokeStyle =
                theme === "dark" ? `rgba(139, 92, 246, ${opacity * 0.2})` : `rgba(139, 92, 246, ${opacity * 0.1})`
            }

            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particleSubset[a].x, particleSubset[a].y)
            ctx.lineTo(particleSubset[b].x, particleSubset[b].y)
            ctx.stroke()
          }
        }
      }
    }

    // Use requestAnimationFrame with throttling for better performance
    let lastTime = 0
    const fps = 30 // Limit to 30 FPS for better performance
    const fpsInterval = 1000 / fps

    function animate(timestamp: number) {
      const elapsed = timestamp - lastTime

      if (elapsed > fpsInterval) {
        lastTime = timestamp - (elapsed % fpsInterval)

        if (!ctx) return
        ctx.clearRect(0, 0, canvas.width, canvas.height)

        for (const particle of particlesRef.current) {
          particle.update()
          particle.draw()
        }

        connectParticles()
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    // Throttled resize handler
    let resizeTimeout: NodeJS.Timeout
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(resizeCanvas, 200)
    }

    window.addEventListener("resize", handleResize)
    resizeCanvas()
    animationRef.current = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener("resize", handleResize)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [theme])

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
})
