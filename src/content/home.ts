export const hero = {
  pt: {
    role: "Product Engineer",
    lead: "Participo do entendimento do problema, converso com o time, desenvolvo a solução e acompanho a chegada dela à produção.",
    facts: [
      { label: "Hoje", value: "Desenvolvedor Full Stack na Salesbud" },
      { label: "Em paralelo", value: "CTO e sócio da Arena Digital" },
      { label: "Base", value: "Palhoça (SC), trabalho remoto" }
    ],
    ctaPrimary: "Ver trabalhos",
    ctaResume: "Baixar currículo (PDF)"
  },
  en: {
    role: "Product Engineer",
    lead: "I take part in understanding the problem, talk it through with the team, build the solution and follow it all the way to production.",
    facts: [
      { label: "Now", value: "Full Stack Developer at Salesbud" },
      { label: "Alongside", value: "CTO and co-owner of Arena Digital" },
      { label: "Based in", value: "Palhoça, Brazil, working remotely" }
    ],
    ctaPrimary: "See my work",
    ctaResume: "Download résumé (PDF)"
  }
} as const;

export const work = {
  pt: {
    heading: "O que construí",
    intro:
      "Produtos em que trabalhei, projetos paralelos e estudos. Os casos separam contexto, minha participação, decisões e o que foi entregue.",
    readCase: "Ler o caso",
    filterLabel: "Filtrar projetos",
    showing: (shown: number, total: number) => `Mostrando ${shown} de ${total} projetos`,
    enlarge: "Ampliar imagem",
    close: "Fechar"
  },
  en: {
    heading: "What I have built",
    intro:
      "Products I worked on, side projects and studies. The cases cover the context, my part, the decisions and what shipped.",
    readCase: "Read the case",
    filterLabel: "Filter projects",
    showing: (shown: number, total: number) => `Showing ${shown} of ${total} projects`,
    enlarge: "Enlarge image",
    close: "Close"
  }
} as const;

export const approach = {
  pt: {
    heading: "Do problema à produção",
    intro: "É assim que costumo trabalhar, com exemplos dos casos acima.",
    exampleLabel: "Exemplo",
    steps: [
      {
        title: "Entender o problema",
        body: "Antes de escrever código, entendo quem usa, como a rotina funciona hoje e o que precisa mudar.",
        example: "Na Salesbud, as integrações começaram no levantamento das necessidades.",
        caseSlug: "salesbud"
      },
      {
        title: "Conversar com o time",
        body: "Alinho escopo e limites com quem cuida das outras partes do produto, para a solução caber no sistema inteiro.",
        example: "Na Plathanus, o app era comigo e o sistema web era de outra equipe.",
        caseSlug: "plathanus"
      },
      {
        title: "Desenvolver",
        body: "Trabalho de ponta a ponta quando o problema pede: banco, API, web e mobile. Uso IA para pesquisar, prototipar e revisar, e a decisão final continua sendo minha.",
        example: "Na Arena Digital, trabalho no painel web, no app e no backend.",
        caseSlug: "arena-digital"
      },
      {
        title: "Acompanhar em produção",
        body: "A entrega não termina no deploy. Acompanho logs e o comportamento real para confirmar que a solução funciona.",
        example: "Na Salesbud, acompanhei as integrações por logs depois da entrega.",
        caseSlug: "salesbud"
      }
    ]
  },
  en: {
    heading: "From problem to production",
    intro: "This is how I usually work, with examples from the cases above.",
    exampleLabel: "Example",
    steps: [
      {
        title: "Understand the problem",
        body: "Before writing code, I learn who uses the product, how the routine works today and what needs to change.",
        example: "At Salesbud, the integrations started with gathering requirements.",
        caseSlug: "salesbud"
      },
      {
        title: "Talk it through with the team",
        body: "I agree on scope and limits with the people who own other parts of the product, so the solution fits the whole system.",
        example: "At Plathanus, I owned the app while another team owned the web system.",
        caseSlug: "plathanus"
      },
      {
        title: "Build",
        body: "I work end to end when the problem calls for it: database, API, web and mobile. I use AI to research, prototype and review, and the final call stays with me.",
        example: "At Arena Digital, I work on the web dashboard, the app and the backend.",
        caseSlug: "arena-digital"
      },
      {
        title: "Follow it in production",
        body: "Delivery does not end at deploy. I watch logs and real behavior to confirm the solution works.",
        example: "At Salesbud, I followed the integrations through logs after release.",
        caseSlug: "salesbud"
      }
    ]
  }
} as const;

