
import CircleMemoryTest from "@/components/CircleMemoryTest";
import { useT } from "@/lib/i18n";

const translations = {
  en: {
    title: "Circle Memory",
    subtitle: "Test your visual memory and color perception",
  },
  fr: {
    title: "Circle Memory",
    subtitle: "Testez votre mémoire visuelle et votre perception des couleurs",
  },
};

export default function CircleMemory() {
  const t = useT(translations);

  return (
    
      <div className="container max-w-5xl mx-auto px-4 py-8 md:py-12">
        <div className="mb-12">
            <h1 className="text-3xl font-bold mb-2 font-mono tracking-tight uppercase">{t.title}</h1>
            <p className="text-sm text-muted-foreground font-mono tracking-widest uppercase">{t.subtitle}</p>
        </div>
        
        <CircleMemoryTest />
      </div>
    
  );
}
