"use client";

import * as React from "react";
import { buttonVariants } from "@/components/ui/button";
import type { CallEngine, CallOutcome, Sku } from "@/lib/types";
import type { ConsoleState, StoreView } from "@/lib/view";

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

function money(n: number) {
  return "₹" + n.toLocaleString("en-IN");
}

const LANG_CHIP: Record<string, string> = {
  Hindi: "bg-[#E8DED3] text-[#8F513D]",
  Tamil: "bg-[#E1E8D9] text-[#56634E]",
  Arabic: "bg-[#DCE3E8] text-[#4F6471]",
  English: "bg-[#EDE3D6] text-[#6E635A]",
};

type EngineChoice = "claude" | "simulator";

export function Console() {
  const [state, setState] = React.useState<ConsoleState | null>(null);
  const [selected, setSelected] = React.useState<CallOutcome | null>(null);
  const [runningId, setRunningId] = React.useState<string | null>(null);
  const [error, setError] = React.useState<string | null>(null);
  const [engine, setEngine] = React.useState<EngineChoice>("simulator");

  const load = React.useCallback(async () => {
    try {
      const res = await fetch("/api/state", { cache: "no-store" });
      if (!res.ok) throw new Error("Failed to load state");
      const data = (await res.json()) as ConsoleState;
      setState(data);
      setEngine(data.claudeAvailable ? "claude" : "simulator");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    }
  }, []);

  React.useEffect(() => {
    void load();
  }, [load]);

  async function runCall(storeId: string) {
    setRunningId(storeId);
    setError(null);
    try {
      const res = await fetch("/api/call", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ storeId, engine }),
      });
      const data = await res.json();
      if (data?.state) setState(data.state as ConsoleState);
      if (!res.ok) throw new Error(data?.error ?? "Call failed");
      setSelected(data.outcome as CallOutcome);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Call failed");
    } finally {
      setRunningId(null);
    }
  }

  if (!state) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-28 text-center text-[#514840]/70">
        {error ? `Error: ${error}` : "Loading console…"}
      </div>
    );
  }

  const m = state.metrics;

  return (
    <div className="mx-auto max-w-6xl px-4 pb-24">
      {/* Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Metric label="Calls today" value={String(m.callsToday)} />
        <Metric label="Orders captured" value={String(m.ordersCaptured)} />
        <Metric label="Order value" value={money(m.orderValue)} />
        <Metric label="Exceptions" value={String(m.exceptions)} />
        <Metric label="Auto-handled" value={`${m.autoHandledPct}%`} accent />
      </div>

      {/* Engine toggle */}
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <span className="text-xs font-semibold uppercase text-[#6C7565]">Engine</span>
        <div className="inline-flex rounded-full border border-[#171411]/12 bg-[#FBF7EF] p-1">
          {(["claude", "simulator"] as EngineChoice[]).map((opt) => {
            const disabled = opt === "claude" && !state.claudeAvailable;
            const active = engine === opt;
            return (
              <button
                key={opt}
                type="button"
                disabled={disabled}
                onClick={() => setEngine(opt)}
                className={cn(
                  "rounded-full px-4 py-1.5 text-xs font-semibold transition",
                  active ? "bg-[#171411] text-[#FBF7EF]" : "text-[#514840] hover:text-[#171411]",
                  disabled && "cursor-not-allowed opacity-40 hover:text-[#514840]",
                )}
              >
                {opt === "claude" ? "Live Claude" : "Simulator"}
              </button>
            );
          })}
        </div>
        <span className="text-xs text-[#514840]/60">
          {state.claudeAvailable
            ? engine === "claude"
              ? "Calls run through the Claude agent."
              : "Calls run through the deterministic simulator."
            : "Set ANTHROPIC_API_KEY to enable the live Claude agent."}
        </span>
      </div>

      {error ? (
        <p className="mt-4 rounded-2xl border border-[#9C3B2E]/20 bg-[#F6E4DF] px-5 py-3 text-sm text-[#9C3B2E]">
          {error}
        </p>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.05fr] lg:items-start">
        {/* Queue */}
        <section>
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[#8F513D]">
            Today&apos;s call queue
          </h2>
          <div className="mt-4 space-y-4">
            {state.stores.map((store) => (
              <StoreCard
                key={store.id}
                store={store}
                running={runningId === store.id}
                anyRunning={runningId !== null}
                onRun={() => runCall(store.id)}
              />
            ))}
          </div>

          <StockPanel catalog={state.catalog} />
        </section>

        {/* Detail */}
        <section className="lg:sticky lg:top-24">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-[#8F513D]">
            Call detail
          </h2>
          {selected ? (
            <CallDetail outcome={selected} />
          ) : (
            <div className="mt-4 rounded-[28px] border border-dashed border-[#171411]/15 bg-[#FBF7EF] p-8 text-center text-[#514840]/65">
              Run a reorder call from the queue to see the transcript, the captured
              order, and anything routed to a rep.
            </div>
          )}

          {state.calls.length > 0 ? (
            <div className="mt-6">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-[#6E635A]">
                Recent calls
              </h3>
              <div className="mt-3 space-y-2">
                {state.calls.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelected(c)}
                    className={cn(
                      "flex w-full items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left transition",
                      selected?.id === c.id
                        ? "border-[#171411]/25 bg-[#FBF7EF]"
                        : "border-[#171411]/10 bg-[#FBF7EF]/70 hover:border-[#171411]/20",
                    )}
                  >
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-semibold text-[#171411]">
                        {c.storeName}
                      </span>
                      <span className="block truncate text-xs text-[#514840]/65">{c.summary}</span>
                    </span>
                    <StatusChip status={c.status} />
                  </button>
                ))}
              </div>
            </div>
          ) : null}
        </section>
      </div>
    </div>
  );
}

function Metric({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-[22px] border p-4",
        accent ? "border-transparent bg-[#211D19] text-[#FBF7EF]" : "border-[#171411]/10 bg-[#FBF7EF]",
      )}
    >
      <p className={cn("text-xs font-semibold uppercase", accent ? "text-[#D8B69F]" : "text-[#8F513D]")}>
        {label}
      </p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
    </div>
  );
}