export const experience = {
  pt: {
    heading: "Onde trabalhei desde 2023",
    readCase: "Ver o caso",
    items: [
      {
        org: "Arena Digital",
        role: "CTO e sócio",
        period: "abr/2026 até hoje",
        note: "Empreendimento paralelo",
        summary: "Conduzo a evolução técnica de uma plataforma de gestão esportiva com painel web, app e backend compartilhado.",
        caseSlug: "arena-digital"
      },
      {
        org: "Salesbud",
        role: "Desenvolvedor Full Stack",
        period: "jan/2026 até hoje",
        note: null,
        summary: "Integrações com CRMs configuráveis pelo painel. Cerca de 70% da base passou a usar as integrações nativas.",
        caseSlug: "salesbud"
      },
      {
        org: "Plathanus",
        role: "Desenvolvedor Full Stack",
        period: "jan/2025 a jan/2026",
        note: null,
        summary: "App offline-first para técnicos em campo e uma plataforma de portfólios construída na AWS.",
        caseSlug: "plathanus"
      },
      {
        org: "Resleeve",
        role: "Desenvolvedor Frontend",
        period: "abr a mai/2024",
        note: "Projeto curto",
        summary: "Frontend de uma plataforma de IA generativa para designers de moda: login, proteção de páginas, captura de erros, análise de uso, testes A/B e performance no editor com canvas.",
        caseSlug: null
      },
      {
        org: "Deepen (Palmsoft)",
        role: "Desenvolvedor Frontend",
        period: "jan/2023 a jan/2025",
        note: null,
        summary: "App de uma rede social para o setor da construção, com feed, mensagens em tempo real, notificações e vídeos.",
        caseSlug: "deepen"
      }
    ]
  },
  en: {
    heading: "Where I have worked since 2023",
    readCase: "See the case",
    items: [
      {
        org: "Arena Digital",
        role: "CTO and co-owner",
        period: "Apr 2026 to present",
        note: "Venture alongside my job",
        summary: "I lead the technical evolution of a sports venue management platform with a web dashboard, a mobile app and a shared backend.",
        caseSlug: "arena-digital"
      },
      {
        org: "Salesbud",
        role: "Full Stack Developer",
        period: "Jan 2026 to present",
        note: null,
        summary: "CRM integrations configured from the dashboard. About 70% of the customer base moved to the native integrations.",
        caseSlug: "salesbud"
      },
      {
        org: "Plathanus",
        role: "Full Stack Developer",
        period: "Jan 2025 to Jan 2026",
        note: null,
        summary: "An offline-first app for field technicians and a portfolio platform built on AWS.",
        caseSlug: "plathanus"
      },
      {
        org: "Resleeve",
        role: "Frontend Developer",
        period: "Apr to May 2024",
        note: "Short project",
        summary: "Frontend for a generative AI platform for fashion designers: login, route protection, error tracking, usage analytics, A/B tests and performance in the canvas editor.",
        caseSlug: null
      },
      {
        org: "Deepen (Palmsoft)",
        role: "Frontend Developer",
        period: "Jan 2023 to Jan 2025",
        note: null,
        summary: "A social network app for the construction industry, with a feed, real-time messaging, notifications and video.",
        caseSlug: "deepen"
      }
    ]
  }
} as const;

