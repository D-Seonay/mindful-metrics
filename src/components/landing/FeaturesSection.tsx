"use client";

import Link from "next/link";
import { Zap, Target, MousePointerClick, Eye, Brain, Circle, Keyboard, Hourglass, ArrowRight, type LucideIcon } from "lucide-react";
import { useLocale, useT } from "@/lib/i18n";
import { TESTS, type TestSlug } from "@/lib/tests";

const translations = {
  en: {
    titleStart: "Pick a",
    titleAccent: "test",
    subtitle: "Each one takes a couple of minutes and ends with a grade you can share.",
    launch: "Start the test",
  },
  fr: {
    titleStart: "Choisissez un",
    titleAccent: "test",
    subtitle: "Chacun dure deux minutes et se termine par une note à partager.",
    launch: "Lancer le test",
  },
};

const styles: Record<TestSlug, { icon: LucideIcon; color: string; bg: string; border: string }> = {
  "reflexes": { icon: Zap, color: "text-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  "typing": { icon: Keyboard, color: "text-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  "aim-trainer": { icon: MousePointerClick, color: "text-emerald-500", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
  "color-memory": { icon: Brain, color: "text-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  "time-perception": { icon: Hourglass, color: "text-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  "peripheral-vision": { icon: Eye, color: "text-violet-500", bg: "bg-violet-500/10", border: "border-violet-500/20" },
  "circle-memory": { icon: Circle, color: "text-cyan-500", bg: "bg-cyan-500/10", border: "border-cyan-500/20" },
  "color-vision": { icon: Target, color: "text-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
};

export function FeaturesSection() {
  const t = useT(translations);
  const { locale } = useLocale();

  return (
    <section className="py-24 bg-slate-950">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
            {t.titleStart}{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">{t.titleAccent}</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTS.map((test) => {
            const style = styles[test.slug];
            const Icon = style.icon;
            return (
              <Link
                key={test.slug}
                href={`/${test.slug}`}
                className={`p-6 rounded-2xl bg-slate-900/30 border ${style.border} hover:bg-slate-900/60 transition-all duration-500 group relative overflow-hidden`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`w-12 h-12 rounded-xl ${style.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <Icon className={`w-6 h-6 ${style.color}`} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
                  {test.name[locale]}
                  <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">{test.description[locale]}</p>
                <div className="text-[10px] font-mono text-slate-500 uppercase tracking-widest pt-4 border-t border-white/5 group-hover:border-white/10 transition-colors">
                  {t.launch}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
