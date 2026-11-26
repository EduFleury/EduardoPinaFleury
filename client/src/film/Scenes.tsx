import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import {
  ABOUT,
  CONTACT,
  HERO,
  JOURNEY,
  MSG,
  POSITIONING,
  PROJECTS,
  SERVICES,
  STACK,
  whatsappLink,
} from "@/content";
import { Arrow, EFMark, WhatsApp } from "./Marks";
import { ProjectVisual, ServiceVisual } from "./Visuals";
import cut720 from "@/assets/eduardo-cut-720.webp";
import cut1200 from "@/assets/eduardo-cut-1200.webp";
import formatura from "@/assets/eduardo-formatura.webp";

const Slate = ({ n, label, en }: { n: string; label: string; en?: string }) => (
  <p className="slate tc">
    <b>{n}</b>
    <i aria-hidden />
    <span>{label}</span>
    {en && <span className="hidden text-dim sm:inline">/ {en}</span>}
  </p>
);

const Lines = ({ lines, className = "" }: { lines: string[]; className?: string }) => (
  <>
    {lines.map((l, i) => (
      <span key={l} className={`mask ${className}`}>
        <span style={{ ["--d" as string]: `${i * 90}ms` }}>{l}</span>
      </span>
    ))}
  </>
);

/* ═══════════════════ 01 — INTRODUÇÃO ═══════════════════ */

export function Hero({ ready }: { ready: boolean }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const on = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = Math.min(window.scrollY, window.innerHeight * 1.2);
        el.style.setProperty("--hy", `${y}px`);
      });
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  const point = (e: React.FocusEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    window.dispatchEvent(new CustomEvent("field:point", { detail: { x: r.left + r.width / 2, y: r.top } }));
  };
  const unpoint = () => window.dispatchEvent(new CustomEvent("field:point", { detail: null }));

  const anim = (name: string, dur: number, delay: number) =>
    ready ? { animation: `${name} ${dur}ms var(--ease) ${delay}ms both` } : { opacity: 0 };

  return (
    <section ref={ref} id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Palco: nome em tipo largo, retrato entre os planos */}
      <div className="relative h-[100svh] min-h-[620px] lg:min-h-[720px]">
        <div className="gut gut-rail absolute inset-x-0 top-[calc(var(--header-h)+18px)] z-30 flex justify-between gap-6 text-[12px] text-mute" style={anim("rise", 900, 500)}>
          <span>
            {HERO.credit} <span className="text-dim">—</span> {HERO.place}
          </span>
          <span className="hidden sm:inline">{HERO.stack}</span>
        </div>

        <h1
          id="hero-title"
          className="gut gut-rail absolute inset-x-0 top-[58%] z-[25] select-none font-extrabold uppercase leading-[0.8] text-ink sm:top-[52%] lg:top-[40%]"
          style={{ transform: "translate3d(0, calc(var(--hy, 0px) * -0.32), 0)", textShadow: "0 2px 30px rgba(7,11,20,.35)" }}
        >
          <span className="block whitespace-nowrap text-[clamp(44px,14.2vw,300px)] sm:text-[clamp(54px,15vw,300px)] lg:text-[min(12.6vw,20vh)]" style={{ ...anim("name-open", 1700, 0), fontStretch: "125%", letterSpacing: "-0.035em" }}>
            Eduardo
          </span>
          <span
            className="block whitespace-nowrap text-right text-[clamp(44px,14.2vw,300px)] sm:text-[clamp(54px,15vw,300px)] lg:text-[min(12.6vw,20vh)]"
            style={{ ...anim("name-open", 1700, 160), fontStretch: "125%", letterSpacing: "-0.035em" }}
          >
            Fleury<span className="text-blue-hi">.</span>
          </span>
          <span className="sr-only"> — desenvolvedor de software. {HERO.headline}</span>
        </h1>

        <div
          className="pointer-events-none absolute bottom-0 left-[61%] z-20 h-[70svh] sm:left-1/2 w-auto -translate-x-1/2 sm:h-[72svh] lg:h-[86svh]"
          style={{ transform: "translate3d(-50%, calc(var(--hy, 0px) * -0.06), 0)" }}
        >
          <img
            src={cut1200}
            srcSet={`${cut720} 720w, ${cut1200} 1200w`}
            sizes="(min-width: 1024px) 60vh, 70vw"
            width={1200}
            height={1540}
            alt="Eduardo Fleury, de braços cruzados, sorrindo"
            fetchPriority="high"
            decoding="async"
            className="block h-full w-auto max-w-none"
            style={anim("portrait-in", 1600, 250)}
          />
        </div>
        {/* Névoa do chão: dá leitura ao texto sobre o retrato */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[38%] bg-gradient-to-t from-ground via-ground/70 to-transparent" />

        {/* Legenda (desktop): headline à esquerda, dois caminhos à direita */}
        <div className="gut gut-rail absolute inset-x-0 bottom-10 z-30 hidden items-end justify-between gap-10 lg:flex">
          <div className="max-w-[400px]" style={anim("rise", 1000, 900)}>
            <p className="semi text-[26px] font-semibold leading-[1.12] text-ink">{HERO.headline}</p>
            <p className="mt-4 text-[14px] leading-relaxed text-mute">{HERO.lead}</p>
          </div>
          <Paths point={point} unpoint={unpoint} style={anim("rise", 1000, 1050)} />
        </div>
      </div>

      {/* Legenda (mobile/tablet) */}
      <div className="gut relative z-30 -mt-16 pb-16 lg:hidden">
        <p className="semi text-[26px] font-semibold leading-[1.12] text-ink sm:text-[32px]" style={anim("rise", 900, 700)}>
          {HERO.headline}
        </p>
        <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-mute" style={anim("rise", 900, 800)}>
          {HERO.lead}
        </p>
        <Paths point={point} unpoint={unpoint} style={anim("rise", 900, 900)} className="mt-8" />
      </div>
    </section>
  );
}

