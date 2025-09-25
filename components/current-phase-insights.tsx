"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Clock, FileText, TrendingUp, BarChart3 } from "lucide-react"
import { useTrialContext } from "./trial-selector"

// Define trial-specific insights
const trialInsightsData = {
  recharge1: {
    intelligence: [
      {
        icon: Clock,
        title: "Enrollment Pace",
        description:
          "Current enrolment rate is ~0.27patients/site/month vs. industry average of ~0.22patients/site/month for HS trials. This is 20% faster than average.",
      },
      {
        icon: FileText,
        title: "Protocol Adherence",
        star:false,
        description:
          "Industry benchmarks indicate that protocol adherence rates in Phase 3 dermatology trials average around 85–88%, with adherence impacted by factors such as complex visit schedules and multiple endpoints.",
      },
      {
        icon: TrendingUp,
        title: "Site Selection Metrics",
        description:
          "Out of 113 selected sites, 56 lack prior experience in Hidradenitis Suppurativa (HS) trials, and among them, 24 have no demonstrated history of successful trial completion—highlighting a significant enrollment risk. Additionally, 62.5% of the U.S. sites have a documented track record of poor past performance, further compounding the likelihood of recruitment delays.",
      },
      {
        icon: BarChart3,
        title: "Enrollment Projection",
        description: "Current trajectory suggests enrollment completion by Q2 2027, but lags behind the median HS trial duration of ~20–22 months (e.g., SUNRISE completed in ~18 months).",
      },
    ],
    benchmarks: [
      {
        icon: Clock,
        title: "Time Benchmarks",
        description:
          "Similar HS Phase 3 trials typically take 18-24 months for enrollment completion. RECHARGE 1 is on track for 20-24 months enrollment period.",
      },
      {
        icon: FileText,
        title: "Quality Benchmarks",
        star:false,
        description:
          "In Phase 3 HS trials, data query rates typically average 12.3%, while protocol deviation rates hover around 7.5–8.2%. These values are often influenced by complex protocols and decentralized data capture environments.",
      },
      {
        icon: AlertCircle,
        title: "Efficiency Benchmarks",
        star:false,
        description:
          "The average screen failure rate in Phase 3 HS trials is ~30–35%, primarily due to narrow eligibility criteria and comorbid dermatological conditions. Protocol streamlining or AI-based pre-screening tools have shown reductions of 5–8 percentage points in recent trials.",
      },
      {
        icon: TrendingUp,
        title: "Performance Benchmarks",
        star:false,
        description:
          "Site activation times in Phase 3 HS studies average ~105–115 days, with faster activation seen in trials using centralized feasibility assessments. Enrollment rates average ~0.22–0.25 patients/site/month, though optimized trials leveraging digital recruitment strategies (e.g., BE HEARD) have reported up to ~0.30 patients/site/month.",
      },
    ],
    methodology:
      "Benchmarks derived from analysis of 17 Phase 3 completed hidradenitis suppurativa trials, including PIONEER I/II (Adalimumab), SUNSHINE/SUNRISE (Secukinumab), and BE HEARD I/II (Bimekizumab).",
  },
  recharge2: {
    intelligence: [
      {
        icon: Clock,
        title: "Enrollment Pace",
        description:
          "Current enrollment rate is 1.5 patients/site/month vs. industry average of 1.5 for HS trials. This is on par with average.",
      },
      {
        icon: FileText,
        title: "Protocol Adherence",
        description:
          "Screen failure rate is 30% vs. 30% industry average for HS trials. Protocol complexity score is 7.0 (scale 1-10).",
      },
      {
        icon: TrendingUp,
        title: "Site Performance",
        description: "Top 2 sites (Stanford, UCSF) are 30% more efficient than others. Consider resource reallocation.",
      },
      {
        icon: BarChart3,
        title: "Enrollment Projection",
        description: "Current trajectory suggests completion of enrollment by Jan 2026, aligned with target timeline.",
      },
    ],
    benchmarks: [
      {
        icon: Clock,
        title: "Time Benchmarks",
        description:
          "Similar HS Phase 3 trials typically take 18-24 months for enrollment completion. RECHARGE 2 is on track for 19-month enrollment period.",
      },
      {
        icon: FileText,
        title: "Quality Benchmarks",
        description:
          "Data query rate is 9.0% vs. industry average of 12.3% for similar HS trials. Protocol deviation rate is 5.5% vs. 7.8% average.",
      },
      {
        icon: AlertCircle,
        title: "Efficiency Benchmarks",
        description:
          "Screen failure rate is 30% vs. 30% industry average for HS trials. This is on par with industry average.",
      },
      {
        icon: TrendingUp,
        title: "Performance Benchmarks",
        description:
          "Site activation time is 90 days vs. 110 days industry average. Enrollment rate is 1.5 vs. 1.5 patients/site/month average.",
      },
    ],
    methodology:
      "Benchmarks derived from analysis of 5 Phase 3 hidradenitis suppurativa trials completed between 2015-2023, including PIONEER I/II (Adalimumab), SUNSHINE (Secukinumab), and BE HEARD I (Bimekizumab).",
  },
  actfirst: {
    intelligence: [
      {
        icon: Clock,
        title: "Enrollment Pace",
        description:
          "Current enrollment rate is 0.8 patients/site/month vs. industry average of 1.0 for mCRPC trials. This is 20% slower than average.",
      },
      {
        icon: FileText,
        title: "Protocol Adherence",
        description:
          "Screen failure rate is 40% vs. 35% industry average for PSMA-targeted trials. Protocol complexity score is 8.5 (scale 1-10).",
      },
      {
        icon: TrendingUp,
        title: "Site Performance",
        description:
          "Top site (MD Anderson) is 50% more efficient than others. Consider resource reallocation and best practice sharing.",
      },
      {
        icon: BarChart3,
        title: "Enrollment Projection",
        description: "Current trajectory suggests completion of enrollment by Dec 2026, aligned with target timeline.",
      },
    ],
    benchmarks: [
      {
        icon: Clock,
        title: "Time Benchmarks",
        description:
          "Similar mCRPC Phase 3 trials typically take 24-36 months for enrollment completion. AcTFirst is on track for 30-month enrollment period.",
      },
      {
        icon: FileText,
        title: "Quality Benchmarks",
        description:
          "Data query rate is 10.5% vs. industry average of 14.3% for similar mCRPC trials. Protocol deviation rate is 6.2% vs. 8.8% average.",
      },
      {
        icon: AlertCircle,
        title: "Efficiency Benchmarks",
        description:
          "Screen failure rate is 40% vs. 35% industry average for PSMA-targeted trials. Consider protocol simplification or enhanced screening tools.",
      },
      {
        icon: TrendingUp,
        title: "Performance Benchmarks",
        description:
          "Site activation time is 105 days vs. 100 days industry average. Enrollment rate is 0.8 vs. 1.0 patients/site/month average.",
      },
    ],
    methodology:
      "Benchmarks derived from analysis of 7 Phase 3 mCRPC trials completed between 2017-2023, including VISION (Pluvicto), PSMAfore (Pluvicto), SPLASH (PNT2002), and TALAPRO-2 (Talazoparib).",
  },
}

