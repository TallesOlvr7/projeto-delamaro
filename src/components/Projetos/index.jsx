import React from "react";

const projetosPorEtapa = [
  {
    id: "em",
    etapa: "Ensino Médio",
    projetos: [
      {
        id: "em-01",
        titulo: "Projeto 01",
        descricao:
          "Espaço reservado para narrar o fato, a experiência vivida e o aprendizado construído neste projeto durante o Ensino Médio.",
        imagem:
          "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 01 do Ensino Médio",
      },
      {
        id: "em-02",
        titulo: "Projeto 02",
        descricao:
          "Espaço reservado para narrar o fato, a experiência vivida e o aprendizado construído neste projeto durante o Ensino Médio.",
        imagem:
          "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 02 do Ensino Médio",
      },
      {
        id: "em-03",
        titulo: "Projeto 03",
        descricao:
          "Espaço reservado para narrar o fato, a experiência vivida e o aprendizado construído neste projeto durante o Ensino Médio.",
        imagem:
          "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 03 do Ensino Médio",
      },
    ],
  },
  {
    id: "etec",
    etapa: "Etec",
    projetos: [
      {
        id: "etec-01",
        titulo: "Projeto 01",
        descricao:
          "Espaço reservado para narrar o fato, a experiência prática e a conexão com a formação técnica na Etec.",
        imagem:
          "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 01 da Etec",
      },
      {
        id: "etec-02",
        titulo: "Projeto 02",
        descricao:
          "Espaço reservado para narrar o fato, a experiência prática e a conexão com a formação técnica na Etec.",
        imagem:
          "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 02 da Etec",
      },
      {
        id: "etec-03",
        titulo: "Projeto 03",
        descricao:
          "Espaço reservado para narrar o fato, a experiência prática e a conexão com a formação técnica na Etec.",
        imagem:
          "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 03 da Etec",
      },
    ],
  },
  {
    id: "fatec",
    etapa: "Fatec",
    projetos: [
      {
        id: "fatec-01",
        titulo: "Projeto 01",
        descricao:
          "Espaço reservado para narrar o fato, o desenvolvimento tecnológico e a reflexão gerada na Fatec.",
        imagem:
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 01 da Fatec",
      },
      {
        id: "fatec-02",
        titulo: "Projeto 02",
        descricao:
          "Espaço reservado para narrar o fato, o desenvolvimento tecnológico e a reflexão gerada na Fatec.",
        imagem:
          "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 02 da Fatec",
      },
      {
        id: "fatec-03",
        titulo: "Projeto 03",
        descricao:
          "Espaço reservado para narrar o fato, o desenvolvimento tecnológico e a reflexão gerada na Fatec.",
        imagem:
          "https://images.unsplash.com/photo-1504639725590-34d0984388bd?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 03 da Fatec",
      },
    ],
  },
  {
    id: "unesp",
    etapa: "UNESP",
    projetos: [
      {
        id: "unesp-01",
        titulo: "Projeto 01",
        descricao:
          "Espaço reservado para narrar o fato, a vivência em Engenharia de Produção e o impacto na sua visão como engenheiro.",
        imagem:
          "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 01 da UNESP",
      },
      {
        id: "unesp-02",
        titulo: "Projeto 02",
        descricao:
          "Espaço reservado para narrar o fato, a vivência em Engenharia de Produção e o impacto na sua visão como engenheiro.",
        imagem:
          "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 02 da UNESP",
      },
      {
        id: "unesp-03",
        titulo: "Projeto 03",
        descricao:
          "Espaço reservado para narrar o fato, a vivência em Engenharia de Produção e o impacto na sua visão como engenheiro.",
        imagem:
          "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
        alt: "Imagem do Projeto 03 da UNESP",
      },
    ],
  },
];

const Projetos = () => {
  return (

      <div className="mx-auto max-w-5xl">
        {/* Cabeçalho da seção */}
        <div className="mb-16 text-center">
          <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
            04 / Projetos e Vivências
          </span>
          <h2 className="space-grotesk mt-2 text-3xl font-bold text-cor-escuro md:text-4xl">
            PROJETOS
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Experiências práticas desenvolvidas ao longo de cada etapa da minha
            trajetória formativa.
          </p>
        </div>

        {/* Containers por instituição (EM, Etec, Fatec, UNESP) */}
        <div className="flex flex-col gap-12">
          {projetosPorEtapa.map(({ id, etapa, projetos }) => (
            <div
              key={id}
              className="rounded-3xl border-2 border-escura bg-white p-6 shadow-sm md:p-10"
            >
              {/* Título do bloco (Ensino Médio, Etec, Fatec, UNESP) */}
              <h3 className="space-grotesk mb-8 border-b-2 border-slate-200 pb-4 text-left text-2xl font-bold text-cor-escuro md:text-3xl">
                {etapa}
              </h3>

              {/* Lista de projetos dentro do bloco */}
              <div className="flex flex-col gap-10">
                {projetos.map((projeto) => (
                  <article
                    key={projeto.id}
                    className="flex flex-col items-start gap-6 sm:flex-row sm:items-center md:gap-10"
                  >
                    {/* Quadrado da imagem à esquerda */}
                    <div className="h-36 w-36 shrink-0 overflow-hidden rounded-2xl border-2 border-escura bg-slate-100 shadow-sm md:h-44 md:w-44">
                      <img
                        src={projeto.imagem}
                        alt={projeto.alt}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    {/* Título e texto à direita */}
                    <div className="flex-1 text-left">
                      <h4 className="space-grotesk text-xl font-bold text-cor-escuro md:text-2xl">
                        {projeto.titulo}
                      </h4>
                      <p className="mt-3 leading-relaxed text-slate-600">
                        {projeto.descricao}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
  );
};

export default Projetos;