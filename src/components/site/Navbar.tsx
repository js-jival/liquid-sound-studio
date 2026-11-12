import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/lib/cart";

const links = [
  { to: "/", label: "Home" }, { to: "/shop", label: "Shop" },
  { to: "/about", label: "About" }, { to: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 20);
    f(); window.addEventListener("scroll", f); return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <header className={`fixed inset-x-0 top-0 z-50 flex justify-center px-4 transition-all duration-500 ${scrolled ? "pt-3" : "pt-6"}`}>
      <nav className={`glass flex w-full max-w-6xl items-center justify-between rounded-full px-5 transition-all duration-500 ${scrolled ? "py-2" : "py-3"}`}>
        <Link to="/" className="font-display text-xl font-bold tracking-tight">AURA<span className="text-primary">.</span></Link>
        <ul className="hidden gap-1 md:flex">
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to} activeOptions={{ exact: true }} className="rounded-full px-4 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                activeProps={{ className: "bg-glass text-foreground" }}>{l.label}</Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/cart" aria-label="Cart" className="relative grid h-10 w-10 place-items-center rounded-full transition-colors hover:bg-glass">
            <ShoppingBag className="h-5 w-5" />
            {count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gradient-primary px-1 text-[10px] font-bold text-primary-foreground">{count}</span>}
          </Link>
          <button aria-label="Menu" onClick={() => setOpen(!open)} className="grid h-10 w-10 place-items-center rounded-full hover:bg-glass md:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="glass absolute inset-x-4 top-24 rounded-3xl p-4 md:hidden">
          {links.map((l) => (
            <Link key={l.to} to={l.to} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-lg font-display hover:bg-glass">{l.label}</Link>
          ))}
        </div>
      )}
    </header>
  );
}
