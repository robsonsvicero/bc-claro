import { z } from "zod";
import { pilares, prioridades, statusOptions } from "@/lib/constants";

const optionalText = z.string().optional().transform((value) => value?.trim() || null);

export const evidenceSchema = z.object({
  codigo: optionalText,
  pilar: z.enum(pilares),
  indicador: z.string().min(2, "Informe o indicador."),
  categoria: optionalText,
  problema: z.string().min(5, "Descreva o problema observado."),
  sintomas: optionalText,
  impacto: optionalText,
  prioridade: z.enum(prioridades),
  recomendacao: optionalText,
  fundamento: optionalText,
  exemplo_positivo: optionalText,
  exemplo_negativo: optionalText,
  conteudo_relacionado: optionalText,
  casos_relacionados: optionalText,
  status: z.enum(statusOptions),
  ultima_revisao: z.string().optional().transform((value) => value || null)
});

export const caseSchema = z.object({
  segmento: z.string().min(2, "Informe o segmento."),
  tipo_projeto: optionalText,
  indice_inicial: z.coerce.number().int().min(0).max(100).optional().nullable(),
  indice_final: z.coerce.number().int().min(0).max(100).optional().nullable(),
  principais_problemas: optionalText,
  solucoes_aplicadas: optionalText,
  resultado_observado: optionalText,
  evidencias_relacionadas: optionalText,
  observacoes: optionalText
});

export type EvidenceInput = z.infer<typeof evidenceSchema>;
export type CaseInput = z.infer<typeof caseSchema>;
