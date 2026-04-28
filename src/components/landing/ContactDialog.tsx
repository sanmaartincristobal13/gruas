import { Phone, MessageCircle, Clock, Copy, Check, ShieldCheck } from "lucide-react";
import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { PHONE, PHONE_DISPLAY, WHATSAPP_URL } from "@/lib/contact";
import { buildWhatsAppMessage } from "@/lib/whatsapp";

type Mode = "call" | "whatsapp";

interface Props {
  open: boolean;
  mode: Mode;
  onOpenChange: (open: boolean) => void;
}

export const ContactDialog = ({
  open,
  mode,
  onOpenChange,
}: Props) => {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const isCall = mode === "call";

  const SUGGESTED = buildWhatsAppMessage({});

  const copy = async () => {
    await navigator.clipboard.writeText(SUGGESTED);

    setCopied(true);
    setTimeout(() => setCopied(false), 2500);

    toast({
      title: "Texto copiado",
      description: "Pégalo en WhatsApp.",
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md p-0 overflow-hidden border-0 bg-surface-dark text-white">
        <div className="bg-gradient-primary px-6 py-5">
          <div className="flex items-center gap-3">
            <span className="grid place-items-center w-12 h-12 rounded-xl bg-surface-dark text-primary">
              {isCall ? (
                <Phone className="w-6 h-6" />
              ) : (
                <MessageCircle className="w-6 h-6" />
              )}
            </span>

            <div>
              <DialogHeader className="space-y-0 text-left">
                <DialogTitle className="font-display font-black text-2xl uppercase text-primary-foreground">
                  {isCall
                    ? "Llamada directa"
                    : "WhatsApp inmediato"}
                </DialogTitle>

                <DialogDescription className="text-foreground/80 font-medium">
                  Atención garantizada las 24 horas
                </DialogDescription>
              </DialogHeader>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-white/5 border border-white/10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-400" />
            </span>

            <div className="text-sm">
              <p className="font-semibold text-white">
                Operadores conectados ahora
              </p>

              <p className="text-white/80 text-xs flex items-center gap-1">
                <Clock className="w-3 h-3" />
                Respuesta promedio &lt; 5 min · 24/7
              </p>
            </div>
          </div>

          {/* WHATSAPP */}
          {!isCall ? (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary mb-2">
                Texto sugerido para enviar
              </p>

              <div className="rounded-lg bg-black/40 border border-white/10 p-4 text-sm text-white/85 whitespace-pre-line leading-relaxed">
                {SUGGESTED}
              </div>

              <button
                onClick={copy}
                className="mt-2 inline-flex items-center gap-1.5 text-xs text-primary hover:underline"
              >
                {copied ? (
                  <Check className="w-3.5 h-3.5" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}

                {copied ? "Copiado" : "Copiar texto"}
              </button>
            </div>
          ) : (
            /* LLAMADA */
            <div className="rounded-lg bg-black/40 border border-white/10 p-4 text-sm text-white/85 space-y-2">
              <p className="font-semibold text-white">
                Al llamar, ten preparado:
              </p>

              <p>📍 Tu ubicación exacta</p>
              <p>🚗 Patente del vehículo</p>
              <p>🛠️ Tipo de problema</p>
              <p>⏱️ Te indicaremos tiempo estimado y costo.</p>
            </div>
          )}

          <div className="flex items-start gap-2 text-xs text-white/80">
            <ShieldCheck className="w-4 h-4 text-primary mt-0.5 shrink-0" />
            <span>
              Servicio confiable, operadores certificados y
              vehículos modernos.
            </span>
          </div>

          {isCall ? (
            <Button asChild variant="hero" size="xl" className="w-full">
              <a href={`tel:${PHONE}`}>
                <Phone className="w-5 h-5" />
                Llamar a {PHONE_DISPLAY}
              </a>
            </Button>
          ) : (
            <Button
              asChild
              variant="whatsapp"
              size="xl"
              className="w-full"
            >
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle className="w-5 h-5" />
                Abrir WhatsApp ahora
              </a>
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};