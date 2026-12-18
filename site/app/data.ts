// Content for the inner pages. PLACEHOLDER: everything marked `sample: true`, and all copy on
// About, How we work, Industries, Blog and the legal pages, is stand-in text to replace before launch.
// Facts about the three real projects live in content.ts.

export type Faq = { q: string; a: string }

export type Service = {
  slug: string
  title: string
  tagline: string
  summary: string
  includes: string[]
  process: { t: string; b: string }[]
  fit: string[]
  stack: string
  faq: Faq[]
}

export const serviceList: Service[] = [
  {
    slug: 'ai-agents-and-automation',
    title: 'AI agents and automation',
    tagline: 'Software that does the repeated work and hands off to a person when it should',
    summary:
      'Agents that answer customers, fill forms, sort requests and update your tools, with a clear rule for when a person takes over.',
    includes: [
      'One agent or a small set of agents scoped to a single job',
      'Connections to the tools you already use, such as email, calendars, CRMs and spreadsheets',
      'A review screen so your team can see what the agent did and correct it',
      'Logging of every action, so mistakes are easy to find',
      'A written hand-off rule for cases the agent should not decide alone',
    ],
    process: [
      { t: 'Map the work', b: 'We follow one task from start to finish and write down every step, input and exception.' },
      { t: 'Prototype on real cases', b: 'A first version runs on a sample of your own requests, so you judge it on real material.' },
      { t: 'Connect and harden', b: 'We wire it into your tools and add limits, retries and a human review step.' },
      { t: 'Launch and tune', b: 'It goes live on a small share of traffic first, then we widen it as the results hold.' },
    ],
    fit: [
      'A team answers the same ten questions all day',
      'Requests arrive by email or form and someone sorts them by hand',
      'Data moves between two tools through copy and paste',
    ],
    stack: 'Python, FastAPI, LangGraph, n8n, OpenAI, Anthropic Claude',
    faq: [
      { q: 'Can the agent make mistakes?', a: 'Yes. We design for it: every action is logged, risky actions wait for approval and the agent says when it is unsure.' },
      { q: 'Which tools can it connect to?', a: 'Anything with an API or a standard integration. We confirm the list in the scoping call.' },
      { q: 'Who owns the result?', a: 'You do. The code, prompts and accounts are handed over in your name.' },
    ],
  },
  {
    slug: 'voice-assistants',
    title: 'Voice assistants',
    tagline: 'A phone or browser assistant that books, answers and writes up every call',
    summary:
      'Assistants that pick up a call, understand the request, check availability, book or hand off, and leave a short summary for your team.',
    includes: [
      'A phone number or browser widget that answers in a natural voice',
      'Streaming speech to text and back, so conversation does not lag',
      'Tool calls for availability, booking and questions from your own information',
      'Hand-off to a person for urgent or unclear calls',
      'A written brief after each call, with the exact details the caller gave',
    ],
    process: [
      { t: 'Script the calls', b: 'We list the call types you get and decide what the assistant may do for each.' },
      { t: 'Build the voice flow', b: 'Speech, logic and tools are wired together and tested with recorded and live calls.' },
      { t: 'Pilot on one line', b: 'A single number or time of day runs on the assistant while staff watch the summaries.' },
      { t: 'Roll out', b: 'Once the summaries look right, more lines are moved over.' },
    ],
    fit: [
      'Missed calls cost you bookings',
      'Reception is busy at the same times every day',
      'You need a record of what each caller asked for',
    ],
    stack: 'Deepgram, Twilio, LangGraph, n8n, Next.js',
    faq: [
      { q: 'Does the caller know it is an assistant?', a: 'We recommend saying so at the start of the call. It is your decision and the wording is yours.' },
      { q: 'What about urgent calls?', a: 'Urgent signals send the call to a person and put a flag at the top of the brief.' },
      { q: 'Can callers interrupt it?', a: 'Yes. It stops speaking the moment the caller starts.' },
    ],
  },
  {
    slug: 'chat-over-your-documents',
    title: 'Chat over your documents',
    tagline: 'Answers from your own files, with the source shown beside every answer',
    summary:
      'An assistant that reads your policies, manuals or catalogue and answers questions from them, so people stop searching folders.',
    includes: [
      'Ingestion of PDFs, documents, web pages and spreadsheets',
      'Answers that quote the passage and link to the original file',
      'Access rules, so each person only sees what they are allowed to see',
      'An admin view to add, remove and refresh documents',
      'Checks that flag questions the documents cannot answer',
    ],
    process: [
      { t: 'Audit the documents', b: 'We look at what you have, how current it is and who should see what.' },
      { t: 'Index and test', b: 'We index the files and run your real questions through, noting where answers fail.' },
      { t: 'Tune retrieval', b: 'Chunking, ranking and prompts are adjusted until the right passage comes back.' },
      { t: 'Ship to your team', b: 'The chat goes into the tool your team already uses, with usage tracking.' },
    ],
    fit: [
      'New staff ask the same questions about policy',
      'Support agents search long manuals while the customer waits',
      'Product information sits across many files',
    ],
    stack: 'Python, FastAPI, PostgreSQL with pgvector, Next.js',
    faq: [
      { q: 'Will it invent answers?', a: 'It is built to answer only from the retrieved text and to say when nothing matches. Each answer shows its source so it can be checked.' },
      { q: 'Does our data leave our control?', a: 'We choose the hosting and model provider with you, and can use a provider that does not train on your data.' },
      { q: 'How do documents stay current?', a: 'The admin view refreshes files, and we can schedule a sync from a shared drive.' },
    ],
  },
  {
    slug: 'web-apps-and-mvps',
    title: 'Web apps and MVPs',
    tagline: 'A complete first version, from sign up to dashboard, that you own',
    summary:
      'Production web apps and first versions of products, built so you can start with real users and keep building without us.',
    includes: [
      'Sign up, sign in, roles and a clean dashboard',
      'A database designed for the way the product will grow',
      'Payments, email and file handling where the product needs them',
      'A deploy pipeline and hosting set up in your name',
      'Documentation and a recorded walkthrough of the code',
    ],
    process: [
      { t: 'Cut the scope', b: 'We separate what the first users need from what can wait, and write it down with a price.' },
      { t: 'Design the core flow', b: 'The main screens are drawn and clicked through before heavy build work starts.' },
      { t: 'Build in releases', b: 'You get a working release every week or two and can use it as we go.' },
      { t: 'Launch and hand over', b: 'We deploy, move the accounts to you and stay on for fixes.' },
    ],
    fit: [
      'You have an idea and want real users quickly',
      'A spreadsheet has become the product',
      'A tool you rent no longer fits how you work',
    ],
    stack: 'Next.js, React, FastAPI, Node.js, PostgreSQL, MongoDB',
    faq: [
      { q: 'How long does a first version take?', a: 'It depends on scope. We give you a timeline in the written plan, before any code is written.' },
      { q: 'Can we add features later?', a: 'Yes. The code is yours and is written so another engineer can pick it up.' },
      { q: 'Do you build mobile apps?', a: 'We build responsive web apps first. A mobile app is a separate scope and we say so when it is a better fit.' },
    ],
  },
  {
    slug: 'systems-audit',
    title: 'Systems audit',
    tagline: 'A short paid review that tells you what to build, and what not to',
    summary:
      'We map your tools and workflows, find the work that is worth automating and give you a written plan you can use with or without us.',
    includes: [
      'Interviews with the people who do the work',
      'A map of the tools, data flows and manual steps',
      'A ranked list of opportunities with a rough effort for each',
      'Risks, such as data access and single points of failure',
      'A written report and a walkthrough call',
    ],
    process: [
      { t: 'Kick-off', b: 'We agree who to talk to and which systems are in scope.' },
      { t: 'Interviews and review', b: 'We watch the work being done and look at the tools behind it.' },
      { t: 'Report', b: 'You receive a ranked plan with reasons for each recommendation.' },
      { t: 'Walkthrough', b: 'We go through it together and answer questions.' },
    ],
    fit: [
      'You know things are slow but not where',
      'You want a second opinion before hiring a developer',
      'Several tools overlap and nobody owns the whole picture',
    ],
    stack: 'Interviews, process mapping, a written report',
    faq: [
      { q: 'Is the audit credited against a build?', a: 'That is a decision we make with you when we agree the scope. Placeholder: confirm the policy before launch.' },
      { q: 'Do we have to build with you afterwards?', a: 'No. The report is yours to use anywhere.' },
      { q: 'How long does it take?', a: 'A small business is usually a short engagement. We confirm the time in the proposal.' },
    ],
  },
  {
    slug: 'support-plan',
    title: 'Support plan',
    tagline: 'We stay on after launch to fix, watch and improve what we built',
    summary:
      'A monthly plan for software we have built: monitoring, fixes, small changes and a short review of how it is being used.',
    includes: [
      'Monitoring and alerts for errors and downtime',
      'Fixes for bugs found after launch',
      'A set number of small changes each month',
      'Updates to dependencies and model versions',
      'A monthly note on usage and what to improve next',
    ],
    process: [
      { t: 'Set up monitoring', b: 'We add error tracking and uptime checks and agree who is alerted.' },
      { t: 'Weekly watch', b: 'We look at logs and usage, and fix small issues before they are reported.' },
      { t: 'Monthly changes', b: 'You send requests and we work through them in order.' },
      { t: 'Monthly review', b: 'A short written note covers what changed and what we suggest next.' },
    ],
    fit: [
      'Your product is live and nobody on your side maintains it',
      'You rely on AI models that change over time',
      'You want one team to call when something breaks',
    ],
    stack: 'Sentry, uptime checks, GitHub, your own cloud accounts',
    faq: [
      { q: 'Is there a contract?', a: 'Placeholder: confirm terms before launch. We prefer a rolling monthly plan you can end with notice.' },
      { q: 'Can you support software you did not build?', a: 'Sometimes. We review it first and tell you honestly if it is a good fit.' },
      { q: 'What does it cost?', a: 'Placeholder: pricing to be added. It depends on the size of the product.' },
    ],
  },
]

