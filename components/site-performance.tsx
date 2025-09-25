"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { useTrialContext } from "./trial-selector"
import sitePerformanceData from "./data/site_performance.json"
import siteCountData from "./data/site_count.json"
import { useState } from "react"
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

// Define types for better type safety
interface SiteData {
  id?: string
  site_name: string
  location: string
  status: string
  competing_trails: string
  enrollmentRate: number
  patientsEnrolled: number
  targetPatients: number
  pi_name?: string
}

interface JsonSiteData {
  nct_id: string
  phase: string
  site_status: string
  role: string
  pi_name: string
  site_name: string
  city: string
  state: string
  zip: string | number
  country: string
  site_lkup_dp: string
  "RECHARGE site": string
  competing_trails?: string
}

interface SiteCountData {
  no_of_days: number
  site_count: number
  nct_id: string
}

interface BenchmarkData {
  benchmark: string
  methodology: string
}

// Transform JSON data to match our component's expected format
const transformSiteData = (jsonData: JsonSiteData[]): SiteData[] => {
  return jsonData.map((site, index) => ({
    id: `site-${index}`,
    site_name: site.site_name,
    location: `${site.city}, ${site.state}, ${site.zip}, ${site.country}`,
    status: site.site_status,
    enrollmentRate: 0, // Will be displayed as "-"
    patientsEnrolled: 0, // Will be displayed as "-"
    targetPatients: 0, // Will be displayed as "-"
    pi_name: site.pi_name || "N/A",
    competing_trails: site.competing_trails || "NO"
  }))
}

// Transform site count data for chart - get all data for all trials
const transformAllSiteCountData = (jsonData: SiteCountData[]) => {
  // Get all unique NCT IDs
  const uniqueNctIds = [...new Set(jsonData.map(item => item.nct_id))]
  
  // Create a map of data by NCT ID
  const dataByNctId: Record<string, { days: number; sites: number; nct_id: string }[]> = {}
  
  uniqueNctIds.forEach(nctId => {
    const trialData = jsonData
      .filter(item => item.nct_id === nctId)
      .sort((a, b) => a.no_of_days - b.no_of_days)
    
    dataByNctId[nctId] = trialData.map(item => ({
      days: item.no_of_days,
      sites: item.site_count,
      nct_id: item.nct_id
    }))
  })
  
  return dataByNctId
}

// Get all site count data for all trials
const allSiteCountData = transformAllSiteCountData(siteCountData as SiteCountData[])

// Define trial-specific benchmarks
const siteBenchmarks: Record<string, BenchmarkData> = {
  recharge1: {
    benchmark: "Average enrollment rate across similar HS trials: 1.5 patients/site/month",
    methodology: "",
  },
  recharge2: {
    benchmark: "Average enrollment rate across similar HS trials: 1.5 patients/site/month",
    methodology: "",
  },
  actfirst: {
    benchmark: "Average enrollment rate across similar mCRPC trials: 1.0 patients/site/month",
    methodology: "",
  },
}

