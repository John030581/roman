"use client"

import { useEffect, useRef, memo } from "react"
import { motion } from "framer-motion"

export const BlockchainNetworkVisualizer = memo(function BlockchainNetworkVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Node class
    class Node {
      x: number
      y: number
      radius: number
      color: string
      connections: Node[]
      pulseOffset: number
      isBlock: boolean
      blockSize: number
      blockColor: string
      blockHash: string

      constructor(x: number, y: number, radius: number, color: string, isBlock = false) {
        this.x = x
        this.y = y
        this.radius = radius
        this.color = color
        this.connections = []
        this.pulseOffset = Math.random() * Math.PI * 2
        this.isBlock = isBlock
        this.blockSize = isBlock ? 24 : 0
        this.blockColor = "rgba(16, 185, 129, 0.6)"
        this.blockHash = isBlock ? this.generateHash() : ""
      }

      generateHash() {
        return Math.random().toString(36).substring(2, 6)
      }

      draw(ctx: CanvasRenderingContext2D, time: number) {
        // Draw node
        const pulseScale = 1 + 0.1 * Math.sin(time * 0.001 + this.pulseOffset)

        // Draw node glow
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.radius * 2 * pulseScale)
        gradient.addColorStop(0, this.color.replace("1)", "0.4)"))
        gradient.addColorStop(1, this.color.replace("1)", "0)"))

        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius * 2 * pulseScale, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()

        // Draw node core
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius * pulseScale, 0, Math.PI * 2)
        ctx.fillStyle = this.color
        ctx.fill()

        // Draw block if this is a block node
        if (this.isBlock) {
          // Draw block
          ctx.fillStyle = this.blockColor
          ctx.strokeStyle = "rgba(16, 185, 129, 0.8)"
          ctx.lineWidth = 1

          const blockX = this.x - this.blockSize / 2
          const blockY = this.y - this.blockSize / 2

          ctx.beginPath()
          ctx.roundRect(blockX, blockY, this.blockSize, this.blockSize, 4)
          ctx.fill()
          ctx.stroke()

          // Draw hash text
          ctx.fillStyle = "#ffffff"
          ctx.font = "8px monospace"
          ctx.textAlign = "center"
          ctx.fillText(this.blockHash, this.x, this.y + 3)
        }
      }

      drawConnections(ctx: CanvasRenderingContext2D, time: number) {
        this.connections.forEach((node) => {
          // Calculate line gradient
          const gradient = ctx.createLinearGradient(this.x, this.y, node.x, node.y)
          gradient.addColorStop(0, this.color.replace("1)", "0.5)"))
          gradient.addColorStop(1, node.color.replace("1)", "0.5)"))

          // Draw connection line
          ctx.beginPath()
          ctx.moveTo(this.x, this.y)
          ctx.lineTo(node.x, node.y)
          ctx.strokeStyle = gradient
          ctx.lineWidth = 1
          ctx.stroke()

          // Draw animated data packets
          const packetCount = 2
          for (let i = 0; i < packetCount; i++) {
            const offset = i / packetCount
            const t = (time * 0.0005 + offset) % 1

            const x = this.x + (node.x - this.x) * t
            const y = this.y + (node.y - this.y) * t

            const packetSize = 3

            // Draw glow
            const packetGradient = ctx.createRadialGradient(x, y, 0, x, y, packetSize * 2)
            packetGradient.addColorStop(0, "rgba(16, 185, 129, 0.8)")
            packetGradient.addColorStop(1, "rgba(16, 185, 129, 0)")

            ctx.beginPath()
            ctx.arc(x, y, packetSize * 2, 0, Math.PI * 2)
            ctx.fillStyle = packetGradient
            ctx.fill()

            // Draw packet
            ctx.beginPath()
            ctx.arc(x, y, packetSize, 0, Math.PI * 2)
            ctx.fillStyle = "rgba(16, 185, 129, 1)"
            ctx.fill()
          }
        })
      }
    }

    // Create nodes
    const nodes: Node[] = []
    const nodeCount = 12 // Reduced for better performance
    const centerX = canvas.width / 2
    const centerY = canvas.height / 2
    const radius = Math.min(canvas.width, canvas.height) * 0.35

    // Create blockchain nodes in a circular pattern
    for (let i = 0; i < nodeCount; i++) {
      const angle = (i / nodeCount) * Math.PI * 2
      const x = centerX + Math.cos(angle) * radius * (0.8 + Math.random() * 0.4)
      const y = centerY + Math.sin(angle) * radius * (0.8 + Math.random() * 0.4)

      // Every third node is a block
      const isBlock = i % 3 === 0

      const node = new Node(
        x,
        y,
        4 + Math.random() * 2,
        isBlock ? "rgba(16, 185, 129, 1)" : "rgba(16, 185, 129, 0.8)",
        isBlock,
      )

      nodes.push(node)
    }

    // Add a central node
    const centralNode = new Node(centerX, centerY, 6, "rgba(16, 185, 129, 1)", true)
    nodes.push(centralNode)

    // Connect nodes
    for (let i = 0; i < nodes.length - 1; i++) {
      // Connect to next node in circle
      nodes[i].connections.push(nodes[(i + 1) % (nodes.length - 1)])

      // Connect some nodes to central node
      if (i % 2 === 0 || nodes[i].isBlock) {
        nodes[i].connections.push(centralNode)
        centralNode.connections.push(nodes[i])
      }

      // Add some random connections for more network-like appearance
      if (Math.random() > 0.7) {
        const randomNodeIndex = Math.floor(Math.random() * (nodes.length - 1))
        if (randomNodeIndex !== i && !nodes[i].connections.includes(nodes[randomNodeIndex])) {
          nodes[i].connections.push(nodes[randomNodeIndex])
        }
      }
    }

    // Animation loop with FPS limiting
    let lastTime = 0
    const fps = 30 // Limit to 30 FPS for better performance
    const fpsInterval = 1000 / fps

    const animate = (time: number) => {
      const elapsed = time - lastTime

      if (elapsed > fpsInterval) {
        lastTime = time - (elapsed % fpsInterval)

        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw connections first (so they appear behind nodes)
        nodes.forEach((node) => node.drawConnections(ctx, time))

        // Then draw nodes
        nodes.forEach((node) => node.draw(ctx, time))
      }

      animationRef.current = requestAnimationFrame(animate)
    }

    animationRef.current = requestAnimationFrame(animate)

    // Throttled resize handler
    let resizeTimeout: NodeJS.Timeout
    const handleResize = () => {
      clearTimeout(resizeTimeout)
      resizeTimeout = setTimeout(() => {
        canvas.width = canvas.offsetWidth
        canvas.height = canvas.offsetHeight

        // Reposition nodes
        const centerX = canvas.width / 2
        const centerY = canvas.height / 2
        const radius = Math.min(canvas.width, canvas.height) * 0.35

        nodes.forEach((node, i) => {
          if (i < nodes.length - 1) {
            const angle = (i / (nodes.length - 1)) * Math.PI * 2
            node.x = centerX + Math.cos(angle) * radius * (0.8 + Math.random() * 0.4)
            node.y = centerY + Math.sin(angle) * radius * (0.8 + Math.random() * 0.4)
          } else {
            // Central node
            node.x = centerX
            node.y = centerY
          }
        })
      }, 200)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener("resize", handleResize)
      clearTimeout(resizeTimeout)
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
})
