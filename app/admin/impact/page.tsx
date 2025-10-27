"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ImpactStoriesTab } from "@/components/impact-stories-tab"
import { ImpactStatsTab } from "@/components/impact-stats-tab"

export default function ImpactPage() {
  return (
    <div className="flex flex-col gap-6 p-6 md:p-8">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl font-bold tracking-tight">Impact Management</h1>
        <p className="text-muted-foreground">Manage success stories and impact statistics</p>
      </div>

      <Tabs defaultValue="stories" className="w-full">
        <TabsList>
          <TabsTrigger value="stories">Success Stories</TabsTrigger>
          <TabsTrigger value="stats">Statistics</TabsTrigger>
        </TabsList>
        <TabsContent value="stories" className="mt-6">
          <ImpactStoriesTab />
        </TabsContent>
        <TabsContent value="stats" className="mt-6">
          <ImpactStatsTab />
        </TabsContent>
      </Tabs>
    </div>
  )
}
