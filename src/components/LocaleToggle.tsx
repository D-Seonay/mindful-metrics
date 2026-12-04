"use client";

import { Button } from "@/components/ui/button";
import { useLocale } from "@/lib/i18n";

/** Switches the interface between English and French. */
export function LocaleToggle({ className }: { className?: string }) {
  const { locale, setLocale } = useLocale();
  const next = locale === "en" ? "fr" : "en";

  return (
    <Button
      variant="ghost"
      size="sm"
      className={className ?? "h-8 px-2 font-mono text-xs uppercase"}
      onClick={() => setLocale(next)}
      aria-label={locale === "en" ? "Passer en français" : "Switch to English"}
    >
      {locale}
    </Button>
  );
}
