"use client";

import Link from "next/link";
import { ArrowRight, Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocaleToggle } from "@/components/LocaleToggle";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    badge: "8 tests · 2 minutes each · no account",
    titleStart: "How fast is",
    titleAccent: "your brain?",
    subtitle:
      "Measure your reaction time, typing speed, aim, memory and color vision. Get a grade on each test, then send the link to a friend and see who wins.",
    start: "Test my reflexes",
    dashboard: "My results",
  },
  fr: {
    badge: "8 tests · 2 minutes chacun · sans compte",
    titleStart: "Votre cerveau est-il",
    titleAccent: "rapide ?",
    subtitle:
      "Mesurez vos réflexes, votre vitesse de frappe, votre visée, votre mémoire et votre vision des couleurs. Obtenez une note à chaque test, puis envoyez le lien à un ami pour voir qui gagne.",
    start: "Tester mes réflexes",
    dashboard: "Mes résultats",
  },
};

export function HeroSection() {
  const t = useT(translations);

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-slate-950 px-4 pt-16">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />
      </div>

      <div className="absolute top-4 right-4 z-20">
        <LocaleToggle className="h-8 px-3 font-mono text-xs uppercase text-slate-300 hover:bg-slate-800 hover:text-white" />
      </div>

      <div className="container relative z-10 mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full bg-slate-900/50 border border-slate-800 backdrop-blur-sm animate-fade-in">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span className="text-sm font-medium text-slate-300">{t.badge}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white mb-6 animate-fade-in">
          {t.titleStart}{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">{t.titleAccent}</span>
        </h1>

        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 mb-10 animate-fade-in">
          {t.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in">
          <Button
            asChild
            size="lg"
            className="w-full sm:w-auto text-lg px-8 py-6 bg-blue-600 hover:bg-blue-800 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)] border-0"
          >
            <Link href="/reflexes">
              {t.start}
              <Activity className="ml-2 h-5 w-5" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="w-full sm:w-auto text-lg px-8 py-6 bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-900 hover:text-white"
          >
            <Link href="/profile">
              {t.dashboard}
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
