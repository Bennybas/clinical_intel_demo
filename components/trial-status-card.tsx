import { ArrowDownIcon, ArrowRightIcon, ArrowUpIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface TrialStatusCardProps {
  title: string
  count: number
  change: number
  status: "increase" | "decrease" | "neutral"
}

export function TrialStatusCard({ title, count, change, status }: TrialStatusCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-row items-center justify-between space-y-0 pb-2">
          <p className="text-sm font-medium">{title}</p>
          {status === "increase" ? (
            <div className="flex items-center text-green-500">
              <ArrowUpIcon className="h-4 w-4 mr-1" />
              <span className="text-xs">+{change}</span>
            </div>
          ) : status === "decrease" ? (
            <div className="flex items-center text-red-500">
              <ArrowDownIcon className="h-4 w-4 mr-1" />
              <span className="text-xs">{change}</span>
            </div>
          ) : (
            <div className="flex items-center text-gray-500">
              <ArrowRightIcon className="h-4 w-4 mr-1" />
              <span className="text-xs">{change}</span>
            </div>
          )}
        </div>
        <div className="flex items-baseline">
          <h3 className="text-2xl font-bold">{count}</h3>
          <p className="ml-2 text-xs text-muted-foreground">trials</p>
        </div>
      </CardContent>
    </Card>
  )
}
