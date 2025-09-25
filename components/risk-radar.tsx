"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { AlertTriangle, ExternalLink, ChevronDown, ChevronRight } from "lucide-react"
import { useTrialContext } from "./trial-selector"
import { useState } from "react"

// Define types for better TypeScript support
interface RiskUrl {
  name: string
  url: string
}

interface RiskItem {
  name: string
  level: "high" | "medium" | "low"
  impact: string
  description: string
  benchmark: string
  mitigation: string
  url?: RiskUrl[]
}

interface RiskItemsData {
  [key: string]: RiskItem[]
}

// Define trial-specific risk data
const riskItemsData: RiskItemsData = {
  recharge1: [
    {
      name: "Enrollment Pace",
      level: "high",
      impact: "Timeline",
      description: "The current enrolment rate stands at approximately 22.2 patients per month—about 5% below the benchmark rate of 23.9 patients/month observed in comparable Phase 3 HS trials. If RECHARGE-1's enrollment rate is not increased, its recruitment may span 2+ years, potentially beyond planned timelines. Typically phase 3 HS trials have taken 18-24 months for enrollment completion.",
      benchmark: "28% of sites in Phase 3 HS trials report similar delays (AACT + literature from SUNSHINE, BE HEARD)",
      mitigation: "Deploy country-specific SWAT teams to fast-track ethics and contract execution",
      url: [
        {
          name: "Enrollment Pace",
          url: "https://teams.microsoft.com/l/message/19:21f4499d-f081-407b-b653-7e8a1b12ae04_47d655cb-7f4a-40b1-98b0-8655101c1446@unq.gbl.spaces/1752745697955?context=%7B%22contextType%22%3A%22chat%22%7D",
        },
      ],
    },
    {
      name: "Dropout Trends",
      level: "medium",
      impact: "Enrollment",
      description: "HS trials typically see significant attrition due to chronic pain and long follow-up.  Benchmark trials report ∼15–25% attrition by 52 weeks.  (E.g. in secukinumab SUNSHINE/SUNRISE, about 34% in placebo and ~42–46% in active groups achieved response at week 52 implying some dropouts; PIONEER had similar retention issues.) Without trial-specific dropout data, we rely on general data: about 25% of long-term trial participants drop out. RECHARGE-1's longer 76-week span suggests an attrition risk at least as high, potentially exceeding BE HEARD (48-week) or SUN (52-week) trial rates.",
      benchmark: "Competitive trials result in 22–27% enrollment slowdown on average",
      mitigation: "Focus expansion in LATAM and Eastern Europe where trial density is low",
      url: [
        {
          name: "PubMed",
          url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10003583/#:~:text=On%20average%2C%2025,survey%20assessing%20the%20challenges%20in"
        },
      ],
    },
    {
      name: "Geographic/Site Dispersion",
      level: "medium",
      impact: "Site Performance",
      description: "RECHARGE-1's 82 sites across ~15 countries is slightly denser than PIONEER (101 sites/14 countries for 633 pts) but far smaller than secukinumab's 219 sites/40 countries. Fewer countries reduces regulatory overhead, but 82 sites is still broad and requires distributed management. Notably, all RECHARGE-1 sites listed are enrolling (vs some HS trials that closed sites). The concentration in North America (32 US sites) and Europe may help speed, but reliance on many midsized sites (versus a few high-enrolling centers) can slow per-site recruitment and complicate oversight.",
      benchmark: "Similar complexity in BE HEARD led to 30–35% screen failure rates",
      mitigation: "Launch virtual PI protocol walkthroughs + use e-screening decision support tools",
      url: [
        {
          name: "2minutemedicine",
          url: "https://www.2minutemedicine.com/adalimumab-use-results-in-high-clinical-response-rate-in-hidradenitis-suppurativa/#:~:text=In,Outcomes%20were%20analyzed%20in%20an",
        },
      ],
    },
    {
      name: "Trial Burden",
      level: "medium",
      impact: "Data Integrity",
      description: "RECHARGE-1 imposes high participant burden.  The total exposure is ~68 weeks of treatment (plus 8 weeks screening/follow-up)novartis.com.  In contrast, PIONEER used 12+24, BE HEARD I/II ~48 , SUNSHINE/SUNRISE 52 . Thus, RECHARGE-1 is substantially longer, which may challenge retention. On the other hand, remibrutinib is oral (vs competitors' injections), potentially easing patient convenience. Still, double-dummy dosing and likely frequent visits compound workload. Overall, RECHARGE-1's design represents a heavier patient/operational burden than benchmark trials.",
      benchmark: "HS trials show 15–20% dropout over 52-week+ durations",
      mitigation: "Mobile-based patient reminders and remote visit options planned for long-term follow-up",
      url: [
        {
          name: "PubMed",
          url: "https://pubmed.ncbi.nlm.nih.gov/36746171/#:~:text=Interpretation%3A%20%20When%20given%20every,to%2052%20weeks%20of%20treatment"
        },
      ],
    },
    {
      name: "Competing Trial Risk",
      level:"low",
      impact:"Enrollment",
      description:"Only 2 of the 82 sites involved in RECHARGE‑1 currently host active competing trials, which may marginally affect patient availability and contribute to enrollment delays. While the immediate impact appears limited, it is important to note that competitive trials typically lead to a 22–27% slowdown in enrollment rates on average, underscoring the need for ongoing vigilance and site-level risk monitoring.",
      benchmark:"Competitive trials result in 22–27% enrollment slowdown on average",
      mitigation:"Focus expansion in LATAM and Eastern Europe where trial density is low",
      url:[
        
      ]
    }
  ],
  recharge2: [
    {
      name: "Site Activation Delays",
      level: "high",
      impact: "Timeline",
      description: "40% of planned sites are experiencing >60-day delays in regulatory/contract approvals",
      benchmark: "28% of sites in Phase 3 HS trials report similar delays (AACT + literature from SUNSHINE, BE HEARD)",
      mitigation: "Deploy country-specific SWAT teams to fast-track ethics and contract execution",
    },
    {
      name: "Competing Trial Impact",
      level: "medium",
      impact: "Enrollment",
      description: "Secukinumab (SUNSHINE), Bimekizumab (BE HEARD) still recruiting in EU and NA, affecting access to experienced HS centers",
      benchmark: "Competitive trials result in 22–27% enrollment slowdown on average",
      mitigation: "Focus expansion in LATAM and Eastern Europe where trial density is low",
    },
    {
      name: "Protocol Complexity",
      level: "medium",
      impact: "Site Performance",
      description: "Multi-arm 68-week design with long-term open-label follow-up increases deviation risk",
      benchmark: "Similar complexity in BE HEARD led to 30–35% screen failure rates",
      mitigation: "Launch virtual PI protocol walkthroughs + use e-screening decision support tools",
    },
    {
      name: "Patient Retention",
      level: "low",
      impact: "Data Integrity",
      description: "Projected 18% dropout based on current trends; aligns with historical HS trial norms",
      benchmark: "HS trials show 15–20% dropout over 52-week+ durations",
      mitigation: "Mobile-based patient reminders and remote visit options planned for long-term follow-up",
    },
  ],
  actfirst: [
    {
      name: "Site Activation Delays",
      level: "high",
      impact: "Timeline",
      description: "40% of planned sites are experiencing >60-day delays in regulatory/contract approvals",
      benchmark: "28% of sites in Phase 3 HS trials report similar delays (AACT + literature from SUNSHINE, BE HEARD)",
      mitigation: "Deploy country-specific SWAT teams to fast-track ethics and contract execution",
    },
    {
      name: "Competing Trial Impact",
      level: "medium",
      impact: "Enrollment",
      description: "Secukinumab (SUNSHINE), Bimekizumab (BE HEARD) still recruiting in EU and NA, affecting access to experienced HS centers",
      benchmark: "Competitive trials result in 22–27% enrollment slowdown on average",
      mitigation: "Focus expansion in LATAM and Eastern Europe where trial density is low",
    },
    {
      name: "Protocol Complexity",
      level: "medium",
      impact: "Site Performance",
      description: "Multi-arm 68-week design with long-term open-label follow-up increases deviation risk",
      benchmark: "Similar complexity in BE HEARD led to 30–35% screen failure rates",
      mitigation: "Launch virtual PI protocol walkthroughs + use e-screening decision support tools",
    },
    {
      name: "Patient Retention",
      level: "low",
      impact: "Data Integrity",
      description: "Projected 18% dropout based on current trends; aligns with historical HS trial norms",
      benchmark: "HS trials show 15–20% dropout over 52-week+ durations",
      mitigation: "Mobile-based patient reminders and remote visit options planned for long-term follow-up",
    },
  ],
}

