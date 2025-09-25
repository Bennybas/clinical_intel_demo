import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Clock, FileText, TrendingUp } from "lucide-react"

export function PhaseInsights() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Phase Insights</CardTitle>
        <CardDescription>Critical intelligence for the enrollment phase</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="intelligence">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="intelligence">Intelligence</TabsTrigger>
            <TabsTrigger value="benchmarks">Benchmarks</TabsTrigger>
            <TabsTrigger value="risks">Risks</TabsTrigger>
          </TabsList>
          <TabsContent value="intelligence" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Enrollment Pace</h4>
                  <p className="text-sm text-muted-foreground">
                    Current enrollment rate is 1.8 patients/site/month, 20% faster than similar trials
                    
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FileText className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Protocol Adherence</h4>
                  <p className="text-sm text-muted-foreground">
                    12% protocol deviation rate, lower than the 18% average for similar oncology trials
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <TrendingUp className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Site Performance</h4>
                  <p className="text-sm text-muted-foreground">
                    Top 3 sites are 35% more efficient than others; consider reallocation of resources
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="benchmarks" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Time Benchmarks</h4>
                  <p className="text-sm text-muted-foreground">
                    Enrollment phase typically takes 9.5 months for similar trials; you're on track to complete in 8
                    months
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <FileText className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Quality Benchmarks</h4>
                  <p className="text-sm text-muted-foreground">
                    Data query rate is 8.5% vs. industry average of 12.3% for similar trials
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <AlertCircle className="h-5 w-5 text-purple-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Efficiency Benchmarks</h4>
                  <p className="text-sm text-muted-foreground">
                    Screen failure rate is 32% vs. 28% industry average; consider protocol adjustments
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="risks" className="space-y-4 mt-4">
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <AlertCircle className="h-5 w-5 text-red-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">High Risk: Site #103 Performance</h4>
                  <p className="text-sm text-muted-foreground">
                    Site #103 has enrolled only 2 patients in 3 months, significantly below target
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Medium Risk: Protocol Amendment</h4>
                  <p className="text-sm text-muted-foreground">
                    30% likelihood of needing a protocol amendment based on similar trial patterns
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <AlertCircle className="h-5 w-5 text-amber-500 mt-0.5" />
                <div>
                  <h4 className="font-medium">Medium Risk: Competing Trial</h4>
                  <p className="text-sm text-muted-foreground">
                    Competitor trial NCT04355209 targeting same population may impact enrollment
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
