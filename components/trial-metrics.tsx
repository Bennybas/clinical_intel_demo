"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Clock, Users, FileText, AlertTriangle } from "lucide-react"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { useTrialContext } from "./trial-selector"
import { describe } from "node:test"

// Define trial-specific metrics based on realistic trial progress
const trialMetricsData = {
  recharge1: {
    timeline: {
      value: 17.4,
      benchmark: "On track",
      status: "neutral",
      detail: "Trial started in May 2024, currently in site activation and initial enrollment phase",
    },
    enrollment: {
      value: 31,
      benchmark: "Early phase",
      status: "neutral",
      detail: "72 patients enrolled out of target 600 (12%)",
    },
    protocol: {
      value: 0,
      benchmark: "No Published amendments yet",
      status: "positive",
      detail: "Protocol is performing as expected with no amendments required",
    },
    risk: {
      value: "Medium",
      issues: 2,
      benchmark: "Average risk",
      status: "neutral",
      detail: "Key risks: Site activation pace, competing trials for same patient population",
    },
  },
  recharge2: {
    timeline: {
      value: 7,
      benchmark: "Just started",
      status: "neutral",
      detail: "Trial started in June 2024, currently in initial site activation phase",
    },
    enrollment: {
      value: 5,
      benchmark: "Early phase",
      status: "neutral",
      detail: "30 patients enrolled out of target 600 (5%)",
    },
    protocol: {
      value: 0,
      benchmark: "No amendments yet",
      status: "positive",
      detail: "Protocol is performing as expected with no amendments required",
    },
    risk: {
      value: "Low",
      issues: 1,
      benchmark: "Below average risk",
      status: "positive",
      detail: "Key risk: Coordinating with RECHARGE 1 trial for site selection",
    },
  },
  actfirst: {
    timeline: {
      value: 0,
      benchmark: "Recently initiated",
      status: "neutral",
      detail: "Trial started in July 2024, currently in site activation phase",
    },
    enrollment: {
      value: 3,
      benchmark: "Early recruitment",
      status: "neutral",
      detail: "12 patients enrolled out of target 400 (3%)",
    },
    protocol: {
      value: 0,
      benchmark: "No amendments yet",
      status: "positive",
      detail: "Protocol is performing as expected with no amendments required",
    },
    risk: {
      value: "Medium",
      issues: 3,
      benchmark: "Average risk",
      status: "neutral",
      detail:
        "Key risks: PSMA-PET availability at sites, competing trials for mCRPC patients, complex eligibility criteria",
    },
  },
}

export function TrialMetrics() {
  const { selectedTrial } = useTrialContext()
  const metrics = trialMetricsData[selectedTrial.id]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <TooltipProvider>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Clock className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground t">Timeline</p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-bold">{metrics.timeline.value}%</h3>
                  <p className="text-xs text-muted-foreground">complete</p>
                </div>
              </div>
            </div>
            <Progress value={metrics.timeline.value} className="h-2 mt-4" />
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-between mt-2 cursor-help">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p
                    className={`text-xs ${
                      metrics.timeline.status === "positive"
                        ? "text-green-600"
                        : metrics.timeline.status === "negative"
                          ? "text-red-600"
                          : "text-blue-600"
                    } font-medium`}
                  >
                    {metrics.timeline.benchmark}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">{metrics.timeline.detail}</p>
              </TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Enrollment</p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-bold">{metrics.enrollment.value}%</h3>
                  <p className="text-xs text-muted-foreground">of target</p>
                </div>
              </div>
            </div>
            <Progress
              value={metrics.enrollment.value}
              className="h-2 mt-4 bg-blue-100"
              indicatorClassName="bg-blue-600"
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-between mt-2 cursor-help">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p
                    className={`text-xs ${
                      metrics.enrollment.status === "positive"
                        ? "text-green-600"
                        : metrics.enrollment.status === "negative"
                          ? "text-red-600"
                          : "text-blue-600"
                    } font-medium`}
                  >
                    {metrics.enrollment.benchmark}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">{metrics.enrollment.detail}</p>
              </TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-green-100 flex items-center justify-center">
                <FileText className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Protocol</p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-bold">{metrics.protocol.value}</h3>
                  <p className="text-xs text-muted-foreground">amendments</p>
                </div>
              </div>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-between mt-4 cursor-help">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p
                    className={`text-xs ${
                      metrics.protocol.status === "positive"
                        ? "text-green-600"
                        : metrics.protocol.status === "negative"
                          ? "text-red-600"
                          : "text-blue-600"
                    } font-medium`}
                  >
                    {metrics.protocol.benchmark}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">{metrics.protocol.detail}</p>
              </TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>

        <Card
        tooltipContent={
          {
            description:"Calcualted based on various risk attributes associated with enrollment, protocol complexity, compliance, safety, operations and data quality"
          }
        }
        >
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 rounded-full bg-amber-100 flex items-center justify-center">
                <AlertTriangle className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Risk Level </p>
                <div className="flex items-baseline gap-1">
                  <h3 className="text-2xl font-bold">{metrics.risk.value}</h3>
                  <p className="text-xs text-muted-foreground">{metrics.risk.issues} issues</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    metrics.risk.value === "High"
                      ? "bg-red-500"
                      : metrics.risk.value === "Medium"
                        ? "bg-amber-500"
                        : "bg-green-500"
                  }`}
                  style={{
                    width: metrics.risk.value === "High" ? "80%" : metrics.risk.value === "Medium" ? "50%" : "20%",
                  }}
                ></div>
              </div>
            </div>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className="flex items-center justify-between mt-2 cursor-help">
                  <p className="text-xs text-muted-foreground">Status</p>
                  <p
                    className={`text-xs ${
                      metrics.risk.status === "positive"
                        ? "text-green-600"
                        : metrics.risk.status === "negative"
                          ? "text-red-600"
                          : "text-amber-600"
                    } font-medium`}
                  >
                    {metrics.risk.benchmark}
                  </p>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-sm">{metrics.risk.detail}</p>
              </TooltipContent>
            </Tooltip>
          </CardContent>
        </Card>
      </TooltipProvider>
    </div>
  )
}
