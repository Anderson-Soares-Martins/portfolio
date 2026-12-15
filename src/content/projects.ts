import shotArenaDigital from "../assets/shot-arena-digital.jpg";
import shotVehicleTracking from "../assets/shot-vehicle-tracking.jpg";
import shotPatoPuto from "../assets/shot-pato-puto.jpg";
import bannerPagueSafe from "../assets/banner-pague-safe.png";
import bannerConvertText from "../assets/banner-covert-text.png";
import bannerHandyman from "../assets/banner-handyman.png";
import type { CaseSlug } from "./cases";
import type { Locale } from "./site";

export type ProjectTag = "product" | "backend" | "mobile" | "lab" | "client";
export type ProjectLayout = "feature" | "metric" | "wide" | "duck" | "compact" | "note" | "thumb";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  id: string;
  layout: ProjectLayout;
  tags: ProjectTag[];
  caseSlug?: CaseSlug;
  name?: string;
  kind?: string;
  year?: string;
  summary?: string;
  stack?: string;
  image?: ImageMetadata;
  imageAlt?: string;
  metric?: { value: string; label: string };
  links?: ProjectLink[];
}

const github = (repo: string) => `https://github.com/Anderson-Soares-Martins/${repo}`;

export const projectFilters = {
  pt: [
    { id: "all", label: "Todos" },
    { id: "product", label: "Produto" },
    { id: "backend", label: "Backend" },
    { id: "mobile", label: "Mobile" },
    { id: "lab", label: "Laboratório" },
    { id: "client", label: "Clientes" }
  ],
  en: [
    { id: "all", label: "All" },
    { id: "product", label: "Product" },
    { id: "backend", label: "Backend" },
    { id: "mobile", label: "Mobile" },
    { id: "lab", label: "Lab" },
    { id: "client", label: "Clients" }
  ]
} as const;

