import chantelloMark from './assets/chantello-mark.svg'
import sportapplyCrest from './assets/sportapply-crest.svg'
import uguideMark from './assets/uguide-mark.svg'
import rallyreignIcon from './assets/rallyreign-icon.png'

/** The studio and what it has built. Every design shows this same content. */
export const studio = {
  name: 'Corunna Developers',
  legalName: 'Corunna Developers Pty Ltd',
  tagline: 'Independent software studio, made in Australia',
  intro:
    'We design, build and run our own products: practical software for community sport, sports careers and the places people share, and games people play together.',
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
  /** App store listings. A listing with no url shows as "coming soon". */
  stores?: StoreListing[]
  /** The product's own social media channels, as linked from its website */
  socials?: SocialLink[]
  verifications?: Verification[]
}

export type SocialNetwork = 'facebook' | 'instagram' | 'x' | 'linkedin' | 'youtube' | 'tiktok' | 'threads'

export const networkNames: Record<SocialNetwork, string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  x: 'X',
  linkedin: 'LinkedIn',
  youtube: 'YouTube',
  tiktok: 'TikTok',
  threads: 'Threads',
}

export interface SocialLink {
  network: SocialNetwork
  url: string
}

export interface StoreListing {
  store: 'google-play' | 'app-store'
  url?: string
}

/** A verification the product holds, shown with the verifier's own mark (full colour, unaltered) beside a factual line */
export interface Verification {
  title: string
  detail: string
  by: 'google' | 'microsoft'
}

/** Google's official "Get it on Google Play" badge, served by Google (https://play.google.com/intl/en_us/badges/) */
export const googlePlayBadge = 'https://play.google.com/intl/en_us/badges/static/images/badges/en_badge_web_generic.png'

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
    stores: [{ store: 'google-play', url: 'https://play.google.com/store/apps/details?id=com.clubhorn.app' }, { store: 'app-store' }],
    socials: [
      { network: 'facebook', url: 'https://www.facebook.com/chantelloapp' },
      { network: 'instagram', url: 'https://www.instagram.com/chantelloapp/' },
      { network: 'x', url: 'https://x.com/chantelloapp' },
      { network: 'linkedin', url: 'https://www.linkedin.com/company/chantello' },
      { network: 'youtube', url: 'https://www.youtube.com/@chantelloapp' },
      { network: 'tiktok', url: 'https://www.tiktok.com/@chantelloapp' },
    ],
    verifications: [
      { title: 'Google verified', detail: 'Sign in with Google brand verified', by: 'google' },
      { title: 'Microsoft verified publisher', detail: 'Checked through Microsoft Partner Center', by: 'microsoft' },
    ],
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
    socials: [
      { network: 'facebook', url: 'https://www.facebook.com/sportapply' },
      { network: 'instagram', url: 'https://www.instagram.com/sportapply/' },
      { network: 'linkedin', url: 'https://www.linkedin.com/company/sportapply/' },
      { network: 'youtube', url: 'https://www.youtube.com/@SportApply' },
      { network: 'tiktok', url: 'https://www.tiktok.com/@sportapply' },
      { network: 'threads', url: 'https://www.threads.com/@sportapply' },
    ],
    verifications: [
      { title: 'Google verified', detail: 'Calendar sync passed Google’s app review', by: 'google' },
      { title: 'Microsoft verified publisher', detail: 'Checked through Microsoft Partner Center', by: 'microsoft' },
    ],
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
    socials: [
      { network: 'facebook', url: 'https://www.facebook.com/profile.php?id=61595114597806' },
      { network: 'instagram', url: 'https://www.instagram.com/uguide.fyi/' },
    ],
    verifications: [{ title: 'Google verified', detail: 'App branding verified by Google', by: 'google' }],
  },
  {
    id: 'rallyreign',
    name: 'Rallyreign',
    url: 'https://corunnadevelopers.com/rallyreign',
    host: 'corunnadevelopers.com/rallyreign',
    logo: rallyreignIcon,
    // From the game's app icon and "Toybox Frontier" palette: team teal, meadow green and charcoal outline
    colour: '#0F6E6E',
    accent: '#8DBF5A',
    ink: '#2E2E38',
    category: 'Squad strategy game',
    summary: 'Rally your squad, rule the map.',
    description:
      'Steer your squad through the gates, smash the storm-born scrap robots and rebuild your base. Join an alliance to beat bosses and hold the map. No paid random rewards.',
    highlights: ['Quick one-finger squad battles', 'Build and upgrade your base', 'Alliances, bosses and a shared map', 'No loot boxes or gacha'],
    platforms: ['iPhone', 'Android'],
    stack: ['Unity', 'Supabase'],
    stores: [{ store: 'google-play', url: 'https://play.google.com/store/apps/details?id=com.corunnadevelopers.rallyreign' }, { store: 'app-store' }],
  },
]

/** For the footer's copyright line: the year the page was built */
export const year = new Date().getFullYear()
