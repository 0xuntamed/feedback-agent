// Read-model helpers that shape raw domain data into what the console renders.

import { callLog, catalog, getSku, stores } from "./data";
import { claudeAvailable } from "./agent/run";
import type { CallOutcome, Sku, Store } from "./types";

export interface UsualLineView {
  skuId: string;
  name: string;
  qty: number;
  unit: string;
  available: number;
  low: boolean; // stock below what this line needs
  out: boolean; // zero stock
}

export interface StoreView {
  id: string;
  name: string;
  owner: string;
  area: string;
  language: Store["language"];
  cycle: Store["cycle"];
  dueToday: boolean;
  usualOrder: UsualLineView[];
  lastCallId: string | null;
}

export interface ConsoleState {
  stores: StoreView[];
  catalog: Sku[];
  calls: CallOutcome[];
  claudeAvailable: boolean;
  metrics: {
    callsToday: number;
    ordersCaptured: number;
    orderValue: number;
    exceptions: number;
    autoHandledPct: number;
  };
}

function toStoreView(store: Store): StoreView {
  const lastCall = callLog.find((c) => c.storeId === store.id) ?? null;
  return {
    id: store.id,
    name: store.name,
    owner: store.owner,
    area: store.area,
    language: store.language,
    cycle: store.cycle,
    dueToday: store.dueToday,
    usualOrder: store.usualOrder.map((line) => {
      const sku = getSku(line.skuId);
      const available = sku?.stock ?? 0;
      return {
        skuId: line.skuId,
        name: sku?.name ?? line.skuId,
        qty: line.qty,
        unit: sku?.unit ?? "unit",
        available,
        low: available > 0 && available < line.qty,
        out: available <= 0,
      };
    }),
    lastCallId: lastCall?.id ?? null,
  };
}

export function getConsoleState(): ConsoleState {
  const ordersCaptured = callLog.reduce((n, c) => n + c.order.length, 0);
  const orderValue = callLog.reduce((n, c) => n + c.orderTotal, 0);
  const exceptions = callLog.reduce((n, c) => n + c.exceptions.length, 0);
  const autoHandled = callLog.filter((c) => c.handledByAgent).length;

  return {
    stores: stores.map(toStoreView),
    catalog: [...catalog],
    calls: [...callLog],
    claudeAvailable: claudeAvailable(),
    metrics: {
      callsToday: callLog.length,
      ordersCaptured,
      orderValue,
      exceptions,
      autoHandledPct: callLog.length === 0 ? 0 : Math.round((autoHandled / callLog.length) * 100),
    },
  };
}
