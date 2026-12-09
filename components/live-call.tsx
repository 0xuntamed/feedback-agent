"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { StopGlyph } from "./stop-glyph";

// One reorder call, played out live: the transcript on top, and underneath it
// the order the call builds, each line checked against live stock as it is
// spoken. Same synthetic scenario as the demo console (Lakshmi Stores, Tamil).
//
// The sequence is a list of steps on a clock. It starts when the card is on
// screen, ends on a finished order, and can be replayed. With reduced motion
// it shows the finished call straight away.

const STEPS = [
  0, 1100, 1500, 2900, 3700, 4700, 5800, 6600, 7400, 8800, 9500, 11200,
];
const END = STEPS.length - 1;
const CALL_SECONDS = 112; // shown as 1:52 when the call ends

type Turn = { at: number; who: "Agent" | "Store"; text: string };

const turns: Turn[] = [
  {
    at: 2,
    who: "Agent",
    text: "Vanakkam! Sharma Distributors here. Same as last week: 12 boxes of Masala Tea 500g and 4 bags of Premium Rice?",
  },
  { at: 4, who: "Store", text: "Yes, same as always." },
  {
    at: 5,
    who: "Agent",
    text: "The 500g tea is out until next week. I have the 1kg box in stock. Send 12 of those instead?",
  },
  { at: 7, who: "Store", text: "Okay, send the 1kg." },
  {
    at: 8,
    who: "Agent",
    text: "Brand B cooking oil is on offer this week. Add two cartons?",
  },
  { at: 9, who: "Store", text: "Not this week." },
  {
    at: 10,
    who: "Agent",
    text: "Done. 12 boxes of 1kg tea and 4 bags of rice on your next delivery. Nandri!",
  },
];

function clock(seconds: number) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function Checking() {
  return (
    <span className="text-ink-soft">
      checking stock
      <span className="checking-dots" aria-hidden>
        <span>.</span>
        <span>.</span>
        <span>.</span>
      </span>
    </span>
  );
}

function Wave({ on, who }: { on: boolean; who: "Agent" | "Store" | null }) {
  return (
    <span
      aria-hidden
      data-on={on ? "" : undefined}
      className={`voice-wave ${who === "Store" ? "text-ink" : "text-route"}`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} style={{ animationDelay: `${i * 0.11}s` }} />
      ))}
    </span>
  );
}

