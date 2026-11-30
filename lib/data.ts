// In-memory mock inventory + stores for the V1 scaffold.
//
// This stands in for the distributor's ERP / stock system. It is a module-level
// mutable store: capturing an order decrements live stock, so repeated calls
// show stock falling and stockouts emerging — the same loop a real integration
// would drive. State resets when the dev server restarts (fine for a demo;
// swap this file for a database adapter in production).

import type { Sku, Store, CallOutcome } from "./types";

export const catalog: Sku[] = [
  { id: "soap-a", name: "Brand A Soap", unit: "carton", price: 420, stock: 180, tags: ["fast-mover"] },
  { id: "oil-b", name: "Brand B Cooking Oil", unit: "carton", price: 980, stock: 60, tags: ["promo"] },
  { id: "rice-c", name: "Premium Rice 25kg", unit: "bag", price: 1350, stock: 8, tags: ["aging"] },
  { id: "tea-d", name: "Masala Tea 500g", unit: "box", price: 310, stock: 0, tags: [] },
  { id: "tea-e", name: "Masala Tea 1kg", unit: "box", price: 560, stock: 40, tags: ["fast-mover"] },
  { id: "biscuit-f", name: "Cream Biscuits", unit: "carton", price: 240, stock: 95, tags: [] },
  { id: "detergent-g", name: "Detergent Powder 5kg", unit: "bag", price: 610, stock: 120, tags: ["promo"] },
  { id: "noodles-h", name: "Instant Noodles", unit: "carton", price: 360, stock: 15, tags: ["aging"] },
];

export const stores: Store[] = [
  {
    id: "gupta",
    name: "Gupta General Store",
    owner: "R. Gupta",
    area: "Route 3 · Sadar Bazaar",
    language: "Hindi",
    cycle: "weekly",
    dueToday: true,
    behavior: "straightforward",
    usualOrder: [
      { skuId: "soap-a", qty: 20 },
      { skuId: "oil-b", qty: 10 },
      { skuId: "biscuit-f", qty: 6 },
    ],
  },
  {
    id: "lakshmi",
    name: "Lakshmi Stores",
    owner: "S. Lakshmi",
    area: "Route 1 · Gandhi Market",
    language: "Tamil",
    cycle: "weekly",
    dueToday: true,
    behavior: "stockout_substitute",
    usualOrder: [
      { skuId: "tea-d", qty: 12 },
      { skuId: "rice-c", qty: 4 },
    ],
    substitutes: { "tea-d": "tea-e" },
  },
  {
    id: "citymart",
    name: "City Mart",
    owner: "A. Khan",
    area: "Route 2 · Mall Road",
    language: "English",
    cycle: "biweekly",
    dueToday: true,
    behavior: "bulk_price_request",
    usualOrder: [
      { skuId: "detergent-g", qty: 15 },
      { skuId: "soap-a", qty: 10 },
      { skuId: "noodles-h", qty: 8 },
    ],
  },
  {
    id: "noor",
    name: "Noor Supermarket",
    owner: "F. Noor",
    area: "Route 4 · Station Road",
    language: "Arabic",
    cycle: "weekly",
    dueToday: true,
    behavior: "trims_order",
    usualOrder: [
      { skuId: "biscuit-f", qty: 10 },
      { skuId: "oil-b", qty: 8 },
      { skuId: "soap-a", qty: 12 },
    ],
  },
];

// Captured call outcomes (newest first). Stands in for the orders table.
export const callLog: CallOutcome[] = [];

export function getSku(id: string): Sku | undefined {
  return catalog.find((s) => s.id === id);
}

export function getStore(id: string): Store | undefined {
  return stores.find((s) => s.id === id);
}
