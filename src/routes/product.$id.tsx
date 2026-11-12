import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import { useState } from "react";
import { Minus, Plus, Star, Truck, ShieldCheck, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { formatPrice, getProduct, products } from "@/lib/products";
import { useCart } from "@/lib/cart";
import { LiquidButton } from "@/components/site/LiquidButton";
import { ProductCard } from "@/components/site/ProductCard";

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = getProduct(params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.product.name} — ${loaderData.product.tagline} | Aura Audio` },
          { name: "description", content: loaderData.product.description },
          { property: "og:title", content: `${loaderData.product.name} | Aura Audio` },
          { property: "og:description", content: loaderData.product.description },
          { property: "og:type", content: "product" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Product unavailable | Aura Audio" }, { name: "robots", content: "noindex" }],
  }),
  notFoundComponent: () => (
    <div className="px-6 pt-40 text-center"><h1 className="text-4xl font-bold">Product not found</h1><Link to="/shop" className="mt-4 inline-block text-primary">Back to shop</Link></div>
  ),
  component: ProductPage,
});

function ProductPage() {
  const { product: p } = Route.useLoaderData();
  const { add } = useCart();
  const [color, setColor] = useState(p.colors[0]);
  const [qty, setQty] = useState(1);
  return (
    <div className="mx-auto max-w-6xl px-6 pt-32">
      <div className="grid gap-12 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass relative overflow-hidden rounded-[2rem] p-4">
          <div className="liquid-blob left-10 top-10 h-60 w-60 bg-primary" />
          <img src={p.image} alt={p.name} width={1024} height={1024} className="relative aspect-square w-full rounded-3xl object-cover" />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col">
          <p className="text-sm uppercase tracking-[0.3em] text-primary">{p.category}</p>
          <h1 className="mt-3 text-5xl font-bold">{p.name}</h1>
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground"><Star className="h-4 w-4 fill-primary text-primary" /> {p.rating} · 1,2k reviews</div>
          <p className="mt-6 font-display text-3xl">{formatPrice(p.price)}</p>
          <p className="mt-4 text-muted-foreground">{p.description}</p>
          <p className="mt-8 text-sm font-semibold">Colour: <span className="text-muted-foreground">{color}</span></p>
          <div className="mt-3 flex gap-2">
            {p.colors.map((c) => (
              <button key={c} onClick={() => setColor(c)} className={`rounded-full px-5 py-2 text-sm transition-all ${color === c ? "bg-gradient-primary text-primary-foreground" : "glass"}`}>{c}</button>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <div className="glass flex items-center rounded-full">
              <button aria-label="Decrease" onClick={() => setQty(Math.max(1, qty - 1))} className="p-3"><Minus className="h-4 w-4" /></button>
              <span className="w-8 text-center">{qty}</span>
              <button aria-label="Increase" onClick={() => setQty(qty + 1)} className="p-3"><Plus className="h-4 w-4" /></button>
            </div>
            <LiquidButton className="flex-1" onClick={() => { add(p.id, color, qty); toast.success(`${p.name} added to cart`); }}>Add to cart</LiquidButton>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3 text-center text-xs text-muted-foreground">
            {[[Truck, "Free shipping"], [RotateCcw, "30-night trial"], [ShieldCheck, "2-year warranty"]].map(([I, t]) => {
              const Icon = I as typeof Truck;
              return <div key={t as string} className="glass rounded-2xl p-3"><Icon className="mx-auto mb-1 h-5 w-5 text-primary" />{t as string}</div>;
            })}
          </div>
          <div className="glass mt-8 rounded-3xl p-6">
            <h2 className="text-lg font-semibold">Specifications</h2>
            <dl className="mt-3 divide-y divide-border text-sm">
              {p.specs.map(([k, v]) => <div key={k} className="flex justify-between py-2"><dt className="text-muted-foreground">{k}</dt><dd>{v}</dd></div>)}
            </dl>
          </div>
        </motion.div>
      </div>
      <h2 className="mt-24 text-3xl font-bold">You may also like</h2>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.filter((x) => x.id !== p.id).slice(0, 3).map((x, i) => <ProductCard key={x.id} p={x} i={i} />)}
      </div>
    </div>
  );
}
