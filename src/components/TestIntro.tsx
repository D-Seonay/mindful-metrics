"use client";

import { useLocale, useT } from "@/lib/i18n";
import { TEST_CONTENT } from "@/lib/testContent";
import { TEST_STYLE } from "@/lib/testStyle";
import { getTest, type Grade, type TestSlug } from "@/lib/tests";

const translations = {
  en: {
    how: "How it works",
    grades: "What counts as a good score",
    gradesNote: "Grades are this site's own scale, not a medical or scientific standard.",
    know: "Good to know",
    grade: "Grade",
    orBetter: "or better",
    below: "below that",
  },
  fr: {
    how: "Comment ça marche",
    grades: "Qu'est-ce qu'un bon score",
    gradesNote: "Les notes sont l'échelle propre à ce site, pas une norme médicale ou scientifique.",
    know: "Bon à savoir",
    grade: "Note",
    orBetter: "ou mieux",
    below: "en dessous",
  },
};

/** Name and one-line description of a test, in its signal colour. */
export function TestIntro({ slug }: { slug: TestSlug }) {
  const { locale } = useLocale();
  const test = getTest(slug);
  if (!test) return null;
  const { color, icon: Icon } = TEST_STYLE[slug];

  return (
    <header className="container max-w-5xl mx-auto px-4 pt-8">
      <div className="flex items-center gap-4 border-l-4 pl-4" style={{ borderColor: color }}>
        <Icon className="hidden h-9 w-9 shrink-0 sm:block" style={{ color }} aria-hidden />
        <div>
          <h1 className="font-display text-4xl font-extrabold leading-none tracking-tight sm:text-5xl">
            {test.name[locale]}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">{test.description[locale]}</p>
        </div>
      </div>
    </header>
  );
}

/** Rules, grade scale and caveats of a test, shown under the game. */
export function TestInfo({ slug }: { slug: TestSlug }) {
  const t = useT(translations);
  const { locale } = useLocale();
  const test = getTest(slug);
  if (!test) return null;
  const content = TEST_CONTENT[slug];
  const grades: Grade[] = ["S", "A", "B", "C"];

  return (
    <section className="container max-w-5xl mx-auto px-4 pb-20 pt-4">
      <div className="grid gap-10 border-t border-border pt-10 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-semibold">{t.how}</h2>
          <ol className="mt-4 space-y-3">
            {content.steps[locale].map((step, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                <span className="font-display text-xl font-extrabold leading-none text-foreground">{i + 1}</span>
                <span className="max-w-prose">{step}</span>
              </li>
            ))}
          </ol>

          <h2 className="mt-10 font-display text-2xl font-semibold">{t.know}</h2>
          <ul className="mt-4 space-y-3">
            {content.notes[locale].map((note, i) => (
              <li key={i} className="max-w-prose border-l-2 border-border pl-3 text-sm leading-relaxed text-muted-foreground">
                {note}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display text-2xl font-semibold">{t.grades}</h2>
          <table className="mt-4 w-full text-sm">
            <thead>
              <tr className="border-b border-border text-left text-muted-foreground">
                <th className="py-2 pr-4 font-medium">{t.grade}</th>
                <th className="py-2 font-medium first-letter:uppercase">{test.metric[locale]}</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((grade, i) => (
                <tr key={grade} className="border-b border-border/60">
                  <td className="py-2 pr-4 font-display text-2xl font-extrabold">{grade}</td>
                  <td className="py-2 tabular-nums">
                    {test.format(test.thresholds[i])} {t.orBetter}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-2 pr-4 font-display text-2xl font-extrabold text-muted-foreground">D</td>
                <td className="py-2 text-muted-foreground">{t.below}</td>
              </tr>
            </tbody>
          </table>
          <p className="mt-3 max-w-prose text-xs text-muted-foreground">{t.gradesNote}</p>
        </div>
      </div>
    </section>
  );
}
