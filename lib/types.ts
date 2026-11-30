// Domain types for the StockLoop reorder agent (V1 scaffold).
// Everything here is plain data so the agent, the API, and the console
// all speak the same language.

export type Language = "English" | "Hindi" | "Tamil" | "Arabic";

export type StockTag = "promo" | "aging" | "fast-mover";

export interface Sku {
  id: string;
  name: string;
  unit: string; // "carton", "box", "bag", "pallet"
  price: number; // price per unit, in the local currency
  stock: number; // live on-hand units (mutated as orders are captured)
  tags: StockTag[];
}

export interface UsualLine {
  skuId: string;
  qty: number;
}

// Each store carries a "behavior" so the simulator can demo a distinct,
// realistic call path. In a real deployment this is replaced by the live
// conversation with the shopkeeper.
export type StoreBehavior =
  | "straightforward" // confirms the usual, accepts an upsell
  | "stockout_substitute" // a usual SKU is out -> agent offers a substitute
  | "bulk_price_request" // asks for pallet pricing -> agent escalates to a rep
  | "trims_order"; // declines the upsell and cuts a line

export interface Store {
  id: string;
  name: string;
  owner: string;
  area: string;
  language: Language;
  cycle: "weekly" | "biweekly";
  dueToday: boolean;
  usualOrder: UsualLine[];
  behavior: StoreBehavior;
  // Optional map of "if this SKU is out, offer this one instead".
  substitutes?: Record<string, string>;
}

export type ExceptionType = "out_of_stock" | "price_request" | "substitution";

export interface Exception {
  type: ExceptionType;
  detail: string;
  routedTo: string; // e.g. "Sales rep"
  nextStep: string;
}

export interface OrderLine {
  skuId: string;
  name: string;
  qty: number;
  unit: string;
  unitPrice: number;
  lineTotal: number;
  note?: string; // "promo add", "substitution", "trimmed"
}

export type TurnSpeaker = "agent" | "store";

export interface Turn {
  speaker: TurnSpeaker;
  text: string;
}

export type CallStatus = "synced" | "needs_review";

// Which brain ran the call: the deterministic simulator, or the live Claude agent.
export type CallEngine = "simulator" | "claude";

// The structured result of a single reorder call. This is the unit the
// console renders and (in production) the object pushed into the ERP.
export interface CallOutcome {
  id: string;
  storeId: string;
  storeName: string;
  language: Language;
  startedAt: string; // ISO timestamp
  transcript: Turn[];
  order: OrderLine[];
  orderTotal: number;
  exceptions: Exception[];
  status: CallStatus;
  handledByAgent: boolean; // true when no human step is required
  toolsUsed: string[]; // which agent tools fired, for transparency
  engine: CallEngine; // simulator or live Claude
  summary: string;
}
