import { Card } from "@/components/ui/card";
import { Phone, FileText, Zap, Target, TrendingUp, ArrowRight, Calendar } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const PercheFunziona = () => {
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
  const reasons = [
    {
      icon: Phone,
      title: "Telemarketing professionale",
      description: "Operatori esperti con anni di esperienza",
    },
    {
      icon: FileText,
      title: "Script testati",
      description: "Messaggi ottimizzati per massima conversione",
    },
    {
      icon: Zap,
      title: "CRM e IA per follow up automatici",
      description: "Tecnologia avanzata per efficienza massima",
    },
    {
      icon: Target,
      title: "Metodo Sales On Demand",
      description: "Qualifica → interesse → appuntamento → vendita",
    },
  ];

  const results = [
    { label: "più appuntamenti", icon: Calendar },
    { label: "più trattative", icon: FileText },
    { label: "più vendite", icon: TrendingUp },
  ];

  return (
    <>
    <section id="perche-funziona" className="py-24 gradient-primary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-10 right-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-20 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl" />
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white">
            Perché funziona
          </h2>
          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto">
            Il nostro modello unisce competenze, tecnologia e metodologia collaudata
          </p>
        </div>

        <div className="max-w-6xl mx-auto mb-20">
          {/* Four pillars in a creative grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {reasons.map((reason, index) => {
              const ReasonIcon = reason.icon;
              return (
                <Card 
                  key={reason.title}
                  ref={(el) => (cardRefs.current[index] = el)}
                  className={`relative group overflow-hidden border-2 border-white/20 hover:border-primary/50 transition-all duration-500 bg-white hover:shadow-xl ${
                    visibleCards.has(index) ? 'animate-swipe-from-left' : 'opacity-0'
                  }`}
                >
                  <div className="relative p-6 lg:p-8 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                      <ReasonIcon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-lg lg:text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                      {reason.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>

    {/* Results Section - White Background */}
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent mb-6 shadow-lg">
              <TrendingUp className="w-8 h-8 text-white" />
              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Risultato
              </h3>
            </div>
          </div>

          {/* Results Cards - Premium Design */}
          <div className="grid md:grid-cols-3 gap-8">
            {results.map((result, index) => {
              const ResultIcon = result.icon;
              const cardIndex = reasons.length + index;
              return (
                <div 
                  key={result.label}
                  ref={(el) => (cardRefs.current[cardIndex] = el)}
                  className={`relative ${
                    visibleCards.has(cardIndex) ? 'animate-swipe-from-left' : 'opacity-0'
                  }`}
                >
                  <div className="relative group h-full">
                    {/* Premium Card with Gradient Border */}
                    <div className="relative p-1 rounded-3xl bg-gradient-to-br from-primary via-accent to-primary group-hover:from-accent group-hover:via-primary group-hover:to-accent transition-all duration-500 shadow-2xl hover:shadow-primary/50">
                      <div className="relative bg-white rounded-3xl p-10 h-full flex flex-col items-center justify-center text-center group-hover:bg-gradient-to-br group-hover:from-white group-hover:to-primary/5 transition-all duration-500">
                        {/* Decorative Elements */}
                        <div className="absolute top-4 right-4 w-16 h-16 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="absolute bottom-4 left-4 w-20 h-20 bg-gradient-to-br from-accent/10 to-primary/10 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        
                        {/* Icon Container - Premium */}
                        <div className="relative mb-8">
                          <div className="absolute inset-0 bg-gradient-to-br from-primary to-accent rounded-2xl blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500" />
                          <div className="relative w-24 h-24 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-xl">
                            <ResultIcon className="w-12 h-12 text-white relative z-10" />
                          </div>
                        </div>
                        
                        {/* Text */}
                        <p className="text-2xl md:text-3xl font-bold text-foreground group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-primary group-hover:to-accent transition-all duration-500 relative z-10">
                          {result.label}
                        </p>
                        
                        {/* Bottom Accent Line */}
                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-b-3xl" />
                      </div>
                    </div>
                    
                    {/* Arrow Connector - Premium */}
                    {index < results.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-4 z-20">
                        <div className="relative">
                          <div className="absolute inset-0 bg-gradient-to-r from-primary to-accent rounded-full blur-md opacity-50" />
                          <ArrowRight className="w-8 h-8 text-primary relative z-10 drop-shadow-lg" />
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
    </>
  );
};

export default PercheFunziona;

