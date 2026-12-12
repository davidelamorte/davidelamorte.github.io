import type { ImageMetadata } from 'astro';
import labanof from '../assets/work/labanof.jpg';
import worx from '../assets/work/worx.jpg';
import sayduck from '../assets/work/sayduck.jpg';
import hostelworld from '../assets/work/hostelworld.jpg';
import volvere from '../assets/work/volvere.jpg';
import nextatlas from '../assets/work/nextatlas.jpg';
import timeframe from '../assets/work/timeframe.jpg';
import vProducers from '../assets/work/volvere-producers.jpg';
import vHow from '../assets/work/volvere-how.jpg';
import vChains from '../assets/work/volvere-chains.jpg';
import vMap from '../assets/work/volvere-map.jpg';
import vMobile from '../assets/work/volvere-mobile.jpg';

export interface Project {
  slug: string;
  num: string;
  context: string;
  title: string;
  short: string; // name in the hero strip
  kicker: string;
  facts: { label: string; value: string }[];
  points: string[];
  note?: string;
  todo?: string; // content still to confirm, shown highlighted
  link: { href: string; label: string };
  image: ImageMetadata;
  alt: string;
  host?: string; // shown in the browser frame; none = plain image
  layout: 'wide' | 'split' | 'flip' | 'card';
  gallery?: { image: ImageMetadata; alt: string; label: string; mobile?: boolean }[]; // extra screens shown in one container
}

export const projects: Project[] = [
  {
    slug: 'labanof', num: '01', context: 'University of Milan · 2023 — 2025',
    title: 'LABANOF', short: 'LABANOF',
    kicker: 'A cataloguing platform for forensic anthropology, used by medical and research teams.',
    facts: [
      { label: 'Role', value: 'Lead developer & UX/UI designer' },
      { label: 'Users', value: 'Forensic doctors and researchers' },
      { label: 'Stack', value: 'React · Next.js · TypeScript · D3.js · Node.js · MongoDB · OpenAI API' },
    ],
    points: [
      'Requirement-gathering workshops to translate scientific workflows into a digital product.',
      'A structured cataloguing system for anatomical data, with advanced search and PDF/CSV export.',
      'Interactive data visualizations to explore the catalogue.',
      'AI/LLM features: semantic search, content suggestions, automated metadata.',
    ],
    note: 'Private tool, not publicly accessible. Plates shown are from the platform’s anatomical catalogue.',
    link: { href: 'https://www.labanof.unimi.it/forense.html', label: 'About LABANOF' },
    image: labanof,
    alt: 'LABANOF catalogue plates: skull in six views, then femur, right clavicle and coccyx divided into numbered sectors',
    layout: 'wide',
  },
  {
    slug: 'worx', num: '02', context: 'Devpunks · 2025 — now',
    title: 'Worx.com', short: 'Worx',
    kicker: 'Frontend for the large-scale Next.js e-commerce of an international power tools brand.',
    facts: [
      { label: 'Role', value: 'Senior Frontend Developer, freelance' },
      { label: 'Stack', value: 'Next.js · TypeScript · Material UI · GraphQL · SWR · Storybook · Jest · Braintree · Contentful · OpenTelemetry' },
    ],
    points: [
      'High-performance, SEO-optimized pages.',
      'Reusable component architecture with Material UI; contributions to the design system in Storybook.',
      'Payment flows (Braintree) and CMS-driven content (Contentful).',
    ],
    link: { href: 'https://www.worx.com/en-us', label: 'worx.com' },
    image: worx, host: 'worx.com',
    alt: 'Worx.com home page with a seasonal campaign and product categories',
    layout: 'split',
  },
  {
    slug: 'sayduck', num: '03', context: 'Sayduck · Helsinki · 2020 — 2022',
    title: 'Platform & 3D Viewer', short: 'Sayduck',
    kicker: 'Frontend lead on both flagship products of a 3D product visualization SaaS for e-commerce.',
    facts: [
      { label: 'Role', value: 'Full Stack Developer, leading frontend' },
      { label: 'Stack', value: 'React · TypeScript · Redux · GraphQL · Three.js · Docker' },
    ],
    points: [
      'Led frontend development of the Platform and the 3D Viewer.',
      'A complete UX/UI redesign to modernize the experience and improve usability.',
      'New features shipped through weekly releases, with both products kept stable.',
    ],
    link: { href: 'https://www.sayduck.com/', label: 'sayduck.com' },
    image: sayduck, host: 'sayduck.com',
    alt: 'Sayduck home page: a tablet showing an armchair in the 3D viewer with fabric and wood options',
    layout: 'flip',
  },
  {
    slug: 'hostelworld', num: '04', context: 'Hostelworld · Porto · 2020',
    title: 'Experiences booking', short: 'Hostelworld',
    kicker: 'A new booking section of the hostel marketplace, built from concept to production.',
    facts: [
      { label: 'Role', value: 'Full Stack Developer, Innovation & Research team' },
      { label: 'Stack', value: 'React · Next.js · TypeScript · Redux · GraphQL · Node.js · Docker' },
    ],
    points: [
      'Built the experiences booking section from concept to production.',
      'Focused on scalable architecture and performance optimization.',
    ],
    link: { href: 'https://www.hostelworld.com/', label: 'hostelworld.com' },
    image: hostelworld, host: 'hostelworld.com',
    alt: 'Hostelworld home page with search bar for destination, dates and guests, and travel deals',
    layout: 'split',
  },
  {
    slug: 'volvere', num: '05', context: 'Own product · 2026 — now',
    title: 'Volvere', short: 'Volvere',
    kicker: 'An AI platform that helps farmers sell their by-products to industrial buyers — via WhatsApp or the web.',
    facts: [
      { label: 'Role', value: 'Product, UX/UI, frontend and AI backend' },
      { label: 'Stack', value: 'Next.js · TypeScript · Three.js · GSAP · Python · FastAPI · Claude API · RAG · PostgreSQL · Twilio WhatsApp' },
    ],
    points: [
      'Producers describe their material in plain language: no app to install, no form to learn.',
      'Channel-agnostic architecture: one AI core serves WhatsApp and the web.',
      'A message becomes a structured record of the material, with an estimate of its value and the routes it could take.',
    ],
    link: { href: 'https://volvere.tech', label: 'volvere.tech' },
    image: volvere, host: 'volvere.tech',
    alt: 'Volvere home page: “Where there’s waste, we find value” next to a map of Italy with producer locations',
    layout: 'wide',
    gallery: [
      { image: vMobile, alt: 'Volvere home page on a phone', label: 'Mobile', mobile: true },
      { image: vProducers, alt: 'Value estimator for producers: material options and possible uses with indicative prices', label: 'For producers' },
      { image: vHow, alt: 'How it works: a WhatsApp message turned into a structured record of the material', label: 'How it works' },
      { image: vChains, alt: 'The five supply chains: grape pomace, olive pomace, prunings, cereal straw, citrus pulp', label: 'Supply chains' },
      { image: vMap, alt: 'Map for companies: available lots province by province, with a lot detail card', label: 'For companies' },
    ],
  },
  {
    slug: 'nextatlas', num: '06', context: 'Enhancers · Turin · 2018 — 2020',
    title: 'Nextatlas', short: 'Nextatlas',
    kicker: 'A trend forecasting and consumer intelligence platform. I worked on its frontend during my time at Enhancers.',
    facts: [
      { label: 'Role', value: 'Frontend Developer' },
      { label: 'Stack', value: 'React · TypeScript · Storybook · Redux' },
    ],
    points: [],
    link: { href: 'https://www.nextatlas.com/', label: 'nextatlas.com' },
    image: nextatlas, host: 'nextatlas.com',
    alt: 'Nextatlas home page: “Forecast the trends your AI can’t see” with trend signal cards',
    layout: 'card',
  },
  {
    slug: 'timeframe', num: '07', context: 'Research · LREC-COLING 2024',
    title: 'TimeFrame', short: 'TimeFrame',
    kicker: 'Co-author of a peer-reviewed web platform that visualizes event semantic frames extracted from text, so researchers can query events and see them on a timeline.',
    facts: [], points: [],
    link: { href: 'https://aclanthology.org/2024.rfp-1.2/', label: 'Read the paper' },
    image: timeframe, host: 'aclanthology.org',
    alt: 'ACL Anthology page of the TimeFrame paper with authors Lamorte, Rovera, Ferrara, Tonelli and the abstract',
    layout: 'card',
  },
];

