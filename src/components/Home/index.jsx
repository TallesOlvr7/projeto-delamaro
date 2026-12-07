import React, { useEffect, useRef, useState } from "react";

const Home = () => {
        const [mouseMexeu, setMouseMexeu] = useState(false);
    const [naHome, setNaHome] = useState(true);
    const homeRef = useRef(null);
    

    useEffect(() => {
        const elementoHome = homeRef.current;
        if (!elementoHome) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setNaHome(entry.isIntersecting);
            },
            {
                threshold: 0.3,
            }
        );

        observer.observe(elementoHome);
        return () => observer.disconnect();
    }, []);

    const mostrarBotao = mouseMexeu && naHome;
  return (
     <section
                    ref={homeRef}
                    id="home"
                    onMouseMove={() => setMouseMexeu(true)}
                    onMouseEnter={() => setMouseMexeu(true)}
                    className="relative flex min-h-[100vh] w-full scroll-mt-[20vh] flex-col justify-center gap-10 border-b border-slate-200 px-8 md:flex-row md:items-center md:justify-between md:px-16 lg:px-24"
                >
                    <div className="max-w-3xl text-left">
                        <p className="space-grotesk text-lg font-medium tracking-wide text-slate-500 md:text-xl">
                            Um pouco sobre
                        </p>
                        <h1 className="space-grotesk mt-2 text-5xl font-bold tracking-tight text-cor-escuro md:text-7xl">
                            TALLES OLIVEIRA
                        </h1>
                        <p className="space-grotesk mt-2 text-base text-slate-600 md:text-lg">
                            Venha entender minha trajetória
                        </p>
                    </div>

                    <div className="flex flex-col items-start md:items-end md:text-right">
                        <p className="space-grotesk text-sm font-medium text-slate-500 md:text-base">
                            Para mais informações profissionais
                        </p>
                        <a
                            href="https://www.linkedin.com/in/talles-oliveira-b343162b5"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="space-grotesk mt-3 inline-flex items-center gap-2 rounded bg-claro px-6 py-3 text-sm font-semibold text-white shadow-xl/20 transition-all duration-300 hover:scale-105 hover:opacity-90"
                        >
                            <span>LinkedIn</span>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="h-4 w-4"
                            >
                                <path d="M7 17 17 7" />
                                <path d="M7 7h10v10" />
                            </svg>
                        </a>
                    </div>

                    <a
                        href="#sobre"
                        aria-label="Ir para a seção Sobre"
                        className={`fixed bottom-8 left-1/2 z-40 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-slate-200 bg-claro text-cor-escuro shadow-xl/20 transition-all duration-300 hover:scale-105 hover:bg-claro ${mostrarBotao
                                ? "pointer-events-auto translate-y-0 opacity-100"
                                : "pointer-events-none translate-y-3 opacity-0"
                            }`}
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5 text-white"
                        >
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                        </svg>
                    </a>
                </section>
  )
}

export default Home;