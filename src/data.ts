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
    title: 'Perp Brand Visual',
    category: 'Branding',
    type: 'image',
    imageUrl: 'https://i.ibb.co/tM2zZTR5/perp-image.jpg',
    description: 'Clean brand visual created to give the business a bold, recognizable look across social channels.',
  },
  {
    id: '2',
    title: 'Brand Campaign Poster',
    category: 'Branding',
    type: 'image',
    imageUrl: 'https://i.ibb.co/d4rkR4fc/Whats-App-Image-2026-09-17-at-9-33-34-AM.jpg',
    description: 'Promotional graphic layout balanced for quick readability and strong brand recall.',
  },
  {
    id: '3',
    title: 'Concept Art Direction',
    category: 'AI Art',
    type: 'image',
    imageUrl: 'https://i.ibb.co/0jwT6hhg/Whats-App-Image-2026-09-17-at-9-33-35-AM.jpg',
    description: 'Art-directed campaign visual combining custom generative work with hands-on retouching and framing.',
  },
  {
    id: '4',
    title: 'Web Interface Layout',
    category: 'Web Design',
    type: 'image',
    imageUrl: 'https://i.ibb.co/pjw7VP6H/Whats-App-Image-2026-09-17-at-9-33-54-AM.jpg',
    description: 'Clean page layout structured for fast scanning, clear messaging, and direct user action.',
  },
  {
    id: '5',
    title: 'Nails by Perp',
    category: 'Motion Design',
    type: 'video',
    imageUrl: '/videos/nails-by-perp-thumb.jpg',
    videoUrl: '/videos/nails-by-perp.mp4',
    description: 'Promotional video reel edited for Nails by Perp to showcase services and drive local bookings.',
  },
  {
    id: '6',
    title: 'Airbnb Ads',
    category: 'Motion Design',
    type: 'video',
    imageUrl: '/videos/airbnb-ads-thumb.jpg',
    videoUrl: '/videos/airbnb-ads.mp4',
    description: 'Short-form property ad cut to highlight the interior cleanly and turn viewers into bookings.',
  },
  {
    id: '7',
    title: 'Deaccrue Homes',
    category: 'Web Design',
    type: 'image',
    imageUrl: '',
    externalUrl: 'https://deaccrue-homes.blissshanie.chatgpt.site',
    description: 'Live real estate showcase website built for browsing featured homes and contacting the team.',
  },
];

export const faqItems: FAQItem[] = [
  {
    id: 'services',
    question: 'What creative services do you offer?',
    answer: 'I work across three main areas: 1) Brand & Graphic Design (brand identities, flyers, and marketing materials), 2) Ad Creative & AI Visuals (custom campaign graphics and product visuals), and 3) Web & Motion Design (landing pages and short-form video ads built to convert).',
    category: 'General'
  },
  {
    id: 'workflow',
    question: 'How does the creative process work from briefing to completion?',
    answer: 'We follow four clear steps: 1. Brief & Goals (we align on your audience, offer, and what action you want people to take); 2. First Drafts (I share initial concepts, layouts, or motion cuts); 3. Revisions (we refine copy, hierarchy, and details together); 4. Final Delivery (you get all ready-to-use files).',
    category: 'Process'
  },
  {
    id: 'turnaround',
    question: 'What are your typical turnaround times?',
    answer: 'Social graphics and ad creatives usually take 2 to 4 business days. Full brand identities, web designs, and video ad projects typically take 1 to 3 weeks depending on scope. Faster turnaround is available for urgent launches.',
    category: 'Process'
  },
  {
    id: 'revisions',
    question: 'How do revisions and feedback work?',
    answer: 'Every project includes 2 to 3 structured rounds of revisions at key stages so we can fine-tune the visuals and messaging until everything is ready to publish.',
    category: 'Process'
  },
  {
    id: 'deliverables',
    question: 'What file formats and asset resolutions will I receive?',
    answer: 'You get production-ready files formatted for where you will use them: vector source files (.SVG, .AI, .PDF) for print and branding, crisp web images (.PNG, .JPG, .WebP), and high-resolution video exports (.MP4, .MOV) for social ads.',
    category: 'Deliverables'
  },
  {
    id: 'pricing-payment',
    question: 'How are projects priced and what payment terms do you accept?',
    answer: 'Pricing depends on the project scope, deliverables, and timeline, either as a fixed project fee or monthly retainer. Standard terms are a 50% deposit to get started and 50% upon final approval before final files are sent.',
    category: 'Pricing'
  },
  {
    id: 'hire',
    question: 'How can I get started or discuss a new project with you?',
    answer: 'Click "Hire Me" or fill out the quick brief below to message me directly on WhatsApp (wa.link/d7zv3u). You can also reach out on Instagram (@createwithziggy), X (@createwithziggy), or YouTube (@vexa_animations).',
    category: 'General'
  }
];
