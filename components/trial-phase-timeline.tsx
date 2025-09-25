// "use client"
// import { cn } from "@/lib/utils"
// import { useTrialContext } from "./trial-selector"

// // Define trial-specific phase data
// const trialPhaseData = {
//   recharge1: [
//     {
//       name: "Protocol Design",
//       mark:false,
//       status: "completed",
//       date: "*Jan-Mar 2024",
//       intelligence:
//         "Protocol complexity is HIGH when compared with benchmark complexity of similar phase 3 HS trials.",
//     },
//     {
//       name: "Site Selection",
//       mark:false,
//       status: "completed",
//       date: "*Mar-May 2024",
//       intelligence:
//         "Out of the selected 18 sites, 8 sites (44.4%) has past experience in hidradenitis suppurativa trials. Only 1 site is overlapping, when compared with six similar and completed trials (SUNSHINE, SUNRISE, PIONEER I/II, BE HEARD I/II)",
//     },
//     {
//       name: "Enrollment",
//       mark:true,
//       status: "active",
//       date: "May 2024 - Present",
//       intelligence:
//         "Current enrollment rate is 1.8 patients/site/month vs. industry average of 1.5 for HS trials. 72 patients enrolled (12% of target).",
//     },
//     {
//       name: "Treatment",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Jun 2025",
//       intelligence:
//         "Similar HS trials had 15-20% protocol deviations in this phase. Planning enhanced site training to minimize deviations.",
//     },
//     {
//       name: "Follow-up",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Dec 2025",
//       intelligence:
//         "Historical HS trials show 20-25% risk of patient discontinuation. Implementing patient engagement strategies to minimize dropouts.",
//     },
//     {
//       name: "Analysis",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Jun 2026",
//       intelligence:
//         "Primary endpoint (HiSCR) assessment will be critical for success. Planning central review of lesion counts to ensure consistency.",
//     },
//   ],
//   recharge2: [
//     {
//       name: "Protocol Design",
//       mark:false,
//       status: "completed",
//       date: "*Feb-Apr 2024",
//       intelligence:
//         "Protocol complexity score (66.8%) is higher than the similar Phase 3 hidradenitis suppurativa trial",
//     },
//     {
//       name: "Site Selection",
//       mark:false,
//       status: "completed",
//       date: "*Apr-Jun 2024",
//       intelligence:
//         "Out of the selected 12 sites, 3 sites (25%) has past experience in hidradenitis suppurativa trials.",
//     },
//     {
//       name: "Enrollment",
//       mark:true,
//       status: "active",
//       date: "Jun 2024 - Present",
//       intelligence:
//         "Current enrollment rate is 1.5 patients/site/month vs. industry average of 1.5 for HS trials. 30 patients enrolled (5% of target).",
//     },
//     {
//       name: "Treatment",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Jul 2025",
//       intelligence:
//         "Will benefit from RECHARGE 1 experience in treatment phase. Planning to implement learnings from RECHARGE 1 to minimize protocol deviations.",
//     },
//     {
//       name: "Follow-up",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Jan 2026",
//       intelligence:
//         "Historical HS trials show 20-25% risk of patient discontinuation. Implementing patient engagement strategies to minimize dropouts.",
//     },
//     {
//       name: "Analysis",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Jul 2026",
//       intelligence:
//         "Primary endpoint (HiSCR) assessment will be critical for success. Planning central review of lesion counts to ensure consistency.",
//     },
//   ],
//   actfirst: [
//     {
//       name: "Protocol Design",
//       mark:false,
//       status: "completed",
//       date: "Mar-May 2024",
//       intelligence:
//         "Protocol complexity score (72%) is higher than the similar Phase 3 hidradenitis suppurativa trials.",
//     },
//     {
//       name: "Site Selection",
//       mark:true,
//       status: "completed",
//       date: "May-Jul 2024",
//       intelligence:
//         "Selected 20 sites with PSMA-PET capabilities and mCRPC experience. 80% of sites previously participated in radiopharmaceutical trials.",
//     },
//     {
//       name: "Enrollment",
//       mark:true,
//       status: "active",
//       date: "Jul 2024 - Present",
//       intelligence:
//         "Current enrollment rate is 0.8 patients/site/month vs. industry average of 1.0 for mCRPC trials. PSMA-PET screening is a rate-limiting step.",
//     },
//     {
//       name: "Treatment",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Aug 2025",
//       intelligence:
//         "Monitoring for radiopharmaceutical-specific adverse events will be critical. Implementing enhanced safety monitoring based on VISION trial experience.",
//     },
//     {
//       name: "Follow-up",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Feb 2026",
//       intelligence:
//         "Historical mCRPC trials show 30-35% risk of patient discontinuation due to disease progression. Planning frequent patient monitoring.",
//     },
//     {
//       name: "Analysis",
//       mark:true,
//       status: "upcoming",
//       date: "Est. Dec 2026",
//       intelligence:
//         "Radiographic progression-free survival (rPFS) is primary endpoint. Planning central review of imaging to ensure consistent assessment.",
//     },
//   ],
// }

