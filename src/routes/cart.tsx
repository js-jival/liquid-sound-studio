import { createFileRoute, Link } from "@tanstack/react-router";
import { Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { formatPrice, getProduct } from "@/lib/products";
import { PageHeader } from "@/components/site/PageHeader";
import { Summary } from "@/components/site/Summary";
import { liquidClass } from "@/components/site/LiquidButton";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Cart | Aura Audio" },
      { name: "description", content: "Review the items in your Aura cart before checkout." },
      { property: "og:title", content: "Your Cart | Aura Audio" },
      { property: "og:description", content: "Review your cart." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Cart,
});

function Cart() {
  const { items, update, remove, subtotal } = useCart();
  return (
    <>
      <PageHeader eyebrow="Cart" title="Your bag" />
      <div className="mx-auto max-w-6xl px-6">
        {items.length === 0 ? (
          <div className="glass rounded-3xl p-16 text-center">
            <p className="text-muted-foreground">Your bag is empty.</p>
            <Link to="/shop" className={`${liquidClass()} mt-6`}>Start shopping</Link>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-4 lg:col-span-2">
              {items.map((it) => {
                const p = getProduct(it.id); if (!p) return null;
                return (
                  <div key={it.id + it.color} className="glass flex items-center gap-4 rounded-3xl p-4">
                    <img src={p.image} alt={p.name} loading="lazy" width={96} height={96} className="h-24 w-24 rounded-2xl object-cover" />
                    <div className="flex-1">
                      <p className="font-semibold">{p.name}</p>
                      <p className="text-sm text-muted-foreground">{it.color}</p>
                      <div className="glass mt-2 inline-flex items-center rounded-full">
                        <button aria-label="Decrease" onClick={() => update(it.id, it.color, it.qty - 1)} className="p-2"><Minus className="h-3 w-3" /></button>
                        <span className="w-6 text-center text-sm">{it.qty}</span>
                        <button aria-label="Increase" onClick={() => update(it.id, it.color, it.qty + 1)} className="p-2"><Plus className="h-3 w-3" /></button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-display">{formatPrice(p.price * it.qty)}</p>
                      <button aria-label="Remove" onClick={() => remove(it.id, it.color)} className="mt-2 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                );
              })}
            </div>
            <Summary subtotal={subtotal}>
              <Link to="/checkout" className={`${liquidClass()} mt-6 w-full`}>Checkout</Link>
            </Summary>
          </div>
        )}
      </div>
    </>
  );
}

