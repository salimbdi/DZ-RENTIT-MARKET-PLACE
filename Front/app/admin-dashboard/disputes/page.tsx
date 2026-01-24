import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { AlertCircle, Clock, CheckCircle } from "lucide-react"

export default function DisputesPage() {
  const disputes = [
    {
      id: "#D-2034",
      item: "Professional Camera Sony A7",
      reporter: "Sarah Mokrani",
      reported: "Yacine Hadj",
      issue: "Item not as described - missing lens cap and battery",
      status: "pending",
      date: "2 hours ago",
      severity: "medium",
    },
    {
      id: "#D-2033",
      item: "Mountain Bike",
      reporter: "Ahmed Benali",
      reported: "Karim Mansouri",
      issue: "Late return - item returned 2 days after agreed date",
      status: "investigating",
      date: "1 day ago",
      severity: "low",
    },
    {
      id: "#D-2032",
      item: "Camping Tent",
      reporter: "Amina Bouzid",
      reported: "Mehdi Zerrouki",
      issue: "Item damaged - tent pole broken during rental period",
      status: "resolved",
      date: "3 days ago",
      severity: "high",
    },
    {
      id: "#D-2031",
      item: "Electric Drill",
      reporter: "Fatima Hadj",
      reported: "Youssef Mokrani",
      issue: "Payment dispute - incorrect rental period charged",
      status: "pending",
      date: "4 days ago",
      severity: "high",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dispute Management</h1>
        <p className="text-muted-foreground">Resolve conflicts between users</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Disputes</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">127</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">7</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Investigating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">5</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">115</div>
          </CardContent>
        </Card>
      </div>

      {/* Disputes List */}
      <Card>
        <CardHeader>
          <CardTitle>Active Disputes</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {disputes.map((dispute) => (
              <div key={dispute.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    {dispute.status === "resolved" && <CheckCircle className="h-5 w-5 text-green-600 mt-1 shrink-0" />}
                    {dispute.status === "investigating" && <Clock className="h-5 w-5 text-blue-600 mt-1 shrink-0" />}
                    {dispute.status === "pending" && <AlertCircle className="h-5 w-5 text-yellow-600 mt-1 shrink-0" />}
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{dispute.id}</span>
                        <Badge
                          variant={
                            dispute.severity === "high"
                              ? "destructive"
                              : dispute.severity === "medium"
                                ? "secondary"
                                : "outline"
                          }
                        >
                          {dispute.severity}
                        </Badge>
                        <Badge variant="outline">{dispute.status}</Badge>
                      </div>
                      <p className="font-medium">{dispute.item}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        <span className="font-medium">{dispute.reporter}</span> vs{" "}
                        <span className="font-medium">{dispute.reported}</span>
                      </p>
                      <p className="text-sm mt-2">{dispute.issue}</p>
                    </div>
                  </div>
                  <span className="text-xs text-muted-foreground whitespace-nowrap">{dispute.date}</span>
                </div>
                {dispute.status !== "resolved" && (
                  <div className="flex gap-2 pt-2">
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                    <Button size="sm">Take Action</Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
