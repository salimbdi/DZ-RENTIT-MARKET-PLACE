import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Flag, AlertCircle, CheckCircle, XCircle } from "lucide-react"

export default function ReportsPage() {
  const reports = [
    {
      id: "#RPT-4521",
      type: "Inappropriate Content",
      reportedItem: "Gaming Console PS5",
      reportedBy: "Ahmed Benali",
      reportedUser: "Yacine Hadj",
      reason: "Suspected counterfeit product description",
      status: "pending",
      severity: "high",
      date: "1 hour ago",
    },
    {
      id: "#RPT-4520",
      type: "Spam",
      reportedItem: "N/A - User Profile",
      reportedBy: "Sarah Mokrani",
      reportedUser: "Spam Account 123",
      reason: "Multiple spam messages sent to users",
      status: "investigating",
      severity: "high",
      date: "3 hours ago",
    },
    {
      id: "#RPT-4519",
      type: "Scam Attempt",
      reportedItem: "iPhone 15 Pro",
      reportedBy: "Karim Mansouri",
      reportedUser: "Suspicious Seller",
      reason: "Requesting payment outside platform",
      status: "resolved",
      severity: "critical",
      date: "1 day ago",
    },
    {
      id: "#RPT-4518",
      type: "Harassment",
      reportedItem: "N/A - Chat Message",
      reportedBy: "Amina Bouzid",
      reportedUser: "Rude User",
      reason: "Offensive and threatening messages in chat",
      status: "resolved",
      severity: "high",
      date: "2 days ago",
    },
    {
      id: "#RPT-4517",
      type: "Misleading Info",
      reportedItem: "Electric Scooter",
      reportedBy: "Mehdi Zerrouki",
      reportedUser: "Fast Deals",
      reason: "Item condition not matching description",
      status: "dismissed",
      severity: "low",
      date: "3 days ago",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reports Management</h1>
        <p className="text-muted-foreground">Review flagged content and user reports</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-5">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Reports</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">847</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">12</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Investigating</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">8</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Resolved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">805</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Dismissed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">22</div>
          </CardContent>
        </Card>
      </div>

      {/* Reports List */}
      <Card>
        <CardHeader>
          <CardTitle>Flagged Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {reports.map((report) => (
              <div key={report.id} className="border rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <Flag className="h-5 w-5 text-red-600 mt-1 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="font-semibold">{report.id}</span>
                        <Badge variant="outline">{report.type}</Badge>
                        <Badge
                          variant={
                            report.severity === "critical"
                              ? "destructive"
                              : report.severity === "high"
                                ? "destructive"
                                : report.severity === "medium"
                                  ? "secondary"
                                  : "outline"
                          }
                        >
                          {report.severity}
                        </Badge>
                      </div>
                      <p className="font-medium">{report.reportedItem}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        Reported by <span className="font-medium">{report.reportedBy}</span> against{" "}
                        <span className="font-medium">{report.reportedUser}</span>
                      </p>
                      <p className="text-sm mt-2 bg-muted p-2 rounded">{report.reason}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge
                          variant={
                            report.status === "resolved"
                              ? "default"
                              : report.status === "investigating"
                                ? "secondary"
                                : report.status === "dismissed"
                                  ? "outline"
                                  : "secondary"
                          }
                        >
                          {report.status === "resolved" && <CheckCircle className="mr-1 h-3 w-3" />}
                          {report.status === "investigating" && <AlertCircle className="mr-1 h-3 w-3" />}
                          {report.status === "dismissed" && <XCircle className="mr-1 h-3 w-3" />}
                          {report.status}
                        </Badge>
                        <span className="text-xs text-muted-foreground">{report.date}</span>
                      </div>
                    </div>
                  </div>
                </div>
                {report.status === "pending" && (
                  <div className="flex gap-2 pt-2">
                    <Button size="sm">Investigate</Button>
                    <Button size="sm" variant="outline">
                      Dismiss
                    </Button>
                    <Button size="sm" variant="destructive">
                      Take Action
                    </Button>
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