export const about = {
  pt: {
    heading: "Sobre mim",
    paragraphs: [
      "Sou o Anderson, de Palhoça (SC). Desenvolvo produtos web e mobile desde 2023 e trabalho remoto.",
      "Prefiro projetos que exigem entender o negócio, não só implementar a tela: integrações entre sistemas, apps que precisam funcionar sem internet, produtos que ainda estão tomando forma.",
      "Fora do trabalho, treino quase todo dia. De vez em quando monto alguma coisa com ESP32 na bancada."
    ],
    photoAlt: "Retrato de Anderson Soares Martins, de óculos e camiseta azul-marinho, com os braços cruzados.",
    facts: [
      { label: "Formação", value: "Ciência da Computação na Univali, com conclusão prevista para 2027." },
      { label: "Idiomas", value: "Português nativo. Inglês intermediário, usado em reuniões de trabalho." },
      {
        label: "Ferramentas",
        value:
          "TypeScript, React, Next.js, React Native, Node.js, NestJS, Python e PostgreSQL. AWS, Docker, CI/CD, Terraform e testes automatizados. LLMs, RAG, agentes e Canvas API."
      }
    ]
  },
  en: {
    heading: "About me",
    paragraphs: [
      "I'm Anderson, from Palhoça in southern Brazil. I have been building web and mobile products since 2023, and I work remotely.",
      "I prefer projects where I need to understand the business, not just build the screen: integrations between systems, apps that have to work without internet, products that are still taking shape.",
      "Outside work, I train almost every day. Every now and then I put something together with an ESP32 on the bench."
    ],
    photoAlt: "Portrait of Anderson Soares Martins wearing glasses and a navy t-shirt, arms crossed.",
    facts: [
      { label: "Education", value: "B.Sc. in Computer Science at Univali, expected to graduate in 2027." },
      { label: "Languages", value: "Portuguese, native. English, intermediate, used in work meetings." },
      {
        label: "Tools",
        value:
          "TypeScript, React, Next.js, React Native, Node.js, NestJS, Python and PostgreSQL. AWS, Docker, CI/CD, Terraform and automated testing. LLMs, RAG, agents and the Canvas API."
      }
    ]
  }
} as const;

export const contact = {
  pt: {
    heading: "Fale comigo",
    sub: "Se você está contratando ou tem um produto para tirar do papel, me escreva. Respondo por e-mail.",
    formName: "Nome",
    formEmail: "Seu e-mail",
    formMessage: "Mensagem",
    formSubmit: "Enviar mensagem",
    formSending: "Enviando…",
    formSuccess: "Mensagem enviada. Vou responder no e-mail que você informou.",
    formError: "A mensagem não foi enviada. Tente de novo ou escreva direto para",
    directLabel: "Contato direto",
    emailLabel: "E-mail",
    whatsappLabel: "WhatsApp",
    resumeLabel: "Currículo em PDF",
    resumePt: "Português",
    resumeEn: "English"
  },
  en: {
    heading: "Get in touch",
    sub: "If you are hiring or have a product to build, write to me. I reply by email.",
    formName: "Name",
    formEmail: "Your email",
    formMessage: "Message",
    formSubmit: "Send message",
    formSending: "Sending…",
    formSuccess: "Message sent. I will reply to the email you entered.",
    formError: "The message was not sent. Try again or write directly to",
    directLabel: "Direct contact",
    emailLabel: "Email",
    whatsappLabel: "WhatsApp",
    resumeLabel: "Résumé as PDF",
    resumePt: "Português",
    resumeEn: "English"
  }
} as const;

export const footer = {
  pt: {
    credit: "Feito com Astro e hospedado na Vercel.",
    backToTop: "Voltar ao topo"
  },
  en: {
    credit: "Built with Astro and hosted on Vercel.",
    backToTop: "Back to top"
  }
} as const;
