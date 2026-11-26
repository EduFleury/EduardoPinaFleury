import { Link } from "wouter";
import Chrome from "@/film/Chrome";
import { Credits } from "@/film/Scenes";
import { Arrow, WhatsApp } from "@/film/Marks";
import { Window } from "@/film/Visuals";
import { useReveal } from "@/film/hooks";
import { usePageMeta } from "@/hooks/usePageMeta";
import { whatsappLink } from "@/content";
import DashExpedicao from "@/assets/DashSankhyaExpedicao.webp";
import DashGrafico from "@/assets/DashGraficoExpedicao.webp";
import TelaPersonalizada from "@/assets/telaPersonalizadaSankhya.webp";
import TelaProducao from "@/assets/TelaProducaoPersonalizada.webp";
import ThumbDash from "@/assets/ThumbDash.webp";
import ThumbProducao from "@/assets/ThumbProducao.webp";
import VideoDash from "@/assets/demo-dashboard.mp4";
import VideoProducao from "@/assets/demo-producao.mp4";

const MSG = "Olá, Eduardo! Vi sua página sobre Sankhya e quero conversar sobre uma personalização.";

const SIGNS = [
  "A equipe mantém planilhas paralelas porque o ERP não mostra o que ela precisa.",
  "Um relatório importante depende de alguém montar à mão toda semana.",
  "O processo da empresa tem regras que a tela padrão não contempla.",
  "Os mesmos dados são digitados em mais de um sistema.",
];

const CAPS = [
  ["Telas personalizadas", "Interfaces em Angular para processos que a tela padrão não atende."],
  ["Ações e regras em Java", "Regras de negócio, validações e ações executadas dentro do ERP."],
  ["Integrações", "Comunicação do Sankhya com outros sistemas da empresa."],
  ["Dashboards", "Painéis em HTML, JSP e JavaScript para acompanhar a operação."],
  ["Relatórios", "Relatórios gerenciais sob demanda em iReport."],
  ["Consultas e dados", "Queries otimizadas e manipulação de dados no Oracle."],
];

const DEMOS = [
  {
    t: "Dashboard de expedição",
    d: "Painel de acompanhamento da expedição, com indicadores e gráficos para a equipe enxergar o andamento da operação.",
    video: VideoDash,
    poster: ThumbDash,
    shots: [
      { src: DashExpedicao, alt: "Dashboard de expedição com indicadores", w: 1600, h: 770 },
      { src: DashGrafico, alt: "Gráfico do dashboard de expedição", w: 1527, h: 653 },
    ],
    stack: "HTML · JSP · JavaScript · SQL",
  },
  {
    t: "Tela de produção personalizada",
    d: "Tela desenvolvida para o processo de produção da empresa, com validações e regras específicas da operação.",
    video: VideoProducao,
    poster: ThumbProducao,
    shots: [
      { src: TelaProducao, alt: "Tela de produção personalizada no Sankhya", w: 1411, h: 915 },
      { src: TelaPersonalizada, alt: "Tela personalizada em Angular para o Sankhya", w: 1600, h: 528 },
    ],
    stack: "Angular · Java · Oracle",
  },
];

