import { useEffect, useState } from "react";
import { Link } from "wouter";
import { CHAPTERS, MSG, whatsappLink } from "@/content";
import { EFMark, WhatsApp } from "./Marks";
import { useChapter } from "./hooks";

/** Cabeçalho fixo, trilho de capítulos (desktop), menu e CTA fixo (mobile). */
export default function Chrome({ home = true }: { home?: boolean }) {
  const { index, progress } = useChapter();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const base = home ? "" : "/";
  const chapter = CHAPTERS[home ? index : 2];

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 30);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", k);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", k);
    };
  }, [open]);

  const showBar = home && index >= 1 && index < CHAPTERS.length - 1;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 border-b ${
          scrolled || open ? "bg-ground/80 backdrop-blur-md border-[var(--rule)]" : "border-transparent"
        }`}
      >
        <div className="gut flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-3 text-ink" aria-label="Eduardo Fleury — início">
            <EFMark size={26} />
            <span className="hidden text-[13px] font-semibold tracking-[-0.01em] sm:inline" style={{ fontStretch: "118%" }}>
              Eduardo Fleury
            </span>
          </Link>

          <nav aria-label="Capítulos" className="hidden lg:block">
            <ul className="flex items-center gap-8">
              {CHAPTERS.filter((c) => c.nav).map((c) => {
                const active = home && CHAPTERS[index].id === c.id;
                return (
                  <li key={c.id}>
                    <a
                      href={`${base}#${c.id}`}
                      aria-current={active ? "true" : undefined}
                      className={`group relative flex items-baseline gap-1.5 text-[13px] transition-colors ${
                        active ? "text-ink" : "text-mute hover:text-ink"
                      }`}
                    >
                      <span className="tc !text-[10px] text-dim group-hover:text-blue-text">{c.n}</span>
                      {c.label}
                      <span
                        className={`absolute -bottom-2 left-0 h-px w-full origin-left bg-blue-hi transition-transform duration-500 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="cta cta-primary hidden !min-h-[42px] !gap-3 !px-4 !text-[13px] sm:inline-flex"
            >
              Vamos conversar
            </a>
            <button
              type="button"
              className="flex h-[42px] w-[42px] items-center justify-center border border-[var(--rule-strong)] text-ink lg:hidden"
              aria-expanded={open}
              aria-controls="menu"
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <span className="relative block h-[9px] w-4">
                <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-4 bg-current transition-all duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} />
              </span>
            </button>
          </div>
        </div>

        {/* Menu mobile: os capítulos como créditos */}
        <div id="menu" hidden={!open} className="fixed inset-x-0 bottom-0 top-[var(--header-h)] bg-ground lg:hidden">
          <nav aria-label="Menu" className="gut flex h-full flex-col justify-between overflow-y-auto pb-8 pt-6">
            <ul>
              {CHAPTERS.map((c) => (
                <li key={c.id} className="border-b border-[var(--rule)]">
                  <a href={`${base}#${c.id}`} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-4">
                    <span className="tc text-blue-text">{c.n}</span>
                    <span className="wide text-[26px] font-bold leading-none text-ink">{c.label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <a href={whatsappLink(MSG.budget)} target="_blank" rel="noopener noreferrer" className="cta cta-primary mt-8 w-full">
              Solicitar orçamento <WhatsApp />
            </a>
          </nav>
        </div>
      </header>

      {/* Trilho de capítulos — timecode discreto (desktop) */}
      {home && (
        <div aria-hidden className="pointer-events-none fixed bottom-8 left-[var(--gutter)] top-[calc(var(--header-h)+32px)] z-40 hidden w-6 flex-col items-center justify-between lg:flex">
          <span className="tc text-blue-text">{chapter.n}</span>
          <span className="relative w-px flex-1 my-4 bg-[var(--rule)]">
            <span className="absolute left-0 top-0 w-px bg-blue-hi" style={{ height: `${progress * 100}%` }} />
          </span>
          <span className="tc text-mute [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
            {chapter.label} / 08
          </span>
        </div>
      )}

      {/* CTA fixo no celular, para quem chega pelo Instagram */}
      {home && (
        <div
          className={`fixed inset-x-0 bottom-0 z-40 border-t border-[var(--rule)] bg-ground/90 p-3 backdrop-blur-md transition-transform duration-500 lg:hidden ${
            showBar ? "translate-y-0" : "translate-y-full"
          }`}
          style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom))" }}
          aria-hidden={!showBar}
        >
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={showBar ? 0 : -1}
            className="cta cta-primary w-full !min-h-[50px]"
          >
            Conversar com Eduardo <WhatsApp />
          </a>
        </div>
      )}
    </>
  );
}
