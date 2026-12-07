import React from "react";

const vivenciasPessoais = [
  {
    id: "vivencia-01",
    numero: "01",
    titulo: "Ritmo, Sincronia e Coletivo",
    contexto: "Bateria Universitária • Lobateria Show",
    descricao:
      "Participar da bateria universitária exige escuta ativa, disciplina nos ensaios e sincronia entre dezenas de pessoas com funções diferentes. Na Engenharia de Produção, essa vivência se traduz na compreensão de que um sistema só performa bem quando cada etapa opera em ritmo alinhado e com comunicação clara.",
    imagem:
      "https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?auto=format&fit=crop&w=600&q=80",
    alt: "Trabalho em equipe e sincronia musical",
  },
  {
    id: "vivencia-02",
    numero: "02",
    titulo: "Arte, Harmonia e Construção Coletiva",
    contexto: "Música & Cultura • Clube da Esquina",
    descricao:
      "Ouvir e analisar obras como o álbum Clube da Esquina (NASCIMENTO; BORGES, 1972) mostra como diferentes estilos, instrumentos e visões individuais podem se articular em um projeto coeso, sem anular a identidade de cada parte. Na Engenharia de Produção, essa sensibilidade artística reforça a capacidade de enxergar padrões, equilibrar variáveis distintas e integrar pessoas em torno de um resultado harmônico e bem estruturado.",
    imagem:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=600&q=80",
    alt: "Música, arte e construção coletiva",
  },
  {
    id: "vivencia-03",
    numero: "03",
    titulo: "Planejamento, Estética e Execução",
    contexto: "Organização Pessoal • Criação & Projetos",
    descricao:
      "Conciliar estudos, criação visual e desenvolvimento de aplicações pessoais ensinou a transformar ideias soltas em entregas estruturadas. Organizar prazos, cuidar dos detalhes e adaptar planos diante de imprevistos moldaram minha forma prática e analítica de conduzir projetos na engenharia.",
    imagem:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=600&q=80",
    alt: "Planejamento e organização de projetos",
  },
];

const Vivencias = () => {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Cabeçalho da seção */}
      <div className="mb-16 text-center">
        <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
          05 / Vida Pessoal & Formação
        </span>
        <h2 className="space-grotesk mt-2 text-3xl font-bold text-cor-escuro md:text-4xl">
          VIVÊNCIAS QUE MOLDAM O ENGENHEIRO
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-slate-600">
          Experiências fora da grade curricular que fortaleceram minha visão de
          processos, trabalho em equipe e sensibilidade criativa.
        </p>
      </div>

      {/* Grid de cards independentes */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {vivenciasPessoais.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-300 bg-white shadow-xl shadow-black/20"
          >
            <div>
              {/* Imagem no topo com divisor escuro */}
              <div className="relative aspect-[4/3] w-full overflow-hidden border-b-4 border-escura bg-slate-100">
                <img
                  src={item.imagem}
                  alt={item.alt}
                  className="h-full w-full object-cover"
                />
                <span className="space-grotesk absolute top-2 left-4 rounded-xl border-2 border-escura bg-white px-3 py-1 text-sm font-bold text-cor-escuro">
                  {item.numero}
                </span>
              </div>

              {/* Título e reflexão */}
              <div className="p-6 text-left">
                <h3 className="space-grotesk text-xl font-bold text-cor-escuro">
                  {item.titulo}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {item.descricao}
                </p>
              </div>
            </div>

            {/* Rodapé do card em destaque escuro */}
            <div className="border-t-2 border-escura bg-escuro px-6 py-3 text-left">
              <span className="text-xs font-semibold tracking-wider text-white uppercase">
                {item.contexto}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Vivencias;