export type Industry = {
  slug: string
  title: string
  summary: string
  problems: string[]
  builds: { t: string; b: string; service: string }[]
}

export const industryList: Industry[] = [
  {
    slug: 'healthcare-clinics',
    title: 'Healthcare and clinics',
    summary: 'Front-desk and admin work that takes staff away from patients.',
    problems: ['Calls go unanswered at busy times', 'Appointment reminders and rescheduling are manual', 'Intake forms are retyped into another system'],
    builds: [
      { t: 'Voice receptionist', b: 'Answers calls, books appointments and flags urgent cases for a person.', service: 'voice-assistants' },
      { t: 'Intake automation', b: 'Moves form answers into your records and prepares a brief for the clinician.', service: 'ai-agents-and-automation' },
      { t: 'Policy assistant', b: 'Lets staff ask questions about procedures and get the source document.', service: 'chat-over-your-documents' },
    ],
  },
  {
    slug: 'real-estate',
    title: 'Real estate',
    summary: 'Enquiries, viewings and paperwork across agents and portals.',
    problems: ['Leads arrive from many portals and are answered late', 'Viewings are booked by phone and message', 'Listing details live in several places'],
    builds: [
      { t: 'Lead responder', b: 'Replies to new enquiries, asks the qualifying questions and books a viewing.', service: 'ai-agents-and-automation' },
      { t: 'Listings dashboard', b: 'One place for listings, status and the people attached to each.', service: 'web-apps-and-mvps' },
      { t: 'Document chat', b: 'Answers buyer questions from brochures and contracts.', service: 'chat-over-your-documents' },
    ],
  },
  {
    slug: 'logistics',
    title: 'Logistics and delivery',
    summary: 'Status updates, exceptions and the calls that come with them.',
    problems: ['Customers call to ask where an order is', 'Exceptions are found late', 'Drivers and dispatchers use different tools'],
    builds: [
      { t: 'Status assistant', b: 'Answers delivery questions by chat or phone from live data.', service: 'voice-assistants' },
      { t: 'Exception alerts', b: 'Watches feeds and tells the right person when something is off.', service: 'ai-agents-and-automation' },
      { t: 'Dispatch console', b: 'A simple web app that brings jobs, drivers and notes together.', service: 'web-apps-and-mvps' },
    ],
  },
  {
    slug: 'e-commerce',
    title: 'E-commerce',
    summary: 'Support, catalogue and order questions at a volume people cannot keep up with.',
    problems: ['The same questions fill the inbox', 'Product information is hard to search', 'Returns and refunds follow manual steps'],
    builds: [
      { t: 'Support agent', b: 'Handles order status and policy questions and passes the rest to a person.', service: 'ai-agents-and-automation' },
      { t: 'Catalogue chat', b: 'Helps shoppers find a product from a plain-language description.', service: 'chat-over-your-documents' },
      { t: 'Storefront and admin', b: 'A custom store or admin tool when off-the-shelf platforms do not fit.', service: 'web-apps-and-mvps' },
    ],
  },
  {
    slug: 'fitness-and-wellness',
    title: 'Fitness and wellness',
    summary: 'Plans, tracking and coaching that fit one person at a time.',
    problems: ['Plans are built by hand and go stale', 'Members drop off without being noticed', 'Logging food and workouts is a chore'],
    builds: [
      { t: 'Plan generator', b: 'Builds a weekly plan from goals and equipment and adjusts as people log.', service: 'web-apps-and-mvps' },
      { t: 'Coach chat', b: 'Answers training questions and keeps the conversation on track.', service: 'ai-agents-and-automation' },
      { t: 'Member insights', b: 'Shows who is slipping so staff can reach out.', service: 'web-apps-and-mvps' },
    ],
  },
  {
    slug: 'professional-services',
    title: 'Professional services',
    summary: 'Firms whose product is time, and whose admin eats it.',
    problems: ['Intake and onboarding repeat for every client', 'Knowledge sits with a few people', 'Reports are assembled by hand'],
    builds: [
      { t: 'Client intake', b: 'Collects the details, checks them and creates the file.', service: 'ai-agents-and-automation' },
      { t: 'Firm knowledge base', b: 'Answers from past work and internal guides, with sources.', service: 'chat-over-your-documents' },
      { t: 'Reporting tool', b: 'Pulls figures from your systems into a report in a click.', service: 'web-apps-and-mvps' },
    ],
  },
]

