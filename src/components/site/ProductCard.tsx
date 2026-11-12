import { Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ p, i = 0 }: { p: Product; i?: number }) {
  return (
    <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.6 }}>
      <Link to="/product/$id" params={{ id: p.id }} className="glass group block overflow-hidden rounded-3xl p-3 transition-transform duration-500 hover:-translate-y-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl bg-card">
          <img src={p.image} alt={p.name} loading="lazy" width={1024} height={1024} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <span className="glass absolute left-3 top-3 rounded-full px-3 py-1 text-xs">{p.category}</span>
        </div>
        <div className="flex items-end justify-between p-3">
          <div><h3 className="text-lg font-semibold">{p.name}</h3><p className="text-sm text-muted-foreground">{p.tagline}</p></div>
          <p className="font-display text-lg text-primary">{formatPrice(p.price)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
