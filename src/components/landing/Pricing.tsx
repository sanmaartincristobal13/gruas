import { Truck, LifeBuoy, BatteryCharging, CircleDot, KeyRound, MessageCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReveal } from "@/hooks/useReveal";
import { WHATSAPP_URL } from "@/lib/contact";

const tiers = [
  {
    icon: BatteryCharging,
    title: "Paso de corriente",
    range: "$15.000 – $25.000",
    detail: "Reactivamos tu batería en el lugar.",
    popular: false,
  },
  {
    icon: CircleDot,
    title: "Cambio de neumático",
    range: "$15.000 – $30.000",
    detail: "Cambio rápido en ruta o domicilio.",
    popular: false,
  },
  {
    icon: KeyRound,
    title: "Apertura de vehículo",
    range: "$20.000 – $35.000",
    detail: "Sin daños, en minutos.",
    popular: false,
  },
  {
    icon: Truck,
    title: "Traslado urbano",
    range: "$25.000 – $45.000",
    detail: "Dentro de la ciudad o cercanías.",
    popular: true,
  },
  {
    icon: LifeBuoy,
    title: "Rescate en carretera",
    range: "$40.000 – $90.000",
    detail: "Según distancia y condiciones.",
    popular: false,
  },
  {
    icon: Truck,
    title: "Traslado interurbano",
    range: "Desde $1.200/km",
    detail: "Cotización exacta por tramo.",
    popular: false,
  },
];

export const Pricing = () => {
  useReveal();
  return (
    <section id="precios" className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="container">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
            Precios orientativos
          </span>
          <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase text-balance">
            Tarifas <span className="text-primary">claras</span> y sin sorpresas
          </h2>
          <p className="mt-4 text-muted-foreground text-lg">
            Rangos referenciales según servicio, distancia y horario. Cotiza el valor exacto por WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <article
              key={t.title}
              className={`reveal relative rounded-2xl border p-7 transition-all duration-500 hover:-translate-y-2 ${
                t.popular
                  ? "bg-surface-dark text-white border-primary shadow-yellow"
                  : "bg-card border-border shadow-card hover:shadow-card-hover"
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              {t.popular && (
                <span className="absolute -top-3 left-7 px-3 py-1 rounded-full bg-primary text-primary-foreground text-[11px] font-bold uppercase tracking-wider">
                  Más solicitado
                </span>
              )}
              <div
                className={`inline-grid place-items-center w-12 h-12 rounded-xl ${
                  t.popular ? "bg-primary text-primary-foreground" : "bg-gradient-primary text-primary-foreground"
                } shadow-yellow`}
              >
                <t.icon className="w-6 h-6" strokeWidth={2.2} />
              </div>
              <h3 className="mt-5 font-display font-bold text-2xl uppercase">{t.title}</h3>
              <p className={`mt-1 text-sm ${t.popular ? "text-white/85" : "text-muted-foreground"}`}>
                {t.detail}
              </p>
              <div className="mt-5 font-display font-black text-3xl text-primary">{t.range}</div>
              <p className={`mt-1 text-xs ${t.popular ? "text-white/80" : "text-muted-foreground"}`}>
                Valor referencial 
              </p>
            </article>
          ))}
        </div>

        <div className="reveal mt-14 relative rounded-3xl bg-gradient-dark p-8 md:p-12 text-center overflow-hidden">
          <div className="absolute inset-0 bg-radial-yellow opacity-50 pointer-events-none" />
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/40 text-primary text-xs font-bold uppercase tracking-wider">
              <Zap className="w-3.5 h-3.5" />
              Cotización en menos de 5 minutos
            </div>
            <h3 className="mt-4 font-display font-black text-white text-3xl md:text-5xl uppercase text-balance">
              ¿Quieres el <span className="text-primary">valor exacto?</span>
            </h3>
            <p className="mt-3 text-white/85 max-w-xl mx-auto">
              Envíanos tu ubicación y servicio por WhatsApp. Te confirmamos precio y tiempo de llegada al instante.
            </p>
            <div className="mt-6 flex justify-center">
              <Button asChild variant="whatsapp" size="xl">
                <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="w-5 h-5" />
                  Cotizar por WhatsApp
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