export type CaseStudy = {
  slug: string
  client: string
  kind: string
  title: string
  summary: string
  stack: string
  sample: boolean
  image?: string
  url?: string
  built: string[]
  sections?: { h: string; p: string }[]
}

export const caseList: CaseStudy[] = [
  {
    slug: 'qandace-ai-interview-coach',
    client: 'Q&Ace',
    kind: 'AI interview coach',
    title: 'A mock interviewer that talks back and scores every answer',
    summary:
      'Mock interviews with an AI interviewer that talks back. Each answer is scored on content, delivery and composure, and every session is saved.',
    stack: 'Next.js, FastAPI, WebRTC, speech to text and back',
    sample: false,
    image: '/work/qandace.webp',
    url: 'https://qandace.vercel.app',
    built: [
      'A live interview room over WebRTC, with an AI interviewer that speaks and listens',
      'Speech to text, scoring, retrieval, an LLM and text to speech in one pipeline',
      'Every answer scored on content, delivery and composure',
      'Sessions and reports saved, so progress is visible over time',
    ],
  },
  {
    slug: 'gymmind-training-coach',
    client: 'GymMind',
    kind: 'Training plan and coach',
    title: 'A weekly training plan built from your goal and your equipment',
    summary:
      'Builds a weekly plan from your goal and equipment, logs meals from a plain sentence and answers training questions. Form check from video is in beta.',
    stack: 'Next.js, MongoDB, Groq, MediaPipe pose in the browser',
    sample: false,
    image: '/work/gymmind.webp',
    url: 'https://gymmindai.vercel.app',
    built: [
      'A weekly training plan built from the goal and the equipment at hand',
      'Meals logged from one plain sentence, plus a coach chat for training questions',
      'Form check runs MediaPipe pose detection in the browser, so the video never leaves the device',
      'Works with Groq, Gemini, OpenAI or a local model behind one client',
    ],
  },
  {
    slug: 'voice-receptionist-dental-clinic',
    client: 'Voice receptionist',
    kind: 'Demo for a dental clinic',
    title: 'A phone receptionist that books, flags urgent cases and briefs the doctor',
    summary:
      'Answers calls in the browser or on a phone line, books appointments, flags urgent cases for a person and writes a brief for the doctor after each call.',
    stack: 'Deepgram, LangGraph, Twilio, n8n',
    sample: false,
    image: '/work/receptionist.webp',
    url: 'https://brightsmile.duckdns.org',
    built: [
      'Streaming speech to text and back, and it stops the moment the caller speaks over it',
      'Tool calls to answer questions, check availability, book and hand off to a person',
      'A brief for the doctor after every call, with urgency and the exact signals',
      'A LangGraph workflow that waits for staff to approve urgent follow-ups',
    ],
  },
  {
    slug: 'sample-logistics-status-assistant',
    client: 'Client name',
    kind: 'Logistics',
    title: 'Placeholder: a delivery status assistant for a regional courier',
    summary:
      'Placeholder case study. Describe the client, the problem and what you built in two or three sentences, without numbers you cannot back up.',
    stack: 'Stack used, for example Python, FastAPI, Twilio',
    sample: true,
    built: ['What you built, first point', 'What you built, second point', 'What you built, third point'],
    sections: [
      { h: 'The brief', p: 'Placeholder. Say what the client asked for and why it mattered to them in their own words.' },
      { h: 'What we did', p: 'Placeholder. Walk through the approach: how the work was scoped, what was built first and what was left out.' },
      { h: 'The result', p: 'Placeholder. Give the outcome the client has confirmed, and name how it was measured.' },
    ],
  },
  {
    slug: 'sample-property-enquiry-agent',
    client: 'Client name',
    kind: 'Real estate',
    title: 'Placeholder: an enquiry agent for a property agency',
    summary:
      'Placeholder case study. Replace with a real project, or remove this entry from data.ts before launch.',
    stack: 'Stack used, for example Next.js, n8n, OpenAI',
    sample: true,
    built: ['What you built, first point', 'What you built, second point', 'What you built, third point'],
    sections: [
      { h: 'The brief', p: 'Placeholder. Say what the client asked for and why it mattered to them in their own words.' },
      { h: 'What we did', p: 'Placeholder. Walk through the approach: how the work was scoped, what was built first and what was left out.' },
      { h: 'The result', p: 'Placeholder. Give the outcome the client has confirmed, and name how it was measured.' },
    ],
  },
]

