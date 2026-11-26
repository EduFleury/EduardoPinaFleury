/**
 * Conteúdo do site — fonte única de verdade.
 * Tudo aqui vem do currículo, do GitHub e de trabalhos reais de Eduardo Fleury.
 * Para mudar textos, contatos ou projetos, edite apenas este arquivo.
 */

export const SITE_URL = "https://eduardo-pina-fleury-fortuna-production.up.railway.app";

export const CONTACT = {
  name: "Eduardo Fleury",
  fullName: "Eduardo Pina Fleury Fortuna",
  location: "Goiânia, GO — Brasil",
  email: "eduardopinafleury@gmail.com",
  phoneDisplay: "(62) 98173-1030",
  whatsappNumber: "5562981731030",
  linkedin: "https://www.linkedin.com/in/eduardo-pina-fleury-fortuna-51a57021b/",
  github: "https://github.com/EduFleury",
  instagram: "https://www.instagram.com/dudu.developer/",
  cv: "/Media/Curriculo-EduardoPina.pdf",
} as const;

export const MSG = {
  default: "Olá, Eduardo! Vim pelo seu site e gostaria de conversar sobre um projeto.",
  budget: "Olá, Eduardo! Vim pelo seu site e gostaria de solicitar um orçamento.",
};

export function whatsappLink(message: string = MSG.default): string {
  return `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Capítulos do filme — ordem da página. */
export const CHAPTERS = [
  { id: "inicio", n: "01", label: "Introdução", nav: false },
  { id: "posicionamento", n: "02", label: "Posicionamento", nav: false },
  { id: "solucoes", n: "03", label: "Soluções", nav: true },
  { id: "trabalhos", n: "04", label: "Trabalhos", nav: true },
  { id: "trajetoria", n: "05", label: "Trajetória", nav: true },
  { id: "engenharia", n: "06", label: "Engenharia", nav: true },
  { id: "sobre", n: "07", label: "Sobre", nav: true },
  { id: "contato", n: "08", label: "Contato", nav: false },
] as const;

export const HERO = {
  credit: "Desenvolvedor de software",
  place: "Goiânia — Brasil",
  stack: "Java · Spring · Angular · Sankhya",
  headline: "Engenharia de software com visão de negócio.",
  lead: "Desenvolvo sistemas, integrações e sites para empresas — com a mesma disciplina de quem trabalha em sistemas corporativos onde software não pode falhar.",
  paths: [
    { kicker: "Para empresas", title: "Quero desenvolver uma solução", href: "#solucoes" },
    { kicker: "Para recrutadores e empresas de tecnologia", title: "Conheça minha trajetória", href: "#trajetoria" },
  ],
} as const;

export const POSITIONING = {
  statement: [
    { t: "Não escrevo código por escrever." },
    { t: "Eu" },
    { t: "entendo o problema,", hi: true },
    { t: "analiso como a operação funciona e" },
    { t: "construo a solução", hi: true },
    { t: "que resolve — dentro do negócio, não só na tela." },
  ],
  steps: [
    { n: "i.", title: "Entender", text: "Antes da tecnologia, o processo: onde está o retrabalho, o atraso, o dado que se perde." },
    { n: "ii.", title: "Projetar", text: "A solução certa para o tamanho do problema — um site, uma integração, um sistema." },
    { n: "iii.", title: "Construir", text: "Código organizado, testado e pronto para evoluir, com entregas em etapas." },
  ],
  audiences: [
    { who: "Para quem empreende", text: "menos trabalho manual, mais confiança e uma presença digital que vende." },
    { who: "Para quem é de tecnologia", text: "Java, arquitetura e boas práticas em ambiente corporativo." },
  ],
} as const;

export type Service = {
  id: string;
  n: string;
  name: string;
  nameEn: string;
  problem: string;
  delivers: string[];
  benefit: string;
  message: string;
  visual: "web" | "software" | "sankhya" | "integration";
  caption: string;
};

export const SERVICES: Service[] = [
  {
    id: "websites",
    n: "01",
    name: "Sites e landing pages",
    nameEn: "Websites & Landing Pages",
    problem:
      "Antes de chamar, o cliente pesquisa. Se o site não transmite confiança em poucos segundos, ele fecha a aba e procura o concorrente.",
    delivers: [
      "Sites institucionais e comerciais",
      "Landing pages para vender um produto ou serviço",
      "Sites para lojas, marcas, academias e profissionais",
      "Reformulação de sites existentes",
      "SEO técnico e performance",
    ],
    benefit: "Um site que fortalece a marca e transforma visita em conversa no WhatsApp.",
    message: "Olá, Eduardo! Vim pelo seu site e quero um orçamento de site ou landing page.",
    visual: "web",
    caption: "Este site — direção, design e código por Eduardo Fleury",
  },
  {
    id: "software",
    n: "02",
    name: "Software sob medida",
    nameEn: "Software & Custom Solutions",
    problem:
      "Planilhas, ferramentas genéricas e processos manuais funcionam — até a empresa crescer e começar a perder tempo e informação no meio do caminho.",
    delivers: [
      "Sistemas web e aplicações empresariais",
      "Dashboards e painéis de gestão",
      "Ferramentas internas",
      "Sistemas de gestão",
      "APIs seguras",
    ],
    benefit: "Um sistema que se adapta ao seu processo, e não o contrário.",
    message: "Olá, Eduardo! Vim pelo seu site e quero conversar sobre um sistema sob medida.",
    visual: "software",
    caption: "Dashboard de expedição desenvolvido para uma operação real",
  },
  {
    id: "sankhya",
    n: "03",
    name: "ERP Sankhya e automação",
    nameEn: "ERP Sankhya & Business Automation",
    problem:
      "O Sankhya atende o padrão. O processo da sua empresa nem sempre é padrão — e a diferença vira planilha paralela e retrabalho.",
    delivers: [
      "Personalizações e novas funcionalidades",
      "Telas em Angular e regras de negócio em Java",
      "Integrações com outros sistemas",
      "Relatórios e dashboards",
      "Automação de rotinas",
    ],
    benefit: "O ERP funcionando do jeito que a sua operação funciona.",
    message: "Olá, Eduardo! Vim pelo seu site e quero conversar sobre personalização do Sankhya.",
    visual: "sankhya",
    caption: "Tela de produção personalizada no Sankhya — gravação real",
  },
  {
    id: "integracoes",
    n: "04",
    name: "Integrações e automação",
    nameEn: "Integrations & Automation",
    problem:
      "Sistemas que não conversam entre si geram digitação duplicada, atraso e erro. Alguém da equipe vira a ponte entre eles.",
    delivers: [
      "Integração entre sistemas",
      "APIs REST",
      "Automação de processos",
      "Sincronização de dados",
      "Comunicação entre plataformas",
    ],
    benefit: "Os dados circulam sozinhos, e a equipe volta a trabalhar no que importa.",
    message: "Olá, Eduardo! Vim pelo seu site e quero conversar sobre integração e automação.",
    visual: "integration",
    caption: "Como uma integração conecta as ferramentas da empresa",
  },
];

export type Project = {
  id: string;
  n: string;
  name: string;
  kind: string;
  year?: string;
  context: string;
  problem: string;
  contribution: string;
  solution: string;
  stack: string[];
  demo?: { label: string; href: string; internal?: boolean };
  code?: string;
  visual: "sankhya" | "icompras" | "training" | "johnfaiz" | "aliente";
  domain?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "sankhya",
    n: "01",
    name: "Customizações Sankhya",
    kind: "Trabalho profissional · ERP",
    context: "Empresas que usam o ERP Sankhya e precisavam de processos que o sistema padrão não cobria.",
    problem: "Acompanhar a expedição sem depender de relatórios manuais e adequar o processo de produção às regras da operação.",
    contribution: "Análise, desenvolvimento e entrega das customizações: telas, regras de negócio, consultas e painéis.",
    solution: "Dashboard de expedição com indicadores e gráficos, e uma tela de produção personalizada com validações próprias.",
    stack: ["Java", "Angular", "JSP", "JavaScript", "Oracle SQL", "iReport"],
    demo: { label: "Ver demonstrações", href: "/erp-sankhya", internal: true },
    visual: "sankhya",
  },
  {
    id: "icompras",
    n: "02",
    name: "iCompras Microservices",
    kind: "Engenharia · Arquitetura",
    context: "Projeto pessoal de estudo de arquitetura distribuída, simulando o fluxo completo de um e-commerce.",
    problem: "Desacoplar clientes, produtos, pedidos, faturamento e logística para que cada etapa evolua e escale de forma independente.",
    contribution: "Arquitetura, desenvolvimento dos serviços e orquestração do ambiente.",
    solution: "Microsserviços em Spring Boot que se comunicam por eventos no Apache Kafka; notas fiscais armazenadas no MinIO.",
    stack: ["Java 21", "Spring Boot", "Apache Kafka", "PostgreSQL", "MinIO", "Docker Compose"],
    code: "https://github.com/EduFleury/IcomprasJava",
    visual: "icompras",
  },
  {
    id: "training",
    n: "03",
    name: "Training API",
    kind: "Engenharia · Backend",
    context: "Projeto pessoal: API para personal trainers gerenciarem treinos e acompanharem seus alunos.",
    problem: "Organizar a prescrição de treinos e o registro de execução, com acesso diferente para personal e aluno.",
    contribution: "Modelagem, API, segurança, testes e pipeline de entrega.",
    solution: "API REST com Spring Security, JWT e refresh token, testes unitários na camada de serviço, Swagger e CI/CD publicando no Docker Hub.",
    stack: ["Java 21", "Spring Boot", "Spring Security", "JWT", "MySQL", "Docker", "GitHub Actions"],
    code: "https://github.com/EduFleury/MyPersonal",
    visual: "training",
  },
  {
    id: "johnfaiz",
    n: "04",
    name: "Adestrador John Faiz",
    kind: "Site para cliente · Landing page",
    context: "Adestrador de cães em Goiânia que precisava apresentar seu método e receber contatos.",
    problem: "Explicar o trabalho, transmitir confiança e levar o visitante direto para o WhatsApp.",
    contribution: "Direção visual, desenvolvimento e publicação.",
    solution: "Landing page com apresentação do método, processo em etapas, serviços e chamada para conversa.",
    stack: ["Landing page", "3D na web", "SEO", "Netlify"],
    demo: { label: "Ver site", href: "https://adestradorjohnfaiz.com" },
    visual: "johnfaiz",
    domain: "adestradorjohnfaiz.com",
  },
  {
    id: "aliente",
    n: "05",
    name: "Aliente Sports",
    kind: "Site comercial · Marca",
    context: "Marca de uniformes esportivos personalizados, com foco em jiu-jitsu, fitness e equipes.",
    problem: "Mostrar as linhas de produto e o processo de personalização, e encaminhar pedidos de orçamento.",
    contribution: "Direção visual, desenvolvimento e publicação.",
    solution: "Site comercial com linhas de produto, processo em quatro etapas e orçamento pelo WhatsApp.",
    stack: ["Site comercial", "Responsivo", "WhatsApp", "Netlify"],
    demo: { label: "Ver site", href: "https://alientesports.netlify.app" },
    visual: "aliente",
    domain: "alientesports.netlify.app",
  },
];

export type JourneyEntry = {
  year: string;
  prev?: string;
  org: string;
  place: string;
  role: string;
  text: string;
  points: string[];
  also?: string;
};

export const JOURNEY: JourneyEntry[] = [
  {
    year: "2019",
    org: "Universidade Federal de Goiás",
    place: "Goiânia",
    role: "Sistemas de Informação",
    text: "O começo: bacharelado em Sistemas de Informação na UFG, a base de engenharia, dados e processos.",
    points: ["Programação, banco de dados e engenharia de software", "Análise de sistemas e processos de negócio"],
  },
  {
    year: "2022",
    prev: "2019",
    org: "Vatec Tecnologia",
    place: "Goiânia",
    role: "Analista de Sistemas · ERP Sankhya",
    text: "Primeiro contato direto com a operação das empresas: customizações sobre o ERP Sankhya, do dado no Oracle à tela que a equipe usa.",
    points: [
      "Telas personalizadas e componentes em Angular",
      "Regras de negócio, ações e integrações em Java",
      "Relatórios em iReport e dashboards em HTML, JSP e JavaScript",
      "Consultas otimizadas em Oracle SQL",
    ],
  },
  {
    year: "2025",
    prev: "2022",
    org: "Ebix Latin America",
    place: "Goiânia",
    role: "Desenvolvedor Java Backend",
    text: "Sistema corporativo de grande porte e missão crítica utilizado pela Bradesco Seguros: evoluir sem quebrar o que funciona.",
    points: [
      "Refatoração orientada a SOLID para reduzir débito técnico",
      "Padrões Service, Facade, DAO e Action em Java, JSP e Struts",
      "Performance de queries e evolução de regras de negócio",
      "Segurança: mitigação de Clickjacking e adequação de WebServices",
    ],
    also: "Conclusão do bacharelado — UFG",
  },
  {
    year: "2026",
    prev: "2025",
    org: "Spassu",
    place: "Goiânia",
    role: "Desenvolvedor Java",
    text: "Projetos corporativos de alta complexidade para a Caixa Econômica Federal, participando de todo o ciclo de desenvolvimento.",
    points: [
      "APIs REST e integrações com Java, Spring, Quarkus e JPA/Hibernate",
      "Evolução de aplicações legadas com testes automatizados",
      "Docker e Microsoft Azure no dia a dia",
      "Revisões técnicas, integração contínua e documentação",
    ],
    also: "Pós-graduação em Desenvolvimento Java — UTFPR (em andamento)",
  },
];

export type StackGroup = { id: string; name: string; primary: string[]; secondary: string[] };

export const STACK: StackGroup[] = [
  {
    id: "backend",
    name: "Backend",
    primary: ["Java", "Spring Boot", "Quarkus"],
    secondary: ["Java 8 · 11 · 17 · 21 · 25", "Spring Batch", "Spring Security", "JPA / Hibernate", "JUnit · Mockito"],
  },
  {
    id: "arquitetura",
    name: "Arquitetura e integração",
    primary: ["APIs REST", "Microsserviços", "Kafka"],
    secondary: ["Integração entre sistemas", "Event-Driven", "Swagger / OpenAPI", "ERP Sankhya"],
  },
  {
    id: "frontend",
    name: "Frontend",
    primary: ["Angular", "TypeScript"],
    secondary: ["JavaScript", "React", "HTML · CSS"],
  },
  {
    id: "dados",
    name: "Bancos de dados",
    primary: ["SQL", "Oracle"],
    secondary: ["MySQL", "PostgreSQL"],
  },
  {
    id: "cloud",
    name: "Cloud e DevOps",
    primary: ["Docker", "Azure"],
    secondary: ["GitHub Actions", "CI/CD", "Git"],
  },
];

export const ABOUT = {
  quote: "Código bom é o que resolve o problema de alguém.",
  paragraphs: [
    "Comecei a carreira dentro de um ERP, perto do dia a dia das empresas: telas, relatórios e regras de negócio feitas para processos reais. Foi ali que aprendi a olhar primeiro para a operação e só depois para a tecnologia.",
    "Hoje trabalho em sistemas corporativos de grande porte, onde estabilidade, segurança e qualidade de código não são opcionais. Sigo estudando — a pós em Java na UTFPR é parte disso.",
    "Em paralelo, atendo empresas e empreendedores que precisam de tecnologia sob medida. Gosto de projetos em que dá para ver a diferença no trabalho de quem usa.",
  ],
  traits: [
    { k: "Curiosidade", v: "Entender como cada negócio funciona." },
    { k: "Compromisso", v: "Prazo, escopo e comunicação claros." },
    { k: "Qualidade", v: "Código que outra pessoa consegue manter." },
  ],
} as const;
