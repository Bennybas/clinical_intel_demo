"use client"
import { Badge } from "@/components/ui/badge"
import { useTrialContext } from "./trial-selector"
import { useEffect, useState } from "react"
import { ExternalLink } from "lucide-react"

// Define types for better TypeScript support
type TrialStatus = "Active" | "Recruiting" | "Completed" | "Approved" | "Active,Not Recruiting"  
type TrialPhase = "Phase 1" | "Phase 2" | "Phase 3" | "Approved"

interface CompetitorTrial {
  id: string
  company: string
  name: string
  drug: string
  phase: TrialPhase
  status: TrialStatus
  startDate: string
  estimatedCompletion: string
  notes: string
  progress: number
}

// Define competitor trial data
const competitorTrialData: Record<string, CompetitorTrial[]> = {
  recharge1: [
    {
      id: "NCT01468207",
      company: "AbbVie",
      name: "PIONEER I",
      drug: "Adalimumab (Humira)",
      phase: "Phase 3",
      status: "Completed",
      startDate: "Nov 2011",
      estimatedCompletion: "Jan 2014",
      notes: "Post‑hoc analyses show adalimumab significantly reduces systemic inflammatory biomarkers (e.g., NLR, PLR) by Week 12 in moderate‑to‑severe hidradenitis suppurativa patients.",
      progress: 100,
    },
    {
      id: "NCT04242446",
      company: "UCB Biopharma",
      name: "BE HEARD I",
      drug: "Bimekizumab",
      phase: "Phase 3",
      status: "Completed",
      startDate: "Feb 2020",
      estimatedCompletion: "Feb 2023",
      notes: "FDA has approved Bimzelx® (bimekizumab‑bkzx) for moderate‑to‑severe hidradenitis suppurativa, supported by phase 3 BE HEARD I/II efficacy data published in The Lancet.",
      progress: 100,
    },
    {
      id: "NCT06212999",
      company: "Incyte Corporation",
      name: "STOP-HS LTE",
      drug: "Povorcitinib",
      phase: "Phase 3",
      status: "Recruiting",
      startDate: "Jan 2024",
      estimatedCompletion: "Dec 2026",
      notes: "Povorcitinib (INCB54707) is in a long-term extension trial for moderate-to-severe hidradenitis suppurativa; NDA filing expected late 2025, supported by strong Phase 3 results and expert endorsements.",
      progress: 48.93,
    },
    {
      id: "NCT06411379",
      company: "MoonLake Immunotherapeutics AG",
      name: "",
      drug: "Sonelokimab",
      phase: "Phase 3",
      status: "Active,Not Recruiting",
      startDate: "May 2024",
      estimatedCompletion: "June 2026",
      notes: "Study to Evaluate the Efficacy and Safety of Subcutaneous Sonelokimab Compared With Placebo in Adult Participants With Moderate to Severe Hidradenitis Suppurativa",
      progress: 61.1,
    },
    {
      id: "NCT03713632",
      company: "Novartis Pharmaceuticals",
      name: "SUNRISE",
      drug: "Secukinumab",
      phase: "Phase 3",
      status: "Completed",
      startDate: "Feb 2019",
      estimatedCompletion: "Jul 2022",
      notes: "A post‑hoc pooled analysis reported that secukinumab significantly reduced draining tunnels and improved psychiatric comorbidities in HS patients from SUNSHINE/SUNRISE trials.",
      progress: 100,
    },
    {
      id: "NCT04762277",
      company: "Boehringer Ingelheim",
      name: "",
      drug: "Spesolimab",
      phase: "Phase 2",
      status: "Completed",
      startDate: "Apr 2021",
      estimatedCompletion: "Apr 2022",
      notes: "A 12-week proof‑of‑concept trial showed spesolimab reduced lesion and draining tunnel counts with a favorable safety profile in moderate‑to‑severe HS.",
      progress: 100,
    },
    {
      id: "NCT05889182",
      company: "AbbVie",
      name: "",
      drug: "Step-Up HS",
      phase: "Phase 3",
      status: "Recruiting",
      startDate: "June 2023",
      estimatedCompletion: "Mar 2028",
      notes: "STEP-UP HS is a Phase 3, randomized, double-blind, placebo-controlled study evaluating the efficacy and safety of upadacitinib in adult patients with moderate to severe hidradenitis suppurativa. The trial aims to assess HiSCR response and long-term safety of upadacitinib, a JAK inhibitor, in this population.",
      progress: 45.68,
    },
    {
      id: "NCT06855498",
      company: "Incyte Corporation",
      name: "",
      drug: "STOP-LTR",
      phase: "Phase 3",
      status: "Recruiting",
      startDate: "Feb 2025",
      estimatedCompletion: "Feb 2028",
      notes: "STOP-LTR is a Phase 3, multicenter, randomized, double-blind, placebo-controlled study evaluating the long-term safety and efficacy of povorcitinib in participants with moderate to severe hidradenitis suppurativa. The trial is designed as a long-term extension for patients who have completed previous STOP-HS studies.",
      progress: 15.07
    },
    {
      "id": "NCT01635764",
      "company": "AbbVie",
      "name": "",
      "drug": "PIONEER (OLE)",
      "phase": "Phase 3",
      "status": "Completed",
      "startDate": "Apr 2012",
      "estimatedCompletion": "Aug 2016",
      "notes": "Open-label extension of the PIONEER Phase 3 study evaluating long-term safety and efficacy in hidradenitis suppurativa patients by AbbVie.",
      "progress": 100
    },
    {
      "id": "NCT04242498",
      "company": "UCB Pharma",
      "name": "Bimekizumab ",
      "drug": "BE HEARD II",
      "phase": "Phase 3",
      "status": "Completed",
      "startDate": "Mar 2020",
      "estimatedCompletion": "Sep 2022",
      "notes": "Phase 3 BE HEARD II trial by UCB Pharma investigating targeted therapies in patients with hidradenitis suppurativa.",
      "progress": 100
    },
    {
      "id": "NCT03713619",
      "company": "Novartis",
      "name": "Secukinumab ",
      "drug": "SUNSHINE",
      "phase": "Phase 3",
      "status": "Completed",
      "startDate": "Jan 2019",
      "estimatedCompletion": "Jul 2022",
      "notes": "SUNSHINE Phase 3 clinical trial conducted by Novartis assessing novel interventions in hidradenitis suppurativa management.",
      "progress": 100
    },
    {
      "id": "NCT03713632",
      "company": "Novartis",
      "name": "Secukinumab ",
      "drug": "SUNRISE",
      "phase": "Phase 3",
      "status": "Completed",
      "startDate": "Feb 2019",
      "estimatedCompletion": "Jul 2022",
      "notes": "SUNRISE Phase 3 study by Novartis evaluating advanced treatment options for patients with hidradenitis suppurativa.",
      "progress": 100
    },
    {
      "id": "NCT01468233",
      "company": "AbbVie",
      "name": "Adalimumab ",
      "drug": "PIONEER II",
      "phase": "Phase 3",
      "status": "Completed",
      "startDate": "Nov 2011",
      "estimatedCompletion": "Jul 2022",
      "notes": "PIONEER II Phase 3 trial conducted by AbbVie investigating treatment efficacy in moderate-to-severe hidradenitis suppurativa.",
      "progress": 100
    }
  
  ],
  recharge2: [
    {
      id: "NCT01468207",
      company: "AbbVie",
      name: "PIONEER I/II",
      drug: "Adalimumab (Humira)",
      phase: "Approved",
      status: "Completed",
      startDate: "Oct 2012",
      estimatedCompletion: "Sep 2016",
      notes: "FDA approved for moderate-to-severe HS in 2015, first approved therapy for HS",
      progress: 100,
    },
    {
      id: "NCT04242498",
      company: "UCB",
      name: "BE HEARD I",
      drug: "Bimekizumab",
      phase: "Phase 3",
      status: "Active",
      startDate: "Mar 2020",
      estimatedCompletion: "Dec 2024",
      notes: "IL-17A/F inhibitor, showed promising results in Phase 2",
      progress: 80,
    },
    {
      id: "NCT03713632",
      company: "Novartis",
      name: "SUNRISE",
      drug: "Secukinumab",
      phase: "Phase 3",
      status: "Active",
      startDate: "Jan 2019",
      estimatedCompletion: "Jun 2024",
      notes: "IL-17A inhibitor, from same sponsor as remibrutinib",
      progress: 90,
    },
    {
      id: "NCT04762277",
      company: "Boehringer Ingelheim",
      name: "KINDLER",
      drug: "Spesolimab",
      phase: "Phase 2",
      status: "Active",
      startDate: "Apr 2021",
      estimatedCompletion: "Mar 2025",
      notes: "Anti-IL-36 receptor antibody, novel mechanism for HS",
      progress: 70,
    },
  ],
  actfirst: [
    {
      id: "NCT03511664",
      company: "Novartis/AAA",
      name: "VISION",
      drug: "177Lu-PSMA-617 (Pluvicto)",
      phase: "Approved",
      status: "Completed",
      startDate: "Jun 2018",
      estimatedCompletion: "Oct 2022",
      notes: "FDA approved in 2022 for PSMA+ mCRPC after prior therapies",
      progress: 100,
    },
    {
      id: "NCT04689828",
      company: "Novartis/AAA",
      name: "PSMAfore",
      drug: "177Lu-PSMA-617 (Pluvicto)",
      phase: "Phase 3",
      status: "Active",
      startDate: "Oct 2020",
      estimatedCompletion: "Dec 2024",
      notes: "Evaluating earlier use of Pluvicto in mCRPC treatment sequence",
      progress: 85,
    },
    {
      id: "NCT04647526",
      company: "POINT Biopharma",
      name: "SPLASH",
      drug: "177Lu-PNT2002",
      phase: "Phase 3",
      status: "Active",
      startDate: "Dec 2020",
      estimatedCompletion: "Jun 2025",
      notes: "Alternative PSMA-targeted radiopharmaceutical therapy",
      progress: 75,
    },
    {
      id: "NCT05204927",
      company: "Isotopia",
      name: "ECLIPSE",
      drug: "177Lu-PSMA I&T",
      phase: "Phase 3",
      status: "Active",
      startDate: "Mar 2022",
      estimatedCompletion: "Dec 2025",
      notes: "Another PSMA-targeted radiopharmaceutical therapy",
      progress: 60,
    },
    {
      id: "NCT03395197",
      company: "Pfizer",
      name: "TALAPRO-2",
      drug: "Talazoparib + Enzalutamide",
      phase: "Phase 3",
      status: "Active",
      startDate: "Dec 2017",
      estimatedCompletion: "Sep 2024",
      notes: "PARP inhibitor combination, different mechanism than radiopharmaceuticals",
      progress: 90,
    },
  ],
}

