const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`

export const PORTRAIT = asset('rushma.jpg')

export const GITHUB = 'https://github.com/rushma22'
export const LINKEDIN = 'https://www.linkedin.com/in/rushmanajeeb/'
export const EMAIL = 'rushma.najeeb@gmail.com'

export const ABOUT =
  "With more than two years in industry, i focus on mobile apps, product conversations, and software that is clear before it is coded. Twenty public repositories, PlateUp for Sri Lankan restaurants, and SafeHerSpace, built as a volunteer. Let's build something incredible together!"

export const services = [
  {
    num: '01',
    name: 'Mobile Apps',
    description:
      'Android and React Native products. Booking flows, messaging, and habit tracking, backed by Firebase or a Java service when the product needs one.',
  },
  {
    num: '02',
    name: 'Product Coordination',
    description:
      'Client conversations turned into clear tasks. Requirement notes, sprint planning, and keeping designers and developers pointed at the same outcome.',
  },
  {
    num: '03',
    name: 'Web & Full Stack',
    description:
      'TypeScript interfaces, Java and PHP services, and storefronts that run from the first screen through the cart, the database, and the handoff.',
  },
  {
    num: '04',
    name: 'Data & Analytics',
    description:
      'SQL for Data Analytics. Reading patterns, writing them into reports, and explaining what should change next. The same habit used with tutoring students.',
  },
  {
    num: '05',
    name: 'Volunteer Builds',
    description:
      'SafeHerSpace, a support and recovery space published at safeherspace.com. Built as a volunteer: information, practical help, and a quiet place to land.',
  },
]

export type Shot = {
  src: string
  alt: string
}

export type Project = {
  num: string
  category: string
  name: string
  summary: string
  tech: string[]
  href: string
  label: string
  shots: Shot[]
  frame: 'screen' | 'phone'
  badge?: string
}

export const projects: Project[] = [
  {
    num: '01',
    category: 'Product',
    name: 'PlateUp',
    summary:
      'QR menus for Sri Lankan restaurants. Guests scan, browse, and order from the table. Four codebases: landing, guest frontend, admin, and the core app.',
    tech: ['TypeScript', 'React', 'QR ordering'],
    href: 'https://plateup-landing.pages.dev/#home',
    label: 'Live Project',
    badge: '4 repos',
    frame: 'screen',
    shots: [
      { src: asset('projects/plateup-hero.jpg'), alt: 'PlateUp landing page with the QR menu headline' },
      { src: asset('projects/plateup-flow.jpg'), alt: 'PlateUp scan, order, and serve steps' },
    ],
  },
  {
    num: '02',
    category: 'Volunteer',
    name: 'SafeHerSpace',
    summary:
      'A support and recovery space for people experiencing violence. Information, practical help, and a quiet place to understand what they feel. Built as a volunteer.',
    tech: ['Volunteer', 'Live site', 'Support'],
    href: 'https://safeherspace.com',
    label: 'Live Project',
    badge: 'Volunteer',
    frame: 'screen',
    shots: [
      { src: asset('projects/safeherspace-home.png'), alt: 'SafeHerSpace homepage' },
      { src: asset('projects/safeherspace-support.png'), alt: 'SafeHerSpace find support page' },
    ],
  },
  {
    num: '03',
    category: 'Android',
    name: 'ServiceGo',
    summary:
      'Home services in your pocket. Customers book cleaning, plumbing, and repairs, see providers on Google Maps, and call them. Admins run services and bookings.',
    tech: ['Java', 'Firebase', 'Google Maps'],
    href: 'https://github.com/rushma22/home-service-go',
    label: 'View Code',
    badge: 'In build',
    frame: 'phone',
    shots: [
      { src: asset('projects/servicego-home.jpg'), alt: 'ServiceGo home screen' },
      { src: asset('projects/servicego-services.jpg'), alt: 'ServiceGo cleaning services list' },
      { src: asset('projects/servicego-bookings.jpg'), alt: 'ServiceGo bookings list' },
      { src: asset('projects/servicego-admin.jpg'), alt: 'ServiceGo admin panel' },
    ],
  },
]

export const moreRepos = [
  {
    name: 'CrewChat',
    stack: 'React Native · Java · Hibernate',
    blurb: 'Cross-platform messaging with a native feel on Android and iOS, and a Java backend for real-time chat.',
    href: 'https://github.com/rushma22/crewchat',
  },
  {
    name: 'Habit Tracker',
    stack: 'React Native · Java · MySQL',
    blurb: 'Sign up, log in, add habits, and keep the list. Mobile client with a Hibernate backend.',
    href: 'https://github.com/rushma22/reactnative-habit-tracker',
  },
  {
    name: 'TechTopia',
    stack: 'Java · NetBeans',
    blurb: 'Full-stack laptop store. Product listings, a shopping cart, and a payment gateway in one flow.',
    href: 'https://github.com/rushma22/java-fullstack-app',
  },
  {
    name: 'Glamour',
    stack: 'PHP · SQL · Bootstrap',
    blurb: 'A clothing storefront for customers and sellers. Catalog, accounts, and the seller side.',
    href: 'https://github.com/rushma22/glamour',
  },
  {
    name: 'VOID',
    stack: 'HTML · CSS',
    blurb: 'A site for a company that provides educational services.',
    href: 'https://github.com/rushma22/VOID-website',
  },
  {
    name: 'Auth',
    stack: 'TypeScript · Vercel',
    blurb: 'A small authentication demo, deployed and open to try.',
    href: 'https://auth-three-cyan.vercel.app',
  },
]

export const experience = [
  {
    role: 'Business Development Manager',
    org: 'i360Digital',
    time: 'Sep 2026 — Present',
    note: 'Remote.',
    current: true,
  },
  {
    role: 'Intern / Associate Software Engineer',
    org: 'Nintellix',
    time: 'Jan 2024 — Nov 2025',
    note: 'Started as an intern, then Associate. Colombo. Mobile development, client requirements, sprint planning, and task coordination. 1 year 11 months.',
    current: false,
  },
  {
    role: 'Mathematics Tutor',
    org: 'Preply',
    time: 'Feb 2023 — Present',
    note: 'Student trends, structured progress reports, and hard ideas explained simply. 3 years 10 months.',
    current: true,
  },
  {
    role: 'Mathematics Tutor',
    org: 'Third Space Global',
    time: 'Sep 2021 — Dec 2023',
    note: 'Several students and subjects at once. Deadlines held, time kept.',
    current: false,
  },
]

export const education = [
  {
    school: 'Birmingham City University',
    program: 'BSc Computer Software Engineering',
    time: '2023 — 2027',
  },
  {
    school: 'Java Institute for Advanced Technology',
    program: 'BSc Full Stack Software Engineering',
    time: '2023 — 2027',
  },
  {
    school: 'ESOFT Metro Campus',
    program: 'Diploma in Information Technology',
    time: '2020 — 2021',
  },
]

export const skills = [
  'Firebase',
  'Android',
  'Java',
  'TypeScript',
  'React Native',
  'SQL',
  'PHP',
  'Data Analytics',
  'Hibernate',
  'MySQL',
]
