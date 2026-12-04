"use client";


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
        
        <CircleMemoryTest />
      </div>
    
  );
}
