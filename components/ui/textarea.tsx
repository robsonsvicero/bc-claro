import { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "focus-ring min-h-28 w-full rounded-md border border-line bg-white px-3 py-3 text-sm leading-6 text-ink placeholder:text-muted/70",
        className
      )}
      {...props}
    />
  );
}
