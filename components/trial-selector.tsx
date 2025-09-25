"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Lock } from "lucide-react"

// Define the trial data structure
export interface TrialData {
  id: string
  name: string
  nctNumber: string
  phase: string
  indication: string
  status: string
  description: string
  sponsor: string
  startDate: string
  primaryCompletion: string
  studyCompletion: string
  enrollment: number
  primaryEndpoint: string
  secondaryEndpoints: string[]
  inclusionCriteria: string[]
  exclusionCriteria: string[]
  competitors: {
    name: string
    drug: string
    phase: string
    company: string
    nctNumber?: string
  }[]
  siteDistribution: {
    data: { value: number; name: string }[]
    detailedData: { country: string; count: number }[]
  }
}

// Real trial data based on publicly available information
export const trialData: TrialData[] = [
  {
    id: "recharge1",
    name: "RECHARGE 1(Remibrutinib)",
    nctNumber: "NCT06799000",
    phase: "Phase 3",
    indication: "Hidradenitis Suppurativa",
    status: "Recruiting",
    description:
      "A Phase 3 Study to Assess Efficacy Safety and Tolerability of Remibrutinib in Adult Patients With Moderate to Severe Hidradenitis Suppurativa",
    sponsor: "Novartis",
    startDate: "31-01-2025",
    primaryCompletion: "21-09-2028",
    studyCompletion: "20-10-2028",
    enrollment: 555,
    primaryEndpoint: "Proportion of participants with Hidradenitis Suppurativa clinical response 50 (HiSCR50) at Week 16",
    secondaryEndpoints: [
      "Proportion of participants with Abscesses and inflammatory nodules 50 (AN50) response at Week 16",
      "Percentage change from baseline in International Hidradenitis Suppurativa Severity Score System (IHS4) at Week 16",
"Proportion of participants with HiSCR75 response at Week 16",
"Proportion of participants experiencing Hidradenitis Suppurativa (HS) flares at Week 16",
"Proportion of participants with HiSCR50 response at Week 8",
"Proportion of participants with HiSCR90 response at Week 16",
"Proportion of participants with clinical response in HS related skin pain (NRS 30), at worst at Week 16",
"Incidence of treatment emergent adverse events and serious adverse events during the study",
    ],
    inclusionCriteria: [
      "Male and female participants ≥ 18 years of age at the time of signing of the informed consent.",
      "Diagnosis of HS based on clinical history and physical examination for at least 6 months prior to the Baseline visit.",
      "Participants with moderate to severe HS defined as: A total of at least 5 AN count (abscesses and/or inflammatory nodules) AND inflammatory lesions should affect at least 2 distinct anatomic areas (e.g., left and right axillae)",
    ],
    exclusionCriteria: [
      "Presence of more than 20 fistulae/tunnels (both draining and non-draining) in total at baseline.",
"Any active skin disease or conditions that may interfere with the assessment of HS.",
"Previous exposure to remibrutinib or other BTK inhibitors.",
"Use of other investigational drugs within 5 half-lives of enrollment, or within 30 days (for small molecules) prior to randomization, or until the pharmacodynamic effect has returned to baseline (for biologics), whichever is longer." ,
"Significant bleeding risk or coagulation disorders.",
"Requirement for anti-platelet (except for acetylsalicylic acid up to 100 mg/d or clopidogrel up to 75 mg/d) or anti-coagulant medication.",
"History or current hepatic disease | History of gastrointestinal bleeding.",
"Evidence of clinically significant cardiovascular, neurological, psychiatric, pulmonary, renal, hepatic, endocrine, metabolic, hematological disorders, gastrointestinal disease or immunodeficiency that, in the Investigator's opinion, would compromise the safety of the participant, interfere with the interpretation of the study results or otherwise preclude participation or protocol adherence of the participant.",
"History of hypersensitivity to any of the study drug constituents.",
"Known or suspected infectious disease that is active, chronic or recurrent which precludes the participant from participating in the trial as per investigator's assessment. These infectious diseases include and are not limited to opportunistic infections (e.g., tuberculosis, atypical mycobacterioses, listeriosis or aspergillosis) and/or known or suspected Human Immunodeficiency Virus (HIV) infection. Should it be required by local regulations and/or considered appropriate by the investigator, an HIV test can be performed to confirm eligibility.",
"History of live attenuated vaccine administration within 6 weeks prior to randomization or requirement to receive these vaccinations at any time while on study treatment.",
"Major surgery within 8 weeks prior to screening or planned surgery for the duration of the study."
    ],
    competitors: [
      {
        name: "SUNSHINE",
        drug: "Adalimumab",
        phase: "Approved",
        company: "AbbVie",
        nctNumber: "NCT01468207",
      },
      {
        name: "PRECISE",
        drug: "Bimekizumab",
        phase: "Phase 3",
        company: "UCB",
        nctNumber: "NCT04242498",
      },
      {
        name: "INTEGRATE",
        drug: "Secukinumab",
        phase: "Phase 3",
        company: "Novartis",
        nctNumber: "NCT03713632",
      },
      {
        name: "RESOLVE",
        drug: "Spesolimab",
        phase: "Phase 2",
        company: "Boehringer Ingelheim",
        nctNumber: "NCT04762277",
      },
    ],
    siteDistribution: {
      data: [
        { value: 33, name: 'US' },
        { value: 80, name: 'EXC-US' }
      ],
      detailedData: [
        { country: 'Argentina', count: 4 },
        { country: 'Australia', count: 5 },
        { country: 'Bulgaria', count: 3 },
        { country: 'Canada', count: 5 },
        { country: 'China', count: 5 },
        { country: 'Denmark', count: 2 },
        { country: 'Germany', count: 14 },
        { country: 'Greece', count: 2 },
        { country: 'Italy', count: 8 },
        { country: 'Malaysia', count: 6 },
        { country: 'Mexico', count: 4 },
        { country: 'Poland', count: 3 },
        { country: 'Portugal', count: 3 },
        { country: 'Slovakia', count: 3 },
        { country: 'South Africa', count: 2 },
        { country: 'Spain', count: 9 },
        { country: 'Taiwan', count: 2 }
      ]      
    }
  },
  {
    id: "recharge2",
    name: "RECHARGE 2",
    nctNumber: "NCT06840392",
    phase: "Phase 3",
    indication: "Hidradenitis Suppurativa",
    status: "Recruiting",
    description:
      "Study to Assess Efficacy Safety and Tolerability of Remibrutinib in Adult Patients With Moderate to Severe Hidradenitis Suppurativa",
    sponsor: "ABC Pharmaceuticals",
    startDate: "20-08-2025",
    primaryCompletion: "02-06-2028",
    studyCompletion: "20-10-2028",
    enrollment: 555,
    primaryEndpoint: "Proportion of participants with Hidradenitis Suppurativa clinical response 50 (HiSCR50) at Week 16",
    secondaryEndpoints: [
      "Proportion of participants with Abscesses and inflammatory nodules 50 (AN50) response at Week 16",
      "Percentage change from baseline in International Hidradenitis Suppurativa Severity Score System (IHS4) at Week 16",
      "Proportion of participants with HiSCR75 response at Week 16",
      "Proportion of participants experiencing Hidradenitis Suppurativa (HS) flares at Week 16",
      "Proportion of participants with HiSCR50 response at Week 8",
      "Proportion of participants with HiSCR90 response at Week 16",
      "Proportion of participants with clinical response in HS related skin pain (NRS 30), at worst at Week 16",
      "Incidence of treatment emergent adverse events and serious adverse events during the study"
    ],
    inclusionCriteria: [
      "Male and female participants ≥ 18 years of age at the time of signing of the informed consent.",
      "Diagnosis of HS based on clinical history and physical examination for at least 6 months prior to the Baseline visit.",
      "Participants with moderate to severe HS defined as:",
      "A total of at least 5 AN count (abscesses and/or inflammatory nodules) AND Inflammatory lesions should affect at least 2 distinct anatomic areas (e.g., left and right axillae)",
     
    ],
    exclusionCriteria: [
      "Presence of more than 20 fistulae/tunnels (both draining and non-draining) in total at baseline.",
      "Any active skin disease or conditions that may interfere with the assessment of HS.",
      "Previous exposure to remibrutinib or other BTK inhibitors.",
      "Use of other investigational drugs within 5 half-lives of enrollment, or within 30 days (for small molecules) prior to randomization, or until the pharmacodynamic effect has returned to baseline (for biologics), whichever is longer.",
      "Significant bleeding risk or coagulation disorders.",
      "History of gastrointestinal bleeding.",
      "Requirement for anti-platelet (except for acetylsalicylic acid up to 100 mg/d or clopidogrel up to 75 mg/d) or anti-coagulant medication.",
      "History or current hepatic disease.",
      "Evidence of clinically significant cardiovascular, neurological, psychiatric, pulmonary, renal, hepatic, endocrine, metabolic, hematological disorders, gastrointestinal disease or immunodeficiency that, in the Investigator's opinion, would compromise the safety of the participant, interfere with the interpretation of the study results or otherwise preclude participation or protocol adherence of the participant.",
      "History of hypersensitivity to any of the study drug constituents.",
      "Known or suspected infectious disease that is active, chronic or recurrent which precludes the participant from participating in the trial as per investigator's assessment. These infectious diseases include and are not limited to opportunistic infections (e.g., tuberculosis, atypical mycobacterioses, listeriosis or aspergillosis) and/or known or suspected Human Immunodeficiency Virus (HIV) infection. Should it be required by local regulations and/or considered appropriate by the investigator, an HIV test can be performed to confirm eligibility.",
      "History of live attenuated vaccine administration within 6 weeks prior to randomization or requirement to receive these vaccinations at any time while on study treatment.",
      "Major surgery within 8 weeks prior to screening or planned surgery for the duration of the study."
    ],
    competitors: [
      {
        name: "SUNSHINE",
        drug: "Adalimumab",
        phase: "Approved",
        company: "AbbVie",
        nctNumber: "NCT01468207",
      },
      {
        name: "PRECISE",
        drug: "Bimekizumab",
        phase: "Phase 3",
        company: "UCB",
        nctNumber: "NCT04242498",
      },
      {
        name: "INTEGRATE",
        drug: "Secukinumab",
        phase: "Phase 3",
        company: "Novartis",
        nctNumber: "NCT03713632",
      },
      {
        name: "RESOLVE",
        drug: "Spesolimab",
        phase: "Phase 2",
        company: "Boehringer Ingelheim",
        nctNumber: "NCT04762277",
      },
    ],
    siteDistribution: {
      data: [
        { value: 31, name: 'US' },
        { value: 47, name: 'EXC-US' }
      ],
      detailedData: [
        { country: 'Brazil', count: 6 },
        { country: 'Canada', count: 4 },
        { country: 'France', count: 8 },
        { country: 'Germany', count: 12 },
        { country: 'India', count: 3 },
        { country: 'Japan', count: 2 },
        { country: 'Mexico', count: 4 },
        { country: 'Netherlands', count: 3 },
        { country: 'Poland', count: 5 },
        { country: 'Russia', count: 2 },
        { country: 'South Korea', count: 3 },
        { country: 'Sweden', count: 2 },
        { country: 'Turkey', count: 3 },
        { country: 'United Kingdom', count: 7 }
      ]
    }
  },
  {
    id: "actfirst",
    name: "AcTFirst",
    nctNumber: "NCT06855277",
    phase: "Phase 3",
    indication: "Metastatic Castration-Resistant Prostate Cancer",
    status: "Not Yet Recruiting",
    description: "Study Comparing AAA817+ARPI Versus Standard of Care in Adult Participants With PSMA-positive mCRPC",
    sponsor: "Advanced Accelerator Applications",
    startDate: "20-08-2025",
    primaryCompletion: "31-12-2027",
    studyCompletion: "04-11-2032",
    enrollment: 486,
    primaryEndpoint: "Radiographic Progression-Free Survival (rPFS)",
    secondaryEndpoints: [
  "Overall Survival (OS)",
  "Time to PSA progression",
  "Objective Response Rate (ORR)",
  "Time to first Symptomatic Skeletal Event (SSE)",
  "Safety and tolerability",
],
inclusionCriteria: [
  "Signed informed consent must be obtained prior to participation in the study.",
  "Participants must be adults ≥ 18 years of age.",
  "Participants must have an ECOG performance status of 0 to 2.",
  "Participants must have histological and/or cytological confirmation of adenocarcinoma of the prostate. Participants with mixed histology (neuroendocrine) are not eligible.",
  "Participants must not have received taxane-based chemotherapy in mCRPC setting (allowed in mHSPC setting).",
  "Participants must have PSMA-PET positive disease using a PSMA imaging agent that is approved as per protocol.",
  "Participant must have been diagnosed with mCRPC with documented progressive disease while on treatment with ARPI in mHSPC or earlier setting as their last treatment (and did not progress on more than one ARPI).",
],
exclusionCriteria: [
  "Previous treatment with any approved or investigational RLT, approved or investigational radioisotopes",
  "Previous treatment with any conventional external beam radiotherapy including hemi-body radiation within 6 weeks of randomization (within 2 weeks for radiotherapy of localized metastases).",
  "Participants with known or suspected deleterious germline or somatic homologous recombination repair (HRR) gene-mutated metastatic castration-resistant prostate cancer.",
  "Any approved or investigational agents/systemic anti-cancer therapy (e.g. other chemotherapy, investigational therapy, immunotherapy or biological therapy including monoclonal antibodies) within 28 days (or 5 times the half-life of that therapy whichever is longer) of the anticipated day C1D1.",
  "Diagnosed with other active malignancies that are expected to alter life expectancy or may interfere with disease assessment.",
],

    competitors: [
      {
        name: "VISION",
        drug: "177Lu-PSMA-617 (Pluvicto)",
        phase: "Approved",
        company: "Novartis/AAA",
        nctNumber: "NCT03511664",
      },
      {
        name: "PSMAfore",
        drug: "177Lu-PSMA-617 (Pluvicto)",
        phase: "Phase 3",
        company: "Novartis/AAA",
        nctNumber: "NCT04689828",
      },
      {
        name: "SPLASH",
        drug: "177Lu-PNT2002",
        phase: "Phase 3",
        company: "POINT Biopharma",
        nctNumber: "NCT04647526",
      },
      {
        name: "ECLIPSE",
        drug: "177Lu-PSMA I&T",
        phase: "Phase 3",
        company: "Isotopia Molecular Imaging",
        nctNumber: "NCT05204927",
      },
      {
        name: "TALAPRO-2",
        drug: "Talazoparib + Enzalutamide",
        phase: "Phase 3",
        company: "Pfizer",
        nctNumber: "NCT03395197",
      },
    ],
    siteDistribution: {
      data: [
        { value: 35, name: 'US' },
        { value: 42, name: 'EXC-US' }
      ],
      detailedData: [
        { country: 'Australia', count: 4 },
        { country: 'Belgium', count: 3 },
        { country: 'Canada', count: 6 },
        { country: 'Czech Republic', count: 2 },
        { country: 'Finland', count: 2 },
        { country: 'France', count: 7 },
        { country: 'Germany', count: 9 },
        { country: 'Hungary', count: 2 },
        { country: 'Israel', count: 3 },
        { country: 'Italy', count: 4 },
        { country: 'Netherlands', count: 3 },
        { country: 'Norway', count: 2 },
        { country: 'Spain', count: 5 },
        { country: 'Switzerland', count: 3 }
      ]
    }
  },
]

