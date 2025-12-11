// Insight thumbnail images (JPG and WebP for optimal performance)
import insight1 from '../assets/images/insights/insight-1.jpg'
import insight1WebP from '../assets/images/insights/insight-1.webp'
import insight2 from '../assets/images/insights/insight-2.jpg'
import insight2WebP from '../assets/images/insights/insight-2.webp'
import insight3 from '../assets/images/insights/insight-3.jpg'
import insight3WebP from '../assets/images/insights/insight-3.webp'
import insight4 from '../assets/images/insights/insight-4.jpg'
import insight4WebP from '../assets/images/insights/insight-4.webp'
import insight5 from '../assets/images/insights/insight-5.jpg'
import insight5WebP from '../assets/images/insights/insight-5.webp'

// Metadata only - full content loaded on-demand for optimal bundle size
export const insights = [
  {
    slug: 'revenue-playbook-litigation',
    category: 'Am Law Growth Ops',
    title: 'Designing a revenue playbook for $1B litigation teams',
    summary:
      'A look at how the top 10 litigators combine Chambers feedback, CRM telemetry, and editorial calendars to capture premium mandates.',
    readTime: '9 min read',
    image: insight1,
    imageWebP: insight1WebP,
  },
  {
    slug: 'signal-based-deal-marketing',
    category: 'Cross-Border M&A',
    title: 'Signal-based deal marketing in volatile markets',
    summary: 'Predictive alerts, diligence content hubs, and investor comms cadences that trimmed 4 weeks off approvals.',
    readTime: '6 min read',
    image: insight2,
    imageWebP: insight2WebP,
  },
  {
    slug: 'integrated-issues-room',
    category: 'Crisis & Reputation',
    title: 'Building an integrated issues room in 48 hours',
    summary:
      'Lessons from energy, fintech, and transport incidents where legal, PR, and IR worked from one script to regain trust.',
    readTime: '7 min read',
    image: insight3,
    imageWebP: insight3WebP,
  },
  {
    slug: 'intake-automation-boutique',
    category: 'Client Experience',
    title: 'How intake automation elevated a top boutique',
    summary:
      'From first-touch personalization to AI routing, see the workflows that gave partners full visibility without extra admin load.',
    readTime: '5 min read',
    image: insight4,
    imageWebP: insight4WebP,
  },
  {
    slug: 'authority-program-blueprint',
    category: 'Thought Leadership',
    title: 'Blueprint for a tier-one authority program',
    summary:
      'Research labs, multimedia storytelling, and award submissions synchronized to boost Chambers, Legal 500, and media impact.',
    readTime: '8 min read',
    image: insight5,
    imageWebP: insight5WebP,
  },
]
