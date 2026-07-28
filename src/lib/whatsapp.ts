export const WHATSAPP_NUMBER = "22901963041 59".replace(/\s/g, "");
export const WHATSAPP_DISPLAY = "+229 01 96 30 41 59";
export const SHOP_NAME = "Sandales Class";
export const SHOP_ADDRESS =
  "Cotonou — Rue pavée de la Pharmacie de l'Étoile, rue après le restaurant Saveurs du Bénin.";

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function productInquiryMessage(opts: {
  name: string;
  size?: string;
  price?: number;
}): string {
  const lines = [
    `Bonjour ${SHOP_NAME}, je suis intéressé par le modèle "${opts.name}".`,
  ];
  if (opts.size) lines.push(`Pointure souhaitée : ${opts.size}.`);
  if (opts.price) lines.push(`Prix affiché : ${new Intl.NumberFormat("fr-FR").format(opts.price)} FCFA.`);
  lines.push("Pourriez-vous confirmer sa disponibilité ?");
  return lines.join("\n");
}

export function checkAvailabilityMessage(name: string): string {
  return `Bonjour ${SHOP_NAME}, pouvez-vous me confirmer la disponibilité du modèle "${name}" ainsi que les pointures encore disponibles ? Merci.`;
}

export function orderConfirmationMessage(opts: {
  orderNumber: string;
  items: { name: string; size: string; quantity: number }[];
  total: number;
  customer: string;
  city: string;
}): string {
  const lines = [
    `Bonjour ${SHOP_NAME}, je viens de passer la commande n°${opts.orderNumber} :`,
    "",
    ...opts.items.map(
      (i) => `• ${i.name} — pointure ${i.size} × ${i.quantity}`
    ),
    "",
    `Total : ${new Intl.NumberFormat("fr-FR").format(opts.total)} FCFA`,
    `Client : ${opts.customer}`,
    `Ville : ${opts.city}`,
    "",
    "Merci de me confirmer la préparation et la livraison.",
  ];
  return lines.join("\n");
}
