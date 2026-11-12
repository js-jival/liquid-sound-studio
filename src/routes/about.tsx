import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Aura Audio — Our Story" },
      { name: "description", content: "Aura builds premium audio for people who listen closely." },
      { property: "og:title", content: "About Aura Audio" },
      { property: "og:description", content: "Our story and craft." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: About,
});

const values = [
  ["Obsessive tuning", "Every driver is measured and paired by hand in our acoustic lab."],
  ["Built to last", "Replaceable cushions and batteries. Designed for a decade, not a season."],
  ["Honest materials", "Metal, foam and fabric — chosen for how they sound and how they age."],
];

function About() {
  return (
    <>
      <PageHeader eyebrow="About" title="We listen closely." sub="Aura started in a small studio with one question: why does great sound have to feel ordinary?" />
      <div className="mx-auto grid max-w-6xl gap-6 px-6 md:grid-cols-3">
        {values.map(([t, d], i) => (
          <motion.div key={t} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-3xl p-8">
            <p className="font-display text-5xl text-gradient">0{i + 1}</p>
            <h2 className="mt-4 text-2xl font-semibold">{t}</h2>
            <p className="mt-2 text-muted-foreground">{d}</p>
          </motion.div>
        ))}
      </div>
    </>
  );
}
