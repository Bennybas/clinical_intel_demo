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
import { Badge } from "@/components/ui/badge"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

// Define types for better TypeScript support
type TrialId = "recharge1" | "recharge2" | "actfirst"

interface EnrollmentDataPoint {
  month: string
  actual: number | null
  projected: number
}

interface ProjectionInfo {
  message: string
  methodology: string
  status: "on-track" | "ahead" | "behind"
  completionDate: string
  enrollmentRate: string
  activeSites: number
  totalSites: number
}

// Define trial-specific enrollment data
const trialEnrollmentData: Record<TrialId, EnrollmentDataPoint[]> = {
  recharge1: [
    // First 6 months (as is)
    { month: "Feb '25", actual: 0, projected: 8 },
    { month: "Mar '25", actual: 0, projected: 20 },
    { month: "Apr '25", actual: null, projected: 30 },
    { month: "May '25", actual: null, projected: 47 },
    { month: "Jun '25", actual: null, projected: 60 },
    { month: "Jul '25", actual: null, projected: 75 },

    // S-curve (logistic-like) for in-between months
    // S-curve parameters: L = 555, k = 0.35, x0 = 12 (centered at Feb '26)
    { month: "Aug '25", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (7 - 12)))) },  // ~62
    { month: "Sep '25", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (8 - 12)))) },  // ~86
    { month: "Oct '25", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (9 - 12)))) },  // ~119
    { month: "Nov '25", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (10 - 12)))) }, // ~165
    { month: "Dec '25", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (11 - 12)))) }, // ~226
    { month: "Jan '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (12 - 12)))) }, // ~278
    { month: "Feb '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (13 - 12)))) }, // ~329
    { month: "Mar '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (14 - 12)))) }, // ~377
    { month: "Apr '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (15 - 12)))) }, // ~419

    // Last 6 months: S-curve tail
    { month: "May '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (16 - 12)))) }, // ~454
    { month: "Jun '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (17 - 12)))) }, // ~482
    { month: "Jul '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (18 - 12)))) }, // ~504
    { month: "Aug '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (19 - 12)))) }, // ~520
    { month: "Sep '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (20 - 12)))) }, // ~532
    { month: "Oct '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (21 - 12)))) }, // ~540
    { month: "Nov '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (22 - 12)))) }, // ~545
    { month: "Dec '26", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (23 - 12)))) }, // ~548
    { month: "Jan '27", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (24 - 12)))) }, // ~551
    { month: "Feb '27", actual: null, projected: Math.round(555 / (1 + Math.exp(-0.35 * (25 - 12)))) }, // ~553
    { month: "Mar '27", actual: null, projected: 555 },
  ],
  
  recharge2: [
    { month: "Jun '24", actual: 0, projected: 0 },
    { month: "Jul '24", actual: 10, projected: 8 },
    { month: "Aug '24", actual: 22, projected: 20 },
    { month: "Sep '24", actual: 30, projected: 35 },
    { month: "Oct '24", actual: null, projected: 55 },
    { month: "Nov '24", actual: null, projected: 80 },
    { month: "Dec '24", actual: null, projected: 110 },
    { month: "Jan '25", actual: null, projected: 140 },
    { month: "Feb '25", actual: null, projected: 170 },
    { month: "Mar '25", actual: null, projected: 200 },
    { month: "Apr '25", actual: null, projected: 240 },
    { month: "May '25", actual: null, projected: 280 },
    { month: "Jun '25", actual: null, projected: 320 },
    { month: "Jul '25", actual: null, projected: 360 },
    { month: "Aug '25", actual: null, projected: 400 },
    { month: "Sep '25", actual: null, projected: 440 },
    { month: "Oct '25", actual: null, projected: 480 },
    { month: "Nov '25", actual: null, projected: 520 },
    { month: "Dec '25", actual: null, projected: 560 },
    { month: "Jan '26", actual: null, projected: 600 },
  ],
  actfirst: [
    { month: "Jul '24", actual: 0, projected: 0 },
    { month: "Aug '24", actual: 5, projected: 5 },
    { month: "Sep '24", actual: 12, projected: 15 },
    { month: "Oct '24", actual: null, projected: 25 },
    { month: "Nov '24", actual: null, projected: 40 },
    { month: "Dec '24", actual: null, projected: 55 },
    { month: "Jan '25", actual: null, projected: 70 },
    { month: "Feb '25", actual: null, projected: 85 },
    { month: "Mar '25", actual: null, projected: 100 },
    { month: "Apr '25", actual: null, projected: 120 },
    { month: "May '25", actual: null, projected: 140 },
    { month: "Jun '25", actual: null, projected: 160 },
    { month: "Jul '25", actual: null, projected: 180 },
    { month: "Aug '25", actual: null, projected: 200 },
    { month: "Sep '25", actual: null, projected: 230 },
    { month: "Oct '25", actual: null, projected: 260 },
    { month: "Nov '25", actual: null, projected: 290 },
    { month: "Dec '25", actual: null, projected: 320 },
    { month: "Jun '26", actual: null, projected: 360 },
    { month: "Dec '26", actual: null, projected: 400 },
  ],
}

// Define trial-specific projection messages and methodologies
const trialProjectionInfo: Record<TrialId, ProjectionInfo> = {
  recharge1: {
    message: "Projected completion: Dec 2025",
    methodology: "Based on current enrollment rate of 0.8 patients/site/month across 15 active sites",
    status: "on-track",
    completionDate: "Dec 2025",
    enrollmentRate: "0.8 patients/site/month",
    activeSites: 15,
    totalSites: 20,
  },
  recharge2: {
    message: "Projected completion: Jan 2026",
    methodology: "Projection based on current enrollment rate (1.5 patients/site/month) across 25 active sites, with additional 8 sites to be activated by Dec 2024",
    status: "ahead",
    completionDate: "Jan 2026",
    enrollmentRate: "1.5 patients/site/month",
    activeSites: 25,
    totalSites: 33,
  },
  actfirst: {
    message: "Projected completion: Dec 2026",
    methodology: "Projection based on current enrollment rate (0.8 patients/site/month) across 20 active sites, with additional 15 sites to be activated by Mar 2025. PSMA-PET screening is rate-limiting factor.",
    status: "behind",
    completionDate: "Dec 2026",
    enrollmentRate: "0.8 patients/site/month",
    activeSites: 20,
    totalSites: 35,
  },
}

interface CustomTooltipProps {
  active?: boolean
  payload?: Array<{
    value: number
    name: string
    color: string
    dataKey: string
  }>
  label?: string
}

export function EnrollmentProjection() {
  const { selectedTrial } = useTrialContext()
  const data = trialEnrollmentData[selectedTrial.id as TrialId]
  const projectionInfo = trialProjectionInfo[selectedTrial.id as TrialId]

  // Calculate key metrics
  const lastActualData = data.findLast((item) => item.actual !== null)
  const currentActual = lastActualData?.actual || 0
  const currentProjected = lastActualData?.projected || 0
  const variance = currentActual - currentProjected
  const variancePercentage = currentProjected > 0 ? (variance / currentProjected) * 100 : 0

  // Custom tooltip component
  const CustomTooltip = ({ active, payload, label }: CustomTooltipProps) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border p-4 rounded-lg shadow-lg backdrop-blur-sm">
          <p className="font-semibold text-sm mb-2 text-foreground">{label}</p>
          <div className="space-y-2">
            {payload.map((entry, index) => {
              if (entry.value === null || entry.value === undefined) return null
              
              const isActual = entry.dataKey === "actual"
              const isProjected = entry.dataKey === "projected"
              
              return (
                <div key={`item-${index}`} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: entry.color }}
                    />
                    <span className="text-sm font-medium text-muted-foreground">
                      {entry.name}:
                    </span>
                  </div>
                  <span className="text-sm font-semibold text-foreground">
                    {entry.value.toLocaleString()} patients
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )
    }
    return null
  }

  // Find the last month with actual data
  const currentMonth = data.findLast((item) => item.actual !== null)?.month || data[0].month

  // Get status icon and color
  const getStatusIcon = () => {
    switch (projectionInfo.status) {
      case "ahead":
        return <TrendingUp className="w-4 h-4 text-green-600" />
      case "behind":
        return <TrendingDown className="w-4 h-4 text-red-600" />
      default:
        return <Minus className="w-4 h-4 text-yellow-600" />
    }
  }

  const getStatusColor = () => {
    switch (projectionInfo.status) {
      case "ahead":
        return "bg-green-100 text-green-800 border-green-200"
      case "behind":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
    }
  }

  return (
    <Card 
    tooltipContent={{
      description: `Current vs. projected enrollment trajectory`
    }}
    className="overflow-hidden">
      <CardHeader className="">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle >
              Enrollment Projection
              {/* <span className="text-red-600 ml-1">*</span> */}
            </CardTitle>
            <CardDescription className="text-sm text-muted-foreground">

            </CardDescription>
          </div>
          {/* <Badge variant="outline" className={`${getStatusColor()} flex items-center gap-1`}>
            {getStatusIcon()}
            {projectionInfo.status === "ahead" ? "Ahead" : 
             projectionInfo.status === "behind" ? "Behind" : "On Track"}
          </Badge> */}
        </div>
      </CardHeader>
      <CardContent>
        <div className="h-[280px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 10, right: 30, left: 20, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip content={<CustomTooltip />} />
              <Legend />

              {/* Projected line */}
              <Line
                type="monotone"
                dataKey="projected"
                name="Projected"
                stroke="#8b5cf6"
                strokeWidth={2}
                dot={{ r: 3 }}
                connectNulls
              />

              {/* Actual line */}
              <Line
                type="monotone"
                dataKey="actual"
                name="Actual"
                stroke="#118f39"
                strokeWidth={2}
                dot={{ r: 3 }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

       

        {/* Projection info */}
        {/* <div className="mt-4 p-3 bg-muted/50 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-semibold text-foreground">
              {projectionInfo.message}
            </span>
            <span className="text-xs text-muted-foreground">
              Rate: {projectionInfo.enrollmentRate}
            </span>
          </div>
        </div> */}
      </CardContent>
    </Card>
  )
}
