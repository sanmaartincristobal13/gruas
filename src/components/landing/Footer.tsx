import { Phone, MessageCircle, MapPin, Clock, Truck, Facebook, Instagram } from "lucide-react";
import { PHONE, PHONE_DISPLAY, WHATSAPP_URL, ADDRESS } from "@/lib/contact";

export const Footer = () => {
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground pt-16 pb-24 md:pb-10">
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <a href="#" className="flex items-center gap-2">
              <span className="grid place-items-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
                <Truck className="w-5 h-5" strokeWidth={2.5} />
              </span>
              <span className="font-display font-bold text-xl">
                GRÚAS <span className="text-primary">SAN MARTIN</span>
              </span>
            </a>
            <p className="mt-4 text-sm text-white/80 leading-relaxed">
              Servicio confiable de grúas y asistencia vehicular. Tu tranquilidad en el camino, las 24 horas.
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg uppercase mb-4">Contáctanos</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <a href={`tel:${PHONE}`} className="flex items-center gap-3 text-white/80 hover:text-primary transition-colors">
                  <Phone className="w-4 h-4 text-primary" />
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-white/80 hover:text-primary transition-colors">
                  <MessageCircle className="w-4 h-4 text-primary" />
                  WhatsApp directo
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/80">
                <MapPin className="w-4 h-4 text-primary" />
                {ADDRESS}
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg uppercase mb-4">Horarios</h3>
            <div className="flex items-center gap-3 text-white/80">
              <Clock className="w-4 h-4 text-primary" />
              <div>
                <div className="font-bold text-white">24/7</div>
                <div className="text-sm text-white/80">Todos los días del año</div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg uppercase mb-4">Nuestras Redes Sociales</h3>
            <div className="flex gap-3">
              <a href="#" aria-label="Facebook" className="grid place-items-center w-10 h-10 rounded-lg bg-white/5 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" aria-label="Instagram" className="grid place-items-center w-10 h-10 rounded-lg bg-white/5 hover:bg-primary hover:text-primary-foreground transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row gap-3 justify-between items-center text-sm text-white/75">
          <p>© {new Date().getFullYear()} Grúas San Martin. Todos los derechos reservados.</p>
          <p>Asistencia vehicular · Región del Maule, Chile</p>
        </div>
      </div>
    </footer>
  );
};
