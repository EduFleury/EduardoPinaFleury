import { describe, expect, it } from "vitest";
import { CHAPTERS, CONTACT, JOURNEY, PROJECTS, SERVICES, STACK, whatsappLink } from "./content";

describe("conteúdo do site", () => {
  it("gera link do WhatsApp com número e mensagem codificada", () => {
    expect(whatsappLink("Olá, Eduardo!")).toBe("https://wa.me/5562981731030?text=Ol%C3%A1%2C%20Eduardo!");
  });

  it("os quatro pilares têm problema, entregas, benefício e mensagem própria", () => {
    expect(SERVICES).toHaveLength(4);
    for (const s of SERVICES) {
      expect(s.problem.length).toBeGreaterThan(40);
      expect(s.delivers.length).toBeGreaterThanOrEqual(4);
      expect(s.benefit).not.toBe("");
      expect(s.message).toMatch(/Eduardo/);
    }
    expect(new Set(SERVICES.map((s) => s.message)).size).toBe(4);
  });

  it("todo projeto tem contexto, problema, contribuição, solução e um link", () => {
    for (const p of PROJECTS) {
      for (const f of [p.context, p.problem, p.contribution, p.solution]) expect(f.length).toBeGreaterThan(20);
      expect(Boolean(p.code || p.demo)).toBe(true);
      if (p.code) expect(p.code).toMatch(/^https:\/\/github\.com\/EduFleury\//);
      if (p.demo && !p.demo.internal) expect(p.demo.href).toMatch(/^https:\/\//);
    }
  });

  it("trajetória em ordem cronológica e com as empresas do currículo", () => {
    const years = JOURNEY.map((j) => Number(j.year));
    expect([...years].sort()).toEqual(years);
    expect(JOURNEY.map((j) => j.org)).toEqual(
      expect.arrayContaining(["Spassu", "Ebix Latin America", "Vatec Tecnologia", "Universidade Federal de Goiás"]),
    );
  });

  it("stack organizada nas cinco categorias pedidas", () => {
    expect(STACK).toHaveLength(5);
    for (const g of STACK) expect(g.primary.length).toBeGreaterThan(0);
  });

  it("capítulos únicos e contatos válidos", () => {
    expect(new Set(CHAPTERS.map((c) => c.id)).size).toBe(CHAPTERS.length);
    for (const u of [CONTACT.linkedin, CONTACT.github, CONTACT.instagram]) expect(() => new URL(u)).not.toThrow();
    expect(CONTACT.cv).toBe("/Media/Curriculo-EduardoPina.pdf");
  });
});
