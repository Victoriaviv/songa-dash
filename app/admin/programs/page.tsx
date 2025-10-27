"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { ProgramDialog } from "@/components/program-dialog"

type Program = {
  id: string
  title: string
  description: string
  image: string
  target_audience: string
  duration: string
  status: "active" | "inactive" | "upcoming"
}

// Mock data - will be replaced with Supabase data
const initialPrograms: Program[] = [
  {
    id: "1",
    title: "Youth Leadership Program",
    description: "Empowering young leaders through mentorship and skill development workshops.",
    image: "/youth-leadership.jpg",
    target_audience: "Youth aged 15-25",
    duration: "6 months",
    status: "active",
  },
  {
    id: "2",
    title: "Community Education Initiative",
    description: "Providing quality education resources to underserved communities.",
    image: "/community-education.jpg",
    target_audience: "All ages",
    duration: "Ongoing",
    status: "active",
  },
  {
    id: "3",
    title: "Women Empowerment Workshop",
    description: "Skills training and entrepreneurship support for women in rural areas.",
    image: "/women-empowerment.png",
    target_audience: "Women 18+",
    duration: "3 months",
    status: "upcoming",
  },
]

export default function ProgramsPage() {
  const [programs, setPrograms] = useState<Program[]>(initialPrograms)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingProgram, setEditingProgram] = useState<Program | null>(null)

  const handleAddProgram = (program: Omit<Program, "id">) => {
    const newProgram = {
      ...program,
      id: Date.now().toString(),
    }
    setPrograms([...programs, newProgram])
    setIsDialogOpen(false)
  }

  const handleEditProgram = (program: Program) => {
    setPrograms(programs.map((p) => (p.id === program.id ? program : p)))
    setIsDialogOpen(false)
    setEditingProgram(null)
  }

  const handleDeleteProgram = (id: string) => {
    if (confirm("Are you sure you want to delete this program?")) {
      setPrograms(programs.filter((p) => p.id !== id))
    }
  }

  const openEditDialog = (program: Program) => {
    setEditingProgram(program)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingProgram(null)
    setIsDialogOpen(true)
  }

  const getStatusColor = (status: Program["status"]) => {
    switch (status) {
      case "active":
        return "bg-green-500"
      case "inactive":
        return "bg-gray-500"
      case "upcoming":
        return "bg-blue-500"
      default:
        return "bg-gray-500"
    }
  }

  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Programs</h1>
          <p className="text-muted-foreground">Manage foundation programs and initiatives</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Program
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <Card key={program.id} className="flex flex-col">
            <CardHeader className="p-0">
              <img
                src={program.image || "/placeholder.svg"}
                alt={program.title}
                className="h-48 w-full object-cover rounded-t-lg"
              />
            </CardHeader>
            <CardContent className="flex-1 p-6">
              <div className="flex items-start justify-between gap-2 mb-2">
                <CardTitle className="text-xl">{program.title}</CardTitle>
                <Badge className={getStatusColor(program.status)}>{program.status}</Badge>
              </div>
              <CardDescription className="mb-4">{program.description}</CardDescription>
              <div className="flex flex-col gap-2 text-sm">
                <div>
                  <span className="font-medium">Target: </span>
                  <span className="text-muted-foreground">{program.target_audience}</span>
                </div>
                <div>
                  <span className="font-medium">Duration: </span>
                  <span className="text-muted-foreground">{program.duration}</span>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2 p-6 pt-0">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => openEditDialog(program)}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => handleDeleteProgram(program.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <ProgramDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        program={editingProgram}
        onSave={editingProgram ? handleEditProgram : handleAddProgram}
      />
    </div>
  )
}
