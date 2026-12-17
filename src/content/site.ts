export const site = {
  name: 'Metarics',
  title: 'Metarics — Data Science Club, BVRIT Narsapur',
  tagline: 'Club where data science enthusiasts chill.',
  description:
    'Metarics is the Data Science club of BVRIT Narsapur (CSE — Data Science department), active from 2021 to 2024. Events, hackathons, writing and the club story.',
  url: 'https://metarics.nandanvarma.com',
  college: 'BVRIT Narsapur',
  department: 'CSE — Data Science',
  years: '2021—2024',
  socials: [
    { label: 'GitHub', href: 'https://github.com/Metarics', icon: 'github' },
    { label: 'Instagram', href: 'https://www.instagram.com/metarics_bvrit', icon: 'instagram' },
  ],
} as const;

export const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/timeline', label: 'Timeline' },
  { href: '/events', label: 'Events' },
  { href: '/blog', label: 'Blog' },
] as const;

export const impactMetrics = [
  {
    value: 30,
    prefix: '',
    suffix: '%',
    label: 'Event participation growth',
    detail: 'Raised event participation by 30% as Technical Coordinator.',
  },
  {
    value: 4,
    prefix: '',
    suffix: '',
    label: 'Hackathons evaluated',
    detail: 'Led evaluation across four hackathons.',
  },
  {
    value: 150,
    prefix: '',
    suffix: '+',
    label: 'Projects reviewed',
    detail: 'Reviewed more than 150 student projects across those hackathons.',
  },
  {
    value: 6,
    prefix: '',
    suffix: '',
    label: 'Member team led',
    detail: 'Led a six-member team at Smart India Hackathon (2022–2023).',
  },
  {
    value: 48,
    prefix: '',
    suffix: 'h',
    label: 'Deadline to ship',
    detail: "Shipped a women's safety emergency app under a 48-hour deadline.",
  },
] as const;

export const roles = [
  {
    name: 'Nandan Varma',
    role: 'Technical Coordinator',
    org: 'Metarics Data Science Club · BVRIT Narsapur',
    period: '2021 — 2024',
    highlights: [
      "Built the club's websites.",
      'Raised event participation by 30%.',
      'Led evaluation across 4 hackathons, reviewing 150+ projects.',
    ],
  },
  {
    name: 'Nandan Varma',
    role: 'Team Lead',
    org: 'Smart India Hackathon',
    period: '2022 — 2023',
    highlights: [
      "Led a 6-member team shipping a women's safety emergency app in 48 hours.",
    ],
  },
] as const;

export const bvritFacts = [
  { label: 'Established', value: '1997', source: 'https://bvrit.ac.in/about-bvrit' },
  { label: 'Location', value: 'Narsapur, Medak district, Telangana', source: 'https://bvrit.ac.in/about-bvrit' },
  { label: 'B.Tech CSE (Data Science)', value: 'Started 2020 · intake 60, now 120', source: 'https://bvrit.ac.in/cse-ds' },
] as const;
