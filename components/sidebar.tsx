import Link from "next/link";
import { BarChart3, BookOpen, BriefcaseBusiness, Download, PlusCircle } from "lucide-react";

const items = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/evidencias", label: "Evidências", icon: BookOpen },
  { href: "/evidencias/nova", label: "Nova evidência", icon: PlusCircle },
  { href: "/casos", label: "Casos", icon: BriefcaseBusiness },
  { href: "/exportar", label: "Exportar", icon: Download }
];

export function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-72 border-r border-line bg-night px-5 py-6 text-paper lg:block">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Robson Svicero</p>
        <h2 className="mt-3 font-serif text-3xl font-semibold leading-none">Base C.L.A.R.O.</h2>
      </div>
      <nav className="space-y-2">
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-paper/75 transition hover:bg-white/8 hover:text-paper"
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
