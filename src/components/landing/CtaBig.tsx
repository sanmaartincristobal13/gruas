import { useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import ctaImage from "@/assets/cta-night.jpg";
import { ContactDialog } from "./ContactDialog";

export const CtaBig = () => {
  useReveal();
  const [dialog, setDialog] = useState<{ open: boolean; mode: "call" | "whatsapp" }>({ open: false, mode: "call" });
  return (
    <section id="contacto" className="relative py-24 md:py-36 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={ctaImage}
          alt="Grúa nocturna lista para asistencia"
          width={1920}
          height={1080}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-surface-dark via-surface-dark/85 to-surface-dark/40" />
      </div>

      <div className="container relative">
        <div className="max-w-2xl reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider">
            Emergencia ahora
          </span>
          <h2 className="mt-5 font-display font-black text-white text-5xl md:text-7xl uppercase leading-[0.95] text-balance">
            ¿Necesitas <span className="text-primary">ayuda ahora mismo?</span>
          </h2>
          <p className="mt-5 text-white/80 text-lg md:text-xl">
            Estamos a un clic de distancia. Asistencia inmediata, las 24 horas, todos los días del año.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button variant="hero" size="xl" className="relative animate-pulse-ring" onClick={() => setDialog({ open: true, mode: "call" })}>
              <Phone className="w-5 h-5" />
              Llamar Ahora
            </Button>
            <Button variant="whatsapp" size="xl" onClick={() => setDialog({ open: true, mode: "whatsapp" })}>
              <MessageCircle className="w-5 h-5" />
              WhatsApp
            </Button>
          </div>
        </div>
      </div>

      <ContactDialog open={dialog.open} mode={dialog.mode} onOpenChange={(o) => setDialog((d) => ({ ...d, open: o }))} />
    </section>
  );
};
