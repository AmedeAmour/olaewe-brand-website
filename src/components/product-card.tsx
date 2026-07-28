import { Link } from "@tanstack/react-router";
import { formatFCFA } from "@/lib/format";
import type { Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const totalStock = (product.variants ?? []).reduce((s, v) => s + v.stock, 0);
  const soldOut = totalStock === 0;
  const discount =
    product.compare_at_fcfa && product.compare_at_fcfa > product.price_fcfa
      ? Math.round(100 - (product.price_fcfa / product.compare_at_fcfa) * 100)
      : null;

  return (
    <Link
      to="/produit/$slug"
      params={{ slug: product.slug }}
      className="group block"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
        <img
          src={product.images[0] || "/images/placeholder.jpg"}
          alt={product.name}
          loading="lazy"
          width={800}
          height={1000}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.is_new && (
            <span className="bg-ebony text-ivory px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em]">
              Nouveau
            </span>
          )}
          {discount && (
            <span className="bg-cognac text-cognac-foreground px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em]">
              -{discount}%
            </span>
          )}
          {product.is_unique_piece && (
            <span className="bg-brass text-ebony px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em]">
              Pièce unique
            </span>
          )}
          {soldOut && (
            <span className="bg-muted text-muted-foreground px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.15em]">
              Épuisé
            </span>
          )}
        </div>
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="font-serif text-lg leading-tight">{product.name}</h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            {product.category?.name}{product.color ? ` • ${product.color}` : ""}
          </p>
        </div>
        <div className="text-right shrink-0">
          <p className="text-sm font-medium">{formatFCFA(product.price_fcfa)}</p>
          {product.compare_at_fcfa && product.compare_at_fcfa > product.price_fcfa && (
            <p className="text-[11px] text-muted-foreground line-through">
              {formatFCFA(product.compare_at_fcfa)}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
