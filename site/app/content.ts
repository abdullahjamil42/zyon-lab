// Everything the site says lives here, so facts can be checked in one place.

export const site = {
  name: 'Zyon Lab',
  // TODO: create this mailbox before launch
  email: 'hello@zyonlab.com',
}

export type Project = {
  name: string
  kind: string
  summary: string
  stack: string
  url: string
  image: string
  details: string[]
}

export const projects: Project[] = [
  {
    name: 'Q&Ace',
    kind: 'AI interview coach',
    summary:
      'Mock interviews with an AI interviewer that talks back. Each answer is scored on content, delivery and composure, and every session is saved.',
    stack: 'Next.js, FastAPI, WebRTC, speech to text and back',
    url: 'https://qandace.vercel.app',
    image: '/work/qandace.webp',
    details: [
      'A live interview room over WebRTC, with an AI interviewer that speaks and listens',
      'Speech to text, scoring, retrieval, an LLM and text to speech in one pipeline',
      'Every answer scored on content, delivery and composure',
      'Sessions and reports saved, so progress is visible over time',
    ],
  },
  {
    name: 'GymMind',
    kind: 'Training plan and coach',
    summary:
      'Builds a weekly plan from your goal and equipment, logs meals from a plain sentence and answers training questions. Form check from video is in beta.',
    stack: 'Next.js, MongoDB, Groq, MediaPipe pose in the browser',
    url: 'https://gymmindai.vercel.app',
    image: '/work/gymmind.webp',
    details: [
      'A weekly training plan built from the goal and the equipment at hand',
      'Meals logged from one plain sentence, plus a coach chat for training questions',
      'Form check runs MediaPipe pose detection in the browser, so the video never leaves the device',
      'Works with Groq, Gemini, OpenAI or a local model behind one client',
    ],
  },
  {
    name: 'Voice receptionist',
    kind: 'Demo for a dental clinic',
    summary:
      'Answers calls in the browser or on a phone line, books appointments, flags urgent cases for a person and writes a brief for the doctor after each call.',
    stack: 'Deepgram, LangGraph, Twilio, n8n',
    url: 'https://brightsmile.duckdns.org',
    image: '/work/receptionist.webp',
    details: [
      'Streaming speech to text and back, and it stops the moment the caller speaks over it',
      'Tool calls to answer questions, check availability, book and hand off to a person',
      'A brief for the doctor after every call, with urgency and the exact signals',
      'A LangGraph workflow that waits for staff to approve urgent follow-ups',
    ],
  },
]

export const services = [
  {
    title: 'AI agents and automation',
    body: 'Agents that answer customers, fill forms, sort requests and hand off to a person when they should. Connected to the tools you already use.',
  },
  {
    title: 'Voice assistants',
    body: 'Phone and browser assistants that book, answer questions and write a summary of every call for your team.',
  },
  {
    title: 'Chat over your documents',
    body: 'Assistants that answer from your own files, policies or catalogue, and show where each answer came from.',
  },
  {
    title: 'Web apps and MVPs',
    body: 'A complete product, from sign up to dashboard, built with Next.js and Python and deployed for you.',
  },
]

// The moving banner: what we build, then the tools we build it with
export const banner = [
  'AI agents',
  'Voice assistants',
  'Chat over documents',
  'Web apps',
  'Next.js',
  'FastAPI',
  'LangGraph',
  'Deepgram',
  'Twilio',
  'n8n',
]

export const steps = [
  { title: 'Scope call', body: 'We look at one problem in your business and agree what a good result is.' },
  { title: 'Fixed plan', body: 'You get a written scope, a price and a timeline before any code is written.' },
  { title: 'Build', body: 'Working releases you can click through as we go, not one reveal at the end.' },
  { title: 'Launch and after', body: 'We deploy it, hand over the code and accounts, and stay on to fix and improve it.' },
]

export const reasons = [
  { title: 'You talk to the engineer', body: 'The person on the call is the person writing the code.' },
  { title: 'The code is yours', body: 'Repository, hosting and API accounts are in your name from day one.' },
  { title: 'Built for one result', body: 'Every project is scoped to a business outcome, not a feature list.' },
]
