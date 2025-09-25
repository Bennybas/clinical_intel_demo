"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Legend, Tooltip, Cell } from "recharts"

// Comprehensive data structure for all HS trials
export interface ComprehensiveTrialData {
  trialGroup: string
  trials: {
    trialId: string
    treatment: string
    dataType: string
    keyFindings: string[]
  }[]
  adverseEvents: {
    event: string
    values: {
      trialId: string
      value: number
      unit: string
      confidence?: string
      comparator?: number
      comparatorLabel?: string
    }[]
  }[]
}

export const comprehensiveHSData: ComprehensiveTrialData[] = [
  {
    trialGroup: "BE HEARD I/II",
    trials: [
      {
        trialId: "BE HEARD I",
        treatment: "Bimekizumab",
        dataType: "TEAE (%)",
        keyFindings: ["16-week treatment period", "Frequency >5% reported", "Most common: hidradenitis, headache"],
      },
      {
        trialId: "BE HEARD II",
        treatment: "Bimekizumab",
        dataType: "TEAE (%)",
        keyFindings: ["16-week treatment period", "Frequency >5% reported", "Consistent with BE HEARD I"],
      },
    ],
    adverseEvents: [
      {
        event: "Hidradenitis",
        values: [
          { trialId: "BE HEARD I", value: 7.2, unit: "%" },
          { trialId: "BE HEARD II", value: 8.8, unit: "%" },
        ],
      },
      {
        event: "Headache",
        values: [
          { trialId: "BE HEARD I", value: 7.0, unit: "%" },
          { trialId: "BE HEARD II", value: 5.8, unit: "%" },
        ],
      },
      {
        event: "Diarrhea",
        values: [
          { trialId: "BE HEARD I", value: 7.0, unit: "%" },
          { trialId: "BE HEARD II", value: 5.3, unit: "%" },
        ],
      },
      {
        event: "Oral Candidiasis",
        values: [
          { trialId: "BE HEARD I", value: 4.4, unit: "%" },
          { trialId: "BE HEARD II", value: 6.7, unit: "%" },
        ],
      },
    ],
  },
  {
    trialGroup: "SUNSHINE/SUNRISE",
    trials: [
      {
        trialId: "SUNSHINE Q2W",
        treatment: "Secukinumab Q2W",
        dataType: "EAIR (/100 PY)",
        keyFindings: ["Every 2 weeks dosing", "EAIR ≥10/100 PY reported", "3 IBD cases in SUNRISE"],
      },
      {
        trialId: "SUNSHINE Q4W",
        treatment: "Secukinumab Q4W",
        dataType: "EAIR (/100 PY)",
        keyFindings: ["Every 4 weeks dosing", "Lower dosing frequency", "Similar safety profile"],
      },
      {
        trialId: "SUNRISE Q2W",
        treatment: "Secukinumab Q2W",
        dataType: "EAIR (/100 PY)",
        keyFindings: ["Every 2 weeks dosing", "Consistent with SUNSHINE", "New-onset IBD reported"],
      },
      {
        trialId: "SUNRISE Q4W",
        treatment: "Secukinumab Q4W",
        dataType: "EAIR (/100 PY)",
        keyFindings: ["Every 4 weeks dosing", "Lower exposure rates", "Good tolerability"],
      },
    ],
    adverseEvents: [
      {
        event: "Headache",
        values: [
          { trialId: "SUNSHINE Q2W", value: 19.5, unit: "/100 PY", confidence: "13.9-26.6" },
          { trialId: "SUNSHINE Q4W", value: 23.5, unit: "/100 PY", confidence: "17.3-31.3" },
          { trialId: "SUNRISE Q2W", value: 19.3, unit: "/100 PY", confidence: "13.8-26.4" },
          { trialId: "SUNRISE Q4W", value: 18.1, unit: "/100 PY", confidence: "12.6-25.0" },
        ],
      },
      {
        event: "Hidradenitis",
        values: [
          { trialId: "SUNSHINE Q2W", value: 14.7, unit: "/100 PY", confidence: "10.0-20.9" },
          { trialId: "SUNSHINE Q4W", value: 13.9, unit: "/100 PY", confidence: "9.4-19.8" },
          { trialId: "SUNRISE Q2W", value: 13.1, unit: "/100 PY", confidence: "8.7-18.9" },
          { trialId: "SUNRISE Q4W", value: 14.9, unit: "/100 PY", confidence: "10.2-21.2" },
        ],
      },
      {
        event: "Nasopharyngitis",
        values: [
          { trialId: "SUNSHINE Q2W", value: 20.0, unit: "/100 PY", confidence: "14.3-27.2" },
          { trialId: "SUNSHINE Q4W", value: 13.9, unit: "/100 PY", confidence: "9.3-19.9" },
          { trialId: "SUNRISE Q2W", value: 13.3, unit: "/100 PY", confidence: "8.8-19.2" },
          { trialId: "SUNRISE Q4W", value: 11.9, unit: "/100 PY", confidence: "7.7-17.5" },
        ],
      },
    ],
  },
  {
    trialGroup: "PIONEER I/II",
    trials: [
      {
        trialId: "PIONEER I",
        treatment: "Adalimumab",
        dataType: "SAE (%)",
        keyFindings: ["Period 1 (Week 12)", "Excluding disease worsening", "Equal SAE rates vs placebo"],
      },
      {
        trialId: "PIONEER II",
        treatment: "Adalimumab",
        dataType: "SAE (%)",
        keyFindings: ["Period 1 (Week 12)", "Greater improvement vs placebo", "Lower SAE vs placebo"],
      },
    ],
    adverseEvents: [
      {
        event: "Serious Adverse Events",
        values: [
          { trialId: "PIONEER I", value: 1.3, unit: "%", comparator: 1.3, comparatorLabel: "Placebo" },
          { trialId: "PIONEER II", value: 1.8, unit: "%", comparator: 3.7, comparatorLabel: "Placebo" },
        ],
      },
    ],
  },
]

