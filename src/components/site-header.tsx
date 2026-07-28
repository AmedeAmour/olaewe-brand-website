import { Link } from "@tanstack/react-router";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/lib/cart";

const nav = [
  { to: "/boutique", label: "Boutique" },
  { to: "/friperie", label: "Friperie" },
  { to: "/a-propos", label: "À propos" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <button
          className="md:hidden -ml-2 p-2"
          onClick={() => setOpen((o) => !o)}
          aria-label="Menu"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>

        <Link to="/" className="font-serif text-xl font-semibold tracking-tight md:text-2xl">
          Sandales<span className="italic text-cognac">Class</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {nav.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-xs font-medium uppercase tracking-[0.18em] hover:text-cognac transition-colors"
              activeProps={{ className: "text-cognac" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <Link
          to="/panier"
          className="relative flex items-center gap-2 p-2 hover:text-cognac transition-colors"
          aria-label="Panier"
        >
          <ShoppingBag className="size-5" />
          {count > 0 && (
            <span className="absolute -top-0.5 -right-0.5 flex size-5 items-center justify-center rounded-full bg-cognac text-[10px] font-bold text-cognac-foreground">
              {count}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <nav className="md:hidden border-t border-border bg-background">
          <div className="flex flex-col px-6 py-4">
            {nav.map((n) => (
              <Link
                key={n.to}
                to={n.to}
                onClick={() => setOpen(false)}
                className="py-3 text-sm font-medium uppercase tracking-[0.18em]"
                activeProps={{ className: "text-cognac" }}
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
