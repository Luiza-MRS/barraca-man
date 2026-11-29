import type { MenuItem } from "./menu";

/**
 * Número que recebe os pedidos: só dígitos, com 55 + DDD (ex.: "5571999998888").
 * Vazio: o WhatsApp abre para o cliente escolher o contato.
 */
export const WHATSAPP_NUMBER = "5571984021012";

export const PAYMENT_METHODS = ["Pix", "Dinheiro", "Cartão"] as const;
export type PaymentMethod = (typeof PAYMENT_METHODS)[number];

export type CartLine = { item: MenuItem; quantity: number };

export function formatPrice(value: number): string {
  return `R$ ${value.toFixed(2).replace(".", ",")}`;
}

export function cartTotal(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.item.price * line.quantity, 0);
}

export function cartCount(lines: CartLine[]): number {
  return lines.reduce((sum, line) => sum + line.quantity, 0);
}

export type OrderDetails = {
  lines: CartLine[];
  customerName: string;
  payment: PaymentMethod;
  notes?: string;
};

export function buildOrderMessage({ lines, customerName, payment, notes }: OrderDetails): string {
  const rows = lines.map(
    (line) =>
      `• ${line.quantity}x ${line.item.orderName} — ${formatPrice(line.item.price * line.quantity)}`,
  );
  const parts = [
    "*Novo pedido — Barraca das Manas*",
    "",
    ...rows,
    "",
    `*Total: ${formatPrice(cartTotal(lines))}*`,
    "",
    `Nome: ${customerName.trim()}`,
    `Pagamento: ${payment}`,
    "Retirada na barraca",
  ];
  const trimmedNotes = notes?.trim();
  if (trimmedNotes) parts.push(`Observações: ${trimmedNotes}`);
  return parts.join("\n");
}

export function buildWhatsAppUrl(message: string, number: string = WHATSAPP_NUMBER): string {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
