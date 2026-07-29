import { createFileRoute } from "@tanstack/react-router";
import { MapPin, MessageCircle, Phone, Mail } from "lucide-react";
import { SHOP_ADDRESS, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Nous trouver — Olaewe Brand Porto-Novo" },
      { name: "description", content: "Adresse, WhatsApp et itinéraire vers notre boutique à Porto-Novo." },
      { property: "og:title", content: "Contact — Olaewe Brand" },
      { property: "og:description", content: "Nous trouver à Porto-Novo et nous contacter sur WhatsApp." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <header className="mb-12 max-w-2xl">
        <span className="eyebrow text-cognac">Contact</span>
        <h1 className="mt-3 font-serif text-4xl md:text-6xl">Nous trouver à Porto-Novo</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Une question sur un modèle ou une pointure ? Contactez-nous directement sur WhatsApp.
        </p>
      </header>

      <div className="grid gap-12 md:grid-cols-2">
        <div className="space-y-8">
          <InfoRow icon={<MapPin className="size-5" />} title="Adresse" text={SHOP_ADDRESS} />
          <InfoRow
            icon={<Phone className="size-5" />}
            title="Téléphone / WhatsApp"
            text={WHATSAPP_DISPLAY}
          />
          <InfoRow icon={<MessageCircle className="size-5" />} title="Réseaux" text="Retrouvez-nous sur TikTok — @olaewebrand." />
          <InfoRow icon={<Mail className="size-5" />} title="Email" text="ziyadmoussiliou1@gmail.com" />

          <div className="pt-4 flex flex-wrap gap-3">
            <a
              href={whatsappUrl("Bonjour Olaewe Brand, j'ai une question.")}
              target="_blank"
              rel="noreferrer"
              className="btn-whatsapp"
            >
              <MessageCircle className="size-4" /> Discuter sur WhatsApp
            </a>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Porto-Novo+Benin"
              target="_blank"
              rel="noreferrer"
              className="btn-outline"
            >
              Itinéraire Google Maps
            </a>
          </div>
        </div>

        <div className="aspect-square md:aspect-auto md:min-h-[400px] overflow-hidden bg-secondary">
          <iframe
            title="Carte de Porto-Novo"
            className="h-full w-full grayscale"
            src="https://www.google.com/maps?q=Porto-Novo+Benin&output=embed"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

function InfoRow({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="size-11 shrink-0 grid place-items-center bg-cognac text-cognac-foreground">
        {icon}
      </div>
      <div>
        <p className="eyebrow text-muted-foreground">{title}</p>
        <p className="mt-1 leading-relaxed">{text}</p>
      </div>
    </div>
  );
}
