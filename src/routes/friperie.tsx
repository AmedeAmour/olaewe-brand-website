import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/friperie")({
  head: () => ({
    meta: [
      { title: "Friperie & Arrivages — Sandales Class" },
      { name: "description", content: "Pièces uniques et arrivages friperie à Cotonou. Modèles authentiques en quantité limitée." },
      { property: "og:title", content: "Friperie & Arrivages — Sandales Class" },
      { property: "og:description", content: "Chaussures en cuir uniques, arrivages limités." },
    ],
  }),
  component: Friperie,
});

function Friperie() {
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", "unique-all"],
    queryFn: () => fetchProducts({ uniqueOnly: true }),
  });

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <header className="mb-12 max-w-2xl">
        <span className="eyebrow text-brass">Friperie & arrivages</span>
        <h1 className="mt-3 font-serif text-4xl md:text-6xl">Pièces uniques</h1>
        <p className="mt-4 text-muted-foreground text-lg">
          Des modèles authentiques disponibles en quantité limitée.
          Si votre pointure est disponible, ne tardez pas : ces pièces peuvent partir rapidement.
        </p>
      </header>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement…</p>
      ) : products.length === 0 ? (
        <p className="text-muted-foreground">Aucun arrivage disponible pour le moment.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
