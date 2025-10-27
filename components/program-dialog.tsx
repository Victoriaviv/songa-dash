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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Program = {
  id: string
  title: string
  description: string
  image: string
  target_audience: string
  duration: string
  status: "active" | "inactive" | "upcoming"
}

type ProgramDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  program: Program | null
  onSave: (program: Program | Omit<Program, "id">) => void
}

export function ProgramDialog({ open, onOpenChange, program, onSave }: ProgramDialogProps) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    image: "",
    target_audience: "",
    duration: "",
    status: "active" as Program["status"],
  })

  useEffect(() => {
    if (program) {
      setFormData({
        title: program.title,
        description: program.description,
        image: program.image,
        target_audience: program.target_audience,
        duration: program.duration,
        status: program.status,
      })
    } else {
      setFormData({
        title: "",
        description: "",
        image: "",
        target_audience: "",
        duration: "",
        status: "active",
      })
    }
  }, [program, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (program) {
      onSave({ ...formData, id: program.id })
    } else {
      onSave(formData)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{program ? "Edit Program" : "Add New Program"}</DialogTitle>
          <DialogDescription>
            {program ? "Update the program details below." : "Fill in the details to create a new program."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Title</Label>
            <Input
              id="title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Program title"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Program description"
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
              placeholder="/program-code-abstract.png"
              required
            />
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="target_audience">Target Audience</Label>
              <Input
                id="target_audience"
                value={formData.target_audience}
                onChange={(e) => setFormData({ ...formData, target_audience: e.target.value })}
                placeholder="e.g., Youth aged 15-25"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="duration">Duration</Label>
              <Input
                id="duration"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="e.g., 6 months"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <Select
              value={formData.status}
              onValueChange={(value: Program["status"]) => setFormData({ ...formData, status: value })}
            >
              <SelectTrigger id="status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="inactive">Inactive</SelectItem>
                <SelectItem value="upcoming">Upcoming</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{program ? "Update" : "Create"} Program</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
