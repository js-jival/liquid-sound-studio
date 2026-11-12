import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { Battery, Headphones, Waves, Zap } from "lucide-react";
import hero from "@/assets/hero-headphones.png";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { liquidClass } from "@/components/site/LiquidButton";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aura X1 — Flagship Noise-Cancelling Headphones | Aura Audio" },
      { name: "description", content: "Meet Aura X1: adaptive ANC, beryllium drivers and 60-hour battery. Shop premium audio." },
      { property: "og:title", content: "Aura X1 — Sound, sculpted" },
      { property: "og:description", content: "Adaptive ANC, beryllium drivers and 60-hour battery." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const features = [
  { icon: Waves, title: "Adaptive ANC", text: "Six microphones read the room 50,000 times a second." },
  { icon: Headphones, title: "Beryllium drivers", text: "40mm drivers for detail you didn't know was there." },
  { icon: Battery, title: "60-hour battery", text: "A week of commutes on one charge. 10 min = 8 hours." },
  { icon: Zap, title: "Lossless wireless", text: "Bluetooth 5.4 with hi-res codec support." },
];

function Index() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -25]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.7]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const storyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: sp } = useScroll({ target: storyRef, offset: ["start end", "end start"] });
  const spin = useSpring(useTransform(sp, [0, 1], [-40, 40]), { stiffness: 60, damping: 20 });
  const x = useTransform(sp, [0, 1], ["-20%", "20%"]);

  return (
    <>
      <section ref={heroRef} className="relative flex min-h-[110vh] items-center overflow-hidden px-6 pt-28">
        <div className="liquid-blob left-[10%] top-[20%] h-[28rem] w-[28rem] bg-primary" />
        <div className="liquid-blob right-[5%] top-[35%] h-96 w-96 bg-accent [animation-delay:-8s]" />
        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 md:grid-cols-2">
          <motion.div style={{ y: textY, opacity }}>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass inline-block rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.25em] text-primary">New · Aura X1</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.8 }} className="mt-6 text-6xl font-extrabold leading-[0.95] md:text-8xl">
              Sound,<br /><span className="text-gradient">sculpted.</span>
            </motion.h1>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-6 max-w-md text-lg text-muted-foreground">
              Our flagship headphones. Adaptive silence, beryllium clarity, and sixty hours of everything you love.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }} className="mt-8 flex flex-wrap gap-3">
              <Link to="/product/$id" params={{ id: "aura-x1" }} className={liquidClass()}>Buy now — $349</Link>
              <Link to="/shop" className={liquidClass("glass")}>Explore all</Link>
            </motion.div>
          </motion.div>
          <motion.div style={{ rotate, scale, y }} className="relative">
            <div className="absolute inset-[15%] rounded-full bg-gradient-primary opacity-30 blur-3xl" />
            <motion.img initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1 }}
              src={hero} alt="Aura X1 headphones" width={1024} height={1024} className="animate-float relative w-full drop-shadow-2xl" />
          </motion.div>
        </div>
      </section>

      <div className="glass overflow-hidden border-x-0 py-5">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap font-display text-2xl text-muted-foreground">
          {Array.from({ length: 2 }).flatMap((_, k) => ["60H BATTERY", "✦", "ADAPTIVE ANC", "✦", "BERYLLIUM DRIVERS", "✦", "SPATIAL AUDIO", "✦", "HI-RES WIRELESS", "✦"].map((t, i) => <span key={`${k}-${i}`}>{t}</span>))}
        </div>
      </div>

      <section className="mx-auto max-w-6xl px-6 py-32">
        <h2 className="max-w-2xl text-4xl font-bold md:text-6xl">Engineered for the <span className="text-gradient">quiet</span> between notes.</h2>
        <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => (
            <motion.div key={f.title} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glass rounded-3xl p-6">
              <div className="grid h-12 w-12 place-items-center rounded-2xl bg-gradient-primary text-primary-foreground"><f.icon className="h-6 w-6" /></div>
              <h3 className="mt-6 text-xl font-semibold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section ref={storyRef} className="relative overflow-hidden py-32">
        <motion.p style={{ x }} className="pointer-events-none absolute top-1/2 -translate-y-1/2 whitespace-nowrap font-display text-[18vw] font-extrabold text-glass">AURA X1 AURA X1</motion.p>
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
          <motion.img style={{ rotate: spin }} src={hero} alt="" loading="lazy" width={1024} height={1024} className="mx-auto w-4/5" />
          <div className="glass rounded-3xl p-10">
            <p className="text-sm uppercase tracking-[0.3em] text-primary">Crafted</p>
            <h2 className="mt-3 text-4xl font-bold">Brushed metal. Memory foam. Zero compromise.</h2>
            <p className="mt-4 text-muted-foreground">Aerospace aluminium yokes, copper-anodised accents and protein-leather cushions that mould to you in minutes.</p>
            <div className="mt-8 grid grid-cols-3 gap-4 text-center">
              {[["254g", "Weight"], ["60h", "Battery"], ["-42dB", "Silence"]].map(([v, l]) => (
                <div key={l}><p className="font-display text-3xl text-gradient">{v}</p><p className="text-xs text-muted-foreground">{l}</p></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="flex items-end justify-between">
          <h2 className="text-4xl font-bold md:text-5xl">The collection</h2>
          <Link to="/shop" className="text-sm text-primary hover:underline">View all →</Link>
        </div>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p, i) => <ProductCard key={p.id} p={p} i={i} />)}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <div className="glass relative overflow-hidden rounded-[2.5rem] p-12 text-center md:p-20">
          <div className="liquid-blob left-1/3 top-0 h-80 w-80 bg-primary" />
          <h2 className="relative text-4xl font-bold md:text-6xl">Hear what you've been missing.</h2>
          <p className="relative mx-auto mt-4 max-w-md text-muted-foreground">Free shipping, 30-night trial and a 2-year warranty on every order.</p>
          <Link to="/product/$id" params={{ id: "aura-x1" }} className={`${liquidClass()} relative mt-8`}>Get Aura X1</Link>
        </div>
      </section>
    </>
  );
}
