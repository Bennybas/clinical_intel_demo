import { DashboardHeader } from "@/components/dashboard-header"
import { DashboardShell } from "@/components/dashboard-shell"
import { TrialSelector } from "@/components/trial-selector"
import { TrialDashboard } from "@/components/trial-dashboard"
import { CompetitiveIntelligence } from "@/components/competitive-intelligence"
import { RiskMinimization } from "@/components/risk-minimization"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrialContextProvider } from "@/components/trial-context-provider"

export default function Dashboard() {
  return (
    <div className="flex min-h-screen flex-col">
      <DashboardHeader />
      <div className="flex-1">
        <DashboardShell>
          <TrialContextProvider>
            <TrialSelector />
            <div className="mt-6">
              <Tabs defaultValue="dashboard" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="dashboard">Dashboard</TabsTrigger>
                  <TabsTrigger value="competitive">Competitive Intelligence</TabsTrigger>
                  {/* <TabsTrigger value="risk">Risk Minimization</TabsTrigger> */}
                </TabsList>
                <TabsContent value="dashboard" className="mt-6">
                  <TrialDashboard />
                </TabsContent>
                <TabsContent value="competitive" className="mt-6">
                  <CompetitiveIntelligence />
                </TabsContent>
                <TabsContent value="risk" className="mt-6">
                  <RiskMinimization />
                </TabsContent>
              </Tabs>
            </div>
          </TrialContextProvider>
        </DashboardShell>
      </div>
    </div>
  )
}

// 