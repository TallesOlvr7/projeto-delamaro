import React from "react";

const etapasAcademicas = [
  {
    id: "ensino-medio",
    titulo: "ENSINO MÉDIO",
    descricao:
      "Base educacional, organização de rotina de estudos e primeiros passos na resolução estruturada de problemas.",
    imagem:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
    alt: "Ilustração do Ensino Médio",
  },
  {
    id: "etec",
    titulo: "ETEC",
    descricao:
      "Formação técnica com contato prático com processos, laboratório e disciplina de execução.",
    imagem:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
    alt: "Formação técnica na Etec",
  },
  {
    id: "fatec",
    titulo: "FATEC",
    descricao:
      "Aprofundamento tecnológico, lógica aplicada e desenvolvimento de projetos práticos.",
    imagem:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
    alt: "Aprofundamento tecnológico na Fatec",
  },
  {
    id: "unesp",
    titulo: "UNESP",
    descricao:
      "Graduação em Engenharia de Produção, com foco em análise quantitativa, gestão, extensão e engenharia aplicada.",
    imagem:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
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
          {etapasAcademicas.map(({ id, titulo, descricao, imagem, alt }, index) => {
            const isLast = index === etapasAcademicas.length - 1;

            return (
              <div
                key={id}
                className="relative flex justify-between items-start gap-10 pb-20 last:pb-0 md:gap-16 lg:gap-20"
              >
                {/* Linha vertical conectando os círculos */}
                {!isLast && (
                 <span
  aria-hidden="true"
  className="absolute top-48 left-23.5 h-[calc(100%-12rem)] w-1 bg-escuro md:top-56 md:left-27.5"
/>
                )}

                {/* Círculo esquerdo com imagem e borda */}
                <div className="relative z-10 h-48 w-48 shrink-0 overflow-hidden rounded-full border-4 border-escura bg-slate-100 shadow-md md:h-56 md:w-56">
                  <img
                    src={imagem}
                    alt={alt}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Conteúdo à direita */}
                <div className="pt-6 text-left md:pt-8">
                  <h3 className="space-grotesk text-2xl font-bold text-cor-escuro md:text-3xl">
                    {titulo}
                  </h3>
                  <p className="mt-4 max-w-xl leading-relaxed text-slate-600">
                    {descricao}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
  );
};

export default Academica;