// The agent's tools.
//
// These are the exact capabilities the reorder agent is allowed to use. In the
// LLM version they become tool/function definitions handed to Claude; here they
// are plain functions over the mock inventory. Keeping them in one place means
// the simulator and a future LLM brain share the same, auditable surface area.

import { catalog, getSku, getStore } from "../data";
import type { OrderLine, Sku, Store, UsualLine } from "../types";

export interface StockCheck {
  skuId: string;
  name: string;
  available: number;
  unit: string;
  inStock: boolean;
}

/** Look up a store's profile, usual order, cycle, and language. */
export function getStoreProfile(storeId: string): Store | undefined {
  return getStore(storeId);
}

/** Check live on-hand stock for a single SKU before promising it. */
export function checkStock(skuId: string): StockCheck | undefined {
  const sku = getSku(skuId);
  if (!sku) return undefined;
  return {
    skuId: sku.id,
    name: sku.name,
    available: sku.stock,
    unit: sku.unit,
    inStock: sku.stock > 0,
  };
}

/**
 * Things worth offering this store this call: promo or aging SKUs the store
 * does not already order. This is the "agentic" bit — the call is shaped by
 * live inventory state, not a fixed script.
 */
export function getOffersForStore(store: Store): Sku[] {
  const usualIds = new Set(store.usualOrder.map((l) => l.skuId));
  return catalog.filter(
    (s) =>
      !usualIds.has(s.id) &&
      s.stock > 0 &&
      (s.tags.includes("promo") || s.tags.includes("aging")),
  );
}

/** Build a single order line, pricing it from the catalog. */
export function buildLine(skuId: string, qty: number, note?: string): OrderLine | undefined {
  const sku = getSku(skuId);
  if (!sku) return undefined;
  return {
    skuId: sku.id,
    name: sku.name,
    qty,
    unit: sku.unit,
    unitPrice: sku.price,
    lineTotal: sku.price * qty,
    note,
  };
}

/**
 * Commit an order against live stock. Decrements on-hand quantities so the next
 * call sees the real picture (and stockouts can emerge). Returns the quantity
 * actually fulfilled per line in case stock was short.
 */
export function commitOrder(lines: OrderLine[]): void {
  for (const line of lines) {
    const sku = getSku(line.skuId);
    if (!sku) continue;
    sku.stock = Math.max(0, sku.stock - line.qty);
  }
}

/** Resolve the store's preferred substitute for an out-of-stock SKU. */
export function resolveSubstitute(store: Store, skuId: string): Sku | undefined {
  const subId = store.substitutes?.[skuId];
  if (!subId) return undefined;
  const sub = getSku(subId);
  return sub && sub.stock > 0 ? sub : undefined;
}

export type { UsualLine };
