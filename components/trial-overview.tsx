"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { TrialPhaseTimeline } from "@/components/trial-phase-timeline"
import { TrialMetrics } from "@/components/trial-metrics"
import { useTrialContext } from "./trial-selector"
import { Badge } from "@/components/ui/badge"
import { DonutChart } from "@/components/ui/donut-chart"

export function TrialOverview() {
  const { selectedTrial } = useTrialContext()

  return (
    <Card
    tooltipContent={{
     
      description: `Comprehensive intelligence for ${selectedTrial.name}`
    }}
    >
      <CardHeader>
        <CardTitle>Trial Overview</CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold mb-2">Trial Details</h3>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2">
                <div className="text-sm font-medium text-muted-foreground">Sponsor:</div>
                <div className="text-sm">{selectedTrial.sponsor}</div>

                <div className="text-sm font-medium text-muted-foreground">Start Date:</div>
                <div className="text-sm">{selectedTrial.startDate}</div>

                <div className="text-sm font-medium text-muted-foreground">Primary Completion:</div>
                <div className="text-sm">{selectedTrial.primaryCompletion}</div>

                <div className="text-sm font-medium text-muted-foreground">Study Completion:</div>
                <div className="text-sm">{selectedTrial.studyCompletion}</div>

                <div className="text-sm font-medium text-muted-foreground">Target Enrollment:</div>
                <div className="text-sm">{selectedTrial.enrollment} patients</div>

                <div className="text-sm font-medium text-muted-foreground">Status:</div>
                <div className="text-sm">
                  <Badge variant="outline" className="border-green-500 text-green-700">
                    {selectedTrial.status}
                  </Badge>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Primary Endpoint</h3>
              <p className="text-sm text-[12px]">{selectedTrial.primaryEndpoint}</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Key Secondary Endpoints</h3>
              <ul className="list-disc pl-5 space-y-1">
                {selectedTrial.secondaryEndpoints.map((endpoint, index) => (
                  <li key={index} className="text-sm text-[12px]">
                    {endpoint}
                  </li>
                ))}
              </ul>


            </div>
            <div>
                <h3 className="text-lg font-semibold mb-2">Site Distribution</h3>
                <DonutChart 
                  data={selectedTrial.siteDistribution.data}
                  showDetailedTooltip={true}
                  detailedData={selectedTrial.siteDistribution.detailedData}
                  height="250px"
                />
              </div>
          </div>

          <div className="space-y-4">


            <div>
              <h3 className="text-lg font-semibold mb-2">Key Inclusion Criteria</h3>
              <ul className="list-disc pl-5 space-y-1 text-[12px]">
                {selectedTrial.inclusionCriteria.map((criteria, index) => (
                  <li key={index} className="text-sm text-[12px]">
                    {criteria}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-2">Key Exclusion Criteria</h3>
              <ul className="list-disc pl-5 space-y-1 text-[12px]">
                {selectedTrial.exclusionCriteria.map((criteria, index) => (
                  <li key={index} className="text-sm text-[12px]">
                    {criteria}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <TrialPhaseTimeline />
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-semibold mb-4">Key Metrics</h3>
          <TrialMetrics />
        </div>
      </CardContent>
    </Card>
  )
}
