export const pilares = [
  "Clareza",
  "Legibilidade",
  "Autoridade",
  "Relacionamento",
  "Otimização"
] as const;

export const prioridades = ["Alta", "Média", "Baixa"] as const;
export const statusOptions = ["Rascunho", "Validado", "Arquivado"] as const;

export const pilarDescriptions: Record<(typeof pilares)[number], string> = {
  Clareza: "Mensagem, proposta e foco de navegação.",
  Legibilidade: "Hierarquia, leitura, escaneabilidade e fluidez.",
  Autoridade: "Provas, diferenciais, confiança e posicionamento.",
  Relacionamento: "Conexão, jornada e continuidade comercial.",
  Otimização: "Performance, SEO, mensuração e conversão."
};
