"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import type { CartItem } from "./types";

const STORAGE_KEY = "venezla-cart-v1";
const FREE_SHIPPING_THRESHOLD = 50; // EUR — public promo

interface AddPayload {
  productId: string;
  ref: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  color?: string;
  size?: string;
  qty?: number;
}

type Action =
  | { type: "hydrate"; items: CartItem[] }
  | { type: "add"; payload: AddPayload }
  | { type: "remove"; key: string }
  | { type: "setQty"; key: string; qty: number }
  | { type: "clear" };

function lineKey(p: { productId: string; color?: string; size?: string }): string {
  return `${p.productId}::${p.color ?? ""}::${p.size ?? ""}`;
}

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "hydrate":
      return action.items;
    case "add": {
      const key = lineKey(action.payload);
      const qty = action.payload.qty ?? 1;
      const existing = state.find((i) => i.key === key);
      if (existing) {
        return state.map((i) => (i.key === key ? { ...i, qty: i.qty + qty } : i));
      }
      return [
        ...state,
        {
          key,
          productId: action.payload.productId,
          ref: action.payload.ref,
          name: action.payload.name,
          slug: action.payload.slug,
          price: action.payload.price,
          image: action.payload.image,
          color: action.payload.color,
          size: action.payload.size,
          qty,
        },
      ];
    }
    case "remove":
      return state.filter((i) => i.key !== action.key);
    case "setQty":
      if (action.qty <= 0) return state.filter((i) => i.key !== action.key);
      return state.map((i) => (i.key === action.key ? { ...i, qty: action.qty } : i));
    case "clear":
      return [];
    default:
      return state;
  }
}

interface CartContextValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  freeShippingThreshold: number;
  freeShippingRemaining: number;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  add: (payload: AddPayload) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [isOpen, setIsOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load from localStorage once on mount.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "hydrate", items: JSON.parse(raw) });
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  // Persist on change (after hydration to avoid clobbering).
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* ignore */
    }
  }, [items, hydrated]);

  // Lock scroll when the drawer is open.
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((n, i) => n + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
    const remaining = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
    return {
      items,
      count,
      subtotal,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      freeShippingRemaining: remaining,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      add: (payload) => {
        dispatch({ type: "add", payload });
        setIsOpen(true);
      },
      remove: (key) => dispatch({ type: "remove", key }),
      setQty: (key, qty) => dispatch({ type: "setQty", key, qty }),
      clear: () => dispatch({ type: "clear" }),
    };
  }, [items, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>");
  return ctx;
}
