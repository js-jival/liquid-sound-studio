import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { useCart } from "@/lib/cart";
import { PageHeader } from "@/components/site/PageHeader";
import { LiquidButton, liquidClass } from "@/components/site/LiquidButton";
import { Summary } from "@/components/site/Summary";

export const Route = createFileRoute("/checkout")({
  head: () => ({
    meta: [
      { title: "Checkout | Aura Audio" },
      { name: "description", content: "Securely complete your Aura order." },
      { property: "og:title", content: "Checkout | Aura Audio" },
      { property: "og:description", content: "Complete your order." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Checkout,
});

const input = "glass w-full rounded-2xl px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring";

function Checkout() {
  const { items, subtotal, clear } = useCart();
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent) => { e.preventDefault(); clear(); setDone(true); };
  if (done) return (
    <div className="mx-auto max-w-lg px-6 pt-40 text-center">
      <div className="glass rounded-3xl p-12">
        <CheckCircle2 className="mx-auto h-16 w-16 text-primary" />
        <h1 className="mt-6 text-4xl font-bold">Order placed!</h1>
        <p className="mt-3 text-muted-foreground">Thanks for your order. This is a demo store, so no payment was taken.</p>
        <Link to="/shop" className={`${liquidClass()} mt-8`}>Keep shopping</Link>
      </div>
    </div>
  );
  return (
    <>
      <PageHeader eyebrow="Checkout" title="Almost yours" />
      <div className="mx-auto max-w-6xl px-6">
        {items.length === 0 ? (
          <div className="glass rounded-3xl p-16 text-center"><p className="text-muted-foreground">Nothing to check out yet.</p><Link to="/shop" className={`${liquidClass()} mt-6`}>Shop now</Link></div>
        ) : (
          <form onSubmit={submit} className="grid gap-8 lg:grid-cols-3">
            <div className="space-y-6 lg:col-span-2">
              <fieldset className="glass space-y-3 rounded-3xl p-6">
                <legend className="px-2 font-semibold">Contact</legend>
                <input required type="email" placeholder="Email" className={input} />
              </fieldset>
              <fieldset className="glass grid gap-3 rounded-3xl p-6 sm:grid-cols-2">
                <legend className="px-2 font-semibold">Shipping</legend>
                <input required placeholder="First name" className={input} />
                <input required placeholder="Last name" className={input} />
                <input required placeholder="Address" className={`${input} sm:col-span-2`} />
                <input required placeholder="City" className={input} />
                <input required placeholder="Postal code" className={input} />
              </fieldset>
              <fieldset className="glass grid gap-3 rounded-3xl p-6 sm:grid-cols-2">
                <legend className="px-2 font-semibold">Payment</legend>
                <input required placeholder="Card number" inputMode="numeric" className={`${input} sm:col-span-2`} />
                <input required placeholder="MM / YY" className={input} />
                <input required placeholder="CVC" className={input} />
              </fieldset>
            </div>
            <Summary subtotal={subtotal}>
              <LiquidButton type="submit" className="mt-6 w-full">Place order</LiquidButton>
            </Summary>
          </form>
        )}
      </div>
    </>
  );
}
