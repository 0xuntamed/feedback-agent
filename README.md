# StockLoop

**An AI voice agent that runs a distributor's reorder phone line, against live stock.**

> Don't digitize the store. Digitize the call.

Small retail stores don't install ordering apps. They reorder by phone. When nobody calls, the order goes to whichever supplier reached the store first. When a rep promises stock that sold an hour ago, the order dies at delivery. StockLoop puts an agent on that phone line. It calls each store on its cycle, in the store's language. It confirms the usual order against live inventory, offers what is low or on promo, swaps in a substitute when something is out, and hands anything that needs judgment to a human rep.

This repo is the V1: a landing page and a working sales-desk console where you can run reorder calls against a mock catalog. The calls are driven by Claude or by a deterministic simulator.

---

## What a call looks like

```
Agent   Vanakkam! Sharma Distributors here. Same as last week:
        12 boxes of Masala Tea 500g and 4 bags of Premium Rice?
Store   Yes, same as always.
          ↳ check_stock(tea-d) → 0 in stock
          ↳ check_stock(rice-c) → 8 in stock
Agent   The 500g tea is out until next week. I have the 1kg box
        in stock. Send 12 of those instead?
Store   Okay, send the 1kg.
          ↳ get_offers(store) → Brand B Cooking Oil (promo)
Agent   Brand B cooking oil is on offer this week. Add two cartons?
Store   Not this week.
          ↳ submit_call → 12 × Masala Tea 1kg, 4 × Premium Rice
            stock committed · substitution flagged for a rep
```

The landing page plays this call. In the console, Lakshmi Stores runs the same scenario.

## What makes it agentic

A phone bot reads a script. This agent reads the inventory, and the inventory shapes the call:

| Inventory state | What the agent does |
| --- | --- |
| A store's usual line is in stock | Confirms it and reserves the stock |
| A usual line is out of stock | Offers a substitute and flags the swap for a rep |
| A SKU is on promo or aging | Offers it to stores that don't already buy it |
| The store asks for something it may not decide, like a bulk price | Doesn't guess. It escalates to a rep |

It never sets a price. Every line is priced from the catalog, and stock is decremented in one place, whichever engine ran the call.

---

## Run it

Requires Node 20.9+.

```bash
npm install
npm run dev
```

Then open:

- **http://localhost:3000**: the landing page
- **http://localhost:3000/console**: the sales-desk console. Pick a store, run its reorder call, and watch the order, the stock and the exception queue update.

No API key is needed. Without one, calls run on the **simulator**: a deterministic script that exercises the same tools and outcome logic.

### Use Claude as the agent

Create `.env.local` in the project root:

```bash
ANTHROPIC_API_KEY=sk-ant-...
# optional, defaults to claude-opus-5-5
# STOCKLOOP_MODEL=claude-opus-5-5
```

Restart `npm run dev`. The console's **Live Claude** engine switches on, and Claude takes the agent's seat. It works the call through three tools:

| Tool | Purpose |
| --- | --- |
| `check_stock` | Live on-hand quantity for a SKU, checked before anything is promised |
| `get_offers` | Promo and aging SKUs worth offering this store |
| `submit_call` | Ends the call with the transcript, order lines and exceptions |

There is no real shopkeeper in the demo, so Claude also plays the store's side, steered by each store's profile. Replace that with a real phone leg or a second model, and nothing downstream changes.

### Demo stores

Four synthetic stores, each built to show a different path:

| Store | Language | What happens |
| --- | --- | --- |
| Gupta General Store | Hindi | Routine reorder, straight through |
| Lakshmi Stores | Tamil | Stockout handled with a substitute |
| City Mart | English | Asks for a bulk price and is handed to a rep |
| Noor Supermarket | Arabic | Trims the usual order |

All state lives in memory and resets when the server restarts.

---

## How it's built

```
app/
  page.tsx               landing page
  console/               sales-desk console (server page + client UI)
  api/call/route.ts      POST { storeId, engine } → run one call
  api/state/route.ts     GET  → stores, stock, call log, metrics
components/
  live-call.tsx          the landing page's animated sample call
lib/
  data.ts                mock catalog, stores, call log
  types.ts               domain types
  agent/
    run.ts               engine switch: claude | simulator | auto
    claude.ts            Claude agent loop and tool definitions
    simulate.ts          deterministic simulator
    tools.ts             the agent's only capabilities: stock, offers, substitutes
    outcome.ts           prices lines from the catalog and commits stock
```

Both engines hand their decisions to `outcome.ts`. Price and stock are therefore never up to the model, and the two engines can't drift.

**Stack:** Next.js 16 (App Router), React 19, Tailwind CSS v4, TypeScript, `@anthropic-ai/sdk`.

### API

```bash
# run Lakshmi Stores' reorder call on the simulator
curl -X POST localhost:3000/api/call \
  -H "content-type: application/json" \
  -d '{"storeId": "lakshmi", "engine": "simulator"}'
```

`engine` is `auto` (Claude when a key is set, otherwise the simulator), `claude`, or `simulator`.

---

## Status

V1 is a demo, not a product. Not built yet:

- **Voice.** Calls are text transcripts. There is no telephony, speech-to-text or text-to-speech.
- **Real inventory.** The catalog is a mock. The next step is a sync from a distributor's sheet or ERP.
- **Persistence.** There is no database, and nothing survives a restart.
- **Scheduling.** Calls are started by hand from the console. There's no reorder-cycle scheduler.

## Docs

- [The Reorder Gap](docs/the-reorder-gap.md): the product thinking behind StockLoop. The problem, the agent's boundaries, risks, and where it goes after reorders.
- [PRODUCT.md](PRODUCT.md): users, positioning and principles.
- [DESIGN.md](DESIGN.md): the landing page's design system.

All stores, products, prices and calls in this repo are synthetic.
