import { LogOut } from "lucide-react";
import { signOut } from "@/app/actions";
import { Button } from "@/components/ui/button";

export function Topbar({ email }: { email?: string | null }) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-line bg-mist/85 px-5 backdrop-blur lg:px-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Base interna</p>
        <p className="text-sm font-medium text-ink">{email || "Robson Svicero"}</p>
      </div>
      <form action={signOut}>
        <Button variant="ghost" className="h-10 px-3" title="Sair">
          <LogOut className="h-4 w-4" />
          Sair
        </Button>
      </form>
    </header>
  );
}
