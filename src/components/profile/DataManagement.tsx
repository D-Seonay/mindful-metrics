import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import type { PerformanceHistory } from "@/types/history";
import { Download, Trash2 } from "lucide-react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useToast } from "@/components/ui/use-toast";
import { useEffect, useState } from "react";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    title: "Data & danger zone",
    description: "Export your results or reset your progress.",
    export: "Export data (JSON)",
    exportDone: "Export complete",
    exportDoneDescription: "Your data has been downloaded.",
    clear: "Delete history",
    clearDone: "History deleted",
    clearDoneDescription: "Your performance history has been deleted.",
    confirmTitle: "Are you absolutely sure?",
    confirmDescription: "This cannot be undone. It permanently deletes the performance history stored on this device.",
    cancel: "Cancel",
    confirm: "Delete history",
  },
  fr: {
    title: "Données et zone de danger",
    description: "Exportez vos performances ou réinitialisez votre progression.",
    export: "Exporter les données (JSON)",
    exportDone: "Export réussi",
    exportDoneDescription: "Vos données ont été téléchargées.",
    clear: "Supprimer l'historique",
    clearDone: "Historique supprimé",
    clearDoneDescription: "Votre historique de performances a été supprimé.",
    confirmTitle: "Êtes-vous absolument sûr ?",
    confirmDescription: "Cette action est irréversible. Elle efface définitivement l'historique de performances stocké sur cet appareil.",
    cancel: "Annuler",
    confirm: "Confirmer la suppression",
  },
};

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

export function DataManagement() {
  const [history, setHistory] = useLocalStorage<PerformanceHistory>('performance-history', initialHistory);
  const { toast } = useToast();
  const t = useT(translations);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <Card className="border-destructive/20 h-48 animate-pulse bg-secondary/10" />
    );
  }

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(history, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", `mindful-metrics-backup-${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchorNode); // required for firefox
    downloadAnchorNode.click();
    downloadAnchorNode.remove();

    toast({
        title: t.exportDone,
        description: t.exportDoneDescription,
    });
  };

  const handleClearData = () => {
    setHistory(initialHistory);
    toast({
        title: t.clearDone,
        description: t.clearDoneDescription,
        variant: "destructive",
    });
  };

  return (
    <Card className="border-destructive/20">
      <CardHeader>
        <CardTitle className="text-destructive">{t.title}</CardTitle>
        <CardDescription>
          {t.description}
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-4">
            <Button variant="outline" className="flex-1" onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                {t.export}
            </Button>

            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" className="flex-1">
                    <Trash2 className="mr-2 h-4 w-4" />
                    {t.clear}
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>{t.confirmTitle}</AlertDialogTitle>
                  <AlertDialogDescription>
                    {t.confirmDescription}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>{t.cancel}</AlertDialogCancel>
                  <AlertDialogAction onClick={handleClearData} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
                    {t.confirm}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
        </div>
      </CardContent>
    </Card>
  );
}
