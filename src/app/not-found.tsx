"use client";

import Link from "next/link";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    message: "Page not found",
    home: "Back to home",
  },
  fr: {
    message: "Page introuvable",
    home: "Retour à l'accueil",
  },
};

export default function NotFound() {
  const t = useT(translations);

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h1 className="mb-4 text-4xl font-bold">404</h1>
        <p className="mb-4 text-xl text-muted-foreground">{t.message}</p>
        <Link href="/" className="text-primary underline hover:text-primary/90">
          {t.home}
        </Link>
      </div>
    </div>
  );
}