export type Post = {
  slug: string
  title: string
  date: string
  read: string
  tag: string
  summary: string
  body: { h?: string; p: string[]; list?: string[] }[]
}

export const postList: Post[] = [
  {
    slug: 'how-to-scope-an-ai-agent-project',
    title: 'How to scope an AI agent project',
    date: '2026-11-20',
    read: '5 min read',
    tag: 'Agents',
    summary: 'Pick one job, write down what good looks like and decide in advance when a person takes over.',
    body: [
      { p: ['Most agent projects go wrong at the start, not in the code. The job is too wide, or nobody has said what a good result looks like.', 'This is a placeholder article. Replace it with your own writing.'] },
      { h: 'Start with one job', p: ['Choose a task that is repeated, has clear inputs and has an owner who can judge the output.'], list: ['How often does it happen?', 'What does the person do today, step by step?', 'What is the cost of a wrong answer?'] },
      { h: 'Decide the hand-off', p: ['Write the cases the agent should not decide alone. A short list is enough to begin with, and it grows as you learn.'] },
    ],
  },
  {
    slug: 'what-a-voice-assistant-can-and-cannot-do',
    title: 'What a voice assistant can and cannot do',
    date: '2026-11-12',
    read: '4 min read',
    tag: 'Voice',
    summary: 'A realistic list of calls an assistant handles well, and the calls that still need a person.',
    body: [
      { p: ['Voice assistants are good at calls with a clear goal and a short list of outcomes. They are weaker when the caller is upset or the request is unusual.', 'This is a placeholder article. Replace it with your own writing.'] },
      { h: 'Where it works well', p: ['Booking, rescheduling, opening hours, simple status questions and taking a message.'] },
      { h: 'Where a person should step in', p: ['Urgent or sensitive cases, disputes and anything that needs judgement. Build the hand-off before you build the voice.'] },
    ],
  },
  {
    slug: 'no-code-or-custom-code',
    title: 'No-code or custom code: how to choose',
    date: '2026-11-03',
    read: '6 min read',
    tag: 'Build',
    summary: 'No-code is quick for the first version. Custom code pays back when the process is the product.',
    body: [
      { p: ['Neither is better in general. The choice depends on how long the system will live and how much it needs to bend.', 'This is a placeholder article. Replace it with your own writing.'] },
      { h: 'When no-code is right', p: ['A simple flow between two tools, used by a small team, that can be rebuilt in a day if it breaks.'] },
      { h: 'When to write code', p: ['Complex logic, many users, strict access rules or anything where you need to own and test the behaviour.'] },
    ],
  },
  {
    slug: 'notes-on-chatting-with-your-documents',
    title: 'Notes on chatting with your own documents',
    date: '2026-10-24',
    read: '5 min read',
    tag: 'Documents',
    summary: 'Good answers depend on tidy source files and a way to check where each answer came from.',
    body: [
      { p: ['Document chat looks simple from the outside. The quality comes from the files, the way they are split and how answers are checked.', 'This is a placeholder article. Replace it with your own writing.'] },
      { h: 'Clean the files first', p: ['Old versions and duplicates cause wrong answers. Decide which document is the source of truth.'] },
      { h: 'Show the source', p: ['Every answer should quote the passage and link to the file, so people can verify it in seconds.'] },
    ],
  },
  {
    slug: 'what-happens-after-launch',
    title: 'What happens after launch',
    date: '2026-10-15',
    read: '4 min read',
    tag: 'Support',
    summary: 'The first weeks after launch are when software meets real use. Plan for them.',
    body: [
      { p: ['Launch is the start of the learning. Real users do things nobody planned for, and models and APIs change underneath you.', 'This is a placeholder article. Replace it with your own writing.'] },
      { h: 'Watch it', p: ['Add error tracking and a simple usage report on day one, so problems are found by you before they are found by customers.'] },
      { h: 'Keep a list', p: ['Keep a short list of the changes users ask for. It becomes the plan for the next month.'] },
    ],
  },
]

