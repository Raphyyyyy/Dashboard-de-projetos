export type Tema = "lilas" | "rosa" | "verde" | "pessego";

export interface ProjetoDashboard {
  id: string;
  nome: string;
  responsaveis: string[];
  responsavelIncerto?: string;
  progresso: number;
  tema: Tema;
  tecnologias: string[];
  pendencias: string[];
}

export const projetosDashboard: ProjetoDashboard[] = [
  {
    id: "crm",
    nome: "CRM",
    responsaveis: ["Angelica"],
    progresso: 70,
    tema: "lilas",
    tecnologias: ["Lovable"],
    pendencias: ["Testar funcionamento", "Identificar outras pendências"],
  },
  {
    id: "ecommerce",
    nome: "E-commerce",
    responsaveis: ["Rafael"],
    progresso: 60,
    tema: "rosa",
    tecnologias: ["WordPress", "WooCommerce", "PHP", "MySQL / MariaDB", "HTML", "CSS", "JavaScript", "REST API"],
    pendencias: ["Módulo de pagamento", "Emissão de nota fiscal", "Testes de funcionalidade"],
  },
  {
    id: "pdv",
    nome: "PDV com gestão de estoque",
    responsaveis: ["Rafael"],
    progresso: 20,
    tema: "verde",
    tecnologias: ["React", "JavaScript / TypeScript", "HTML", "CSS"],
    pendencias: [],
  },
  {
    id: "tutorial",
    nome: "Página de tutorial do CRM",
    responsaveis: ["Rafael"],
    responsavelIncerto: "Angelica",
    progresso: 55,
    tema: "pessego",
    tecnologias: ["HTML", "CSS", "JavaScript"],
    pendencias: [
      "Filmar todas as tarefas em vídeos curtos",
      "Gerar texto explicando cada vídeo",
      "Editar as guias com links separados por função",
      "Testar a página",
    ],
  },
];

export function filtrarProjetos(filtro: string) {
  return projetosDashboard.filter((projeto) =>
    filtro === "Todos" || projeto.responsaveis.includes(filtro) ||
    projeto.responsavelIncerto === filtro
  );
}

export function calcularResumo(projetos: ProjetoDashboard[]) {
  return {
    quantidade: projetos.length,
    media: projetos.length
      ? projetos.reduce((total, projeto) => total + projeto.progresso, 0) / projetos.length : 0,
    quantidadePendencias: projetos.reduce((total, projeto) => total + projeto.pendencias.length, 0),
  };
}
