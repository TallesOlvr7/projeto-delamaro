import React from "react";
import { Music, Code2, Palette, UserGroup } from "lucide-react";

const gostos = [
  {
    id: "musica-percussao",
    titulo: "Música",
    descricao: "Apaixoado por ritmos que inspiram criatividade.",
    Icone: Music,
  },
  {
    id: "desenvolvimento-web",
    titulo: "Desenvolvimento Web",
    descricao: "Construção de aplicações funcionais.",
    Icone: Code2,
  },
  {
    id: "tecnologia-dados",
    titulo: "Arte",
    descricao: "Exploração de desenho e outras expressões artísticas.",
    Icone: Palette,
  },
  {
    id: "novos-desafios",
    titulo: "Trabalho em Equipe",
    descricao: "Projetos colaborativos em grupos e troca de ideias.",
    Icone: UserGroup,
  },
];

const Sobre = () => {
  return (
    <div className="mx-auto max-w-6xl space-y-20">
      {/* Cabeçalho da seção */}
      <div className="text-center">
        <span className="text-xs font-semibold tracking-widest text-slate-500">
          02 / SOBRE
        </span>
        <h2 className="space-grotesk mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
          Sobre
        </h2>
      </div>

      {/* Bloco 1: Texto à esquerda | Foto à direita */}
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12 pb-16">
        <div className="flex h-full items-start text-left">
          <div>
            <h3 className="space-grotesk mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
              MINHA HISTÓRIA
            </h3>
            <p className="mt-4 text-justify leading-relaxed text-slate-600">
              Nascido na zona rural de <strong>Cunha (SP)</strong>, sempre tive curiosidade por aprender coisas novas. Criado com forte vínculo com a arte — especialmente a música —, aprendi desde cedo a reconhecer o valor e a grandiosidade da cultura. Hoje, moro em <strong>Guaratinguetá (SP)</strong>, onde sigo ampliando minha formação acadêmica para me tornar um profissional cada vez mais qualificado.
            </p>
            <p className="mt-3 text-justify leading-relaxed text-slate-600">
             Minha caminhada educacional é fundamentada pela <strong>educação pública</strong> dede o Ensino Médio, Etec e Fatec até chegar à Engenharia de Produção na UNESP-FEG. Cada etapa amadureceu minha visão entre tecnologia, processos e gestão, base que aplico hoje na graduação, na extensão universitária e em projetos práticos.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <img
            src="CUNHA.jpg"
            alt="Ambiente de estudo e análise"
            className="h-72 w-full object-cover md:h-80"
          />
        </div>
      </div>

      {/* Bloco 2: Foto à esquerda | Texto à direita */}
      <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-12">
        <div className="order-2 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:order-1">
          <img
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
            alt="Trabalho colaborativo e desenvolvimento de ideias"
            className="h-72 w-full object-cover md:h-80"
          />
        </div>

        <div className="order-1 h-full text-left md:order-2">
          <h3 className="space-grotesk mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
            ROTINA &amp; CONHECIMENTOS
          </h3>
          <p className="mt-4 text-justify leading-relaxed text-slate-600">
Atualmente, curso Engenharia de Produção na UNESP-FEG, em Guaratinguetá, conciliando as disciplinas fundamentais da engenharia com projetos práticos. Fora da sala de aula, mantenho a música e a cultura presentes na minha rotina por meio da bateria universitária Lobateria, equilibrando o rigor analítico da formação com trabalho em equipe e criatividade.          </p>
          <p className="mt-3 text-justify leading-relaxed text-slate-600">
          Hoje, dedico minha rotina à graduação em Engenharia de Produção na UNESP, onde aplico muitos conhecimentos que adquiri ao longo da vida, como raciocínio lógico, análise de processos e desenvolvimento de soluções. Tudo isso ganha ainda mais força aliado ao trabalho em grupo, competência crucial para integrar pessoas, sistemas e recursos em busca de resultados consistentes (ABEPRO, 2008). 
          </p>
        </div>
      </div>

      {/* Bloco 3: Meus Gostos */}
      <div className="pt-4">
        <div className="text-center">
          <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
            Além da Engenharia
          </span>
          <h3 className="space-grotesk mt-2 text-2xl font-bold text-slate-900 md:text-3xl">
            MEUS GOSTOS
          </h3>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {gostos.map(({ id, titulo, descricao, Icone }) => (
            <div
              key={id}
              className="cursor-pointer bg-escuro flex flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-claro text-cor-clara">
                <Icone className="h-6 w-6 text-white" />
              </div>
              <h4 className="space-grotesk mt-4 text-lg font-bold text-white ">
                {titulo}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-white">
                {descricao}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Sobre;