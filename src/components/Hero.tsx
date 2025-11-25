import { Button } from "@/components/ui/button";
import { Clock, Calendar, FileText, BarChart3 } from "lucide-react";
import heroImage from "@/assets/hero-person.png";
import blackFridayLogo from "@/assets/dd (1).png";
import { useEffect, useRef, useState } from "react";

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const scrollToVideo = () => {
    document.getElementById('video')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <section ref={sectionRef} className="min-h-screen flex items-center px-4 pt-16 md:pt-20 gradient-primary relative overflow-hidden" style={{ paddingTop: 'calc(4rem + var(--banner-height, 0px))' }}>
        {/* Decorative Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-secondary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        
        <div className="container mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* LEFT COLUMN - Content */}
            <div className="text-center md:text-left">
              {/* Headline */}
              <h2 className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-3 leading-tight text-white flex items-center gap-3 justify-center md:justify-start ${
                isVisible ? 'animate-swipe-from-left' : 'opacity-0'
              }`} style={{ animationDelay: '0ms' }}>
                <img 
                  src={blackFridayLogo} 
                  alt="Sales On Demand Logo" 
                  className="h-8 md:h-10 lg:h-12 object-contain"
                />
                Sales On Demand
              </h2>
              <h1 className={`text-5xl md:text-6xl lg:text-7xl font-bold mb-2 leading-tight text-white ${
                isVisible ? 'animate-swipe-from-left' : 'opacity-0'
              }`} style={{ animationDelay: '200ms' }}>
                Teleselling
              </h1>
              <h3 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-5 leading-tight text-white ${
                isVisible ? 'animate-swipe-from-left' : 'opacity-0'
              }`} style={{ animationDelay: '400ms' }}>
                Black Friday Edition
              </h3>
              
              {/* Subtitle */}
              <p className={`text-lg md:text-xl text-white/90 mb-8 max-w-xl mx-auto md:mx-0 ${
                isVisible ? 'animate-swipe-from-left' : 'opacity-0'
              }`} style={{ animationDelay: '600ms' }}>
                Genera più appuntamenti, più clienti e più vendite. In modo scientifico.
              </p>

              {/* Two CTA buttons */}
              <div className={`flex flex-wrap gap-4 mb-8 justify-center md:justify-start ${
                isVisible ? 'animate-swipe-from-left' : 'opacity-0'
              }`} style={{ animationDelay: '800ms' }}>
                <Button 
                  size="lg" 
                  className="!bg-white !text-foreground shadow-warm hover:scale-105 transition-transform hover:!bg-white/90 rounded-lg"
                  style={{ 
                    background: 'white', 
                    backgroundColor: 'white', 
                    color: 'hsl(210 71% 18%)' // Dark blue/black text
                  }}
                  onClick={() => {
                    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  inizia ora
                </Button>
                <Button 
                  size="lg" 
                  className="text-white border border-white hover:bg-white/10 shadow-warm hover:text-white rounded-lg"
                  style={{ 
                    background: 'hsl(194 65% 60%)', // Light blue, slightly darker than gradient
                    backgroundColor: 'hsl(194 65% 60%)',
                    borderColor: 'white'
                  }}
                  onClick={scrollToVideo}
                >
                  Guarda come funziona
                </Button>
              </div>

          {/* Trust chips with checkmarks */}
          <div className={`flex flex-wrap gap-3 justify-center md:justify-start ${
            isVisible ? 'animate-swipe-from-left' : 'opacity-0'
          }`} style={{ animationDelay: '1000ms' }}>
            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-white/20 shadow-sm">
              <div className="w-4 h-4 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-xs font-medium text-foreground">pronto in 7 giorni</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-white/20 shadow-sm">
              <div className="w-4 h-4 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-xs font-medium text-foreground">risposte 24/7 + passaggio</span>
            </div>

            <div className="inline-flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-white/20 shadow-sm">
              <div className="w-4 h-4 rounded-full bg-success flex items-center justify-center flex-shrink-0">
                <svg className="w-2.5 h-2.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-xs font-medium text-foreground">inizia ora</span>
            </div>
          </div>
            </div>

            {/* RIGHT COLUMN - Hero Image with Floating Elements */}
            <div className="relative">
              <div className="relative rounded-3xl overflow-hidden shadow-soft">
                <img
                  src={heroImage}
                  alt="Teleselling professional"
                  className="w-full h-auto"
                />
              </div>

              {/* Floating Feature Cards - positioned at 4 corners */}
              {/* Top Left Corner */}
              <div className="absolute -top-2 -left-2 lg:-top-4 lg:-left-4 chat-bubble bg-white backdrop-blur-sm floating shadow-lg p-3 lg:p-4 rounded-xl max-w-[140px] lg:max-w-[180px]">
                <div className="flex items-start gap-2 lg:gap-3">
                  <Clock className="w-5 h-5 lg:w-6 lg:h-6 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm lg:text-base text-foreground leading-tight">Pronto in 7 giorni</p>
                  </div>
                </div>
              </div>

              {/* Top Right Corner */}
              <div className="absolute -top-2 -right-2 lg:-top-4 lg:-right-4 chat-bubble bg-white backdrop-blur-sm floating-delayed shadow-lg p-3 lg:p-4 rounded-xl max-w-[140px] lg:max-w-[180px]">
                <div className="flex items-start gap-2 lg:gap-3">
                  <Calendar className="w-5 h-5 lg:w-6 lg:h-6 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm lg:text-base text-foreground leading-tight">Appuntamenti qualificati</p>
                  </div>
                </div>
              </div>

              {/* Bottom Left Corner */}
              <div className="absolute -bottom-2 -left-2 lg:-bottom-4 lg:-left-4 chat-bubble bg-white backdrop-blur-sm floating shadow-lg p-3 lg:p-4 rounded-xl max-w-[140px] lg:max-w-[180px]">
                <div className="flex items-start gap-2 lg:gap-3">
                  <FileText className="w-5 h-5 lg:w-6 lg:h-6 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm lg:text-base text-foreground leading-tight">Script ottimizzati</p>
                  </div>
                </div>
              </div>

              {/* Bottom Right Corner */}
              <div className="absolute -bottom-2 -right-2 lg:-bottom-4 lg:-right-4 chat-bubble bg-white backdrop-blur-sm floating-delayed shadow-lg p-3 lg:p-4 rounded-xl max-w-[140px] lg:max-w-[200px]">
                <div className="flex items-start gap-2 lg:gap-3">
                  <BarChart3 className="w-5 h-5 lg:w-6 lg:h-6 text-primary flex-shrink-0" />
                  <div>
                    <p className="font-bold text-sm lg:text-base text-foreground leading-tight">Monitoraggio in tempo reale</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
