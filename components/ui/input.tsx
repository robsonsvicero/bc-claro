import { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "focus-ring h-11 w-full rounded-md border border-line bg-white px-3 text-sm text-ink placeholder:text-muted/70",
        className
      )}
      {...props}
    />
  );
}
