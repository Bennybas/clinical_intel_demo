"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, XCircle } from "lucide-react"
import { useTrialContext } from "./trial-selector"

// Define trial-specific compliance data
const complianceData = {
  recharge1: [
    {
      category: "Protocol Deviation Rate",
      description: "% of protocol deviations relative to enrolled patients or visits",
      score: "3-5%",
      benchmark: "<5%",
      status: "meets",
      methodology: "Based on protocol deviation logs and patient enrollment data",
    },
    {
      category: "Dropout Rate",
      description: "% of patients who withdrew before study completion",
      score: "25-30%",
      benchmark: "<25%",
      status: "below",
      methodology: "Calculated from patient withdrawal records",
    },
    {
      category: "Visit Adherence",
      description: "% of completed visits vs scheduled visits",
      score: "85-90%",
      benchmark: ">90%",
      status: "below",
      methodology: "Based on visit completion logs vs scheduled visits",
    },
    {
      category: "Dosing Compliance",
      description: "% of patients who received doses per protocol (e.g., on-time)",
      score: "95%",
      benchmark: ">90%",
      status: "above",
      methodology: "Dosing administration records review",
    },
    {
      category: "Assessment Completion Rate",
      description: "% of all protocol-specified assessments completed",
      score: "90%",
      benchmark: ">85%",
      status: "above",
      methodology: "CRF completion analysis",
    },
    {
      category: "Retention Rate",
      description: "% of enrolled patients who complete the study",
      score: "65-75%",
      benchmark: ">75%",
      status: "below",
      methodology: "Study completion vs enrollment analysis",
    },
    {
      category: "Adverse Event Reporting Compliance",
      description: "Timely and complete reporting of AEs",
      score: "90-95%",
      benchmark: ">95%",
      status: "below",
      methodology: "AE reporting timeliness analysis",
    },
  ],
  recharge2: [
    {
      category: "Inclusion/Exclusion",
      description: "Protocol adherence in patient screening",
      score: "95%",
      benchmark: "92%",
      status: "above",
      methodology: "Based on screening logs review of first 50 patients",
    },
    {
      category: "Visit Schedule",
      description: "Percentage of visits conducted within protocol-defined window",
      score: "92%",
      benchmark: "89%",
      status: "above",
      methodology: "Visit scheduling compliance analysis",
    },
    {
      category: "Data Collection",
      description: "Percentage of CRFs completed without major queries",
      score: "90%",
      benchmark: "90%",
      status: "meets",
      methodology: "Data quality assessment",
    },
    {
      category: "Adverse Events",
      description: "Percentage of AEs reported within required timeframe",
      score: "98%",
      benchmark: "98%",
      status: "meets",
      methodology: "AE reporting compliance review",
    },
    {
      category: "Concomitant Meds",
      description: "Percentage of concomitant medication records without discrepancies",
      score: "88%",
      benchmark: "87%",
      status: "above",
      methodology: "Medication record accuracy analysis",
    },
    {
      category: "Interventions",
      description: "Protocol intervention compliance",
      score: "100%",
      benchmark: "98%",
      status: "above",
      methodology: "Intervention protocol adherence",
    }, 
    {
      category: "Arms",
      description: "Study arm assignment accuracy",
      score: "100%",
      benchmark: "98%",
      status: "above",
      methodology: "Randomization compliance review",
    },
  ],
  actfirst: [
    {
      category: "Inclusion/Exclusion",
      description: "Protocol adherence in patient screening",
      score: "92%",
      benchmark: "90%",
      status: "above",
      methodology: "Based on screening logs review of first 30 patients",
    },
    {
      category: "Visit Schedule",
      description: "Percentage of visits conducted within protocol-defined window",
      score: "90%",
      benchmark: "88%",
      status: "above",
      methodology: "Visit scheduling compliance analysis",
    },
    {
      category: "Data Collection",
      description: "Percentage of CRFs completed without major queries",
      score: "85%",
      benchmark: "88%",
      status: "below",
      methodology: "Data quality assessment",
    },
    {
      category: "Adverse Events",
      description: "Percentage of AEs reported within required timeframe",
      score: "95%",
      benchmark: "95%",
      status: "meets",
      methodology: "AE reporting compliance review",
    },
    {
      category: "Concomitant Meds",
      description: "Percentage of concomitant medication records without discrepancies",
      score: "82%",
      benchmark: "85%",
      status: "below",
      methodology: "Medication record accuracy analysis",
    },
    {
      category: "Interventions",
      description: "Protocol intervention compliance",
      score: "100%",
      benchmark: "98%",
      status: "above",
      methodology: "Intervention protocol adherence",
    },
    {
      category: "Arms",
      description: "Study arm assignment accuracy",
      score: "100%",
      benchmark: "98%",
      status: "above",
      methodology: "Randomization compliance review",
    },
  ],
}

