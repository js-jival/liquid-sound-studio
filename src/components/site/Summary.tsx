import type { ReactNode } from "react";
import { formatPrice } from "@/lib/products";

export function Summary({ subtotal, children }: { subtotal: number; children?: ReactNode }) {
  const tax = subtotal * 0.08;
  return (
    <div className="glass h-fit rounded-3xl p-6">
      <h2 className="text-xl font-semibold">Summary</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatPrice(subtotal)}</dd></div>
        <div className="flex justify-between"><dt className="text-muted-foreground">Shipping</dt><dd>Free</dd></div>
        <div className="flex justify-between"><dt className="text-muted-foreground">Est. tax</dt><dd>{formatPrice(tax)}</dd></div>
        <div className="flex justify-between border-t border-border pt-3 text-lg font-semibold"><dt>Total</dt><dd className="text-gradient">{formatPrice(subtotal + tax)}</dd></div>
      </dl>
      {children}
    </div>
  );
}
