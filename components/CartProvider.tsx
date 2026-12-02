"use client";
import { createContext, useContext, useEffect, useState } from "react";
import type { CartItem, Product } from "@/lib/types";
type CartContextType = { items: CartItem[]; add: (p: Product) => void; change: (id: string, q: number) => void; remove: (id: string) => void; clear: () => void; count: number; total: number };
const CartContext = createContext<CartContextType | null>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  useEffect(() => { const saved = localStorage.getItem("permaspark-cart"); if (saved) setItems(JSON.parse(saved)); }, []);
  useEffect(() => { localStorage.setItem("permaspark-cart", JSON.stringify(items)); }, [items]);
  const add = (p: Product) => setItems(old => { const found = old.find(x => x.id === p.id); return found ? old.map(x => x.id === p.id ? {...x, quantity: Math.min(x.quantity + 1, p.stock)} : x) : [...old, {...p, quantity: 1}]; });
  const change = (id: string, q: number) => setItems(old => old.map(x => x.id === id ? {...x, quantity: Math.max(1, Math.min(q, x.stock))} : x));
  const remove = (id: string) => setItems(old => old.filter(x => x.id !== id));
  const clear = () => setItems([]);
  const count = items.reduce((s, x) => s + x.quantity, 0);
  const total = items.reduce((s, x) => s + x.price * x.quantity, 0);
  return <CartContext.Provider value={{items, add, change, remove, clear, count, total}}>{children}</CartContext.Provider>;
}
export function useCart() { const value = useContext(CartContext); if (!value) throw new Error("useCart must be inside CartProvider"); return value; }
