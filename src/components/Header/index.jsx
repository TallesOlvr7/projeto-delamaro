import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import "../../index.css";

const links = [
    { id: "home", label: "HOME" },
    { id: "sobre", label: "SOBRE" },
    { id: "academica", label: "VIDA ACADEMICA" },
    { id: "projetos", label: "PROJETOS" },
    { id: "unesp", label: "UNESP" },
    { id: "contato", label: "CONTATO" },
    { id: "referencias", label: "REFERENCIAS" }
];

const Header = () => {
    const [secaoAtiva, setSecaoAtiva] = useState("home");
    const bloqueioScrollRef = useRef(false);
    const timeoutRef = useRef(null);

    useEffect(() => {
        const secoes = links
            .map((item) => document.getElementById(item.id))
            .filter(Boolean);

        if (!secoes.length) return;

        let frameId = null;

        const atualizarSecaoPorScroll = () => {
            if (bloqueioScrollRef.current) return;

            const linhaCorte = window.innerHeight * 0.3;
            let atual = secoes[0].id;

            for (const secao of secoes) {
                const rect = secao.getBoundingClientRect();
                if (rect.top <= linhaCorte) {
                    atual = secao.id;
                }
            }

            const chegouAoFim =
                window.innerHeight + window.scrollY >=
                document.documentElement.scrollHeight - 30;

            if (chegouAoFim) {
                atual = secoes[secoes.length - 1].id;
            }

            setSecaoAtiva((prev) => (prev === atual ? prev : atual));
        };

        const agendarAtualizacao = () => {
            if (frameId !== null || bloqueioScrollRef.current) return;
            frameId = window.requestAnimationFrame(() => {
                atualizarSecaoPorScroll();
                frameId = null;
            });
        };

        atualizarSecaoPorScroll();
        window.addEventListener("scroll", agendarAtualizacao, { passive: true });
        window.addEventListener("resize", agendarAtualizacao);

        return () => {
            window.removeEventListener("scroll", agendarAtualizacao);
            window.removeEventListener("resize", agendarAtualizacao);
            if (frameId !== null) window.cancelAnimationFrame(frameId);
            if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
        };
    }, []);

    const handleCliqueLink = (e, id) => {
        e.preventDefault();
        setSecaoAtiva(id);

        const alvo = document.getElementById(id);
        if (!alvo) return;

        bloqueioScrollRef.current = true;
        if (timeoutRef.current) window.clearTimeout(timeoutRef.current);

        alvo.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", `#${id}`);

        timeoutRef.current = window.setTimeout(() => {
            bloqueioScrollRef.current = false;
        }, 700);
    };

    const foraDaHome = secaoAtiva !== "home";

    return (
        <header className="pointer-events-none fixed top-0 left-0 z-50 w-full">
            <nav
                aria-label="Navegação principal"
                className={`pointer-events-auto flex h-[15vh] w-full items-center justify-end px-4 transition-colors duration-300 ${
                    foraDaHome
                        ? " border-escuro bg-escuro shadow-sm"
                        : "bg-transparent"
                }`}
            >
                <ul className="mr-8 flex flex-wrap items-center justify-center gap-2 text-cor-clara">
                    {links.map((link) => {
                        const ativa = secaoAtiva === link.id;

                        return (
                            <li key={link.id} className="relative px-4 py-2">
                                {ativa && (
                                    <motion.span
                                        layoutId="bgAtivo"
                                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                        className={`absolute inset-0 rounded-xl ${
                                            foraDaHome ? "bg-claro" : "bg-escuro"
                                        }`}
                                    />
                                )}

                                <a
                                    href={`#${link.id}`}
                                    onClick={(e) => handleCliqueLink(e, link.id)}
                                    className={`space-grotesk relative z-10 transition-colors ${
                                        ativa
                                            ? "font-semibold text-white"
                                            : foraDaHome
                                              ? "text-white/80 hover:text-white"
                                              : "text-cor-escuro hover-claro"
                                    }`}
                                >
                                    {link.label}
                                </a>
                            </li>
                        );
                    })}
                </ul>
            </nav>
        </header>
    );
};

export default Header;