// Define methodology information
const methodologyInfo: Record<string, string> = {
  recharge1:
    "Timeline data sourced from ClinicalTrials.gov and company press releases. Progress percentage calculated based on reported enrollment milestones and estimated completion dates.",
  recharge2:
    "Timeline data sourced from ClinicalTrials.gov and company press releases. Progress percentage calculated based on reported enrollment milestones and estimated completion dates.",
  actfirst:
    "Timeline data sourced from ClinicalTrials.gov, company press releases, and scientific publications. Progress percentage calculated based on reported enrollment milestones and estimated completion dates.",
}

// Dummy news data for the banner
const newsData = [
  {
    id: 1,
    title: "FDA Fast Track Designation for Novel HS Treatment",
    company: "Incyte Corporation",
    timestamp: "2 hours ago",
    category: "Regulatory",
  },
  {
    id: 2,
    title: "Phase 3 Results Show 85% Reduction in Lesion Count",
    company: "UCB Biopharma",
    timestamp: "4 hours ago",
    category: "Clinical Results",
  },
  {
    id: 3,
    title: "New Partnership Announced for HS Drug Development",
    company: "Novartis Pharmaceuticals",
    timestamp: "6 hours ago",
    category: "Partnership",
  },
  {
    id: 4,
    title: "Patient Enrollment Completed for STOP-HS Extension Trial",
    company: "Incyte Corporation",
    timestamp: "8 hours ago",
    category: "Trial Update",
  },
  {
    id: 5,
    title: "Real-world Evidence Study Launched for Approved HS Therapy",
    company: "AbbVie",
    timestamp: "12 hours ago",
    category: "Real-world Data",
  },
]

