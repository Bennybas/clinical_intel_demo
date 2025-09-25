"use client"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CheckCircle2, Clock, AlertTriangle } from "lucide-react"
import { useTrialContext } from "./trial-selector"

// Define trial-specific mitigation strategies
const mitigationStrategiesData = {
  recharge1: [
    {
      risk: "Enrollment Pace (~22.2 patients/month, ~5% below benchmark)",
      strategy: "Prioritize high-performing sites with previous HS trial success (e.g., from SUNSHINE/SUNRISE).  - Deploy patient engagement strategies (education, social media).  - Consider expanding to additional high-recruiting geographies.",
      benchmark: "Phase 3 HS trials average 23.9 pts/month (PIONEER, BE HEARD)",
      status: "Low Risk",
      outcome: "May complete enrollment in ~25 months if pace maintained."
    },
    {
      risk: "Dropout Trends (High attrition risk over 76 weeks)",
      strategy: "Implement mobile health apps and telehealth check-ins (as BE HEARD did).  - Offer adherence incentives, travel reimbursement.  - Regularly communicate trial value and monitor patient satisfaction.",
      benchmark: "Attrition ~18–25% at 52 weeks (SUNSHINE/SUNRISE, BE HEARD)",
      status: "High Risk",
      outcome: "Long duration + chronic pain condition = higher risk of dropout."
    },
    {
      risk: "Geographic/Site Dispersion (82 sites across ~15 countries)",
      strategy: "Implement centralized monitoring and virtual site management.  - Prioritize top-enrolling sites for additional recruitment support.  - Use digital dashboards to track site-level performance and flag delays.",
      benchmark: "101 sites/14 countries (PIONEER), 219 sites/40 countries (SUN)",
      status: "Moderate Risk",
      outcome: "Site volume manageable but distributed oversight needed."
    },
    {
      risk: "Trial Burden (76 weeks total with oral + dummy dosing)",
      strategy: "Emphasize oral convenience in patient messaging.  - Reduce visit burden via remote assessments.  - Streamline assessments where possible based on protocol tolerances.",
      benchmark: "RECHARGE-1: 76 weeks, PIONEER: 36 weeks, BE HEARD: 48 weeks",
      status: "High Risk",
      outcome: "Extended treatment may deter/lose patients without supportive services."
    },
    {
      risk: "Competing Trial Risk (2 active HS trials at RECHARGE-1 sites)",
      strategy: "Monitor patient availability and enrollment rate trends.  - Collaborate with sites to avoid recruitment conflict.  - Implement early alerts for lagging performance.",
      benchmark: "Competing trials can reduce enrollment by 22–27%",
      status: "Low Risk (for now)",
      outcome: "Minor site overlap now, but still warrants continuous surveillance."
    }
  ]
  ,
  recharge2: [
    {
      risk: "Site Activation Delays",
      strategy: "Leverage RECHARGE 1 activation experience",
      impact: "medium",
      benchmark: "Reduced activation time by 25% in similar trials",
      status: "in-progress",
      outcome: "8 of 25 sites activated, process improvements ongoing",
    },
    {
      risk: "Competing Trial Impact",
      strategy: "Careful site selection to minimize overlap",
      impact: "high",
      benchmark: "Similar approach increased enrollment by 20% in comparable situations",
      status: "completed",
      outcome: "Sites selected with minimal overlap with RECHARGE 1",
    },
    {
      risk: "Protocol Complexity",
      strategy: "Additional site training on inclusion/exclusion criteria",
      impact: "medium",
      benchmark: "Reduced screen failures by 20% in similar trials",
      status: "in-progress",
      outcome: "Training materials developed, 10 of 25 sites completed",
    },

    {
      risk: "Patient Retention",
      strategy: "Patient engagement program",
      impact: "low",
      benchmark: "Reduced dropout rates by 25% in similar trials",
      status: "planned",
      outcome: "Program design in progress",
    },
  ],
  actfirst: [
    {
      risk: "PSMA-PET Availability",
      strategy: "Partnerships with imaging centers",
      impact: "high",
      benchmark: "Increased screening capacity by 40% in similar trials",
      status: "in-progress",
      outcome: "Partnerships established with 12 imaging centers",
    },
    {
      risk: "Competing Trial Impact",
      strategy: "Enhanced site selection strategy",
      impact: "medium",
      benchmark: "Similar approach increased enrollment by 20% in comparable situations",
      status: "completed",
      outcome: "Sites selected with focus on PSMA-PET availability",
    },
    {
      risk: "Protocol Complexity",
      strategy: "Simplified PSMA eligibility criteria",
      impact: "high",
      benchmark: "Reduced screen failures by 15% in similar trials",
      status: "in-progress",
      outcome: "Criteria refinement in progress",
    },
    {
      risk: "Radiopharmaceutical Logistics",
      strategy: "Robust supply chain management",
      impact: "medium",
      benchmark: "Reduced logistical issues by 80% in similar trials",
      status: "in-progress",
      outcome: "Supply chain protocols established, monitoring ongoing",
    },
    {
      risk: "Patient Retention",
      strategy: "Close patient monitoring program",
      impact: "low",
      benchmark: "Reduced dropout rates by 20% in similar trials",
      status: "planned",
      outcome: "Program design in progress",
    },
  ],
}

export function MitigationStrategies() {
  const { selectedTrial } = useTrialContext()
  const mitigationStrategies = mitigationStrategiesData[selectedTrial.id]

  return (
    <Card
    tooltipContent={
      {
        description:`Benchmarked approaches to minimize identified risks`
      }
    }
    >
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Mitigation Strategies</CardTitle>
          
        </div>
        <Button variant="outline" size="sm">
          Download mitigation plan
        </Button>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">Risk</TableHead>
              <TableHead className="w-[250px]">Mitigation Strategy</TableHead>
              <TableHead>Benchmark</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Outcome</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {mitigationStrategies.map((item, index) => (
              <TableRow key={index}>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">{item.risk}</span>
                    <Badge
                      variant={
                        item.impact === "high" ? "destructive" : item.impact === "medium" ? "default" : "outline"
                      }
                    >
                      {item.impact}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>{item.strategy}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{item.benchmark}</TableCell>
                <TableCell>
                  <div className="flex items-center gap-1">
                    {item.status === "completed" ? (
                      <CheckCircle2 className="h-4 w-4 text-green-500" />
                    ) : item.status === "in-progress" ? (
                      <Clock className="h-4 w-4 text-blue-500" />
                    ) : (
                      <AlertTriangle className="h-4 w-4 text-amber-500" />
                    )}
                    <span
                      className="text-blue-600"
                        
                    >
                      {item.status}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="text-sm">{item.outcome}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
