import { useEffect, useRef } from "react";

/**
 * O protagonista: um campo de luzes da cidade à noite.
 * Estados (pela rolagem):
 *  1. acende ponto a ponto (loader)        2. cidade dispersa, o cursor conecta pontos (hero)
 *  3. linhas surgem entre pontos (posicionamento)   4. recua atrás dos serviços e trabalhos
 *  5. alinha numa linha do tempo (trajetória)        6. converge no monograma EF (contato)
 * Decorativo: aria-hidden. Em prefers-reduced-motion, nada se move sozinho.
 */

function mulberry32(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Monograma EF numa grade 32×32 (mesma geometria do logo)
const MARK_RECTS: [number, number, number, number, boolean][] = [
  [3, 4, 3.5, 24, false],
  [3, 4, 25, 3.5, false],
  [3, 14.25, 9, 3.5, false],
  [3, 24.5, 10.5, 3.5, false],
  [16.5, 4, 3.5, 24, false],
  [16.5, 14.25, 9, 3.5, false],
  [24.5, 24.5, 3.5, 3.5, true],
];

type Pt = {
  x: number; y: number; z: number; ph: number; sp: number; blue: boolean; lit: number;
  rank: number; mx: number; my: number; inMark: boolean; markBlue: boolean;
};

const smooth = (a: number, b: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

function cover(el: Element | null, vh: number) {
  if (!el) return 0;
  const r = el.getBoundingClientRect();
  const vis = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
  return vis / Math.min(vh, Math.max(1, r.height));
}

function makeSprite(color: string) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, color.replace("A", "1"));
  grd.addColorStop(0.25, color.replace("A", "0.55"));
  grd.addColorStop(1, color.replace("A", "0"));
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return c;
}

