export const queueDemo = {
  pt: {
    title: "Como a fila funciona",
    caption: "Ilustração simplificada do mecanismo. Não é uma tela do produto.",
    previous: "Etapa anterior",
    next: "Próxima etapa",
    restart: "Recomeçar",
    stepLabel: "Etapa",
    of: "de",
    columns: { item: "Notificação", state: "Situação" },
    rows: ["Reserva confirmada", "Reserva confirmada, de novo", "Mensagem no time", "Lembrete de horário"],
    states: {
      pending: "Na fila",
      dropped: "Descartada, já estava na fila",
      workerA: "Com o processo 1",
      workerB: "Com o processo 2",
      failed: "Falhou, nova tentativa agendada",
      sent: "Enviada"
    },
    steps: [
      "Cada evento entra na fila, dentro do banco.",
      "Um evento repetido é descartado pela regra de unicidade.",
      "Cada processo reserva um lote. Um item reservado não é pego por outro processo.",
      "Uma falha temporária devolve o item para a fila, com nova tentativa mais tarde.",
      "Na nova tentativa, o envio é concluído."
    ]
  },
  en: {
    title: "How the queue works",
    caption: "A simplified illustration of the mechanism. Not a product screen.",
    previous: "Previous step",
    next: "Next step",
    restart: "Start over",
    stepLabel: "Step",
    of: "of",
    columns: { item: "Notification", state: "Status" },
    rows: ["Booking confirmed", "Booking confirmed, again", "Team message", "Time slot reminder"],
    states: {
      pending: "Queued",
      dropped: "Dropped, already queued",
      workerA: "Claimed by worker 1",
      workerB: "Claimed by worker 2",
      failed: "Failed, retry scheduled",
      sent: "Sent"
    },
    steps: [
      "Each event enters the queue, inside the database.",
      "A repeated event is dropped by the uniqueness rule.",
      "Each worker claims a batch. A claimed item is not picked up by another worker.",
      "A temporary failure puts the item back in the queue, with a retry later.",
      "On the retry, the send completes."
    ]
  }
} as const;

export const queueTimeline = [
  ["pending", "hidden", "pending", "pending"],
  ["pending", "dropped", "pending", "pending"],
  ["workerA", "dropped", "workerA", "workerB"],
  ["sent", "dropped", "sent", "failed"],
  ["sent", "dropped", "sent", "sent"]
] as const;

export const offlineDemo = {
  pt: {
    title: "Registro sem internet",
    caption: "Ilustração simplificada do comportamento offline-first. Não é uma tela do app.",
    online: "Com internet",
    offline: "Sem internet",
    goOffline: "Desligar internet",
    goOnline: "Ligar internet",
    record: "Registrar atendimento",
    device: "No aparelho",
    server: "No servidor",
    item: "Atendimento",
    pending: "aguardando conexão",
    synced: "sincronizado",
    savedOffline: "salvo no aparelho. Vai para o servidor quando a conexão voltar.",
    savedOnline: "salvo e sincronizado.",
    reconnected: "Conexão de volta. Pendências sincronizadas.",
    emptyServer: "Nada por aqui ainda."
  },
  en: {
    title: "Logging without internet",
    caption: "A simplified illustration of the offline-first behavior. Not an app screen.",
    online: "Online",
    offline: "Offline",
    goOffline: "Turn internet off",
    goOnline: "Turn internet on",
    record: "Log a visit",
    device: "On the device",
    server: "On the server",
    item: "Visit",
    pending: "waiting for connection",
    synced: "synced",
    savedOffline: "saved on the device. It goes to the server when the connection comes back.",
    savedOnline: "saved and synced.",
    reconnected: "Back online. Pending visits synced.",
    emptyServer: "Nothing here yet."
  }
} as const;

export interface ExperimentBar {
  label: string;
  value: number;
  display: string;
  chosen?: boolean;
}

export interface Experiment {
  id: string;
  question: string;
  result: string;
  decision: string;
  metric: string;
  bars: ExperimentBar[];
}

