// The reorder-call brain, powered by the live Claude model.
//
// Claude plays the ordering agent. It uses real tools to read live inventory
// (check_stock, get_offers), decides the order the way a human agent would —
// confirming the usual lines, offering what's low or on promo, substituting on a
// stockout, and escalating anything it may not decide (bulk pricing) — then ends
// the call by calling submit_call with the structured result.
//
// Because there is no live shopkeeper in this demo, Claude also voices the
// store's side of the transcript, steered by a short disposition hint so the run
// stays coherent and matches the store's profile. Swap that for a second model
// (or a real phone leg) and nothing downstream changes: the result still flows
// through finalizeOutcome(), which prices and commits it exactly like the
// simulator's output.

import Anthropic from "@anthropic-ai/sdk";
import type { Exception, Store, Turn, TurnSpeaker } from "../types";
import { finalizeOutcome, type OrderSpec } from "./outcome";
import { checkStock, getOffersForStore } from "./tools";
import { getSku } from "../data";

const MODEL = process.env.STOCKLOOP_MODEL ?? "claude-opus-5-5";
const MAX_ITERATIONS = 8;

const DISPOSITION: Record<Store["behavior"], string> = {
  straightforward: "In a hurry but agreeable: happy to reorder the usual and to accept one sensible promo add.",
  stockout_substitute: "Fine with a reasonable substitute if a usual item is out of stock.",
  bulk_price_request: "Will ask for your best price on a full pallet of the detergent before ending the call.",
  trims_order: "Wants to cut back a little this week and will decline extra promo items.",
};

export function claudeAvailable(): boolean {
  return Boolean(process.env.ANTHROPIC_API_KEY);
}

const tools = [
  {
    name: "check_stock",
    description: "Check live on-hand stock for one SKU before confirming it. Always call this before promising any line.",
    strict: true,
    input_schema: {
      type: "object" as const,
      properties: { sku_id: { type: "string", description: "The SKU id, e.g. soap-a" } },
      required: ["sku_id"],
      additionalProperties: false,
    },
  },
  {
    name: "get_offers",
    description: "List promo or aging SKUs worth offering this store that it does not already order.",
    strict: true,
    input_schema: {
      type: "object" as const,
      properties: {},
      required: [],
      additionalProperties: false,
    },
  },
  {
    name: "submit_call",
    description: "End the call. Submit the full two-sided transcript, the captured order, and any exceptions routed to a human rep.",
    strict: true,
    input_schema: {
      type: "object" as const,
      properties: {
        transcript: {
          type: "array",
          description: "The call, turn by turn, both sides.",
          items: {
            type: "object",
            properties: {
              speaker: { type: "string", enum: ["agent", "store"] },
              text: { type: "string" },
            },
            required: ["speaker", "text"],
            additionalProperties: false,
          },
        },
        order: {
          type: "array",
          description: "Confirmed order lines. Use catalog SKU ids.",
          items: {
            type: "object",
            properties: {
              sku_id: { type: "string" },
              qty: { type: "integer" },
              note: { type: "string", description: "Optional, e.g. 'Promo add' or a substitution note." },
            },
            required: ["sku_id", "qty"],
            additionalProperties: false,
          },
        },
        exceptions: {
          type: "array",
          description: "Anything a human rep must handle.",
          items: {
            type: "object",
            properties: {
              type: { type: "string", enum: ["out_of_stock", "price_request", "substitution"] },
              detail: { type: "string" },
              next_step: { type: "string" },
            },
            required: ["type", "detail", "next_step"],
            additionalProperties: false,
          },
        },
        summary: { type: "string", description: "One short line summarising the call." },
      },
      required: ["transcript", "order", "exceptions", "summary"],
      additionalProperties: false,
    },
  },
];

function systemPrompt(): string {
  return [
    "You are StockLoop, the reorder voice agent for Sharma Distributors, a goods distributor.",
    "You call a retail store to take their reorder. Keep it short, warm, and to the point.",
    "",
    "Rules:",
    "- Call check_stock for every usual line before you confirm it. Never promise stock you have not verified.",
    "- If a usual item is out of stock, offer a sensible substitute (check its stock too) and record a 'substitution' exception.",
    "- Call get_offers once and make at most one offer of a promo or aging item, unless the shopkeeper is clearly trimming back.",
    "- You may NOT quote bulk, pallet, or negotiated pricing. If asked, say a rep will call back, and record a 'price_request' exception.",
    "- Price nothing yourself; just record SKU ids and quantities.",
    "- Greet in the store's language, then you may continue in English.",
    "- You are also voicing the shopkeeper's replies for this demo: play them per the disposition hint, realistically.",
    "- End by calling submit_call with the full transcript, the order, and any exceptions. Do not stop before calling it.",
  ].join("\n");
}

