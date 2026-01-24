import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { CheckCircle, XCircle, Clock, FileText } from "lucide-react"

export default function VerificationsPage() {
  const verifications = [
    {
      id: 1,
      user: "Mehdi Benali",
      email: "mehdi.benali@email.dz",
      avatar: "/user1.png",
      type: "ID Verification",
      status: "pending",
      submittedDate: "2 hours ago",
      documents: 2,
    },
    {
      id: 2,
      user: "Amina Bouzid",
      email: "amina.bouzid@email.dz",
      avatar: "/user2.png",
      type: "Address Verification",
      status: "pending",
      submittedDate: "5 hours ago",
      documents: 3,
    },
    {
      id: 3,
      user: "Yacine Hadj",
      email: "yacine.hadj@email.dz",
      avatar: "/user3.png",
      type: "ID Verification",
      status: "approved",
      submittedDate: "1 day ago",
      documents: 2,
    },
    {
      id: 4,
      user: "Fatima Mokrani",
      email: "fatima.mokrani@email.dz",
      avatar: "/user4.png",
      type: "Business Verification",
      status: "pending",
      submittedDate: "1 day ago",
      documents: 5,
    },
    {
      id: 5,
      user: "Karim Zerrouki",
      email: "karim.zerrouki@email.dz",
      avatar: "/user5.png",
      type: "ID Verification",
      status: "rejected",
      submittedDate: "2 days ago",
      documents: 1,
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User Verifications</h1>
        <p className="text-muted-foreground">Review and approve user verification requests</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Requests</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">1,847</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">15</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Approved</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">1,721</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Rejected</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">111</div>
          </CardContent>
        </Card>
      </div>

      {/* Verifications List */}
      <Card>
        <CardHeader>
          <CardTitle>Verification Requests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {verifications.map((verification) => (
              <div
                key={verification.id}
                className="flex items-center justify-between border-b last:border-0 pb-4 last:pb-0"
              >
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={verification.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{verification.user.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{verification.user}</p>
                    <p className="text-sm text-muted-foreground">{verification.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="outline">{verification.type}</Badge>
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <FileText className="h-3 w-3" />
                        {verification.documents} documents
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <Badge
                      variant={
                        verification.status === "approved"
                          ? "default"
                          : verification.status === "pending"
                            ? "secondary"
                            : "destructive"
                      }
                    >
                      {verification.status === "approved" && <CheckCircle className="mr-1 h-3 w-3" />}
                      {verification.status === "pending" && <Clock className="mr-1 h-3 w-3" />}
                      {verification.status === "rejected" && <XCircle className="mr-1 h-3 w-3" />}
                      {verification.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{verification.submittedDate}</p>
                  </div>
                  {verification.status === "pending" && (
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        Review
                      </Button>
                      <Button size="sm">Approve</Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