export const experimentsDemo = {
  pt: {
    title: "Os experimentos",
    hint: "Escolha um experimento para ver a pergunta, a medida e a decisão.",
    tablistLabel: "Experimentos",
    questionLabel: "Pergunta",
    resultLabel: "O que a medida mostrou",
    decisionLabel: "Decisão",
    chosenLabel: "escolhida",
    caption: "Números do repositório do projeto, medidos na minha máquina. As barras comparam as opções de cada experimento entre si.",
    items: [
      {
        id: "E01",
        question: "Polling, SSE ou WebSocket para 500 mapas?",
        result: "SSE e WebSocket custaram o mesmo. O polling a cada 5 s gastou 67% menos CPU do servidor, mas levou 4,75 s até o mapa (p95), contra 6 ms do WebSocket.",
        decision: "Fica o WebSocket.",
        metric: "CPU do servidor, relativa ao WebSocket",
        bars: [
          { label: "WebSocket", value: 1, display: "1×", chosen: true },
          { label: "SSE", value: 1, display: "≈ 1×" },
          { label: "Polling a cada 5 s", value: 0.33, display: "0,33×" }
        ]
      },
      {
        id: "E02",
        question: "Gravar o histórico por linha, em lote ou com COPY?",
        result: "O lote gravou 95 vezes mais que uma linha por transação. Numa outra bateria, com 4 milhões de linhas, o COPY gravou 15% menos que o lote.",
        decision: "Fica o lote.",
        metric: "Linhas gravadas por segundo, relativas a uma linha por transação",
        bars: [
          { label: "Em lote", value: 95, display: "95×", chosen: true },
          { label: "Uma linha por transação", value: 1, display: "1×" }
        ]
      },
      {
        id: "E03",
        question: "Uma ou duas instâncias da api?",
        result: "A segunda api subiu o teto de 18.937 para 22.903 requisições por segundo, 21% a mais. O gargalo seguinte não foi identificado.",
        decision: "Escalar por réplica. O próximo gargalo ficou em aberto no ADR.",
        metric: "Teto em requisições por segundo",
        bars: [
          { label: "Duas apis", value: 22903, display: "22.903", chosen: true },
          { label: "Uma api", value: 18937, display: "18.937" }
        ]
      },
      {
        id: "E04",
        question: "Mandar todas as frotas a todo mapa, ou só as que ele assina?",
        result: "Com 50 mapas, mandar tudo custou 5,47 vezes a CPU do gateway e 10 vezes os bytes.",
        decision: "Fica a assinatura por frota.",
        metric: "CPU do gateway, relativa à assinatura por frota",
        bars: [
          { label: "Só as frotas assinadas", value: 1, display: "1×", chosen: true },
          { label: "Todas as frotas", value: 5.47, display: "5,47×" }
        ]
      },
      {
        id: "E07",
        question: "Nest com Express, Nest com Fastify ou Fastify puro?",
        result: "A 2.000 req/s, o Fastify puro gastou 3% menos CPU por requisição, dentro do ruído, e o Express 18% a mais. Os três quebraram no mesmo ponto.",
        decision: "Fica o Nest com Fastify.",
        metric: "CPU por requisição, relativa ao Nest com Fastify",
        bars: [
          { label: "Nest com Fastify", value: 1, display: "1×", chosen: true },
          { label: "Fastify puro", value: 0.97, display: "0,97×" },
          { label: "Nest com Express", value: 1.18, display: "1,18×" }
        ]
      },
      {
        id: "E08",
        question: "Tabela comum ou hypertable do TimescaleDB?",
        result: "A escrita foi igual. A consulta de 1 hora ficou 54% mais lenta no p95, e a compressão deu 2,32 vezes, abaixo das 3 pedidas.",
        decision: "Fica a tabela comum, com as ressalvas registradas no ADR.",
        metric: "Tempo da consulta de 1 hora (p95), relativo à tabela comum",
        bars: [
          { label: "Tabela comum", value: 1, display: "1×", chosen: true },
          { label: "Hypertable", value: 1.54, display: "1,54×" }
        ]
      },
      {
        id: "E09",
        question: "Fila de conexões da api: 511, o padrão do Node, ou 4.096?",
        result: "Com 4.096, os resets e a espera para conectar somem, mas a duração no pico piora 3,6 vezes.",
        decision: "Fica o padrão do Node.",
        metric: "Duração no pico, relativa ao padrão",
        bars: [
          { label: "511, o padrão", value: 1, display: "1×", chosen: true },
          { label: "4.096", value: 3.6, display: "3,6×" }
        ]
      }
    ] satisfies Experiment[]
  },
  en: {
    title: "The experiments",
    hint: "Pick an experiment to see the question, the measurement and the decision.",
    tablistLabel: "Experiments",
    questionLabel: "Question",
    resultLabel: "What the measurement showed",
    decisionLabel: "Decision",
    chosenLabel: "chosen",
    caption: "Numbers from the project repository, measured on my machine. The bars compare the options within each experiment.",
    items: [
      {
        id: "E01",
        question: "Polling, SSE or WebSocket for 500 maps?",
        result: "SSE and WebSocket cost the same. Polling every 5 s used 67% less server CPU, but took 4.75 s to reach the map (p95), against 6 ms for WebSocket.",
        decision: "WebSocket stays.",
        metric: "Server CPU, relative to WebSocket",
        bars: [
          { label: "WebSocket", value: 1, display: "1×", chosen: true },
          { label: "SSE", value: 1, display: "≈ 1×" },
          { label: "Polling every 5 s", value: 0.33, display: "0.33×" }
        ]
      },
      {
        id: "E02",
        question: "Write the history row by row, in batches or with COPY?",
        result: "Batches wrote 95 times more than one row per transaction. In a separate run with 4 million rows, COPY wrote 15% less than batches.",
        decision: "Batches stay.",
        metric: "Rows written per second, relative to one row per transaction",
        bars: [
          { label: "Batches", value: 95, display: "95×", chosen: true },
          { label: "One row per transaction", value: 1, display: "1×" }
        ]
      },
      {
        id: "E03",
        question: "One or two api instances?",
        result: "A second api raised the ceiling from 18,937 to 22,903 requests per second, 21% more. The next bottleneck was not identified.",
        decision: "Scale by replica. The next bottleneck is left open in the ADR.",
        metric: "Ceiling in requests per second",
        bars: [
          { label: "Two apis", value: 22903, display: "22,903", chosen: true },
          { label: "One api", value: 18937, display: "18,937" }
        ]
      },
      {
        id: "E04",
        question: "Send every fleet to every map, or only the fleets it subscribes to?",
        result: "With 50 maps, sending everything cost 5.47 times the gateway CPU and 10 times the bytes.",
        decision: "Per-fleet subscription stays.",
        metric: "Gateway CPU, relative to per-fleet subscription",
        bars: [
          { label: "Subscribed fleets only", value: 1, display: "1×", chosen: true },
          { label: "Every fleet", value: 5.47, display: "5.47×" }
        ]
      },
      {
        id: "E07",
        question: "Nest with Express, Nest with Fastify or plain Fastify?",
        result: "At 2,000 req/s, plain Fastify used 3% less CPU per request, within the noise, and Express 18% more. All three broke at the same point.",
        decision: "Nest with Fastify stays.",
        metric: "CPU per request, relative to Nest with Fastify",
        bars: [
          { label: "Nest with Fastify", value: 1, display: "1×", chosen: true },
          { label: "Plain Fastify", value: 0.97, display: "0.97×" },
          { label: "Nest with Express", value: 1.18, display: "1.18×" }
        ]
      },
      {
        id: "E08",
        question: "Plain table or TimescaleDB hypertable?",
        result: "Writes were the same. The 1-hour query was 54% slower at p95, and compression reached 2.32 times, below the 3 required.",
        decision: "The plain table stays, with the caveats recorded in the ADR.",
        metric: "1-hour query time (p95), relative to the plain table",
        bars: [
          { label: "Plain table", value: 1, display: "1×", chosen: true },
          { label: "Hypertable", value: 1.54, display: "1.54×" }
        ]
      },
      {
        id: "E09",
        question: "Api connection backlog: 511, the Node default, or 4,096?",
        result: "With 4,096, the resets and the wait to connect go away, but the duration at peak gets 3.6 times worse.",
        decision: "The Node default stays.",
        metric: "Duration at peak, relative to the default",
        bars: [
          { label: "511, the default", value: 1, display: "1×", chosen: true },
          { label: "4,096", value: 3.6, display: "3.6×" }
        ]
      }
    ] satisfies Experiment[]
  }
} as const;