export function SitePerformance() {
  const { selectedTrial } = useTrialContext()
  const [viewMode, setViewMode] = useState<'performance' | 'activation'>('performance')
  
  // Filter site performance data based on selected trial's NCT ID
  const filteredSitePerformanceData = (sitePerformanceData as JsonSiteData[]).filter(
    site => site.nct_id === selectedTrial.nctNumber
  )
  
  // Transform the filtered data
  const siteData = transformSiteData(filteredSitePerformanceData)
  
  const siteCountData = allSiteCountData
  const benchmark = siteBenchmarks[selectedTrial.id] || { benchmark: "", methodology: "" }

  // Get all unique NCT IDs for the chart
  const nctIds = Object.keys(allSiteCountData)

  // Build unified chart data so each Line reads from the same dataset
  // This fixes hover/tooltip misalignment when each Line had its own data array
  const allDays = Array.from(
    new Set(
      nctIds.flatMap(nctId => allSiteCountData[nctId].map(point => point.days))
    )
  ).sort((a, b) => a - b)

  const sitesByTrialAndDay: Record<string, Map<number, number>> = Object.fromEntries(
    nctIds.map(nctId => [
      nctId,
      new Map(allSiteCountData[nctId].map(point => [point.days, point.sites]))
    ])
  )

  const chartData = allDays.map(day => {
    const row: Record<string, number | null> & { days: number } = { days: day }
    nctIds.forEach(nctId => {
      const value = sitesByTrialAndDay[nctId].get(day)
      row[nctId] = value ?? null
    })
    return row
  })

  // Helper function to generate unique key for each site
  const getSiteKey = (site: SiteData, index: number) => {
    if (site.id) return site.id
    // Use site name + location as unique identifier, fallback to index
    return `${site.site_name}-${site.location}`.replace(/\s+/g, '-').toLowerCase() || `site-${index}`
  }

  // Helper function to get status badge color
  const getStatusBadgeVariant = (status: string) => {
    switch (status.toLowerCase()) {
      case 'recruiting':
        return 'default'
      case 'high-performing':
        return 'default'
      case 'on-target':
        return 'secondary'
      case 'underperforming':
        return 'destructive'
      default:
        return 'outline'
    }
  }

  // Helper function to get enrollment rate color
  const getEnrollmentRateColor = (rate: number) => {
    if (rate >= 1.5) return 'text-green-600 font-semibold'
    if (rate >= 1.0) return 'text-blue-600 font-semibold'
    if (rate >= 0.5) return 'text-yellow-600 font-semibold'
    return 'text-red-600 font-semibold'
  }

  // Helper function to get progress percentage
  const getProgressPercentage = (enrolled: number, target: number) => {
    return Math.min((enrolled / target) * 100, 100)
  }

  // Helper function to get progress color
  const getProgressColor = (percentage: number) => {
    if (percentage >= 80) return 'bg-green-500'
    if (percentage >= 60) return 'bg-blue-500'
    if (percentage >= 40) return 'bg-yellow-500'
    return 'bg-red-500'
  }

  // Custom tooltip for site activation chart
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-background border border-border p-3 rounded-md shadow-md">
          <p className="font-medium text-sm">Day {label}</p>
          <div className="mt-2 space-y-1">
            {payload.map((entry: any, index: number) => (
              <p key={`item-${index}`} className="text-xs" style={{ color: entry.color }}>
                {`${entry.name}: ${entry.value} sites`}
              </p>
            ))}
          </div>
        </div>
      )
    }
    return null
  }

  // Custom legend component
  const CustomLegend = ({ payload }: any) => {
    return (
      <div className="flex flex-wrap justify-center gap-4 mt-4">
        {payload.map((entry: any, index: number) => {
          const isYourTrial = entry.value === selectedTrial.name
          return (
            <div key={`legend-${index}`} className="flex items-center gap-2">
              <div 
                className="w-4 h-4 rounded-sm"
                style={{ 
                  backgroundColor: entry.color,
                  border: isYourTrial ? '2px solid #000' : 'none',
                  boxShadow: isYourTrial ? '0 0 0 2px #fff, 0 0 0 4px #000' : 'none'
                }}
              />
              <span className={`text-xs font-medium ${isYourTrial ? 'font-bold text-blue-600' : 'text-gray-600'}`}>
                {entry.value}
              </span>
            </div>
          )
        })}
      </div>
    )
  }

  return (
    <Card 
    tooltipContent={{
     
      description: " Enrollment rates and progress across active clinical trial sites."
    }}
    >
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle>
            {viewMode === 'performance' ? 'Site Performance' : 'Site Activation'}
          </CardTitle>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'performance' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('performance')}
              className="text-xs"
            >
              Site Performance
            </Button>
            <Button
              variant={viewMode === 'activation' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('activation')}
              className="text-xs"
            >
              Site Activation
            </Button>
          </div>
        </div>
        <CardDescription className="text-gray-600">
         
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        {viewMode === 'performance' ? (
          <div className="max-h-[750px] overflow-y-auto">
            <div className="relative">
              <Table>
                <TableHeader className="sticky top-0 bg-white shadow-sm z-10">
                  <TableRow className="border-b-2 border-gray-200 hover:bg-transparent text-[12px]">
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">Site Name</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">PI Name</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">Location</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">Status</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">#Competing trials</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">SIV date</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">Site Activation date</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">FPFV Date</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">#Screened</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">%SF</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">#Enrolled</TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">#Drop-out </TableHead>
                    <TableHead className="font-semibold text-gray-700 py-4 px-6 text-[12px]">Enrolment rate (per month)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody >
                  {siteData.map((site, index) => {
                    const progressPercentage = getProgressPercentage(site.patientsEnrolled, site.targetPatients)
                    return (
                      <TableRow 
                        key={getSiteKey(site, index)}
                        className="border-b border-gray-100 hover:bg-blue-50/50 transition-colors duration-200"
                      >
                        <TableCell className="py-4 px-6">
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900 text-[12px]">
                              {site.site_name}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <span className="text-gray-600 text-[12px]">
                            {site.pi_name}
                          </span>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          <span className="text-gray-600 text-[12px]">
                            {site.location}
                          </span>
                        </TableCell>

                        <TableCell className="py-4 px-6">
                          <Badge 
                            variant={getStatusBadgeVariant(site.status)}
                            className="text-[8px] font-medium px-2 py-1"
                          >
                            {site.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="py-4 px-6">
                          {site.competing_trails}
                        </TableCell>
                        <TableCell className="py-4 px-6"></TableCell>
                        <TableCell className="py-4 px-6"></TableCell>
                        <TableCell className="py-4 px-6"></TableCell>
                        <TableCell className="py-4 px-6"></TableCell>
                        <TableCell className="py-4 px-6"></TableCell>
                        <TableCell className="py-4 px-6 text-right">
                          <div className="flex flex-col items-end gap-1">
                            <span className="text-[10px] font-medium text-gray-900">
                              {"-"}
                            </span>
                            <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                              <div 
                                className={`h-full ${getProgressColor(progressPercentage)} transition-all duration-300`}
                                style={{ width: `${0}%` }}
                              ></div>
                            </div>
                            <span className="text-[8px] text-gray-500">
                              {0}%
                            </span>
                          </div>
                        </TableCell>
                        <TableCell className="py-4 px-6"></TableCell>
                        <TableCell className="py-4 px-6 text-right">
                          <span className={`text-[10px] ${getEnrollmentRateColor(site.enrollmentRate)}`}>
                            {"-"}
                          </span>
                        </TableCell>
                        
                        
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          </div>
        ) : (
          <div className="h-[500px] w-full p-6">
            <div className="mb-4 text-center">
              <p className="text-sm font-medium text-gray-700">
                Site Activation Trends - All Trials
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Compare your trial's site activation progress with other trials
              </p>
            </div>
            <ResponsiveContainer width="100%" height="80%">
              <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" opacity={0.3} />
                <XAxis
                  dataKey="days"
                  type="number"
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={{ stroke: "var(--border)" }}
                  label={{
                    value: "Days from Trial Start",
                    position: "bottom",
                    style: { fill: "var(--muted-foreground)", fontSize: 12 },
                  }}
                />
                <YAxis
                  tick={{ fill: "var(--muted-foreground)", fontSize: 12 }}
                  axisLine={{ stroke: "var(--border)" }}
                  label={{
                    value: "Number of Sites",
                    angle: -90,
                    position: "insideLeft",
                    style: { fill: "var(--muted-foreground)", fontSize: 12 },
                  }}
                />
                <Tooltip content={<CustomTooltip />} />
                {nctIds.map((nctId, index) => {
                  const isYourTrial = nctId === selectedTrial.name
                  const colors = [
                    "#3b82f6",  // Blue for your trial
                    "#9333ea",   // Purple
                    "#22c55e",   // Green
                    "#ef4444",   // Red
                    "#f59e0b",   // Yellow
                  ]
                  const color = isYourTrial ? colors[0] : colors[(index + 1) % colors.length]
                  
                  return (
                    <Line
                      key={nctId}
                      type="monotone"
                      dataKey={nctId}
                      name={nctId}
                      stroke={color}
                      strokeWidth={isYourTrial ? 6 : 2}
                      dot={{ r: isYourTrial ? 4 :3, strokeWidth: 1, fill: "white" }}
                      activeDot={{ r: isYourTrial ? 4 : 2, stroke: color, strokeWidth: 0.5 }}
                      connectNulls={true}
                      animationDuration={1000}
                    />
                  )
                })}
                <Legend content={<CustomLegend />} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
