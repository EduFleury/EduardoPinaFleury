import type { ReactNode } from "react";
import { useEffect, useRef } from "react";
import DashExpedicao from "@/assets/DashSankhyaExpedicao.webp";
import DashGrafico from "@/assets/DashGraficoExpedicao.webp";
import ThumbProducao from "@/assets/ThumbProducao.webp";
import LoopProducao from "@/assets/loop-producao.mp4";
import SiteHero from "@/assets/site-hero.webp";
import SiteMobile from "@/assets/site-mobile.webp";

/* ── Molduras ─────────────────────────────────────────── */

export function Window({ title, children, className = "" }: { title: string; children: ReactNode; className?: string }) {
  return (
    <div className={`frame ${className}`}>
      <div className="frame-bar">
        <i />
        <i />
        <i />
        <span className="tc ml-2 truncate text-dim !text-[10px]">{title}</span>
      </div>
      {children}
    </div>
  );
}

/** Vídeo que só toca quando está em quadro (e nunca em reduced motion). */
export function InViewVideo({ src, poster, label }: { src: string; poster: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current!;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()), { threshold: 0.3 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      preload="none"
      poster={poster}
      aria-label={label}
      className="block aspect-video w-full bg-night object-cover"
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}

/* ── Planos dos serviços ──────────────────────────────── */

export function ServiceVisual({ kind }: { kind: "web" | "software" | "sankhya" | "integration" }) {
  if (kind === "web")
    return (
      <div className="relative pb-[12%] pr-[14%]">
        <Window title="eduardo-fleury — produção">
          <img src={SiteHero} alt="Página inicial deste site em um navegador" width={1600} height={1000} loading="lazy" decoding="async" className="block w-full" />
        </Window>
        <div className="frame absolute bottom-0 right-0 w-[26%] overflow-hidden !border-[var(--rule-strong)] p-[3px]">
          <img src={SiteMobile} alt="Este site no celular" width={390} height={844} loading="lazy" decoding="async" className="block w-full" />
        </div>
      </div>
    );
  if (kind === "software")
    return (
      <div className="relative pb-[16%] pr-[12%]">
        <Window title="painel — expedição">
          <img src={DashExpedicao} alt="Dashboard de expedição com indicadores de pedidos" width={1600} height={770} loading="lazy" decoding="async" className="block w-full bg-white" />
        </Window>
        <Window title="gráfico" className="absolute bottom-0 right-0 w-[58%]">
          <img src={DashGrafico} alt="Gráfico do dashboard de expedição" width={1527} height={653} loading="lazy" decoding="async" className="block w-full bg-white" />
        </Window>
      </div>
    );
  if (kind === "sankhya")
    return (
      <Window title="sankhya — apontamento de produção">
        <InViewVideo src={LoopProducao} poster={ThumbProducao} label="Gravação da tela de produção personalizada no Sankhya" />
      </Window>
    );
  return <IntegrationDiagram />;
}

/* ── Diagramas (desenhados a partir das arquiteturas reais) ── */

const node = "fill-[#0c1426] stroke-[rgba(170,190,230,0.35)]";
const label = { fontFamily: "var(--font-sans)", fontSize: 13, fill: "#eef2f8", fontWeight: 600, fontStretch: "112%" } as const;
const small = { fontFamily: "var(--font-mono)", fontSize: 9.5, fill: "#8c96aa", letterSpacing: "0.08em" } as const;

function Pulse({ d, delay = 0 }: { d: string; delay?: number }) {
  return (
    <>
      <path d={d} stroke="rgba(170,190,230,0.22)" strokeWidth="1" fill="none" />
      <path
        d={d}
        stroke="#3d6bff"
        strokeWidth="1.5"
        fill="none"
        strokeDasharray="6 34"
        style={{ animation: `dash 1.8s linear ${delay}s infinite` }}
      />
    </>
  );
}

export function IntegrationDiagram() {
  const sys = [
    { x: 40, y: 40, t: "ERP", s: "PEDIDOS · ESTOQUE" },
    { x: 400, y: 40, t: "Loja online", s: "E-COMMERCE" },
    { x: 40, y: 300, t: "Financeiro", s: "COBRANÇA · NF" },
    { x: 400, y: 300, t: "Planilhas", s: "RELATÓRIOS" },
  ];
  return (
    <figure className="frame p-4 sm:p-6">
      <svg viewBox="0 0 600 380" className="block w-full" role="img" aria-label="Diagrama: ERP, loja online, financeiro e planilhas conectados por uma camada de integração via API">
        {sys.map((s, i) => {
          const cx = s.x + 80, cy = s.y + 26;
          const d = `M${cx} ${cy + (cy < 190 ? 26 : -26)} L${cx} 190 L300 190`;
          return <Pulse key={i} d={d} delay={i * 0.35} />;
        })}
        <rect x="220" y="164" width="160" height="52" className="fill-[#2b59f5]" />
        <text x="300" y="186" textAnchor="middle" style={{ ...label, fill: "#fff" }}>Integração</text>
        <text x="300" y="204" textAnchor="middle" style={{ ...small, fill: "#dbe4ff" }}>API REST · EVENTOS</text>
        {sys.map((s) => (
          <g key={s.t}>
            <rect x={s.x} y={s.y} width="160" height="52" className={node} />
            <text x={s.x + 14} y={s.y + 23} style={label}>{s.t}</text>
            <text x={s.x + 14} y={s.y + 40} style={small}>{s.s}</text>
          </g>
        ))}
      </svg>
    </figure>
  );
}

export function ICComprasDiagram() {
  const top = ["Clientes", "Produtos", "Pedidos"];
  const bottom = ["Faturamento", "Logística"];
  return (
    <figure className="frame p-4 sm:p-6">
      <svg viewBox="0 0 600 380" className="block w-full" role="img" aria-label="Arquitetura iCompras: serviços de clientes, produtos e pedidos publicam eventos no Kafka, consumidos por faturamento e logística; PostgreSQL e MinIO para persistência">
        {top.map((t, i) => (
          <Pulse key={t} d={`M${80 + i * 200} 96 L${80 + i * 200} 182`} delay={i * 0.3} />
        ))}
        {bottom.map((t, i) => (
          <Pulse key={t} d={`M${180 + i * 240} 198 L${180 + i * 240} 268`} delay={0.6 + i * 0.3} />
        ))}
        {top.map((t, i) => (
          <g key={t}>
            <rect x={20 + i * 200} y="40" width="120" height="56" className={node} />
            <text x={34 + i * 200} y="64" style={label}>{t}</text>
            <text x={34 + i * 200} y="82" style={small}>SPRING BOOT</text>
          </g>
        ))}
        <rect x="20" y="182" width="560" height="16" className="fill-[#2b59f5]" />
        <text x="300" y="194" textAnchor="middle" style={{ ...small, fill: "#fff", fontSize: 10 }}>APACHE KAFKA · EVENTOS</text>
        {bottom.map((t, i) => (
          <g key={t}>
            <rect x={110 + i * 240} y="268" width="140" height="56" className={node} />
            <text x={124 + i * 240} y="292" style={label}>{t}</text>
            <text x={124 + i * 240} y="310" style={small}>{i === 0 ? "NOTA FISCAL → MINIO" : "ENVIO"}</text>
          </g>
        ))}
        <text x="20" y="360" style={small}>POSTGRESQL · DOCKER COMPOSE · JAVA 21</text>
      </svg>
    </figure>
  );
}

export function AuthFlowDiagram() {
  const steps = [
    { t: "Login", s: "PERSONAL · ALUNO" },
    { t: "Access token", s: "JWT" },
    { t: "Requisições", s: "SPRING SECURITY" },
    { t: "Refresh token", s: "NOVO ACESSO" },
  ];
  return (
    <figure className="frame p-4 sm:p-6">
      <svg viewBox="0 0 600 380" className="block w-full" role="img" aria-label="Fluxo de autenticação da Training API: login, access token JWT, requisições autenticadas com Spring Security e renovação por refresh token">
        {steps.slice(0, 3).map((_, i) => (
          <Pulse key={i} d={`M${150 + i * 150} ${i % 2 ? 230 : 110} L${150 + i * 150 + 20} ${i % 2 ? 230 : 110} L${150 + i * 150 + 20} ${i % 2 ? 110 : 230} L${150 + (i + 1) * 150 - 20} ${i % 2 ? 110 : 230}`} delay={i * 0.4} />
        ))}
        <Pulse d="M520 256 L520 330 L80 330 L80 256" delay={1.2} />
        {steps.map((s, i) => {
          const x = 20 + i * 150, y = i % 2 ? 204 : 84;
          return (
            <g key={s.t}>
              <rect x={x} y={y} width="130" height="52" className={i === 1 ? "fill-[#2b59f5]" : node} />
              <text x={x + 12} y={y + 23} style={{ ...label, fill: i === 1 ? "#fff" : label.fill }}>{s.t}</text>
              <text x={x + 12} y={y + 40} style={{ ...small, fill: i === 1 ? "#dbe4ff" : small.fill }}>{s.s}</text>
            </g>
          );
        })}
        <text x="20" y="40" style={small}>JAVA 21 · SPRING BOOT · MYSQL · SWAGGER · CI/CD → DOCKER HUB</text>
      </svg>
    </figure>
  );
}

/** Pôster tipográfico para sites de clientes (até chegarem os prints em alta). */
export function SitePoster({ domain, name, href }: { domain: string; name: string; href: string }) {
  return (
    <Window title={domain}>
      <a href={href} target="_blank" rel="noopener noreferrer" className="group relative flex aspect-[16/10] flex-col justify-between overflow-hidden p-6 sm:p-8">
        <span className="tc text-dim">Site no ar</span>
        <span className="wide block text-[clamp(28px,4.6vw,64px)] font-extrabold leading-[0.92] text-ink transition-colors group-hover:text-blue-text">
          {name}
        </span>
        <span className="flex items-center justify-between text-[13px] text-mute">
          <span className="truncate">{domain}</span>
          <span className="ul text-ink">Abrir ao vivo ↗</span>
        </span>
      </a>
    </Window>
  );
}

export function ProjectVisual({ kind, name, domain, href }: { kind: string; name: string; domain?: string; href?: string }) {
  if (kind === "sankhya")
    return (
      <Window title="sankhya — expedição">
        <img src={DashExpedicao} alt="Dashboard de expedição desenvolvido no Sankhya" width={1600} height={770} loading="lazy" decoding="async" className="block w-full bg-white" />
      </Window>
    );
  if (kind === "icompras") return <ICComprasDiagram />;
  if (kind === "training") return <AuthFlowDiagram />;
  return <SitePoster domain={domain!} name={name} href={href!} />;
}
