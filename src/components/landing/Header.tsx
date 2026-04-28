import { useEffect, useState } from "react";
import { Phone, Menu, X, Truck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PHONE, PHONE_DISPLAY } from "@/lib/contact";

const links = [
  { href: "#solicitar", label: "Solicitar ayuda" },
  { href: "#servicios", label: "Servicios" },
  { href: "#precios", label: "Precios" },
  { href: "#cobertura", label: "Cobertura" },
  { href: "#contacto", label: "Contacto" },
];

export const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-surface-dark/95 backdrop-blur-lg shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2 group">
          <span className="grid place-items-center w-10 h-10 rounded-lg bg-primary text-primary-foreground shadow-yellow transition-transform group-hover:scale-110">
            <Truck className="w-5 h-5" strokeWidth={2.5} />
          </span>
          <span className="font-display font-bold text-xl text-white tracking-wide">
            GRÚAS<span className="text-primary">24/7</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-white/80 hover:text-primary transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild variant="hero" size="sm" className="hidden sm:inline-flex">
            <a href={`tel:${PHONE}`}>
              <Phone className="w-4 h-4" />
              <span className="hidden md:inline">{PHONE_DISPLAY}</span>
              <span className="md:hidden">Llamar</span>
            </a>
          </Button>
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setOpen((v) => !v)}
            aria-label="Abrir menú"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden bg-surface-dark border-t border-white/10 animate-fade-in">
          <nav className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="py-3 px-2 text-white/90 hover:text-primary hover:bg-white/5 rounded-md transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
