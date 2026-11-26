import { useEffect, useState } from "react";
import Chrome from "@/film/Chrome";
import NightField from "@/film/NightField";
import { EFMark } from "@/film/Marks";
import { About, Contact, Credits, Engineering, Hero, Journey, Positioning, Solutions, Work } from "@/film/Scenes";
import { useReveal } from "@/film/hooks";
import { usePageMeta } from "@/hooks/usePageMeta";

const SEEN = "ef:seen";

function shouldPlayLoader() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(SEEN);
  } catch {
    return false;
  }
}

/** Plano um: as luzes da cidade acendem; o timecode corre; a cortina sobe. */
function Loader({ onDone }: { onDone: () => void }) {
  const [tc, setTc] = useState(0);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const start = performance.now();
    let raf = requestAnimationFrame(function tick(now) {
      const t = now - start;
      setTc(t);
      if (t < 1350) raf = requestAnimationFrame(tick);
      else {
        setLeaving(true);
        setTimeout(onDone, 750);
      }
    });
    try {
      sessionStorage.setItem(SEEN, "1");
    } catch {
      /* sem storage */
    }
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  const f = Math.floor((tc / 1000) * 24);
  const code = `00:00:${String(Math.floor(f / 24)).padStart(2, "0")}:${String(f % 24).padStart(2, "0")}`;
  return (
    <div
      aria-hidden
      className="gut gut-rail pointer-events-none fixed inset-0 z-[70] flex flex-col justify-between pb-[var(--gutter)] pt-[calc(var(--header-h)+24px)] text-ink"
      style={{
        opacity: leaving ? 0 : 1,
        transform: leaving ? "translateY(-12px)" : "none",
        transition: "opacity .7s ease, transform .7s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <span className="tc text-mute">Goiânia — noite</span>
      <div className="flex items-center gap-4">
        <EFMark size={40} />
        <span className="wide text-[22px] font-bold">Eduardo Fleury</span>
      </div>
      <span className="tc flex justify-between text-mute">
        <span>Acendendo as luzes</span>
        <span className="text-blue-text">{code}</span>
      </span>
    </div>
  );
}

export default function Home() {
  usePageMeta({
    title: "Eduardo Fleury — Engenharia de software com visão de negócio",
    description:
      "Desenvolvedor Java full stack em Goiânia. Sites e landing pages, software sob medida, personalização do ERP Sankhya, integrações e automação para empresas.",
    path: "/",
  });
  const [loader] = useState(shouldPlayLoader);
  const [ready, setReady] = useState(!loader);
  useReveal([ready]);

  return (
    <>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <NightField loader={loader} />
      <div className="grain" aria-hidden />
      {loader && !ready && <Loader onDone={() => setReady(true)} />}
      <Chrome />
      <main id="conteudo">
        <Hero ready={ready} />
        <Positioning />
        <Solutions />
        <Work />
        <Journey />
        <Engineering />
        <About />
        <Contact />
      </main>
      <Credits />
    </>
  );
}
