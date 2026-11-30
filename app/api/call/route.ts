import { getStore } from "@/lib/data";
import { runCall, type EngineRequest } from "@/lib/agent/run";
import { getConsoleState } from "@/lib/view";

// Run a reorder call for one store. The agent (live Claude, or the deterministic
// simulator when no API key is set) confirms the usual order against live stock,
// makes an inventory-driven offer, handles stockouts, and escalates anything it
// can't decide. Returns the call outcome plus a fresh state snapshot so the
// console can re-render in one round trip.
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "Expected a JSON body with a storeId." }, { status: 400 });
  }

  const storeId = body?.storeId;
  if (typeof storeId !== "string") {
    return Response.json({ error: "storeId must be a string." }, { status: 400 });
  }

  const requested = (body?.engine ?? "auto") as EngineRequest;
  if (!["auto", "claude", "simulator"].includes(requested)) {
    return Response.json({ error: "engine must be 'auto', 'claude', or 'simulator'." }, { status: 400 });
  }

  const store = getStore(storeId);
  if (!store) {
    return Response.json({ error: `Unknown store: ${storeId}` }, { status: 404 });
  }

  try {
    const outcome = await runCall(store, requested);
    return Response.json({ outcome, state: getConsoleState() });
  } catch (e) {
    const message = e instanceof Error ? e.message : "The call failed.";
    return Response.json({ error: message, state: getConsoleState() }, { status: 502 });
  }
}
