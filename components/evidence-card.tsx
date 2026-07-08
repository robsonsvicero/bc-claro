import Link from "next/link";
import { Archive, Pencil } from "lucide-react";
import { archiveEvidence } from "@/app/actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import type { Evidencia } from "@/lib/types";
import { summarize } from "@/lib/utils";

export function EvidenceCard({ evidence }: { evidence: Evidencia }) {
  const archiveAction = archiveEvidence.bind(null, evidence.id);

  return (
    <Card className="transition hover:-translate-y-0.5 hover:shadow-soft">
      <div className="flex flex-wrap items-center gap-2">
        <Badge tone="dark">{evidence.pilar}</Badge>
        <Badge tone="soft">{evidence.indicador}</Badge>
        <Badge tone={evidence.prioridade === "Alta" ? "gold" : "neutral"}>
          {evidence.prioridade || "Sem prioridade"}
        </Badge>
        <Badge>{evidence.status || "Rascunho"}</Badge>
      </div>
      <Link href={`/evidencias/${evidence.id}`}>
        <h3 className="mt-5 font-serif text-2xl font-semibold leading-tight text-ink">
          {evidence.problema}
        </h3>
      </Link>
      <p className="mt-3 text-sm leading-6 text-muted">{summarize(evidence.impacto)}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        <Link href={`/evidencias/${evidence.id}`}>
          <Button variant="secondary" className="h-10">
            <Pencil className="h-4 w-4" />
            Editar
          </Button>
        </Link>
        <form action={archiveAction}>
          <Button variant="ghost" className="h-10">
            <Archive className="h-4 w-4" />
            Arquivar
          </Button>
        </form>
      </div>
    </Card>
  );
}
