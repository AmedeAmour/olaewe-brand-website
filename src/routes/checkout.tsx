import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { formatFCFA } from "@/lib/format";
import { supabase } from "@/integrations/supabase/client";
import { orderConfirmationMessage, whatsappUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Commande — Sandales Class" },
      { name: "description", content: "Finalisez votre commande chez Sandales Class." },
      { property: "og:title", content: "Commande — Sandales Class" },
      { property: "og:description", content: "Renseignez vos coordonnées de livraison." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Checkout,
});

const DELIVERY_ZONES: { key: string; label: string; fee: number }[] = [
  { key: "cotonou", label: "Cotonou", fee: 1000 },
  { key: "calavi", label: "Abomey-Calavi", fee: 2000 },
  { key: "porto-novo", label: "Porto-Novo", fee: 3000 },
  { key: "autre", label: "Autre ville du Bénin", fee: 5000 },
  { key: "boutique", label: "Retrait en boutique (Cotonou)", fee: 0 },
];

const schema = z.object({
  first_name: z.string().trim().min(2, "Prénom requis").max(60),
  last_name: z.string().trim().min(2, "Nom requis").max(60),
  phone: z.string().trim().min(6, "Téléphone requis").max(30),
  whatsapp: z.string().trim().max(30).optional().or(z.literal("")),
  email: z.string().trim().email("Email invalide").max(120).optional().or(z.literal("")),
  city: z.string().trim().min(2, "Ville requise").max(80),
  neighborhood: z.string().trim().max(120).optional().or(z.literal("")),
  address: z.string().trim().max(200).optional().or(z.literal("")),
  instructions: z.string().trim().max(300).optional().or(z.literal("")),
});

