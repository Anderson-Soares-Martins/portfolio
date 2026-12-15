export type Locale = "pt" | "en";

export const site = {
  name: "Anderson Soares Martins",
  email: "andersonsoaresmartins@gmail.com",
  phone: "+55 48 99608-4908",
  phoneDisplay: "(48) 99608-4908",
  linkedin: "https://www.linkedin.com/in/anderson-soares-martins-a3b5b21aa",
  github: "https://github.com/Anderson-Soares-Martins",
  resumePt: "/Anderson-Soares-Martins-Curriculo.pdf",
  resumeEn: "/Anderson-Soares-Martins-Resume.pdf",
  url: "https://andersoaresmartins.com.br"
} as const;

export const meta = {
  pt: {
    title: "Anderson Soares Martins | Product Engineer",
    description:
      "Product Engineer em Palhoça (SC). Participo do problema à produção em produtos web e mobile. Desenvolvedor full stack na Salesbud e CTO e sócio da Arena Digital."
  },
  en: {
    title: "Anderson Soares Martins | Product Engineer",
    description:
      "Product Engineer based in southern Brazil. I work from the problem to production on web and mobile products. Full stack developer at Salesbud, CTO and co-owner of Arena Digital."
  }
} as const;

export const nav = {
  pt: [
    { id: "projects", label: "Trabalhos" },
    { id: "approach", label: "Como trabalho" },
    { id: "experience", label: "Experiência" },
    { id: "about", label: "Sobre" },
    { id: "contact", label: "Contato" }
  ],
  en: [
    { id: "projects", label: "Work" },
    { id: "approach", label: "How I work" },
    { id: "experience", label: "Experience" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" }
  ]
} as const;

export const ui = {
  pt: {
    menuOpen: "Abrir menu",
    menuClose: "Fechar menu",
    themeToggle: "Alternar entre tema claro e escuro",
    langSwitch: "EN",
    langSwitchLabel: "Read this page in English",
    skipToContent: "Pular para o conteúdo",
    home: "Início",
    primaryNav: "Navegação principal"
  },
  en: {
    menuOpen: "Open menu",
    menuClose: "Close menu",
    themeToggle: "Switch between light and dark theme",
    langSwitch: "PT",
    langSwitchLabel: "Ler esta página em português",
    skipToContent: "Skip to content",
    home: "Home",
    primaryNav: "Main navigation"
  }
} as const;
