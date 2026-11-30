"use client";
import { useEffect, useState } from "react";

// shortcut: cart lives in localStorage (no backend); orders are sent by mailto from the cart page.
export type CartLine = { id: number; qty: number };
const KEY = "buffme-cart";
const EVT = "buffme-cart";

export function readCart(): CartLine[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

export function writeCart(lines: CartLine[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines.filter((l) => l.qty > 0)));
  } catch {}
  window.dispatchEvent(new Event(EVT));
}

export function addToCart(id: number, qty = 1) {
  const lines = readCart();
  const line = lines.find((l) => l.id === id);
  if (line) line.qty += qty;
  else lines.push({ id, qty });
  writeCart(lines);
}

export function useCart() {
  const [lines, setLines] = useState<CartLine[]>([]);
  useEffect(() => {
    const sync = () => setLines(readCart());
    sync();
    window.addEventListener(EVT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(EVT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return lines;
}
