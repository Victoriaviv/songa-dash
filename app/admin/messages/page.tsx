"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Trash2, Mail, MailOpen } from "lucide-react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

type Message = {
  id: string
  name: string
  email: string
  subject: string
  message: string
  status: "read" | "unread"
  created_at: string
}

const initialMessages: Message[] = [
  {
    id: "1",
    name: "John Doe",
    email: "john.doe@example.com",
    subject: "Inquiry about Youth Leadership Program",
    message:
      "Hello, I'm interested in learning more about the Youth Leadership Program. Could you provide more details about the application process and requirements?",
    status: "unread",
    created_at: "2024-03-15T10:30:00Z",
  },
  {
    id: "2",
    name: "Jane Smith",
    email: "jane.smith@example.com",
    subject: "Partnership Opportunity",
    message:
      "We are a local NGO working in education and would like to explore partnership opportunities with Songa Scholars Foundation.",
    status: "unread",
    created_at: "2024-03-14T14:20:00Z",
  },
  {
    id: "3",
    name: "Robert Johnson",
    email: "robert.j@example.com",
    subject: "Volunteer Application",
    message:
      "I would like to volunteer with your organization. I have experience in teaching and community development.",
    status: "read",
    created_at: "2024-03-13T09:15:00Z",
  },
  {
    id: "4",
    name: "Emily Brown",
    email: "emily.brown@example.com",
    subject: "Donation Information",
    message: "How can I make a donation to support your programs? Do you accept international donations?",
    status: "read",
    created_at: "2024-03-12T16:45:00Z",
  },
]

export default function MessagesPage() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const unreadCount = messages.filter((m) => m.status === "unread").length

  const handleViewMessage = (message: Message) => {
    setSelectedMessage(message)
    setIsDialogOpen(true)
    // Mark as read when viewing
    if (message.status === "unread") {
      setMessages(messages.map((m) => (m.id === message.id ? { ...m, status: "read" } : m)))
    }
  }

  const handleToggleStatus = (id: string) => {
    setMessages(messages.map((m) => (m.id === id ? { ...m, status: m.status === "read" ? "unread" : "read" } : m)))
  }

  const handleDeleteMessage = (id: string) => {
    if (confirm("Are you sure you want to delete this message?")) {
      setMessages(messages.filter((m) => m.id !== id))
      if (selectedMessage?.id === id) {
        setIsDialogOpen(false)
        setSelectedMessage(null)
      }
    }
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Messages</h1>
        <p className="text-muted-foreground">View and manage contact form submissions ({unreadCount} unread)</p>
      </div>

      <div className="flex flex-col gap-4">
        {messages.map((message) => (
          <Card
            key={message.id}
            className={`cursor-pointer transition-colors hover:bg-accent ${
              message.status === "unread" ? "border-l-4 border-l-primary" : ""
            }`}
            onClick={() => handleViewMessage(message)}
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <CardTitle className="text-lg">{message.subject}</CardTitle>
                    {message.status === "unread" && <Badge variant="default">New</Badge>}
                  </div>
                  <CardDescription>
                    From: {message.name} ({message.email})
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleToggleStatus(message.id)
                    }}
                  >
                    {message.status === "read" ? <Mail className="h-4 w-4" /> : <MailOpen className="h-4 w-4" />}
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleDeleteMessage(message.id)
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground line-clamp-2">{message.message}</p>
              <p className="text-xs text-muted-foreground mt-2">{formatDate(message.created_at)}</p>
            </CardContent>
          </Card>
        ))}

        {messages.length === 0 && (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Mail className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No messages yet</p>
            </CardContent>
          </Card>
        )}
      </div>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>{selectedMessage?.subject}</DialogTitle>
            <DialogDescription>
              From: {selectedMessage?.name} ({selectedMessage?.email})
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">
                {selectedMessage && formatDate(selectedMessage.created_at)}
              </p>
              <p className="text-sm whitespace-pre-wrap">{selectedMessage?.message}</p>
            </div>
            <div className="flex gap-2 justify-end">
              <Button
                variant="outline"
                onClick={() => {
                  if (selectedMessage) {
                    handleToggleStatus(selectedMessage.id)
                  }
                }}
              >
                Mark as {selectedMessage?.status === "read" ? "Unread" : "Read"}
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  if (selectedMessage) {
                    handleDeleteMessage(selectedMessage.id)
                  }
                }}
              >
                <Trash2 className="mr-2 h-4 w-4" />
                Delete
              </Button>
              <Button variant="default" asChild>
                <a href={`mailto:${selectedMessage?.email}`}>Reply via Email</a>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
