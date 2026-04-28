import { useState } from "react";
import { Phone, MessageCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-tow-truck.jpg";
import { ContactDialog } from "./ContactDialog";

const indicators = [
  "Atención inmediata",
  "Cobertura regional",
  "Disponibles 24 horas",
];

export const Hero = () => {
  const [dialog, setDialog] = useState<{ open: boolean; mode: "call" | "whatsapp" }>({ open: false, mode: "call" });
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-surface-dark">
      {/* Parallax background */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Grúa moderna en acción durante la noche"
          width={1920}
          height={1080}
          className="w-full h-full object-cover animate-ken-burns"
        />
        <div className="absolute inset-0 bg-gradient-hero-overlay" />
        <div className="absolute inset-0 bg-radial-yellow opacity-60" />
      </div>

      {/* Floating yellow accents */}
      <div className="absolute top-1/4 right-10 w-72 h-72 rounded-full bg-primary/20 blur-3xl animate-float-slow pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float-slow pointer-events-none" style={{ animationDelay: "2s" }} />

      <div className="container relative z-10 pt-28 pb-20">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/15 border border-primary/30 backdrop-blur-sm mb-6 animate-fade-in">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">
              Servicio activo · 24/7
            </span>
          </div>

          <h1
            className="font-display font-black text-white text-5xl sm:text-6xl md:text-7xl lg:text-8xl uppercase leading-[0.95] text-balance animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            Grúas <span className="text-primary">24/7</span>
            <br /> Rápidas y Seguras
          </h1>

          <p
            className="mt-6 text-lg md:text-xl text-white/85 max-w-2xl leading-relaxed animate-fade-in-up"
            style={{ animationDelay: "0.25s" }}
          >
            Rescate vehicular inmediato, traslado de autos, baterías descargadas y asistencia en ruta. Llegamos rápido donde estés.
          </p>

          <div
            className="mt-8 flex flex-col sm:flex-row gap-4 animate-fade-in-up"
            style={{ animationDelay: "0.4s" }}
          >
            <Button variant="hero" size="xl" className="group" onClick={() => setDialog({ open: true, mode: "call" })}>
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Llamar Ahora
            </Button>
            <Button variant="whatsapp" size="xl" className="group" onClick={() => setDialog({ open: true, mode: "whatsapp" })}>
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              WhatsApp Inmediato
            </Button>
          </div>

          <ul
            className="mt-10 flex flex-wrap gap-x-6 gap-y-3 animate-fade-in-up"
            style={{ animationDelay: "0.55s" }}
          >
            {indicators.map((i) => (
              <li key={i} className="flex items-center gap-2 text-white/90">
                <span className="grid place-items-center w-6 h-6 rounded-full bg-primary text-primary-foreground">
                  <Check className="w-4 h-4" strokeWidth={3} />
                </span>
                <span className="font-medium">{i}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ContactDialog open={dialog.open} mode={dialog.mode} onOpenChange={(o) => setDialog((d) => ({ ...d, open: o }))} />

      {/* Scroll cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/80">
        <span className="text-xs uppercase tracking-widest">Descubre más</span>
        <div className="w-px h-10 bg-gradient-to-b from-primary to-transparent" />
      </div>
    </section>
  );
};