// // Define methodology information
// const methodologyInfo = {
//   recharge1:
//     "Intelligence derived from historical trial data, current performance metrics, and industry benchmarks from Tufts CSDD and published literature.",
//   recharge2:
//     "Intelligence derived from historical trial data, current performance metrics, and industry benchmarks from Tufts CSDD and published literature.",
//   actfirst:
//     "Intelligence derived from historical trial data, current performance metrics, and industry benchmarks from Tufts CSDD and published literature.",
// }

// export function TrialPhaseTimeline() {
//   const { selectedTrial } = useTrialContext()
//   const phases = trialPhaseData[selectedTrial.id]
//   const methodology = methodologyInfo[selectedTrial.id]

//   return (
//     <div className="space-y-1">
//       <h3 className="font-semibold mb-4">Trial Journey & Intelligence</h3>
//       <div className="relative">
//         <div className="absolute left-7 top-0 h-full w-0.5 bg-gray-200"></div>
//         <div className="space-y-8">
//           {phases.map((phase, index) => (
//             <div key={index} className="relative flex gap-4">
//               <div
//                 className={cn(
//                   "z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2",
//                   phase.status === "completed"
//                     ? "bg-green-100 border-green-600 text-green-600"
//                     : phase.status === "active"
//                       ? "bg-purple-100 border-purple-600 text-purple-600"
//                       : "bg-gray-100 border-gray-300 text-gray-400",
//                 )}
//               >
//                 {index + 1}
//               </div>
//               <div className="flex flex-col pt-1">
//                 <div className="flex items-center gap-2">
//                   <h4 
                    
//                   >
//                     {phase.name}
//                     {
//                       phase.mark && (
//                         <span className="text-red-600">*</span>
//                       )
//                     }
//                   </h4>

//                   <span
//                     className={cn(
//                       "text-xs px-2 py-0.5 rounded-full",
//                       phase.status === "completed"
//                         ? "bg-green-100 text-green-600"
//                         : phase.status === "active"
//                           ? "bg-purple-100 text-purple-600"
//                           : "bg-gray-100 text-gray-500",
//                     )}
//                   >
//                     {phase.status === "completed"
//                       ? "Completed"
//                       : phase.status === "active"
//                         ? "In Progress"
//                         : "Upcoming"}
//                   </span>
//                 </div>
//                 <p className="text-sm text-muted-foreground">{phase.date}</p>
//                 <div className="mt-1 text-sm bg-gray-50 p-2 rounded-md border border-gray-100">
//                   <span className="font-medium text-purple-600">Intelligence:</span>{" "}
//                   {phase.intelligence.includes("HIGH") ? (
//                     <>
//                       {phase.intelligence.split("HIGH").map((part, index, array) => (
//                         <span key={index}>
//                           {part}
//                           {index < array.length - 1 && (
//                             <span className="relative group">
//                               <span className="text-blue-600 px-1 rounded cursor-pointer font-bold">
//                                 HIGH
//                               </span>
//                               <span className="absolute bottom-full left-0 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
//                                 Trial 1
//                               </span>
//                             </span>
//                           )}
//                         </span>
//                       ))}
//                     </>
//                   ) : (
//                     phase.intelligence
//                   )}
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//       <div className="mt-4 text-xs text-muted-foreground">
//         <span className="font-medium">Methodology: </span>
//         {methodology}
//       </div>
//     </div>
//   )
// }

