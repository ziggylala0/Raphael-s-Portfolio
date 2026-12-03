import { Project, NavItem, FAQItem } from './types';

export const navItems: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Visual Identity',
    category: 'Branding',
    type: 'image',
    imageUrl: 'https://i.ibb.co/tM2zZTR5/perp-image.jpg',
    description: '',
  },
  {
    id: '2',
    title: 'Modern Brand',
    category: 'Branding',
    type: 'image',
    imageUrl: 'https://i.ibb.co/d4rkR4fc/Whats-App-Image-2026-09-17-at-9-33-34-AM.jpg',
    description: '',
  },
  {
    id: '3',
    title: 'Digital Creation',
    category: 'AI Art',
    type: 'image',
    imageUrl: 'https://i.ibb.co/0jwT6hhg/Whats-App-Image-2026-09-17-at-9-33-35-AM.jpg',
    description: '',
  },
  {
    id: '4',
    title: 'Creative Layout',
    category: 'Web Design',
    type: 'image',
    imageUrl: 'https://i.ibb.co/pjw7VP6H/Whats-App-Image-2026-09-17-at-9-33-54-AM.jpg',
    description: '',
  },
  {
    id: '5',
    title: 'Nails by Perp',
    category: 'Motion Design',
    type: 'video',
    imageUrl: '/videos/nails-by-perp-thumb.jpg',
    videoUrl: '/videos/nails-by-perp.mp4',
    description: 'Motion design & promotional reel for Nails by Perp.',
  },
  {
    id: '6',
    title: 'Airbnb Ads',
    category: 'Motion Design',
    type: 'video',
    imageUrl: '/videos/airbnb-ads-thumb.jpg',
    videoUrl: '/videos/airbnb-ads.mp4',
    description: 'Dynamic commercial motion design & ad for Airbnb.',
  },
  {
    id: '7',
    title: 'Deaccrue Homes',
    category: 'Web Design',
    type: 'image',
    imageUrl: '/src/assets/images/deaccrue_homes_thumb_1793442983221.jpg',
    externalUrl: 'https://deaccrue-homes.blissshanie.chatgpt.site',
    description: 'A luxury real estate platform designed for high-end property listings and elite architectural showcases.',
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'services',
    question: 'What creative services do you offer?',
    answer: 'I specialize in three core creative disciplines: 1) AI Content Creation (cutting-edge generative imagery, custom AI models, concept art, and digital environments), 2) Graphic Design & Branding (luxury brand identities, editorial layouts, marketing collateral, and visual systems), and 3) Motion Design & Art Direction (animated visual assets, dynamic typography, and storytelling campaigns).',
    category: 'General'
  },
  {
    id: 'workflow',
    question: 'How does the creative process work from briefing to completion?',
    answer: 'Every project follows an agile 4-step framework: 1. Discovery & Alignment (we discuss your goals, target audience, style preferences, and deliverables); 2. Concept Development (I create initial style frames, AI prototypes, or draft directions); 3. Review & Iteration (we fine-tune details and visual weight based on your feedback); 4. Final Handoff (you receive all production-ready assets and master source files).',
    category: 'Process'
  },
  {
    id: 'turnaround',
    question: 'What are your typical turnaround times?',
    answer: 'Turnaround depends on project scope and complexity. Rapid AI image generation and social assets can typically be completed within 2 to 4 business days. Comprehensive brand identity suites, editorial designs, and motion design projects usually take 1 to 3 weeks. Rush deliveries and expedited deadlines can be accommodated upon request.',
    category: 'Process'
  },
  {
    id: 'revisions',
    question: 'How do revisions and feedback work?',
    answer: 'Transparent communication is central to how I work. Standard project engagements include 2 to 3 structured rounds of revisions at key milestones (concept stage and refinement stage). This ensures the final output aligns perfectly with your vision without unexpected scope changes.',
    category: 'Process'
  },
  {
    id: 'deliverables',
    question: 'What file formats and asset resolutions will I receive?',
    answer: 'You will receive production-ready deliverables formatted for your exact needs: vector files (.SVG, .AI, .EPS, .PDF) for branding and print, crisp high-res web exports (.PNG, .JPG, .WebP), and ultra-high-definition 4K renders or master video files (.MP4, .MOV, ProRes) for motion and AI animations.',
    category: 'Deliverables'
  },
  {
    id: 'pricing-payment',
    question: 'How are projects priced and what payment terms do you accept?',
    answer: 'Projects are priced individually based on project scope, deliverables, and timeline requirements—either as a flat project fee or retainer. Standard terms require a 50% initial deposit to confirm scheduling, with the remaining 50% balance upon final approval prior to master file delivery.',
    category: 'Pricing'
  },
  {
    id: 'hire',
    question: 'How can I get started or discuss a new project with you?',
    answer: 'Getting started is simple! Tap the "Hire Me" button in the navigation or use the "Send a Message" form below to open a direct WhatsApp conversation (wa.link/d7zv3u). You can also connect with me across social channels: Instagram (@createwithziggy), X (@createwithziggy), or YouTube (@vexa_animations).',
    category: 'General'
  }
];