export function CurrentPhaseInsights() {
  const { selectedTrial } = useTrialContext()
  const insights = trialInsightsData[selectedTrial.id]

  return (
    <Card
    tooltipContent={{
     
      description: `Critical intelligence for ${selectedTrial.name}`
    }}
    >
      <CardHeader>
        <CardTitle>Current Phase Insights</CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="intelligence">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="intelligence">Intelligence</TabsTrigger>
            <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
          </TabsList>
          <TabsContent value="intelligence" className="space-y-4 mt-4">
            <div className="space-y-4">
            {insights.intelligence.map((item, index) => (
                   <div key={index} className="flex items-start gap-4">
                  <item.icon className="h-5 w-5 min-w-[20px] min-h-[20px] text-purple-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">{item.title} {item.star && <span className="text-red-600">*</span>}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="benchmarks" className="space-y-4 mt-4">
            <div className="space-y-4">
              {insights.benchmarks.map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <item.icon className="h-5 w-5 min-w-[20px] min-h-[20px] text-purple-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium">{item.title} {item.star && <span className="text-red-600">*</span>}</h4>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
        <div className="mt-4 text-xs text-muted-foreground">
          <span className="font-medium">Source: </span>
          {insights.methodology}
        </div>
      </CardContent>
    </Card>
  )
}
