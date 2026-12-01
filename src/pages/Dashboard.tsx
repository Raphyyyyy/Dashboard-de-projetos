import { useState as usarEstado } from "react";
import {
  Heart as Coracao, ShoppingBag as Sacola, Package as Pacote,
  Video as VideoIcone, LayoutGrid as Grade, TrendingUp as Tendencia,
  ClipboardList as Lista, Sparkles as Brilhos,
} from "lucide-react";
import { filtrarProjetos, calcularResumo, type ProjetoDashboard } from "../data/dashboardProjetos";
import "../styles/Dashboard.css";

const icones = { crm: Coracao, ecommerce: Sacola, pdv: Pacote, tutorial: VideoIcone };

function CartaoProjeto({ projeto }: { projeto: ProjetoDashboard }) {
  const Icone = icones[projeto.id as keyof typeof icones] || Grade;
  return (
    <article className={`painel-cartao painel-tema-${projeto.tema}`}>
      <div className="painel-linha">
        <span className="painel-icone"><Icone size={23} aria-hidden="true" /></span>
        <span className="painel-etiqueta">Em desenvolvimento</span>
      </div>
      <h2>{projeto.nome}</h2>
      <div className="painel-pessoas" aria-label="Responsáveis" role="group">
        {projeto.responsaveis.map((pessoa) => <span key={pessoa}>{pessoa}</span>)}
        {projeto.responsavelIncerto && <span>{projeto.responsavelIncerto} (?)</span>}
      </div>
      <div className="painel-linha">
        <span>Progresso</span><strong>{projeto.progresso}%</strong>
      </div>
      <progress max={100} value={projeto.progresso} aria-label={`Progresso de ${projeto.nome}`} />
      <h3>Tecnologias</h3>
      <div className="painel-tecnologias">
        {projeto.tecnologias.length ? projeto.tecnologias.map((tecnologia) =>
          <span key={tecnologia}>{tecnologia}</span>
        ) : <p>Não informadas</p>}
      </div>
      <h3>O que falta</h3>
      {projeto.pendencias.length ? (
        <ul>{projeto.pendencias.map((pendencia) => <li key={pendencia}>{pendencia}</li>)}</ul>
      ) : <p>Pendências ainda não informadas.</p>}
    </article>
  );
}

export default function Dashboard() {
  const [filtro, definirFiltro] = usarEstado("Todos");
  const projetos = filtrarProjetos(filtro);
  const { quantidade, media, quantidadePendencias } = calcularResumo(projetos);
  const indicadores = [
    { titulo: "Projetos ativos", valor: quantidade, tema: "lilas", Icone: Grade },
    { titulo: "Progresso médio", valor: `${media.toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`, tema: "verde", Icone: Tendencia },
    { titulo: "Pendências listadas", valor: quantidadePendencias, tema: "rosa", Icone: Lista },
  ];

  return (
    <main className="painel-dashboard">
      <div className="painel-conteudo">
        <header className="painel-cabecalho">
          <span className="painel-marca"><Brilhos size={19} aria-hidden="true" /> Nosso espaço de projetos</span>
          <h1>Projetos em desenvolvimento</h1>
          <p>Um passo de cada vez também é progresso. ♡</p>
        </header>
        <nav className="painel-filtros" aria-label="Filtrar por responsável">
          {["Todos", "Rafael", "Angelica"].map((pessoa) =>
            <button type="button" key={pessoa} aria-pressed={filtro === pessoa} onClick={() => definirFiltro(pessoa)}>{pessoa}</button>
          )}
        </nav>
        <section className="painel-resumo" aria-label="Indicadores">
          {indicadores.map(({ titulo, valor, tema, Icone }) =>
            <div key={titulo} className={`painel-indicador painel-tema-${tema}`}>
              <Icone size={22} aria-hidden="true" />
              <strong>{valor}</strong><span>{titulo}</span>
            </div>
          )}
        </section>
        <section className="painel-grade" aria-label="Projetos">
          {projetos.map((projeto) => <CartaoProjeto key={projeto.id} projeto={projeto} />)}
        </section>
      </div>
    </main>
  );
}
