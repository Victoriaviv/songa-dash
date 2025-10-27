"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Plus, Pencil, Trash2, Twitter, Linkedin, Mail } from "lucide-react"
import { TeamMemberDialog } from "@/components/team-member-dialog"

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

const initialTeamMembers: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Sarah Johnson",
    role: "Executive Director",
    bio: "Leading the foundation with 15+ years of experience in education and community development.",
    image: "/team-sarah.jpg",
    social_links: {
      twitter: "https://twitter.com/sarahjohnson",
      linkedin: "https://linkedin.com/in/sarahjohnson",
      email: "sarah@songascholars.org",
    },
    order: 1,
  },
  {
    id: "2",
    name: "Michael Chen",
    role: "Program Director",
    bio: "Overseeing all educational programs and ensuring quality delivery to our communities.",
    image: "/team-michael.jpg",
    social_links: {
      linkedin: "https://linkedin.com/in/michaelchen",
      email: "michael@songascholars.org",
    },
    order: 2,
  },
  {
    id: "3",
    name: "Amara Okafor",
    role: "Community Outreach Manager",
    bio: "Building strong relationships with communities and coordinating local initiatives.",
    image: "/team-amara.jpg",
    social_links: {
      twitter: "https://twitter.com/amaraokafor",
      linkedin: "https://linkedin.com/in/amaraokafor",
      email: "amara@songascholars.org",
    },
    order: 3,
  },
  {
    id: "4",
    name: "David Martinez",
    role: "Finance Manager",
    bio: "Managing financial operations and ensuring transparent use of resources.",
    image: "/team-david.jpg",
    social_links: {
      linkedin: "https://linkedin.com/in/davidmartinez",
      email: "david@songascholars.org",
    },
    order: 4,
  },
]

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>(initialTeamMembers)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)

  const handleAddMember = (member: Omit<TeamMember, "id">) => {
    const newMember = {
      ...member,
      id: Date.now().toString(),
    }
    setTeamMembers([...teamMembers, newMember].sort((a, b) => a.order - b.order))
    setIsDialogOpen(false)
  }

  const handleEditMember = (member: TeamMember) => {
    setTeamMembers(teamMembers.map((m) => (m.id === member.id ? member : m)).sort((a, b) => a.order - b.order))
    setIsDialogOpen(false)
    setEditingMember(null)
  }

  const handleDeleteMember = (id: string) => {
    if (confirm("Are you sure you want to delete this team member?")) {
      setTeamMembers(teamMembers.filter((m) => m.id !== id))
    }
  }

  const openEditDialog = (member: TeamMember) => {
    setEditingMember(member)
    setIsDialogOpen(true)
  }

  const openAddDialog = () => {
    setEditingMember(null)
    setIsDialogOpen(true)
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
  }

  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Team Management</h1>
          <p className="text-muted-foreground">Manage team member profiles and information</p>
        </div>
        <Button onClick={openAddDialog}>
          <Plus className="mr-2 h-4 w-4" />
          Add Team Member
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <Card key={member.id} className="flex flex-col">
            <CardHeader className="flex flex-col items-center text-center pb-4">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage src={member.image || "/placeholder.svg"} alt={member.name} />
                <AvatarFallback>{getInitials(member.name)}</AvatarFallback>
              </Avatar>
              <div>
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </div>
            </CardHeader>
            <CardContent className="flex-1 text-center">
              <p className="text-sm text-muted-foreground">{member.bio}</p>
              <div className="flex justify-center gap-3 mt-4">
                {member.social_links.twitter && (
                  <a
                    href={member.social_links.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Twitter className="h-4 w-4" />
                  </a>
                )}
                {member.social_links.linkedin && (
                  <a
                    href={member.social_links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Linkedin className="h-4 w-4" />
                  </a>
                )}
                {member.social_links.email && (
                  <a
                    href={`mailto:${member.social_links.email}`}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                )}
              </div>
            </CardContent>
            <CardFooter className="flex gap-2 p-6 pt-0">
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => openEditDialog(member)}
              >
                <Pencil className="mr-2 h-4 w-4" />
                Edit
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex-1 bg-transparent"
                onClick={() => handleDeleteMember(member.id)}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <TeamMemberDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        member={editingMember}
        onSave={editingMember ? handleEditMember : handleAddMember}
      />
    </div>
  )
}
