import type { Metadata } from "next";
import { Console } from "./console-client";

export const metadata: Metadata = {
  title: "StockLoop | Sales-desk console",
  description:
    "Run the reorder agent against a mock distributor: live stock, captured orders, and exceptions routed to a rep.",
};

export default function ConsolePage() {
  return (
    <main className="min-h-screen bg-[#F2ECE3] text-[#171411]">
      <header className="border-b border-[#171411]/10 bg-[#FBF7EF]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#171411] text-sm font-semibold text-[#FBF7EF]">
              SL
            </span>
            <div>
              <p className="font-semibold">StockLoop console</p>
              <p className="text-sm text-[#514840]/70">Sharma Distributors · demo workspace</p>
            </div>
          </div>
          <a
            href="/"
            className="text-sm font-semibold text-[#8F513D] underline underline-offset-4 hover:text-[#171411]"
          >
            ← Back to site
          </a>
        </div>
      </header>

      <section className="px-4 pt-8">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase text-[#8F513D]">Sales desk</p>
          <h1 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:text-4xl">
            Run the reorder agent and watch orders land.
          </h1>
          <p className="mt-4 max-w-2xl text-[#514840]/76">
            This is a self-contained demo. Each call confirms the store&apos;s usual order against
            live stock, offers what&apos;s low or on promo, handles a stockout with a substitute, and
            escalates anything a rep must decide. Run it on the deterministic simulator with no
            setup, or flip the engine to the live Claude agent by setting an API key.
          </p>
        </div>
      </section>

      <div className="pt-8">
        <Console />
      </div>
    </main>
  );
}
