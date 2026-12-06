import React from "react";

const atividadesExtensao = [
  {
    id: "extensao-01",
    numero: "01",
    titulo: "Atividade Extensionista 01",
    contexto: "Extensão Universitária • UNESP",
    descricao:
      "Espaço reservado para descrever o fato concreto da atividade extensionista, como foi a atuação na prática e o que essa vivência acrescentou à sua formação como engenheiro.",
    imagem:
      "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=600&q=80",
    alt: "Imagem da Atividade Extensionista 01 na UNESP",
  },
  {
    id: "extensao-02",
    numero: "02",
    titulo: "Atividade Extensionista 02",
    contexto: "Extensão Universitária • UNESP",
    descricao:
      "Espaço reservado para relatar o desafio enfrentado, a relação com a comunidade ou o grupo envolvido e a reflexão crítica sobre o papel social da engenharia.",
    imagem:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=600&q=80",
    alt: "Imagem da Atividade Extensionista 02 na UNESP",
  },
  {
    id: "extensao-03",
    numero: "03",
    titulo: "Atividade Extensionista 03",
    contexto: "Extensão Universitária • UNESP",
    descricao:
      "Espaço reservado para conectar essa experiência às suas escolhas acadêmicas, leituras e à forma como você enxerga a aplicação prática da engenharia.",
    imagem:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=600&q=80",
    alt: "Imagem da Atividade Extensionista 03 na UNESP",
  },
];

const Unesp = () => {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Cabeçalho da seção */}
      <div className="mb-16 text-center">
        <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
          05 / UNESP • Extensão Universitária
        </span>
        <h2 className="space-grotesk mt-2 text-3xl font-bold text-cor-escuro md:text-4xl">
          UNESP
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Atividades extensionistas que aproximaram a formação em engenharia
          das demandas reais e da troca com a sociedade.
        </p>
      </div>

      {/* Grid de cards independentes */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {atividadesExtensao.map((atividade) => (
          <article
            key={atividade.id}
className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-xl shadow-black/20"
          >
            <div>
              {/* Imagem no topo com divisor escuro */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b-4 border-escura bg-slate-100">
                <img
                  src={atividade.imagem}
                  alt={atividade.alt}
                  className="h-full w-full object-cover"
                />
                <span className="space-grotesk absolute top-2 left-4 rounded-xl border-2 border-escura bg-white px-3 py-1 text-sm font-bold text-cor-escuro">
                  {atividade.numero}
                </span>
              </div>

              {/* Título e reflexão */}
              <div className="p-6 text-left">
                <h3 className="space-grotesk text-xl font-bold text-cor-escuro">
                  {atividade.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {atividade.descricao}
                </p>
              </div>
            </div>

            {/* Rodapé do card em destaque escuro */}
            <div className="border-t-2 border-escura bg-escuro px-6 py-3 text-left">
              <span className="text-xs font-semibold tracking-wider text-white uppercase">
                {atividade.contexto}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Unesp;