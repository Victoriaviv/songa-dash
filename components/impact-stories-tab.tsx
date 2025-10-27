"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Plus, Pencil, Trash2 } from "lucide-react"
import { StoryDialog } from "@/components/story-dialog"

type Story = {
  id: string
  title: string
  description: string
  image: string
  category: string
  date: string
}

const initialStories: Story[] = [
  {
    id: "1",
    title: "From Student to Teacher",
    description:
      "Maria's journey from being a scholarship recipient to becoming a teacher in her community, inspiring the next generation.",
    image: "/story-teacher.jpg",
    category: "Education",
    date: "2024-01-15",
  },
  {
    id: "2",
    title: "Building a Brighter Future",
    description:
      "How our vocational training program helped John start his own carpentry business and employ five others.",
    image: "/story-carpenter.jpg",
    category: "Employment",
    date: "2024-02-20",
  },
  {
    id: "3",
    title: "Community Leadership",
    description:
      "Sarah's transformation from a shy participant to a confident community leader organizing local initiatives.",
    image: "/story-leader.jpg",
    category: "Leadership",
    date: "2024-03-10",
  },
]

export function ImpactStoriesTab() {
  const [stories, setStories] = useState<Story[]>(initialStories)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingStory, setEditingStory] = useState<Story | null>(null)

  const handleAddStory = (story: Omit<Story, "id">) => {
    const newStory = {
      ...story,
      id: Date.now().toString(),
    }
    setStories([...stories, newStory])
    setIsDialogOpen(false)
  }

  const handleEditStory = (story: Story) => {
    setStories(stories.map((s) => (s.id === story.id ? story : s)))
    setIsDialogOpen(false)
    setEditingStory(null)
  }

  const handleDeleteStory = (id: string) => {
    if (confirm("Are you sure you want to delete this story?")) {
      setStories(stories.filter((s) => s.id !== id))
    }
  }

  const openEditDialog = (story: Story) => {
    setEditingStory(story)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingStory(null)
    setIsDialogOpen(true)
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex justify-end">
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Story
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <Card key={story.id} className="flex flex-col">
            <CardHeader className="p-0">
              <img
                src={story.image || "/placeholder.svg"}
                alt={story.title}
                className="h-48 w-full object-cover rounded-t-lg"
              />
            </CardHeader>
            <CardContent className="flex-1 p-6">
              <div className="flex items-start justify-between gap-2 mb-2">
                <CardTitle className="text-xl">{story.title}</CardTitle>
                <Badge variant="secondary">{story.category}</Badge>
              </div>
              <CardDescription className="mb-4">{story.description}</CardDescription>
              <div className="text-sm text-muted-foreground">
                {new Date(story.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </CardContent>
            <CardFooter className="flex gap-2 p-6 pt-0">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => openEditDialog(story)}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => handleDeleteStory(story.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <StoryDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        story={editingStory}
        onSave={editingStory ? handleEditStory : handleAddStory}
      />
    </div>
  )
}