const colors = {
  "BE HEARD I": "#3B82F6", // Blue 500
  "BE HEARD II": "#2563EB", // Blue 600
  "PIONEER I": "#22C55E", // Green 500
  "PIONEER II": "#16A34A", // Green 600
  "SUNSHINE Q2W": "#F59E0B", // Amber 500
  "SUNSHINE Q4W": "#D97706", // Amber 600
  "SUNRISE Q2W": "#EF4444", // Red 500
  "SUNRISE Q4W": "#DC2626", // Red 600
  Placebo: "#6B7280", // Gray 500
  "PIONEER I Placebo": "#6B7280", // Gray 500
  "PIONEER II Placebo": "#6B7280", // Gray 500
  "SUNSHINE/SUNRISE Placebo": "#6B7280", // Gray 500
}

// New SAE data for all trials - restructured for Bar chart with grouped data
const saeData = [
  {
    group: "BE HEARD",
    "BE HEARD I": 8,
    "BE HEARD II": 5,
  },
  {
    group: "PIONEER",
    "PIONEER I": 1.3,
    "PIONEER II": 1.8,
    "PIONEER I Placebo": 1.3,
    "PIONEER II Placebo": 3.7,
  },
  {
    group: "SUNSHINE/SUNRISE",
    "SUNSHINE Q2W": 9,
    "SUNSHINE Q4W": 11,
    "SUNRISE Q2W": 12,
    "SUNRISE Q4W": 9,
    "SUNSHINE/SUNRISE Placebo": 8,
  },
]

const renderChart = () => {
  // Flatten the saeData for individual bars
  const flattenedChartData = saeData.flatMap((group) => {
    const groupBars: { name: string; value: number; originalKey: string }[] = []
    for (const key in group) {
      if (key !== "group") {
        groupBars.push({
          name: key,
          value: group[key as keyof typeof group] as number,
          originalKey: key, // Store original key for color lookup and tooltip
        })
      }
    }
    return groupBars
  })

  // Get unique keys for the custom legend
  const uniqueLegendKeys = Array.from(new Set(flattenedChartData.map((d) => d.originalKey)))

  return (
    <ResponsiveContainer width="100%" height={450}>
      <BarChart
        data={flattenedChartData} // Use the flattened data
        margin={{ top: 20, right: 30, left: 20, bottom: 60 }}
        barGap={5} // Consistent gap between all bars
        barCategoryGap={0} // No category gap, as all bars are now individual
      >
        <CartesianGrid strokeDasharray="3 3" vertical={false} /> {/* Only horizontal grid lines for a cleaner look */}
        <XAxis
          dataKey="name"
          tick={{ fontSize: 10 }}
          angle={-45}
          textAnchor="end"
          interval={0} // Show all ticks
          height={80} // Give more space for rotated labels
        />
        <YAxis label={{ value: "SAE Percentage (%)", angle: -90, }} domain={[0, 15]} />
        <Tooltip
          formatter={(value, name, props) => [`${value}%`, props.payload.originalKey]} // Show original key in tooltip
          labelStyle={{ color: "#000" }}
          contentStyle={{ backgroundColor: "#fff", border: "1px solid #ccc" }}
        />
        {/* Custom Legend to show colors for each bar type */}
        <Legend
          wrapperStyle={{ paddingTop: "20px" }}
          payload={uniqueLegendKeys.map((key) => ({
            id: key,
            value: key,
            type: "rect",
            color: colors[key as keyof typeof colors] || "#ccc",
          }))}
        />
        <Bar
          dataKey="value"
          barSize={30}
          radius={[4, 4, 0, 0]}
          fill="#ccc" // Default fill color
        >
          {flattenedChartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={colors[entry.originalKey as keyof typeof colors] || "#ccc"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}

export function PatientPopulationOverlap() {
  return (
    <Card
    tooltipContent={{
      description:"Comparison of Serious Adverse Events (SAE) percentages across different clinical trial groups."    }}
    >
      <CardHeader>
        <div className="flex justify-between items-start">
          <div>
            <CardTitle>Serious Adverse Events Metrics</CardTitle>

          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="w-full">{renderChart()}</div>
      </CardContent>
    </Card>
  )
}