export const faqHome: Faq[] = [
  { q: 'What does a project cost?', a: 'Placeholder. Say how you price: fixed price per scope, with the plan and the price written before any code is written.' },
  { q: 'How long does a first version take?', a: 'Placeholder. Give a range and say what it depends on.' },
  { q: 'Do we own the code?', a: 'Yes. The repository, hosting and API accounts are in your name from day one.' },
  { q: 'Do you work with small businesses?', a: 'Yes. Most of our work is for small teams who want one problem solved well.' },
]

export const principles = [
  { t: 'Small and direct', b: 'You talk to the people doing the work, not an account manager.' },
  { t: 'Written scope first', b: 'A plan, a price and a timeline before any code is written.' },
  { t: 'Owned by you', b: 'Code, hosting and accounts are in your name from day one.' },
  { t: 'We stay on', b: 'After launch we fix, watch and improve what we built.' },
]

export const team = [
  { name: 'Founder name', role: 'AI engineering', bio: 'Placeholder. Two sentences on background and what this person leads at the studio.' },
  { name: 'Founder name', role: 'Web engineering', bio: 'Placeholder. Two sentences on background and what this person leads at the studio.' },
]

export const navLinks = [
  { href: '/', label: 'Home', path: '/', anchor: '#top' },
  { href: '/#work', label: 'Work', path: '/work', anchor: '#work' },
  { href: '/#services', label: 'Services', path: '', anchor: '#services' },
  { href: '/#industries', label: 'Industries', path: '', anchor: '#industries' },
  { href: '/#process', label: 'How we work', path: '', anchor: '#process' },
  { href: '/#blog', label: 'Blog', path: '/blog', anchor: '#blog' },
  { href: '/#about', label: 'About', path: '', anchor: '#about' },
]

export const footerCols = [
  {
    title: 'Explore',
    links: [
      { href: '/#work', label: 'Work' },
      { href: '/#services', label: 'Services' },
      { href: '/#process', label: 'How we work' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/#blog', label: 'Blog' },
      { href: '/#about', label: 'About' },
      { href: '/#contact', label: 'Contact' },
    ],
  },
]
