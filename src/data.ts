export type Project = {
  id: string
  number: string
  category: string
  title: string
  summary: string
  year: string
  stack: string[]
  href: string
  external?: string
  featured?: boolean
  detail: string
  points: string[]
  note?: string
}

export const projects: Project[] = [
  {
    id: 'runtime-contracts',
    number: '01',
    category: 'Research · AI safety',
    title: 'Beyond Prompts',
    summary: 'Runtime contracts for coding agents, tested as an engineering control rather than a prompting technique.',
    year: '2026',
    stack: ['Python', 'Agent tooling', 'Empirical evaluation'],
    href: '/work/runtime-contracts',
    external: 'https://github.com/RH2004/Beyond-Prompts-Runtime-Contracts-for-Coding-Agents',
    featured: true,
    detail: 'An empirical study of whether runtime-enforced contracts can constrain coding-agent behaviour more reliably than instructions alone. The work treats safety rules as executable controls around an agent, then measures what changes when those controls are present.',
    points: [
      'Built a reproducible evaluation protocol around paired agent runs and explicit violation oracles.',
      'Across 104 paired runs, the enforced-contract condition recorded no oracle-detected violations in the reported evaluation.',
      'A follow-up study found a 31 percentage-point reduction in violating runs against the no-rules condition.',
      'Documented the limits: targeted tasks, a small fixture, and inexpensive models do not establish broad guarantees.'
    ],
    note: 'The result is evidence about a bounded test setup, not a claim that runtime contracts solve coding-agent safety.'
  },
  {
    id: 'compas',
    number: '02',
    category: 'Applied AI · Product engineering',
    title: 'COMPAS',
    summary: 'A curriculum intelligence platform connecting academic requirements, course structure, and skill pathways.',
    year: '2026',
    stack: ['FastAPI', 'GraphQL', 'Neo4j', 'MongoDB'],
    href: '/work/compas',
    featured: true,
    detail: 'A capstone product exploring how academic catalogues can become structured, navigable knowledge. COMPAS (Curriculum Optimization, Mapping, Planning & Advisory System) combines document extraction, curriculum modelling, graph relationships, and application APIs to support course discovery and academic planning.',
    points: [
      'Designed a multi-stage pipeline for extracting and normalising information from university documents.',
      'Modelled relationships among degrees, courses, prerequisites, and skills in a graph database.',
      'Combined graph data with document-oriented storage and a typed GraphQL API.',
      'Kept the architecture modular so extraction, knowledge modelling, and advisory features can evolve independently.'
    ],
    note: 'This is a high-level description of a private project. Internal data, credentials, and implementation details are intentionally not published here.'
  },
  {
    id: 'qmoe',
    number: '03',
    category: 'Research · Quantum machine learning',
    title: 'Quantum-Enhanced Mixture of Experts',
    summary: 'Exploring quantum interference as a routing mechanism inside a hybrid quantum-classical MoE design.',
    year: '2025–26',
    stack: ['Quantum ML', 'Python', 'Jupyter'],
    href: '/work/qmoe',
    external: 'https://github.com/RH2004/QMoE',
    featured: true,
    detail: 'A collaborative research direction investigating whether quantum-inspired interference mechanisms can contribute to expert routing in a mixture-of-experts architecture. The work is exploratory and compares hybrid designs through controlled notebook experiments.',
    points: [
      'Studied interference-based routing as a mechanism for selecting among classical experts.',
      'Explored baseline behaviour, noise, and routing dynamics in reproducible notebooks.',
      'Worked across the boundary between quantum computing concepts and conventional machine-learning systems.'
    ],
    note: 'The project investigates a research hypothesis; it does not establish a general quantum advantage.'
  },
  {
    id: 'reliable-processing',
    number: '04',
    category: 'Engineering · Distributed systems',
    title: 'Reliable Background Processing',
    summary: 'A practical RabbitMQ implementation focused on retries, idempotency, acknowledgements, and dead-lettering.',
    year: '2026',
    stack: ['Python', 'RabbitMQ', 'FastAPI', 'SQLite'],
    href: '/work/reliable-processing',
    external: 'https://github.com/RH2004/reliable-background-processing',
    featured: true,
    detail: 'A hands-on reference implementation for the failure paths that appear once work leaves the request-response cycle. It demonstrates how a queue becomes dependable only when message handling, retries, and side effects are designed together.',
    points: [
      'Implemented message acknowledgement and rejection flows.',
      'Added bounded retries and dead-letter handling for messages that cannot be processed.',
      'Used idempotency to make repeated delivery safer around side effects.',
      'Documented the architecture with diagrams and runnable examples.'
    ]
  }
]

export const experience = [
  {
    date: 'Jul 2026 — Now',
    role: 'Full-Stack Software Engineer',
    company: 'Devicom',
    description: 'Developing and maintaining enterprise applications across backend services, frontend workflows, relational data, and deployment processes.'
  },
  {
    date: 'Jan 2026 — Jun 2026',
    role: 'Software Engineer (Part-Time)',
    company: 'neoCedrus · Center for Learning Excellence',
    description: 'Contributed to the development, deployment, and maintenance of production-ready IT solutions for the university and its stakeholders.'
  },
  {
    date: 'Jul 2025 — Sep 2025',
    role: 'MSME Intern · AFRETEC',
    company: 'ID Communication',
    description: 'Worked on performance analytics initiatives, CRM workflows, and data pipelines supporting business intelligence and reporting.'
  },
  {
    date: 'Jan 2025 — Feb 2025',
    role: 'Full-Stack Development Intern',
    company: 'SaiKet Systems',
    description: 'Designed and deployed full-stack applications, contributing to API integration, database optimisation, and the DevConnect platform.'
  },
  {
    date: 'Jun 2024 — Jan 2026',
    role: 'Peer Tutor (Part-Time)',
    company: 'Center for Learning Excellence',
    description: 'Supported students in programming and computer science through individual and group tutoring.'
  },
  {
    date: 'Jan 2024 — Jun 2024',
    role: 'Learning Fellow',
    company: 'Center for Teaching and Learning',
    description: 'Supported students in challenging coursework and worked with faculty to facilitate in-class learning.'
  },
  {
    date: 'Fall 2023',
    role: 'Peer Mentor',
    company: 'Center for Learning Excellence',
    description: 'Provided peer mentoring and academic support, helping students work through course material and strengthen their understanding.'
  }
]

export const writings = [
  {
    number: '001',
    title: 'Why Your Background Jobs Need More Than a Message Queue',
    subtitle: 'Building Reliable Asynchronous Processing with RabbitMQ, Retries, Idempotency, and Dead-Letter Queues',
    href: 'https://beyondtheabstraction.substack.com/p/why-your-background-jobs-need-more',
    publication: 'Beyond the Abstraction',
    date: 'December 2026',
    visual: 'reliable-processing'
  },
  {
    number: '002',
    title: 'Database Migrations Are Production',
    subtitle: 'Why schema changes deserve the same deployment discipline as application code.',
    href: 'https://beyondtheabstraction.substack.com/p/database-migrations-are-production',
    publication: 'Beyond the Abstraction',
    date: 'December 2026',
    visual: 'database-migrations'
  }
]
