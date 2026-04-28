import { Zap, ShieldCheck, BadgeDollarSign, Headset, Wrench, Award } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";
import whyImage from "@/assets/why-us.jpg";

const reasons = [
  { icon: Zap, title: "Llegamos rápido", desc: "Tiempos de respuesta optimizados en toda la región." },
  { icon: Award, title: "Operadores expertos", desc: "Personal capacitado y con años de experiencia." },
  { icon: BadgeDollarSign, title: "Precios justos", desc: "Tarifas claras, sin sorpresas ni cobros ocultos." },
  { icon: Headset, title: "Atención real 24/7", desc: "Personas reales, no robots, atendiendo tu llamada." },
  { icon: Wrench, title: "Equipos modernos", desc: "Grúas y herramientas de última generación." },
  { icon: ShieldCheck, title: "Seguridad garantizada", desc: "Tu vehículo en las mejores manos, siempre." },
];

export const WhyUs = () => {
  useReveal();
  return (
    <section id="por-que" className="relative py-24 md:py-32 bg-surface-dark text-surface-dark-foreground overflow-hidden">
      <div className="absolute inset-0 bg-radial-yellow opacity-40 pointer-events-none" />
      <div className="container relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="reveal relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src={whyImage}
                alt="Operador profesional de grúa"
                width={1280}
                height={1280}
                loading="lazy"
                className="w-full h-[480px] md:h-[560px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -right-4 md:-right-8 bg-primary text-primary-foreground rounded-2xl p-5 shadow-yellow-lg animate-float-slow">
              <div className="font-display text-4xl md:text-5xl font-black leading-none">+10</div>
              <div className="text-xs font-bold uppercase tracking-wider mt-1">Años de experiencia</div>
            </div>
            {/* Decorative ring */}
            <div className="absolute -top-6 -left-6 w-24 h-24 rounded-full border-4 border-primary/40 hidden md:block" />
          </div>

          {/* Content */}
          <div>
            <div className="reveal">
              <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
                ¿Por qué elegirnos?
              </span>
              <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase leading-[0.95] text-balance">
                La confianza que <span className="text-primary">tu camino</span> necesita
              </h2>
              <p className="mt-4 text-white/85 text-lg">
                Más que un servicio de grúas. Somos tu respaldo en cada kilómetro, cada hora, cada emergencia.
              </p>
            </div>

            <div className="mt-10 grid sm:grid-cols-2 gap-5">
              {reasons.map((r, i) => (
                <div
                  key={r.title}
                  className="reveal group flex gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-white/10 transition-all duration-300"
                  style={{ transitionDelay: `${i * 50}ms` }}
                >
                  <div className="shrink-0 grid place-items-center w-11 h-11 rounded-lg bg-primary/15 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <r.icon className="w-5 h-5" strokeWidth={2.4} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg uppercase tracking-tight">{r.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed mt-0.5">{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
