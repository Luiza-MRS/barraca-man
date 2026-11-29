import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { MENU_ITEMS, type MenuItem } from "@/lib/menu";
import {
  PAYMENT_METHODS,
  buildOrderMessage,
  buildWhatsAppUrl,
  cartCount,
  cartTotal,
  formatPrice,
  type CartLine,
  type PaymentMethod,
} from "@/lib/order";
import { cn } from "@/lib/utils";

type CartContextValue = {
  lines: CartLine[];
  count: number;
  total: number;
  quantityOf: (id: string) => number;
  add: (id: string) => void;
  remove: (id: string) => void;
  clear: (id?: string) => void;
  open: boolean;
  setOpen: (open: boolean) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function useCart(): CartContextValue {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [open, setOpen] = useState(false);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = MENU_ITEMS.flatMap((item) => {
      const quantity = quantities[item.id] ?? 0;
      return quantity > 0 ? [{ item, quantity }] : [];
    });
    const change = (id: string, delta: number) =>
      setQuantities((prev) => {
        const next = Math.max(0, (prev[id] ?? 0) + delta);
        const { [id]: _removed, ...rest } = prev;
        return next > 0 ? { ...rest, [id]: next } : rest;
      });
    return {
      lines,
      count: cartCount(lines),
      total: cartTotal(lines),
      quantityOf: (id) => quantities[id] ?? 0,
      add: (id) => change(id, 1),
      remove: (id) => change(id, -1),
      clear: (id) =>
        setQuantities((prev) => {
          if (!id) return {};
          const { [id]: _removed, ...rest } = prev;
          return rest;
        }),
      open,
      setOpen,
    };
  }, [quantities, open]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function QuantityControl({ item, compact = false }: { item: MenuItem; compact?: boolean }) {
  const { quantityOf, add, remove } = useCart();
  const quantity = quantityOf(item.id);

  if (quantity === 0 && !compact) {
    return (
      <Button
        size="sm"
        className="rounded-full px-4 font-bold"
        onClick={() => add(item.id)}
        aria-label={`Adicionar ${item.orderName}`}
      >
        <Plus className="size-4" /> Adicionar
      </Button>
    );
  }

  return (
    <div className="inline-flex shrink-0 items-center gap-1 rounded-full bg-ink p-1 text-ink-foreground">
      <button
        type="button"
        onClick={() => remove(item.id)}
        aria-label={`Tirar um ${item.orderName}`}
        className="grid size-7 place-items-center rounded-full transition-colors hover:bg-ink-foreground/15"
      >
        <Minus className="size-4" />
      </button>
      <span className="min-w-6 text-center text-sm font-bold tabular-nums" aria-live="polite">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => add(item.id)}
        aria-label={`Adicionar mais um ${item.orderName}`}
        className="grid size-7 place-items-center rounded-full transition-colors hover:bg-ink-foreground/15"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

export function CartSheet() {
  const { lines, total, open, setOpen, clear } = useCart();
  const [customerName, setCustomerName] = useState("");
  const [payment, setPayment] = useState<PaymentMethod>("Pix");
  const [notes, setNotes] = useState("");
  const [nameMissing, setNameMissing] = useState(false);

  const sendOrder = () => {
    if (!customerName.trim()) {
      setNameMissing(true);
      return;
    }
    const message = buildOrderMessage({ lines, customerName, payment, notes });
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent className="flex w-full flex-col gap-0 p-0 sm:max-w-md">
        <SheetHeader className="border-b border-border px-5 py-4 text-left">
          <SheetTitle className="font-display text-3xl font-normal text-primary">Seu pedido</SheetTitle>
          <SheetDescription>Confira os itens e envie pelo WhatsApp.</SheetDescription>
        </SheetHeader>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag className="size-10 text-muted-foreground" />
            <p className="font-semibold">Seu pedido está vazio</p>
            <p className="text-sm text-muted-foreground">Escolha os itens no cardápio para começar.</p>
            <Button variant="outline" className="rounded-full" onClick={() => setOpen(false)}>
              Ver cardápio
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-border">
                {lines.map(({ item, quantity }) => (
                  <li key={item.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                    <div className="min-w-0">
                      <p className="font-semibold leading-tight">{item.orderName}</p>
                      <p className="text-sm text-muted-foreground">
                        {formatPrice(item.price * quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <QuantityControl item={item} compact />
                      <button
                        type="button"
                        onClick={() => clear(item.id)}
                        aria-label={`Remover ${item.orderName}`}
                        className="grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-destructive"
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-5 space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="customer-name">Seu nome</Label>
                  <Input
                    id="customer-name"
                    value={customerName}
                    maxLength={60}
                    autoComplete="name"
                    aria-invalid={nameMissing}
                    onChange={(event) => {
                      setCustomerName(event.target.value);
                      setNameMissing(false);
                    }}
                  />
                  {nameMissing && (
                    <p className="text-sm font-medium text-destructive">Informe seu nome para enviar o pedido.</p>
                  )}
                </div>

                <fieldset className="space-y-1.5">
                  <legend className="text-sm font-medium">Forma de pagamento</legend>
                  <div className="flex flex-wrap gap-2">
                    {PAYMENT_METHODS.map((method) => (
                      <button
                        key={method}
                        type="button"
                        aria-pressed={payment === method}
                        onClick={() => setPayment(method)}
                        className={cn(
                          "rounded-full border px-4 py-1.5 text-sm font-semibold transition-colors",
                          payment === method
                            ? "border-ink bg-ink text-ink-foreground"
                            : "border-border bg-card hover:bg-muted",
                        )}
                      >
                        {method}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <div className="space-y-1.5">
                  <Label htmlFor="order-notes">Observações (opcional)</Label>
                  <Textarea
                    id="order-notes"
                    value={notes}
                    maxLength={300}
                    rows={2}
                    onChange={(event) => setNotes(event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="space-y-3 border-t border-border bg-secondary px-5 py-4">
              <div className="flex items-baseline justify-between">
                <span className="font-semibold">Total</span>
                <span className="text-2xl font-extrabold tabular-nums" data-testid="cart-total">
                  {formatPrice(total)}
                </span>
              </div>
              <p className="text-xs text-muted-foreground">Retirada na barraca. O pagamento é feito na hora.</p>
              <Button
                className="h-12 w-full rounded-full bg-whatsapp text-base font-bold text-whatsapp-foreground hover:bg-whatsapp/90"
                onClick={sendOrder}
              >
                Enviar pedido pelo WhatsApp
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
