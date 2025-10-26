"use client"

import { useEffect, useRef, memo } from "react"
import { motion } from "framer-motion"

export const NeuralNetworkVisualizer = memo(function NeuralNetworkVisualizer() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const neuronsRef = useRef<any[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    canvas.width = canvas.offsetWidth
    canvas.height = canvas.offsetHeight

    // Neuron class
    class Neuron {
      x: number
      y: number
      radius: number
      color: string
      connections: Neuron[]
      activation: number
      animationOffset: number

      constructor(x: number, y: number, radius: number, color: string) {
        this.x = x
        this.y = y
        this.radius = radius
        this.color = color
        this.connections = []
        this.activation = 0
        this.animationOffset = Math.random() * Math.PI * 2
      }

      draw(ctx: CanvasRenderingContext2D, time: number) {
        // Animate activation
        this.activation = (Math.sin(time * 0.001 + this.animationOffset) + 1) / 2

        // Draw neuron
        ctx.beginPath()
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2)
        ctx.fillStyle = this.color.replace("1)", `${0.3 + this.activation * 0.7})`)
        ctx.fill()

        // Draw connections
        this.connections.forEach((neuron) => {
          const gradient = ctx.createLinearGradient(this.x, this.y, neuron.x, neuron.y)
          gradient.addColorStop(0, this.color.replace("1)", `${this.activation * 0.8})`))
          gradient.addColorStop(1, neuron.color.replace("1)", `${neuron.activation * 0.8})`))

          ctx.beginPath()
          ctx.moveTo(this.x, this.y)
          ctx.lineTo(neuron.x, neuron.y)
          ctx.strokeStyle = gradient
          ctx.lineWidth = 1
          ctx.stroke()

          // Only draw data flow for some connections to improve performance
          if (Math.random() > 0.7) {
            const flowPosition = (time * 0.0005) % 1
            const flowX = this.x + (neuron.x - this.x) * flowPosition
            const flowY = this.y + (neuron.y - this.y) * flowPosition

            ctx.beginPath()
            ctx.arc(flowX, flowY, 2, 0, Math.PI * 2)
            ctx.fillStyle = "#ffffff"
            ctx.fill()
          }
        })
      }
    }

    // Create neurons - reduced number of neurons for better performance
    const neurons: Neuron[] = []
    // Simplified network with fewer layers and neurons
    const layers = [3, 4, 5, 4, 3]
    const neuronColors = [
      "rgba(59, 130, 246, 1)",
      "rgba(59, 130, 246, 1)",
      "rgba(59, 130, 246, 1)",
      "rgba(59, 130, 246, 1)",
      "rgba(59, 130, 246, 1)",
    ]

    // Create neurons in layers
    for (let l = 0; l < layers.length; l++) {
      const layerSize = layers[l]
      const layerX = (canvas.width / (layers.length + 1)) * (l + 1)

      for (let n = 0; n < layerSize; n++) {
        const layerHeight = layerSize * 40
        const layerY = (canvas.height - layerHeight) / 2 + n * 40 + 20
        const neuron = new Neuron(layerX, layerY, 8, neuronColors[l])
        neurons.push(neuron)

        // Connect to previous layer
        if (l > 0) {
          const prevLayerStart = layers.slice(0, l - 1).reduce((sum, size) => sum + size, 0)
          const prevLayerSize = layers[l - 1]

          for (let p = 0; p < prevLayerSize; p++) {
            const prevNeuron = neurons[prevLayerStart + p]
            prevNeuron.connections.push(neuron)
          }
        }
      }
    }

    neuronsRef.current = neurons

    // Animation loop with FPS limiting
    let lastTime = 0
    const fps = 30 // Limit to 30 FPS for better performance
    const fpsInterval = 1000 / fps

    const animate = (time: number) => {
      const elapsed = time - lastTime

      if (elapsed > fpsInterval) {
        lastTime = time - (elapsed % fpsInterval)

        ctx.clearRect(0, 0, canvas.width, canvas.height)

        // Draw neurons
        neuronsRef.current.forEach((neuron) => neuron.draw(ctx, time))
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

        // Reposition neurons
        let neuronIndex = 0
        for (let l = 0; l < layers.length; l++) {
          const layerSize = layers[l]
          const layerX = (canvas.width / (layers.length + 1)) * (l + 1)

          for (let n = 0; n < layerSize; n++) {
            const layerHeight = layerSize * 40
            const layerY = (canvas.height - layerHeight) / 2 + n * 40 + 20
            neuronsRef.current[neuronIndex].x = layerX
            neuronsRef.current[neuronIndex].y = layerY
            neuronIndex++
          }
        }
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
      className="w-full h-full bg-gradient-to-br from-blue-900/20 to-blue-900/40"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    />
  )
})
