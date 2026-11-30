// Engine switch: run a reorder call with the live Claude agent or the
// deterministic simulator. Defaults to Claude when an API key is configured,
// otherwise the simulator — so the demo always works, with or without a key.

import type { CallEngine, CallOutcome, Store } from "../types";
import { claudeAvailable, runReorderCallWithClaude } from "./claude";
import { runReorderCall } from "./simulate";

export type EngineRequest = "claude" | "simulator" | "auto";

export function resolveEngine(requested: EngineRequest = "auto"): CallEngine {
  if (requested === "claude") return "claude";
  if (requested === "simulator") return "simulator";
  return claudeAvailable() ? "claude" : "simulator";
}

export async function runCall(store: Store, requested: EngineRequest = "auto"): Promise<CallOutcome> {
  const engine = resolveEngine(requested);
  if (engine === "claude") {
    if (!claudeAvailable()) {
      throw new Error("Claude engine requested but ANTHROPIC_API_KEY is not set.");
    }
    return runReorderCallWithClaude(store);
  }
  return runReorderCall(store);
}

export { claudeAvailable };
