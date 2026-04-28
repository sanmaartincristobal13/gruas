import { MapPin } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const zones = [
  "Talca", "Maule", "Curicó", "Linares", "San Clemente", "Molina",
  "Constitución", "San Javier", "Cauquenes", "Parral", "Pelarco", "Rauco",
];

export const Coverage = () => {
  useReveal();
  return (
    <section id="cobertura" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-12 reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
            Cobertura
          </span>
          <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase text-balance">
            Atendemos <span className="text-primary">toda la región</span>
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Talca, Maule, Curicó, Linares y alrededores. Donde estés, llegamos.
          </p>
        </div>

        <div className="reveal relative rounded-3xl overflow-hidden bg-surface-dark shadow-2xl">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d830727.3600210551!2d-71.95010921132163!3d-35.577682196660284!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x966454a2af3b12a1%3A0xe46a957801599b80!2sMaule!5e0!3m2!1ses!2scl!4v1777342847479!5m2!1ses!2scl"
            className="w-full h-[400px] md:h-[520px]"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/40 to-transparent pointer-events-none" />

          {/* Zone chips */}
          <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
            <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
              {zones.map((z, i) => (
                <span
                  key={z}
                  className="reveal inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-sm font-medium hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all duration-300 cursor-default"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  {z}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};