function StoreCard({
  store,
  running,
  anyRunning,
  onRun,
}: {
  store: StoreView;
  running: boolean;
  anyRunning: boolean;
  onRun: () => void;
}) {
  return (
    <article className="rounded-[26px] border border-[#171411]/10 bg-[#FBF7EF] p-5 shadow-[0_14px_36px_rgba(28,23,19,0.06)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-[#171411]">{store.name}</h3>
          <p className="mt-1 text-sm text-[#514840]/70">
            {store.owner} · {store.area}
          </p>
        </div>
        <span
          className={cn(
            "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
            LANG_CHIP[store.language] ?? "bg-[#E8DED3] text-[#8F513D]",
          )}
        >
          {store.language}
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        {store.usualOrder.map((line) => (
          <span
            key={line.skuId}
            className={cn(
              "rounded-full border px-3 py-1 text-xs",
              line.out
                ? "border-[#9C3B2E]/30 bg-[#F6E4DF] text-[#9C3B2E]"
                : line.low
                  ? "border-[#9C7A2E]/30 bg-[#F3EBD6] text-[#8A6A1F]"
                  : "border-[#171411]/10 bg-[#F2ECE3] text-[#514840]",
            )}
          >
            {line.qty} {line.name}
            {line.out ? " · out" : line.low ? " · low" : ""}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3">
        <span className="text-xs font-semibold uppercase text-[#6C7565]">
          {store.cycle} · {store.dueToday ? "due today" : "scheduled"}
        </span>
        <button
          type="button"
          onClick={onRun}
          disabled={anyRunning}
          className={buttonVariants({ variant: "primary", className: "min-h-10 px-5 text-xs" })}
        >
          {running ? "Calling…" : "Run reorder call"}
        </button>
      </div>
    </article>
  );
}

function CallDetail({ outcome }: { outcome: CallOutcome }) {
  return (
    <div className="mt-4 space-y-5">
      <div className="rounded-[28px] border border-[#171411]/10 bg-[#FBF7EF] p-5 shadow-[0_14px_36px_rgba(28,23,19,0.07)]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-lg font-semibold text-[#171411]">{outcome.storeName}</p>
            <p className="text-sm text-[#514840]/65">{outcome.summary}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end gap-2">
            <StatusChip status={outcome.status} />
            <EngineChip engine={outcome.engine} />
          </div>
        </div>

        {/* Transcript */}
        <div className="mt-5 space-y-3">
          {outcome.transcript.map((turn, i) => (
            <div
              key={i}
              className={cn("flex", turn.speaker === "agent" ? "justify-start" : "justify-end")}
            >
              <p
                className={cn(
                  "max-w-[85%] rounded-[20px] px-4 py-2.5 text-sm leading-6",
                  turn.speaker === "agent"
                    ? "bg-[#211D19] text-[#FBF7EF]"
                    : "border border-[#171411]/10 bg-[#F2ECE3] text-[#514840]",
                )}
              >
                {turn.text}
              </p>
            </div>
          ))}
        </div>

        {outcome.toolsUsed.length > 0 ? (
          <p className="mt-4 text-xs text-[#514840]/55">
            Tools used: {outcome.toolsUsed.join(", ")}
          </p>
        ) : null}
      </div>

      {/* Captured order */}
      <div className="rounded-[28px] border border-[#171411]/10 bg-[#FBF7EF] p-5">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase text-[#8F513D]">Captured order</p>
          <p className="text-sm font-semibold text-[#171411]">{money(outcome.orderTotal)}</p>
        </div>
        <div className="mt-4 space-y-3">
          {outcome.order.length === 0 ? (
            <p className="text-sm text-[#514840]/60">No lines captured.</p>
          ) : (
            outcome.order.map((line, i) => (
              <div key={i} className="grid grid-cols-[1fr_auto] gap-3 border-t border-[#171411]/10 pt-3 first:border-t-0 first:pt-0">
                <div>
                  <p className="text-sm font-semibold text-[#171411]">
                    {line.qty} {line.unit}
                    {line.qty === 1 ? "" : "s"} · {line.name}
                  </p>
                  {line.note ? <p className="text-xs text-[#8F513D]">{line.note}</p> : null}
                </div>
                <p className="text-sm text-[#514840]">{money(line.lineTotal)}</p>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Exceptions */}
      {outcome.exceptions.length > 0 ? (
        <div className="rounded-[28px] border border-[#171411]/10 bg-[#211D19] p-5 text-[#FBF7EF]">
          <p className="text-xs font-semibold uppercase text-[#D8B69F]">Routed to a human</p>
          <div className="mt-4 space-y-4">
            {outcome.exceptions.map((ex, i) => (
              <div key={i} className="rounded-[20px] border border-[#FBF7EF]/12 p-4">
                <p className="text-sm font-semibold capitalize">{ex.type.replace("_", " ")}</p>
                <p className="mt-1 text-sm leading-6 text-[#E6D8C6]/78">{ex.detail}</p>
                <p className="mt-2 text-xs text-[#E6D8C6]/60">
                  {ex.routedTo} · {ex.nextStep}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

function StockPanel({ catalog }: { catalog: Sku[] }) {
  return (
    <div className="mt-6 rounded-[26px] border border-[#171411]/10 bg-[#FBF7EF] p-5">
      <p className="text-xs font-semibold uppercase text-[#8F513D]">Live stock</p>
      <p className="mt-1 text-xs text-[#514840]/60">
        Falls as orders are captured — the signal that drives the calls.
      </p>
      <div className="mt-4 space-y-2">
        {catalog.map((sku) => (
          <div key={sku.id} className="flex items-center justify-between gap-3 text-sm">
            <span className="flex min-w-0 items-center gap-2">
              <span className="truncate text-[#171411]">{sku.name}</span>
              {sku.tags.map((t) => (
                <span
                  key={t}
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase",
                    t === "promo"
                      ? "bg-[#E1E8D9] text-[#56634E]"
                      : t === "aging"
                        ? "bg-[#F3EBD6] text-[#8A6A1F]"
                        : "bg-[#E8DED3] text-[#8F513D]",
                  )}
                >
                  {t}
                </span>
              ))}
            </span>
            <span
              className={cn(
                "shrink-0 font-semibold",
                sku.stock === 0 ? "text-[#9C3B2E]" : sku.stock < 20 ? "text-[#8A6A1F]" : "text-[#514840]",
              )}
            >
              {sku.stock} {sku.unit}
              {sku.stock === 1 ? "" : "s"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function EngineChip({ engine }: { engine: CallEngine }) {
  const live = engine === "claude";
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-3 py-1 text-[11px] font-semibold",
        live ? "bg-[#211D19] text-[#E6D8C6]" : "bg-[#E8DED3] text-[#6E635A]",
      )}
    >
      {live ? "Live Claude" : "Simulator"}
    </span>
  );
}

function StatusChip({ status }: { status: CallOutcome["status"] }) {
  const synced = status === "synced";
  return (
    <span
      className={cn(
        "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
        synced ? "bg-[#E1E8D9] text-[#56634E]" : "bg-[#F3EBD6] text-[#8A6A1F]",
      )}
    >
      {synced ? "Synced" : "Needs rep"}
    </span>
  );
}
