import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "neutral" | "gold" | "dark" | "soft";
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium",
        tone === "neutral" && "border-line bg-mist text-muted",
        tone === "gold" && "border-gold/30 bg-gold/10 text-graphite",
        tone === "dark" && "border-ink bg-ink text-paper",
        tone === "soft" && "border-line bg-white text-ink",
        className
      )}
      {...props}
    />
  );
}