// News Modal Component
function NewsModal({ news, isOpen, onClose }: { news: any; isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <Badge variant="outline" className="border-green-300 text-green-700">
                {news.category}
              </Badge>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mt-3">{news.title}</h2>
          <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
            <span className="font-semibold">{news.company}</span>
            <span>•</span>
            <span>{news.timestamp}</span>
            <div className="flex justify-end items-end gap-2">
              <ExternalLink className="w-4 h-4 text-blue-500 cursor-pointer" onClick={() => window.open(news.url, '_blank')} />
              {/* <span>Read More</span> */}
            </div>
          </div>

        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          <div className="prose prose-sm max-w-none">
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <h3 className="text-lg font-semibold text-blue-900 mb-2">📰 Full Article</h3>
              <p className="text-gray-700 leading-relaxed">
                {news.title} - {news.company} has announced significant developments in their clinical trial program. 
                This represents a major milestone in the pharmaceutical industry's ongoing efforts to develop effective 
                treatments for patients with moderate-to-severe conditions.
              </p>
            </div>
            
            <div className="bg-green-50 rounded-lg p-4 mb-4">
              <h3 className="text-lg font-semibold text-green-900 mb-2">🔬 Clinical Impact</h3>
              <p className="text-gray-700 leading-relaxed">
                The results from this trial demonstrate promising efficacy and safety profiles, potentially offering 
                new treatment options for patients who have limited therapeutic alternatives. The data supports 
                continued development and regulatory submissions.
              </p>
            </div>

            <div className="bg-purple-50 rounded-lg p-4">
              <h3 className="text-lg font-semibold text-purple-900 mb-2">📊 Market Implications</h3>
              <p className="text-gray-700 leading-relaxed">
                This development could significantly impact the competitive landscape, potentially establishing 
                {news.company} as a key player in this therapeutic area. The market response to these results 
                will be closely monitored by investors and healthcare providers.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 p-4 border-t">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Source: Clinical Intelligence Platform</span>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

// News Banner Component
function NewsBanner() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedNews, setSelectedNews] = useState<any>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isPaused, setIsPaused] = useState(false)

  useEffect(() => {
    if (isPaused) return

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % newsData.length)
    }, 3000)

    return () => clearInterval(interval)
  }, [isPaused])

  const handleReadMore = (news: any) => {
    setSelectedNews(news)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedNews(null)
  }

  return (
    <>
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-50 via-purple-50 to-indigo-50 border border-blue-200 rounded-xl p-4 mb-8">
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-gray-700">LATEST NEWS</span>
          </div>
          <div className="flex-1 h-px bg-gradient-to-r from-blue-200 to-transparent"></div>
          
        </div>
        
        <div className="relative h-16 overflow-hidden">
          <div 
            className="transition-transform duration-1000 ease-in-out"
            style={{ transform: `translateY(-${currentIndex * 64}px)` }}
          >
            {newsData.map((news, index) => (
              <div 
                key={news.id} 
                className="h-16 flex items-center justify-between"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs border-green-300 text-green-700">
                      {news.category}
                    </Badge>
                    <span className="text-sm font-medium text-gray-800">{news.title}</span>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="flex justify-end items-end">
                    <button
                      onClick={() => handleReadMore(news)}
                      className="cursor-pointer"
                    >
                      <Badge variant="outline" className="text-xs border-blue-300 text-blue-700 hover:bg-blue-50 transition-colors">
                        Read More
                      </Badge>
                    </button>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="font-medium">{news.company}</span>
                    <span>•</span>
                    <span>{news.timestamp}</span>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="flex justify-center gap-1 mt-2">
          {newsData.map((_, index) => (
            <div
              key={index}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-blue-500' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* News Modal */}
      {selectedNews && (
        <NewsModal 
          news={selectedNews} 
          isOpen={isModalOpen} 
          onClose={closeModal} 
        />
      )}
    </>
  )
}

// Enhanced Timeline Component
function EnhancedTimeline({ progress, ongoingTrials }: { progress: number; ongoingTrials: CompetitorTrial[] }) {
  return (
    <div className="relative pt-8 pb-4">
      {/* Background track */}
      <div className="absolute left-0 top-0 h-2 w-full bg-gradient-to-r from-gray-200 to-gray-300 rounded-full"></div>
      
      {/* Progress bar */}
      <div className="absolute left-0 top-0 h-2 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-1000 ease-out"
           style={{ width: `${progress}%` }}></div>
      
      {/* Your trial marker */}
      <div
        className="absolute top-0 h-6 w-1 bg-gradient-to-b from-purple-600 to-blue-600 rounded-full shadow-lg"
        style={{ left: `${progress}%` }}
      ></div>

      <div
        className="absolute top-5 text-xs text-purple-600 font-semibold -translate-x-1/2 bg-white px-2 py-1 rounded-md shadow-sm border"
        style={{ left: `${progress}%` }}
      >
        Your Trial ({progress}%)
      </div>

      {/* Dynamic competitor trial markers */}
      {ongoingTrials.map((trial, index) => {
        const isLabelOnTop = trial.progress < 30 // Show label on top for trials with low progress
        return (
          <div key={trial.id}>
            {/* Trial marker */}
            <div
              className={`absolute h-6 w-1 bg-gradient-to-b from-purple-600 to-blue-600 rounded-full shadow-lg ${
                isLabelOnTop ? '-top-2' : 'top-0'
              }`}
              style={{ left: `${trial.progress}%` }}
            ></div>

            {/* Trial label */}
            <div
              className={`absolute text-[10px] text-purple-600 font-semibold -translate-x-1/2 bg-white px-2 py-1 rounded-md shadow-sm border ${
                isLabelOnTop ? '-top-7' : 'top-5'
              }`}
              style={{ left: `${trial.progress}%` }}
            >
              {trial.id} ({trial.progress.toFixed(1)}%)
            </div>
          </div>
        )
      })}

      {/* Progress markers */}
      <div className="flex justify-between mt-10">
        {[0, 25, 50, 75, 100].map((mark) => (
          <div key={mark} className="flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full border-2 ${
              mark <= progress ? 'bg-blue-500 border-blue-500' : 'bg-white border-gray-300'
            }`}></div>
            <div className="text-xs text-gray-500 mt-1">{mark}%</div>
          </div>  
        ))}
      </div>
    </div>
  )
}

// Trial Card Component
function TrialCard({ trial }: { trial: CompetitorTrial }) {
  const isCompleted = trial.status === "Completed" || trial.status === "Approved"
  const isActive = trial.status === "Active" || trial.status === "Recruiting" || trial.status === "Active,Not Recruiting"
  
  
  return (
    <div className={`border rounded-xl p-4 transition-all duration-200 hover:shadow-md ${
      isCompleted ? 'border-green-200 bg-green-50/30' : isActive ? 'border-blue-200 bg-blue-50/30' :   'border-red-200 bg-red-50/30'
    }`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-3">
        <div className="flex items-center gap-2 flex-wrap"> 
          <h3 className="font-semibold text-gray-900">
            {trial.company}: {trial.name} ({trial.drug})
          </h3>
          <Badge variant="outline" className="text-xs">{trial.id}</Badge>
          <Badge 
            variant={trial.phase === "Approved" ? "default" : "secondary"}
            className={trial.phase === "Approved" ? "bg-green-100 text-green-800 border-green-200" : ""}
          >
            {trial.phase}
          </Badge>
          <Badge variant="outline" className="text-xs">
          <span className="text-gray-800">{trial.startDate} to {trial.estimatedCompletion}</span>
          </Badge>
          
        </div>
        {/* <div className="bg-white/50 rounded-lg p-2">
            <span className="text-muted-foreground font-medium">Timeline: </span>
            
          </div> */}
        <Badge
          variant="outline"
          className={`${
            isActive 
              ? "border-blue-500 text-blue-700 bg-blue-50" 
              : "border-green-500 text-green-700 bg-green-50"
          }`}
        >
          {trial.status}
        </Badge>
        
      </div>
      
      <div className="grid  gap-3 text-sm mb-3">

        <div className="bg-white/50 rounded-lg p-2 group transition-shadow duration-200 hover:shadow-lg hover:bg-blue-50/80">
          <span className="text-muted-foreground font-medium">Intelligence: </span>
          <span
            className="text-gray-800 line-clamp-1 cursor-pointer group-hover:line-clamp-none group-hover:bg-white/50 group-hover:rounded group-hover:p-2 transition-all duration-200"
            // title={trial.notes}
          >
            {trial.notes}
          </span>
        </div>
      </div>
      
      <div className="relative">
        <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden shadow-inner">
          <div
            className={`h-full transition-all duration-1000 ease-out ${
              isCompleted ? "bg-gradient-to-r from-green-400 to-green-600" : "bg-gradient-to-r from-blue-400 to-blue-600"
            }`}
            style={{ width: `${trial.progress}%` }}
          ></div>
        </div>
        <div className="mt-1 text-xs text-right text-gray-500 font-medium">
          {trial.progress}% complete
        </div>
      </div>
    </div>
  )
}

export function CompetitorTimeline() {
  const { selectedTrial } = useTrialContext()
  const competitorTrials = competitorTrialData[selectedTrial.id] || []
  const methodology = methodologyInfo[selectedTrial.id] || ""

  // Calculate your trial's progress percentage
  const yourTrialProgress = selectedTrial.id === "recharge1" ? 11 : selectedTrial.id === "recharge2" ? 10 : 8

  // Split trials into ongoing and completed
  const ongoingTrials = competitorTrials.filter(trial => 
    trial.status === "Active" || trial.status === "Recruiting" || trial.status === "Active,Not Recruiting"
  )
  const completedTrials = competitorTrials.filter(trial => 
    trial.status === "Completed" || trial.status === "Approved"
  )

  return (
    <div className="space-y-8">
      {/* News Banner */}
      <NewsBanner />

      {/* Enhanced Timeline */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <h2 className="text-lg font-semibold text-gray-900 mb-8">Trial Progress Timeline</h2>
        <EnhancedTimeline progress={yourTrialProgress} ongoingTrials={ongoingTrials} />
      </div>

      {/* Split View for Trials */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8  ">
        {/* Ongoing Trials */}
        <div className="bg-white rounded-xl p-6 shadow-sm border overflow-y-auto max-h-[400px]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse"></div>
            <h2 className="text-lg font-semibold text-gray-900">Ongoing Trials</h2>
            <Badge variant="outline" className="ml-auto bg-blue-50 text-blue-700 border-blue-200">
              {ongoingTrials.length} Active
            </Badge>
          </div>
          
          {ongoingTrials.length > 0 ? (
            <div className="space-y-4">
              {ongoingTrials.map((trial, index) => (
                <TrialCard key={`ongoing-${index}`} trial={trial} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">📊</div>
              <p>No ongoing trials at the moment</p>
            </div>
          )}
        </div>

        {/* Completed Trials */}
        <div className="bg-white rounded-xl p-6 shadow-sm border overflow-y-auto max-h-[400px]">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <h2 className="text-lg font-semibold text-gray-900">Completed Trials</h2>
            <Badge variant="outline" className="ml-auto bg-green-50 text-green-700 border-green-200">
              {completedTrials.length} Completed
            </Badge>
          </div>
          
          {completedTrials.length > 0 ? (
            <div className="space-y-4">
              {completedTrials.map((trial, index) => (
                <TrialCard key={`completed-${index}`} trial={trial} />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-2">✅</div>
              <p>No completed trials yet</p>
            </div>
          )}
        </div>
      </div>

      {/* Methodology */}
      
      <div className="text-[9px] text-gray-700 italic">
        <span className="font-semibold text-gray-900 not-italic">Methodology: </span>
        {methodology}
      </div>
      
    </div>
  )
}