function userPrompt(store: Store): string {
  const lines = store.usualOrder.map((l) => {
    const sku = getSku(l.skuId);
    return `  - ${l.skuId} (${sku?.name ?? l.skuId}): usually ${l.qty} ${sku?.unit ?? "unit"}s`;
  });
  return [
    `Place a reorder call to this store:`,
    `Store: ${store.name} (${store.owner}), ${store.area}`,
    `Language: ${store.language}`,
    `Reorder cycle: ${store.cycle}`,
    `Usual order:`,
    ...lines,
    `Shopkeeper disposition for this call: ${DISPOSITION[store.behavior]}`,
  ].join("\n");
}

export async function runReorderCallWithClaude(store: Store) {
  const client = new Anthropic();
  const toolsUsed = new Set<string>();

  const messages: Anthropic.MessageParam[] = [{ role: "user", content: userPrompt(store) }];

  for (let i = 0; i < MAX_ITERATIONS; i++) {
    const response = await client.messages.create({
      model: MODEL,
      max_tokens: 8000,
      output_config: { effort: "low" },
      system: systemPrompt(),
      tools,
      messages,
    });

    if (response.stop_reason === "refusal") {
      throw new Error("The model declined to run this call.");
    }

    const toolUseBlocks = response.content.filter(
      (b): b is Anthropic.ToolUseBlock => b.type === "tool_use",
    );

    // Did the agent finish the call?
    const submit = toolUseBlocks.find((b) => b.name === "submit_call");
    if (submit) {
      toolsUsed.add("submit_call");
      return finalizeFromSubmit(store, submit.input, toolsUsed);
    }

    if (toolUseBlocks.length === 0) {
      // No tools and no submit — nothing more we can do with this turn.
      throw new Error("The agent ended the call without submitting a result.");
    }

    messages.push({ role: "assistant", content: response.content });

    const toolResults: Anthropic.ToolResultBlockParam[] = [];
    for (const block of toolUseBlocks) {
      toolResults.push({
        type: "tool_result",
        tool_use_id: block.id,
        content: runTool(block.name, block.input, store, toolsUsed),
      });
    }
    messages.push({ role: "user", content: toolResults });
  }

  throw new Error("The agent did not finish the call in time.");
}

function runTool(name: string, input: unknown, store: Store, toolsUsed: Set<string>): string {
  const args = (input ?? {}) as Record<string, unknown>;
  if (name === "check_stock") {
    toolsUsed.add("check_stock");
    const skuId = typeof args.sku_id === "string" ? args.sku_id : "";
    const result = checkStock(skuId);
    return JSON.stringify(result ?? { error: `Unknown SKU: ${skuId}` });
  }
  if (name === "get_offers") {
    toolsUsed.add("get_offers");
    const offers = getOffersForStore(store).map((s) => ({
      sku_id: s.id,
      name: s.name,
      unit: s.unit,
      tags: s.tags,
    }));
    return JSON.stringify({ offers });
  }
  return JSON.stringify({ error: `Unknown tool: ${name}` });
}

// Validate the model's submit_call input defensively, then hand it to the shared
// assembler (which prices from the catalog and commits stock).
function finalizeFromSubmit(store: Store, input: unknown, toolsUsed: Set<string>) {
  const data = (input ?? {}) as Record<string, unknown>;

  const transcript: Turn[] = Array.isArray(data.transcript)
    ? (data.transcript as unknown[]).flatMap((t) => {
        const turn = (t ?? {}) as Record<string, unknown>;
        const speaker = turn.speaker;
        const text = turn.text;
        if ((speaker === "agent" || speaker === "store") && typeof text === "string") {
          return [{ speaker: speaker as TurnSpeaker, text }];
        }
        return [];
      })
    : [];

  const orderSpecs: OrderSpec[] = Array.isArray(data.order)
    ? (data.order as unknown[]).flatMap((o) => {
        const line = (o ?? {}) as Record<string, unknown>;
        const skuId = line.sku_id;
        const qty = line.qty;
        if (typeof skuId === "string" && typeof qty === "number" && qty > 0) {
          return [{ skuId, qty: Math.round(qty), note: typeof line.note === "string" ? line.note : undefined }];
        }
        return [];
      })
    : [];

  const exceptions: Exception[] = Array.isArray(data.exceptions)
    ? (data.exceptions as unknown[]).flatMap((e) => {
        const ex = (e ?? {}) as Record<string, unknown>;
        const type = ex.type;
        if (type === "out_of_stock" || type === "price_request" || type === "substitution") {
          return [
            {
              type,
              detail: typeof ex.detail === "string" ? ex.detail : "",
              routedTo: "Sales rep",
              nextStep: typeof ex.next_step === "string" ? ex.next_step : "Follow up with the store.",
            },
          ];
        }
        return [];
      })
    : [];

  toolsUsed.add("commitOrder");

  return finalizeOutcome(store, {
    transcript,
    orderSpecs,
    exceptions,
    toolsUsed: [...toolsUsed],
    engine: "claude",
  });
}
