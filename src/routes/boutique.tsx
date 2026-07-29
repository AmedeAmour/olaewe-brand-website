import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";
import { fetchCategories, fetchProducts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";

export const Route = createFileRoute("/boutique")({
  head: () => ({
    meta: [
      { title: "Boutique — Olaewe Brand Porto-Novo" },
      { name: "description", content: "Toutes nos sandales, mocassins et souliers en véritable cuir pour homme." },
      { property: "og:title", content: "Boutique Olaewe Brand" },
      { property: "og:description", content: "Sandales, mocassins et souliers en cuir à Porto-Novo." },
    ],
  }),
  validateSearch: (s) => ({ cat: typeof s.cat === "string" ? s.cat : undefined }),
  component: Boutique,
});

type Sort = "recent" | "price_asc" | "price_desc";

function Boutique() {
  const { cat } = Route.useSearch();
  const [category, setCategory] = useState<string | undefined>(cat);
  const [sort, setSort] = useState<Sort>("recent");
  const [q, setQ] = useState("");

  const { data: categories = [] } = useQuery({ queryKey: ["categories"], queryFn: fetchCategories });
  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", "all"],
    queryFn: () => fetchProducts(),
  });

  const filtered = useMemo(() => {
    let list = products;
    if (category) list = list.filter((p) => p.category?.slug === category);
    if (q.trim()) {
      const needle = q.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(needle) || p.color?.toLowerCase().includes(needle));
    }
    const sorted = [...list];
    if (sort === "price_asc") sorted.sort((a, b) => a.price_fcfa - b.price_fcfa);
    if (sort === "price_desc") sorted.sort((a, b) => b.price_fcfa - a.price_fcfa);
    return sorted;
  }, [products, category, q, sort]);

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <header className="mb-10">
        <span className="eyebrow text-cognac">Boutique</span>
        <h1 className="mt-3 font-serif text-4xl md:text-6xl">Toutes nos chaussures</h1>
        <p className="mt-3 max-w-xl text-muted-foreground">
          Sandales, mocassins et souliers pour homme — véritable cuir, sélection à Porto-Novo.
        </p>
      </header>

      {/* Filters */}
      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2">
          <FilterChip active={!category} onClick={() => setCategory(undefined)}>
            Tout
          </FilterChip>
          {categories.map((c) => (
            <FilterChip key={c.id} active={category === c.slug} onClick={() => setCategory(c.slug)}>
              {c.name}
            </FilterChip>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Rechercher…"
            className="h-10 w-full md:w-56 border border-border bg-background px-3 text-sm focus:outline-none focus:border-cognac"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 border border-border bg-background px-3 text-sm focus:outline-none focus:border-cognac"
          >
            <option value="recent">Plus récents</option>
            <option value="price_asc">Prix croissant</option>
            <option value="price_desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Chargement…</p>
      ) : filtered.length === 0 ? (
        <p className="text-muted-foreground">Aucun produit ne correspond à votre recherche.</p>
      ) : (
        <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterChip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`h-10 px-4 text-xs font-medium uppercase tracking-[0.15em] border transition-colors ${
        active ? "bg-ebony text-ivory border-ebony" : "bg-background border-border hover:border-ebony"
      }`}
    >
      {children}
    </button>
  );
}
