import chantelloMark from './assets/chantello-mark.svg'
import sportapplyCrest from './assets/sportapply-crest.svg'
import uguideMark from './assets/uguide-mark.svg'

/** The studio and what it has built. Every design shows this same content. */
export const studio = {
  name: 'Corunna Developers',
  legalName: 'Corunna Developers Pty Ltd',
  tagline: 'Independent software studio, made in Australia',
  intro:
    'We design, build and run our own products: practical software for community sport, sports careers and the places people share.',
  email: 'support@corunnadevelopers.com',
  principles: [
    { icon: 'pi pi-compass', title: 'Built for real people', text: 'Volunteers, parents, hosts and job seekers. If it needs a manual, we have not finished it.' },
    { icon: 'pi pi-shield', title: 'Privacy first', text: 'We collect what a product needs and nothing more, and we never sell it.' },
    { icon: 'pi pi-bolt', title: 'Shipped and run by us', text: 'We own every product end to end: design, code, support and the servers they run on.' },
  ],
}

export interface Project {
  id: string
  name: string
  url: string
  host: string
  logo: string
  /** The project's own brand colours, so each one keeps its identity whatever the design */
  colour: string
  accent: string
  ink: string
  category: string
  summary: string
  description: string
  highlights: string[]
  platforms: string[]
  stack: string[]
}

export const projects: Project[] = [
  {
    id: 'chantello',
    name: 'Chantello',
    url: 'https://chantello.com',
    host: 'chantello.com',
    logo: chantelloMark,
    colour: '#3730A3',
    accent: '#FF8C69',
    ink: '#1E1B4B',
    category: 'Club and team app',
    summary: 'The club and team app for Australian community sport.',
    description:
      'Posts, chat, fixtures, availability and a club store in one place for community clubs and teams. Parents are in every chat their child is in, and each club gets the app in its own colours. Free to use.',
    highlights: ['Posts, chat and fixtures', 'Availability and a club store', 'Clubs in their own colours', 'Parents in every child chat'],
    platforms: ['Web', 'iPhone', 'Android'],
    stack: ['React', 'PrimeReact', 'Expo', 'Supabase', 'Cloudflare'],
  },
  {
    id: 'sportapply',
    name: 'SportApply',
    url: 'https://sportapply.com',
    host: 'sportapply.com',
    logo: sportapplyCrest,
    colour: '#0F766E',
    accent: '#6CCBBD',
    ink: '#083833',
    category: 'Job board',
    summary: 'The job board for Australian sport.',
    description:
      'Coaching, admin, fitness, sports science and event jobs across Australia, from clubs, leagues and gyms. Every ad is checked by a person before it goes live, and Applicant AI helps job seekers write a strong application from their CV.',
    highlights: ['Every ad checked by staff', 'Apply with or without an account', 'Applicant AI writes from your CV', 'Talent pool for advertisers'],
    platforms: ['Web'],
    stack: ['React', 'PrimeReact', 'Supabase', 'Stripe', 'Cloudflare'],
  },
  {
    id: 'uguide',
    name: 'UGuide',
    url: 'https://uguide.fyi',
    host: 'uguide.fyi',
    logo: uguideMark,
    colour: '#5B2A86',
    accent: '#FF8A1F',
    ink: '#29163F',
    category: 'QR facility guides',
    summary: 'House manuals and facility guides, one QR code away.',
    description:
      'Turn a house manual or facility guide into QR codes. Guests, hirers and staff scan for the right steps in 40+ languages, with no app to install. Codes never need reprinting.',
    highlights: ['A QR code for every section', '40+ languages', 'No app to install', 'Codes never need reprinting'],
    platforms: ['Web'],
    stack: ['React', 'PrimeReact', 'Supabase', 'Stripe', 'Cloudflare'],
  },
]

/** For the footer's copyright line: the year the page was built */
export const year = new Date().getFullYear()