export const projects: Record<Locale, Project[]> = {
  pt: [
    {
      id: "arena-digital",
      layout: "feature",
      tags: ["product", "backend", "mobile"],
      caseSlug: "arena-digital",
      image: shotArenaDigital,
      imageAlt: "Página pública da Arena Digital, com o título Sua arena cheia. Sua gestão no controle. Seus atletas engajados."
    },
    {
      id: "salesbud",
      layout: "metric",
      tags: ["product", "backend"],
      caseSlug: "salesbud",
      metric: { value: "≈70%", label: "da base de clientes passou a usar as integrações nativas" }
    },
    {
      id: "vehicle-tracking",
      layout: "wide",
      tags: ["backend", "lab"],
      caseSlug: "vehicle-tracking",
      image: shotVehicleTracking,
      imageAlt: "Mapa da central com 200 ônibus simulados sobre Cuiabá e o painel com 40 posições por segundo e p95 de 9 ms."
    },
    {
      id: "pato-puto",
      layout: "duck",
      tags: ["product", "lab"],
      caseSlug: "pato-puto",
      image: shotPatoPuto,
      imageAlt: "Página do Pato Puto com o título O Pato Puto e o botão Baixar para Mac."
    },
    { id: "plathanus", layout: "compact", tags: ["mobile", "product", "backend"], caseSlug: "plathanus" },
    { id: "deepen", layout: "compact", tags: ["mobile", "product"], caseSlug: "deepen" },
    {
      id: "trip-scheduling",
      layout: "note",
      tags: ["backend", "lab"],
      name: "Escala de viagens",
      kind: "Desafio técnico",
      year: "2026",
      summary:
        "API que sincroniza viagens de um sistema legado, aloca motorista e veículo sem conflito e exporta a escala do dia. O banco garante a regra de concorrência, com exclusion constraints.",
      stack: "Go, PostgreSQL, Testcontainers",
      links: [{ label: "Código no GitHub", href: github("trip-scheduling-api") }]
    },
    {
      id: "particles",
      layout: "note",
      tags: ["lab"],
      name: "Partículas em WebGL",
      kind: "Experimento",
      year: "2026",
      summary: "Sistema de partículas com a física rodando na GPU, todas as partículas desenhadas numa única chamada e reação ao áudio e ao mouse.",
      stack: "WebGL 2, TypeScript",
      links: [{ label: "Código no GitHub", href: github("particules") }]
    },
    {
      id: "ping-pong",
      layout: "note",
      tags: ["lab"],
      name: "Ranking de pingue-pongue",
      kind: "Projeto pessoal",
      year: "2026",
      summary: "Ranking com pontuação Elo, para o resultado ser justo mesmo entre jogadores de níveis diferentes.",
      stack: "Next.js, Supabase",
      links: [{ label: "Código no GitHub", href: github("ping-pong-ranking") }]
    },
    {
      id: "convert-text",
      layout: "thumb",
      tags: ["client"],
      name: "Conversor de texto automatizado",
      kind: "Cliente",
      summary: "Lê uma planilha e converte o conteúdo de um arquivo de texto, tirando um trabalho manual do processo do cliente. Continua em uso.",
      image: bannerConvertText,
      imageAlt: "Tela do conversor com duas áreas para enviar um arquivo Excel e um arquivo de texto, e o botão Converter.",
      links: [{ label: "Abrir a ferramenta", href: "https://webappazul.andersoaresmartins.com.br/" }]
    },
    {
      id: "pague-safe",
      layout: "thumb",
      tags: ["client"],
      name: "Pague Safe",
      kind: "Cliente",
      summary: "Landing page para um gateway de pagamento. O ambiente original está fora do ar.",
      image: bannerPagueSafe,
      imageAlt: "Página inicial da Pague Safe com fundo verde escuro, título sobre conversões e a foto de um homem de terno."
    },
    {
      id: "handyman",
      layout: "thumb",
      tags: ["client"],
      name: "Manutenção residencial",
      kind: "Cliente",
      summary: "Site para um profissional autônomo, com os serviços e contato direto por telefone e WhatsApp.",
      image: bannerHandyman,
      imageAlt: "Página de serviços de pequenos reparos com cartões de hidráulica, elétrica, instalação e manutenção."
    }
  ],
  en: [
    {
      id: "arena-digital",
      layout: "feature",
      tags: ["product", "backend", "mobile"],
      caseSlug: "arena-digital",
      image: shotArenaDigital,
      imageAlt: "The public Arena Digital page, with a headline about full venues, managers in control and engaged players."
    },
    {
      id: "salesbud",
      layout: "metric",
      tags: ["product", "backend"],
      caseSlug: "salesbud",
      metric: { value: "≈70%", label: "of the customer base moved to the native integrations" }
    },
    {
      id: "vehicle-tracking",
      layout: "wide",
      tags: ["backend", "lab"],
      caseSlug: "vehicle-tracking",
      image: shotVehicleTracking,
      imageAlt: "The dispatch map with 200 simulated buses over Cuiabá and a panel showing 40 positions per second and 9 ms p95."
    },
    {
      id: "pato-puto",
      layout: "duck",
      tags: ["product", "lab"],
      caseSlug: "pato-puto",
      image: shotPatoPuto,
      imageAlt: "The Pato Puto page with the title O Pato Puto and a Download for Mac button."
    },
    { id: "plathanus", layout: "compact", tags: ["mobile", "product", "backend"], caseSlug: "plathanus" },
    { id: "deepen", layout: "compact", tags: ["mobile", "product"], caseSlug: "deepen" },
    {
      id: "trip-scheduling",
      layout: "note",
      tags: ["backend", "lab"],
      name: "Trip scheduling",
      kind: "Take-home challenge",
      year: "2026",
      summary:
        "An API that syncs trips from a legacy system, assigns driver and vehicle without conflicts and exports the day's schedule. The database enforces the concurrency rule, with exclusion constraints.",
      stack: "Go, PostgreSQL, Testcontainers",
      links: [{ label: "Code on GitHub", href: github("trip-scheduling-api") }]
    },
    {
      id: "particles",
      layout: "note",
      tags: ["lab"],
      name: "WebGL particles",
      kind: "Experiment",
      year: "2026",
      summary: "A particle system with the physics running on the GPU, every particle drawn in a single call, reacting to audio and to the mouse.",
      stack: "WebGL 2, TypeScript",
      links: [{ label: "Code on GitHub", href: github("particules") }]
    },
    {
      id: "ping-pong",
      layout: "note",
      tags: ["lab"],
      name: "Ping pong ranking",
      kind: "Personal project",
      year: "2026",
      summary: "A ranking with Elo scoring, so results stay fair even between players of different levels.",
      stack: "Next.js, Supabase",
      links: [{ label: "Code on GitHub", href: github("ping-pong-ranking") }]
    },
    {
      id: "convert-text",
      layout: "thumb",
      tags: ["client"],
      name: "Automated text converter",
      kind: "Client",
      summary: "Reads a spreadsheet and converts the content of a text file, removing a manual step from the client's process. Still in use.",
      image: bannerConvertText,
      imageAlt: "The converter screen with two drop areas for an Excel file and a text file, and a Convert button.",
      links: [{ label: "Open the tool", href: "https://webappazul.andersoaresmartins.com.br/" }]
    },
    {
      id: "pague-safe",
      layout: "thumb",
      tags: ["client"],
      name: "Pague Safe",
      kind: "Client",
      summary: "A landing page for a payment gateway. The original environment is offline.",
      image: bannerPagueSafe,
      imageAlt: "Pague Safe home page with a dark green background, a headline about conversions and a photo of a man in a suit."
    },
    {
      id: "handyman",
      layout: "thumb",
      tags: ["client"],
      name: "Home maintenance",
      kind: "Client",
      summary: "A site for an independent contractor, listing services with direct contact by phone and WhatsApp.",
      image: bannerHandyman,
      imageAlt: "A small repairs services page with cards for plumbing, electrical, installation and maintenance."
    }
  ]
};
