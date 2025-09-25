import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const benchmarkData = [
  {
    metric: "Time to Completion (months)",
    yourValue: 18.5,
    similarTrials: 21.2,
    topPerformers: 16.8,
    status: "better",
  },
  {
    metric: "Protocol Complexity Score",
    yourValue: 7.2,
    similarTrials: 6.5,
    topPerformers: 5.8,
    status: "worse",
  },
  {
    metric: "Enrollment Rate (patients/site/month)",
    yourValue: 1.8,
    similarTrials: 1.5,
    topPerformers: 2.3,
    status: "better",
  },
  {
    metric: "Protocol Amendments (avg)",
    yourValue: 2.0,
    similarTrials: 2.2,
    topPerformers: 1.4,
    status: "better",
  },
  {
    metric: "Site Activation Time (days)",
    yourValue: 95,
    similarTrials: 120,
    topPerformers: 85,
    status: "better",
  },
  {
    metric: "Data Query Rate (%)",
    yourValue: 8.5,
    similarTrials: 12.3,
    topPerformers: 6.2,
    status: "better",
  },
  {
    metric: "Screen Failure Rate (%)",
    yourValue: 32,
    similarTrials: 28,
    topPerformers: 22,
    status: "worse",
  },
]

export function BenchmarkingTable() {
  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[300px]">Metric</TableHead>
            <TableHead>Your Trial</TableHead>
            <TableHead>Similar Trials</TableHead>
            <TableHead>Top Performers</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {benchmarkData.map((item, index) => (
            <TableRow key={index}>
              <TableCell className="font-medium">{item.metric}</TableCell>
              <TableCell>{item.yourValue}</TableCell>
              <TableCell>{item.similarTrials}</TableCell>
              <TableCell>{item.topPerformers}</TableCell>
              <TableCell>
                <Badge variant={item.status === "better" ? "success" : "destructive"}>
                  {item.status === "better" ? "Better than average" : "Needs improvement"}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
