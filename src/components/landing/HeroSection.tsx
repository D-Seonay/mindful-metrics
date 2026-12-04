"use client";

import { StartLights } from "@/components/landing/StartLights";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    title: "How fast are you, really?",
    subtitle:
      "Eight short tests for your reflexes, typing, aim, memory and color vision. Each one ends with a grade and a link to send to whoever thinks they can beat you.",
    facts: ["Two minutes per test", "No account", "Results stay on your device"],
  },
  fr: {
    title: "Vous êtes rapide à quel point ?",
    subtitle:
      "Huit tests courts pour vos réflexes, votre frappe, votre visée, votre mémoire et votre vision des couleurs. Chacun se termine par une note et un lien à envoyer à qui pense pouvoir vous battre.",
    facts: ["Deux minutes par test", "Sans compte", "Vos résultats restent sur votre appareil"],
  },
};

export function HeroSection() {
  const t = useT(translations);

  return (
    <section className="container mx-auto grid max-w-6xl items-center gap-10 px-4 pb-16 pt-10 lg:grid-cols-[5fr_6fr] lg:gap-14 lg:pt-20">
      <div>
        <h1 className="font-display text-6xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl lg:text-8xl">
          {t.title}
        </h1>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted-foreground">{t.subtitle}</p>
        <ul className="mt-6 space-y-1 text-sm text-muted-foreground">
          {t.facts.map((fact) => (
            <li key={fact} className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-signal" />
              {fact}
            </li>
          ))}
        </ul>
      </div>

      <StartLights />
    </section>
  );
}
