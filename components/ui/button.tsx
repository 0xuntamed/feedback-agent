import * as React from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";

function cn(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function buttonVariants({
  variant = "primary",
  className,
}: {
  variant?: ButtonVariant;
  className?: string;
} = {}) {
  return cn(
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8F513D]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F2ECE3] disabled:pointer-events-none disabled:opacity-50",
    variant === "primary" &&
      "bg-[#171411] text-[#FBF7EF] shadow-[0_18px_42px_rgba(28,23,19,0.18)] hover:-translate-y-0.5 hover:bg-[#2B251F]",
    variant === "secondary" &&
      "border border-[#171411]/15 bg-[#FBF7EF] text-[#171411] shadow-[0_12px_32px_rgba(28,23,19,0.07)] hover:-translate-y-0.5 hover:border-[#171411]/28",
    variant === "ghost" &&
      "bg-transparent text-[#171411] underline underline-offset-8 hover:text-[#8F513D]",
    className
  );
}

export function Button({
  className,
  variant = "primary",
  ...props
}: React.ComponentProps<"button"> & { variant?: ButtonVariant }) {
  return <button className={buttonVariants({ variant, className })} {...props} />;
}
