import { Button } from "@/components/ui/button";
import { ArrowBigLeftDashIcon } from "lucide-react";
import Link from "next/link";
import { ScoreSulamericana } from "./components/score";

export default function Sulamericana() {
  return (
    <div className="bg-[url('/sudamericana.png')] relative px-5 bg-cover bg-center min-h-screen flex justify-center">
      <Button
        variant={"outline"}
        className="absolute top-5 text-white left-5 rounded-full bg-transparent"
        asChild
      >
        <Link href="/">
          <ArrowBigLeftDashIcon /> Voltar
        </Link>
      </Button>
      <ScoreSulamericana />
    </div>
  );
}
