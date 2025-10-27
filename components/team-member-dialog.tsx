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

type TeamMember = {
  id: string
  name: string
  role: string
  bio: string
  image: string
  social_links: {
    twitter?: string
    linkedin?: string
    email?: string
  }
  order: number
}

type TeamMemberDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  member: TeamMember | null
  onSave: (member: TeamMember | Omit<TeamMember, "id">) => void
}

export function TeamMemberDialog({ open, onOpenChange, member, onSave }: TeamMemberDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    role: "",
    bio: "",
    image: "",
    social_links: {
      twitter: "",
      linkedin: "",
      email: "",
    },
    order: 1,
  })

  useEffect(() => {
    if (member) {
      setFormData({
        name: member.name,
        role: member.role,
        bio: member.bio,
        image: member.image,
        social_links: {
          twitter: member.social_links.twitter || "",
          linkedin: member.social_links.linkedin || "",
          email: member.social_links.email || "",
        },
        order: member.order,
      })
    } else {
      setFormData({
        name: "",
        role: "",
        bio: "",
        image: "",
        social_links: {
          twitter: "",
          linkedin: "",
          email: "",
        },
        order: 1,
      })
    }
  }, [member, open])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Clean up social links - remove empty values
    const cleanedSocialLinks: { twitter?: string; linkedin?: string; email?: string } = {}
    if (formData.social_links.twitter) cleanedSocialLinks.twitter = formData.social_links.twitter
    if (formData.social_links.linkedin) cleanedSocialLinks.linkedin = formData.social_links.linkedin
    if (formData.social_links.email) cleanedSocialLinks.email = formData.social_links.email

    const dataToSave = {
      ...formData,
      social_links: cleanedSocialLinks,
    }

    if (member) {
      onSave({ ...dataToSave, id: member.id })
    } else {
      onSave(dataToSave)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{member ? "Edit Team Member" : "Add New Team Member"}</DialogTitle>
          <DialogDescription>
            {member ? "Update the team member details below." : "Fill in the details to add a new team member."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Full name"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Role</Label>
            <Input
              id="role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              placeholder="Job title or position"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              placeholder="Brief biography"
              rows={3}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="image">Image URL</Label>
            <Input
              id="image"
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              placeholder="/team-member.jpg"
              required
            />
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

          <div className="space-y-3">
            <Label>Social Links (Optional)</Label>
            <div className="space-y-2">
              <Input
                placeholder="Twitter URL"
                value={formData.social_links.twitter}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    social_links: { ...formData.social_links, twitter: e.target.value },
                  })
                }
              />
              <Input
                placeholder="LinkedIn URL"
                value={formData.social_links.linkedin}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    social_links: { ...formData.social_links, linkedin: e.target.value },
                  })
                }
              />
              <Input
                placeholder="Email address"
                type="email"
                value={formData.social_links.email}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    social_links: { ...formData.social_links, email: e.target.value },
                  })
                }
              />
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">{member ? "Update" : "Add"} Team Member</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
