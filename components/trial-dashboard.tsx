import { TrialOverview } from "@/components/trial-overview"
import { CurrentPhaseInsights } from "@/components/current-phase-insights"
import { BenchmarkSummary } from "@/components/benchmark-summary"
import { SitePerformance } from "@/components/site-performance"
import { EnrollmentProjection } from "@/components/enrollment-projection"
import { ProtocolCompliance } from "@/components/protocol-compliance"

export function TrialDashboard() {
  return (
    <div className="space-y-8">
      <TrialOverview />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <CurrentPhaseInsights />
        <BenchmarkSummary />
      </div>
      <div className="flex w-full gap-8">
        <div className="w-[60%]">
        <SitePerformance />
        </div>
        
        <div className="gap-4 grid grid-cols-1 w-[40%]">
          <EnrollmentProjection />
          <ProtocolCompliance />
        </div>
      </div>
    </div>
  )
}
