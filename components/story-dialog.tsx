"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

type Story = {
  id: string
  title: string
  description: string
  image: string
  category: string
  date: string
}

type StoryDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  story: Story | null
  onSave: (story: Story | Omit<Story, "id">) => void
}

export function StoryDialog({ open, onOpenChange, story, onSave }: StoryDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    category: "",
    date: "",
  })

  useEffect(() => {
    if (story) {
      setFormData({
        title: story.title,
        description: story.description,
        image: story.image,
        category: story.category,
        date: story.date,
      })
    } else {
      setFormData({
        title: "",
        description: "",
        image: "",
        category: "",
        date: new Date().toISOString().split("T")[0],
      })
    }
  }, [story, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (story) {
      onSave({ ...formData, id: story.id })
    } else {
      onSave(formData)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{story ? "Edit Story" : "Add New Story"}</DialogTitle>
          <DialogDescription>
            {story ? "Update the story details below." : "Fill in the details to create a new success story."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Story title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Story description"
              rows={4}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="/story-image.jpg"
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                id="category"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g., Education, Employment"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="date">Date</Label>
              <Input
                id="date"
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{story ? "Update" : "Create"} Story</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
