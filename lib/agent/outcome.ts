// Shared outcome assembly for both engines (simulator and Claude).
//
// Whatever decides the order — a deterministic script or the live model — hands
// its decisions here. This module is the single authority on pricing (from the
// catalog, never the model) and on committing stock, so the two engines can
// never drift in how an order is priced or how inventory is decremented.

import { callLog } from "../data";
import type { CallEngine, CallOutcome, Exception, OrderLine, Store, Turn } from "../types";
import { buildLine, commitOrder } from "./tools";

export interface OrderSpec {
  skuId: string;
  qty: number;
  note?: string;
}

export interface OutcomeInput {
  transcript: Turn[];
  orderSpecs: OrderSpec[];
  exceptions: Exception[];
  toolsUsed: string[];
  engine: CallEngine;
}

export function finalizeOutcome(store: Store, input: OutcomeInput): CallOutcome {
  // Price every line from the catalog; drop anything that isn't a real SKU.
  const order: OrderLine[] = [];
  for (const spec of input.orderSpecs) {
    const line = buildLine(spec.skuId, spec.qty, spec.note);
    if (line) order.push(line);
  }

  commitOrder(order);

  const orderTotal = order.reduce((sum, l) => sum + l.lineTotal, 0);
  const needsHuman = input.exceptions.some(
    (e) => e.type === "price_request" || e.type === "out_of_stock",
  );
  const status: CallOutcome["status"] = needsHuman ? "needs_review" : "synced";

  const outcome: CallOutcome = {
    id: `call_${store.id}_${Date.now()}`,
    storeId: store.id,
    storeName: store.name,
    language: store.language,
    startedAt: new Date().toISOString(),
    transcript: input.transcript,
    order,
    orderTotal,
    exceptions: input.exceptions,
    status,
    handledByAgent: !needsHuman,
    toolsUsed: input.toolsUsed,
    engine: input.engine,
    summary: buildSummary(order.length, input.exceptions, status),
  };

  callLog.unshift(outcome);
  return outcome;
}

function buildSummary(lineCount: number, exceptions: Exception[], status: CallOutcome["status"]): string {
  const base = `${lineCount} line${lineCount === 1 ? "" : "s"} captured`;
  if (exceptions.length === 0) return `${base}, synced automatically.`;
  const flags = exceptions.map((e) => e.type.replace(/_/g, " ")).join(", ");
  return `${base}, ${status === "needs_review" ? "needs a rep" : "flagged"} (${flags}).`;
}