function Paths({
  point,
  unpoint,
  style,
  className = "",
}: {
  point: (e: React.FocusEvent<HTMLAnchorElement>) => void;
  unpoint: () => void;
  style: React.CSSProperties;
  className?: string;
}) {
  return (
    <ul className={`w-full border-t border-[var(--rule-strong)] lg:w-[420px] ${className}`} style={style}>
      {HERO.paths.map((p) => (
        <li key={p.href} className="border-b border-[var(--rule-strong)]">
          <a href={p.href} onFocus={point} onBlur={unpoint} className="group flex items-center justify-between gap-6 py-4">
            <span>
              <span className="tc block text-blue-text">{p.kicker}</span>
              <span className="semi mt-1.5 block text-[18px] font-semibold text-ink">{p.title}</span>
            </span>
            <span className="flex h-11 w-11 flex-none items-center justify-center border border-[var(--rule-strong)] text-ink transition-colors duration-300 group-hover:border-blue group-hover:bg-blue">
              <Arrow />
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}

/* ═══════════════════ 02 — POSICIONAMENTO ═══════════════════ */

export function Positioning() {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = POSITIONING.statement.flatMap((s) => s.t.split(" ").map((w) => ({ w, hi: !!("hi" in s && s.hi) })));

  useEffect(() => {
    const el = ref.current!;
    const spans = Array.from(el.querySelectorAll<HTMLSpanElement>("[data-w]"));
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduced ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = p * spans.length * 1.05;
      spans.forEach((s, i) => {
        const on = Math.min(1, Math.max(0, lit - i));
        s.style.opacity = String(0.16 + 0.84 * on);
      });
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  return (
    <section id="posicionamento" aria-labelledby="pos-title" className="gut gut-rail relative z-10 py-28 sm:py-40">
      <h2 id="pos-title" className="sr-only">
        Posicionamento
      </h2>
      <Slate n="02" label="Posicionamento" en="What I do" />
      <p ref={ref} className="semi mt-10 max-w-[1180px] text-[clamp(30px,4.6vw,76px)] font-semibold leading-[1.04] text-ink">
        {words.map((x, i) => (
          <span key={i} data-w className={x.hi ? "text-blue-text" : undefined} style={{ opacity: 0.16, transition: "opacity .25s linear" }}>
            {x.w}{" "}
          </span>
        ))}
      </p>

      <ol data-reveal className="mt-20 grid gap-10 sm:mt-28 md:grid-cols-3 md:gap-8">
        {POSITIONING.steps.map((s, i) => (
          <li key={s.title}>
            <div className="rule" style={{ transitionDelay: `${i * 120}ms` }} />
            <p className="serif mt-5 text-[22px] text-blue-text">{s.n}</p>
            <h3 className="wide mt-1 text-[28px] font-bold leading-none text-ink">{s.title}</h3>
            <p className="mt-4 max-w-[340px] text-[15px] leading-relaxed text-mute">{s.text}</p>
          </li>
        ))}
      </ol>

      <div className="mt-16 grid gap-6 border-t border-[var(--rule)] pt-8 md:grid-cols-2">
        {POSITIONING.audiences.map((a) => (
          <p key={a.who} className="text-[17px] leading-snug text-mute">
            <span className="serif text-[22px] text-ink">{a.who}: </span>
            {a.text}
          </p>
        ))}
      </div>
    </section>
  );
}

/* ═══════════════════ 03 — SOLUÇÕES ═══════════════════ */

export function Solutions() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const plates = SERVICES.map((s) => document.getElementById(`svc-${s.id}`)!);
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) setActive(plates.indexOf(e.target as HTMLElement));
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    plates.forEach((p) => io.observe(p));
    return () => io.disconnect();
  }, []);

  return (
    <section id="solucoes" aria-labelledby="sol-title" className="relative z-10 border-t border-[var(--rule)] bg-ground/60 py-28 sm:py-36">
      <div className="gut gut-rail">
        <Slate n="03" label="Soluções para empresas" en="Digital Solutions" />
        <h2 id="sol-title" data-reveal className="wide mt-8 max-w-[1300px] text-[clamp(36px,6.2vw,104px)] font-extrabold leading-[0.92] text-ink">
          <Lines lines={["Um site bonito não basta."]} />
          <Lines lines={["Software precisa resolver alguma coisa."]} className="text-mute" />
        </h2>
        <p className="mt-8 max-w-xl text-[16px] leading-relaxed text-mute">
          Quatro frentes, um mesmo método: entender como o seu negócio funciona antes de propor a tecnologia.
        </p>

        <div className="mt-20 grid gap-16 lg:grid-cols-12 lg:gap-10">
          {/* Índice fixo */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-[calc(var(--header-h)+48px)]">
              <ol>
                {SERVICES.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#svc-${s.id}`}
                      aria-current={active === i ? "true" : undefined}
                      className={`group flex items-baseline gap-5 border-t border-[var(--rule)] py-5 transition-colors duration-500 ${
                        active === i ? "text-ink" : "text-ghost hover:text-mute"
                      }`}
                    >
                      <span className={`tc ${active === i ? "text-blue-text" : "text-dim"}`}>{s.n}</span>
                      <span>
                        <span className="wide block text-[clamp(26px,2.6vw,42px)] font-extrabold leading-[0.95]">{s.name}</span>
                        <span className={`tc mt-2 block transition-opacity ${active === i ? "opacity-100 text-mute" : "opacity-0"}`}>{s.nameEn}</span>
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <a href={whatsappLink(MSG.budget)} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-3 text-[14px] text-mute hover:text-ink">
                <span className="ul">Não sabe por onde começar? Conte o problema.</span> <Arrow size={16} />
              </a>
            </div>
          </div>

          {/* Pranchas */}
          <div className="space-y-28 lg:col-span-7 lg:space-y-40">
            {SERVICES.map((s) => (
              <article key={s.id} id={`svc-${s.id}`} aria-labelledby={`svc-${s.id}-t`} className="scroll-mt-[calc(var(--header-h)+24px)]">
                <header className="mb-8 lg:hidden">
                  <p className="tc text-blue-text">
                    {s.n} <span className="text-dim">/ {s.nameEn}</span>
                  </p>
                  <h3 id={`svc-${s.id}-t`} className="wide mt-3 text-[34px] font-extrabold leading-[0.95] text-ink">
                    {s.name}
                  </h3>
                </header>
                <h3 className="sr-only hidden lg:block">{s.name}</h3>

                <div data-reveal>
                  <div className="shutter">
                    <ServiceVisual kind={s.visual} />
                  </div>
                  <p className="tc mt-4 text-dim">{s.caption}</p>
                </div>

                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  <div>
                    <p className="tc text-dim">O problema</p>
                    <p className="mt-3 text-[19px] leading-snug text-ink">{s.problem}</p>
                    <p className="serif mt-6 border-l border-blue-hi pl-4 text-[22px] leading-snug text-blue-text">{s.benefit}</p>
                  </div>
                  <div>
                    <p className="tc text-dim">O que eu entrego</p>
                    <ul className="mt-3">
                      {s.delivers.map((d) => (
                        <li key={d} className="flex gap-3 border-b border-[var(--rule)] py-2.5 text-[15px] text-mute">
                          <span className="mt-[9px] h-px w-3 flex-none bg-blue-hi" aria-hidden />
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                  <a href={whatsappLink(s.message)} target="_blank" rel="noopener noreferrer" className="cta cta-primary">
                    Solicitar orçamento <WhatsApp />
                  </a>
                  {s.id === "sankhya" && (
                    <Link href="/erp-sankhya" className="cta cta-line">
                      Ver trabalhos com Sankhya <Arrow />
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ 04 — TRABALHOS ═══════════════════ */

export function Work() {
  const [hover, setHover] = useState(0);
  const [open, setOpen] = useState<string | null>(PROJECTS[0].id);
  const shown = PROJECTS[hover];

  return (
    <section id="trabalhos" aria-labelledby="work-title" className="relative z-10 border-t border-[var(--rule)] py-28 sm:py-36">
      <div className="gut gut-rail">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <Slate n="04" label="Trabalhos selecionados" en="Selected work" />
            <h2 id="work-title" data-reveal className="wide mt-8 text-[clamp(36px,6.2vw,104px)] font-extrabold leading-[0.92] text-ink">
              <Lines lines={["Engenharia e negócio,"]} />
              <Lines lines={["lado a lado."]} className="text-mute" />
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-mute">
            Projetos de engenharia publicados no GitHub, customizações feitas para empresas reais e sites no ar.
          </p>
        </div>

        <div className="mt-20 grid gap-10 lg:grid-cols-12">
          {/* Preview fixo (desktop) */}
          <div className="hidden lg:col-span-6 lg:block">
            <div className="sticky top-[calc(var(--header-h)+48px)]">
              <div key={shown.id} style={{ animation: "rise .7s var(--ease) both" }}>
                <ProjectVisual kind={shown.visual} name={shown.name} domain={shown.domain} href={shown.demo?.href} />
              </div>
              <p className="tc mt-4 flex justify-between text-dim">
                <span>{shown.kind}</span>
                <span className="serif !normal-case !tracking-normal text-[18px] text-mute">{shown.n} / 05</span>
              </p>
            </div>
          </div>

          <ol className="border-t border-[var(--rule-strong)] lg:col-span-6">
            {PROJECTS.map((p, i) => {
              const isOpen = open === p.id;
              return (
                <li key={p.id} className="border-b border-[var(--rule-strong)]" onMouseEnter={() => setHover(i)}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`prj-${p.id}`}
                      onFocus={() => setHover(i)}
                      onClick={() => {
                        setHover(i);
                        setOpen(isOpen ? null : p.id);
                      }}
                      className="group flex w-full items-baseline gap-5 py-6 text-left"
                    >
                      <span className="tc w-6 flex-none text-blue-text">{p.n}</span>
                      <span className="flex-1">
                        <span className={`wide block text-[clamp(28px,3.4vw,54px)] font-extrabold leading-[0.95] transition-colors duration-300 ${hover === i || isOpen ? "text-ink" : "text-mute"} group-hover:text-ink`}>
                          {p.name}
                        </span>
                        <span className="tc mt-2 block text-dim">{p.kind}</span>
                      </span>
                      <span className={`flex-none text-mute transition-transform duration-500 ${isOpen ? "rotate-45" : ""}`} aria-hidden>
                        <svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="1.4"><path d="M9 1v16M1 9h16" /></svg>
                      </span>
                    </button>
                  </h3>
                  <div id={`prj-${p.id}`} hidden={!isOpen} className="pb-10 pl-11">
                    <div className="mb-8 lg:hidden">
                      <ProjectVisual kind={p.visual} name={p.name} domain={p.domain} href={p.demo?.href} />
                    </div>
                    <dl className="grid gap-6 sm:grid-cols-2">
                      {[
                        ["Contexto", p.context],
                        ["Problema", p.problem],
                        ["Minha contribuição", p.contribution],
                        ["Solução", p.solution],
                      ].map(([k, v]) => (
                        <div key={k}>
                          <dt className="tc text-dim">{k}</dt>
                          <dd className="mt-2 text-[15px] leading-relaxed text-[#c9d1e0]">{v}</dd>
                        </div>
                      ))}
                    </dl>
                    <p className="mt-6 text-[14px] text-mute">
                      <span className="tc mr-3 text-dim">Stack</span>
                      {p.stack.join(" · ")}
                    </p>
                    <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3 text-[14px] font-semibold text-ink">
                      {p.demo &&
                        (p.demo.internal ? (
                          <Link href={p.demo.href} className="inline-flex items-center gap-2">
                            <span className="ul">{p.demo.label}</span> <Arrow up size={14} />
                          </Link>
                        ) : (
                          <a href={p.demo.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                            <span className="ul">{p.demo.label}</span> <Arrow up size={14} />
                          </a>
                        ))}
                      {p.code && (
                        <a href={p.code} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2">
                          <Github size={15} strokeWidth={1.5} /> <span className="ul">Código no GitHub</span>
                        </a>
                      )}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ 05 — TRAJETÓRIA ═══════════════════ */

export function Journey() {
  const outer = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const el = outer.current;
      if (!el || el.offsetParent === null) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(0.999, Math.max(0, -r.top / span));
      setStep(Math.floor(p * JOURNEY.length));
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
    };
  }, []);

  const go = (i: number) => {
    const el = outer.current!;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + (span * (i + 0.5)) / JOURNEY.length });
  };

  return (
    <section id="trajetoria" aria-labelledby="jour-title" className="relative z-10 border-t border-[var(--rule)]">
      <h2 id="jour-title" className="sr-only">
        Trajetória profissional
      </h2>

      {/* Arquivo cronológico (desktop): rolagem passa ano a ano */}
      <div ref={outer} className="hidden lg:block" style={{ height: `${JOURNEY.length * 85 + 15}vh` }}>
        <div className="gut gut-rail sticky top-0 flex h-[100svh] flex-col pb-10 pt-[calc(var(--header-h)+36px)]">
          <div className="flex items-center justify-between">
            <Slate n="05" label="Trajetória" en="Engineering background" />
            <p className="tc text-dim">Ambientes corporativos · 2019 — hoje</p>
          </div>

          <div className="relative mt-6 flex-1">
            {JOURNEY.map((j, i) => {
              const state = i === step ? "now" : i < step ? "past" : "next";
              return (
                <article
                  key={j.year}
                  aria-hidden={state !== "now"}
                  className="absolute inset-0 grid grid-cols-12 items-center gap-10 transition-[opacity,transform] duration-700"
                  style={{
                    opacity: state === "now" ? 1 : 0,
                    transform: state === "now" ? "none" : state === "past" ? "translateY(-40px)" : "translateY(40px)",
                    pointerEvents: state === "now" ? "auto" : "none",
                    transitionTimingFunction: "var(--ease)",
                  }}
                >
                  <div className="col-span-5">
                    {j.prev && (
                      <p className="serif flex items-center gap-4 text-[clamp(32px,3.6vw,56px)] leading-none text-dim">
                        <span className="h-px w-16 bg-[var(--rule-strong)]" aria-hidden />
                        {j.prev}
                      </p>
                    )}
                    <p className="serif mt-2 text-[clamp(120px,15vw,260px)] leading-[0.82] text-ink">{j.year}</p>
                  </div>
                  <div className="col-span-7 max-w-[640px]">
                    <p className="wide text-[clamp(26px,2.4vw,38px)] font-extrabold leading-none text-ink">{j.org}</p>
                    <p className="serif mt-3 text-[clamp(24px,2.2vw,34px)] leading-tight text-blue-text">{j.role}</p>
                    <p className="mt-5 text-[16px] leading-relaxed text-[#c9d1e0]">{j.text}</p>
                    <ul className="mt-5 space-y-2">
                      {j.points.map((pt) => (
                        <li key={pt} className="flex gap-3 text-[14px] text-mute">
                          <span className="mt-[9px] h-px w-3 flex-none bg-blue-hi" aria-hidden />
                          {pt}
                        </li>
                      ))}
                    </ul>
                    {j.also && <p className="tc mt-6 text-blue-text">+ {j.also}</p>}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Trilho de anos — também é onde as luzes se alinham */}
          <div id="journey-rail" className="relative mt-6 h-12">
            <div className="absolute inset-x-0 top-1/2 h-px bg-[var(--rule-strong)]" aria-hidden />
            <ol className="relative flex h-full items-center justify-between">
              {JOURNEY.map((j, i) => (
                <li key={j.year}>
                  <button
                    type="button"
                    onClick={() => go(i)}
                    aria-label={`Ir para ${j.year} — ${j.org}`}
                    aria-current={i === step ? "step" : undefined}
                    className="group flex items-center gap-3 bg-ground px-3"
                  >
                    <span className={`h-2 w-2 transition-colors ${i === step ? "bg-blue-hi" : "bg-dim group-hover:bg-mute"}`} />
                    <span className={`serif text-[20px] transition-colors ${i === step ? "text-ink" : "text-dim group-hover:text-mute"}`}>{j.year}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* Versão empilhada (mobile/tablet) */}
      <div className="gut py-28 lg:hidden">
        <Slate n="05" label="Trajetória" />
        <ol className="mt-12">
          {JOURNEY.map((j) => (
            <li key={j.year} data-reveal className="border-t border-[var(--rule-strong)] py-10">
              <p className="serif text-[96px] leading-[0.85] text-ink sm:text-[128px]">{j.year}</p>
              <p className="wide mt-6 text-[26px] font-extrabold leading-none text-ink">{j.org}</p>
              <p className="serif mt-2 text-[24px] text-blue-text">{j.role}</p>
              <p className="mt-4 text-[15px] leading-relaxed text-[#c9d1e0]">{j.text}</p>
              <ul className="mt-4 space-y-2">
                {j.points.map((pt) => (
                  <li key={pt} className="flex gap-3 text-[14px] text-mute">
                    <span className="mt-[9px] h-px w-3 flex-none bg-blue-hi" aria-hidden />
                    {pt}
                  </li>
                ))}
              </ul>
              {j.also && <p className="tc mt-5 text-blue-text">+ {j.also}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ═══════════════════ 06 — ENGENHARIA ═══════════════════ */

export function Engineering() {
  return (
    <section id="engenharia" aria-labelledby="eng-title" className="gut gut-rail relative z-10 border-t border-[var(--rule)] py-28 sm:py-36">
      <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
        <div>
          <Slate n="06" label="Tecnologia e engenharia" en="Technology" />
          <h2 id="eng-title" data-reveal className="wide mt-8 text-[clamp(36px,6.2vw,104px)] font-extrabold leading-[0.92] text-ink">
            <Lines lines={["Ferramentas escolhidas"]} />
            <Lines lines={["pelo problema."]} className="text-mute" />
          </h2>
        </div>
        <p className="max-w-sm text-[15px] leading-relaxed text-mute">
          Em branco, o que uso todos os dias. Em cinza, o que domino e aplico quando o projeto pede.
        </p>
      </div>

      <ol className="mt-20 border-t border-[var(--rule-strong)]">
        {STACK.map((g, i) => (
          <li key={g.id} data-reveal className="group grid gap-4 border-b border-[var(--rule-strong)] py-8 transition-colors duration-500 hover:bg-white/[0.015] lg:grid-cols-12 lg:items-baseline lg:gap-8">
            <p className="tc text-dim lg:col-span-1">0{i + 1}</p>
            <h3 className="serif text-[30px] leading-none text-mute transition-colors duration-500 group-hover:text-blue-text lg:col-span-3">{g.name}</h3>
            <p className="wide text-[clamp(24px,2.5vw,40px)] font-extrabold leading-[1.05] text-ink lg:col-span-5">{g.primary.join(" / ")}</p>
            <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[14px] text-mute lg:col-span-3">
              {g.secondary.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}

/* ═══════════════════ 07 — SOBRE ═══════════════════ */

export function About() {
  return (
    <section id="sobre" aria-labelledby="about-title" className="gut gut-rail relative z-10 border-t border-[var(--rule)] py-28 sm:py-36">
      <Slate n="07" label="Sobre" en="About" />
      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16">
        <figure data-reveal className="lg:col-span-5">
          <div className="shutter frame overflow-hidden p-0">
            <img src={formatura} width={900} height={1100} loading="lazy" decoding="async" alt="Eduardo Fleury na formatura de Sistemas de Informação da UFG, segurando o certificado" className="block aspect-[4/5] w-full object-cover object-[50%_30%]" />
          </div>
          <figcaption className="tc mt-4 flex justify-between text-dim">
            <span>Formatura — UFG</span>
            <span>Sistemas de Informação</span>
          </figcaption>
        </figure>
        <div className="lg:col-span-7 lg:pt-8">
          <h2 id="about-title" data-reveal className="serif text-[clamp(38px,4.8vw,76px)] leading-[1.02] text-ink">
            <Lines lines={[`“${ABOUT.quote}”`]} />
          </h2>
          <div className="mt-10 max-w-[620px] space-y-5 text-[17px] leading-relaxed text-[#c9d1e0]">
            {ABOUT.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <dl className="mt-12 grid gap-6 border-t border-[var(--rule-strong)] pt-8 sm:grid-cols-3">
            {ABOUT.traits.map((t) => (
              <div key={t.k}>
                <dt className="wide text-[18px] font-bold text-ink">{t.k}</dt>
                <dd className="mt-2 text-[14px] leading-relaxed text-mute">{t.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ 08 — CONTATO ═══════════════════ */

export function Contact() {
  const channels = [
    { k: "WhatsApp", v: CONTACT.phoneDisplay, href: whatsappLink(), icon: <WhatsApp size={18} /> },
    { k: "E-mail", v: CONTACT.email, href: `mailto:${CONTACT.email}`, icon: <Mail size={18} strokeWidth={1.5} /> },
    { k: "LinkedIn", v: "Eduardo Fleury", href: CONTACT.linkedin, icon: <Linkedin size={18} strokeWidth={1.5} /> },
    { k: "GitHub", v: "EduFleury", href: CONTACT.github, icon: <Github size={18} strokeWidth={1.5} /> },
  ];
  return (
    <section id="contato" aria-labelledby="contact-title" className="gut gut-rail relative z-10 flex min-h-[100svh] items-center border-t border-[var(--rule)] py-28">
      <div className="grid w-full gap-12 lg:grid-cols-12 lg:items-center">
        <div aria-hidden className="order-first mx-auto w-[56vw] max-w-[480px] lg:order-last lg:col-span-5 lg:w-full">
          <div id="ef-anchor" className="aspect-square w-full" />
        </div>
        <div className="lg:col-span-7">
          <Slate n="08" label="Contato" en="Let's build something" />
          <h2 id="contact-title" data-reveal className="wide mt-8 text-[clamp(40px,6.4vw,112px)] font-extrabold leading-[0.9] text-ink">
            <Lines lines={["Seu próximo projeto"]} />
            <Lines lines={["começa com uma"]} />
            <Lines lines={["boa conversa."]} className="text-blue-text" />
          </h2>
          <p className="mt-8 max-w-lg text-[17px] leading-relaxed text-mute">
            Conte o desafio da sua empresa em poucas linhas. Eu respondo com perguntas, um caminho e uma proposta.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="cta cta-primary">
              Vamos conversar <WhatsApp />
            </a>
            <a href={whatsappLink(MSG.budget)} target="_blank" rel="noopener noreferrer" className="cta cta-line">
              Solicitar orçamento <Arrow />
            </a>
          </div>

          <ul className="mt-14 grid border-t border-[var(--rule-strong)] sm:grid-cols-2">
            {channels.map((c) => (
              <li key={c.k} className="border-b border-[var(--rule-strong)] sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                <a
                  href={c.href}
                  target={c.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-5"
                >
                  <span className="text-mute transition-colors group-hover:text-blue-text">{c.icon}</span>
                  <span className="min-w-0 flex-1">
                    <span className="tc block text-dim">{c.k}</span>
                    <span className="mt-1 block text-[15px] text-ink [overflow-wrap:anywhere]">{c.v}</span>
                  </span>
                  <Arrow up size={14} className="text-dim group-hover:text-ink" />
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-8 text-[14px] text-mute">
            <span className="serif text-[19px] text-ink">Recrutador ou empresa de tecnologia? </span>
            <a href={CONTACT.cv} download className="ul inline-flex items-center gap-1.5 text-ink">
              <Download size={14} strokeWidth={1.6} /> Baixar currículo (PDF)
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}

/* ═══════════════════ CRÉDITOS ═══════════════════ */

export function Credits() {
  const year = new Date().getFullYear();
  return (
    <footer className="gut gut-rail relative z-10 border-t border-[var(--rule)] py-16">
      <div className="grid gap-10 text-[13px] md:grid-cols-4">
        <div className="flex items-start gap-3 text-ink">
          <EFMark size={30} />
          <span className="wide text-[15px] font-bold leading-tight">
            Eduardo
            <br />
            Fleury
          </span>
        </div>
        <dl className="space-y-4">
          <div>
            <dt className="tc text-dim">Direção, design e código</dt>
            <dd className="mt-1 text-mute">Eduardo Fleury</dd>
          </div>
          <div>
            <dt className="tc text-dim">Fotografia</dt>
            <dd className="mt-1 text-mute">Acervo pessoal</dd>
          </div>
        </dl>
        <dl className="space-y-4">
          <div>
            <dt className="tc text-dim">Tipografia</dt>
            <dd className="mt-1 text-mute">Archivo · Instrument Serif · JetBrains Mono</dd>
          </div>
          <div>
            <dt className="tc text-dim">Locação</dt>
            <dd className="mt-1 text-mute">{CONTACT.location}</dd>
          </div>
        </dl>
        <nav aria-label="Rodapé">
          <ul className="space-y-2 text-mute">
            <li><a href="/#solucoes" className="hover:text-ink">Soluções</a></li>
            <li><a href="/#trabalhos" className="hover:text-ink">Trabalhos</a></li>
            <li><Link href="/erp-sankhya" className="hover:text-ink">Personalização Sankhya</Link></li>
            <li><a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ink">Instagram</a></li>
            <li><a href={CONTACT.cv} download className="hover:text-ink">Currículo (PDF)</a></li>
          </ul>
        </nav>
      </div>
      <p className="tc mt-14 flex flex-col justify-between gap-2 text-dim sm:flex-row">
        <span>© {year} {CONTACT.fullName}</span>
        <span>Fim.</span>
      </p>
    </footer>
  );
}
