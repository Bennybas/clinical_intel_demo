"use client"

import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

interface DonutChartProps {
  data: Array<{ value: number; name: string }>
  title?: string
  height?: string
  width?: string
  showDetailedTooltip?: boolean
  detailedData?: Array<{ country: string; count: number }>
}

export function DonutChart({ data, title, height = '300px', width = '100%', showDetailedTooltip = false, detailedData = [] }: DonutChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)
  const chartInstance = useRef<echarts.ECharts | null>(null)

  useEffect(() => {
    if (!chartRef.current) return

    // Initialize chart
    chartInstance.current = echarts.init(chartRef.current)

    const option: echarts.EChartsOption = {
      tooltip: {
        trigger: 'item',
        formatter: function(params: any) {
          // Check if this is the EXC-US segment and detailed tooltip is enabled
          if (showDetailedTooltip && params.name === 'EXC-US' && detailedData.length > 0) {
            // Create HTML for bar chart tooltip
            const sortedData = [...detailedData].sort((a, b) => b.count - a.count)
            const maxCount = Math.max(...detailedData.map(d => d.count))
            
            let html = `<div style="padding: 8px; font-family: Arial, sans-serif;">
              <div style="font-weight: bold; margin-bottom: 8px; color: #333;">Site Distribution (EXC-US)</div>`
            
            sortedData.forEach(item => {
              const barWidth = (item.count / maxCount) * 150 // Max bar width
              const percentage = ((item.count / detailedData.reduce((sum, d) => sum + d.count, 0)) * 100).toFixed(1)
              
              html += `<div style="display: flex; align-items: center; margin-bottom: 4px; font-size: 11px;">
                <div style="width: 60px; text-align: left; color: #666;">${item.country}</div>
                <div style="width: 150px; margin: 0 8px;">
                  <div style="background: linear-gradient(90deg, #9333EA, #a855f7); height: 12px; border-radius: 6px; width: ${barWidth}px;"></div>
                </div>
                <div style="width: 40px; text-align: right; color: #333; font-weight: bold;">${item.count}</div>
                <div style="width: 35px; text-align: right; color: #666;">(${percentage}%)</div>
              </div>`
            })
            
            html += `<div style="border-top: 1px solid #eee; margin-top: 8px; padding-top: 4px; font-weight: bold; color: #333;">
              <div style="display: flex; justify-content: space-between;">
                <span>Grand Total:</span>
                <span>${detailedData.reduce((sum, d) => sum + d.count, 0)}</span>
              </div>
            </div></div>`
            
            return html
          }
          
          // Default tooltip for other segments
          return `${params.seriesName}<br/>${params.name}: ${params.value} (${params.percent}%)`
        },
        backgroundColor: 'rgba(255, 255, 255, 0.95)',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        textStyle: {
          color: '#333'
        }
      },
      legend: {
        bottom: '-2%',
        left: 'center',
        textStyle: {
          fontSize: 10
        }
      },
      color: [
        '#9333EA', // Deep Purple (original)
        '#64748b', // Slate Gray (original)
        '#60a5fa', // Light Blue
        '#6ee7b7', // Mint Green
        '#fcd34d', // Soft Amber
        '#fca5a5', // Light Red
        '#a78bfa', // Lavender
        '#5eead4', // Light Teal
        '#f9a8d4', // Light Pink
        '#bef264', // Soft Lime
      ]
      
      ,
      
      series: [
        {
          name: title || 'Site Distribution',
          type: 'pie',
          radius: ['40%', '70%'],
          avoidLabelOverlap: false,
          itemStyle: {
            borderRadius: 10,
            borderColor: '#fff',
            borderWidth: 2
          },
          label: {
            show: true,
            position: 'center',
            formatter: () => {
              const total = data.reduce((sum, item) => sum + item.value, 0)
              return `{total|${total}}\n{label|Total}`
            },
            rich: {
              total: {
                fontSize: 24,
                fontWeight: 'bold',
                color: '#333'
              },
              label: {
                fontSize: 10,
                color: '#666'
              }
            }
          },
          emphasis: {
            label: {
              show: true,
              fontSize: 20,
              fontWeight: 'bold'
            }
          },
          labelLine: {
            show: false
          },
          data: data
        }
      ]
    }

    chartInstance.current.setOption(option)

    // Handle resize
    const handleResize = () => {
      chartInstance.current?.resize()
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      chartInstance.current?.dispose()
    }
      }, [data, showDetailedTooltip, detailedData])

  return (
    <div 
      ref={chartRef} 
      style={{ 
        height, 
        width,
        minHeight: '200px'
      }} 
    />
  )
} 