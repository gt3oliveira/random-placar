"use client";
import { Button } from "@/components/ui/button";
import { useRandomScores } from "@/hooks/random-scores";
import Image from "next/image";

export const ScoreCopaDoBrasil = () => {
  const { Account, Score, gerarPlacar, resetarPlacar } = useRandomScores();

  return (
    <div className="bg-black/60 py-5 w-full h-fit mt-22 space-y-2 shadow-2xl rounded-lg flex flex-col items-center text-white">
      <h1 className="text-4xl">Copa Betano do Brasil</h1>
      <h2 className="text-xl">{Account > 0 && `Partida ${Account}`}</h2>
      <div className="relative mb-6 text-black">
        <Image
          src="/score-copa-do-brasil.png"
          alt="brasileirao"
          width={450}
          height={100}
        />
        <p className="absolute top-10 left-23 text-xl text-white">Mandante</p>
        <p className="absolute top-10 right-21 text-xl text-white">Visitante</p>
        <p className="absolute top-10 left-49 text-3xl font-black text-white">
          {Score[0]}
        </p>
        <p className="absolute top-10 right-45 text-3xl font-black text-white">
          {Score[1]}
        </p>
      </div>

      <Button
        className="w-1/2 hover:ring-2 hover:ring-blue-500"
        variant={"default"}
        onClick={gerarPlacar}
        disabled={Account === 16}
      >
        {Account > 0 ? "Próximo Jogo" : "Gerar Placar"}
      </Button>
      <Button onClick={resetarPlacar} className="w-1/2" variant={"destructive"}>
        Resetar
      </Button>
    </div>
  );
};