export function RiskRadar() {
  const { selectedTrial } = useTrialContext()
  const riskItems = riskItemsData[selectedTrial.id] || []
  const [openItems, setOpenItems] = useState<Set<number>>(new Set())

  const toggleItem = (index: number) => {
    const newOpenItems = new Set(openItems)
    if (newOpenItems.has(index)) {
      newOpenItems.delete(index)
    } else {
      newOpenItems.add(index)
    }
    setOpenItems(newOpenItems)
  }

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case "high":
        return "text-red-500 bg-red-50 border-red-200"
      case "medium":
        return "text-amber-500 bg-amber-50 border-amber-200"
      case "low":
        return "text-green-500 bg-green-50 border-green-200"
      default:
        return "text-gray-500 bg-gray-50 border-gray-200"
    }
  }

  const getRiskLevelBg = (level: string) => {
    switch (level) {
      case "high":
        return "bg-gradient-to-r from-red-50 to-red-100"
      case "medium":
        return "bg-gradient-to-r from-amber-50 to-amber-100"
      case "low":
        return "bg-gradient-to-r from-green-50 to-green-100"
      default:
        return "bg-gradient-to-r from-gray-50 to-gray-100"
    }
  }

  return (
    <Card 
    tooltipContent={
     {
      description:"Early warnings and benchmarked risk assessment"
     } 
    }
    >
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-xl font-semibold text-gray-800">
          <div className="p-2 rounded-lg bg-gradient-to-br from-purple-500 to-blue-600">
            <AlertTriangle className="h-5 w-5 text-white" />
          </div>
          Risk Radar
        </CardTitle>
          {/* <CardDescription className="text-gray-600">
            Early warnings and benchmarked risk assessment
        </CardDescription> */}
      </CardHeader>
      <CardContent className="pt-0">
        <div className="space-y-3">
          {riskItems.map((risk, index) => (
            <Collapsible
              key={index}
              open={openItems.has(index)}
              onOpenChange={() => toggleItem(index)}
            >
              <div className={`rounded-xl border transition-all duration-300 hover:shadow-md ${getRiskLevelBg(risk.level)}`}>
                <CollapsibleTrigger asChild>
                  <button className="w-full p-4 text-left focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 rounded-xl transition-all duration-200 hover:bg-white/50">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg border ${getRiskLevelColor(risk.level)}`}>
                          <AlertTriangle className="h-4 w-4" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-gray-800">{risk.name}</h4>
                          <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 font-medium">
                          Impact: 
                            <Badge
                              variant={risk.level === "high" ? "destructive" : risk.level === "medium" ? "default" : "outline"}
                              className="text-xs font-medium"
                            >
                              {risk.level.toUpperCase()}
                            </Badge>
                            {/* <span className="text-xs text-gray-500 font-medium">Impact: {risk.impact}</span> */}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="text-xs text-gray-500 bg-white/70 px-2 py-1 rounded-full">
                          {openItems.has(index) ? "Hide Details" : "View Details"}
                        </div>
                        {openItems.has(index) ? (
                          <ChevronDown className="h-5 w-5 text-gray-500 transition-transform duration-200" />
                        ) : (
                          <ChevronRight className="h-5 w-5 text-gray-500 transition-transform duration-200" />
                        )}
                      </div>
                    </div>
                  </button>
                </CollapsibleTrigger>
                
                <CollapsibleContent className="overflow-hidden">
                  <div className="px-4 pb-4 space-y-4">
                    <div className="pt-2 border-t border-gray-200/50">
                      <div className="space-y-3">
                        <div>
                          <h5 className="text-sm font-semibold text-gray-700 mb-2">Description</h5>
                          <p className="text-sm text-gray-600 leading-relaxed">{risk.description}</p>
                        </div>
                        
                        {/* <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div className="bg-white/70 rounded-lg p-3 border border-gray-200/50">
                            <h5 className="text-sm font-semibold text-purple-700 mb-1">Benchmark</h5>
                            <p className="text-xs text-gray-600">{risk.benchmark}</p>
                          </div>
                          
                          <div className="bg-white/70 rounded-lg p-3 border border-gray-200/50">
                            <h5 className="text-sm font-semibold text-blue-700 mb-1">Mitigation Strategy</h5>
                            <p className="text-xs text-gray-600">{risk.mitigation}</p>
                          </div>
                        </div> */}

                        {risk.url && risk.url.length > 0 && (
                          <div className="bg-white/70 rounded-lg p-3 border border-gray-200/50">
                            <h5 className="text-sm font-semibold text-gray-700 mb-2">References</h5>
                            <div className="flex flex-wrap gap-2">
                              {risk.url.map((link, idx) => (
                                <a
                                  key={idx}
                                  href={link.url}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-2 text-xs px-3 py-2 rounded-lg border border-purple-200 bg-white text-purple-600 hover:bg-purple-600 hover:text-white transition-all duration-200 hover:shadow-sm"
                                >
                                  <span>{link.name}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </a>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </CollapsibleContent>
              </div>
            </Collapsible>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