// Create a context to share the selected trial across components
import { createContext, useContext } from "react"

export const TrialContext = createContext<{
  selectedTrial: TrialData
  setSelectedTrial: (trial: TrialData) => void
}>({
  selectedTrial: trialData[0],
  setSelectedTrial: () => {},
})

export const useTrialContext = () => useContext(TrialContext)

export function TrialSelector() {
  const { selectedTrial, setSelectedTrial } = useTrialContext()

  const handleTrialChange = (value: string) => {
    const trial = trialData.find((t) => t.id === value)
    if (trial) {
      setSelectedTrial(trial)
    }
  }

  // Define which trials are enabled/disabled
  const isTrialEnabled = (trialId: string) => {
    return trialId === "recharge1"
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold">
              {selectedTrial.name}: {selectedTrial.indication}
            </h2>
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">{selectedTrial.nctNumber}</Badge>
              <Badge variant="secondary">{selectedTrial.indication}</Badge>
              <Badge variant="default" className="bg-purple-600">
                {selectedTrial.phase}
              </Badge>
              <Badge variant="outline" className="border-green-500 text-green-700">
                {selectedTrial.status}
              </Badge>
            </div>
          </div>
          <div className="w-full md:w-auto">
            <Select value={selectedTrial.id} onValueChange={handleTrialChange}>
              <SelectTrigger className="w-full md:w-[260px]">
                <SelectValue placeholder="Select trial" />
              </SelectTrigger>
              <SelectContent>
                {trialData.map((trial) => (
                  <SelectItem 
                    key={trial.id} 
                    value={trial.id}
                    disabled={!isTrialEnabled(trial.id)}
                    className={!isTrialEnabled(trial.id) ? "opacity-50 cursor-not-allowed" : ""}
                  >
                    <div className="flex items-center justify-between w-full gap-2">
                      {!isTrialEnabled(trial.id) && <Lock className="h-3 w-3 text-muted-foreground text-red-800" />}
                      
                      <span>{trial.name}: {trial.indication}</span>
                      
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
