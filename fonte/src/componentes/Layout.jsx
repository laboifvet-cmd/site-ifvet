import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import Cabecalho from "./Cabecalho.jsx";
import Rodape, { WhatsFlutuante } from "./Rodape.jsx";
import Estatisticas from "./Estatisticas.jsx";

// Anima a entrada dos elementos com a classe "revelar" quando aparecem na tela.
//
// Navegador automatizado (navigator.webdriver) fica sem a animação: robôs que
// classificam sites, como os filtros de segurança das empresas, costumam
// fotografar a página inteira de uma vez, sem rolar. Com a animação, só o
// topo aparecia e o resto da página ficava em branco na foto.
function useRevelar() {
  useEffect(() => {
    const raiz = document.documentElement;
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window) ||
      navigator.webdriver
    )
      return;
    raiz.classList.add("animar");
    const observador = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visivel");
            observador.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".revelar").forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight)
        el.classList.add("visivel");
      else observador.observe(el);
    });
    return () => observador.disconnect();
  }, []);
}

// Botão "voltar ao topo": aparece depois de rolar uma tela e meia, porque a
// página inicial é longa, principalmente no celular.
function VoltarTopo() {
  const [mostrar, setMostrar] = useState(false);
  useEffect(() => {
    const aoRolar = () => setMostrar(window.scrollY > window.innerHeight * 1.5);
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    return () => window.removeEventListener("scroll", aoRolar);
  }, []);
  if (!mostrar) return null;
  // Dentro de um <aside> nomeado, como o botão do WhatsApp (regra "region" do axe).
  return (
    <aside aria-label="Voltar ao topo">
      <button
        type="button"
        className="voltar-topo"
        aria-label="Voltar ao topo da página"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={20} aria-hidden="true" />
      </button>
    </aside>
  );
}

export default function Layout({ base = "", children }) {
  useRevelar();
  return (
    <>
      <a className="pular" href="#conteudo">
        Pular para o conteúdo
      </a>
      <Cabecalho base={base} />
      <main id="conteudo">{children}</main>
      <Rodape base={base} />
      <WhatsFlutuante />
      <VoltarTopo />
      <Estatisticas />
    </>
  );
}
