import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct } from "./products";

export type CartItem = { id: string; color: string; qty: number };
type Ctx = {
  items: CartItem[]; count: number; subtotal: number;
  add: (id: string, color: string, qty?: number) => void;
  update: (id: string, color: string, qty: number) => void;
  remove: (id: string, color: string) => void; clear: () => void;
};
const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => {
    try { const s = localStorage.getItem("aura-cart"); if (s) setItems(JSON.parse(s)); } catch {}
  }, []);
  const save = (next: CartItem[]) => { setItems(next); localStorage.setItem("aura-cart", JSON.stringify(next)); };
  const add = (id: string, color: string, qty = 1) => {
    const ex = items.find((i) => i.id === id && i.color === color);
    save(ex ? items.map((i) => (i === ex ? { ...i, qty: i.qty + qty } : i)) : [...items, { id, color, qty }]);
  };
  const update = (id: string, color: string, qty: number) =>
    save(qty <= 0 ? items.filter((i) => !(i.id === id && i.color === color)) : items.map((i) => (i.id === id && i.color === color ? { ...i, qty } : i)));
  const remove = (id: string, color: string) => update(id, color, 0);
  const clear = () => save([]);
  const count = items.reduce((a, i) => a + i.qty, 0);
  const subtotal = items.reduce((a, i) => a + (getProduct(i.id)?.price ?? 0) * i.qty, 0);
  return <CartContext.Provider value={{ items, count, subtotal, add, update, remove, clear }}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be inside CartProvider");
  return c;
}
