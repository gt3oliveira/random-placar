"use client";

import { Button } from "@/components/ui/button";
import { useRandomScores } from "@/hooks/random-scores";
import Image from "next/image";

export const ScoreBrasileirao = () => {
  const { Account, Score, gerarPlacar, resetarPlacar } = useRandomScores();

  return (
    <div className="bg-black/50 py-5 w-full h-fit mt-22 space-y-2 shadow-2xl rounded-lg flex flex-col items-center text-white">
      <h1 className="text-4xl">Brasileirão Betano</h1>
      <h2 className="text-xl">{Account > 0 && `Partida ${Account}`}</h2>
      <div className="relative">
        <Image src="/placar.png" alt="brasileirao" width={450} height={100} />
        <p className="absolute top-13 left-23">Mandante</p>
        <p className="absolute top-13 right-25">Visitante</p>
        <p className="absolute top-13 left-51 text-2xl font-black">
          {Score[0]}
        </p>
        <p className="absolute top-13 right-51 text-2xl font-black">
          {Score[1]}
        </p>
      </div>

      <Button
        className="w-1/2 hover:ring-2 hover:ring-blue-500"
        variant={"default"}
        onClick={gerarPlacar}
        disabled={Account === 10}
      >
        {Account > 0 ? "Próximo Jogo" : "Gerar Placar"}
      </Button>
      <Button onClick={resetarPlacar} className="w-1/2" variant={"destructive"}>
        Resetar
      </Button>
    </div>
  );
};
