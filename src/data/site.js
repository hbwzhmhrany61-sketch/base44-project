export const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Properties', to: '/properties' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Contact', to: '/contact' },
]

export const CONTACT = {
  phone: '(555) 246-7890',
  phoneHref: 'tel:+15552467890',
  email: 'hello@horizonproperties.com',
  address: '2100 Canyon Ridge Avenue, Austin, TX 78701',
  hours: 'Monday – Friday, 9:00 – 18:00',
}

export const TRUST = [
  { icon: 'diamond', title: 'Premium Properties', text: 'Curated architectural homes' },
  { icon: 'shield', title: 'Trusted & Secure', text: 'Verified ownership & escrow' },
  { icon: 'support', title: 'Dedicated Support', text: 'One advisor, start to finish' },
  { icon: 'globe', title: 'Global Investments', text: 'Prime markets worldwide' },
]

export const SERVICES = [
  {
    id: 'luxury-home-sales',
    n: '01',
    title: 'Luxury Home Sales',
    text: 'Discreet representation for buyers and sellers of architecturally significant homes, from first viewing to closing.',
  },
  {
    id: 'property-investment',
    n: '02',
    title: 'Property Investment',
    text: 'Yield-focused acquisition strategy across prime residential markets, modelled on real data rather than speculation.',
  },
  {
    id: 'property-marketing',
    n: '03',
    title: 'Property Marketing',
    text: 'Editorial photography, film and targeted campaigns that present a home the way it deserves to be seen.',
  },
  {
    id: 'real-estate-advisory',
    n: '04',
    title: 'Real Estate Advisory',
    text: 'Independent counsel on portfolio structure, timing and the tax and legal questions that come with them.',
  },
  {
    id: 'property-valuation',
    n: '05',
    title: 'Property Valuation',
    text: 'Considered, evidence-based valuations for lenders, estates and owners preparing to move.',
  },
  {
    id: 'relocation-services',
    n: '06',
    title: 'Relocation Services',
    text: 'Neighbourhood guidance, school research and household logistics for clients arriving from overseas.',
  },
]

export const TEAM = [
  {
    slug: 'daniel-morgan',
    name: 'Daniel Morgan',
    role: 'Managing Director',
    image: null,
    phone: '(555) 246-7890',
    email: 'daniel@horizonproperties.com',
    bio: 'Two decades advising private clients on architectural property, with a focus on waterfront and estate transactions.',
  },
  {
    slug: 'olivia-carter',
    name: 'Olivia Carter',
    role: 'Luxury Property Advisor',
    image: null,
    phone: '(555) 246-7891',
    email: 'olivia@horizonproperties.com',
    bio: 'Specialises in design-led homes across California, pairing clients with architecture that holds its value.',
  },
  {
    slug: 'james-wilson',
    name: 'James Wilson',
    role: 'Investment Consultant',
    image: null,
    phone: '(555) 246-7892',
    email: 'james@horizonproperties.com',
    bio: 'Builds residential investment portfolios for families and funds, from single assets to multi-market holdings.',
  },
  {
    slug: 'sophia-bennett',
    name: 'Sophia Bennett',
    role: 'Senior Property Specialist',
    image: null,
    phone: '(555) 246-7893',
    email: 'sophia@horizonproperties.com',
    bio: 'Guides relocating clients through every detail of a move, from neighbourhood research to final handover.',
  },
]

export const getAgent = (slug) => TEAM.find((member) => member.slug === slug) ?? TEAM[0]

export const STATS = [
  { value: '20+', label: 'Years of Excellence' },
  { value: '10K+', label: 'Happy Clients' },
  { value: '50+', label: 'Global Locations' },
]

export const VALUES = [
  {
    icon: 'compass',
    title: 'Considered Curation',
    text: 'We list a fraction of the homes we are offered. Every property is chosen for architecture, position and lasting value.',
  },
  {
    icon: 'shield',
    title: 'Absolute Transparency',
    text: 'Clear pricing, documented history and honest counsel — including when the honest answer is to wait.',
  },
  {
    icon: 'key',
    title: 'Lifetime Stewardship',
    text: 'Our relationship begins at handover. Renovation, leasing and resale advice stay with you for as long as you own.',
  },
]

export const PROCESS = [
  { n: '01', title: 'Consultation', text: 'A private conversation about what you want the property to do for you.' },
  { n: '02', title: 'Curated Shortlist', text: 'A short, deliberate list of homes — on and off market — that genuinely fit.' },
  { n: '03', title: 'Private Viewings', text: 'Unhurried access, arranged around your schedule and discretion.' },
  { n: '04', title: 'Closing & Beyond', text: 'Negotiation, due diligence and a steady hand through completion.' },
]

export const SOCIALS = [
  { label: 'Instagram', icon: 'instagram', href: 'https://instagram.com' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://linkedin.com' },
  { label: 'Facebook', icon: 'facebook', href: 'https://facebook.com' },
  { label: 'X', icon: 'x', href: 'https://x.com' },
]
