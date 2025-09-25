"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts"
import { useTrialContext } from "./trial-selector"

// Define trial-specific risk trend data
const riskTrendData = {
  recharge1: [
    { month: "May", yourRisk: 55, industryAvg: 50, topPerformers: 35 },
    { month: "Jun", yourRisk: 52, industryAvg: 50, topPerformers: 34 },
    { month: "Jul", yourRisk: 48, industryAvg: 49, topPerformers: 33 },
    { month: "Aug", yourRisk: 45, industryAvg: 48, topPerformers: 32 },
    { month: "Sep", yourRisk: 42, industryAvg: 48, topPerformers: 31 },
  ],
  recharge2: [
    { month: "Jun", yourRisk: 58, industryAvg: 50, topPerformers: 35 },
    { month: "Jul", yourRisk: 55, industryAvg: 49, topPerformers: 34 },
    { month: "Aug", yourRisk: 50, industryAvg: 48, topPerformers: 33 },
    { month: "Sep", yourRisk: 48, industryAvg: 48, topPerformers: 32 },
  ],
  actfirst: [
    { month: "Jul", yourRisk: 60, industryAvg: 52, topPerformers: 38 },
    { month: "Aug", yourRisk: 58, industryAvg: 51, topPerformers: 37 },
    { month: "Sep", yourRisk: 55, industryAvg: 50, topPerformers: 36 },
  ],
}

export function RiskTrends() {
  const { selectedTrial } = useTrialContext()
  const data = riskTrendData[selectedTrial.id]

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border p-3 rounded-md shadow-md">
          <p className="font-medium text-sm">{label}</p>
          <div className="mt-2 space-y-1">
            {payload.map((entry, index) => (
              <p key={`item-${index}`} className="text-xs" style={{ color: entry.color }}>
                {`${entry.name}: ${entry.value} risk score`}
              </p>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-2">Lower is better</p>
        </div>
      )
    }
    return null
  }

  return (
    <Card
    tooltipContent={
      {
        description:`Historical risk profile compared to benchmarks`
      }
    }
    >
      <CardHeader>
        <CardTitle>Risk Trends</CardTitle>
        
      </CardHeader>
      <CardContent>
        <div className="h-[300px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.3} />
              <XAxis
                dataKey="month"
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={{ stroke: "var(--border)" }}
              />
              <YAxis
                tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                axisLine={{ stroke: "var(--border)" }}
                domain={[20, 70]}
                label={{
                  value: "Risk Score",
                  angle: -90,
                  position: "insideLeft",
                  style: { fill: "var(--muted-foreground)", fontSize: 12 },
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend verticalAlign="top" height={36} wrapperStyle={{ fontSize: "12px" }} />

              <Line
                type="monotone"
                dataKey="yourRisk"
                name={selectedTrial.name}
                stroke="rgba(147, 51, 234, 0.8)"
                strokeWidth={2}
                dot={{ r: 4, strokeWidth: 2, fill: "white" }}
                activeDot={{ r: 6, stroke: "rgba(147, 51, 234, 0.8)", strokeWidth: 2 }}
                animationDuration={1000}
              />

              <Line
                type="monotone"
                dataKey="industryAvg"
                name="Industry Avg"
                stroke="rgba(100, 116, 139, 0.7)"
                strokeWidth={2}
                dot={{ r: 3, strokeWidth: 2, fill: "white" }}
                activeDot={{ r: 5 }}
                animationDuration={1000}
              />

              <Line
                type="monotone"
                dataKey="topPerformers"
                name="Top Performers"
                stroke="rgba(34, 197, 94, 0.7)"
                strokeWidth={2}
                dot={{ r: 3, strokeWidth: 2, fill: "white" }}
                activeDot={{ r: 5 }}
                animationDuration={1000}
              />

              <ReferenceLine
                y={45}
                stroke="rgba(147, 51, 234, 0.5)"
                strokeDasharray="3 3"
                label={{
                  value: "Target",
                  position: "right",
                  fill: "rgba(147, 51, 234, 0.8)",
                  fontSize: 12,
                }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-2 text-center text-xs text-muted-foreground">Risk Score Trend (Lower is Better)</div>
      </CardContent>
    </Card>
  )
}
