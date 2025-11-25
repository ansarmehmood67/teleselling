import { FileText, Users, Calendar, BarChart3, Zap } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const CosaOttieni = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    // Small delay to ensure refs are set
    const timeoutId = setTimeout(() => {
      cardRefs.current.forEach((cardRef, index) => {
        if (cardRef) {
          const observer = new IntersectionObserver(
            (entries) => {
              entries.forEach((entry) => {
                if (entry.isIntersecting) {
                  setVisibleCards((prev) => new Set(prev).add(index));
                  observer.unobserve(entry.target);
                }
              });
            },
            { threshold: 0.2, rootMargin: '0px 0px -50px 0px' }
          );
          observer.observe(cardRef);
          observers.push(observer);
        }
      });
    }, 100);

    return () => {
      clearTimeout(timeoutId);
      observers.forEach((observer) => observer.disconnect());
    };
  }, []);
  const features = [
    {
      icon: FileText,
      title: "Campagna Telemarketing completa (chiavi in mano)",
      description: "Scriviamo gli script, analizziamo il target, ottimizziamo messaggi e obiettivi.",
    },
    {
      icon: Users,
      title: "Team dedicato di operatori/call outbound",
      description: "Professionisti formati sulla comunicazione persuasiva e sui metodi Sales On Demand.",
    },
    {
      icon: Calendar,
      title: "Appuntamenti qualificati sul tuo calendario",
      description: "Solo incontri con reali potenziali clienti, pronti ad ascoltare le tue offerte.",
    },
    {
      icon: BarChart3,
      title: "Report giornalieri e monitoraggio KPI",
      description: "Sai sempre cosa stiamo facendo, cosa funziona e come migliorare.",
    },
    {
      icon: Zap,
      title: "Integrazione con CRM e automazioni IA",
      description: "Ogni chiamata entra nel tuo sistema. Ogni follow-up è automatizzato. Zero attività manuali.",
    },
  ];

  return (
    <section id="cosa-ottieni" className="py-24 bg-white relative">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
            Black Friday Edition
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-foreground">
            Cosa ottieni
          </h2>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* First row - 3 cards */}
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {features.slice(0, 3).map((feature, index) => {
              const FeatureIcon = feature.icon;
              return (
                <div
                  key={feature.title}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`group relative p-8 rounded-2xl bg-gradient-to-br from-white to-primary/5 border-2 border-primary/10 hover:border-primary/30 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
                    visibleCards.has(index) ? 'animate-swipe-from-left-slow' : 'opacity-0'
                  }`}
                >
                  {/* Decorative gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative flex flex-col h-full z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                      <FeatureIcon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed flex-grow">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              );
            })}
          </div>

          {/* Second row - 2 cards */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {features.slice(3).map((feature, index) => {
              const FeatureIcon = feature.icon;
              const cardIndex = 3 + index;
              return (
                <div
                  key={feature.title}
                  ref={(el) => (cardRefs.current[cardIndex] = el)}
                  className={`group relative p-8 rounded-2xl bg-gradient-to-br from-white to-primary/5 border-2 border-primary/10 hover:border-primary/30 shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden ${
                    visibleCards.has(cardIndex) ? 'animate-swipe-from-left-slow' : 'opacity-0'
                  }`}
                >
                  {/* Decorative gradient overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  <div className="relative flex flex-col h-full z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                      <FeatureIcon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-base leading-relaxed flex-grow">
                      {feature.description}
                    </p>
                  </div>
                  
                  {/* Corner accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CosaOttieni;

