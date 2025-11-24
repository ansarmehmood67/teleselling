import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTranslation } from "@/hooks/useTranslation";
import { useNavigate, useLocation } from "react-router-dom";
import logo from "@/assets/sodlogo.png";

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { label: "Come funziona", href: "#video" },
    { label: "Cosa ottieni", href: "#cosa-ottieni" },
    { label: "Perché funziona", href: "#perche-funziona" },
    { label: "Contatti", href: "#cta" },
  ];

  // Check if we're on the homepage
  const isHomePage = location.pathname === "/";

  // Handle navigation to sections - if not on homepage, navigate first then scroll
  const handleSectionClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isHomePage) {
      e.preventDefault();
      navigate("/");
      // Wait for navigation to complete, then scroll to section
      setTimeout(() => {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    }
    // If on homepage, let default anchor behavior handle it
  };

  // Handle logo click - navigate to homepage
  const handleLogoClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (!isHomePage) {
      navigate("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };


  return (
    <>
      <nav className="fixed left-0 right-0 z-50 bg-background/95 backdrop-blur-sm shadow-soft transition-all duration-300" style={{ top: 'var(--banner-height, 0px)' }}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={handleLogoClick}
            >
              <img 
                src={logo} 
                alt="Sales On Demand Logo" 
                className="w-10 h-10 rounded-xl object-contain"
              />
              <span className="text-xl font-bold text-foreground">Sales On Demand</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleSectionClick(item.href, e)}
                  className="font-medium hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>

            {/* CTA */}
            <div className="hidden md:flex items-center gap-4">
              <Button 
                size="default"
                className="shadow-warm hover:scale-105 transition-transform"
                onClick={() => {
                  document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {t("navigation.startNow")}
              </Button>
            </div>

            {/* Mobile: Menu Button */}
            <div className="md:hidden flex items-center gap-2">
              <Button 
                variant="outline" 
                size="icon" 
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </Button>
            </div>
          </div>

          {/* Mobile menu dropdown */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 space-y-3 border-t border-border animate-fade-in">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => {
                    handleSectionClick(item.href, e);
                    setMobileMenuOpen(false);
                  }}
                  className="block py-2 font-medium hover:text-primary transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <Button 
                  size="default"
                  className="w-full shadow-warm"
                  onClick={() => {
                    document.getElementById('cta')?.scrollIntoView({ behavior: 'smooth' });
                    setMobileMenuOpen(false);
                  }}
                >
                  {t("navigation.startNow")}
                </Button>
              </div>
            </div>
          )}
        </div>
      </nav>
    </>
  );
};

export default Navigation;
