"use client";

import * as React from "react";

export function SectionLink({
  targetId,
  children,
  className,
}: {
  targetId: string;
  children: React.ReactNode;
  className?: string;
}) {
  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    const section = document.getElementById(targetId);

    if (!section) {
      return;
    }

    event.currentTarget.closest("details")?.removeAttribute("open");
    section.scrollIntoView({ behavior: "smooth", block: "start" });

    if (window.location.hash) {
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${window.location.search}`
      );
    }
  }

  return (
    <button type="button" className={className} onClick={handleClick}>
      {children}
    </button>
  );
}
