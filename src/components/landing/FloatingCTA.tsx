import { MessageCircle, Phone } from "lucide-react";
import { PHONE, WHATSAPP_URL } from "@/lib/contact";

export const FloatingCTA = () => {
  return (
    <>
      {/* WhatsApp floating - always visible */}
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        className="fixed z-40 bottom-20 right-4 md:bottom-6 md:right-6 grid place-items-center w-14 h-14 rounded-full bg-whatsapp text-whatsapp-foreground shadow-2xl hover:scale-110 transition-transform"
        style={{ animation: "pulse-ring-green 2s infinite" }}
      >
        <MessageCircle className="w-7 h-7" strokeWidth={2.2} />
      </a>

      {/* Sticky call button on mobile */}
      <a
        href={`tel:${PHONE}`}
        className="md:hidden fixed z-40 bottom-0 inset-x-0 flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-display font-bold text-lg uppercase tracking-wide shadow-yellow-lg"
      >
        <Phone className="w-5 h-5" />
        Llamar Ahora
      </a>
    </>
  );
};
