"use client";

import Link from 'next/link';
import dynamic from 'next/dynamic';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Zap, Keyboard, Hourglass, MousePointerClick, User, Menu, Eye, Target, Brain, Circle, type LucideIcon } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { LocaleToggle } from '@/components/LocaleToggle';
import { ChallengeBanner } from '@/components/ResultShare';
import { DailyBanner } from '@/components/DailyChallenge';
import { useLocale, useT } from '@/lib/i18n';
import { getTest, type TestSlug } from '@/lib/tests';

// Dynamic imports for client-only components to prevent hydration mismatches
const StreakCounter = dynamic(() => import('./StreakCounter').then(mod => mod.StreakCounter), { ssr: false });
const AudioSettings = dynamic(() => import('./AudioSettings').then(mod => mod.AudioSettings), { ssr: false });
const ThemeToggle = dynamic(() => import('./ThemeToggle').then(mod => mod.ThemeToggle), { ssr: false });

interface LayoutProps {
  children: React.ReactNode;
}

const translations = {
  en: {
    menu: "Menu",
    navigation: "Navigation menu",
    profile: "My profile",
    home: "Mindful Metrics home",
    categories: { cognitive: "Cognitive", precision: "Precision", typing: "Typing", colors: "Colors" },
  },
  fr: {
    menu: "Menu",
    navigation: "Menu de navigation",
    profile: "Mon profil",
    home: "Accueil Mindful Metrics",
    categories: { cognitive: "Cognitif", precision: "Précision", typing: "Frappe", colors: "Couleurs" },
  },
};

type CategoryKey = keyof typeof translations.en.categories;

const icons: Record<TestSlug, LucideIcon> = {
  "reflexes": Zap,
  "time-perception": Hourglass,
  "color-memory": Brain,
  "aim-trainer": MousePointerClick,
  "peripheral-vision": Target,
  "typing": Keyboard,
  "color-vision": Eye,
  "circle-memory": Circle,
};

const categories: { key: CategoryKey; slugs: TestSlug[] }[] = [
  { key: "cognitive", slugs: ["reflexes", "time-perception", "color-memory"] },
  { key: "precision", slugs: ["aim-trainer", "peripheral-vision"] },
  { key: "typing", slugs: ["typing"] },
  { key: "colors", slugs: ["color-vision", "circle-memory"] },
];

function Logo({ label }: { label: string }) {
  return (
    <Link href="/" aria-label={label} className="flex items-center gap-2 shrink-0">
      <span className="h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_10px_#3b82f6]" />
      <span className="hidden xl:inline text-sm font-bold tracking-tight">
        Mindful<span className="text-blue-500">Metrics</span>
      </span>
    </Link>
  );
}

export function Layout({ children }: LayoutProps) {
  const pathname = usePathname();
  const t = useT(translations);
  const { locale } = useLocale();
  const isLandingPage = pathname === "/";
  const currentTest = getTest(pathname.slice(1));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {!isLandingPage && (
        <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border">
          <nav className="container mx-auto px-4 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 lg:gap-4 min-w-0">
              {/* Mobile Navigation */}
              <div className="md:hidden">
                <Sheet>
                  <SheetTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <Menu className="h-5 w-5" />
                      <span className="sr-only">{t.menu}</span>
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-[300px] sm:w-[350px]">
                    <SheetTitle className="sr-only">{t.navigation}</SheetTitle>
                    <div className="flex flex-col gap-6 mt-8 px-2 overflow-y-auto max-h-[calc(100vh-8rem)]">
                      {categories.map((cat) => (
                        <div key={cat.key} className="flex flex-col gap-2">
                          <h3 className="text-[10px] font-mono text-muted-foreground/60 uppercase tracking-[0.3em] px-4">{t.categories[cat.key]}</h3>
                          <div className="flex flex-col gap-1">
                            {cat.slugs.map((slug) => {
                              const href = `/${slug}`;
                              const Icon = icons[slug];
                              return (
                                <Link
                                  key={slug}
                                  href={href}
                                  className={cn(
                                    "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all",
                                    pathname === href
                                      ? "bg-primary/10 text-primary border border-primary/20"
                                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                                  )}
                                >
                                  <Icon className="h-4 w-4" />
                                  <span>{getTest(slug)?.name[locale]}</span>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                      <div className="mt-4 pt-4 border-t border-border/50">
                        <Link
                          href="/profile"
                          className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all",
                            pathname === "/profile"
                              ? "bg-secondary text-foreground"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/50"
                          )}
                        >
                          <User className="h-4 w-4" />
                          <span>{t.profile}</span>
                        </Link>
                      </div>
                    </div>
                  </SheetContent>
                </Sheet>
              </div>

              <Logo label={t.home} />

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center gap-2 lg:gap-3">
                {categories.map((cat) => (
                  <div key={cat.key} className="flex items-center gap-0.5 p-1 rounded-xl bg-secondary/20 border border-border/40">
                    {cat.slugs.map((slug) => {
                      const href = `/${slug}`;
                      const Icon = icons[slug];
                      const name = getTest(slug)?.name[locale];
                      return (
                        <Link
                          key={slug}
                          href={href}
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap",
                            pathname === href
                              ? "bg-primary text-primary-foreground shadow-sm"
                              : "text-muted-foreground hover:text-foreground hover:bg-secondary/80"
                          )}
                          title={`${t.categories[cat.key]} · ${name}`}
                          aria-label={name}
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </Link>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 sm:gap-2">
              <StreakCounter />
              <LocaleToggle />
              <AudioSettings />
              <ThemeToggle />
              <Button asChild variant="ghost" size="icon" className="h-8 w-8 sm:h-9 sm:w-9 rounded-lg">
                <Link href="/profile" aria-label={t.profile}>
                  <User className="h-4 w-4" />
                </Link>
              </Button>
            </div>
          </nav>
        </header>
      )}
      <main className={cn("flex-1", !isLandingPage && "pt-16")}>
        {currentTest && <DailyBanner slug={currentTest.slug} />}
        {currentTest && <ChallengeBanner slug={currentTest.slug} />}
        {children}
      </main>
    </div>
  );
}
