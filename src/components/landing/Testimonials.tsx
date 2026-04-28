import { useEffect, useState } from "react";
import { Star, Quote } from "lucide-react";
import { useReveal } from "@/hooks/useReveal";

const testimonials = [
  { name: "Carlos M.", city: "Talca", text: "Llegaron en 15 minutos. Excelente servicio, súper rápido y profesional. 100% recomendados." },
  { name: "María P.", city: "Curicó", text: "Excelente servicio y muy amables. Me ayudaron con la batería descargada en plena ruta. Gracias!" },
  { name: "Felipe R.", city: "Linares", text: "Precio justo y rápidos. Trasladaron mi auto sin un rasguño. Volvería a llamar sin dudarlo." },
  { name: "Andrea S.", city: "Molina", text: "Atención de noche, en menos de 20 minutos. Operador súper amable. Mejor servicio del Maule." },
  { name: "Jorge L.", city: "San Javier", text: "Quedé encerrado fuera del auto y llegaron rapidísimo. Lo abrieron sin dañar nada. Increíbles." },
];

export const Testimonials = () => {
  useReveal();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 5000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="testimonios" className="relative py-24 md:py-32 bg-muted overflow-hidden">
      <div className="absolute inset-0 bg-radial-yellow opacity-30 pointer-events-none" />
      <div className="container relative">
        <div className="text-center max-w-2xl mx-auto mb-14 reveal">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
            Testimonios
          </span>
          <h2 className="mt-4 font-display font-black text-4xl md:text-6xl uppercase text-balance">
            Lo que dicen <span className="text-primary">nuestros clientes</span>
          </h2>
        </div>

        <div className="reveal relative max-w-3xl mx-auto">
          <Quote className="absolute -top-6 -left-2 md:-left-10 w-20 h-20 text-primary/20" />

          <div className="relative bg-card rounded-3xl p-8 md:p-12 shadow-card-hover border border-border min-h-[280px]">
            {testimonials.map((t, i) => (
              <article
                key={t.name}
                className={`absolute inset-0 p-8 md:p-12 transition-all duration-700 ${
                  i === index ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                }`}
              >
                <div className="flex gap-1 text-primary mb-4">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-5 h-5 fill-current" />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-medium text-foreground leading-relaxed">
                  "{t.text}"
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="grid place-items-center w-12 h-12 rounded-full bg-gradient-primary text-primary-foreground font-display font-black text-lg">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-bold">{t.name}</div>
                    <div className="text-sm text-muted-foreground">{t.city}</div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Ver testimonio ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  i === index ? "w-8 bg-primary" : "w-2 bg-foreground/20 hover:bg-foreground/40"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
