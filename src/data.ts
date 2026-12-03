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
    description: 'High-contrast brand identity engineered for instant recognition and premium market positioning.',
  },
  {
    id: '2',
    title: 'Modern Brand',
    category: 'Branding',
    type: 'image',
    imageUrl: 'https://i.ibb.co/d4rkR4fc/Whats-App-Image-2026-09-17-at-9-33-34-AM.jpg',
    description: 'Clean visual direction designed to elevate perceived brand value and buyer confidence.',
  },
  {
    id: '3',
    title: 'Digital Creation',
    category: 'AI Art',
    type: 'image',
    imageUrl: 'https://i.ibb.co/0jwT6hhg/Whats-App-Image-2026-09-17-at-9-33-35-AM.jpg',
    description: 'Scroll-stopping AI visual concept crafted to capture attention in high-competition social feeds.',
  },
  {
    id: '4',
    title: 'Creative Layout',
    category: 'Web Design',
    type: 'image',
    imageUrl: 'https://i.ibb.co/pjw7VP6H/Whats-App-Image-2026-09-17-at-9-33-54-AM.jpg',
    description: 'Conversion-structured layout built to guide visitors smoothly from hook to action.',
  },
  {
    id: '5',
    title: 'Nails by Perp',
    category: 'Motion Design',
    type: 'video',
    imageUrl: '/videos/nails-by-perp-thumb.jpg',
    videoUrl: '/videos/nails-by-perp.mp4',
    description: 'High-retention promotional motion reel created to drive bookings and social engagement for Nails by Perp.',
  },
  {
    id: '6',
    title: 'Airbnb Ads',
    category: 'Motion Design',
    type: 'video',
    imageUrl: '/videos/airbnb-ads-thumb.jpg',
    videoUrl: '/videos/airbnb-ads.mp4',
    description: 'Conversion-focused commercial motion ad built to hook viewers in the first 3 seconds.',
  },
  {
    id: '7',
    title: 'Deaccrue Homes',
    category: 'Web Design',
    type: 'image',
    imageUrl: '/src/assets/images/deaccrue_homes_thumb_1793442983221.jpg',
    externalUrl: 'https://deaccrue-homes.blissshanie.chatgpt.site',
    description: 'Luxury real estate web experience structured to showcase flagship properties and capture qualified buyer inquiries.',
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'services',
    question: 'What creative services do you offer?',
    answer: 'I focus on three high-impact disciplines built around brand growth and conversion: 1) AI Content & Ad Production (thumb-stopping campaign imagery, product visuals, and custom AI creative), 2) Brand Identity & Graphic Design (authority-building visual systems, marketing collateral, and luxury branding), and 3) Conversion Art Direction & Web (motion ads and web experiences designed to turn attention into inquiries and sales).',
    category: 'General'
  },
  {
    id: 'workflow',
    question: 'How does the creative process work from briefing to completion?',
    answer: 'Every engagement follows a clear 4-step conversion workflow: 1. Discovery & Goal Alignment (we lock in your audience, offer, and target action); 2. Concept & Visual Hook (I build initial style frames, AI prototypes, or layout directions); 3. Refinement (we sharpen messaging hierarchy and visual impact based on your feedback); 4. Launch-Ready Handoff (you receive master source files and platform-optimized exports).',
    category: 'Process'
  },
  {
    id: 'turnaround',
    question: 'What are your typical turnaround times?',
    answer: 'Speed matters when launching campaigns. High-converting AI ad visuals and social assets typically ship within 2 to 4 business days. Full brand identity systems, web layouts, and motion ad reels generally take 1 to 3 weeks. Priority rush delivery is available when you have an upcoming launch deadline.',
    category: 'Process'
  },
  {
    id: 'revisions',
    question: 'How do revisions and feedback work?',
    answer: 'Standard projects include 2 to 3 structured revision rounds at key milestones (concept direction and final polish) so every deliverable hits the mark on both aesthetics and conversion clarity without delays.',
    category: 'Process'
  },
  {
    id: 'deliverables',
    question: 'What file formats and asset resolutions will I receive?',
    answer: 'You receive ready-to-deploy assets tailored to every channel: scalable vector masters (.SVG, .AI, .EPS, .PDF) for print and brand kits, lightweight web exports (.PNG, .JPG, .WebP), and crisp 4K/vertical ad-ready video renders (.MP4, .MOV) for social and paid campaigns.',
    category: 'Deliverables'
  },
  {
    id: 'pricing-payment',
    question: 'How are projects priced and what payment terms do you accept?',
    answer: 'Projects are scoped based on deliverables, campaign goals, and timeline—available as fixed-fee packages or ongoing creative retainers. Standard terms are 50% upfront to reserve production capacity, with the remaining 50% upon final approval before master file delivery.',
    category: 'Pricing'
  },
  {
    id: 'hire',
    question: 'How can I get started or discuss a new project with you?',
    answer: 'Click "Hire Me" or submit your brief in the section below to start a direct WhatsApp chat (wa.link/d7zv3u). You can also reach out on Instagram (@createwithziggy), X (@createwithziggy), or YouTube (@vexa_animations).',
    category: 'General'
  }
];
