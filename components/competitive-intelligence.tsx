import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CompetitorTimeline } from "@/components/competitor-timeline"
import { CompetitorStrategies } from "@/components/competitor-strategies"
import { CompetitorBenchmarks } from "@/components/competitor-benchmarks"
import { PatientPopulationOverlap } from "@/components/patient-population-overlap"
import { CompetitorProtocolAnalysis } from "@/components/competitor-protocol-analysis"

export function CompetitiveIntelligence() {
  return (
    <div className="space-y-8">
      <Card
      tooltipContent={{
     
        description: `Decode competitor moves and strategies from similar trials`
      }}
      >
        <CardHeader>
          <CardTitle>Competitive Intelligence</CardTitle>
          <CardDescription></CardDescription>
        </CardHeader>
        <CardContent>
          <CompetitorTimeline />
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <CompetitorStrategies />
        <CompetitorBenchmarks />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <PatientPopulationOverlap />
        <CompetitorProtocolAnalysis />
      </div>
    </div>
  )
}
