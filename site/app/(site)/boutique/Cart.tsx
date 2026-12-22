"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { modes, produits } from "../../../lib/boutique";

type Id = typeof produits[number]["id"];
type Mode = typeof modes[number][0];
type Cart = { items: Partial<Record<Id, number>>; mode: Mode };
type CartState = Cart & {
  count: number;
  change: (id: Id, delta: number) => void;
  choose: (mode: Mode) => void;
};

const key = "lhpurple.panier";
const empty: Cart = { items: {}, mode: modes[0][0] };
const CartContext = createContext<CartState | null>(null);

function restore(): Cart {
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? "null");
    const items: Cart["items"] = {};
    for (const { id, stock } of produits) {
      const quantity = saved?.items?.[id];
      if (stock !== "Épuisé" && Number.isSafeInteger(quantity) && quantity > 0) {
        items[id] = quantity;
      }
    }
    const mode = modes.find(([name]) => name === saved?.mode)?.[0] ?? empty.mode;
    return { items, mode };
  } catch {
    return empty;
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const dirty = useRef(false);
  const { items, mode } = cart ?? empty;
  const count = Object.values(items).reduce((sum, quantity) => sum + quantity, 0);

  useEffect(() => { setCart(restore()); }, []);
  useEffect(() => {
    if (!cart || !dirty.current) return;
    dirty.current = false;
    try {
      localStorage.setItem(key, JSON.stringify(cart));
    } catch {
      // Le panier reste utilisable en mémoire si le navigateur bloque le stockage.
    }
  }, [cart]);

  function change(id: Id, delta: number) {
    dirty.current = true;
    setCart(current => {
      const next = { ...current?.items };
      const quantity = (next[id] ?? 0) + delta;
      if (quantity > 0) next[id] = quantity;
      else delete next[id];
      return { items: next, mode: current?.mode ?? empty.mode };
    });
  }

  function choose(mode: Mode) {
    dirty.current = true;
    setCart(current => ({ items: current?.items ?? {}, mode }));
  }

  return (
    <CartContext.Provider value={{ items, mode, count, change, choose }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const cart = useContext(CartContext);
  if (!cart) throw new Error("Panier indisponible");
  return cart;
}
