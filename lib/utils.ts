import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function summarize(text?: string | null, max = 150) {
  if (!text) return "Sem resumo cadastrado.";
  return text.length > max ? `${text.slice(0, max).trim()}...` : text;
}

export function formatDate(date?: string | null) {
  if (!date) return "Sem data";
  return new Intl.DateTimeFormat("pt-BR", { timeZone: "UTC" }).format(new Date(date));
}
