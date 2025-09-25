"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { BenchmarkingChart } from "@/components/benchmarking-chart"
import { BenchmarkingTable } from "@/components/benchmarking-table"

export function BenchmarkingDashboard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contextual Benchmarking</CardTitle>
        <CardDescription>Compare your trial against relevant industry standards</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="chart">
          <div className="flex justify-between items-center mb-4">
            <TabsList>
              <TabsTrigger value="chart">Visual Comparison</TabsTrigger>
              <TabsTrigger value="table">Detailed Metrics</TabsTrigger>
            </TabsList>
            <div className="flex gap-2">
              <select className="rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                <option>Similar Oncology Trials</option>
                <option>Same Indication</option>
                <option>Same Phase</option>
                <option>Same Endpoint</option>
              </select>
            </div>
          </div>
          <TabsContent value="chart">
            <BenchmarkingChart />
          </TabsContent>
          <TabsContent value="table">
            <BenchmarkingTable />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  )
}
