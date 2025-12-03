"use client"

import { useEffect, useRef } from "react"

interface SquaresProps {
  speed?: number
  squareSize?: number
  direction?: "up" | "down" | "left" | "right" | "diagonal"
  borderColor?: string
  hoverFillColor?: string
  className?: string
}

export default function Squares({
  speed = 0.5,
  squareSize = 40,
  direction = "diagonal",
  borderColor = "#fff",
  hoverFillColor = "#222",
  className = "",
}: SquaresProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let offset = 0

    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.strokeStyle = borderColor
      ctx.lineWidth = 1

      const cols = Math.ceil(canvas.width / squareSize) + 2
      const rows = Math.ceil(canvas.height / squareSize) + 2

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * squareSize - offset
          const y = j * squareSize - offset
          ctx.strokeRect(x, y, squareSize, squareSize)
        }
      }

      offset += speed
      if (offset >= squareSize) {
        offset = 0
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationFrameId)
    }
  }, [speed, squareSize, borderColor, direction])

  return <canvas ref={canvasRef} className={`w-full h-full ${className}`} style={{ opacity: 0.1 }} />
}
