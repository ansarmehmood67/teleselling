import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/sodlogo.png";
import { useTranslation } from "@/hooks/useTranslation";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useTranslation();
  
  return (
    <footer className="bg-background py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-5 gap-8 mb-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <img 
                src={logo} 
                alt="Sales On Demand Logo" 
                className="w-10 h-10 rounded-xl object-contain"
              />
              <span className="text-xl font-bold">Sales On Demand</span>
            </div>
            <p className="text-muted-foreground leading-relaxed max-w-md">
              Servizi di telemarketing professionale per generare più appuntamenti qualificati e aumentare le vendite. Team dedicato, script ottimizzati e integrazione CRM.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Servizi</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li><a href="#video" className="hover:text-primary transition-colors">Come funziona</a></li>
              <li><a href="#cosa-ottieni" className="hover:text-primary transition-colors">Cosa ottieni</a></li>
              <li><a href="#perche-funziona" className="hover:text-primary transition-colors">Perché funziona</a></li>
              <li><a href="#cta" className="hover:text-primary transition-colors">Contatti</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">{t("footer.company")}</h4>
            <ul className="space-y-2 text-muted-foreground">
              <li>
                <Link to="/privacy-policy" className="hover:text-primary transition-colors">
                  {t("footer.privacyPolicy")}
                </Link>
              </li>
              <li>
                <Link to="/cookie-policy" className="hover:text-primary transition-colors">
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contatti</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-2">
                <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="mailto:info@salesondemand.it" className="hover:text-primary transition-colors">
                  info@salesondemand.it
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <a href="tel:+390282959857" className="hover:text-primary transition-colors">
                  +39 02 8295 9857
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <div>
                  <div>Via Monte di Pietà, 21</div>
                  <div>20121 Milano MI</div>
                </div>
              </li>
            </ul>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Sales on Demand S.r.l.
              </p>
              <p className="text-sm text-muted-foreground">
                P.IVA 10808470966
              </p>
            </div>
          </div>
        </div>
        
        <div className="border-t border-border pt-8">
          <p className="text-muted-foreground text-sm text-center">
            © {currentYear} Sales on Demand. {t("footer.allRightsReserved")}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