export const pipelineDemo = {
  pt: {
    title: "Derrube o banco",
    caption: "Ilustração simplificada do fluxo, com números de brinquedo. Não é uma tela do sistema.",
    start: "Ligar o envio",
    pause: "Pausar o envio",
    dbDown: "Derrubar o Postgres",
    dbUp: "Religar o Postgres",
    incoming: "Posições recebidas",
    mapLabel: "Mapa em tempo real",
    mapBody: "Grupo realtime atualiza a última posição",
    historyLabel: "Histórico no Postgres",
    historyBody: "Grupo history grava em lote",
    queued: "esperando na fila",
    written: "gravadas",
    delivered: "entregues ao mapa",
    dbOnline: "Postgres no ar",
    dbOffline: "Postgres fora do ar",
    announceDown: "Postgres fora do ar. O mapa continua recebendo; o histórico espera na fila.",
    announceUp: "Postgres de volta. O histórico grava o que estava na fila.",
    announceDrained: "Fila do histórico vazia. Nada se perdeu."
  },
  en: {
    title: "Take the database down",
    caption: "A simplified illustration of the flow, with toy numbers. Not a screen from the system.",
    start: "Start sending",
    pause: "Pause sending",
    dbDown: "Take Postgres down",
    dbUp: "Bring Postgres back",
    incoming: "Positions received",
    mapLabel: "Real-time map",
    mapBody: "The realtime group updates the latest position",
    historyLabel: "History in Postgres",
    historyBody: "The history group writes in batches",
    queued: "waiting in the queue",
    written: "written",
    delivered: "delivered to the map",
    dbOnline: "Postgres up",
    dbOffline: "Postgres down",
    announceDown: "Postgres is down. The map keeps receiving; the history waits in the queue.",
    announceUp: "Postgres is back. The history writes what was queued.",
    announceDrained: "History queue empty. Nothing was lost."
  }
} as const;

export const duckDemo = {
  pt: {
    poke: "Cutucar o pato",
    caption: "Ilustração. O pato e as falas foram feitos para este site, não são do app.",
    lines: [
      "Ainda aqui? Abre o caso logo.",
      "Isso é um portfólio, não rede social.",
      "Cutuca de novo e eu conto pro seu chefe.",
      "Eu só reclamo. Quem programa são eles.",
      "Quack. Satisfeito?"
    ]
  },
  en: {
    poke: "Poke the duck",
    caption: "Illustration. The duck and its lines were made for this site, not taken from the app.",
    lines: [
      "Still here? Just open the case.",
      "This is a portfolio, not a social network.",
      "Poke me again and I'm telling your boss.",
      "I just complain. They do the coding.",
      "Quack. Happy now?"
    ]
  }
} as const;
