import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, BookOpen, MessageSquare, TrendingUp } from "lucide-react"

export default function AdminDashboard() {
  const stats = [
    {
      title: "Total Programs",
      value: "12",
      description: "Active programs",
      icon: BookOpen,
      trend: "+2 this month",
    },
    {
      title: "Impact Stories",
      value: "45",
      description: "Published stories",
      icon: TrendingUp,
      trend: "+5 this month",
    },
    {
      title: "Team Members",
      value: "8",
      description: "Active members",
      icon: Users,
      trend: "No change",
    },
    {
      title: "New Messages",
      value: "23",
      description: "Unread messages",
      icon: MessageSquare,
      trend: "+12 today",
    },
  ]

  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome to Songa Scholars Foundation Admin Panel</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground">{stat.description}</p>
                <p className="text-xs text-muted-foreground mt-1">{stat.trend}</p>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <a
              href="/admin/programs"
              className="flex items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <BookOpen className="h-5 w-5" />
              <span>Manage Programs</span>
            </a>
            <a
              href="/admin/impact"
              className="flex items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <TrendingUp className="h-5 w-5" />
              <span>Update Impact Stories</span>
            </a>
            <a
              href="/admin/messages"
              className="flex items-center gap-2 p-3 rounded-lg hover:bg-accent transition-colors"
            >
              <MessageSquare className="h-5 w-5" />
              <span>View Messages</span>
            </a>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates and changes</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2" />
              <div className="flex-1">
                <p className="text-sm font-medium">New program added</p>
                <p className="text-xs text-muted-foreground">2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2" />
              <div className="flex-1">
                <p className="text-sm font-medium">Impact story published</p>
                <p className="text-xs text-muted-foreground">5 hours ago</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="h-2 w-2 rounded-full bg-primary mt-2" />
              <div className="flex-1">
                <p className="text-sm font-medium">Team member updated</p>
                <p className="text-xs text-muted-foreground">1 day ago</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
