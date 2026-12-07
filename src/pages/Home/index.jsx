import Header from "../../components/Header/index.jsx";
import Home from "../../components/Home/index.jsx";
import Sobre from "../../components/Sobre/index.jsx";
import Academica from "../../components/Academica/index.jsx";
import Projetos from "../../components/Projetos/index.jsx";
import Vivencias from "../../components/Vivencias/index.jsx";
import Footer from "../../components/Footer/index.jsx";
import Referencias from "../../components/Referencias/index.jsx";
import "../../index.css";
import React from "react";

const Page = () => {
    return (
        <div className="min-h-screen w-full bg-white text-slate-900">
            <Header />

            <main className="w-full">
                <section id="home" className="w-full scroll-mt-[20vh]">
                    <Home />
                </section>

                <section
                    id="sobre"
                    className="w-full scroll-mt-[20vh] border-b border-slate-200 bg-slate-50 px-8 py-20 md:px-16 lg:px-24"
                >
                    <Sobre />
                </section>

                <section
                    id="academica"
                    className="w-full scroll-mt-[20vh] border-b border-slate-200 bg-white px-8 py-20 md:px-16 lg:px-24"
                >
                    <Academica />
                </section>

                <section
                    id="projetos"
                    className="w-full scroll-mt-[20vh] border-b border-slate-200 bg-slate-50 px-8 py-20 md:px-16 lg:px-24"
                >
                    <Projetos />
                </section>

                <section
                    id="unesp"
                    className="flex min-h-[70vh] w-full scroll-mt-[20vh] flex-col items-center justify-center border-b border-slate-200 bg-white px-6 py-16 text-center"
                >
                    <Vivencias />
                </section>
                  <section
                    id="referencias"
                    className="flex min-h-[70vh] w-full scroll-mt-[20vh] flex-col items-center justify-center border-b border-slate-200 bg-white px-6 py-16 text-center"
                >
                    <Referencias />
                </section>

               
            </main>
             <footer
                    id="contato"
      className="w-full scroll-mt-[20vh] bg-escuro  pt-16 pb-12 md:px-16 lg:px-24"
                >
                    <Footer/>
                </footer>
        </div>
        
    );
};

export default Page;