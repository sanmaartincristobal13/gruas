import { useEffect } from "react";
import { Header } from "@/components/landing/Header";
import { Hero } from "@/components/landing/Hero";
import { Services } from "@/components/landing/Services";
import { WhyUs } from "@/components/landing/WhyUs";
import { Coverage } from "@/components/landing/Coverage";
import { Pricing } from "@/components/landing/Pricing";
import { RequestForm } from "@/components/landing/RequestForm";
import { Testimonials } from "@/components/landing/Testimonials";
import { CtaBig } from "@/components/landing/CtaBig";
import { Footer } from "@/components/landing/Footer";
import { FloatingCTA } from "@/components/landing/FloatingCTA";

const Index = () => {
  useEffect(() => {
    document.title = "Grúas 24/7";

    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta(
      "description",
      "Grúas y asistencia vehicular 24/7 en Talca, Curicó, Linares y Maule. Rescate inmediato, paso de corriente, traslados y más. Llama ahora."
    );

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", window.location.origin + "/");

    // JSON-LD
    const ldId = "ld-local-business";
    let ld = document.getElementById(ldId);
    if (!ld) {
      ld = document.createElement("script");
      ld.id = ldId;
      (ld as HTMLScriptElement).type = "application/ld+json";
      document.head.appendChild(ld);
    }
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "AutomotiveBusiness",
      name: "Grúas 24/7",
      description: "Servicio de grúas y asistencia vehicular 24 horas en la Región del Maule, Chile.",
      areaServed: ["Talca", "Curicó", "Linares", "Maule"],
      telephone: "+56912345678",
      openingHours: "Mo-Su 00:00-23:59",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Talca",
        addressRegion: "Maule",
        addressCountry: "CL",
      },
    });
  }, []);

  return (
    <main>
      <Header />
      <Hero />
      <RequestForm />
      <Services />
      <WhyUs />
      <Coverage />
      <Pricing />
      <Testimonials />
      <CtaBig />
      <Footer />
      <FloatingCTA />
    </main>
  );
};

export default Index;
