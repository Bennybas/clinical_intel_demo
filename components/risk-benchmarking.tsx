"use client"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import { useTrialContext } from "./trial-selector"
import { useState } from "react"

// Define types for better type safety
interface RiskData {
  category: string
  yourRisk: number
  industryAvg: number
  topPerformers: number
}

// Define trial-specific risk benchmarking data
const riskBenchmarkData: Record<string, RiskData[]> = {
  recharge1: [
    {
      category: "Enrollment",
      yourRisk: 42,
      industryAvg: 47,
      topPerformers: 30,
    },
    {
      category: "Protocol",
      yourRisk: 33,
      industryAvg: 45,
      topPerformers: 27,
    },
    {
      category: "Site",
      yourRisk: 46,
      industryAvg: 45,
      topPerformers: 32,
    },
    {
      category: "Operational",
      yourRisk: 37,
      industryAvg: 39,
      topPerformers: 28,
    },
  ],
  recharge2: [
    {
      category: "Enrollment",
      yourRisk: 52,
      industryAvg: 50,
      topPerformers: 30,
    },
    {
      category: "Protocol",
      yourRisk: 30,
      industryAvg: 45,
      topPerformers: 25,
    },
    {
      category: "Site",
      yourRisk: 45,
      industryAvg: 48,
      topPerformers: 35,
    },
    {
      category: "Operational",
      yourRisk: 35,
      industryAvg: 40,
      topPerformers: 28,
    },
  ],
  actfirst: [
    {
      category: "Enrollment",
      yourRisk: 58,
      industryAvg: 52,
      topPerformers: 35,
    },
    {
      category: "Protocol",
      yourRisk: 55,
      industryAvg: 50,
      topPerformers: 30,
    },
    {
      category: "Site",
      yourRisk: 50,
      industryAvg: 48,
      topPerformers: 32,
    },
    {
      category: "Operational",
      yourRisk: 48,
      industryAvg: 45,
      topPerformers: 30,
    },
  ],
}

export function RiskBenchmarking() {
  const { selectedTrial } = useTrialContext()
  const data = riskBenchmarkData[selectedTrial.id] || []

  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null)
  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 })

  const tooltips: Record<string, string> = {
    Enrollment: "Enrollment pace ~22.2/month (vs. 23.3 benchmark); slightly below median",
    Protocol: "68-week duration + multiple arms; less complex than BE HEARD",
    Site: "32% of sites with HS experience; delays in site activation present",
    Operational: "Moderate visit adherence (88%) and dosing compliance (94%)",
  }

  return (
    <Card
      tooltipContent={{
        description: `Your risk profile compared to industry standards`,
      }}
    >
      <CardHeader>
        <CardTitle >Risk Benchmarking</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full p-6 relative" onMouseLeave={() => setHoveredCategory(null)}>
          {/* Custom tooltip that renders outside the SVG */}
          {hoveredCategory && (
            <div
              className="absolute z-[9999] bg-white border border-gray-200 rounded-lg shadow-lg p-3 text-sm text-gray-700 max-w-[250px] pointer-events-none"
              style={{
                left: tooltipPosition.x,
                top: tooltipPosition.y,
                transform: "translate(-50%, -100%)",
                marginTop: "-10px",
              }}
            >
              {tooltips[hoveredCategory]}
            </div>
          )}

          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" opacity={0.5} />
              <XAxis
                dataKey="category"
                interval={0}
                tick={({ x, y, payload, index }) => {
                  const label = payload.value
                  const hasTooltip = tooltips[label]

                  return (
                    <g>
                      <text
                        x={x}
                        y={y}
                        textAnchor="middle"
                        fill="#334155"
                        fontSize={13}
                        fontWeight={600}
                        style={{ cursor: hasTooltip ? "pointer" : "default" }}
                        onMouseEnter={(e) => {
                          if (hasTooltip) {
                            const rect = e.currentTarget.getBoundingClientRect()
                            const containerRect = e.currentTarget.closest(".recharts-wrapper")?.getBoundingClientRect()
                            if (containerRect) {
                              setTooltipPosition({
                                x: rect.left - containerRect.left + rect.width / 2,
                                y: rect.top - containerRect.top,
                              })
                              setHoveredCategory(label)
                            }
                          }
                        }}
                        onMouseLeave={() => {
                          setHoveredCategory(null)
                        }}
                      >
                        {label}
                      </text>
                    </g>
                  )
                }}
                axisLine={{ stroke: "#e2e8f0" }}
                tickLine={{ stroke: "#e2e8f0" }}
                height={24}
                tickMargin={18}
              />
              <YAxis
                tick={{ fill: "#64748b", fontSize: 12 }}
                axisLine={{ stroke: "#e2e8f0" }}
                tickLine={{ stroke: "#e2e8f0" }}
                label={{
                  value: "Risk Score",
                  angle: -90,
                  position: "insideLeft",
                  style: { fill: "#64748b", fontSize: 12, fontWeight: 500 },
                }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  padding: "12px",
                }}
                formatter={(value: any, name: any) => [`${value} risk score`, name]}
                labelStyle={{
                  fontWeight: "600",
                  color: "#1f2937",
                  marginBottom: "8px",
                }}
                itemStyle={{
                  color: "#64748b",
                  fontSize: "14px",
                }}
              />
              <Legend
                verticalAlign="top"
                height={36}
                wrapperStyle={{
                  fontSize: "12px",
                  fontWeight: "500",
                  paddingBottom: "10px",
                }}
              />
              <Bar
                dataKey="yourRisk"
                name={selectedTrial.name}
                fill="rgba(147, 51, 234, 0.8)"
                radius={[4, 4, 0, 0]}
                animationDuration={1000}
              />
              <Bar
                dataKey="industryAvg"
                name="Industry Avg"
                fill="rgba(100, 116, 139, 0.8)"
                radius={[4, 4, 0, 0]}
                animationDuration={1000}
              />
              <Bar
                dataKey="topPerformers"
                name="Top Performers"
                fill="rgba(34, 197, 94, 0.8)"
                radius={[4, 4, 0, 0]}
                animationDuration={1000}
              />
              <ReferenceLine y={0} stroke="#e2e8f0" />
            </BarChart>
          </ResponsiveContainer>
        </div>

       
          <div className="text-center text-xs text-muted-foreground">Risk Score by Category (Lower is Better)</div>
        
      </CardContent>
    </Card>
  )
}
