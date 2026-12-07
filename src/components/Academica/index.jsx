import React from "react";

const etapasAcademicas = [
  {
    id: "ensino-medio",
    titulo: "ENSINO MÉDIO",
    paragrafos: [
      "Durante o Ensino Médio, construí minha base de estudos e comecei a enxergar a aprendizagem para além da sala de aula, entendendo como decisões práticas impactam as pessoas e o ambiente ao redor. Na minha escola, participei de um projeto com a BASF voltado ao desenvolvimento de uma iniciativa socioambiental, o que despertou meu olhar para a responsabilidade ambiental e para a viabilidade prática das soluções.",
      "Pensar em um projeto que ajudasse o meio ambiente exigiu estruturar ideias, avaliar recursos disponíveis e enxergar impactos reais — uma base essencial para a Engenharia de Produção, que busca conciliar eficiência operacional, sustentabilidade e uso consciente de recursos. Ao mesmo tempo, viver e observar a dinâmica da sociedade ampliou minha leitura crítica do mundo, aproximando a experiência cotidiana da consciência transformadora proposta na Eztetyka da Fome, de não aceitar passivamente a escassez ou os problemas estruturais sem buscar caminhos próprios (ROCHA, 1965).",
    ],
    imagem: "quissak-logo.png",
    alt: "Ilustração do Ensino Médio",
  },
  {
    id: "etec",
    titulo: "ETEC",
    paragrafos: [
      "Na Etec, dei o primeiro passo na formação técnica, ganhando disciplina de execução, contato com rotinas estruturadas e organização de tarefas com prazos e entregas objetivas. Essa fase me ensinou a transformar conceitos em aplicações concretas, algo que acompanha diretamente a rotina de projetos na Engenharia de Produção.",
      "Os conhecimentos técnicos em informática desenvolveram minha familiaridade com lógica, organização de dados e ferramentas digitais que hoje ajudam em análises, controles e estruturação de soluções. Já o primeiro TCC e o contato com textos acadêmicos introduziram a leitura crítica, a argumentação fundamentada e a organização metódica de informações.",
    ],
    imagem: "etec.jpg",
    alt: "Formação técnica na Etec",
  },
  {
    id: "fatec",
    titulo: "FATEC",
    paragrafos: [
      "Na Fatec, aprofundei minha visão tecnológica e analítica em um ambiente de ensino superior voltado à prática, consolidando autonomia para resolver problemas técnicos e trabalhar em equipe. A vivência mostrou como sistemas, processos e pessoas precisam estar alinhados para que um projeto funcione de ponta a ponta.",
      "Os conhecimentos em programação fortaleceram meu raciocínio algorítmico e a capacidade de estruturar dados e automatizar rotinas, habilidades valiosas na Engenharia de Produção para apoio à decisão e melhoria de processos. Além disso, o ambiente acadêmico, o estágio e o contato profissional ampliaram minha comunicação, a responsabilidade com prazos e a compreensão de como cada entrega impacta o fluxo coletivo.",
    ],
    imagem: "fatec.jpg",
    alt: "Aprofundamento tecnológico na Fatec",
  },
  {
    id: "unesp",
    titulo: "UNESP",
    paragrafos: [
      "Na UNESP, em Engenharia de Produção, integrei toda essa bagagem anterior a uma formação mais ampla, analítica e conectada com a sociedade. O curso tem me permitido enxergar organizações e territórios como sistemas complexos, unindo método, gestão e compromisso público.",
      "O contato com a extensão universitária aproximou minha formação de demandas reais da comunidade e de espaços de participação coletiva, reforçando a importância de escutar o contexto local antes de propor qualquer solução. Somado a isso, os conhecimentos em engenharia aprofundaram minha base em organização de processos, análise quantitativa e tomada de decisão, sempre com foco em gerar eficiência e impacto positivo.",
    ],
    imagem: "feg.jpg",
    alt: "Vivência universitária na UNESP",
  },
];

const Academica = () => {
  return (
    <div className="mx-auto max-w-5xl">
      {/* Cabeçalho da seção */}
      <div className="mb-16 text-center">
        <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
          03 / Conhecimentos Acadêmicos
        </span>
        <h2 className="space-grotesk mt-2 text-3xl font-bold text-cor-escuro md:text-4xl">
          CONHECIMENTOS ACADÊMICOS
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Etapas da minha formação que construíram minha base técnica,
          analítica e de engenharia.
        </p>
      </div>

      {/* Timeline vertical conectada */}
      <div className="relative">
        {etapasAcademicas.map(({ id, titulo, paragrafos, imagem, alt }, index) => {
          const isLast = index === etapasAcademicas.length - 1;

          return (
            <div
              key={id}
              className="relative flex items-start justify-start gap-10 pb-20 last:pb-0 md:gap-16 lg:gap-20"
            >
              {/* Linha vertical centralizada no círculo */}
              {!isLast && (
                <span
                  aria-hidden="true"
                  className="absolute top-36 left-[4.375rem] h-[calc(100%-9rem)] w-1 bg-escuro md:top-44 md:left-[5.375rem] md:h-[calc(100%-11rem)]"
                />
              )}

              {/* Círculo esquerdo com imagem centralizada */}
              <div className="flex h-36 w-36 shrink-0 items-center justify-center rounded-full border-4 border-escura bg-white p-3 md:h-44 md:w-44 md:p-4">
                <img
                  src={imagem}
                  alt={alt}
                  className="h-24 w-24 object-contain md:h-28 md:w-28"
                />
              </div>

              {/* Conteúdo à direita */}
              <div className=" pt-4 text-left md:pt-6">
                <h3 className="space-grotesk text-2xl font-bold text-cor-escuro md:text-3xl">
                  {titulo}
                </h3>
                <div className=" mt-4 max-w-xl space-y-4 leading-relaxed text-slate-600">
                  {paragrafos.map((paragrafo, pIndex) => (
                    <p className="text-justify" key={pIndex}>{paragrafo}</p>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Academica;