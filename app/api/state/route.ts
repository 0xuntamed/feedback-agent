import { getConsoleState } from "@/lib/view";

// Snapshot of everything the sales-desk console needs: stores and their
// reorder queue, live catalog stock, captured calls, and headline metrics.
// Not cached — stock and the call log change on every captured order.
export async function GET() {
  return Response.json(getConsoleState());
}
