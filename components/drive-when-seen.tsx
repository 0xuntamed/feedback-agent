"use client";

import { useEffect, useRef } from "react";

// Starts the beat-map call animation once the map is on screen.
// Below lg the map sits under the headline, so CSS holds the animation paused
// until this marks the wrapper with data-run. Doing it this way round (paused
// by default, run on sight) avoids a half-drawn line freezing if hydration is
// slow. Without JS, the <noscript> rule lets the draw play on load.
export function DriveWhenSeen({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const run = () => {
      el.dataset.run = "true";
    };

    if (typeof IntersectionObserver === "undefined") {
      run();
      return;
    }

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="beat-drive">
      <noscript
        dangerouslySetInnerHTML={{
          __html:
            "<style>.beat-drive :is(.route-drive,.call-head,.arrive-ripple,.stop-light,.stop-note,.ring-open,.live-ripple){animation-play-state:running!important}</style>",
        }}
      />
      {children}
    </div>
  );
}
