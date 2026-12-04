import { useEffect, useState } from "react";
import { Check, Flame, Pencil, User, X } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { useDailyStreak } from "@/hooks/useDailyStreak";
import type { PerformanceHistory } from "@/types/history";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    placeholderName: "Player",
    nicknameLabel: "Nickname",
    nicknamePlaceholder: "Your nickname",
    edit: "Edit nickname",
    save: "Save",
    cancel: "Cancel",
    tests: (n: number) => `${n} ${n === 1 ? "test" : "tests"} recorded`,
    streak: (n: number) => `${n}-day streak`,
    localOnly: "Your data is stored only on this device.",
  },
  fr: {
    placeholderName: "Joueur",
    nicknameLabel: "Pseudo",
    nicknamePlaceholder: "Votre pseudo",
    edit: "Modifier le pseudo",
    save: "Enregistrer",
    cancel: "Annuler",
    tests: (n: number) => `${n} ${n > 1 ? "tests enregistrés" : "test enregistré"}`,
    streak: (n: number) => `Série de ${n} ${n > 1 ? "jours" : "jour"}`,
    localOnly: "Vos données sont stockées uniquement sur cet appareil.",
  },
};

const NAME_MAX_LENGTH = 24;

const initialHistory: PerformanceHistory = {
  reflex: [],
  typing: [],
  timePerception: [],
  aimTrainer: [],
  colorSensitivity: [],
  colorMemory: [],
  circleMemory: [],
  peripheralVision: []
};

export function ProfileHeader() {
  const [name, setName] = useLocalStorage<string>("profile-name", "");
  const [history] = useLocalStorage<PerformanceHistory>("performance-history", initialHistory);
  const { streak } = useDailyStreak();
  const t = useT(translations);
  const [mounted, setMounted] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <Card className="mb-6 h-40 animate-pulse bg-secondary/20" />;
  }

  const savedName = typeof name === "string" ? name.trim() : "";
  const initial = Array.from(savedName)[0]?.toUpperCase();
  const totalTests = Object.values(history ?? {}).reduce(
    (sum, results) => sum + (Array.isArray(results) ? results.length : 0),
    0
  );

  const startEditing = () => {
    setDraft(savedName);
    setEditing(true);
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setName(draft.trim().slice(0, NAME_MAX_LENGTH));
    setEditing(false);
  };

  return (
    <Card className="mb-6">
      <CardContent className="p-4 sm:p-6">
        <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6">
          <Avatar className="h-24 w-24">
            <AvatarFallback className="text-3xl font-bold">
              {initial ?? <User className="h-10 w-10 text-muted-foreground" />}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 text-center md:text-left">
            {editing ? (
              <form onSubmit={handleSubmit} className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
                <Input
                  autoFocus
                  value={draft}
                  onChange={(event) => setDraft(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setEditing(false);
                  }}
                  maxLength={NAME_MAX_LENGTH}
                  placeholder={t.nicknamePlaceholder}
                  aria-label={t.nicknameLabel}
                  className="w-56"
                />
                <Button type="submit" size="sm">
                  <Check className="mr-2 h-4 w-4" />
                  {t.save}
                </Button>
                <Button type="button" size="sm" variant="ghost" onClick={() => setEditing(false)}>
                  <X className="mr-2 h-4 w-4" />
                  {t.cancel}
                </Button>
              </form>
            ) : (
              <div className="flex items-center gap-2 justify-center md:justify-start">
                <h2 className="text-2xl font-bold break-all">{savedName || t.placeholderName}</h2>
                <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0" onClick={startEditing} aria-label={t.edit} title={t.edit}>
                  <Pencil className="h-4 w-4" />
                </Button>
              </div>
            )}
            <div className="mt-2 flex flex-wrap gap-2 justify-center md:justify-start">
              <Badge variant="secondary">{t.tests(totalTests)}</Badge>
              <Badge variant="outline">
                <Flame className="mr-1 h-3 w-3" />
                {t.streak(streak)}
              </Badge>
            </div>
            <p className="mt-2 text-xs text-muted-foreground">{t.localOnly}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
