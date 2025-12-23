import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex justify-center flex-col items-center space-y-5 text-center h-screen bg-black/50">
      <Image
        src="/random-score.png"
        alt="Random Score Logo"
        width={160}
        height={160}
      />
      <h1 className="text-white text-4xl font-black">Gerador de placares</h1>
      <div className="flex flex-col gap-3 w-96 text-white">
        <Button variant={"outline"} className="bg-transparent" asChild>
          <Link href={"/cariocao"}>Campeonato Carioca</Link>
        </Button>
        <Button variant={"outline"} className="bg-transparent" asChild>
          <Link href={"/brasileirao"}>Brasileiro Betano</Link>
        </Button>
        <Button variant={"outline"} className="bg-transparent" asChild>
          <Link href={"/copa-do-brasil"}>Copa do Brasil</Link>
        </Button>
        <Button variant={"outline"} className="bg-transparent" asChild>
          <Link href={"/libertadores"}>Copa Libertadores da América</Link>
        </Button>
        <Button variant={"outline"} className="bg-transparent" asChild>
          <Link href={"/sulamericana"}>Copa Sul-americana</Link>
        </Button>
      </div>
    </div>
  );
}
