import { describe, expect, it } from "vitest";

import { MENU_ITEMS } from "@/lib/menu";
import { buildOrderMessage, buildWhatsAppUrl, cartTotal, type CartLine } from "@/lib/order";

const item = (id: string) => {
  const found = MENU_ITEMS.find((entry) => entry.id === id);
  if (!found) throw new Error(`item ${id} not in menu`);
  return found;
};

const lines: CartLine[] = [
  { item: item("pastel-carne"), quantity: 2 },
  { item: item("coca-1l"), quantity: 1 },
];

describe("pedido", () => {
  it("soma preço x quantidade de cada item", () => {
    // 2 pastéis de carne (R$ 15) + 1 Coca-Cola 1 L (R$ 12)
    expect(cartTotal(lines)).toBe(42);
  });

  it("monta a mensagem com itens, total, nome e pagamento", () => {
    const message = buildOrderMessage({ lines, customerName: " Ana ", payment: "Pix", notes: "sem cebola" });
    expect(message).toContain("2x Pastel de Carne — R$ 30,00");
    expect(message).toContain("1x Coca-Cola 1 L — R$ 12,00");
    expect(message).toContain("Total: R$ 42,00");
    expect(message).toContain("Nome: Ana");
    expect(message).toContain("Pagamento: Pix");
    expect(message).toContain("Observações: sem cebola");
  });

  it("envia a mensagem para o número da barraca", () => {
    const url = buildWhatsAppUrl("Olá, pedido", "+55 (71) 99999-8888");
    expect(url).toBe("https://wa.me/5571999998888?text=Ol%C3%A1%2C%20pedido");
  });
});
