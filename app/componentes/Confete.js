"use client";

import { useEffect, useState } from "react";
import ReactConfetti from "react-confetti";

export default function Confete() {
  const [dimensoes, setDimensoes] = useState(null);

  useEffect(() => {
    const atualizar = () =>
      setDimensoes({ largura: window.innerWidth, altura: window.innerHeight });
    atualizar();
    window.addEventListener("resize", atualizar);
    return () => window.removeEventListener("resize", atualizar);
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
