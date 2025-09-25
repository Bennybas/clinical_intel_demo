"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
  Tooltip,
  Cell,
} from "recharts"
import { useTrialContext } from "./trial-selector"

// Define types for better type safety
interface BenchmarkData {
  metric: string
  yourTrial: number
  similarTrials: number
  topPerformers: number
}

interface MethodologyData {
  similarTrials: string
  topPerformers: string
  calculation: string
}

// Define trial-specific benchmark data
const trialBenchmarkData: Record<string, BenchmarkData[]> = {
  recharge1: [
    { metric: "Protocol Complexity", yourTrial: 44, similarTrials: 45, topPerformers: 50 },
    { metric: "Site Activation Delays", yourTrial: 20, similarTrials: 30, topPerformers: 80 },
    { metric: "Screen Failure Rate", yourTrial: 18, similarTrials: 25, topPerformers: 80 },
    { metric: "Timeline Adherence", yourTrial: 80, similarTrials: 90, topPerformers: 85 },
   
  ],
  recharge2: [
    { metric: "Retention Rate", yourTrial: 55, similarTrials: 60, topPerformers: 80 },
    { metric: "Protocol Simplicity", yourTrial: 65, similarTrials: 65, topPerformers: 50 },
    { metric: "Site Performance", yourTrial: 60, similarTrials: 65, topPerformers: 80 },
    { metric: "Timeline Adherence", yourTrial: 70, similarTrials: 75, topPerformers: 85 },
    
  ],
  actfirst: [
    { metric: "Retention Rate", yourTrial: 50, similarTrials: 55, topPerformers: 75 },
    { metric: "Protocol Simplicity", yourTrial: 80, similarTrials: 75, topPerformers: 60 },
    
    { metric: "Site Performance", yourTrial: 65, similarTrials: 60, topPerformers: 75 },
    { metric: "Timeline Adherence", yourTrial: 60, similarTrials: 65, topPerformers: 80 },
  
  ],
}

// Define methodology information
const methodologyInfo: Record<string, MethodologyData> = {
  recharge1: {
    similarTrials: "Average of 17 Phase 3 completed hidradenitis suppurativa trials",
    topPerformers: "Top 25% of Phase 3 dermatology trials completed between 2015-2023",
    calculation:
      "Metrics normalized to 0-100 scale.",
  },
  recharge2: {
    similarTrials: "Average of 5 Phase 3 hidradenitis suppurativa trials completed between 2015-2023",
    topPerformers: "Top 25% of Phase 3 dermatology trials completed between 2015-2023",
    calculation:
      "Metrics normalized to 0-100 scale. Higher values indicate better performance (even for Protocol Simplicity, where lower complexity = higher score).",
  },
  actfirst: {
    similarTrials: "Average of 7 Phase 3 mCRPC trials completed between 2017-2023",
    topPerformers: "Top 25% of Phase 3 oncology trials completed between 2017-2023",
    calculation:
      "Metrics normalized to 0-100 scale. Higher values indicate better performance (even for Protocol Simplicity, where lower complexity = higher score).",
  },
}

// Custom colors for the bars
const colors = {
  yourTrial: "#8b5cf6", // Purple
  similarTrials: "#64748b", // Slate
  topPerformers: "#22c55e", // Green
}

export function BenchmarkSummary() {
  const { selectedTrial } = useTrialContext()
  const data = trialBenchmarkData[selectedTrial.id] || []
  const methodology = methodologyInfo[selectedTrial.id] || { similarTrials: "", topPerformers: "", calculation: "" }

  return (
    <Card 
    tooltipContent={{
     
      description: `Performance compared to similar ${selectedTrial.indication} trials`
    }}
    >
      <CardHeader className="pb-4">
        <CardTitle >
          
          Benchmark Summary

        </CardTitle>
        <CardDescription className="text-gray-600">
          
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <div className="h-[400px] w-full p-6">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              margin={{
                top: 20,
                right: 30,
                left: 20,
                bottom: 5,
              }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis 
                dataKey="metric" 
                tick={{ fill: "#64748b", fontSize: 11, fontWeight: 500 }}
                axisLine={{ stroke: "#e2e8f0" }}
                tickLine={{ stroke: "#e2e8f0" }}
              />
              <YAxis 
                domain={[0, 100]}
                tick={{ fill: "#64748b", fontSize: 12 }}
                axisLine={{ stroke: "#e2e8f0" }}
                tickLine={{ stroke: "#e2e8f0" }}
                tickFormatter={(value) => `${value}%`}
              />
              
              <Tooltip 
                contentStyle={{
                  backgroundColor: "white",
                  border: "1px solid #e2e8f0",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                  padding: "12px",
                }}
                formatter={(value: any, name: any) => [`${value}%`, name]}
                labelStyle={{ 
                  fontWeight: "600", 
                  color: "#1f2937",
                  marginBottom: "8px"
                }}
                itemStyle={{ 
                  color: "#64748b",
                  fontSize: "14px"
                }}
              />
              
              <Legend 
                align="center" 
                verticalAlign="top" 
                layout="horizontal"
                wrapperStyle={{ 
                  paddingBottom: "20px",
                  fontSize: "12px",
                  fontWeight: "500"
                }}

              />

              <Bar 
                dataKey="yourTrial" 
                name={selectedTrial.name}
                radius={[4, 4, 0, 0]}
                fill={colors.yourTrial}
                stroke={colors.yourTrial}
                strokeWidth={1}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors.yourTrial} />
                ))}
              </Bar>
              
              <Bar 
                dataKey="similarTrials" 
                name="Industry Avg"
                radius={[4, 4, 0, 0]}
                fill={colors.similarTrials}
                stroke={colors.similarTrials}
                strokeWidth={1}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={colors.similarTrials} />
                ))}
              </Bar>
              
              
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="p-6 bg-gray-50/50 border-t border-gray-200">
          {/* <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-purple-600 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">{selectedTrial.name}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-slate-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">HS landscape</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              <span className="text-sm font-medium text-gray-900">Completed Similar Trials</span>
            </div>
          </div>
           */}
          <div className="space-y-2 text-xs text-gray-600">
            <div>
              <span className="font-medium text-gray-900">Industry Avg: </span>
              {methodology.similarTrials}
            </div>
            
            <div>
              <span className="font-medium text-gray-900">Calculation Methodology: </span>
              {methodology.calculation}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