export function LiveCall() {
  const [step, setStep] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [runId, setRunId] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Start once the card is on screen (or straight to the end with reduced motion).
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setStep(END);
      setElapsed(STEPS[END]);
      return;
    }
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setStarted(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true);
          io.disconnect();
        }
      },
      { threshold: 0.45 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Run the clock for one play-through.
  useEffect(() => {
    if (!started) return;
    const t0 = performance.now();
    setStep(0);
    setElapsed(0);
    const id = window.setInterval(() => {
      const t = performance.now() - t0;
      setElapsed(Math.min(t, STEPS[END]));
      let s = 0;
      while (s < END && STEPS[s + 1] <= t) s++;
      setStep(s);
      if (s === END) window.clearInterval(id);
    }, 100);
    return () => window.clearInterval(id);
  }, [started, runId]);


  const replay = useCallback(() => {
    setStarted(true);
    setRunId((n) => n + 1);
  }, []);

  const shown = turns.filter((t) => step >= t.at);
  const speaking =
    step >= 2 && step < END ? (shown[shown.length - 1]?.who ?? null) : null;
  const onCall = step >= 1 && step < END;
  const callSecs =
    step >= END
      ? CALL_SECONDS
      : ((elapsed - STEPS[1]) / (STEPS[END] - STEPS[1])) * CALL_SECONDS;
  const done = step >= END;

  return (
    <div
      ref={ref}
      className="bg-sheet sheet-shadow"
      role="group"
      aria-label="Sample reorder call, played live, with the order it builds"
    >
      {/* call bar */}
      <div className="flex items-center justify-between gap-4 border-b-2 border-ink px-5 py-4 sm:px-7">
        <div className="min-w-0">
          <p className="font-sign text-[1.45rem] font-bold leading-none">
            Lakshmi Stores
          </p>
          <p className="mt-1.5 truncate text-[0.9rem] text-ink-soft">
            Gandhi Market · Tamil · weekly reorder
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-3" aria-live="polite">
          <Wave on={speaking !== null} who={speaking} />
          <span
            className={`font-sign text-[1.05rem] font-semibold tabular ${
              done ? "text-ink-soft" : onCall ? "text-route" : "text-ink"
            }`}
          >
            {done
              ? `Call ended · ${clock(callSecs)}`
              : onCall
                ? `On call · ${clock(callSecs)}`
                : "Dialling…"}
          </span>
        </div>
      </div>

      {/* transcript */}
      <ol
        className="transcript-window flex h-[12rem] flex-col justify-end gap-3 overflow-hidden px-5 pb-4 pt-6 sm:px-7"
        aria-label="Call transcript, translated from Tamil"
      >
        {shown.length === 0 ? (
          <li className="flex flex-1 items-center text-[1.05rem] text-ink-soft">
            {step === 0 ? "Calling the store's usual number" : "Connected"}
          </li>
        ) : null}
        {shown.map((t, i) => (
          <li
            key={`${runId}-${t.at}`}
            className={`line-in grid grid-cols-[3.6rem_minmax(0,1fr)] gap-x-3 transition-opacity duration-500 ${
              i < shown.length - 2 ? "opacity-45" : ""
            }`}
          >
            <span
              className={`pt-px font-sign text-[1rem] font-semibold ${
                t.who === "Agent" ? "text-route" : "text-ink"
              }`}
            >
              {t.who}
            </span>
            <p
              className={`text-[1.02rem] leading-[1.5] ${t.who === "Agent" ? "text-ink" : "text-ink-soft"}`}
            >
              {t.text}
            </p>
          </li>
        ))}
      </ol>

      {/* the order, built from the call */}
      <div className="border-t border-ink/15 px-5 pb-5 pt-4 sm:px-7">
        <div className="flex items-baseline justify-between gap-4">
          <p className="font-sign text-[1.2rem] font-bold">Order</p>
          <p className="text-[0.85rem] text-ink-soft">
            every line checked against live stock
          </p>
        </div>
        {/* height reserved for all four lines, so the card never grows mid-call */}
        <div className="min-h-[11.25rem]">
          <table className="mt-2 w-full text-left text-[0.95rem] tabular">
            <caption className="sr-only">
              Order lines and their stock check
            </caption>
            <tbody className="divide-y divide-ink/10">
              {step >= 2 ? (
                <tr key={`${runId}-tea500`} className="row-in">
                  <th
                    scope="row"
                    className={`py-2.5 pr-3 font-medium ${step >= 5 ? "text-ink-soft line-through decoration-ink/40" : ""}`}
                  >
                    Masala Tea 500g
                  </th>
                  <td
                    className={`py-2.5 pr-3 ${step >= 5 ? "text-ink-soft line-through decoration-ink/40" : ""}`}
                  >
                    12 box
                  </td>
                  <td className="whitespace-nowrap py-2.5 text-right">
                    {step < 3 ? (
                      <Checking />
                    ) : (
                      <span
                        className={`font-medium ${step >= 5 ? "text-ink-soft" : "text-signal"}`}
                      >
                        {step >= 5 ? "out · swapped" : "out of stock"}
                      </span>
                    )}
                  </td>
                </tr>
              ) : null}
              {step >= 5 ? (
                <tr key={`${runId}-tea1kg`} className="row-in">
                  <th scope="row" className="py-2.5 pr-3 font-medium">
                    Masala Tea 1kg
                    <span className="ml-2 inline-block rounded-[3px] bg-route px-1.5 py-0.5 align-[2px] font-sign text-[0.78rem] font-semibold tracking-[0.02em] text-sheet">
                      swapped in
                    </span>
                  </th>
                  <td className="whitespace-nowrap py-2.5 pr-3 font-semibold">12 box</td>
                  <td className="whitespace-nowrap py-2.5 text-right">
                    {step < 6 ? (
                      <Checking />
                    ) : (
                      <StockCell before={40} after={28} reserved={done} />
                    )}
                  </td>
                </tr>
              ) : null}
              {step >= 2 ? (
                <tr key={`${runId}-rice`} className="row-in">
                  <th scope="row" className="py-2.5 pr-3 font-medium">
                    Premium Rice 25kg
                  </th>
                  <td className="whitespace-nowrap py-2.5 pr-3 font-semibold">4 bag</td>
                  <td className="whitespace-nowrap py-2.5 text-right">
                    {step < 3 ? (
                      <Checking />
                    ) : (
                      <StockCell before={8} after={4} reserved={done} />
                    )}
                  </td>
                </tr>
              ) : null}
              {step >= 8 ? (
                <tr
                  key={`${runId}-oil`}
                  className={`row-in ${step >= 9 ? "text-ink-soft" : ""}`}
                >
                  <th scope="row" className="py-2.5 pr-3 font-medium">
                    Brand B Cooking Oil
                  </th>
                  <td className="whitespace-nowrap py-2.5 pr-3">2 ctn</td>
                  <td className="whitespace-nowrap py-2.5 text-right font-medium">
                    {step >= 9 ? (
                      "offer declined"
                    ) : (
                      <span className="text-route">offered</span>
                    )}
                  </td>
                </tr>
              ) : null}
              {step < 2 ? (
                <tr>
                  <td colSpan={3} className="py-2.5 text-ink-soft">
                    Lines appear as the store confirms them.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div
          className={`mt-3 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t-2 border-dashed border-ink/25 pt-3 transition-opacity duration-500 ${
            done ? "opacity-100" : "opacity-0"
          }`}
          aria-hidden={!done}
        >
          <p className="flex items-center gap-2 text-[0.92rem] font-medium">
            <StopGlyph state="done" />
            Order placed, stock reserved. Swap flagged for your rep.
          </p>
          <button
            type="button"
            onClick={replay}
            tabIndex={done ? 0 : -1}
            className="font-sign text-[1rem] font-semibold text-route underline decoration-route/40 underline-offset-4 transition-colors hover:text-ink hover:decoration-ink"
          >
            Replay the call
          </button>
        </div>
      </div>

      <p className="border-t border-ink/10 px-5 py-2.5 text-[0.8rem] text-ink-soft sm:px-7">
        Sample call with synthetic data, translated from Tamil. The demo console
        runs this exact scenario.
      </p>
    </div>
  );
}

function StockCell({
  before,
  after,
  reserved,
}: {
  before: number;
  after: number;
  reserved: boolean;
}) {
  return (
    <span className="inline-flex items-center justify-end gap-2">
      {reserved ? (
        <>
          <span className="text-ink-soft line-through decoration-ink/40">
            {before}
          </span>
          <span className="font-semibold">{after} left</span>
        </>
      ) : (
        <span className="font-medium">{before} in stock</span>
      )}
      <StopGlyph state="done" className="h-4 w-4" />
    </span>
  );
}
