import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { ArrowLeft, MessageCircle, ShoppingBag } from "lucide-react";
import { fetchProductBySlug } from "@/lib/products";
import { formatFCFA } from "@/lib/format";
import { useCart } from "@/lib/cart";
import { productInquiryMessage, whatsappUrl } from "@/lib/whatsapp";
import { toast } from "sonner";

export const Route = createFileRoute("/produit/$slug")({
  head: ({ params }) => ({
    meta: [
      { title: `${slugToTitle(params.slug)} — Sandales Class` },
      { name: "description", content: `Découvrez ${slugToTitle(params.slug)} chez Sandales Class Cotonou.` },
      { property: "og:title", content: `${slugToTitle(params.slug)} — Sandales Class` },
      { property: "og:description", content: "Chaussure en véritable cuir — Sandales Class Cotonou." },
    ],
  }),
  component: ProductPage,
});

function slugToTitle(slug: string) {
  return slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

function ProductPage() {
  const { slug } = Route.useParams();
  const navigate = useNavigate();
  const { add } = useCart();
  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: () => fetchProductBySlug(slug),
  });
  const [selectedSize, setSelectedSize] = useState<string | undefined>();

  if (isLoading) return <div className="mx-auto max-w-7xl px-6 py-20">Chargement…</div>;
  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-6 py-20 text-center">
        <h1 className="font-serif text-3xl">Produit introuvable</h1>
        <Link to="/boutique" className="mt-6 inline-block btn-outline">Retour à la boutique</Link>
      </div>
    );
  }

  const variants = (product.variants ?? []).sort((a, b) => Number(a.size) - Number(b.size));
  const availableSizes = variants.filter((v) => v.stock > 0);
  const totalStock = variants.reduce((s, v) => s + v.stock, 0);
  const selectedVariant = variants.find((v) => v.size === selectedSize);
  const discount =
    product.compare_at_fcfa && product.compare_at_fcfa > product.price_fcfa
      ? Math.round(100 - (product.price_fcfa / product.compare_at_fcfa) * 100)
      : null;

  const handleAdd = () => {
    if (!selectedSize) {
      toast.error("Choisissez une pointure d'abord.");
      return;
    }
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      size: selectedSize,
      price: product.price_fcfa,
      quantity: 1,
    });
    toast.success("Ajouté au panier");
  };

  const buyNow = () => {
    if (!selectedSize) {
      toast.error("Choisissez une pointure d'abord.");
      return;
    }
    add({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.images[0] || "",
      size: selectedSize,
      price: product.price_fcfa,
      quantity: 1,
    });
    navigate({ to: "/checkout" });
  };

  const whatsappHref = whatsappUrl(
    productInquiryMessage({
      name: product.name,
      size: selectedSize,
      price: product.price_fcfa,
    })
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-8 md:py-16">
      <Link to="/boutique" className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-muted-foreground hover:text-ebony">
        <ArrowLeft className="size-4" /> Retour à la boutique
      </Link>

      <div className="mt-8 grid gap-12 md:grid-cols-2">
        {/* Gallery */}
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden bg-secondary">
            <img
              src={product.images[0] || "/images/placeholder.jpg"}
              alt={product.name}
              width={1000}
              height={1000}
              className="h-full w-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3">
              {product.images.slice(1).map((img, i) => (
                <img key={i} src={img} alt="" className="aspect-square object-cover bg-secondary" loading="lazy" />
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div className="md:pl-6">
          <div className="flex flex-wrap gap-2">
            {product.is_new && <Badge>Nouveau</Badge>}
            {discount && <Badge tone="cognac">-{discount}%</Badge>}
            {product.is_unique_piece && <Badge tone="brass">Pièce unique</Badge>}
          </div>

          <p className="mt-4 eyebrow text-cognac">{product.category?.name}</p>
          <h1 className="mt-2 font-serif text-4xl md:text-5xl leading-tight">{product.name}</h1>

          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-serif text-3xl text-cognac">{formatFCFA(product.price_fcfa)}</span>
            {product.compare_at_fcfa && product.compare_at_fcfa > product.price_fcfa && (
              <span className="text-lg text-muted-foreground line-through">
                {formatFCFA(product.compare_at_fcfa)}
              </span>
            )}
          </div>

          {product.short_description && (
            <p className="mt-6 text-muted-foreground leading-relaxed">{product.short_description}</p>
          )}

          {/* Size selector */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className="eyebrow">Pointure</p>
              {selectedVariant && (
                <p className="text-xs text-muted-foreground">
                  {selectedVariant.stock === 1
                    ? "Dernière pièce disponible"
                    : `${selectedVariant.stock} disponibles`}
                </p>
              )}
            </div>
            <div className="flex flex-wrap gap-2">
              {variants.map((v) => {
                const disabled = v.stock === 0;
                const selected = v.size === selectedSize;
                return (
                  <button
                    key={v.id}
                    disabled={disabled}
                    onClick={() => setSelectedSize(v.size)}
                    className={`h-12 min-w-12 px-3 text-sm font-medium border transition-colors ${
                      selected
                        ? "bg-ebony text-ivory border-ebony"
                        : disabled
                          ? "bg-muted text-muted-foreground/50 border-border line-through cursor-not-allowed"
                          : "border-border hover:border-ebony"
                    }`}
                  >
                    {v.size}
                  </button>
                );
              })}
            </div>
            {totalStock === 0 && (
              <p className="mt-3 text-sm text-destructive">Ce modèle est actuellement épuisé.</p>
            )}
          </div>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-3">
            <div className="flex flex-col sm:flex-row gap-3">
              <button onClick={handleAdd} disabled={totalStock === 0} className="btn-primary flex-1 disabled:opacity-50">
                <ShoppingBag className="size-4" /> Ajouter au panier
              </button>
              <button onClick={buyNow} disabled={totalStock === 0} className="btn-outline flex-1 disabled:opacity-50">
                Acheter maintenant
              </button>
            </div>
            <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-whatsapp">
              <MessageCircle className="size-4" /> Commander sur WhatsApp
            </a>
          </div>

          {/* Details */}
          {(product.description || product.material || product.color) && (
            <div className="mt-12 border-t border-border pt-8 space-y-4 text-sm">
              {product.description && (
                <p className="text-muted-foreground leading-relaxed">{product.description}</p>
              )}
              <dl className="grid grid-cols-2 gap-y-3 pt-4">
                {product.material && (
                  <>
                    <dt className="eyebrow text-muted-foreground">Matière</dt>
                    <dd>{product.material}</dd>
                  </>
                )}
                {product.color && (
                  <>
                    <dt className="eyebrow text-muted-foreground">Couleur</dt>
                    <dd>{product.color}</dd>
                  </>
                )}
              </dl>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Badge({ children, tone = "ebony" }: { children: React.ReactNode; tone?: "ebony" | "cognac" | "brass" }) {
  const cls =
    tone === "cognac"
      ? "bg-cognac text-cognac-foreground"
      : tone === "brass"
        ? "bg-brass text-ebony"
        : "bg-ebony text-ivory";
  return (
    <span className={`${cls} px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em]`}>
      {children}
    </span>
  );
}
