import type { Evidencia } from "@/lib/types";

const line = (label: string, value?: string | null) => `${label}: ${value || "Nao informado"}`;

export function evidenceToMarkdown(evidence: Evidencia) {
  return [
    `## Evidência ${evidence.codigo || evidence.id}`,
    line("Pilar", evidence.pilar),
    line("Indicador", evidence.indicador),
    line("Categoria", evidence.categoria),
    line("Problema", evidence.problema),
    line("Sintomas", evidence.sintomas),
    line("Impacto", evidence.impacto),
    line("Recomendação", evidence.recomendacao),
    line("Fundamento", evidence.fundamento),
    line("Exemplo positivo", evidence.exemplo_positivo),
    line("Exemplo negativo", evidence.exemplo_negativo),
    line("Conteúdo relacionado", evidence.conteudo_relacionado),
    line("Casos relacionados", evidence.casos_relacionados),
    line("Prioridade", evidence.prioridade),
    line("Status", evidence.status)
  ].join("\n");
}

export function evidencesToContextMarkdown(evidences: Evidencia[]) {
  return [
    "# Contexto C.L.A.R.O. para IA",
    "",
    ...evidences.map((evidence) =>
      [
        `## Evidência ${evidence.codigo || evidence.id}`,
        line("Pilar", evidence.pilar),
        line("Indicador", evidence.indicador),
        line("Problema", evidence.problema),
        line("Sintomas", evidence.sintomas),
        line("Impacto", evidence.impacto),
        line("Recomendação", evidence.recomendacao),
        line("Fundamento", evidence.fundamento),
        line("Prioridade", evidence.prioridade)
      ].join("\n")
    )
  ].join("\n\n");
}
