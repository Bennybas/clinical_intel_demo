import { RiskRadar } from "@/components/risk-radar"
import { RiskTrends } from "@/components/risk-trends"
import { MitigationStrategies } from "@/components/mitigation-strategies"
import { PredictiveRiskAnalysis } from "@/components/predictive-risk-analysis"
import { RiskBenchmarking } from "@/components/risk-benchmarking"

export function RiskMinimization() {
  return (
    <div className="space-y-8">
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <RiskTrends />

        <RiskBenchmarking />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
        <RiskRadar />
        {/* <PredictiveRiskAnalysis /> */}
      </div>
      <MitigationStrategies />
    </div>
  )
}
