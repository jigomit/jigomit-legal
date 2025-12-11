/**
 * Home Page Data
 * Extracted from Home.vue for better code splitting and maintainability
 */

// Hero statistics - client-friendly metrics
export const heroStats = [
  { value: '25+', label: 'Years Experience' },
  { value: '10,000+', label: 'Cases Won' },
  { value: '98%', label: 'Client Satisfaction' },
]

// Trust badges - professional affiliations
export const trustBadges = [
  'Bar Council of India',
  'American Bar Association',
  'International Bar Association',
  'Legal 500 Recognized Firm',
  'Chambers & Partners Rated',
]

// Practice areas for home page preview (images loaded dynamically)
export const practiceAreas = [
  {
    icon: '⚖️',
    title: 'Corporate Law',
    description: 'Business formation, contracts, mergers & acquisitions, and corporate governance.',
    focus: 'Regulatory Strategy & Board Advisory',
    imageKey: 'corporate',
  },
  {
    icon: '🏛️',
    title: 'Litigation & Disputes',
    description: 'Civil litigation, arbitration, dispute resolution, and courtroom representation.',
    focus: 'Market-Making Litigation Campaigns',
    imageKey: 'litigation',
  },
  {
    icon: '📈',
    title: 'Real Estate & Transactions',
    description: 'Property transactions, leasing, title disputes, and real estate development.',
    focus: 'Deal Velocity & Transaction Enablement',
    imageKey: 'realEstate',
  },
  {
    icon: '🛡️',
    title: 'Crisis Management',
    description: 'Legal crisis response, reputation protection, and strategic risk management.',
    focus: 'Reputation, Crisis, & Issues Management',
    imageKey: 'crisis',
  },
]

// Our attorneys - professional team (images loaded dynamically)
export const attorneys = [
  {
    name: 'Sarah Mitchell',
    title: 'Senior Partner',
    specialization: 'Corporate Law & M&A',
    experience: '20+ Years',
    imageKey: 'attorney1',
    credentials: 'Harvard Law School, Bar Council Certified',
  },
  {
    name: 'James Rodriguez',
    title: 'Managing Partner',
    specialization: 'Litigation & Dispute Resolution',
    experience: '18+ Years',
    imageKey: 'attorney2',
    credentials: 'Yale Law School, Supreme Court Attorney',
  },
  {
    name: 'Dr. Emily Chen',
    title: 'Senior Counsel',
    specialization: 'Real Estate & Property Law',
    experience: '15+ Years',
    imageKey: 'attorney3',
    credentials: 'Stanford Law School, Licensed in 5 States',
  },
]

// Why choose us - key differentiators
export const whyChooseUs = [
  {
    icon: '👨‍⚖️',
    title: 'Experienced Legal Team',
    detail: 'Our senior attorneys bring decades of courtroom experience and legal expertise across multiple practice areas.',
  },
  {
    icon: '🎯',
    title: 'Personalized Attention',
    detail: 'Every client receives dedicated attention with customized legal strategies tailored to your specific needs.',
  },
  {
    icon: '🏆',
    title: 'Proven Track Record',
    detail: 'Successfully resolved thousands of cases with favorable outcomes for our clients over 25+ years.',
  },
  {
    icon: '⚡',
    title: 'Fast Response Time',
    detail: 'We respond to inquiries within 24 hours and provide urgent consultation for time-sensitive matters.',
  },
]

// Client testimonials
export const testimonials = [
  {
    quote: 'Legal Crest provided exceptional representation in our corporate merger. Their expertise and professionalism made a complex process smooth and successful.',
    client: 'Michael Chen',
    role: 'CEO, Tech Solutions Inc.',
  },
  {
    quote: 'After struggling with a property dispute for years, Legal Crest resolved it in months. Their knowledge of real estate law is outstanding.',
    client: 'Priya Sharma',
    role: 'Real Estate Developer',
  },
  {
    quote: 'When our company faced a legal crisis, their team responded immediately. Their strategic guidance protected our reputation and resolved the matter efficiently.',
    client: 'Robert Johnson',
    role: 'Director, Global Enterprises',
  },
]

// Figure badges
export const figureBadges = [
  { label: 'Successful Cases', value: '10,000+' },
  { label: 'Response Time', value: '< 24 hrs' },
]
