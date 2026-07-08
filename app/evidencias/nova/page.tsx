import { createEvidence } from "@/app/actions";
import { AppShell } from "@/components/app-shell";
import { EvidenceForm } from "@/components/forms/evidence-form";
import { PageHeader } from "@/components/page-header";

export default function NewEvidencePage() {
  return (
    <AppShell>
      <div className="space-y-8">
        <PageHeader
          eyebrow="Nova evidência"
          title="Registrar observação estratégica."
          description="Transforme um achado de diagnóstico em um ativo reutilizável para análise, proposta e conteúdo."
        />
        <EvidenceForm action={createEvidence} />
      </div>
    </AppShell>
  );
}