export default function ERPSankhya() {
  usePageMeta({
    title: "Personalização Sankhya — Eduardo Fleury",
    description:
      "Personalização do ERP Sankhya em Goiânia: telas em Angular, regras e ações em Java, integrações, dashboards e relatórios.",
    path: "/erp-sankhya",
  });
  useReveal();

  return (
    <>
      <a href="#conteudo" className="skip">
        Pular para o conteúdo
      </a>
      <div className="grain" aria-hidden />
      <Chrome home={false} />
      <main id="conteudo" className="relative z-10">
        <section className="gut pb-24 pt-[calc(var(--header-h)+64px)] sm:pb-32">
          <nav aria-label="Trilha" className="tc text-dim">
            <Link href="/" className="hover:text-ink">Início</Link> <span className="mx-2">/</span>
            <a href="/#solucoes" className="hover:text-ink">Soluções</a> <span className="mx-2">/</span>
            <span className="text-mute">ERP Sankhya</span>
          </nav>
          <h1 data-reveal className="wide mt-10 max-w-[1300px] text-[clamp(40px,7vw,120px)] font-extrabold leading-[0.9] text-ink">
            <span className="mask"><span>O Sankhya funcionando</span></span>
            <span className="mask"><span style={{ ["--d" as string]: "90ms" }}>do jeito que a sua</span></span>
            <span className="mask"><span style={{ ["--d" as string]: "180ms" }} className="text-blue-text">operação funciona.</span></span>
          </h1>
          <p className="mt-10 max-w-2xl text-[17px] leading-relaxed text-mute">
            De 2022 a 2025 desenvolvi customizações sobre o ERP Sankhya: telas, regras de negócio, integrações, dashboards e
            relatórios para processos reais de empresas. Hoje ofereço esse trabalho diretamente.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink(MSG)} target="_blank" rel="noopener noreferrer" className="cta cta-primary">
              Falar sobre o meu Sankhya <WhatsApp />
            </a>
            <a href="#demonstracoes" className="cta cta-line">
              Ver demonstrações <Arrow />
            </a>
          </div>
        </section>

        <section aria-labelledby="sinais" className="gut border-t border-[var(--rule)] py-24 sm:py-32">
          <div className="grid gap-12 lg:grid-cols-12">
            <h2 id="sinais" className="serif text-[clamp(34px,4vw,60px)] leading-[1.02] text-ink lg:col-span-5">
              Sinais de que o seu ERP precisa de ajuste.
            </h2>
            <ol className="border-t border-[var(--rule-strong)] lg:col-span-7">
              {SIGNS.map((s, i) => (
                <li key={s} className="flex gap-6 border-b border-[var(--rule-strong)] py-6">
                  <span className="tc text-blue-text">0{i + 1}</span>
                  <span className="text-[18px] leading-snug text-ink">{s}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="caps" className="gut border-t border-[var(--rule)] py-24 sm:py-32">
          <h2 id="caps" className="wide max-w-4xl text-[clamp(32px,5vw,80px)] font-extrabold leading-[0.92] text-ink">
            Do dado no Oracle à tela que a equipe usa.
          </h2>
          <ul className="mt-16 grid border-l border-t border-[var(--rule-strong)] sm:grid-cols-2 lg:grid-cols-3">
            {CAPS.map(([t, d], i) => (
              <li key={t} className="border-b border-r border-[var(--rule-strong)] p-6 sm:p-8">
                <span className="tc text-blue-text">0{i + 1}</span>
                <h3 className="wide mt-6 text-[22px] font-bold text-ink">{t}</h3>
                <p className="mt-2 text-[14px] leading-relaxed text-mute">{d}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="demonstracoes" aria-labelledby="demos" className="gut border-t border-[var(--rule)] py-24 sm:py-32">
          <h2 id="demos" className="wide text-[clamp(32px,5vw,80px)] font-extrabold leading-[0.92] text-ink">Demonstrações.</h2>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-mute">
            Gravações e telas de customizações reais. O código-fonte e os dados pertencem às empresas atendidas e não são divulgados.
          </p>
          <div className="mt-16 space-y-24">
            {DEMOS.map((d, i) => (
              <article key={d.t} className="grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="serif text-[28px] text-blue-text">Demo 0{i + 1}</p>
                  <h3 className="wide mt-2 text-[28px] font-extrabold leading-none text-ink">{d.t}</h3>
                  <p className="mt-4 text-[15px] leading-relaxed text-mute">{d.d}</p>
                  <p className="tc mt-6 text-dim">{d.stack}</p>
                </div>
                <div className="space-y-4 lg:col-span-8">
                  <Window title={d.t.toLowerCase()}>
                    <video controls preload="none" playsInline poster={d.poster} className="block aspect-video w-full bg-night" aria-label={`Vídeo: ${d.t}`}>
                      <source src={d.video} type="video/mp4" />
                      Seu navegador não reproduz vídeos HTML5.
                    </video>
                  </Window>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {d.shots.map((s) => (
                      <img key={s.alt} src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" className="block aspect-[16/9] w-full border border-[var(--rule-strong)] bg-white object-cover object-top" />
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="sk-cta" className="gut border-t border-[var(--rule)] py-24 sm:py-32">
          <h2 id="sk-cta" className="wide max-w-5xl text-[clamp(36px,6vw,100px)] font-extrabold leading-[0.9] text-ink">
            Conte qual processo está travando a sua operação.
          </h2>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a href={whatsappLink(MSG)} target="_blank" rel="noopener noreferrer" className="cta cta-primary">
              Conversar no WhatsApp <WhatsApp />
            </a>
            <a href="/#solucoes" className="cta cta-line">
              Ver outras soluções <Arrow />
            </a>
          </div>
        </section>
      </main>
      <Credits />
    </>
  );
}
