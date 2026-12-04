"use client";


import { ProfileHeader } from "@/components/profile/ProfileHeader";
import { StatsOverview } from "@/components/profile/StatsOverview";
import { PreferencesSettings } from "@/components/profile/PreferencesSettings";
import { DataManagement } from "@/components/profile/DataManagement";
import { CognitiveProfile } from "@/components/profile/CognitiveProfile";
import { DailyChallengeCard } from "@/components/DailyChallenge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    title: "My profile",
    stats: "Statistics",
    settings: "Settings",
  },
  fr: {
    title: "Mon profil",
    stats: "Statistiques",
    settings: "Paramètres",
  },
};

export default function Profile() {
  const t = useT(translations);

  return (

       <div className="container mx-auto px-4 py-8 max-w-5xl">
          <h1 className="text-3xl font-bold mb-6">{t.title}</h1>

          <ProfileHeader />

          <CognitiveProfile />

          <DailyChallengeCard className="mb-6" />

          <Tabs defaultValue="stats" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-8">
              <TabsTrigger value="stats">{t.stats}</TabsTrigger>
              <TabsTrigger value="settings">{t.settings}</TabsTrigger>
            </TabsList>
            <TabsContent value="stats" className="space-y-6">
              <StatsOverview />
            </TabsContent>
            <TabsContent value="settings" className="space-y-6">
              <PreferencesSettings />
              <DataManagement />
            </TabsContent>
          </Tabs>
       </div>

  )
}