export default function NightField({ loader }: { loader: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d", { alpha: true })!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 768;
    const N = small ? 135 : 260;
    const rnd = mulberry32(1969);

    // Amostras do monograma, ponderadas pela área
    const areas = MARK_RECTS.map(([, , w, h]) => w * h);
    const total = areas.reduce((a, b) => a + b, 0);
    const markCount = Math.min(N, small ? 115 : 215);
    const markPts: { u: number; v: number; blue: boolean }[] = [];
    MARK_RECTS.forEach(([x, y, w, h, blue], i) => {
      const n = Math.max(blue ? 6 : 4, Math.round((areas[i] / total) * markCount));
      for (let k = 0; k < n; k++) markPts.push({ u: x + rnd() * w, v: y + rnd() * h, blue });
    });

    const pts: Pt[] = Array.from({ length: N }, (_, i) => {
      const z = Math.pow(rnd(), 1.8);
      const m = markPts[i];
      return {
        x: rnd(), y: rnd(), z, ph: rnd() * Math.PI * 2, sp: 0.4 + rnd() * 0.8,
        blue: rnd() < 0.13, lit: reduced || !loader ? -1 : 150 + rnd() * 1100,
        rank: 0, mx: m ? m.u : 16, my: m ? m.v : 16, inMark: !!m, markBlue: !!m?.blue,
      };
    });
    [...pts].sort((a, b) => a.x - b.x).forEach((p, i) => (p.rank = i));

    // Pares para as "conexões" do posicionamento (vizinhos próximos de um subconjunto)
    const pairs: [number, number][] = [];
    const subset = pts.map((_, i) => i).filter((i) => pts[i].z > 0.18).slice(0, small ? 40 : 70);
    subset.forEach((i) => {
      const near = subset
        .filter((j) => j !== i)
        .map((j) => [j, Math.hypot(pts[i].x - pts[j].x, (pts[i].y - pts[j].y) * 0.6)] as [number, number])
        .sort((a, b) => a[1] - b[1])
        .slice(0, 2);
      near.forEach(([j]) => i < j && pairs.push([i, j]));
    });

    const white = makeSprite("rgba(224,233,255,A)");
    const blue = makeSprite("rgba(76,118,255,A)");

    let W = 0, H = 0, dpr = 1;
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(performance.now());
    };

    const pointer = { x: -9999, y: -9999, a: 0, target: 0 };
    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.target = 1;
    };
    const onLeave = () => (pointer.target = 0);
    const onFocusPoint = (e: Event) => {
      const d = (e as CustomEvent<{ x: number; y: number } | null>).detail;
      if (d) {
        pointer.x = d.x;
        pointer.y = d.y;
        pointer.target = 1;
      } else pointer.target = 0;
    };

    const els = {
      hero: () => document.getElementById("inicio"),
      pos: () => document.getElementById("posicionamento"),
      sol: () => document.getElementById("solucoes"),
      work: () => document.getElementById("trabalhos"),
      jour: () => document.getElementById("trajetoria"),
      eng: () => document.getElementById("engenharia"),
      about: () => document.getElementById("sobre"),
      contact: () => document.getElementById("contato"),
      mark: () => document.getElementById("ef-anchor"),
      rail: () => document.getElementById("journey-rail"),
    };

    const w = { hero: 1, lines: 0, dim: 0, line: 0, mark: 0 };
    const start = performance.now();

    function targets() {
      const vh = H;
      const hero = cover(els.hero(), vh);
      const pos = cover(els.pos(), vh);
      const dim = Math.max(cover(els.sol(), vh), cover(els.work(), vh), cover(els.eng(), vh), cover(els.about(), vh));
      const jour = cover(els.jour(), vh);
      const contactEl = els.contact();
      let mark = 0;
      if (contactEl) {
        const r = contactEl.getBoundingClientRect();
        mark = smooth(0.15, 0.75, 1 - r.top / vh);
      }
      return {
        hero: smooth(0.2, 0.9, hero),
        lines: smooth(0.25, 0.8, pos),
        dim: smooth(0.2, 0.7, dim) * (1 - mark),
        line: smooth(0.35, 0.85, jour) * (1 - mark),
        mark,
      };
    }

    function draw(now: number) {
      const t = targets();
      const k = reduced ? 1 : 0.075;
      (Object.keys(w) as (keyof typeof w)[]).forEach((key) => (w[key] += (t[key] - w[key]) * k));
      pointer.a += (pointer.target * w.hero - pointer.a) * (reduced ? 1 : 0.08);

      ctx.clearRect(0, 0, W, H);
      const sy = window.scrollY;
      const time = reduced ? 0 : now;

      // Âncoras dos estados
      const rail = els.rail()?.getBoundingClientRect();
      const lineY = rail && rail.height > 0 ? rail.top + rail.height / 2 : H * 0.5;
      const m = els.mark()?.getBoundingClientRect();
      const mcx = m ? m.left + m.width / 2 : W / 2;
      const mcy = m ? m.top + m.height / 2 : H / 2;
      const ms = m ? Math.min(m.width, m.height) : Math.min(W, H) * 0.4;

      const elapsed = now - start;
      const P: { x: number; y: number; a: number; r: number; b: boolean }[] = [];

      for (const p of pts) {
        // 1. cidade dispersa, com paralaxe por profundidade
        const par = 0.04 + 0.26 * p.z;
        let x = p.x * W + Math.sin(time * 0.00018 * p.sp + p.ph) * 7 * (0.3 + p.z);
        let y = (((p.y * (H + 60) - sy * par) % (H + 60)) + H + 60) % (H + 60) - 30;
        y += Math.cos(time * 0.00014 * p.sp + p.ph) * 4 * p.z;

        // 5. linha do tempo
        if (w.line > 0.001) {
          const lx = W * 0.04 + (p.rank / (N - 1)) * W * 0.92;
          const ly = lineY + (p.z - 0.5) * 10 + Math.sin(p.rank * 0.7) * 2;
          x += (lx - x) * w.line;
          y += (ly - y) * w.line;
        }
        // 6. monograma EF
        if (w.mark > 0.001 && p.inMark) {
          const tx = mcx + ((p.mx - 16) / 32) * ms;
          const ty = mcy + ((p.my - 16) / 32) * ms;
          x += (tx - x) * w.mark;
          y += (ty - y) * w.mark;
        }

        let lit = 1;
        if (p.lit > 0) lit = smooth(p.lit, p.lit + 260, elapsed);
        let a = (0.28 + 0.72 * p.z) * lit;
        a *= 1 - 0.62 * w.dim;
        if (!p.inMark) a *= 1 - 0.92 * w.mark;
        else a = a + (1 - a) * w.mark;
        let r = 1.2 + p.z * p.z * 9;
        r += ((small ? 3 : 4.2) - r) * w.mark * (p.inMark ? 1 : 0);
        r += (2.2 - r) * w.line * 0.6;
        const b = w.mark > 0.5 && p.inMark ? p.markBlue : p.blue;
        P.push({ x, y, a, r, b });
      }

      // 3. conexões do posicionamento
      if (w.lines > 0.01) {
        ctx.lineWidth = 1;
        for (const [i, j] of pairs) {
          const A = P[i], B = P[j];
          const d = Math.hypot(A.x - B.x, A.y - B.y);
          if (d > 320) continue;
          ctx.strokeStyle = `rgba(90,130,255,${0.32 * w.lines * Math.min(A.a, B.a) * (1 - d / 320)})`;
          ctx.beginPath();
          ctx.moveTo(A.x, A.y);
          ctx.lineTo(B.x, B.y);
          ctx.stroke();
        }
      }

      // 2. o visitante conecta as luzes
      if (pointer.a > 0.01) {
        const R = small ? 120 : 170;
        const near: number[] = [];
        P.forEach((q, i) => {
          if (Math.hypot(q.x - pointer.x, q.y - pointer.y) < R) near.push(i);
        });
        ctx.lineWidth = 1;
        for (const i of near) {
          const q = P[i];
          const d = Math.hypot(q.x - pointer.x, q.y - pointer.y);
          ctx.strokeStyle = `rgba(120,155,255,${0.55 * pointer.a * (1 - d / R)})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
        for (let a = 0; a < near.length; a++)
          for (let b = a + 1; b < near.length; b++) {
            const A = P[near[a]], B = P[near[b]];
            const d = Math.hypot(A.x - B.x, A.y - B.y);
            if (d < 90) {
              ctx.strokeStyle = `rgba(200,215,255,${0.22 * pointer.a * (1 - d / 90)})`;
              ctx.beginPath();
              ctx.moveTo(A.x, A.y);
              ctx.lineTo(B.x, B.y);
              ctx.stroke();
            }
          }
      }

      for (const q of P) {
        if (q.a < 0.01) continue;
        ctx.globalAlpha = Math.min(1, q.a);
        const s = q.r * 2.4;
        ctx.drawImage(q.b ? blue : white, q.x - s / 2, q.y - s / 2, s, s);
      }
      ctx.globalAlpha = 1;
    }

    let raf = 0;
    let running = true;
    const loop = (now: number) => {
      if (running) draw(now);
      raf = requestAnimationFrame(loop);
    };
    const onVis = () => (running = !document.hidden);
    const onScroll = () => reduced && draw(performance.now());

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("field:point", onFocusPoint);
    document.addEventListener("visibilitychange", onVis);
    if (reduced) window.addEventListener("scroll", onScroll, { passive: true });
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("field:point", onFocusPoint);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("scroll", onScroll);
    };
  }, [loader]);

  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
