import type { pilares, prioridades, statusOptions } from "@/lib/constants";

export type Pilar = (typeof pilares)[number];
export type Prioridade = (typeof prioridades)[number];
export type EvidenceStatus = (typeof statusOptions)[number];

export type Evidencia = {
  id: string;
  codigo: string | null;
  pilar: Pilar;
  indicador: string;
  categoria: string | null;
  problema: string;
  sintomas: string | null;
  impacto: string | null;
  prioridade: Prioridade | null;
  recomendacao: string | null;
  fundamento: string | null;
  exemplo_positivo: string | null;
  exemplo_negativo: string | null;
  conteudo_relacionado: string | null;
  casos_relacionados: string | null;
  status: EvidenceStatus | null;
  ultima_revisao: string | null;
  created_at: string;
  updated_at: string | null;
};

export type Caso = {
  id: string;
  segmento: string;
  tipo_projeto: string | null;
  indice_inicial: number | null;
  indice_final: number | null;
  principais_problemas: string | null;
  solucoes_aplicadas: string | null;
  resultado_observado: string | null;
  evidencias_relacionadas: string | null;
  observacoes: string | null;
  created_at: string;
};