// Define benchmark sources
const benchmarkSources = {
  recharge1: "Benchmarks derived from Tufts CSDD analysis of 12 Phase 3 dermatology trials (2018-2023)",
  recharge2: "Benchmarks derived from Tufts CSDD analysis of 12 Phase 3 dermatology trials (2018-2023)",
  actfirst: "Benchmarks derived from Tufts CSDD analysis of 10 Phase 3 oncology trials (2019-2023)",
}

export function ProtocolCompliance() {
  const { selectedTrial } = useTrialContext()
  const data = complianceData[selectedTrial.id as keyof typeof complianceData] || []
  const benchmarkSource = benchmarkSources[selectedTrial.id as keyof typeof benchmarkSources]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "above":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "below":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "meets":
        return <AlertCircle className="h-4 w-4 text-yellow-600" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "above":
        return "text-green-600"
      case "below":
        return "text-red-600"
      case "meets":
        return "text-yellow-600"
      default:
        return "text-gray-600"
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case "above":
        return "Above"
      case "below":
        return "Below"
      case "meets":
        return "Meets"
      default:
        return "Unknown"
    }
  }

  return (
    <Card
    tooltipContent={
      {
        description:`Protocol compliance metrics for ${selectedTrial.name}`
      }
    }
    >
      <CardHeader>
        <CardTitle>Performance Metrics <span className="text-red-600">*</span></CardTitle>
        
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto -mt-4">
          <table className="w-full">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-medium text-sm">Metric</th>
                <th className="text-center py-3 px-4 font-medium text-sm">{selectedTrial.name.toUpperCase()} Score(Est)</th>
                <th className="text-center py-3 px-4 font-medium text-sm">Benchmark</th>
                {/* <th className="text-center py-3 px-4 font-medium text-sm">Status</th> */}
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 text-[12px]">
                  <td className="py-3 px-4">
                    <div>
                      <div className="font-medium group relative">
                        {item.category}
                        {item.description && (
                          <div className="absolute left-3/4 -translate-x-1/2 top-full mt-2 z-[5000] w-64 bg-white border border-gray-200 rounded shadow-lg p-2 text-xs text-gray-700 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-200">
                            {item.description}
                          </div>
                        )}
                      </div>
                      {/* <div className="text-xs text-muted-foreground mt-1">{item.description}</div> */}
                      {/* {item.methodology && (
                        <div className="text-xs text-muted-foreground mt-1">
                          <span className="font-medium">Methodology: </span>
                          {item.methodology}
                        </div>
                      )} */}
                    </div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div >{item.score}</div>
                  </td>
                  <td className="text-center py-3 px-4">
                    <div className=" text-gray-600">{item.benchmark}</div>
                  </td>
                  {/* <td className="text-center py-3 px-4">
                    <div className="flex items-center justify-center gap-2">
                      {getStatusIcon(item.status)}
                      <Badge 
                        variant="secondary" 
                        className={`text-xs ${
                          item.status === "above" ? "bg-green-100 text-green-800" :
                          item.status === "below" ? "bg-red-100 text-red-800" :
                          "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {getStatusText(item.status)}
                      </Badge>
                    </div>
                  </td> */}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* <div className="mt-6 text-xs text-muted-foreground">
          <span className="font-medium">Benchmark Source: </span>
          {benchmarkSource}
        </div> */}
      </CardContent>
    </Card>
  )
}
