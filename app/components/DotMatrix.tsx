'use client'

import { useEffect, useRef } from 'react'
import { useMotionPreference } from './MotionContext'

type Mode = 'automate' | 'embed' | 'build'

export default function DotMatrix({ mode }: { mode: Mode }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { motionEnabled } = useMotionPreference()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frameId = 0
    let t = 0

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const width = 460
    const height = 220
    canvas.width = width * dpr
    canvas.height = height * dpr
    ctx.scale(dpr, dpr)

    const cols = 28
    const rows = 13
    const spacingX = width / (cols + 1)
    const spacingY = height / (rows + 1)

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = spacingX * (c + 1)
          const y = spacingY * (r + 1)

          let intensity = 0.2
          let radius = 1.6
          let isAccent = false

          if (mode === 'automate') {
            const wave = Math.sin(c * 0.35 - t * 2.2 + r * 0.25)
            intensity = 0.25 + (wave + 1) * 0.35
            radius = 1.4 + (wave + 1) * 0.9
            isAccent = wave > 0.72
          } else if (mode === 'embed') {
            const dx = c - cols / 2
            const dy = r - rows / 2
            const dist = Math.sqrt(dx * dx + dy * dy)
            const pulse = Math.sin(dist * 0.8 - t * 3.0)
            intensity = 0.2 + (pulse + 1) * 0.38
            radius = 1.3 + (pulse + 1) * 1.0
            isAccent = pulse > 0.68
          } else {
            const grid = Math.cos(c * 0.5 + t * 1.8) * Math.sin(r * 0.5 - t * 1.4)
            intensity = 0.25 + (grid + 1) * 0.35
            radius = 1.4 + (grid + 1) * 0.85
            isAccent = grid > 0.58
          }

          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fillStyle = isAccent
            ? `rgba(224, 122, 61, ${Math.min(intensity + 0.2, 0.95)})`
            : `rgba(243, 239, 231, ${intensity})`
          ctx.fill()
        }
      }

      if (motionEnabled) {
        t += 0.025
        frameId = requestAnimationFrame(render)
      }
    }

    render()

    return () => {
      if (frameId) cancelAnimationFrame(frameId)
    }
  }, [mode, motionEnabled])

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-[180px] sm:h-[210px] block"
      aria-hidden="true"
    />
  )
}
