import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/a-propos")({
  head: () => ({
    meta: [
      { title: "À propos — Olaewe Brand Porto-Novo" },
      { name: "description", content: "Notre passion pour l'élégance masculine, notre exigence de qualité, notre sélection de chaussures en véritable cuir." },
      { property: "og:title", content: "À propos — Olaewe Brand" },
      { property: "og:description", content: "Olaewe Brand, chaussures homme en cuir à Porto-Novo." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16 md:py-24">
      <span className="eyebrow text-cognac">À propos</span>
      <h1 className="mt-3 font-serif text-5xl md:text-6xl">
        Notre passion pour l'élégance masculine.
      </h1>

      <div className="mt-10 space-y-6 text-lg leading-relaxed text-muted-foreground">
        <p>
          Olaewe Brand est une boutique de chaussures pour homme basée à Porto-Novo, spécialisée
          dans les sandales, mocassins et souliers en véritable cuir.
        </p>
        <p>
          Notre exigence : proposer des modèles élégants, confortables et accessibles, sélectionnés
          avec soin pour l'homme moderne qui aime allier style et qualité au quotidien.
        </p>
        <p>
          Nous croyons que les chaussures sont bien plus qu'un accessoire — elles disent qui vous êtes.
          Chaque paire est choisie pour son cuir authentique, ses finitions soignées et sa capacité à
          durer.
        </p>
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Link to="/boutique" className="btn-primary">
          Voir la collection <ArrowRight className="size-4" />
        </Link>
        <Link to="/contact" className="btn-outline">Nous rendre visite</Link>
      </div>
    </div>
  );
}
