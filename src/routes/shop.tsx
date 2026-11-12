import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop Headphones, Earbuds & Speakers | Aura Audio" },
      { name: "description", content: "Browse the full Aura collection of premium headphones, earbuds and speakers." },
      { property: "og:title", content: "Shop | Aura Audio" },
      { property: "og:description", content: "Browse the full Aura collection." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Shop,
});

const cats = ["All", "Headphones", "Earbuds", "Speakers"];

function Shop() {
  const [cat, setCat] = useState("All");
  const [sort, setSort] = useState("featured");
  let list = products.filter((p) => cat === "All" || p.category === cat);
  if (sort === "low") list = [...list].sort((a, b) => a.price - b.price);
  if (sort === "high") list = [...list].sort((a, b) => b.price - a.price);
  return (
    <>
      <PageHeader eyebrow="Shop" title="The collection" sub="Every Aura product, crafted for listening closely." />
      <div className="mx-auto max-w-6xl px-6">
        <div className="glass mb-10 flex flex-wrap items-center justify-between gap-3 rounded-full p-2">
          <div className="flex flex-wrap gap-1">
            {cats.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`rounded-full px-5 py-2 text-sm transition-colors ${cat === c ? "bg-gradient-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>{c}</button>
            ))}
          </div>
          <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full bg-transparent px-4 py-2 text-sm text-muted-foreground outline-none">
            <option className="bg-card" value="featured">Featured</option>
            <option className="bg-card" value="low">Price: low to high</option>
            <option className="bg-card" value="high">Price: high to low</option>
          </select>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      </div>
    </>
  );
}
