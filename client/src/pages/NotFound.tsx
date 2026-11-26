import { Link } from "wouter";
import { EFMark, Arrow } from "@/film/Marks";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({ title: "Página não encontrada — Eduardo Fleury", description: "A página que você procura não existe ou foi movida.", path: "/404" });
  return (
    <main className="gut flex min-h-screen flex-col justify-center bg-ground">
      <EFMark size={40} className="text-ink" />
      <p className="serif mt-12 text-[clamp(120px,20vw,280px)] leading-[0.8] text-ink">404</p>
      <h1 className="wide mt-6 max-w-2xl text-[clamp(28px,4vw,56px)] font-extrabold leading-[0.95] text-ink">Esta cena não está no filme.</h1>
      <p className="mt-5 max-w-md text-[16px] text-mute">A página que você procura não existe ou foi movida.</p>
      <Link href="/" className="cta cta-primary mt-10 self-start">
        Voltar ao início <Arrow />
      </Link>
    </main>
  );
}
