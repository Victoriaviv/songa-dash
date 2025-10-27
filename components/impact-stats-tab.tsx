"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, Pencil, Trash2, TrendingUp, Users, BookOpen, Award } from "lucide-react"
import { StatDialog } from "@/components/stat-dialog"

type Stat = {
  id: string
  label: string
  value: string
  icon: string
  order: number
}

const initialStats: Stat[] = [
  {
    id: "1",
    label: "Students Supported",
    value: "1,250+",
    icon: "Users",
    order: 1,
  },
  {
    id: "2",
    label: "Programs Completed",
    value: "45",
    icon: "BookOpen",
    order: 2,
  },
  {
    id: "3",
    label: "Success Rate",
    value: "92%",
    icon: "TrendingUp",
    order: 3,
  },
  {
    id: "4",
    label: "Awards Received",
    value: "12",
    icon: "Award",
    order: 4,
  },
]

const iconMap = {
  Users,
  BookOpen,
  TrendingUp,
  Award,
}

export function ImpactStatsTab() {
  const [stats, setStats] = useState<Stat[]>(initialStats)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingStat, setEditingStat] = useState<Stat | null>(null)

  const handleAddStat = (stat: Omit<Stat, "id">) => {
    const newStat = {
      ...stat,
      id: Date.now().toString(),
    }
    setStats([...stats, newStat].sort((a, b) => a.order - b.order))
    setIsDialogOpen(false)
  }

  const handleEditStat = (stat: Stat) => {
    setStats(stats.map((s) => (s.id === stat.id ? stat : s)).sort((a, b) => a.order - b.order))
    setIsDialogOpen(false)
    setEditingStat(null)
  }

  const handleDeleteStat = (id: string) => {
    if (confirm("Are you sure you want to delete this statistic?")) {
      setStats(stats.filter((s) => s.id !== id))
    }
  }

  const openEditDialog = (stat: Stat) => {
    setEditingStat(stat)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingStat(null)
    setIsDialogOpen(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Statistic
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = iconMap[stat.icon as keyof typeof iconMap] || TrendingUp
          return (
            <Card key={stat.id}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                <Icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold mb-4">{stat.value}</div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => openEditDialog(stat)}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 bg-transparent"
                    onClick={() => handleDeleteStat(stat.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <StatDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        stat={editingStat}
        onSave={editingStat ? handleEditStat : handleAddStat}
      />
    </div>
  )
}
