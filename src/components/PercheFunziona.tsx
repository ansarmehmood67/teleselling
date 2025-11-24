import { Card } from "@/components/ui/card";
import { Phone, FileText, Zap, Target, TrendingUp, ArrowRight, Calendar } from "lucide-react";

const PercheFunziona = () => {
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
                  className="relative group overflow-hidden border-2 border-white/20 hover:border-primary/50 transition-all duration-500 bg-white hover:shadow-xl"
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

        {/* Results Section */}
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/30 border border-white/30 mb-6">
              <TrendingUp className="w-6 h-6 text-white" />
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                Risultato
              </h3>
            </div>
          </div>

          {/* Results Cards with Flow */}
          <div className="grid md:grid-cols-3 gap-6">
            {results.map((result, index) => {
              const ResultIcon = result.icon;
              return (
                <div key={result.label} className="relative">
                  <Card className="relative group overflow-hidden border-2 border-white/20 hover:border-primary/50 transition-all duration-500 bg-white hover:shadow-xl hover:scale-105">
                    <div className="relative p-8 text-center">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-all duration-300 shadow-lg">
                        <ResultIcon className="w-10 h-10 text-white" />
                      </div>
                      <p className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {result.label}
                      </p>
                    </div>
                  </Card>
                  {index < results.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 z-10">
                      <ArrowRight className="w-6 h-6 text-white/80" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default PercheFunziona;