function Checkout() {
  const { items, subtotal, clear, hydrated } = useCart();
  const navigate = useNavigate();
  const [zoneKey, setZoneKey] = useState("cotonou");
  const [submitting, setSubmitting] = useState(false);

  const zone = DELIVERY_ZONES.find((z) => z.key === zoneKey)!;
  const total = subtotal + zone.fee;

  const form = useMemo(
    () => ({
      first_name: "",
      last_name: "",
      phone: "",
      whatsapp: "",
      email: "",
      city: zone.key === "boutique" ? "Cotonou" : "",
      neighborhood: "",
      address: "",
      instructions: "",
    }),
    // reset when zone flips to boutique
    [zone.key === "boutique"],
  );

  const [values, setValues] = useState(form);

  if (!hydrated) return <div className="mx-auto max-w-7xl px-6 py-20">Chargement…</div>;
  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-6 py-24 text-center">
        <h1 className="font-serif text-3xl">Votre panier est vide</h1>
        <Link to="/boutique" className="mt-6 inline-block btn-primary">Explorer la boutique</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message ?? "Formulaire invalide");
      return;
    }
    setSubmitting(true);
    try {
      const { data: order, error } = await supabase
        .from("orders")
        .insert({
          customer_first_name: parsed.data.first_name,
          customer_last_name: parsed.data.last_name,
          customer_phone: parsed.data.phone,
          customer_whatsapp: parsed.data.whatsapp || null,
          customer_email: parsed.data.email || null,
          city: parsed.data.city,
          neighborhood: parsed.data.neighborhood || null,
          address: parsed.data.address || null,
          delivery_instructions: parsed.data.instructions || null,
          delivery_method: zone.key === "boutique" ? "pickup" : "delivery",
          delivery_fee_fcfa: zone.fee,
          subtotal_fcfa: subtotal,
          total_fcfa: total,
          payment_method: "cash_on_delivery",
          status: "pending",
        })
        .select()
        .single();

      if (error || !order) throw error ?? new Error("Impossible d'enregistrer la commande");

      const { error: itemsErr } = await supabase.from("order_items").insert(
        items.map((i) => ({
          order_id: order.id,
          product_id: i.productId,
          product_name: i.name,
          size: i.size,
          quantity: i.quantity,
          unit_price_fcfa: i.price,
          line_total_fcfa: i.price * i.quantity,
        })),
      );
      if (itemsErr) throw itemsErr;

      const waMessage = orderConfirmationMessage({
        orderNumber: order.order_number,
        items: items.map((i) => ({ name: i.name, size: i.size, quantity: i.quantity })),
        total,
        customer: `${parsed.data.first_name} ${parsed.data.last_name}`,
        city: parsed.data.city,
      });

      clear();
      toast.success(`Commande ${order.order_number} enregistrée !`);
      // Open WhatsApp with pre-filled confirmation
      window.open(whatsappUrl(waMessage), "_blank");
      navigate({ to: "/", search: {} as never });
    } catch (err: unknown) {
      console.error(err);
      toast.error("Impossible d'enregistrer la commande. Réessayez ou contactez-nous sur WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
      <header className="mb-10">
        <span className="eyebrow text-cognac">Commande</span>
        <h1 className="mt-3 font-serif text-4xl md:text-5xl">Finaliser votre commande</h1>
        <p className="mt-3 text-muted-foreground max-w-xl">
          Renseignez vos coordonnées de livraison. Vous recevrez une confirmation sur WhatsApp.
        </p>
      </header>

      <div className="grid gap-12 lg:grid-cols-[1fr_400px]">
        <form onSubmit={handleSubmit} className="space-y-8">
          <Section title="Vos coordonnées">
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Prénom *" value={values.first_name} onChange={(v) => setValues({ ...values, first_name: v })} />
              <Field label="Nom *" value={values.last_name} onChange={(v) => setValues({ ...values, last_name: v })} />
              <Field label="Téléphone *" value={values.phone} onChange={(v) => setValues({ ...values, phone: v })} type="tel" placeholder="+229 …" />
              <Field label="WhatsApp" value={values.whatsapp} onChange={(v) => setValues({ ...values, whatsapp: v })} type="tel" placeholder="si différent" />
              <Field label="Email" value={values.email} onChange={(v) => setValues({ ...values, email: v })} type="email" className="md:col-span-2" />
            </div>
          </Section>

          <Section title="Mode de livraison">
            <div className="space-y-2">
              {DELIVERY_ZONES.map((z) => (
                <label
                  key={z.key}
                  className={`flex items-center justify-between border p-4 cursor-pointer transition-colors ${
                    zoneKey === z.key ? "border-cognac bg-cognac/5" : "border-border hover:border-ebony"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="zone"
                      checked={zoneKey === z.key}
                      onChange={() => setZoneKey(z.key)}
                      className="accent-cognac"
                    />
                    <span className="text-sm font-medium">{z.label}</span>
                  </span>
                  <span className="text-sm text-muted-foreground">
                    {z.fee === 0 ? "Gratuit" : formatFCFA(z.fee)}
                  </span>
                </label>
              ))}
            </div>
          </Section>

          {zoneKey !== "boutique" && (
            <Section title="Adresse de livraison">
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Ville *" value={values.city} onChange={(v) => setValues({ ...values, city: v })} />
                <Field label="Quartier" value={values.neighborhood} onChange={(v) => setValues({ ...values, neighborhood: v })} />
                <Field label="Adresse / repère" value={values.address} onChange={(v) => setValues({ ...values, address: v })} className="md:col-span-2" />
                <Field
                  label="Instructions"
                  value={values.instructions}
                  onChange={(v) => setValues({ ...values, instructions: v })}
                  className="md:col-span-2"
                />
              </div>
            </Section>
          )}

          <Section title="Paiement">
            <div className="border border-border p-4 text-sm">
              <p className="font-medium">Paiement à la livraison</p>
              <p className="mt-1 text-muted-foreground">
                Vous réglez à la réception. Mobile Money et paiement en ligne seront disponibles prochainement.
              </p>
            </div>
          </Section>

          <button type="submit" disabled={submitting} className="btn-primary w-full disabled:opacity-50">
            <MessageCircle className="size-4" />
            {submitting ? "Enregistrement…" : "Confirmer la commande"}
          </button>
        </form>

        <aside className="bg-secondary/50 p-6 h-fit lg:sticky lg:top-24">
          <h2 className="font-serif text-2xl">Votre commande</h2>
          <ul className="mt-6 space-y-4 text-sm">
            {items.map((i) => (
              <li key={`${i.productId}-${i.size}`} className="flex gap-3">
                <img src={i.image || "/images/placeholder.jpg"} alt="" className="size-16 object-cover bg-secondary" />
                <div className="flex-1">
                  <p className="font-medium leading-tight">{i.name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Pointure {i.size} • ×{i.quantity}
                  </p>
                </div>
                <p className="text-sm">{formatFCFA(i.price * i.quantity)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-t border-border pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span>Sous-total</span>
              <span>{formatFCFA(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Livraison ({zone.label})</span>
              <span>{zone.fee === 0 ? "Gratuit" : formatFCFA(zone.fee)}</span>
            </div>
          </div>
          <div className="mt-4 border-t border-border pt-4 flex justify-between font-serif text-xl">
            <span>Total</span>
            <span className="text-cognac">{formatFCFA(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif text-2xl mb-4">{title}</h2>
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  className = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="eyebrow text-muted-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-1.5 w-full h-11 border border-border bg-background px-3 text-sm focus:outline-none focus:border-cognac"
      />
    </label>
  );
}
