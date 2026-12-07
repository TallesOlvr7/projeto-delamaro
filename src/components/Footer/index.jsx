import React from "react";

const Footer = () => {
  return (
    <div className="mx-auto max-w-6xl">
      {/* Bloco principal de contato */}
      <div className="flex flex-col justify-between gap-8 rounded-3xl border-escuro bg-escuro p-8 text-white shadow-sm md:flex-row md:items-center md:p-10">
        <div className="max-w-xl text-left">
          <span className="text-xs font-semibold tracking-widest text-slate-300 uppercase">
            06 / Contato
          </span>
          <h2 className="space-grotesk mt-2 text-3xl font-bold md:text-4xl">
            Vamos conversar?
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-200 md:text-base">
            Aberto a trocas sobre Engenharia de Produção, projetos, extensão
            universitária e oportunidades.
          </p>
        </div>

        {/* Logos redondos de E-mail, LinkedIn e GitHub */}
        <div className="flex items-center gap-4">
          <a
            href="mailto:tallescontact@gmail.com"
            aria-label="E-mail"
            title="E-mail"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-clara bg-claro text-white transition hover:scale-105 hover:bg-slate-200"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-5 w-5"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </a>

          <a
            href="https://www.linkedin.com/in/talles-oliveira-b343162b5"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            title="LinkedIn"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-clara bg-claro text-white transition hover:scale-105 hover:bg-clara hover:text-cor-escuro"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
            </svg>
          </a>

          <a
            href="https://github.com/TallesOlvr7"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            title="GitHub"
            className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-clara bg-claro text-white transition hover:scale-105 hover:bg-clara hover:text-cor-escuro"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="h-5 w-5"
            >
              <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2Z" />
            </svg>
          </a>
        </div>
      </div>

      {/* Faixa inferior do rodapé */}
      <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t-2 border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
        <p className="space-grotesk font-semibold text-cor-escuro">
          Portfólio de Trajetória em Engenharia • UNESP
        </p>
      </div>
    </div>
  );
};

export default Footer;