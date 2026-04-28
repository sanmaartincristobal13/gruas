import { Truck, LifeBuoy, BatteryCharging, CircleDot, KeyRound, Clock, type LucideIcon } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

type Service = { icon: LucideIcon; title: string; desc: string };

const services: Service[] = [
  { icon: Truck, title: "Traslado de vehículos", desc: "Movemos tu auto a donde necesites con seguridad y rapidez." },
  { icon: LifeBuoy, title: "Rescate en carretera", desc: "Asistencia inmediata en cualquier punto de la ruta." },
  { icon: BatteryCharging, title: "Paso de corriente", desc: "Batería descargada? Llegamos y te dejamos andando." },
  { icon: CircleDot, title: "Cambio de neumáticos", desc: "Reemplazo rápido y profesional en el lugar del incidente." },
  { icon: KeyRound, title: "Apertura de vehículos", desc: "Quedaste fuera? Abrimos sin dañar tu vehículo." },
  { icon: Clock, title: "Asistencia 24/7", desc: "Día y noche, todos los días del año, estamos para ti." },
];

export const Services = () => {
  useReveal();
  return (
    <section id="servicios" className="relative py-24 md:py-32 bg-background">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
            Nuestros servicios
          </span>
          <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase text-balance">
            Soluciones <span className="text-primary">completas</span> para tu vehículo
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Tu tranquilidad en el camino. Atendemos cada emergencia con equipos modernos y operadores expertos.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <article
              key={s.title}
              className="reveal group relative rounded-2xl bg-card border border-border p-8 shadow-card hover:shadow-card-hover hover:-translate-y-2 transition-all duration-500 overflow-hidden"
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {/* Yellow corner accent */}
              <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-primary/0 group-hover:bg-primary/15 blur-2xl transition-all duration-500" />
              <div className="relative z-10">
                <div className="inline-grid place-items-center w-14 h-14 rounded-xl bg-gradient-primary text-primary-foreground shadow-yellow group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                  <s.icon className="w-7 h-7" strokeWidth={2.2} />
                </div>
                <h3 className="mt-5 font-display font-bold text-2xl uppercase tracking-tight">
                  {s.title}
                </h3>
                <p className="mt-2 text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
                <div className="mt-5 h-1 w-10 rounded-full bg-primary group-hover:w-20 transition-all duration-500" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
