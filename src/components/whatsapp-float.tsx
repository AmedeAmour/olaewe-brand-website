import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFloat() {
  const href = whatsappUrl("Bonjour Sandales Class, j'ai une question sur vos modèles.");
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Discuter sur WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center size-14 rounded-full bg-[#25d366] text-white shadow-elegant transition-transform hover:scale-110 active:scale-95"
    >
      <svg viewBox="0 0 24 24" className="size-7 fill-current" aria-hidden>
        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.52.909 3.279 1.388 5.076 1.389l.006.001c5.4 0 9.794-4.394 9.797-9.794.001-2.617-1.018-5.077-2.87-6.931-1.851-1.854-4.312-2.873-6.931-2.874-5.399 0-9.793 4.394-9.797 9.794-.001 1.888.541 3.725 1.566 5.321l-1.026 3.746 3.846-1.007z" />
      </svg>
    </a>
  );
}
