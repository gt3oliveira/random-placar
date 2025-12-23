import { Button } from "@/components/ui/button";
import { ArrowBigLeftDashIcon } from "lucide-react";
import Link from "next/link";
import { ScoreLibertadores } from "./components/score";

export default function Libertadores() {
  return (
    <div className="bg-[url('/libertadores.png')] relative px-5 bg-cover bg-center min-h-screen flex justify-center">
      <Button
        variant={"outline"}
        className="absolute top-5 text-white left-5 rounded-full bg-transparent"
        asChild
      >
        <Link href="/">
          <ArrowBigLeftDashIcon /> Voltar
        </Link>
      </Button>
      <ScoreLibertadores />
    </div>
  );
}
