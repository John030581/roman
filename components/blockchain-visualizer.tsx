"use client"

import { useEffect, useRef } from "react"
import { motion } from "framer-motion"

export function BlockchainVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Block class
    class Block {
      x: number
      y: number
      width: number
      height: number
      color: string
      hash: string
      connections: Block[]
      animationOffset: number

      constructor(x: number, y: number, width: number, height: number, color: string) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
        this.color = color
        this.hash = this.generateHash()
        this.connections = []
        this.animationOffset = Math.random() * Math.PI * 2
      }

      generateHash() {
        return Math.random().toString(36).substring(2, 15)
      }

      draw(ctx: CanvasRenderingContext2D, time: number) {
        // Animate block position slightly
        const offsetY = Math.sin(time * 0.001 + this.animationOffset) * 5

        // Draw block
        ctx.fillStyle = this.color
        ctx.strokeStyle = "#ffffff20"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.roundRect(this.x, this.y + offsetY, this.width, this.height, 5)
        ctx.fill()
        ctx.stroke()

        // Draw hash text
        ctx.fillStyle = "#ffffff"
        ctx.font = "8px monospace"
        ctx.fillText(this.hash, this.x + 10, this.y + offsetY + this.height / 2 + 3)

        // Draw connections
        this.connections.forEach((block) => {
          ctx.strokeStyle = "#0fba8122"
          ctx.lineWidth = 2
          ctx.beginPath()
          ctx.moveTo(this.x + this.width / 2, this.y + offsetY + this.height)

          // Calculate target block's current position with its animation
          const targetOffsetY = Math.sin(time * 0.001 + block.animationOffset) * 5

          ctx.lineTo(block.x + block.width / 2, block.y + targetOffsetY)
          ctx.stroke()

          // Draw arrow
          const arrowSize = 5
          const angle = Math.atan2(
            block.y + targetOffsetY - (this.y + offsetY + this.height),
            block.x + block.width / 2 - (this.x + this.width / 2),
          )

          ctx.beginPath()
          ctx.moveTo(
            block.x + block.width / 2 - Math.cos(angle) * arrowSize,
            block.y + targetOffsetY - Math.sin(angle) * arrowSize,
          )
          ctx.lineTo(
            block.x + block.width / 2 - Math.cos(angle - Math.PI / 6) * arrowSize,
            block.y + targetOffsetY - Math.sin(angle - Math.PI / 6) * arrowSize,
          )
          ctx.lineTo(
            block.x + block.width / 2 - Math.cos(angle + Math.PI / 6) * arrowSize,
            block.y + targetOffsetY - Math.sin(angle + Math.PI / 6) * arrowSize,
          )
          ctx.closePath()
          ctx.fillStyle = "#0fba81"
          ctx.fill()
        })
      }
    }

    // Create blocks
    const blocks: Block[] = []
    const blockWidth = 120
    const blockHeight = 40
    const blockColors = ["#0fba8144", "#0fba8166", "#0fba8188", "#0fba81aa", "#0fba81cc"]

    // Create a chain of blocks
    for (let i = 0; i < 5; i++) {
      const x = canvas.width / 2 - blockWidth / 2
      const y = 50 + i * 70
      const block = new Block(x, y, blockWidth, blockHeight, blockColors[i])
      blocks.push(block)

      // Connect blocks in a chain
      if (i > 0) {
        blocks[i - 1].connections.push(block)
      }
    }

    // Create some branching blocks
    const branch1 = new Block(canvas.width / 2 - blockWidth - 40, 190, blockWidth, blockHeight, "#0fba8166")
    const branch2 = new Block(canvas.width / 2 + blockWidth - 40, 190, blockWidth, blockHeight, "#0fba8166")

    blocks[2].connections.push(branch1)
    blocks[2].connections.push(branch2)

    blocks.push(branch1, branch2)

    // Animation loop
    let animationFrameId: number

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Draw blocks
      blocks.forEach((block) => block.draw(ctx, time))

      animationFrameId = requestAnimationFrame(animate)
    }

    animate(0)

    // Handle resize
    const handleResize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight

      // Reposition blocks
      blocks.forEach((block, i) => {
        if (i < 5) {
          block.x = canvas.width / 2 - blockWidth / 2
        } else if (i === 5) {
          block.x = canvas.width / 2 - blockWidth - 40
        } else {
          block.x = canvas.width / 2 + blockWidth - 40
        }
      })
    }

    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <motion.canvas
      ref={canvasRef}
      className="w-full h-full bg-gradient-to-br from-emerald-900/20 to-emerald-900/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
}
