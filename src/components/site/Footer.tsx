import { Link } from "@tanstack/react-router";
export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-bold">AURA<span className="text-primary">.</span></p>
          <p className="mt-3 max-w-sm text-muted-foreground">Sound, sculpted. Premium audio engineered for people who listen closely.</p>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Shop</p>
          <Link to="/shop" className="block text-muted-foreground hover:text-foreground">All products</Link>
          <Link to="/cart" className="block text-muted-foreground hover:text-foreground">Cart</Link>
        </div>
        <div className="space-y-2 text-sm">
          <p className="font-semibold">Company</p>
          <Link to="/about" className="block text-muted-foreground hover:text-foreground">About</Link>
          <Link to="/contact" className="block text-muted-foreground hover:text-foreground">Contact</Link>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-muted-foreground">© 2026 Aura Audio. All rights reserved.</p>
    </footer>
  );
}
