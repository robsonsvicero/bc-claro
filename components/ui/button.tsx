import { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

export function Button({ className, variant = "primary", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "focus-ring inline-flex h-11 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-ink text-paper shadow-soft hover:bg-graphite",
        variant === "secondary" && "border border-line bg-paper text-ink hover:border-ink/30",
        variant === "ghost" && "text-muted hover:bg-ink/5 hover:text-ink",
        className
      )}
      {...props}
    />
  );
}
