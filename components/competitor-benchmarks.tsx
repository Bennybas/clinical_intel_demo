"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { useTrialContext } from "./trial-selector"
import { useState } from "react"

// Define types for better TypeScript support
interface CompetitorTrial {
  name: string
  status: "ongoing" | "completed"
  data: string
}

interface BenchmarkItem {
  metric: string
  yourValue: string | number
  competitors: CompetitorTrial[]
  status: string
}

// Define competitor benchmark data with trial status
const benchmarkData: Record<string, BenchmarkItem[]> = {
  recharge1: [
    {
      metric: "Enrollment Rate (patients/month)",
      yourValue: "22.2",
      competitors: [
        { name: "PIONEER I (Adalimumab)", status: "completed", data: "18.1" },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "28.3" },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "27.2" },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "-" }
      ],
      status: "-",
    },
    {
      metric: "Protocol Amendments",
      yourValue: 0,
      competitors: [
        { name: "PIONEER I (Adalimumab)", status: "completed", data: "2" },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "5" },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "2" },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "1" }
      ],
      status: "competitive",
    },
    {
      metric: "Screen Failure Rate* (%)",
      yourValue: "-",
      competitors: [
        { name: "PIONEER I (Adalimumab)", status: "completed", data: "-" },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "-" },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "-" },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "-" }
      ],
      status: "-",
    },
    {
      metric: "Site Activation Time* (days)",
      yourValue: "-",
      competitors: [
        { name: "PIONEER I (Adalimumab)", status: "completed", data: "-" },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "-" },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "-" },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "-" }
      ],
      status: "-",
    },
    {
      metric: "Protocol Complexity (%)",
      yourValue: "MODERATELY HIGH",
      competitors: [
        { name: "PIONEER I (Adalimumab)", status: "completed", data: "VERY LOW" },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "VERY HIGH" },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "VERY LOW" },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "MODERATELY HIGH" }
      ],
      status: "competitive",
    },
  ],
  recharge2: [
    {
      metric: "Enrollment Rate (patients/site/month)",
      yourValue: 0.7,
      competitors: [
        { name: "PIONEER I/II (Adalimumab)", status: "completed", data: "1.2 " },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "0.9 " },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "1.0 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "0.8 " }
      ],
      status: "caution",
    },
    {
      metric: "Protocol Amendments",
      yourValue: 0,
      competitors: [
        { name: "PIONEER I/II (Adalimumab)", status: "completed", data: "2 " },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "1 " },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "1 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "0 " }
      ],
      status: "competitive",
    },
    {
      metric: "Screen Failure Rate (%)",
      yourValue: 30,
      competitors: [
        { name: "PIONEER I/II (Adalimumab)", status: "completed", data: "28 " },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "30 " },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "35 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "32 " }
      ],
      status: "competitive",
    },
    {
      metric: "Site Activation Time (days)",
      yourValue: 90,
      competitors: [
        { name: "PIONEER I/II (Adalimumab)", status: "completed", data: "110 " },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "85 " },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "90 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "95 " }
      ],
      status: "competitive",
    },
    {
      metric: "Protocol Complexity Score",
      yourValue: 7.0,
      competitors: [
        { name: "PIONEER I/II (Adalimumab)", status: "completed", data: "6.8 " },
        { name: "BE HEARD I (Bimekizumab)", status: "completed", data: "7.5 " },
        { name: "SUNRISE (Secukinumab)", status: "completed", data: "7.0 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "6.5 " }
      ],
      status: "competitive",
    },
  ],
  actfirst: [
    {
      metric: "Enrollment Rate (patients/site/month)",
      yourValue: 0.6,
      competitors: [
        { name: "VISION (Pluvicto)", status: "completed", data: "0.8 " },
        { name: "SPLASH (PNT2002/POINT)", status: "completed", data: "0.7 " },
        { name: "TALAPRO-2 (Talazoparib/Pfizer)", status: "completed", data: "0.9 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "0.7 " }
      ],
      status: "caution",
    },
    {
      metric: "Protocol Amendments",
      yourValue: 0,
      competitors: [
        { name: "VISION (Pluvicto)", status: "completed", data: "1 " },
        { name: "SPLASH (PNT2002/POINT)", status: "completed", data: "0 " },
        { name: "TALAPRO-2 (Talazoparib/Pfizer)", status: "completed", data: "2 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "1 " }
      ],
      status: "competitive",
    },
    {
      metric: "Screen Failure Rate (%)",
      yourValue: 40,
      competitors: [
        { name: "VISION (Pluvicto)", status: "completed", data: "35 " },
        { name: "SPLASH (PNT2002/POINT)", status: "completed", data: "38 " },
        { name: "TALAPRO-2 (Talazoparib/Pfizer)", status: "completed", data: "30 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "36 " }
      ],
      status: "caution",
    },
    {
      metric: "Site Activation Time (days)",
      yourValue: 105,
      competitors: [
        { name: "VISION (Pluvicto)", status: "completed", data: "100 " },
        { name: "SPLASH (PNT2002/POINT)", status: "completed", data: "110 " },
        { name: "TALAPRO-2 (Talazoparib/Pfizer)", status: "completed", data: "90 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "105 " }
      ],
      status: "competitive",
    },
    {
      metric: "Protocol Complexity Score",
      yourValue: 8.5,
      competitors: [
        { name: "VISION (Pluvicto)", status: "completed", data: "8.0 " },
        { name: "SPLASH (PNT2002/POINT)", status: "completed", data: "8.2 " },
        { name: "TALAPRO-2 (Talazoparib/Pfizer)", status: "completed", data: "7.5 " },
        { name: "STOP-HS LTE (Povorcitinib)", status: "ongoing", data: "8.0 " }
      ],
      status: "caution",
    },
  ],
}

// Define methodology information
const methodologyInfo: Record<string, string> = {
  recharge1:
    "Data sourced from ClinicalTrials.gov, published literature, and Tufts CSDD benchmarking database. Protocol complexity score calculated using Tufts CSDD methodology (scale 1-10, higher = more complex).",
  recharge2:
    "Data sourced from ClinicalTrials.gov, published literature, and Tufts CSDD benchmarking database. Protocol complexity score calculated using Tufts CSDD methodology (scale 1-10, higher = more complex).",
  actfirst:
    "Data sourced from ClinicalTrials.gov, published literature, and Tufts CSDD benchmarking database. Protocol complexity score calculated using Tufts CSDD methodology (scale 1-10, higher = more complex).",
}

export function CompetitorBenchmarks() {
  const { selectedTrial } = useTrialContext()
  const data = benchmarkData[selectedTrial.id] || []
  const methodology = methodologyInfo[selectedTrial.id] || ""
  
  // State for filter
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

  // Filter competitors based on selected filters
  const getFilteredCompetitors = (competitors: CompetitorTrial[]) => {
    if (selectedFilters.length === 0) {
      return competitors
    }
    return competitors.filter(competitor => 
      selectedFilters.includes(competitor.status)
    )
  }

  return (
    <Card
    tooltipContent={{
     
      description: "Direct comparison with competitor trials."
    }}
    >
      
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Competitive Benchmarks</CardTitle>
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
        <div className="rounded-md border overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[180px]">Metric</TableHead>
                <TableHead>{selectedTrial.name}</TableHead>
                {data.length > 0 && getFilteredCompetitors(data[0].competitors).map((competitor, index) => (
                  <TableHead key={index}>{competitor.name}</TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((item: BenchmarkItem, index: number) => {
                const filteredCompetitors = getFilteredCompetitors(item.competitors)
                return (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{item.metric}</TableCell>
                    <TableCell className="font-medium text-purple-600">{item.yourValue}</TableCell>
                    {filteredCompetitors.map((competitor, compIndex) => (
                      <TableCell key={compIndex}>{competitor.data}</TableCell>
                    ))}
                  </TableRow>
                )
              })}
            </TableBody>
          </Table>
        </div>
        {/* <div className="mt-4 text-xs text-muted-foreground">
          <span className="font-medium">Benchmark Status: </span>
          <Badge variant="outline" className="ml-1 border-green-500 text-green-700">
            Leading
          </Badge>{" "}
          - Top performer,{" "}
          <Badge variant="outline" className="ml-1 border-blue-500 text-blue-700">
            Competitive
          </Badge>{" "}
          - Within industry average,{" "}
          <Badge variant="outline" className="ml-1 border-amber-500 text-amber-700">
            Caution
          </Badge>{" "}
          - Below average
        </div> */}
        {/* <div className="mt-2 text-xs text-muted-foreground">
          <span className="font-medium">Methodology: </span>
          {methodology}
        </div> */}
      </CardContent>
    </Card>
  )
}