"use client"
import { cn } from "@/lib/utils"
import { useTrialContext } from "./trial-selector"
import { ExternalLink } from "lucide-react"
import { url } from "inspector"

// Define trial-specific phase data
const trialPhaseData = {
  recharge1: [
    {
      name: "Protocol Design",
      mark:false,
      status: "completed",
      date: "Jan-Mar 2024",
      intelligence:
        "Protocol complexity is MODERATELY HIGH, primarily due to its extended duration, exceeding the simplicity of PIONEER I/II (very low) and SUNSHINE/SUNRISE (very low) trials,but less complex than BE HEARD I (very high).",
    },
    {
      name: "Site Selection",
      mark:false,
      status: "completed",
      date: "Jan-Jul 2025",
      intelligence:
      "Of the 113 selected sites, 26 (32%) have prior experience conducting clinical trials in Hidradenitis Suppurativa (HS), with over 45% having participated in the SUNSHINE/SUNRISE trials. Notably, two of these sites—located in Florida and Tennessee—are concurrently involved in other active HS trials, suggesting a potential risk of patient pool fragmentation and enrollment delays. Importantly, all 26 experienced sites have only been involved in completed HS trials, indicating a strategically selected, non-redundant site pool. This includes overlap with 3 Novartis trials (NCT03713632, NCT03713619, NCT04179175) and 2 Boehringer Ingelheim trials (NCT05819398, NCT06241573), reinforcing a differentiated site network with minimal conflict across sponsors.",
      url: [
        {"url": "https://clinicaltrials.gov/study/NCT06799000", "name": "ClinicalTrials.gov"},

      ]
    },
    {
      name: "Enrollment",
      mark:false,
      status: "active",
      date: "Jan 2025 - Present",
      intelligence:
        "Enrollment for RECHARGE-1 commenced upto Q3-2025, with a target of enrolling 555 patients across North America, Europe, Asia, and Latin America. The current enrollment rate stands at approximately 22.2 patients per month—about 5% below the benchmark rate of 23.9 patients/month observed in comparable Phase 3 HS trials. At this pace, RECHARGE-1 is estimated to have enrolled around 175 patients to date, representing roughly 31% of the total enrollment goal.",
      url: [
        {"url": "https://clinicaltrials.gov/study/NCT06799000", "name": "ClinicalTrials.gov"},

      ]
      },
    {
      name: "Treatment",
      mark:false,
      status: "upcoming",
      date: "Est. Jun 2025",
      intelligence:
        "With a 68-week total treatment plan (16 week blinded +52 week OLE), RECHARGE-1 is longer than most HS trials, increasing protocol complexity. However, robust Phase 2b efficacy (HiSCR50: 73%) is stronger than what was seen in PIONEER or BE HEARD, justifying patient burden.",
      url: [
        {"url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11527436/#B4", "name": "Phase 2b"},
        {"url": "https://pubmed.ncbi.nlm.nih.gov/27518661/", "name": "Pioneer Results"},
        {"url": "https://pubmed.ncbi.nlm.nih.gov/38795716/", "name": "BE HEARD Results"},

      ]
    },
    {
      name: "Follow-up",
      mark:false,
      status: "upcoming",
      date: "Est. Dec 2025",
      intelligence:
        "HS extension trials have seen roughly 20–30% attrition, especially during the OLE phases (e.g. BE HEARD lost ~20% by Year 2, a povorcitinib trial lost ~31% by Year 1).  RECHARGE-1 should adopt patient-engagement technologies to improve retention.",
    url: [
      {"url": "https://www.ucb.com/newsroom/press-releases/article/ucb-announces-late-breaking-two-year-data-for-bimzelxrvbimekizumab-in-moderate-to-severe-hidradenitis-suppurativa-at-eadv-2024#:~:text=,1", "name": "BE HEARD"},
      {"url": "https://www.incytemi.com/document/Poster/SHSA%202024_Sayed_84-Week%20Safety%20Phase%202%20Povo%20in%20HS%20Study%20(3000368).pdf#:~:text=Completed%20Week%2016%20Through%2052,Discontinued%20%28n%3D29", "name": "Povorcitinib Phase 2 Study 1"},
    ]
      },
    {
      name: "Analysis",
      mark:false,
      status: "upcoming",
      date: "Est. Jun 2026",
      intelligence:
        "Recent HS trials have recognized the low inter‑rater reliability of site‑reported lesion counts in pivotal studies like PIONEER I/II. To address this, best‑in‑class protocols now recommend centralized or independent adjudication of lesion counts to improve consistency and endpoint robustness. While RECHARGE‑1’s public materials do not yet describe such a process, implementing a centralized review of abscess and nodule counts would align it with evolving regulatory and methodological standards—and likely enhance both data reliability and regulatory confidence.",
      url: [
        {"url": "https://www.sciencedirect.com/science/article/pii/S2666328720300511", "name": "PIONEER I/II"},
        {"url": "https://www.jaad.org/article/S0190-9622%2823%2902174-6/fulltext", "name": "JAMA Dermatology"},
      ]
      },
  ],
  recharge2: [
    {
      name: "Protocol Design",
      mark:false,
      status: "completed",
      date: "*Feb-Apr 2024",
      intelligence:
        "Protocol complexity score (66.8%) is higher than the similar Phase 3 hidradenitis suppurativa trial",
    },
    {
      name: "Site Selection",
      mark: false,
      status: "completed",
      date: "*Apr-Jun 2024",
      intelligence:
        "Of the 82 selected sites, 26 sites (32%) have prior experience conducting clinical trials in Hidradenitis Suppurativa. Notably, none of the selected sites overlap with any active trials, indicating a differentiated site pool with minimal redundancy. All these 26 sites had overlap with 3 NOVARTIS trials (NCT03713632, NCT03713619, NCT04179175) and 2 Boehringer Ingelheim trials (NCT05819398, NCT06241573).",
    },
    {
      name: "Enrollment",
      mark:true,
      status: "active",
      date: "Jun 2024 - Present",
      intelligence:
        "Current enrollment rate is 1.5 patients/site/month vs. industry average of 1.5 for HS trials. 30 patients enrolled (5% of target).",
    },
    {
      name: "Treatment",
      mark:true,
      status: "upcoming",
      date: "Est. Jul 2025",
      intelligence:
        "Will benefit from RECHARGE 1 experience in treatment phase. Planning to implement learnings from RECHARGE 1 to minimize protocol deviations.",
    },
    {
      name: "Follow-up",
      mark:true,
      status: "upcoming",
      date: "Est. Jan 2026",
      intelligence:
        "Historical HS trials show 20-25% risk of patient discontinuation. Implementing patient engagement strategies to minimize dropouts.",
    },
    {
      name: "Analysis",
      mark:true,
      status: "upcoming",
      date: "Est. Jul 2026",
      intelligence:
        "Primary endpoint (HiSCR) assessment will be critical for success. Planning central review of lesion counts to ensure consistency.",
    },
  ],
  actfirst: [
    {
      name: "Protocol Design",
      mark:false,
      status: "completed",
      date: "Mar-May 2024",
      intelligence:
        "Protocol complexity score (72%) is higher than the similar Phase 3 hidradenitis suppurativa trials.",
    },
    {
      name: "Site Selection",
      mark:true,
      status: "completed",
      date: "May-Jul 2024",
      intelligence:
        "Selected 20 sites with PSMA-PET capabilities and mCRPC experience. 80% of sites previously participated in radiopharmaceutical trials.",
    },
    {
      name: "Enrollment",
      mark:true,
      status: "active",
      date: "Jul 2024 - Present",
      intelligence:
        "Current enrollment rate is 0.8 patients/site/month vs. industry average of 1.0 for mCRPC trials. PSMA-PET screening is a rate-limiting step.",
    },
    {
      name: "Treatment",
      mark:true,
      status: "upcoming",
      date: "Est. Aug 2025",
      intelligence:
        "Monitoring for radiopharmaceutical-specific adverse events will be critical. Implementing enhanced safety monitoring based on VISION trial experience.",
    },
    {
      name: "Follow-up",
      mark:true,
      status: "upcoming",
      date: "Est. Feb 2026",
      intelligence:
        "Historical mCRPC trials show 30-35% risk of patient discontinuation due to disease progression. Planning frequent patient monitoring.",
    },
    {
      name: "Analysis",
      mark:true,
      status: "upcoming",
      date: "Est. Dec 2026",
      intelligence:
        "Radiographic progression-free survival (rPFS) is primary endpoint. Planning central review of imaging to ensure consistent assessment.",
    },
  ],
}

