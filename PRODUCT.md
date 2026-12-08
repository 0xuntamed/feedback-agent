# Product

<!-- impeccable:product-schema 1 -->

> Interview substitution: the owner delegated the interview ("all yours"). Facts below come from the
> codebase (README, `lib/`, `/console`) and the conversation. Items marked *(inferred)* are my reading,
> not the owner's words, and are open to correction.

## Platform

web

## Users

- **Primary buyer:** owners and sales heads of FMCG / pharma / auto-parts / building-material
  distributors and wholesalers who sell to hundreds of small retail stores, mostly over the phone.
  Their job: keep every store reordering on time without hiring more phone staff. *(inferred: India,
  GCC and similar general-trade markets first, from the demo data and multilingual scope)*
- **Secondary visitor:** the retailers themselves (kirana / corner-store owners, pharmacists,
  hardware counters) and brand / FMCG company trade-marketing teams who want their distributors'
  reorders to stop leaking. *(inferred from the owner's "companies or retailers or anyone")*

## Product Purpose

StockLoop is an AI voice agent that runs a distributor's reorder phone line. It calls (or answers)
each store, confirms the usual order against live stock, offers what's low or on promo, handles a
stockout with a substitute, and hands anything a human must decide to a sales rep. Success: no store
goes quiet, no order is taken for stock that isn't there, and reps only handle exceptions.

## Positioning

"Don't digitize the store, digitize the call." The store owner keeps ordering the way they already do
(a phone call, in their own language); the distributor gets structured orders checked against live
stock. Competing approaches either ask the shop to adopt an app/portal (eB2B) or transcribe
voicemails after the fact; StockLoop holds the live conversation *and* knows the stock.

## Operating Context

- Order books, handwritten order slips, challans / invoices, WhatsApp, and above all phone calls
  between a distributor's order desk and store counters.
- Distributor runs an ERP / stock system; the agent reads live stock and writes the order.
- Calls happen in the store's language: Hindi, Tamil, English, Arabic in the demo.
- Busy counters, interrupted calls, credit limits, cartons/cases as the unit of order.

## Capabilities and Constraints

- Shipped V1 (`/console`): a mock distributor ("Sharma Distributors") with four stores; each call
  confirms usual order, upsells low/promo stock, substitutes stockouts, escalates exceptions.
  Runs on a deterministic simulator or a live Claude agent (API key).
- Tools the agent uses: look up store, check stock, place order, flag for rep.
- Not built: real telephony, ERP connectors, pricing, accounts.

## Brand Commitments

- Name: StockLoop. Headline idea from the pitch: "The Reorder Gap".
- Contact: hello@stockloop.ai (placeholder mailbox).
- Voice: plain, operational, distributor-literate. No AI hype.

## Evidence on Hand

- The runnable demo at `/console` and its synthetic data (`lib/data.ts`).
- No customers, pilots, testimonials, logos, metrics, or pricing exist. Do not fabricate any; demo
  data must be labeled synthetic.

## Product Principles

1. Meet the store where it already is: a phone call in its own language.
2. Never promise stock that isn't there.
3. Humans own judgment: credit, disputes and price exceptions go to a rep.
4. Every call leaves a structured record the distributor can act on.
