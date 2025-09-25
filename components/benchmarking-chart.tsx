"use client"

import { useEffect, useRef, useState } from "react"
import { Card } from "@/components/ui/card"

export function BenchmarkingChart() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  // Function to handle drawing the chart
  const drawChart = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    // Set canvas dimensions
    const dpr = window.devicePixelRatio || 1
    const rect = canvas.getBoundingClientRect()
    canvas.width = rect.width * dpr
    canvas.height = rect.height * dpr
    ctx.scale(dpr, dpr)

    // Clear previous rendering
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Draw radar chart
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const radius = Math.min(centerX, centerY) - 40

    // Draw circles
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath()
      ctx.arc(centerX, centerY, radius * (i / 4), 0, 2 * Math.PI)
      ctx.strokeStyle = "rgba(148, 163, 184, 0.2)"
      ctx.stroke()
    }

    // Draw axes
    const metrics = [
      "Time to Completion",
      "Protocol Complexity",
      "Enrollment Rate",
      "Success Rate",
      "Cost Efficiency",
      "Data Quality",
    ]

    const angles = metrics.map((_, i) => (Math.PI * 2 * i) / metrics.length)

    angles.forEach((angle, i) => {
      const x = centerX + radius * Math.cos(angle)
      const y = centerY + radius * Math.sin(angle)

      ctx.beginPath()
      ctx.moveTo(centerX, centerY)
      ctx.lineTo(x, y)
      ctx.strokeStyle = "rgba(148, 163, 184, 0.3)"
      ctx.stroke()

      // Draw labels
      const labelX = centerX + (radius + 20) * Math.cos(angle)
      const labelY = centerY + (radius + 20) * Math.sin(angle)

      ctx.fillStyle = "rgba(100, 116, 139, 0.8)"
      ctx.font = "12px Inter, sans-serif"
      ctx.textAlign = "center"
      ctx.textBaseline = "middle"
      ctx.fillText(metrics[i], labelX, labelY)
    })

    // Draw data - Your trial
    const yourData = [0.8, 0.6, 0.7, 0.5, 0.9, 0.7]
    drawDataset(ctx, centerX, centerY, radius, angles, yourData, "rgba(147, 51, 234, 0.7)", "rgba(147, 51, 234, 0.2)")

    // Draw data - Similar trials average
    const industryData = [0.7, 0.5, 0.6, 0.6, 0.7, 0.6]
    drawDataset(
      ctx,
      centerX,
      centerY,
      radius,
      angles,
      industryData,
      "rgba(100, 116, 139, 0.7)",
      "rgba(100, 116, 139, 0.2)",
    )

    // Draw data - Top performers
    const topData = [0.9, 0.7, 0.8, 0.8, 0.8, 0.9]
    drawDataset(ctx, centerX, centerY, radius, angles, topData, "rgba(34, 197, 94, 0.7)", "rgba(34, 197, 94, 0.2)")

    // Function to draw a dataset
    function drawDataset(
      ctx: CanvasRenderingContext2D,
      centerX: number,
      centerY: number,
      radius: number,
      angles: number[],
      data: number[],
      strokeColor: string,
      fillColor: string,
    ) {
      ctx.beginPath()
      data.forEach((value, i) => {
        const x = centerX + radius * value * Math.cos(angles[i])
        const y = centerY + radius * value * Math.sin(angles[i])

        if (i === 0) {
          ctx.moveTo(x, y)
        } else {
          ctx.lineTo(x, y)
        }
      })
      ctx.closePath()
      ctx.strokeStyle = strokeColor
      ctx.stroke()
      ctx.fillStyle = fillColor
      ctx.fill()
    }

    // Draw legend
    const legendY = canvas.height / dpr - 30

    // Your trial
    ctx.fillStyle = "rgba(147, 51, 234, 0.7)"
    ctx.fillRect(centerX - 160, legendY, 12, 12)
    ctx.fillStyle = "rgba(100, 116, 139, 0.8)"
    ctx.fillText("Your Trial", centerX - 140, legendY + 6)

    // Similar trials average
    ctx.fillStyle = "rgba(100, 116, 139, 0.7)"
    ctx.fillRect(centerX - 60, legendY, 12, 12)
    ctx.fillStyle = "rgba(100, 116, 139, 0.8)"
    ctx.fillText("Similar Trials", centerX - 40, legendY + 6)

    // Top performers
    ctx.fillStyle = "rgba(34, 197, 94, 0.7)"
    ctx.fillRect(centerX + 60, legendY, 12, 12)
    ctx.fillStyle = "rgba(100, 116, 139, 0.8)"
    ctx.fillText("Top Performers", centerX + 80, legendY + 6)
  }

  // Handle resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const { width, height } = canvasRef.current.getBoundingClientRect()
        setDimensions({ width, height })
      }
    }

    // Initial sizing
    handleResize()

    // Add resize listener
    window.addEventListener("resize", handleResize)

    // Clean up
    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Draw chart when dimensions change
  useEffect(() => {
    if (dimensions.width > 0 && dimensions.height > 0) {
      drawChart()
    }
  }, [dimensions])

  return (
    <Card className="p-4">
      <canvas
        ref={canvasRef}
        className="w-full h-[400px]"
        aria-label="Benchmarking radar chart comparing your trial with similar trials and top performers"
        role="img"
      ></canvas>
    </Card>
  )
}
