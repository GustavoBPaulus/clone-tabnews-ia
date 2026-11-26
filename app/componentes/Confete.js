"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// Carrega a biblioteca de confete sob demanda, fora do bundle inicial.
const ReactConfetti = dynamic(() => import("react-confetti"), { ssr: false });

export default function Confete() {
  const [dimensoes, setDimensoes] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let quadro = null;
    const atualizar = () => {
      cancelAnimationFrame(quadro);
      quadro = requestAnimationFrame(() =>
        setDimensoes({
          largura: window.innerWidth,
          altura: window.innerHeight,
        }),
      );
    };
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => {
      cancelAnimationFrame(quadro);
      window.removeEventListener("resize", atualizar);
    };
  }, []);

  if (!dimensoes) return null;

  return (
    <ReactConfetti
      width={dimensoes.largura}
      height={dimensoes.altura}
      recycle={false}
      numberOfPieces={400}
    />
  );
}
