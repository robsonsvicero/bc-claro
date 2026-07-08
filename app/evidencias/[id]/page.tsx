import { notFound } from "next/navigation";
import { updateEvidence } from "@/app/actions";
import { AppShell } from "@/components/app-shell";
import { CopyMarkdownButton } from "@/components/copy-markdown-button";
import { EvidenceForm } from "@/components/forms/evidence-form";
import { PageHeader } from "@/components/page-header";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { createClient } from "@/lib/supabase/server";
import type { Evidencia } from "@/lib/types";
import { formatDate } from "@/lib/utils";
import { evidenceToMarkdown } from "@/lib/markdown";

export default async function EvidenceDetailPage({
  params,
  searchParams
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ salvo?: string }>;
}) {
  const { id } = await params;
  const query = await searchParams;
  const supabase = await createClient();
  const { data } = await supabase.from("evidencias").select("*").eq("id", id).single();

  if (!data) notFound();
  const evidence = data as Evidencia;
  const action = updateEvidence.bind(null, id);

  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow={evidence.codigo || "Evidência"}
          title={evidence.problema}
          description={`${evidence.pilar} · ${evidence.indicador} · revisão ${formatDate(evidence.ultima_revisao)}`}
          action={<CopyMarkdownButton markdown={evidenceToMarkdown(evidence)} />}
        />
        {query.salvo ? (
          <Card className="border-gold/30 bg-gold/10 py-4 text-sm font-medium text-graphite">
            Evidência salva com sucesso.
          </Card>
        ) : null}
        <Card>
          <div className="grid gap-5 md:grid-cols-4">
            <div><Badge tone="dark">{evidence.pilar}</Badge></div>
            <div><Badge tone="soft">{evidence.prioridade || "Sem prioridade"}</Badge></div>
            <div><Badge>{evidence.status || "Rascunho"}</Badge></div>
            <div className="text-sm text-muted">Criada em {formatDate(evidence.created_at)}</div>
          </div>
        </Card>
        <EvidenceForm evidence={evidence} action={action} />
      </div>
    </AppShell>
  );
}
