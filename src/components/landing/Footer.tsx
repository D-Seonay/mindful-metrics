"use client";

import { Github } from "lucide-react";
import { useT } from "@/lib/i18n";

const translations = {
  en: { tagline: "Your results stay on your device." },
  fr: { tagline: "Vos résultats restent sur votre appareil." },
};

export function Footer() {
  const t = useT(translations);

  return (
    <footer className="border-t border-border py-8">
      <div className="container mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="font-display text-xl font-extrabold tracking-tight">Mindful Metrics</span>
          <span className="text-sm text-muted-foreground">© {new Date().getFullYear()}</span>
        </div>
        <div className="flex items-center gap-6 text-sm text-muted-foreground">
          <span>{t.tagline}</span>
          <a
            href="https://github.com/D-Seonay/mindful-metrics"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 transition-colors hover:text-foreground"
          >
            <Github className="h-5 w-5" />
            <span>GitHub</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
