import shotVehicleTracking from "../assets/shot-vehicle-tracking.jpg";
import shotPatoPuto from "../assets/shot-pato-puto.jpg";
import shotArenaDigital from "../assets/shot-arena-digital.jpg";
import type { Locale } from "./site";

export const caseSlugs = ["arena-digital", "salesbud", "plathanus", "deepen", "vehicle-tracking", "pato-puto"] as const;
export type CaseSlug = (typeof caseSlugs)[number];

export type DemoKind = "queue" | "offline" | "pipeline" | "experiments" | "duck";

export interface CaseFact {
  label: string;
  value: string;
}

export interface CaseDecision {
  title: string;
  body: string;
  demo?: DemoKind;
}

export interface CaseStatus {
  production: string[];
  implemented: string[];
  planned: string[];
  note: string;
}

export interface CaseLink {
  label: string;
  href: string;
}

export interface CaseCover {
  image: ImageMetadata;
  alt: string;
  caption: string;
}

export interface ScoreRow {
  goal: string;
  result: string;
  verdict: "pass" | "fail" | "open";
}

export interface CaseStudy {
  name: string;
  kind?: string;
  links?: CaseLink[];
  cover?: CaseCover;
  scorecard?: { heading: string; note: string; rows: ScoreRow[] };
  role: string;
  period: string;
  summary: string;
  highlight: string;
  lede: string;
  facts: CaseFact[];
  context: string[];
  participation: string[];
  decisions: CaseDecision[];
  delivery: string[];
  status?: CaseStatus;
  results: string[];
}

export const caseUi = {
  pt: {
    breadcrumb: "Trabalhos",
    onThisPage: "Nesta página",
    context: "Contexto e problema",
    participation: "Minha participação",
    decisions: "Decisões",
    outcome: "Entregas e resultados",
    delivered: "O que foi entregue",
    results: "Resultados",
    statusProduction: "Em produção",
    statusImplemented: "Implementado",
    statusPlanned: "Planejado",
    previous: "Caso anterior",
    next: "Próximo caso",
    allWork: "Todos os trabalhos",
    pageTitle: (name: string) => `${name}: estudo de caso | Anderson Soares Martins`
  },
  en: {
    breadcrumb: "Work",
    onThisPage: "On this page",
    context: "Context and problem",
    participation: "My part",
    decisions: "Decisions",
    outcome: "Delivery and results",
    delivered: "What shipped",
    results: "Results",
    statusProduction: "In production",
    statusImplemented: "Implemented",
    statusPlanned: "Planned",
    previous: "Previous case",
    next: "Next case",
    allWork: "All work",
    pageTitle: (name: string) => `${name}: case study | Anderson Soares Martins`
  }
} as const;

