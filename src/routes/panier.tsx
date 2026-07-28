import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2, ArrowRight } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatFCFA } from "@/lib/format";

export const Route = createFileRoute("/panier")({
  head: () => ({
    meta: [
      { title: "Mon panier — Sandales Class" },
      { name: "description", content: "Votre panier chez Sandales Class." },
      { property: "og:title", content: "Mon panier — Sandales Class" },
      { property: "og:description", content: "Consultez et modifiez votre panier avant commande." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Panier,
});

function Panier() {
  const { items, update, remove, subtotal, hydrated } = useCart();

  if (!hydrated) return <div className="mx-auto max-w-7xl px-6 py-20">Chargement…</div>;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-4xl md:text-5xl">Votre panier est vide</h1>
        <p className="mt-4 text-muted-foreground">
          Découvrez notre sélection de chaussures en véritable cuir.
        </p>
        <Link to="/boutique" className="mt-8 inline-flex btn-primary">
          Explorer la boutique <ArrowRight className="size-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <header className="mb-10">
        <span className="eyebrow text-cognac">Panier</span>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">Votre commande</h1>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          {items.map((item) => (
            <div key={`${item.productId}-${item.size}`} className="flex gap-4 border-b border-border pb-6">
              <Link to="/produit/$slug" params={{ slug: item.slug }} className="shrink-0">
                <img
                  src={item.image || "/images/placeholder.jpg"}
                  alt={item.name}
                  className="size-24 md:size-32 object-cover bg-secondary"
                />
              </Link>
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <Link to="/produit/$slug" params={{ slug: item.slug }} className="font-serif text-xl hover:text-cognac">
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mt-1 eyebrow">Pointure {item.size}</p>
                  <p className="mt-2 text-sm font-medium">{formatFCFA(item.price)}</p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <div className="inline-flex items-center border border-border">
                    <button
                      onClick={() => update(item.productId, item.size, item.quantity - 1)}
                      className="size-9 grid place-items-center hover:bg-secondary"
                      aria-label="Diminuer"
                    >
                      <Minus className="size-3.5" />
                    </button>
                    <span className="w-10 text-center text-sm">{item.quantity}</span>
                    <button
                      onClick={() => update(item.productId, item.size, item.quantity + 1)}
                      className="size-9 grid place-items-center hover:bg-secondary"
                      aria-label="Augmenter"
                    >
                      <Plus className="size-3.5" />
                    </button>
                  </div>
                  <button
                    onClick={() => remove(item.productId, item.size)}
                    className="p-2 text-muted-foreground hover:text-destructive"
                    aria-label="Retirer"
                  >
                    <Trash2 className="size-4" />
                  </button>
                </div>
              </div>
              <div className="text-right shrink-0">
                <p className="font-medium">{formatFCFA(item.price * item.quantity)}</p>
              </div>
            </div>
          ))}
        </div>

        <aside className="bg-secondary/50 p-8 h-fit lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl">Récapitulatif</h2>
          <dl className="mt-6 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt>Sous-total</dt>
              <dd>{formatFCFA(subtotal)}</dd>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <dt>Livraison</dt>
              <dd>Calculée à la commande</dd>
            </div>
          </dl>
          <div className="mt-6 border-t border-border pt-6 flex justify-between font-serif text-xl">
            <span>Total</span>
            <span className="text-cognac">{formatFCFA(subtotal)}</span>
          </div>
          <Link to="/checkout" className="btn-primary w-full mt-8">
            Passer la commande <ArrowRight className="size-4" />
          </Link>
          <Link to="/boutique" className="mt-3 block text-center text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-ebony">
            Continuer mes achats
          </Link>
        </aside>
      </div>
    </div>
  );
}
