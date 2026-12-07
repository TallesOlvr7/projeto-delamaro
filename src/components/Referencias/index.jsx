import React from "react";

const referenciasABNT = [
  {
    id: "abepro-2008",
    autor: "ASSOCIAÇÃO BRASILEIRA DE ENGENHARIA DE PRODUÇÃO (ABEPRO).",
    titulo: "Áreas e sub-áreas de Engenharia de Produção.",
    local: "Rio de Janeiro:",
    editora: "ABEPRO,",
    ano: "2008.",
  },
  {
    id: "freire-1983",
    autor: "FREIRE, Paulo.",
    titulo: "Extensão ou comunicação?",
    edicao: "8. ed.",
    local: "Rio de Janeiro:",
    editora: "Paz e Terra,",
    ano: "1983.",
  },
  {
    id: "nascimento-borges-1972",
    autor: "NASCIMENTO, Milton; BORGES, Lô.",
    titulo: "Clube da Esquina.",
    local: "Rio de Janeiro:",
    editora: "EMI-Odeon,",
    ano: "1972. 2 discos sonoros (64 min).",
  },
  {
    id: "rocha-2004",
    autor: "ROCHA, Glauber.",
    subtitulo: "Eztetyka da Fome.",
    inPrefixo: "ROCHA, Glauber.",
    titulo: "Revolução do Cinema Novo.",
    local: "São Paulo:",
    editora: "Cosac Naify,",
    ano: "2004. p. 63-67.",
  },
];

const Referencias = () => {
  return (
    <section
      id="referencias"
      className="mx-auto max-w-4xl px-6 py-20 text-left"
    >
      {/* Cabeçalho da seção */}
      <div className="mb-12">
        <span className="text-xs font-semibold tracking-widest text-slate-500 uppercase">
          Fundamentação Bibliográfica
        </span>
        <h2 className="space-grotesk mt-2 text-3xl font-bold text-cor-escuro md:text-4xl">
          REFERÊNCIAS
        </h2>
        <p className="mt-3 text-slate-600">
          Obras e documentos citados ao longo da apresentação da trajetória
          acadêmica, técnica e de extensão.
        </p>
      </div>

      {/* Lista de referências em ordem alfabética (ABNT) */}
      <ul className="space-y-6 border-t border-slate-200 pt-8">
        {referenciasABNT.map((ref) => (
          <li
            key={ref.id}
            className="pl-8 -indent-8 leading-relaxed text-slate-700"
          >
            <span>{ref.autor} </span>
            {ref.subtitulo && <span>{ref.subtitulo} </span>}
            {ref.inPrefixo && (
              <>
                <em>In</em>: <span>{ref.inPrefixo} </span>
              </>
            )}
            <strong className="font-semibold text-cor-escuro">
              {ref.titulo}
            </strong>
            {ref.edicao && <span> {ref.edicao}</span>}
            <span>
              {" "}
              {ref.local} {ref.editora} {ref.ano}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default Referencias;