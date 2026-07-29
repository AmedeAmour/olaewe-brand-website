import { Link } from "@tanstack/react-router";
import { SHOP_ADDRESS, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/whatsapp";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-ebony text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="mb-4">
            <img src="/logo-footer.png" alt="Olaewe Brand" className="h-16 md:h-20 w-auto object-contain" />
          </div>
          <p className="text-sm text-ivory/70 max-w-sm leading-relaxed">
            OLAEWE est une marque majestueuse du Royaume de Dahomey. Elle allie luxe, modernité, culture et tradition Africaine.
          </p>
          <p className="mt-6 text-xs uppercase tracking-[0.2em] text-ivory/50">
            {SHOP_ADDRESS}
          </p>
        </div>

        <div>
          <h4 className="eyebrow text-ivory/60 mb-5">Boutique</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/boutique" className="hover:text-brass">Toutes les collections</Link></li>
            <li><Link to="/friperie" className="hover:text-brass">Friperie & arrivages</Link></li>
            <li><Link to="/panier" className="hover:text-brass">Mon panier</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="eyebrow text-ivory/60 mb-5">Contact</h4>
          <ul className="space-y-3 text-sm">
            <li>
              <a href={whatsappUrl("Bonjour Olaewe Brand")} target="_blank" rel="noreferrer" className="hover:text-brass">
                WhatsApp {WHATSAPP_DISPLAY}
              </a>
            </li>
            <li><Link to="/contact" className="hover:text-brass">Nous trouver</Link></li>
            <li><Link to="/a-propos" className="hover:text-brass">À propos</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-ivory/10">
        <div className="mx-auto max-w-7xl px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[10px] uppercase tracking-[0.2em] text-ivory/40">
          <span>© {new Date().getFullYear()} Olaewe Brand — Porto-Novo, Bénin</span>
          <span>L'élégance commence par vos chaussures.</span>
        </div>
      </div>
    </footer>
  );
}
