import { createFileRoute } from "@tanstack/react-router";
import type { FormEvent } from "react";
import { toast } from "sonner";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { LiquidButton } from "@/components/site/LiquidButton";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Aura Audio — Support & Sales" },
      { name: "description", content: "Get in touch with the Aura team for orders, support or partnerships." },
      { property: "og:title", content: "Contact Aura Audio" },
      { property: "og:description", content: "Get in touch with the Aura team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

const input = "glass w-full rounded-2xl px-4 py-3 text-sm outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-ring";

function Contact() {
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); e.currentTarget.reset(); toast.success("Message sent — we'll reply soon."); };
  return (
    <>
      <PageHeader eyebrow="Contact" title="Say hello." sub="Questions about an order or a product? We usually reply within a day." />
      <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-3">
        <div className="space-y-4">
          {[[Mail, "hello@aura-audio.com"], [Phone, "+1 (555) 010-2026"], [MapPin, "Studio 4, Sound Street"]].map(([I, t]) => {
            const Icon = I as typeof Mail;
            return <div key={t as string} className="glass flex items-center gap-4 rounded-3xl p-5"><Icon className="h-5 w-5 text-primary" /><span className="text-sm">{t as string}</span></div>;
          })}
        </div>
        <form onSubmit={submit} className="glass space-y-3 rounded-3xl p-6 md:col-span-2">
          <div className="grid gap-3 sm:grid-cols-2">
            <input required placeholder="Name" className={input} />
            <input required type="email" placeholder="Email" className={input} />
          </div>
          <textarea required rows={6} placeholder="Message" className={input} />
          <LiquidButton type="submit">Send message</LiquidButton>
        </form>
      </div>
    </>
  );
}
