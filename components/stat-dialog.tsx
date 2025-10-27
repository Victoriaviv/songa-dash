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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type Stat = {
  id: string
  label: string
  value: string
  icon: string
  order: number
}

type StatDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  stat: Stat | null
  onSave: (stat: Stat | Omit<Stat, "id">) => void
}

const iconOptions = [
  { value: "Users", label: "Users" },
  { value: "BookOpen", label: "Book Open" },
  { value: "TrendingUp", label: "Trending Up" },
  { value: "Award", label: "Award" },
]

export function StatDialog({ open, onOpenChange, stat, onSave }: StatDialogProps) {
  const [formData, setFormData] = useState({
    label: "",
    value: "",
    icon: "TrendingUp",
    order: 1,
  })

  useEffect(() => {
    if (stat) {
      setFormData({
        label: stat.label,
        value: stat.value,
        icon: stat.icon,
        order: stat.order,
      })
    } else {
      setFormData({
        label: "",
        value: "",
        icon: "TrendingUp",
        order: 1,
      })
    }
  }, [stat, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (stat) {
      onSave({ ...formData, id: stat.id })
    } else {
      onSave(formData)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle>{stat ? "Edit Statistic" : "Add New Statistic"}</DialogTitle>
          <DialogDescription>
            {stat ? "Update the statistic details below." : "Fill in the details to create a new statistic."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="label">Label</Label>
            <Input
              id="label"
              value={formData.label}
              onChange={(e) => setFormData({ ...formData, label: e.target.value })}
              placeholder="e.g., Students Supported"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="value">Value</Label>
            <Input
              id="value"
              value={formData.value}
              onChange={(e) => setFormData({ ...formData, value: e.target.value })}
              placeholder="e.g., 1,250+"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="icon">Icon</Label>
            <Select value={formData.icon} onValueChange={(value) => setFormData({ ...formData, icon: value })}>
              <SelectTrigger id="icon">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {iconOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="order">Display Order</Label>
            <Input
              id="order"
              type="number"
              min="1"
              value={formData.order}
              onChange={(e) => setFormData({ ...formData, order: Number.parseInt(e.target.value) })}
              required
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{stat ? "Update" : "Create"} Statistic</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
