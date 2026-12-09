export type StopState = "done" | "rep" | "live" | "next";

// The route's stop marker as a small glyph. It is the page's one list marker
// and state indicator: done (cobalt), rep (signal red), live (ringed), next (hollow).
export function StopGlyph({ state, className }: { state: StopState; className?: string }) {
  const ring = state === "rep" ? "var(--signal)" : "var(--ink)";
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={["h-5 w-5 shrink-0", className].filter(Boolean).join(" ")}
    >
      {state === "live" ? (
        <circle cx="12" cy="12" r="10.5" fill="none" stroke="var(--route)" strokeWidth="1.6" />
      ) : null}
      <circle
        cx="12"
        cy="12"
        r="6.5"
        fill="var(--sheet)"
        stroke={ring}
        strokeOpacity={state === "next" ? 0.62 : 1}
        strokeWidth="2.4"
      />
      {state !== "next" ? (
        <circle cx="12" cy="12" r="3" fill={state === "rep" ? "var(--signal)" : "var(--route)"} />
      ) : null}
    </svg>
  );
}
