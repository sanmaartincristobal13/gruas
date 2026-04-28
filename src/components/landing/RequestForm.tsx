import { useState } from "react";
import { z } from "zod";
import { Copy, Send, Check, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useReveal } from "@/hooks/useReveal";
import { useToast } from "@/hooks/use-toast";
import { WHATSAPP } from "@/lib/contact";
import { buildWhatsAppMessage } from "@/lib/whatsapp";
import { supabase } from "@/lib/supabase";

const schema = z.object({
  location: z.string().trim().min(3, "Indica una ubicación válida").max(150),
  serviceType: z.string().min(1, "Selecciona un servicio"),
  plate: z
    .string()
    .trim()
    .min(4, "Patente inválida")
    .max(10, "Patente inválida")
    .regex(/^[A-Za-z0-9.\-\s]+$/, "Solo letras y números"),
  comments: z.string().trim().max(500).optional().or(z.literal("")),
});

const serviceOptions = [
  "Traslado de vehículo",
  "Rescate en carretera",
  "Paso de corriente",
  "Cambio de neumático",
  "Apertura de vehículo",
  "Otro",
];

export const RequestForm = () => {
  useReveal();
  const { toast } = useToast();

  const [form, setForm] = useState({
    location: "",
    serviceType: "",
    plate: "",
    comments: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);

  const buildMessage = (d: typeof form) => {
    const hour = new Date().getHours();

    const greeting =
      hour >= 6 && hour < 12
        ? "Buenos días"
        : hour >= 12 && hour < 20
        ? "Buenas tardes"
        : "Buenas noches";

    const comments =
      d.comments?.trim() || "Sin comentarios adicionales.";

    return `${greeting} 👋

  *🚨 SOLICITUD DE ASISTENCIA 🚨*

  📍 *Ubicación:* ${d.location}
  🛠️ *Servicio:* ${d.serviceType}
  🚗 *Patente:* ${d.plate.toUpperCase()}
  📝 *Comentarios:* ${comments}

  ⏱️ Quedo atento a su respuesta.`;
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  const result = schema.safeParse(form);

  if (!result.success) {
    const errs: Record<string, string> = {};

    result.error.issues.forEach((i) => {
      errs[i.path[0] as string] = i.message;
    });

    setErrors(errs);
    return;
  }

  setErrors({});

  // 🔥 Guardar lead en Supabase
  const { error } = await supabase.from("leads").insert([
    {
      location: form.location,
      service_type: form.serviceType,
      plate: form.plate,
      comments: form.comments,
    },
  ]);

  if (error) {
    console.error("Error guardando lead:", error);
  }

  const message = buildWhatsAppMessage(form);

  try {
    await navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  } catch {}

  toast({
    title: "Mensaje copiado ✅",
    description: "Te llevamos a WhatsApp con tu solicitud lista.",
  });

  const encoded = encodeURIComponent(message);

  const isMobile =
    /Android|iPhone|iPad|iPod|Opera Mini|IEMobile/i.test(
      navigator.userAgent
    );

  const url = isMobile
    ? `https://api.whatsapp.com/send?phone=${WHATSAPP}&text=${encoded}`
    : `https://web.whatsapp.com/send?phone=${WHATSAPP}&text=${encoded}`;

  window.open(url, "_blank");
};

  return (
    <section
      id="solicitar"
      className="relative py-24 md:py-32 bg-muted/40 overflow-hidden"
    >
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

      <div className="container">
        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <div className="lg:col-span-2 reveal">
            <span className="inline-block px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
              Solicitar ayuda
            </span>

            <h2 className="mt-4 font-display font-black text-4xl md:text-5xl uppercase text-balance">
              Pide tu grúa en{" "}
              <span className="text-primary">menos de 1 minuto</span>
            </h2>

            <p className="mt-4 text-muted-foreground text-lg">
              Completa el formulario y te llevamos directo a WhatsApp con tu
              mensaje listo para enviar.
            </p>

            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Respuesta en menos de 5 minutos",
                "Operadores disponibles 24/7",
                "Cobertura en toda la Región del Maule",
              ].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="grid place-items-center w-5 h-5 rounded-full bg-primary text-primary-foreground">
                    <Check className="w-3 h-3" strokeWidth={3} />
                  </span>
                  <span className="font-medium">{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <form
            onSubmit={handleSubmit}
            className="lg:col-span-3 reveal bg-card border border-border rounded-3xl p-6 md:p-10 shadow-card"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div className="sm:col-span-2">
                <Label htmlFor="location">Ubicación actual *</Label>

                <Input
                  id="location"
                  placeholder="Ej: Ruta 5 Sur km 245, cerca de Talca"
                  value={form.location}
                  maxLength={150}
                  onChange={(e) =>
                    setForm({ ...form, location: e.target.value })
                  }
                  className="mt-2"
                />

                {errors.location && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.location}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="serviceType">Tipo de servicio *</Label>

                <select
                  id="serviceType"
                  value={form.serviceType}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      serviceType: e.target.value,
                    })
                  }
                  className="mt-2 flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Selecciona...</option>

                  {serviceOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>

                {errors.serviceType && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.serviceType}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="plate">Patente *</Label>

                <Input
                  id="plate"
                  placeholder="Ej: ABCD12"
                  value={form.plate}
                  maxLength={6}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      plate: e.target.value.toUpperCase(),
                    })
                  }
                  className="mt-2 uppercase"
                />

                {errors.plate && (
                  <p className="mt-1 text-xs text-destructive">
                    {errors.plate}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <Label htmlFor="comments">Comentarios</Label>

                <Textarea
                  id="comments"
                  placeholder="Describe brevemente la situación (opcional)"
                  value={form.comments}
                  maxLength={500}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      comments: e.target.value,
                    })
                  }
                  className="mt-2 min-h-[100px]"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3">
              <Button
                type="submit"
                variant="whatsapp"
                size="lg"
                className="flex-1"
              >
                {copied ? (
                  <Check className="w-5 h-5" />
                ) : (
                  <Send className="w-5 h-5" />
                )}

                {copied
                  ? "Copiado y abriendo WhatsApp..."
                  : "Enviar y abrir WhatsApp"}
              </Button>

              <Button
                type="button"
                variant="outline"
                size="lg"
                onClick={async () => {
                  const result = schema.safeParse(form);

                  if (!result.success) {
                    toast({
                      title: "Completa los campos",
                      description:
                        "Necesitamos los datos antes de copiar el mensaje.",
                      variant: "destructive",
                    });
                    return;
                  }

                  await navigator.clipboard.writeText(
                    buildMessage(result.data as typeof form)
                  );

                  setCopied(true);
                  setTimeout(() => setCopied(false), 2500);

                  toast({
                    title: "Mensaje copiado al portapapeles",
                  });
                }}
              >
                <Copy className="w-4 h-4" />
                Solo copiar
              </Button>
            </div>

            <p className="mt-4 text-xs text-muted-foreground flex items-center gap-1.5">
              <MessageCircle className="w-3.5 h-3.5 text-whatsapp" />
              Al enviar, copiamos el mensaje y abrimos WhatsApp con tu solicitud
              lista.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};