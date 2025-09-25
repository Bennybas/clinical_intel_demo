"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { useState } from "react"

// Define activity levels
const activityLevels = ["None", "Low", "Medium", "High"]
const activityColors = [
  "bg-slate-100 text-slate-700",
  "bg-purple-100 text-purple-700",
  "bg-purple-300 text-purple-900",
  "bg-purple-600 text-white",
]

export function CompetitorHeatmap() {
  const [activeCell, setActiveCell] = useState<{ competitor: number; phase: number } | null>(null)

  // Define competitors and phases
  const competitors = ["Competitor A", "Competitor B", "Competitor C", "Competitor D", "Competitor E"]
  const phases = ["Pre-Phase 2", "Phase 2", "Early Phase 3", "Late Phase 3", "Approval"]

  // Define activity levels (0-3: none, low, medium, high)
  const activityData = [
    [1, 3, 2, 1, 0], // Competitor A
    [2, 1, 3, 2, 1], // Competitor B
    [0, 2, 3, 1, 0], // Competitor C
    [3, 2, 1, 0, 0], // Competitor D
    [1, 2, 2, 3, 2], // Competitor E
  ]

  // Get details for a specific cell
  const getCellDetails = (competitor: number, phase: number) => {
    const details = [
      "No activity detected in this phase.",
      "Limited activity with minimal resource allocation.",
      "Active engagement with moderate resource allocation.",
      "High priority focus with significant resource allocation.",
    ]

    return details[activityData[competitor][phase]]
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Competitor Activity Heatmap</CardTitle>
        <CardDescription>Activity levels across trial phases</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="p-2 text-left text-sm font-medium text-muted-foreground"></th>
                {phases.map((phase, i) => (
                  <th key={i} className="p-2 text-center text-sm font-medium text-muted-foreground">
                    {phase}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {competitors.map((competitor, i) => (
                <tr key={i}>
                  <td className="p-2 text-sm font-medium border-r border-border">{competitor}</td>
                  {activityData[i].map((level, j) => (
                    <td
                      key={j}
                      className={`p-0 border border-border relative ${
                        activeCell?.competitor === i && activeCell?.phase === j
                          ? "ring-2 ring-purple-500 ring-inset"
                          : ""
                      }`}
                      onMouseEnter={() => setActiveCell({ competitor: i, phase: j })}
                      onMouseLeave={() => setActiveCell(null)}
                    >
                      <div
                        className={`h-16 flex items-center justify-center text-sm font-medium transition-all ${activityColors[level]}`}
                      >
                        {activityLevels[level]}
                      </div>

                      {/* Tooltip */}
                      {activeCell?.competitor === i && activeCell?.phase === j && (
                        <div className="absolute z-10 bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-2 bg-background border border-border rounded-md shadow-lg text-xs">
                          <p className="font-bold">
                            {competitor} - {phases[j]}
                          </p>
                          <p className="mt-1">{getCellDetails(i, j)}</p>
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 justify-center">
          {activityLevels.map((level, i) => (
            <div key={i} className="flex items-center gap-2">
              <div className={`w-4 h-4 ${activityColors[i]}`}></div>
              <span className="text-xs text-muted-foreground">{level}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
