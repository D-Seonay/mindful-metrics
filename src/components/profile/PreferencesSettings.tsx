import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ThemeToggle } from "@/components/ThemeToggle"; // Reusing existing component for consistency
import { useSoundSystem } from "@/hooks/useSoundSystem";
import { useLocale, useT, type Locale } from "@/lib/i18n";

const translations = {
  en: {
    title: "Preferences",
    description: "Manage your app settings.",
    theme: "Theme",
    themeHint: "Switch between light and dark mode.",
    sound: "Sound effects",
    soundHint: "Play sounds on interactions.",
    language: "Language",
    languagePlaceholder: "Select a language",
  },
  fr: {
    title: "Préférences",
    description: "Gérez les paramètres de l'application.",
    theme: "Thème",
    themeHint: "Basculez entre le mode clair et le mode sombre.",
    sound: "Effets sonores",
    soundHint: "Jouer des sons lors des interactions.",
    language: "Langue",
    languagePlaceholder: "Sélectionnez une langue",
  },
};

export function PreferencesSettings() {
  const { isMuted, toggleMute } = useSoundSystem();
  const { locale, setLocale } = useLocale();
  const t = useT(translations);

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.title}</CardTitle>
        <CardDescription>
          {t.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">

        <div className="flex items-center justify-between space-x-2">
          <div className="space-y-1">
            <Label htmlFor="theme-toggle">{t.theme}</Label>
            <p className="text-sm text-muted-foreground">
              {t.themeHint}
            </p>
          </div>
          <div id="theme-toggle">
             <ThemeToggle />
          </div>
        </div>

        <div className="flex items-center justify-between space-x-2">
           <div className="space-y-1">
            <Label htmlFor="sound">{t.sound}</Label>
            <p className="text-sm text-muted-foreground">
              {t.soundHint}
            </p>
          </div>
          <Switch
            id="sound"
            checked={!isMuted}
            onCheckedChange={toggleMute}
          />
        </div>

        <div className="space-y-2">
            <Label htmlFor="language">{t.language}</Label>
             <Select value={locale} onValueChange={(value) => setLocale(value as Locale)}>
              <SelectTrigger id="language" className="w-[180px]">
                <SelectValue placeholder={t.languagePlaceholder} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="fr">Français</SelectItem>
              </SelectContent>
            </Select>
        </div>

      </CardContent>
    </Card>
  );
}
