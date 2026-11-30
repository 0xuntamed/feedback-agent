// The reorder-call "brain" (deterministic simulation).
//
// Runs a full reorder call for a store using only the tools in tools.ts: it
// greets, confirms the usual order (checking live stock on every line), handles
// a stockout with a substitute, makes one inventory-driven offer, and escalates
// anything it is not allowed to decide (e.g. bulk pricing). Deterministic, so
// the console demo is reproducible and needs no API key.
//
// The live-model counterpart is runReorderCallWithClaude() in claude.ts; both
// hand their decisions to finalizeOutcome() so pricing and stock stay identical.

import { getSku } from "../data";
import type { Exception, Store, Turn } from "../types";
import { finalizeOutcome, type OrderSpec } from "./outcome";
import { checkStock, getOffersForStore, resolveSubstitute } from "./tools";

const GREETINGS: Record<Store["language"], string> = {
  Hindi: "Namaste! This is the ordering line for Sharma Distributors. Quick reorder check — is now a good time?",
  Tamil: "Vanakkam! This is the ordering line for Sharma Distributors. Quick reorder check — is now a good time?",
  Arabic: "Marhaba! This is the ordering line for Sharma Distributors. Quick reorder check — is now a good time?",
  English: "Hello! This is the ordering line for Sharma Distributors. Quick reorder check — is now a good time?",
};

export function runReorderCall(store: Store) {
  const transcript: Turn[] = [];
  const orderSpecs: OrderSpec[] = [];
  const exceptions: Exception[] = [];
  const toolsUsed = new Set<string>();

  const agent = (text: string) => transcript.push({ speaker: "agent", text });
  const shop = (text: string) => transcript.push({ speaker: "store", text });

  // --- Open ---
  agent(GREETINGS[store.language]);
  shop("Yes, go ahead.");

  // --- Confirm the usual order, line by line, checking live stock first ---
  for (const line of store.usualOrder) {
    toolsUsed.add("checkStock");
    const stock = checkStock(line.skuId);
    if (!stock) continue;

    if (stock.inStock && stock.available >= line.qty) {
      agent(`You usually take ${line.qty} ${stock.unit}s of ${stock.name}. Same again?`);
      shop("Yes, same as usual.");
      orderSpecs.push({ skuId: line.skuId, qty: line.qty });
      continue;
    }

    // Out of stock: try a substitute before giving up.
    const sub = resolveSubstitute(store, line.skuId);
    if (sub) {
      toolsUsed.add("resolveSubstitute");
      agent(
        `${stock.name} is out of stock right now. I can send ${line.qty} ${sub.unit}s of ${sub.name} instead — want me to swap it?`,
      );
      shop("Okay, that works.");
      orderSpecs.push({ skuId: sub.id, qty: line.qty, note: `Substitution for ${stock.name} (out of stock)` });
      exceptions.push({
        type: "substitution",
        detail: `${stock.name} out of stock — swapped to ${sub.name}.`,
        routedTo: "Sales rep",
        nextStep: "Confirm the substitution is acceptable on delivery.",
      });
    } else {
      agent(`${stock.name} is out of stock this week — I'll leave it off and flag it for a rep.`);
      shop("Alright.");
      exceptions.push({
        type: "out_of_stock",
        detail: `${stock.name} out of stock, no substitute available.`,
        routedTo: "Sales rep",
        nextStep: "Offer an alternative or confirm restock date.",
      });
    }
  }

  // --- One inventory-driven offer (promo / aging stock) ---
  const offers = getOffersForStore(store);
  if (offers.length > 0 && store.behavior !== "trims_order") {
    toolsUsed.add("getOffersForStore");
    const offer = offers[0];
    const tag = offer.tags.includes("promo") ? "on offer this week" : "moving fast";
    agent(`One more — ${offer.name} is ${tag}. Shall I add 2 ${offer.unit}s?`);
    shop("Sure, add it.");
    orderSpecs.push({
      skuId: offer.id,
      qty: 2,
      note: offer.tags.includes("promo") ? "Promo add" : "Aging-stock move",
    });
  }

  // --- Behavior-specific branches ---
  if (store.behavior === "trims_order" && orderSpecs.length > 0) {
    const trimmed = orderSpecs[0];
    const sku = getSku(trimmed.skuId);
    const newQty = Math.max(1, trimmed.qty - 4);
    agent("Anything to change?");
    shop(`Actually, make the ${sku?.name ?? "first item"} ${newQty} ${sku?.unit ?? "unit"}s this time, and skip any extras.`);
    trimmed.qty = newQty;
    trimmed.note = "Trimmed by store";
  }

  if (store.behavior === "bulk_price_request") {
    agent("Anything else?");
    shop("Yes — what's your best price on a full pallet of the detergent?");
    agent("Good question — pallet pricing is set by your rep. I'll have them call you back today with the number.");
    exceptions.push({
      type: "price_request",
      detail: "Store asked for best price on a full pallet of Detergent Powder 5kg.",
      routedTo: "Sales rep",
      nextStep: "Call back with pallet pricing today.",
    });
  }

  // --- Close ---
  agent("Great, that's all booked. It'll be on your next delivery. Thank you!");
  shop("Thanks.");
  toolsUsed.add("commitOrder");

  return finalizeOutcome(store, {
    transcript,
    orderSpecs,
    exceptions,
    toolsUsed: [...toolsUsed],
    engine: "simulator",
  });
}
