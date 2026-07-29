import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-shoes.jpg";
import { fetchCategories, fetchProducts } from "@/lib/products";
import { ProductCard } from "@/components/product-card";
import { whatsappUrl, WHATSAPP_DISPLAY, SHOP_ADDRESS } from "@/lib/whatsapp";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Olaewe Brand — Chaussures homme en cuir à Porto-Novo" },
      {
        name: "description",
        content:
          "OLAEWE est une marque majestueuse du Royaume de Dahomey. Elle allie luxe, modernité, culture et tradition Africaine.",
      },
      { property: "og:title", content: "Olaewe Brand — Chaussures homme en cuir" },
      {
        property: "og:description",
        content:
          "OLAEWE est une marque majestueuse du Royaume de Dahomey. Elle allie luxe, modernité, culture et tradition Africaine.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: fetchCategories,
  });
  const { data: featured = [] } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: () => fetchProducts({ featured: true, limit: 8 }),
  });
  const { data: uniques = [] } = useQuery({
    queryKey: ["products", "unique"],
    queryFn: () => fetchProducts({ uniqueOnly: true, limit: 4 }),
  });

  return (
    <>
      {/* HERO */}
      <section className="relative h-[90vh] min-h-[600px] w-full overflow-hidden bg-ebony">
        <img
          src={heroImage}
          alt="Sandales en cuir cognac Olaewe Brand"
          width={1920}
          height={1280}
          className="absolute inset-0 h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ebony/80 via-ebony/40 to-transparent" />
        <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">
          <div className="max-w-2xl animate-fade-up text-ivory">
            <span className="eyebrow text-brass">Olaewe Brand — Porto-Novo</span>
            <h1 className="mt-6 font-serif text-5xl leading-[0.95] text-balance md:text-7xl lg:text-8xl">
              L'élégance commence par vos <span className="italic">chaussures.</span>
            </h1>
            <p className="mt-6 max-w-lg text-lg text-ivory/80 text-pretty">
              Découvrez notre sélection de sandales, mocassins et souliers pour homme,
              conçus pour allier élégance, confort et qualité.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/boutique" className="btn-primary bg-ivory text-ebony hover:bg-cognac hover:text-cognac-foreground">
                Découvrir la collection <ArrowRight className="size-4" />
              </Link>
              <a
                href={whatsappUrl("Bonjour Olaewe Brand, je souhaite passer commande.")}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="size-4" /> Commander sur WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex items-end justify-between gap-8">
          <div>
            <span className="eyebrow text-cognac">Nos collections</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Découvrez nos univers</h2>
          </div>
          <Link to="/boutique" className="hidden md:inline-flex items-center gap-2 text-sm font-medium border-b border-ebony pb-1">
            Voir toute la boutique <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <Link
              key={c.id}
              to="/boutique"
              search={{ cat: c.slug } as never}
              className="group relative aspect-[4/5] overflow-hidden bg-secondary"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-ebony/85 via-ebony/20 to-transparent z-10 transition-opacity group-hover:from-ebony/70" />
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${categoryImage(c.slug)})` }}
              />
              <div className="absolute inset-0 z-20 flex flex-col justify-end p-6 text-ivory">
                <h3 className="font-serif text-2xl">{c.name}</h3>
                {c.tagline && <p className="mt-1 text-sm text-ivory/80">{c.tagline}</p>}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FEATURED */}
      <section className="bg-secondary/50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex items-end justify-between gap-8">
            <div>
              <span className="eyebrow text-cognac">Nos coups de cœur</span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Modèles en vedette</h2>
            </div>
          </div>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* UNIQUES / FRIPERIE */}
      {uniques.length > 0 && (
        <section className="mx-auto max-w-7xl px-6 py-24">
          <div className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <span className="eyebrow text-brass">Arrivages friperie</span>
              <h2 className="mt-3 font-serif text-4xl md:text-5xl">Pièces uniques disponibles</h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                Si votre pointure est disponible, ne tardez pas : ces modèles peuvent partir rapidement.
              </p>
            </div>
            <Link to="/friperie" className="inline-flex items-center gap-2 text-sm font-medium border-b border-ebony pb-1 self-start md:self-end">
              Voir toute la friperie <ArrowRight className="size-4" />
            </Link>
          </div>
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {uniques.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}

      {/* LOCATION */}
      <section className="bg-ebony text-ivory">
        <div className="mx-auto max-w-7xl px-6 py-24 grid gap-12 md:grid-cols-2 items-center">
          <div>
            <span className="eyebrow text-brass">Nous trouver</span>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">
              Une boutique au cœur de Porto-Novo
            </h2>
            <p className="mt-6 text-lg text-ivory/80 leading-relaxed max-w-md">
              {SHOP_ADDRESS}
            </p>
            <div className="mt-8 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="size-5 text-brass shrink-0 mt-0.5" />
                <div>
                  <p className="eyebrow text-ivory/60 mb-1">Adresse</p>
                  <p>Porto-Novo, Bénin</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="size-5 text-brass shrink-0 mt-0.5" />
                <div>
                  <p className="eyebrow text-ivory/60 mb-1">WhatsApp</p>
                  <p>{WHATSAPP_DISPLAY}</p>
                </div>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Porto-Novo+Benin"
                target="_blank"
                rel="noreferrer"
                className="btn-outline text-ivory"
              >
                Itinéraire Google Maps
              </a>
              <a
                href={whatsappUrl("Bonjour Olaewe Brand, je souhaite passer en boutique.")}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                Nous contacter
              </a>
            </div>
          </div>
          <div className="aspect-square bg-secondary/10 overflow-hidden">
            <iframe
              title="Carte de Porto-Novo"
              className="h-full w-full grayscale"
              src="https://www.google.com/maps?q=Porto-Novo+Benin&output=embed"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function categoryImage(slug: string): string {
  const map: Record<string, string> = {
    sandales: "/images/sandale-cognac.jpg",
    mocassins: "/images/mocassin-noir.jpg",
    souliers: "/images/oxford-cognac.jpg",
    friperie: "/images/friperie-bordeaux.jpg",
  };
  return map[slug] || "/images/sandale-cognac.jpg";
}