// Define methodology information
const methodologyInfo = {
  recharge1:
    "Intelligence derived from historical trial data, current performance metrics, and industry benchmarks* and published literatures.",
  recharge2:
    "Intelligence derived from historical trial data, current performance metrics, and industry benchmarks from Tufts CSDD and published literature.",
  actfirst:
    "Intelligence derived from historical trial data, current performance metrics, and industry benchmarks from Tufts CSDD and published literature.",
}

export function TrialPhaseTimeline() {
  const { selectedTrial } = useTrialContext()
  const phases = trialPhaseData[selectedTrial.id]
  const methodology = methodologyInfo[selectedTrial.id]

  return (
    <div className="space-y-1">
      <h3 className="font-semibold mb-4">Trial Journey & Intelligence</h3>
      <div className="relative">
        <div className="absolute left-7 top-0 h-full w-0.5 bg-gray-200"></div>
        <div className="space-y-8">
          {phases.map((phase, index) => (
            <div key={index} className="relative flex gap-4">
              <div
                className={cn(
                  "z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border-2",
                  phase.status === "completed"
                    ? "bg-green-100 border-green-600 text-green-600"
                    : phase.status === "active"
                      ? "bg-purple-100 border-purple-600 text-purple-600"
                      : "bg-gray-100 border-gray-300 text-gray-400",
                )}
              >
                {index + 1}
              </div>
              <div className="flex flex-col pt-1">
                <div className="flex items-center gap-2">
                  <h4 
                    
                  >
                    {phase.name}
                    {
                      phase.mark && (
                        <span className="text-red-600">*</span>
                      )
                    }
                  </h4>

                  <span
                    className={cn(
                      "text-xs px-2 py-0.5 rounded-full",
                      phase.status === "completed"
                        ? "bg-green-100 text-green-600"
                        : phase.status === "active"
                          ? "bg-purple-100 text-purple-600"
                          : "bg-gray-100 text-gray-500",
                    )}
                  >
                    {phase.status === "completed"
                      ? "Completed"
                      : phase.status === "active"
                        ? "In Progress"
                        : "Upcoming"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">{phase.date}</p>
                <div className="mt-1 text-sm bg-gray-50 p-2 rounded-md border border-gray-100">
                  <span className="font-medium text-purple-600">Intelligence:</span>{" "}
                 {phase.intelligence.includes("MODERATELY HIGH") ? (
                    <>
                      {phase.intelligence.split("MODERATELY HIGH").map((part, index, array) => (
                        <span key={index}>
                          {part}
                          {index < array.length - 1 && (
                            <span className="relative group">
                              <span className="text-blue-600 px-1 rounded cursor-pointer font-bold">
                              MODERATELY HIGH
                              </span>
                              <span className="absolute bottom-full left-0 mb-2 px-3 py-2 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10 min-w-[200px]">
                                <div className="space-y-1">
                                  <div className="font-semibold border-b border-gray-600 pb-1 mb-1">Complexity Analysis</div>
                                  <div>• PCS:: RECHARGE-1: 4.46/10 | Benchmark: 4.14/10</div>
                                  <div>• Protocol Complexity: MODERATELY HIGH</div>
                                  <div>• Complexity metrics: I/E count, #arms, #end points, #assesments, invasive procedures</div>
                                  <div>• Risk Level: Medium</div>
                                </div>
                              </span>
                            </span>
                          )}
                        </span>
                      ))}
                    </>
                  ) : (
                    phase.intelligence
                  )}
                  {phase.url && phase.url.length > 0 && (
                  <div className="mt-1 flex flex-wrap gap-2">
                    {phase.url.map((link, idx) => (
                      <a
                        key={idx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs p-1 rounded-lg border border-gray-200 min-w-[64px] flex items-center justify-center gap-1 
                        hover:bg-purple-600 transition bg-white text-purple-600 hover:text-white"
                      >
                        <span className="text-xs">{link.name}</span>
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    ))}
                  </div>
                )}
                </div>
                
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 text-xs text-muted-foreground">
        <span className="font-medium">Sources: </span>
        {methodology}
      </div>
    </div>
  )
}
