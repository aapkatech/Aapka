export interface BlogPost {
  id: string;
  category: string;
  title: string;
  summary: string;
  readTime: string;
  status: 'Coming Soon' | 'Published';
  dateLabel?: string;
  author?: string;
  tags: string[];
  content?: string[];
}

/**
 * Editorial Blog Registry
 * Update or append entries here when new articles are ready to publish.
 */
export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'surgical-tariff-transparency-guide',
    category: 'Healthcare Finance',
    title: 'How Line-by-Line Hospital Tariff Audits Prevent Surprise Medical Bills',
    summary:
      'A practical breakdown of common hidden consumables, room-rent sub-limits, and how pre-negotiated package verification protects family savings prior to admission.',
    readTime: '5 min read',
    status: 'Coming Soon',
    tags: ['Tariff Protection', 'Hospital Billing', 'Patient Rights']
  },
  {
    id: 'gram-mitra-rural-care-navigation',
    category: 'Care Navigation',
    title: 'Bridging Rural Districts to Tertiary Super-Speciality Care Through Swasthya-Mitras',
    summary:
      'How bilingual on-ground human coordinators guide patients from first symptom triage and diagnostic lab scheduling through safe post-operative discharge.',
    readTime: '6 min read',
    status: 'Coming Soon',
    tags: ['Rural Healthcare', 'Gram Mitra', 'Hospital Coordination']
  },
  {
    id: 'ayushman-cashless-admission-checklist',
    category: 'Insurance & Schemes',
    title: 'Family Checklist for Smooth Ayushman Bharat (PM-JAY) & Cashless Hospital Admission',
    summary:
      'Essential documents, pre-authorization timelines, and hospital helpdesk steps every family should prepare before planned surgery or emergency admission.',
    readTime: '4 min read',
    status: 'Coming Soon',
    tags: ['Ayushman Bharat', 'Cashless Claims', 'Family Guide']
  }
];