export const path: { when: string; where: string; org: string; role: string; peek?: string }[] = [
  { when: '2025 — now', where: 'Turin & remote', org: 'Devpunks · Volvere', role: 'Senior Frontend Developer, freelance · founder of Volvere', peek: 'worx' },
  { when: '2023 — 2025', where: 'Milan', org: 'University of Milan', role: 'Full Stack Developer · Research Fellow', peek: 'labanof' },
  { when: '2020 — 2022', where: 'Helsinki', org: 'Sayduck', role: 'Full Stack Developer, leading frontend', peek: 'sayduck' },
  { when: '2020', where: 'Porto', org: 'Hostelworld', role: 'Full Stack Developer, Innovation & Research', peek: 'hostelworld' },
  { when: '2018 — 2020', where: 'Turin', org: 'Enhancers', role: 'Full Stack Developer, frontend lead role · projects incl. Nextatlas', peek: 'nextatlas' },
  { when: '2018', where: 'Turin', org: 'Makr Shakr', role: 'Developer intern' },
];

// The hero stack: one plate per layer, front to back. Technologies are the ones listed in the CV.
export const layers = [
  { n: 'L1', name: 'Interface', tech: 'React · Next.js · TypeScript', kind: 'screen' },
  { n: 'L2', name: 'Design system', tech: 'Storybook · Material UI', kind: 'ui' },
  { n: 'L3', name: 'Data layer', tech: 'GraphQL · Redux · SWR', kind: 'graph' },
  { n: 'L4', name: 'Services', tech: 'Node.js · Python · FastAPI', kind: 'lanes' },
  { n: 'L5', name: 'Storage & ops', tech: 'PostgreSQL · MongoDB · Docker', kind: 'store' },
] as const;

export const marquee = ['React', 'Next.js', 'TypeScript', 'Node.js', 'GraphQL', 'D3.js', 'Three.js', 'Python', 'FastAPI', 'Storybook'];
