"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useTrialContext } from "./trial-selector"
import { useState } from "react"

// Define types for better TypeScript support
interface ProtocolItem {
  element: string
  yourTrial: string
  competitorA: string
  competitorB: string
  competitorC: string
  competitorD: string
  difference: string
  impact: string
}

interface CompetitorInfo {
  name: string
  status: "ongoing" | "completed"
}

// Define trial-specific protocol analysis data
const protocolData: Record<string, ProtocolItem[]> = {
  recharge1: [
    {
      element: "#Enrolled Patients",
      yourTrial: "555",
      competitorA: "307",
      competitorB: "505",
      competitorC: "545",
      competitorD: "960",
      difference: "",
      impact: "",
    },

    {
      element: "Inclusion Criteria",
      yourTrial: "3 criteria",
      competitorA: "5 ",
      competitorB: "6 ",
      competitorC: "7 ",
      competitorD: "4 ",
      difference: "18% fewer than average",
      impact: "positive",
    },
    {
      element: "Exclusion Criteria",
      yourTrial: "13 criteria",
      competitorA: "4 ",
      competitorB: "15 ",
      competitorC: "7 ",
      competitorD: "12 ",
      difference: "Similar to average",
      impact: "neutral",
    },
    
    {
      element: "Primary Endpoints",
      yourTrial: "HiSCR50 at Week 16",
      competitorA: "HiSCR50 at Week 12 ",
      competitorB: "HiSCR50 at Week 16 ",
      competitorC: "HiSCR50 at Week 16 ",
      competitorD: "HiSCR50 at Week 16 ",
      difference: "Aligned with recent trials",
      impact: "neutral",
    },
    {
      element: "Secondary Endpoints",
      yourTrial: "8 endpoints",
      competitorA: "3 ",
      competitorB: "7 ",
      competitorC: "3 ",
      competitorD: "6 ",
      difference: "Similar to average",
      impact: "neutral",
    },
    {
      element: "Interventional drug",
      yourTrial: "Remibrutinib",
      competitorA: "Adalimumab",
      competitorB: "Bimekizumab",
      competitorC: "Secukinumab",
      competitorD: "Povorcitinib",
      difference: "",
      impact: "",
    },
    {
      element: "#Arms",
      yourTrial: "3",
      competitorA: "6",
      competitorB: "4",
      competitorC: "4",
      competitorD: "3",
      difference: "",
      impact: "",
    },
    {
      element: "#Assessments",
      yourTrial: "9",
      competitorA: "6",
      competitorB: "6",
      competitorC: "6",
      competitorD: "9",
      difference: "",
      impact: "",
    },
    {
      element: "#Dosage",
      yourTrial: "",
      competitorA: "300mg Q2W, 300mg Q4W",
      competitorB: "",
      competitorC: "300mg Q2W, 300mg Q4W",
      competitorD: "",
      difference: "",
      impact: "",
    },


    {
      element: "Visit Schedule*",
      yourTrial: "Every 4 weeks",
      competitorA: "Every 2 weeks ",
      competitorB: "Every 4 weeks ",
      competitorC: "Every 4 weeks ",
      competitorD: "Every 4 weeks ",
      difference: "Less frequent than Adalimumab",
      impact: "positive",
    },
    // {
    //   element: "Follow-up period",
    //   yourTrial: "4 weeks",
    //   competitorA: " ",
    //   competitorB: "",
    //   competitorC: "",
    //   competitorD: "",
    //   difference: "",
    //   impact: "",
    // }
  ],
  recharge2: [
    {
      element: "Inclusion Criteria",
      yourTrial: "18 criteria",
      competitorA: "22 ",
      competitorB: "20 ",
      competitorC: "19 ",
      competitorD: "16 ",
      difference: "18% fewer than average",
      impact: "positive",
    },
    {
      element: "Exclusion Criteria",
      yourTrial: "14 criteria",
      competitorA: "16 ",
      competitorB: "12 ",
      competitorC: "15 ",
      competitorD: "14 ",
      difference: "Similar to average",
      impact: "neutral",
    },
    {
      element: "Primary Endpoints",
      yourTrial: "HiSCR at Week 16",
      competitorA: "HiSCR at Week 12 ",
      competitorB: "HiSCR at Week 16 ",
      competitorC: "HiSCR at Week 16 ",
      competitorD: "HiSCR at Week 16 ",
      difference: "Aligned with recent trials",
      impact: "neutral",
    },
    {
      element: "Secondary Endpoints",
      yourTrial: "6 endpoints",
      competitorA: "5 ",
      competitorB: "7 ",
      competitorC: "6 ",
      competitorD: "5 ",
      difference: "Similar to average",
      impact: "neutral",
    },
    {
      element: "Visit Schedule",
      yourTrial: "Every 4 weeks",
      competitorA: "Every 2 weeks ",
      competitorB: "Every 4 weeks ",
      competitorC: "Every 4 weeks ",
      competitorD: "Every 4 weeks ",
      difference: "Less frequent than Adalimumab",
      impact: "positive",
    },
  ],
  actfirst: [
    {
      element: "Inclusion Criteria",
      yourTrial: "22 criteria",
      competitorA: "20 (Pluvicto)",
      competitorB: "18 (PNT2002/POINT)",
      competitorC: "16 (Talazoparib/Pfizer)",
      competitorD: "19 (Povorcitinib)",
      difference: "15% more than average",
      impact: "negative",
    },
    {
      element: "Exclusion Criteria",
      yourTrial: "18 criteria",
      competitorA: "16 (Pluvicto)",
      competitorB: "15 (PNT2002/POINT)",
      competitorC: "14 (Talazoparib/Pfizer)",
      competitorD: "17 (Povorcitinib)",
      difference: "20% more than average",
      impact: "negative",
    },
    {
      element: "Primary Endpoints",
      yourTrial: "rPFS",
      competitorA: "rPFS (Pluvicto)",
      competitorB: "rPFS (PNT2002)",
      competitorC: "rPFS (Talazoparib)",
      competitorD: "rPFS (Povorcitinib)",
      difference: "Aligned with all trials",
      impact: "neutral",
    },
    {
      element: "Secondary Endpoints",
      yourTrial: "5 endpoints",
      competitorA: "4 (Pluvicto)",
      competitorB: "5 (PNT2002/POINT)",
      competitorC: "6 (Talazoparib/Pfizer)",
      competitorD: "5 (Povorcitinib)",
      difference: "Similar to average",
      impact: "neutral",
    },
    {
      element: "Visit Schedule",
      yourTrial: "Every 6 weeks",
      competitorA: "Every 8 weeks (Pluvicto)",
      competitorB: "Every 6 weeks (PNT2002)",
      competitorC: "Every 4 weeks (Talazoparib)",
      competitorD: "Every 6 weeks (Povorcitinib)",
      difference: "Mixed comparison",
      impact: "neutral",
    },
  ],
}

