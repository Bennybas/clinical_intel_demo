"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { ExternalLink } from "lucide-react"
import { useTrialContext } from "./trial-selector"

// Define types for better TypeScript support
interface StrategySource {
  url: string
  name: string
}

interface CompetitorStrategy {
  competitor: string
  strategy: string
  insight: string
  source: StrategySource[]
  relevance: "high" | "medium" | "low"
}

// Define competitor strategies data for different trials
const competitorStrategiesData: Record<string, CompetitorStrategy[]> = {
  recharge1: [
    {
      competitor: "Adaptive Randomized Withdrawal to Sustain Engagement",
      strategy: "Protocol Simplification",
      insight: "SUNSHINE/SUNRISE incorporated a randomized withdrawal at Week 52 for responders, then re‑randomized non‑responders—preserving patient motivation and generating robust long‑term efficacy data. Embedding similar adaptive 'rescue' or re‑randomization steps can improve retention in RECHARGE‑1.",
      source: [
        {
          url: "https://doi.org/10.1093/bjd/ljae469",
          name: "Oxford Academic"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Prioritize High‑Performing, Experienced Sites",
      strategy: "Adaptive Trial Design",
      insight: "In BE HEARD I/II, UCB selected sites with documented HS trial experience, achieving rapid activation and higher screen‑to‑enrollment yields. RECHARGE‑1 should deploy a site‐performance heatmap using past HS enrollment velocity to focus on top‑quartile centers.",
      source: [
        {
          url: "https://www.ucb.com/newsroom/press-releases/article/bimekizumab-phase-3-data-in-hidradenitis-suppurativa-show-clinically-meaningful-deep-and-maintained-response-over-48-weeks",
          name: "ucb.com"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Centralized Lesion‐Count Adjudication",
      strategy: "Site Selection Optimization",
      insight: "The PIONEER trials employed central reading of HS lesions to reduce inter‑rater variability (~7% misclassification in site readings). Adopting this in RECHARGE‑1 can enhance endpoint consistency and streamline regulatory review.",
      source: [
        {
          url: "https://www.nejm.org/doi/suppl/10.1056/NEJMoa1504370/suppl_file/nejmoa1504370_protocol.pdf?utm_source=chatgpt.com",
          name: "New England Journal"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Leverage Open‑Label Extension (OLE) for Retention",
      strategy: "Digital Patient Identification",
      insight: "BE HEARD I/II offered a 32‑week OLE immediately after the 16‑week core, driving >75% of completers into long‑term follow‑up. Offering an early OLE can reduce dropout in RECHARGE‑1's lengthy 68‑week program.",
      source: [
        {
          url: "https://www.ucbcompass.com/sites/default/files/2024-10/EADV24%20BE%20HEARD%20I%26II%202-Year%20Efficacy%20%26%20Safety%20Oral%20Presentation_Final_25Sep24.pdf",
          name: "ucbcompass.com"
        }
      ],
      relevance: "high",
    },
  ],
  recharge2: [
    {
      competitor: "Enhanced Patient Recruitment Strategies",
      strategy: "Patient Engagement",
      insight: "RECHARGE‑2 can leverage digital patient identification platforms and social media campaigns to improve recruitment efficiency. Implementing patient-centric approaches similar to successful oncology trials can reduce screen failure rates and accelerate enrollment.",
      source: [
        {
          url: "https://www.clinicaltrials.gov/ct2/show/NCT04587219",
          name: "ClinicalTrials.gov"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Optimized Site Selection Criteria",
      strategy: "Site Performance",
      insight: "Focusing on sites with proven track records in dermatology trials and implementing performance-based site selection can significantly improve enrollment velocity in RECHARGE‑2. Consider geographic distribution to ensure diverse patient populations.",
      source: [
        {
          url: "https://www.fda.gov/regulatory-information/search-fda-guidance-documents",
          name: "FDA Guidance"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Streamlined Protocol Design",
      strategy: "Protocol Optimization",
      insight: "Simplifying visit schedules and reducing patient burden through telemedicine integration can improve retention rates in RECHARGE‑2. Consider adaptive trial designs to enhance flexibility and patient engagement.",
      source: [
        {
          url: "https://www.nejm.org/doi/full/10.1056/NEJMoa2002032",
          name: "NEJM"
        }
      ],
      relevance: "medium",
    },
    {
      competitor: "Advanced Data Collection Methods",
      strategy: "Digital Innovation",
      insight: "Implementing wearable devices and mobile health applications for remote monitoring can enhance data quality while reducing site visits. This approach has shown success in similar dermatology trials.",
      source: [
        {
          url: "https://www.nature.com/articles/s41591-020-0844-1",
          name: "Nature Medicine"
        }
      ],
      relevance: "medium",
    },
  ],
  actfirst: [
    {
      competitor: "Precision Medicine Approach",
      strategy: "Biomarker Integration",
      insight: "ACTFIRST can benefit from incorporating biomarker-driven patient selection strategies similar to successful precision medicine trials. This approach can improve response rates and reduce trial duration.",
      source: [
        {
          url: "https://www.cancer.gov/research/areas/precision-medicine",
          name: "NCI Precision Medicine"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Real-World Evidence Integration",
      strategy: "Data Strategy",
      insight: "Leveraging real-world evidence alongside clinical trial data can provide comprehensive insights into treatment effectiveness and safety profiles for ACTFIRST, supporting regulatory submissions.",
      source: [
        {
          url: "https://www.fda.gov/science-research/science-and-research-special-topics/real-world-evidence",
          name: "FDA RWE Program"
        }
      ],
      relevance: "high",
    },
    {
      competitor: "Patient-Centric Trial Design",
      strategy: "Patient Experience",
      insight: "Implementing patient-reported outcomes and quality-of-life measures as primary endpoints can differentiate ACTFIRST from competitors and provide valuable insights into treatment impact.",
      source: [
        {
          url: "https://www.ispor.org/heor-resources/real-world-evidence",
          name: "ISPOR"
        }
      ],
      relevance: "medium",
    },
    {
      competitor: "Collaborative Research Networks",
      strategy: "Partnership Strategy",
      insight: "Establishing partnerships with academic medical centers and research networks can accelerate patient recruitment and provide access to diverse patient populations for ACTFIRST.",
      source: [
        {
          url: "https://www.nih.gov/research-training/medical-research-initiatives/precision-medicine-initiative",
          name: "NIH PMI"
        }
      ],
      relevance: "medium",
    },
  ],
}

export function CompetitorStrategies() {
  const { selectedTrial } = useTrialContext()
  const strategies = competitorStrategiesData[selectedTrial.id] || []

  return (
    <Card
    tooltipContent={{
     
      description: `Competitor strategies with potential application to ${selectedTrial.name}`
    }}
    >
      <CardHeader>
        <CardTitle>Strategic Insights</CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent className="p-4">
        <Accordion type="single" collapsible className="w-full">
          {strategies.map((item, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="hover:no-underline">
                <div className="flex items-center gap-2 text-left">
                  <span className="font-medium">
                    {item.competitor}:
                  </span>
                  {/* <Badge
                    variant={
                      item.relevance === "high" ? "default" : item.relevance === "medium" ? "outline" : "secondary"
                    }
                  >
                    {item.relevance} relevance
                  </Badge> */}
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="space-y-2 pl-4 text-sm">
                  <p>
                    <span className="font-medium">Insight:</span> {item.insight}
                  </p>
                  {item.source.map((source, index) => (

                    <a href={source.url} target="_blank" rel="noopener noreferrer" key={index}
                        className="text-xs p-1 rounded-lg border border-gray-200 flex items-center justify-center gap-1 max-w-[9rem]
                        hover:bg-purple-600 transition bg-white text-purple-600 hover:text-white"
                    > {source.name}
                    <ExternalLink className="w-4 h-4" />
                    </a>
                  ))}
                  {/* <p>
                    <span className="font-medium">Action:</span> {item.action}
                  </p> */}
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </CardContent>
    </Card>
  )
}
