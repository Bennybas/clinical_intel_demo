"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertTriangle, TrendingDown, TrendingUp } from "lucide-react"
import { useTrialContext } from "./trial-selector"

// Define trial-specific predictive risk data
const predictiveRisks = {
  recharge1: [
    {
      name: "Site Activation Delays",
      probability: 68,
      impact: "high",
      timeframe: "Next 30 days",
      indicators: [
        "12 of 30 core sites are >45 days behind SIV target",
        "High startup variability in India, Spain, Canada",
        "Only 65% site activation rate by Month 6 (target: 80%)",
        "Model Trigger: Delay trajectory matches top 20% slowest HS trials in AACT",
      ],
      trend: "increasing",
    },
    {
      name: "Competing Trial Impact",
      probability: 35,
      impact: "low",
      timeframe: "Next 60 days",
      indicators: [
        "Major Phase 3 HS trials like BE HEARD and SUNSHINE have concluded",
        "Pipeline studies from newer assets (e.g., izokibep, orals like JAK inhibitors) are entering early-phase enrollment",
        "Latent site fatigue may still impact RECHARGE-1 due to back-to-back trial participation",
        "Model Trigger: Risk threshold crossed for overlapping investigator networks",
      ],
      trend: "decreasing",
    },
    {
      name: "Protocol Complexity",
      probability: 47,
      impact: "medium",
      timeframe: "Next 90 days",
      indicators: [
        "Protocol includes 20+ visit windows and 3-tiered dosing",
        "Screen failure currently ~33% (benchmark: 30%)",
        "High potential for mid-trial amendment as seen in similar HS studies",
        "Model Trigger: Matches complexity markers from amended trials like SUNRISE",
      ],
      trend: "stable",
    },
  ],
  recharge2: [
    {
      name: "Site Activation Delays",
      probability: 68,
      impact: "high",
      timeframe: "Next 30 days",
      indicators: [
        "12 of 30 core sites are >45 days behind SIV target",
        "High startup variability in India, Spain, Canada",
        "Only 65% site activation rate by Month 6 (target: 80%)",
        "Model Trigger: Delay trajectory matches top 20% slowest HS trials in AACT",
      ],
      trend: "increasing",
    },
    {
      name: "Competing Trial Impact",
      probability: 35,
      impact: "low",
      timeframe: "Next 60 days",
      indicators: [
        "Major Phase 3 HS trials like BE HEARD and SUNSHINE have concluded",
        "Pipeline studies from newer assets (e.g., izokibep, orals like JAK inhibitors) are entering early-phase enrollment",
        "Latent site fatigue may still impact RECHARGE-2 due to back-to-back trial participation",
        "Model Trigger: Risk threshold crossed for overlapping investigator networks",
      ],
      trend: "decreasing",
    },
    {
      name: "Protocol Complexity",
      probability: 47,
      impact: "medium",
      timeframe: "Next 90 days",
      indicators: [
        "Protocol includes 20+ visit windows and 3-tiered dosing",
        "Screen failure currently ~33% (benchmark: 30%)",
        "High potential for mid-trial amendment as seen in similar HS studies",
        "Model Trigger: Matches complexity markers from amended trials like SUNRISE",
      ],
      trend: "stable",
    },
  ],
  actfirst: [
    {
      name: "Site Activation Delays",
      probability: 68,
      impact: "high",
      timeframe: "Next 30 days",
      indicators: [
        "12 of 30 core sites are >45 days behind SIV target",
        "High startup variability in India, Spain, Canada",
        "Only 65% site activation rate by Month 6 (target: 80%)",
        "Model Trigger: Delay trajectory matches top 20% slowest HS trials in AACT",
      ],
      trend: "increasing",
    },
    {
      name: "Competing Trial Impact",
      probability: 35,
      impact: "low",
      timeframe: "Next 60 days",
      indicators: [
        "Major Phase 3 HS trials like BE HEARD and SUNSHINE have concluded",
        "Pipeline studies from newer assets (e.g., izokibep, orals like JAK inhibitors) are entering early-phase enrollment",
        "Latent site fatigue may still impact ACTFIRST due to back-to-back trial participation",
        "Model Trigger: Risk threshold crossed for overlapping investigator networks",
      ],
      trend: "decreasing",
    },
    {
      name: "Protocol Complexity",
      probability: 47,
      impact: "medium",
      timeframe: "Next 90 days",
      indicators: [
        "Protocol includes 20+ visit windows and 3-tiered dosing",
        "Screen failure currently ~33% (benchmark: 30%)",
        "High potential for mid-trial amendment as seen in similar HS studies",
        "Model Trigger: Matches complexity markers from amended trials like SUNRISE",
      ],
      trend: "stable",
    },
  ],
}

// Define methodology information
const methodologyInfo = {
  recharge1:
    "Risk probability calculated using a proprietary algorithm that analyzes historical trial data, current performance metrics, and industry benchmarks. Trend assessment based on 3-month rolling analysis.",
  recharge2:
    "Risk probability calculated using a proprietary algorithm that analyzes historical trial data, current performance metrics, and industry benchmarks. Trend assessment based on 3-month rolling analysis.",
  actfirst:
    "Risk probability calculated using a proprietary algorithm that analyzes historical trial data, current performance metrics, and industry benchmarks. Trend assessment based on 3-month rolling analysis.",
}

export function PredictiveRiskAnalysis() {
  const { selectedTrial } = useTrialContext()
  const risks = predictiveRisks[selectedTrial.id]
  const methodology = methodologyInfo[selectedTrial.id]

  return (
    <Card
    tooltipContent={
      {
        description:`Predictive risk analysis for ${selectedTrial.name}`
      }
    }
    >
      <CardHeader>
        <CardTitle>Predictive Risk Analysis</CardTitle>
        
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {risks.map((risk, index) => (
            <div key={index} className="border rounded-lg p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center gap-2">
                  <AlertTriangle
                    className={`h-5 w-5 ${
                      risk.impact === "high"
                        ? "text-red-500"
                        : risk.impact === "medium"
                          ? "text-amber-500"
                          : "text-green-500"
                    }`}
                  />
                  <h3 className="font-medium">{risk.name}</h3>
                </div>
                <div className="flex items-center gap-1">
                  {risk.trend === "increasing" ? (
                    <TrendingUp className="h-4 w-4 text-red-500" />
                  ) : risk.trend === "decreasing" ? (
                    <TrendingDown className="h-4 w-4 text-green-500" />
                  ) : null}
                  <span
                    className={`text-sm font-medium ${
                      risk.trend === "increasing"
                        ? "text-red-500"
                        : risk.trend === "decreasing"
                          ? "text-green-500"
                          : "text-blue-500"
                    }`}
                  >
                    {risk.probability}% probability
                  </span>
                </div>
              </div>
              <div className="text-sm text-muted-foreground mb-2">
                <span className="font-medium">Timeframe:</span> {risk.timeframe}
              </div>
              <div className="text-sm">
                <span className="font-medium">Early indicators:</span>
                <ul className="list-disc pl-5 mt-1 space-y-1 text-sm text-muted-foreground">
                  {risk.indicators.map((indicator, i) => (
                    <li key={i}>{indicator}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 text-xs text-muted-foreground">
          <span className="font-medium">Methodology: </span>
          {methodology}
        </div>
      </CardContent>
    </Card>
  )
}