// Define competitor information with status
const competitorInfo: Record<string, CompetitorInfo[]> = {
  recharge1: [
    { name: "PIONEER I (Adalimumab)", status: "completed" },
    { name: "BE HEARD I (Bimekizumab)", status: "completed" },
    { name: "SUNRISE (Secukinumab)", status: "completed" },
    { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing" },
  ],
  recharge2: [
    { name: "PIONEER I/II (Adalimumab)", status: "completed" },
    { name: "BE HEARD I (Bimekizumab)", status: "completed" },
    { name: "SUNRISE (Secukinumab)", status: "completed" },
    { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing" },
  ],
  actfirst: [
    { name: "VISION (Pluvicto)", status: "completed" },
    { name: "SPLASH (PNT2002/POINT)", status: "completed" },
    { name: "TALAPRO-2 (Talazoparib/Pfizer)", status: "completed" },
    { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing" },
  ],
}

// Define methodology information
const methodologyInfo: Record<string, string> = {
  recharge1:
    "Analysis based on protocol documents from ClinicalTrials.gov and published literature. Impact assessment considers effect on enrollment rate, patient burden, and operational complexity.",
  recharge2:
    "Analysis based on protocol documents from ClinicalTrials.gov and published literature. Impact assessment considers effect on enrollment rate, patient burden, and operational complexity.",
  actfirst:
    "Analysis based on protocol documents from ClinicalTrials.gov and published literature. Impact assessment considers effect on enrollment rate, patient burden, and operational complexity.",
}

export function CompetitorProtocolAnalysis() {
  const { selectedTrial } = useTrialContext()
  const data = protocolData[selectedTrial.id] || []
  const methodology = methodologyInfo[selectedTrial.id] || ""
  const competitors = competitorInfo[selectedTrial.id] || []
  
  // State for filter - start with empty array (shows all trials)
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])

  // Handle filter changes
  const handleFilterChange = (value: string) => {
    setSelectedFilters(prev => {
      // If the filter is already selected, remove it
      if (prev.includes(value)) {
        const newFilters = prev.filter(f => f !== value)
        return newFilters
      } else {
        // Add the new filter
        return [...prev, value]
      }
    })
  }

  // Filter competitors based on selected filter
  const getFilteredCompetitors = () => {
    if (selectedFilters.length === 0) {
      return competitors
    }
    return competitors.filter(competitor => 
      selectedFilters.includes(competitor.status)
    )
  }

  const filteredCompetitors = getFilteredCompetitors()

  // Get competitor data for a specific index
  const getCompetitorData = (item: ProtocolItem, index: number) => {
    switch (index) {
      case 0: return item.competitorA
      case 1: return item.competitorB
      case 2: return item.competitorC
      case 3: return item.competitorD
      default: return ""
    }
  }

  return (
    <Card
    tooltipContent={{
     
      description: `Analysis of protocol elements vs. competitors`
    }}
    >
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Protocol Comparison</CardTitle>
            <CardDescription></CardDescription>
          </div>
          
          {/* Filter Dropdown */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Filter:</span>
            <Select value={selectedFilters.length === 0 ? "" : selectedFilters[0] || ""} onValueChange={handleFilterChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ongoing">
                  <div className="flex items-center gap-2">
                    <Checkbox 
                      checked={selectedFilters.includes("ongoing")} 
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedFilters(prev => [...prev, "ongoing"])
                        } else {
                          setSelectedFilters(prev => prev.filter(f => f !== "ongoing"))
                        }
                      }}
                    />
                    <span>Ongoing Trials</span>
                  </div>
                </SelectItem>
                <SelectItem value="completed">
                  <div className="flex items-center gap-2">
                    <Checkbox 
                      checked={selectedFilters.includes("completed")} 
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedFilters(prev => [...prev, "completed"])
                        } else {
                          setSelectedFilters(prev => prev.filter(f => f !== "completed"))
                        }
                      }}
                    />
                    <span>Completed Trials</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Element</TableHead>
              <TableHead>{selectedTrial.name}</TableHead>
              {filteredCompetitors.map((competitor, index) => (
                <TableHead key={index}>
                  <div className="flex items-center gap-2">
                    <span>{competitor.name}</span>
                    {/* <Badge 
                      variant={competitor.status === "ongoing" ? "default" : "secondary"}
                      className={competitor.status === "ongoing" ? "bg-green-100 text-green-800" : "bg-gray-100 text-gray-800"}
                    >
                      {competitor.status}
                    </Badge> */}
                  </div>
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {data.map((item: ProtocolItem, index: number) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{item.element}</TableCell>
                <TableCell className="font-medium text-purple-600">{item.yourTrial}</TableCell>
                {filteredCompetitors.map((competitor, compIndex) => (
                  <TableCell key={compIndex}>
                    {getCompetitorData(item, compIndex)}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>

        {/* <div className="mt-4 space-y-2">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between text-sm">
              <span className="font-medium">{item.element}:</span>
              <div className="flex items-center gap-2">
                <span className="text-xs text-muted-foreground">{item.difference}</span>
                <Badge
                  variant={
                    item.impact === "positive" ? "success" : item.impact === "neutral" ? "outline" : "destructive"
                  }
                  className={item.impact === "neutral" ? "border-blue-500 text-blue-700" : ""}
                >
                  {item.impact}
                </Badge>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 text-xs text-muted-foreground">
          <span className="font-medium">Methodology: </span>
          {methodology}
        </div> */}
      </CardContent>
    </Card>
  )
}