export const cases: Record<Locale, Record<CaseSlug, CaseStudy>> = {
  pt: {
    "arena-digital": {
      name: "Arena Digital",
      role: "CTO e sócio",
      period: "abr/2026 até hoje",
      summary: "Plataforma de gestão esportiva com painel web para as arenas, app para atletas e backend compartilhado.",
      highlight: "Em produção: agenda, mensalistas, comandas, financeiro e NFS-e.",
      lede: "Plataforma que conecta a gestão de arenas esportivas à experiência dos atletas. Sou CTO e sócio desde abril de 2026, em paralelo ao meu trabalho na Salesbud.",
      facts: [
        { label: "Papel", value: "CTO e sócio" },
        { label: "Período", value: "Desde abril de 2026" },
        { label: "Produto", value: "Painel web, app iOS e Android, backend compartilhado" },
        { label: "Stack", value: "Next.js, React Native com Expo, Supabase (PostgreSQL), Asaas, Vercel" }
      ],
      cover: {
        image: shotArenaDigital,
        alt: "Página pública da Arena Digital, com o título Sua arena cheia. Sua gestão no controle. Seus atletas engajados. sobre a foto de uma arena.",
        caption: "A página pública da Arena Digital. As telas internas mostram dados de clientes, por isso não estão aqui."
      },
      context: [
        "Uma arena esportiva tem muitas rotinas que dependem umas das outras. Um horário reservado vira cobrança, a comanda do bar baixa o estoque, a mensalidade entra no caixa e tudo precisa fechar no financeiro.",
        "A Arena Digital junta essa operação num mesmo sistema. Do lado do atleta, o app serve para encontrar arenas, organizar partidas e times e reservar horários."
      ],
      participation: [
        "Como CTO, conduzo a evolução técnica do produto: arquitetura, desenvolvimento e o caminho de cada mudança até produção.",
        "Trabalho no painel web, no app e no backend. Participei dos controles contra reservas duplicadas e da implementação da fila de notificações."
      ],
      decisions: [
        {
          title: "Fila de notificações no PostgreSQL",
          body: "As notificações passam por uma fila no próprio banco, em vez de sair direto da aplicação. A fila evita envios duplicados, controla a concorrência entre os processos que enviam e faz novas tentativas quando um envio falha. Essa fila rodou em produção.",
          demo: "queue"
        },
        {
          title: "Cada arena vê só os próprios dados",
          body: "Os dados são separados por arena e o acesso é validado no servidor, com políticas de segurança no banco (RLS). As permissões seguem o perfil de quem usa, como gestor, atendente ou caixa."
        },
        {
          title: "Reservas sem conflito de horário",
          body: "Dois pedidos para o mesmo horário não podem virar duas reservas. Participei dos controles de concorrência que impedem isso."
        },
        {
          title: "Cobrança que não se repete",
          body: "Na integração com o Asaas, uma cobrança sem resposta clara não é reenviada. O sistema confirma depois, pela conciliação, o que de fato aconteceu."
        },
        {
          title: "Homologação antes de produção",
          body: "As mudanças passam por homologação antes de chegar em produção, com validação do banco no CI. Em produção, acompanho o sistema com logs e traces (OpenTelemetry)."
        }
      ],
      delivery: [],
      status: {
        production: [
          "Agenda e reservas, avulsas e recorrentes",
          "Mensalistas",
          "Comandas com baixa de estoque",
          "Financeiro com caixa e relatórios",
          "Turmas",
          "Emissão de NFS-e das reservas",
          "Central de notificações e mensagens por WhatsApp",
          "Perfis e permissões por arena"
        ],
        implemented: [
          "App do atleta para iOS e Android, em teste interno",
          "Cobranças Pix com split e estornos via Asaas",
          "Assinatura Plus para atletas",
          "Campeonatos com inscrição e venda de ingressos",
          "Agente de atendimento no WhatsApp"
        ],
        planned: ["Abertura do app do atleta ao público nas lojas", "Notificações push em mais de um aparelho por atleta"],
        note: "Em produção: disponível para as arenas no painel web. Implementado: pronto no código, mas ainda não aberto ao público ou sem uso confirmado."
      },
      results: ["Ainda não tenho métricas de uso que possa publicar."]
    },
    salesbud: {
      name: "Salesbud",
      role: "Desenvolvedor Full Stack",
      period: "jan/2026 até hoje",
      summary: "Integrações nativas com CRMs para uma plataforma de IA que grava, transcreve e analisa reuniões de vendas.",
      highlight: "Cerca de 70% da base passou a usar as integrações nativas.",
      lede: "A Salesbud grava, transcreve e analisa reuniões de vendas. Trabalho nas integrações que levam esse conteúdo para o CRM de cada cliente.",
      facts: [
        { label: "Papel", value: "Desenvolvedor Full Stack" },
        { label: "Período", value: "Desde janeiro de 2026" },
        { label: "Time", value: "Com outros desenvolvedores" }
      ],
      context: [
        "Depois de cada reunião, a informação precisa chegar ao CRM que o cliente já usa: transcrição, resumo, tarefas, atualização de oportunidades e dados de clientes e reuniões.",
        "Cada cliente tem regras próprias. Adaptar uma integração dependia de código e de pedidos ao time."
      ],
      participation: [
        "Participei com outros desenvolvedores de todo o caminho: do levantamento das necessidades até a produção.",
        "Depois da entrega, acompanhei o funcionamento das integrações por logs."
      ],
      decisions: [
        {
          title: "Personalização no painel, não no código",
          body: "O que antes dependia de personalização em código passou a ser configurado pelo painel."
        },
        {
          title: "Acompanhamento por logs",
          body: "Integração com sistema de terceiro depende de dados reais. Os logs mostram como cada sincronização se comportou depois da entrega."
        }
      ],
      delivery: [
        "Integrações nativas com CRMs, configuráveis pelo painel",
        "Envio de transcrições, resumos, tarefas, oportunidades e dados de clientes e reuniões"
      ],
      results: [
        "Cerca de 70% da base de clientes passou a usar as integrações nativas.",
        "Com a configuração pelo painel, diminuíram os pedidos de ajuste ao time."
      ]
    },
    plathanus: {
      name: "Plathanus",
      role: "Desenvolvedor Full Stack",
      period: "jan/2025 a jan/2026",
      summary: "App offline-first para técnicos em campo e uma plataforma de portfólios para profissionais de saúde e estética.",
      highlight: "Os dois produtos foram usados.",
      lede: "Na Plathanus trabalhei em dois produtos: o app de uma operação de técnicos em campo e uma plataforma de portfólios para médicos e profissionais de estética.",
      facts: [
        { label: "Papel", value: "Desenvolvedor Full Stack" },
        { label: "Período", value: "Janeiro de 2025 a janeiro de 2026" },
        { label: "Time", value: "App com apoio da equipe do sistema web. Plataforma com outro desenvolvedor." },
        { label: "Stack", value: "React Native com persistência local e sincronização. AWS." }
      ],
      context: [
        "O app atendia uma operação de manutenção e limpeza. Os técnicos registram os atendimentos em campo, e nem sempre há internet onde eles estão.",
        "A plataforma de portfólios começou do zero: base do projeto, infraestrutura e regras de negócio."
      ],
      participation: [
        "Fiquei responsável pelo aplicativo, com apoio da equipe que cuidava do sistema web.",
        "Na plataforma de portfólios, trabalhei com outro desenvolvedor da base e da arquitetura na AWS até a entrega."
      ],
      decisions: [
        {
          title: "Offline-first no app de campo",
          body: "O app grava primeiro no aparelho e sincroniza quando a conexão volta. O técnico consegue registrar o atendimento mesmo sem sinal.",
          demo: "offline"
        },
        {
          title: "Arquitetura na AWS desde a base",
          body: "Na plataforma de portfólios, participei desde a base do projeto: arquitetura na AWS, regras de negócio e entrada em produção."
        }
      ],
      delivery: ["App de campo com registro offline e sincronização", "Plataforma de portfólios para profissionais de saúde e estética"],
      results: ["Os dois produtos foram usados. Não tenho métricas confirmadas de resultado, então não cito números."]
    },
    deepen: {
      name: "Deepen (Palmsoft)",
      role: "Desenvolvedor Frontend",
      period: "jan/2023 a jan/2025",
      summary: "App de uma rede social para o setor da construção, com feed, mensagens em tempo real e vídeos.",
      highlight: "O app foi publicado e usado.",
      lede: "Participei desde o início do aplicativo de uma rede social para profissionais da construção.",
      facts: [
        { label: "Papel", value: "Desenvolvedor Frontend" },
        { label: "Período", value: "Janeiro de 2023 a janeiro de 2025" },
        { label: "Time", value: "Com apoio da equipe" },
        { label: "Stack", value: "React Native" }
      ],
      context: [
        "O produto era uma rede social para o setor da construção, com feed, mensagens em tempo real, notificações e vídeos de fontes diferentes, incluindo YouTube."
      ],
      participation: [
        "Atuei amplamente no desenvolvimento do app desde a primeira versão, com apoio da equipe.",
        "Validei com o time os fluxos de comunicação: mensagens e notificações."
      ],
      decisions: [
        {
          title: "Vídeos de várias fontes no mesmo feed",
          body: "O feed exibia vídeos de origens diferentes, incluindo YouTube. Trabalhei na exibição desses formatos e no desempenho do carregamento de conteúdo."
        },
        {
          title: "Mensagens em tempo real e notificações",
          body: "Trabalhei, com apoio da equipe, nas mensagens em tempo real e nas notificações push, e validei esses fluxos com o time."
        }
      ],
      delivery: ["App com feed, mensagens em tempo real, notificações push e vídeos"],
      results: ["O app foi publicado e usado. Não acompanhei a manutenção depois que saí."]
    },
    "vehicle-tracking": {
      name: "Rastreamento de ônibus",
      kind: "Projeto de estudo",
      role: "Projeto de estudo",
      period: "dez/2026",
      summary: "Posição GPS dos ônibus em tempo real: ingestão, fila, histórico com PostGIS e mapa da central por WebSocket.",
      highlight: "2.000 posições por segundo numa instância de cada papel, com cada decisão registrada e medida.",
      lede: "Um serviço que recebe a posição GPS dos ônibus, guarda o histórico e mostra cada veículo em tempo real no mapa da central. Fiz como projeto de estudo, com cada decisão registrada e, sempre que possível, medida.",
      facts: [
        { label: "Tipo", value: "Projeto de estudo, código aberto" },
        { label: "Período", value: "Dezembro de 2026" },
        { label: "Papel", value: "Autor, da especificação aos testes de carga" },
        { label: "Stack", value: "NestJS sobre Fastify, Redis Streams, PostgreSQL com PostGIS, WebSocket, k6, Prometheus e Grafana" }
      ],
      links: [
        { label: "Código no GitHub", href: "https://github.com/Anderson-Soares-Martins/vehicle-tracking-service" },
        { label: "API de escala de viagens", href: "https://github.com/Anderson-Soares-Martins/trip-scheduling-api" }
      ],
      cover: {
        image: shotVehicleTracking,
        alt: "Mapa da central com 200 ônibus em duas frotas sobre Cuiabá. O painel lateral mostra 200 veículos online, 40 posições por segundo e latência p95 de 9 ms até a tela.",
        caption: "O mapa da central durante a demo, com 200 ônibus simulados em duas frotas. Mapa: Leaflet, © Stadia Maps, © OpenMapTiles, © colaboradores do OpenStreetMap."
      },
      context: [
        "Cada ônibus manda a posição a cada 5 segundos. A meta era aguentar 10.000 veículos, ou 2.000 posições por segundo, sem perder nenhuma posição aceita.",
        "Na central, cada atendente acompanha no mapa só as frotas que tem permissão para ver, e o histórico precisa ficar disponível para consulta. O serviço se integra a uma API de escala de viagens em Go que fiz antes, num desafio técnico."
      ],
      participation: [
        "Fiz o projeto sozinho, da especificação aos testes de carga. Cada decisão importante tem um ADR com o contexto, as opções e as consequências. São 20 no repositório.",
        "Também escrevi o simulador, que roda os ônibus por ruas reais de Cuiabá, e uma suíte de testes de caixa-preta que mata o worker e corta o Postgres e o Redis com o serviço rodando."
      ],
      decisions: [
        {
          title: "Separar quem recebe de quem processa",
          body: "A api só autentica, valida, descarta duplicatas, põe a posição na fila e responde 202. O worker lê a fila e o gateway entrega as posições aos mapas por WebSocket. Os três são o mesmo código, com o papel escolhido por uma variável de ambiente, para escalar e medir cada parte em separado."
        },
        {
          title: "O mapa continua vivo com o banco fora",
          body: "O worker lê a fila em dois grupos independentes. Um grava o histórico no Postgres e o outro atualiza a última posição e publica a novidade. Se o banco cai, o mapa segue atualizando. Uma posição só sai da fila quando os dois grupos confirmam, e nenhuma posição aceita se perdeu nas 18 execuções válidas de carga.",
          demo: "pipeline"
        },
        {
          title: "A última posição só anda para frente",
          body: "Uma posição atrasada vai para o histórico, mas não faz o ônibus voltar no mapa. A comparação e a troca são atômicas no Redis, e o horário de visto por último é marcado na chegada, para uma fila atrasada não gerar offline falso."
        },
        {
          title: "Medir antes de decidir",
          body: "Rodei sete experimentos com a hipótese e a regra de decisão escritas antes da primeira medida, uma variável por vez e três execuções por opção. Nenhuma decisão de arquitetura mudou, mas agora cada uma tem número.",
          demo: "experiments"
        }
      ],
      delivery: [
        "API de ingestão, worker e gateway WebSocket, num só código",
        "Mapa da central com Leaflet, em HTML, CSS e JavaScript",
        "Simulador com rotas por ruas reais, a partir do OpenStreetMap",
        "Métricas no Prometheus e dashboard no Grafana",
        "Suíte de caixa-preta com Testcontainers e Toxiproxy",
        "20 ADRs e o relatório de cada experimento",
        "Um comando sobe tudo e abre o mapa com 200 ônibus"
      ],
      scorecard: {
        heading: "Metas da especificação",
        note: "Medido num Apple M4 Pro, com o k6 na mesma máquina. Cada número é a mediana de 3 execuções.",
        rows: [
          { goal: "Pelo menos 2.000 posições por segundo", result: "2.000/s com 10.000 veículos, sem descarte", verdict: "pass" },
          { goal: "Ingestão em regime: p95 abaixo de 50 ms", result: "p95 de 1,36 ms e p99 de 2,34 ms", verdict: "pass" },
          { goal: "Ingestão no pico: p95 abaixo de 50 ms", result: "p95 de 513 ms com 5.000 veículos mandando 60 posições de uma vez", verdict: "fail" },
          { goal: "Da posição ao mapa: p95 abaixo de 1 s", result: "p95 de 9 ms, medido no cliente", verdict: "pass" },
          { goal: "Pelo menos 500 conexões WebSocket", result: "500 conexões e 100.000 mensagens/s, sem descarte", verdict: "pass" },
          { goal: "Memória estável em 1 hora", result: "Heap subiu 11,9% e 10,8% em duas execuções, contra o limite de 10%", verdict: "open" },
          { goal: "Nenhuma posição perdida se o worker reinicia", result: "Zero perdidas em 3 execuções, com SIGKILL e SIGTERM", verdict: "pass" }
        ]
      },
      results: [
        "Uma instância de cada papel aguenta a meta e quebra perto de 20.000 requisições por segundo. O gargalo é o processo único da api.",
        "Duas metas não fecharam, e o repositório registra isso junto com as que passaram."
      ]
    },
    "pato-puto": {
      name: "Pato Puto",
      kind: "Projeto paralelo",
      role: "Projeto paralelo, com Vitor Lostada",
      period: "mai/2025",
      summary: "Um pato de estimação para o computador: anda pela tela, olha o que você está fazendo e comenta com sarcasmo.",
      highlight: "Fiz a primeira versão do app desktop, em Electron.",
      lede: "Um pato que anda pela tela do computador, olha o que você está fazendo e solta um comentário curto e debochado. Criei com o Vitor Lostada, e a primeira versão do app desktop foi minha.",
      facts: [
        { label: "Tipo", value: "Projeto paralelo, em dupla" },
        { label: "Minha parte", value: "Primeira versão do app desktop, em maio de 2025" },
        { label: "Stack", value: "Electron, React, TypeScript e a API da OpenAI" },
        { label: "Site", value: "patoputo.com" }
      ],
      links: [
        { label: "patoputo.com", href: "https://patoputo.com" },
        { label: "Código no GitHub", href: "https://github.com/VitorLostada/pato-puto" }
      ],
      cover: {
        image: shotPatoPuto,
        alt: "Página do Pato Puto com fundo creme, o título O Pato Puto, o subtítulo Seu novo melhor amigo e o botão Baixar para Mac, entre duas gravuras de patos.",
        caption: "O site do Pato Puto, em patoputo.com."
      },
      context: [
        "O Pato Puto é um bichinho de desktop. Ele anda de um lado para o outro na tela e, de tempos em tempos, comenta o que a pessoa está fazendo, em frases curtas e sarcásticas.",
        "Para isso, o app precisa ver a tela, entender o que aparece nela e lembrar do que já viu, para o comentário parecer de alguém que acompanha a pessoa."
      ],
      participation: [
        "O repositório é do Vitor Lostada. Meus commits são de maio de 2025 e montam a primeira versão do app desktop: a janela transparente, o pato andando pela tela, o balão de mensagens e a captura de tela enviada para a IA comentar.",
        "Depois disso, o Vitor seguiu com a maior parte da evolução, como a API, o login, o pagamento por Pix e o site."
      ],
      decisions: [
        {
          title: "Um pato solto na tela",
          body: "O pato vive numa janela transparente do Electron. Para quem usa, ele parece andar direto sobre a área de trabalho, sem moldura nem janela em volta.",
          demo: "duck"
        },
        {
          title: "Da captura de tela ao comentário",
          body: "O app captura a tela, a IA descreve o que aparece e, a partir dessa descrição, gera um comentário curto. Na primeira versão, que fiz, a captura e as chamadas à IA rodavam no processo principal do Electron."
        },
        {
          title: "Memória para o sarcasmo fazer sentido",
          body: "O comentário leva em conta memórias recentes e antigas, para o pato retomar o que a pessoa já fez. Escrevi a primeira geração dessas memórias, que depois passou para a API."
        }
      ],
      delivery: [
        "Primeira versão do app desktop em Electron, com React e TypeScript",
        "Pato andando numa janela transparente, com balão de mensagens",
        "Captura de tela enviada para a IA comentar, com memória do que já viu"
      ],
      results: ["O site está no ar, com download para Mac.", "Não tenho métricas de uso que possa publicar."]
    }
  },
  en: {
    "arena-digital": {
      name: "Arena Digital",
      role: "CTO and co-owner",
      period: "Apr 2026 to present",
      summary: "A sports venue management platform with a web dashboard for venues, an app for players and a shared backend.",
      highlight: "In production: scheduling, recurring members, tabs, finance and service invoices.",
      lede: "A platform that connects sports venue operations with the player experience. I have been CTO and co-owner since April 2026, alongside my job at Salesbud.",
      facts: [
        { label: "Role", value: "CTO and co-owner" },
        { label: "Period", value: "Since April 2026" },
        { label: "Product", value: "Web dashboard, iOS and Android app, shared backend" },
        { label: "Stack", value: "Next.js, React Native with Expo, Supabase (PostgreSQL), Asaas, Vercel" }
      ],
      cover: {
        image: shotArenaDigital,
        alt: "The public Arena Digital page, with the headline Sua arena cheia. Sua gestão no controle. Seus atletas engajados. over a photo of a sports venue.",
        caption: "The public Arena Digital page, in Portuguese. Inside the product, the screens show client data, so they are not here."
      },
      context: [
        "A sports venue runs on routines that depend on each other. A booked slot becomes a charge, a bar tab draws down inventory, a monthly fee goes into the cash register and everything has to reconcile in the books.",
        "Arena Digital brings that operation into one system. On the player side, the app is for finding venues, organizing games and teams, and booking time slots."
      ],
      participation: [
        "As CTO, I lead the technical evolution of the product: architecture, development and the path every change takes to production.",
        "I work on the web dashboard, the app and the backend. I contributed to the controls against double bookings and to building the notification queue."
      ],
      decisions: [
        {
          title: "A notification queue in PostgreSQL",
          body: "Notifications go through a queue in the database itself instead of being sent straight from the application. The queue prevents duplicate sends, controls concurrency between the processes that send and retries when a send fails. This queue ran in production.",
          demo: "queue"
        },
        {
          title: "Each venue sees only its own data",
          body: "Data is separated per venue and access is checked on the server, backed by row-level security policies in the database. Permissions follow each user's role, such as manager, front desk or cashier."
        },
        {
          title: "No double bookings",
          body: "Two requests for the same time slot cannot turn into two bookings. I contributed to the concurrency controls that prevent it."
        },
        {
          title: "Charges that are never sent twice",
          body: "In the Asaas integration, a charge without a clear response is not resent. The system confirms what actually happened later, through reconciliation."
        },
        {
          title: "Staging before production",
          body: "Changes go through a staging environment before production, with database validation in CI. In production, I follow the system with logs and traces (OpenTelemetry)."
        }
      ],
      delivery: [],
      status: {
        production: [
          "Scheduling and bookings, single and recurring",
          "Recurring members",
          "Bar tabs that draw down inventory",
          "Finance with cash register and reports",
          "Classes",
          "Service invoices (NFS-e) for bookings",
          "Notification center and WhatsApp messages",
          "Roles and permissions per venue"
        ],
        implemented: [
          "Player app for iOS and Android, in internal testing",
          "Pix charges with split payments and refunds through Asaas",
          "Plus subscription for players",
          "Tournaments with registration and ticket sales",
          "Customer service agent on WhatsApp"
        ],
        planned: ["Opening the player app to the public in the stores", "Push notifications on more than one device per player"],
        note: "In production: available to venues in the web dashboard. Implemented: done in code, but not yet open to the public or without confirmed use."
      },
      results: ["I do not have usage metrics I can publish yet."]
    },
    salesbud: {
      name: "Salesbud",
      role: "Full Stack Developer",
      period: "Jan 2026 to present",
      summary: "Native CRM integrations for an AI platform that records, transcribes and analyzes sales meetings.",
      highlight: "About 70% of the customer base moved to the native integrations.",
      lede: "Salesbud records, transcribes and analyzes sales meetings. I work on the integrations that take that content into each customer's CRM.",
      facts: [
        { label: "Role", value: "Full Stack Developer" },
        { label: "Period", value: "Since January 2026" },
        { label: "Team", value: "With other developers" }
      ],
      context: [
        "After every meeting, the information has to reach the CRM the customer already uses: transcripts, summaries, tasks, opportunity updates and customer and meeting data.",
        "Every customer has their own rules. Adapting an integration used to depend on code and on requests to the team."
      ],
      participation: [
        "I worked with other developers along the whole path, from gathering requirements to production.",
        "After release, I followed how the integrations behaved through logs."
      ],
      decisions: [
        {
          title: "Customization in the dashboard, not in code",
          body: "What used to depend on custom code became something configured from the dashboard."
        },
        {
          title: "Following releases through logs",
          body: "An integration with a third-party system depends on real data. Logs show how each sync behaved after release."
        }
      ],
      delivery: [
        "Native CRM integrations, configured from the dashboard",
        "Transcripts, summaries, tasks, opportunities and customer and meeting data sent to the CRM"
      ],
      results: [
        "About 70% of the customer base moved to the native integrations.",
        "With configuration in the dashboard, fewer adjustment requests reached the team."
      ]
    },
    plathanus: {
      name: "Plathanus",
      role: "Full Stack Developer",
      period: "Jan 2025 to Jan 2026",
      summary: "An offline-first app for field technicians and a portfolio platform for medical and aesthetics professionals.",
      highlight: "Both products were used.",
      lede: "At Plathanus I worked on two products: the app for a field technician operation and a portfolio platform for doctors and aesthetics professionals.",
      facts: [
        { label: "Role", value: "Full Stack Developer" },
        { label: "Period", value: "January 2025 to January 2026" },
        { label: "Team", value: "App with support from the web system team. Platform with another developer." },
        { label: "Stack", value: "React Native with local persistence and sync. AWS." }
      ],
      context: [
        "The app served a maintenance and cleaning operation. Technicians log their service visits in the field, and there is not always internet where they are.",
        "The portfolio platform started from scratch: project foundation, infrastructure and business rules."
      ],
      participation: [
        "I owned the app, with support from the team responsible for the web system.",
        "On the portfolio platform, I worked with another developer from the foundation and the AWS architecture through delivery."
      ],
      decisions: [
        {
          title: "Offline-first in the field app",
          body: "The app saves to the device first and syncs when the connection comes back. Technicians can log a visit even with no signal.",
          demo: "offline"
        },
        {
          title: "AWS architecture from the foundation",
          body: "On the portfolio platform, I took part from the foundation of the project: the AWS architecture, the business rules and the release to production."
        }
      ],
      delivery: ["Field app with offline logging and sync", "Portfolio platform for medical and aesthetics professionals"],
      results: ["Both products were used. I do not have confirmed outcome metrics, so I do not quote numbers."]
    },
    deepen: {
      name: "Deepen (Palmsoft)",
      role: "Frontend Developer",
      period: "Jan 2023 to Jan 2025",
      summary: "A social network app for the construction industry, with a feed, real-time messaging and video.",
      highlight: "The app was released and used.",
      lede: "I worked on the app for a social network for construction professionals from the very beginning.",
      facts: [
        { label: "Role", value: "Frontend Developer" },
        { label: "Period", value: "January 2023 to January 2025" },
        { label: "Team", value: "With support from the team" },
        { label: "Stack", value: "React Native" }
      ],
      context: [
        "The product was a social network for the construction industry, with a feed, real-time messaging, notifications and video from different sources, including YouTube."
      ],
      participation: [
        "I worked broadly on the app from its first version, with support from the team.",
        "I validated the communication flows with the team: messaging and notifications."
      ],
      decisions: [
        {
          title: "Video from several sources in one feed",
          body: "The feed showed video from different sources, including YouTube. I worked on displaying those formats and on content loading performance."
        },
        {
          title: "Real-time messaging and notifications",
          body: "With support from the team, I worked on real-time messaging and push notifications, and validated those flows with the team."
        }
      ],
      delivery: ["App with a feed, real-time messaging, push notifications and video"],
      results: ["The app was released and used. I did not follow its maintenance after I left."]
    },
    "vehicle-tracking": {
      name: "Bus tracking",
      kind: "Study project",
      role: "Study project",
      period: "Dec 2026",
      summary: "Real-time GPS positions for buses: ingestion, a queue, history with PostGIS and a dispatch map over WebSocket.",
      highlight: "2,000 positions per second on one instance of each role, with every decision written down and measured.",
      lede: "A service that receives bus GPS positions, stores the history and shows each vehicle in real time on the dispatch map. I built it as a study project, with every decision written down and, wherever possible, measured.",
      facts: [
        { label: "Type", value: "Study project, open source" },
        { label: "Period", value: "December 2026" },
        { label: "Role", value: "Author, from the spec to the load tests" },
        { label: "Stack", value: "NestJS on Fastify, Redis Streams, PostgreSQL with PostGIS, WebSocket, k6, Prometheus and Grafana" }
      ],
      links: [
        { label: "Code on GitHub", href: "https://github.com/Anderson-Soares-Martins/vehicle-tracking-service" },
        { label: "Trip scheduling API", href: "https://github.com/Anderson-Soares-Martins/trip-scheduling-api" }
      ],
      cover: {
        image: shotVehicleTracking,
        alt: "The dispatch map with 200 buses in two fleets over Cuiabá. The side panel shows 200 vehicles online, 40 positions per second and 9 ms p95 latency to the screen.",
        caption: "The dispatch map during the demo, with 200 simulated buses in two fleets. Map: Leaflet, © Stadia Maps, © OpenMapTiles, © OpenStreetMap contributors."
      },
      context: [
        "Each bus sends its position every 5 seconds. The goal was to handle 10,000 vehicles, or 2,000 positions per second, without losing any accepted position.",
        "At the dispatch center, each operator follows only the fleets they are allowed to see, and the history has to be available for queries. The service integrates with a trip scheduling API in Go that I built earlier for a take-home challenge."
      ],
      participation: [
        "I built it alone, from the spec to the load tests. Every important decision has an ADR with the context, the options and the consequences. There are 20 in the repository.",
        "I also wrote the simulator, which drives the buses along real streets in Cuiabá, and a black-box test suite that kills the worker and cuts Postgres and Redis while the service runs."
      ],
      decisions: [
        {
          title: "Separate receiving from processing",
          body: "The api only authenticates, validates, drops duplicates, queues the position and answers 202. The worker reads the queue and the gateway delivers positions to the maps over WebSocket. All three are the same codebase, with the role picked by an environment variable, so each part can be scaled and measured on its own."
        },
        {
          title: "The map stays live with the database down",
          body: "The worker reads the queue in two independent groups. One writes the history to Postgres, the other updates the latest position and publishes it. If the database goes down, the map keeps updating. A position only leaves the queue when both groups acknowledge it, and no accepted position was lost across the 18 valid load runs.",
          demo: "pipeline"
        },
        {
          title: "The latest position only moves forward",
          body: "A late position goes into the history but does not move the bus back on the map. The compare and swap is atomic in Redis, and the last-seen time is set on arrival, so a delayed queue does not produce false offline states."
        },
        {
          title: "Measure before deciding",
          body: "I ran seven experiments with the hypothesis and the decision rule written before the first measurement, one variable at a time and three runs per option. No architecture decision changed, but each one now has a number behind it.",
          demo: "experiments"
        }
      ],
      delivery: [
        "Ingestion API, worker and WebSocket gateway in one codebase",
        "Dispatch map with Leaflet, in plain HTML, CSS and JavaScript",
        "Simulator with routes along real streets, from OpenStreetMap",
        "Metrics in Prometheus and a Grafana dashboard",
        "Black-box suite with Testcontainers and Toxiproxy",
        "20 ADRs and a report for each experiment",
        "One command starts everything and opens the map with 200 buses"
      ],
      scorecard: {
        heading: "Goals from the spec",
        note: "Measured on an Apple M4 Pro, with k6 on the same machine. Each number is the median of 3 runs.",
        rows: [
          { goal: "At least 2,000 positions per second", result: "2,000/s with 10,000 vehicles, nothing dropped", verdict: "pass" },
          { goal: "Steady ingestion: p95 under 50 ms", result: "1.36 ms p95 and 2.34 ms p99", verdict: "pass" },
          { goal: "Ingestion at peak: p95 under 50 ms", result: "513 ms p95 with 5,000 vehicles sending 60 positions at once", verdict: "fail" },
          { goal: "Position to map: p95 under 1 s", result: "9 ms p95, measured on the client", verdict: "pass" },
          { goal: "At least 500 WebSocket connections", result: "500 connections and 100,000 messages/s, nothing dropped", verdict: "pass" },
          { goal: "Stable memory over 1 hour", result: "Heap grew 11.9% and 10.8% in two runs, against a 10% limit", verdict: "open" },
          { goal: "No position lost when the worker restarts", result: "Zero lost in 3 runs, with SIGKILL and SIGTERM", verdict: "pass" }
        ]
      },
      results: [
        "One instance of each role meets the goal and breaks at around 20,000 requests per second. The bottleneck is the single api process.",
        "Two goals were not met, and the repository records that next to the ones that passed."
      ]
    },
    "pato-puto": {
      name: "Pato Puto",
      kind: "Side project",
      role: "Side project, with Vitor Lostada",
      period: "May 2025",
      summary: "A desktop pet duck that walks across your screen, looks at what you are doing and comments with sarcasm.",
      highlight: "I built the first version of the desktop app, in Electron.",
      lede: "A duck that walks across your computer screen, looks at what you are doing and drops a short, snarky comment. I created it with Vitor Lostada, and the first version of the desktop app was mine. The name is Portuguese slang for an angry duck.",
      facts: [
        { label: "Type", value: "Side project, built by two people" },
        { label: "My part", value: "First version of the desktop app, May 2025" },
        { label: "Stack", value: "Electron, React, TypeScript and the OpenAI API" },
        { label: "Site", value: "patoputo.com" }
      ],
      links: [
        { label: "patoputo.com", href: "https://patoputo.com" },
        { label: "Code on GitHub", href: "https://github.com/VitorLostada/pato-puto" }
      ],
      cover: {
        image: shotPatoPuto,
        alt: "The Pato Puto page with a cream background, the title O Pato Puto, the subtitle Seu novo melhor amigo and a Download for Mac button, between two engravings of ducks.",
        caption: "The Pato Puto site, at patoputo.com. The page is in Portuguese."
      },
      context: [
        "Pato Puto is a desktop pet. It walks back and forth across the screen and, every now and then, comments on what the person is doing, in short, sarcastic lines.",
        "To do that, the app has to see the screen, understand what is on it and remember what it has already seen, so the comment sounds like it comes from someone who has been watching."
      ],
      participation: [
        "The repository belongs to Vitor Lostada. My commits are from May 2025 and make up the first version of the desktop app: the transparent window, the duck walking across the screen, the speech balloon and the screen capture sent to the AI to comment on.",
        "After that, Vitor took the project forward, including the API, login, Pix payments and the site."
      ],
      decisions: [
        {
          title: "A duck loose on the screen",
          body: "The duck lives in a transparent Electron window. To the person using it, it looks like it walks right on top of the desktop, with no frame or window around it.",
          demo: "duck"
        },
        {
          title: "From screen capture to comment",
          body: "The app captures the screen, the AI describes what is on it and, from that description, writes a short comment. In the first version, which I built, the capture and the AI calls ran in Electron's main process."
        },
        {
          title: "Memory, so the sarcasm makes sense",
          body: "The comment takes recent and older memories into account, so the duck can bring up what the person did before. I wrote the first version of that memory generation, which later moved to the API."
        }
      ],
      delivery: [
        "First version of the desktop app in Electron, with React and TypeScript",
        "The duck walking in a transparent window, with a speech balloon",
        "Screen capture sent to the AI to comment on, with memory of what it has seen"
      ],
      results: ["The site is live, with a download for Mac.", "I have no usage metrics I can publish."]
    }
  }
};

export function adjacentCases(slug: CaseSlug) {
  const index = caseSlugs.indexOf(slug);
  const previous = index > 0 ? caseSlugs[index - 1] : null;
  const next = index < caseSlugs.length - 1 ? caseSlugs[index + 1] : null;
  return { previous, next };
}
