'use client'
import React, { useRef, useEffect } from 'react'

export const MatrixShader = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId: number
    
    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX
      mouse.current.y = e.clientY
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    resize()

    const grid = 40
    let time = 0

    const draw = () => {
      time += 0.05
      ctx.fillStyle = '#000'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)'
      ctx.lineWidth = 1

      // Draw Grid
      for (let x = 0; x < canvas.width; x += grid) {
        for (let y = 0; y < canvas.height; y += grid) {
          const dx = x - mouse.current.x
          const dy = y - mouse.current.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          const offset = Math.sin(time + dist * 0.01) * 10

          if (dist < 300) {
             ctx.strokeStyle = `rgba(255, 255, 255, ${0.4 - dist/1000})`
             ctx.beginPath()
             ctx.rect(x + offset, y + offset, grid - 2, grid - 2)
             ctx.stroke()
          } else {
             ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)'
             ctx.beginPath()
             ctx.moveTo(x, y)
             ctx.lineTo(x + grid, y)
             ctx.stroke()
          }
        }
      }

      // Random Glitch Lines
      if (Math.random() > 0.95) {
        ctx.strokeStyle = '#fff'
        ctx.lineWidth = 2
        const ry = Math.random() * canvas.height
        ctx.beginPath()
        ctx.moveTo(0, ry)
        ctx.lineTo(canvas.width, ry)
        ctx.stroke()
      }

      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed top-0 left-0 w-full h-full pointer-events-none z-[-1]"
    />
  )
}
