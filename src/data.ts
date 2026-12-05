import { Project, ProjectCategory, SkillItem, ToolItem, NavItem, FAQItem } from './types';

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export const projectCategories: readonly ('All' | ProjectCategory)[] = [
  'All',
  'AI Content & Visuals',
  'Graphic Design',
  'Brand Identity',
  'Video Editing & Motion Design',
  'UGC Advertisements',
  'Web Design',
] as const;

export const skills: SkillItem[] = [
  {
    title: 'AI Content Creation',
    description: 'Developing AI-assisted visuals, campaign concepts, and digital media tailored to brand briefs and online audiences.',
    iconName: 'sparkles',
  },
  {
    title: 'AI Video Production',
    description: 'Producing presenter-led and generative video assets using modern AI video tools to support quick campaign turnarounds.',
    iconName: 'video',
  },
  {
    title: 'Graphic Design',
    description: 'Designing flyers, campaign posters, social media graphics, and promotional visuals with clear visual hierarchy.',
    iconName: 'palette',
  },
  {
    title: 'Video Editing',
    description: 'Editing and pacing short-form videos, reels, captions, and audio-synced cuts ready for digital marketing channels.',
    iconName: 'scissors',
  },
  {
    title: 'UGC Video Advertisements',
    description: 'Creating relatable, product-focused UGC-style promotional videos structured to hold viewer attention and communicate value.',
    iconName: 'smartphone',
  },
  {
    title: 'Brand Identity Design',
    description: 'Building cohesive brand visuals, color direction, typography pairing, and consistent assets for businesses and creators.',
    iconName: 'layers',
  },
  {
    title: 'Social Media Content Creation',
    description: 'Planning and producing platform-ready graphics, reels, and announcements adapted to audience tone and channel formats.',
    iconName: 'share',
  },
  {
    title: 'Web Design',
    description: 'Structuring clean, responsive website layouts and landing pages focused on clarity, usability, and direct inquiry paths.',
    iconName: 'layout',
  },
  {
    title: 'Creative Direction',
    description: 'Translating project briefs into unified visual concepts, moodboards, and storytelling across static and video formats.',
    iconName: 'compass',
  },
  {
    title: 'Digital Marketing',
    description: 'Aligning visual assets with campaign messaging, promotional goals, and audience communication across digital platforms.',
    iconName: 'megaphone',
  },
];

export const tools: ToolItem[] = [
  {
    id: 'canva',
    name: 'Canva',
    role: 'Graphic & Brand Design',
    description: 'Used to design campaign posters, flyers, social media graphics, and consistent brand visual templates.',
  },
  {
    id: 'capcut',
    name: 'CapCut',
    role: 'Video Editing & Reels',
    description: 'Used for cutting short-form promotional videos, pacing transitions, syncing audio, and adding clean captions.',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    role: 'Ideation & Copy Structuring',
    description: 'Used for creative research, campaign angle exploration, script structuring, and content planning.',
  },
  {
    id: 'heygen',
    name: 'HeyGen',
    role: 'AI Presenter Video',
    description: 'Used in AI-assisted video workflows to produce clear spokesperson and digital explainer content.',
  },
  {
    id: 'higgsfield',
    name: 'Higgsfield',
    role: 'AI Motion & Visuals',
    description: 'Used to explore stylized AI motion sequences and dynamic visual concepts for digital campaigns.',
  },
  {
    id: 'invideo',
    name: 'InVideo',
    role: 'AI Video Assembly',
    description: 'Used to draft, assemble, and iterate on promotional video concepts and marketing clips.',
  },
  {
    id: 'ai-visuals',
    name: 'AI Image Workflows',
    role: 'Visual Concept Exploration',
    description: 'Used alongside manual retouching and layout design to explore custom campaign imagery and art direction.',
  },
  {
    id: 'digital-platforms',
    name: 'Social & Web Tools',
    role: 'Publishing & Handoff',
    description: 'Used to format, organize, and deliver final creative assets optimized for web and social platforms.',
  },
];

export const projects: Project[] = [
  {
    id: '1',
    title: 'Perp Brand Visual',
    category: 'Brand Identity',
    projectKind: 'Client Project',
    type: 'image',
    imageUrl: 'https://i.ibb.co/tM2zZTR5/perp-image.jpg',
    description: 'Brand visual and promotional identity asset created for Nails By Perp to establish a recognizable presence.',
    overview: 'A brand-focused promotional visual developed for Nails By Perp to present the brand consistently across social channels and customer touchpoints.',
    objective: 'Establish a clean, recognizable visual presentation that communicates professionalism and builds trust with prospective nail care clients.',
    role: 'Brand & Graphic Designer responsible for visual composition, typography balance, and brand color alignment.',
    process: [
      'Reviewed the brand personality and target audience preferences.',
      'Structured visual hierarchy to highlight the brand identity clearly.',
      'Refined spacing, contrast, and framing for mobile and social viewing.',
    ],
    tools: ['Canva'],
    deliverables: ['Brand Promotional Graphic', 'Social-Ready Image Exports'],
  },
  {
    id: '2',
    title: 'Brand Campaign Poster',
    category: 'Graphic Design',
    projectKind: 'Personal Concept Project',
    type: 'image',
    imageUrl: 'https://i.ibb.co/d4rkR4fc/Whats-App-Image-2026-09-17-at-9-33-34-AM.jpg',
    description: 'Campaign poster and social media design structured for fast readability and clear promotional messaging.',
    overview: 'A promotional campaign poster concept designed to communicate key brand messaging quickly on crowded social media feeds.',
    objective: 'Balance headline visibility, product/brand focus, and layout breathing room so viewers grasp the core message within seconds.',
    role: 'Graphic Designer handling layout structure, typographic hierarchy, and visual styling.',
    process: [
      'Defined the core visual focal point and headline hierarchy.',
      'Tested layout balance across portrait social dimensions.',
      'Prepared clean, high-resolution export assets for digital sharing.',
    ],
    tools: ['Canva'],
    deliverables: ['Campaign Poster Layout', 'Digital Social Graphic'],
  },
  {
    id: '3',
    title: 'Concept Art Direction',
    category: 'AI Content & Visuals',
    projectKind: 'Personal Concept Project',
    type: 'image',
    imageUrl: 'https://i.ibb.co/0jwT6hhg/Whats-App-Image-2026-09-17-at-9-33-35-AM.jpg',
    description: 'AI-assisted visual exploration combining generative concepts with deliberate framing and art direction.',
    overview: 'A personal concept project exploring how AI-assisted visual generation can be guided through structured art direction for brand storytelling.',
    objective: 'Produce an expressive, cohesive visual asset that feels intentional rather than generic, suitable for editorial or campaign use.',
    role: 'AI Content Creator & Art Director overseeing prompt direction, visual selection, and final composition.',
    process: [
      'Developed the visual mood, subject framing, and lighting direction.',
      'Iterated through generative visual drafts using structured creative direction.',
      'Selected and polished the final composition for portfolio presentation.',
    ],
    tools: ['ChatGPT', 'AI Image Workflows', 'Canva'],
    deliverables: ['Art-Directed Campaign Visual', 'High-Resolution Concept Asset'],
  },
  {
    id: '4',
    title: 'Web Interface Layout',
    category: 'Web Design',
    projectKind: 'Personal Concept Project',
    type: 'image',
    imageUrl: 'https://i.ibb.co/pjw7VP6H/Whats-App-Image-2026-09-17-at-9-33-54-AM.jpg',
    description: 'Website layout and interface concept organized for clear navigation, scannability, and user engagement.',
    overview: 'A conceptual web interface design exploring clean grid alignment, clear call-to-action placement, and modern visual hierarchy.',
    objective: 'Design a digital layout that guides visitors intuitively from introduction to action without visual clutter.',
    role: 'Web & UI Designer responsible for layout structure, typography pairing, and section flow.',
    process: [
      'Mapped out key user sections and call-to-action flow.',
      'Designed clean visual spacing and contrast across sections.',
      'Refined interface details for clarity and modern presentation.',
    ],
    tools: ['Canva', 'ChatGPT'],
    deliverables: ['Website Interface Concept', 'Section Layout System'],
  },
  {
    id: '5',
    title: 'Nails By Perp',
    category: 'UGC Advertisements',
    projectKind: 'Client Project',
    type: 'video',
    imageUrl: '/videos/nails-by-perp-thumb.jpg',
    videoUrl: '/videos/nails-by-perp.mp4',
    description: 'Promotional UGC-style video advertisement created for Nails By Perp to showcase services and attract bookings.',
    overview: 'A short-form UGC-style promotional video created for Nails By Perp, pairing authentic studio presence with clear service messaging and on-screen captions.',
    objective: 'Introduce the brand directly to prospective local clients on social platforms and encourage direct booking inquiries.',
    role: 'Video Editor & Content Creator managing pacing, caption readability, hook structure, and final video assembly.',
    process: [
      'Structured the opening hook to connect immediately with viewers looking for nail care services.',
      'Edited footage with crisp pacing, clean cuts, and readable subtitle overlays.',
      'Optimized vertical framing and audio levels for mobile social viewing.',
    ],
    tools: ['CapCut', 'Canva'],
    deliverables: ['Vertical UGC Promotional Video (.MP4)', 'Custom Video Thumbnail'],
  },
  {
    id: '6',
    title: 'Airbnb Ads',
    category: 'Video Editing & Motion Design',
    projectKind: 'Personal Concept Project',
    type: 'video',
    imageUrl: '/videos/airbnb-ads-thumb.jpg',
    videoUrl: '/videos/airbnb-ads.mp4',
    description: 'Promotional video ad concept for short-stay accommodation, edited to showcase interior ambiance and comfort.',
    overview: 'A spec promotional video concept for accommodation marketing, highlighting interior spaces through smooth pacing and clean visual presentation.',
    objective: 'Present the living space in an inviting, high-clarity short-form format suited for travel and hospitality social ads.',
    role: 'Video Editor & AI Content Creator handling visual selection, sequence pacing, and promotional edit structure.',
    process: [
      'Selected key interior angles showcasing warmth, lighting, and dining comfort.',
      'Edited shots into a cohesive, fast-paced promotional flow.',
      'Exported vertical mobile-first video ready for paid or organic social feeds.',
    ],
    tools: ['CapCut', 'InVideo', 'Higgsfield'],
    deliverables: ['Short-Form Accommodation Ad (.MP4)', 'Video Preview Thumbnail'],
  },
  {
    id: '7',
    title: 'Deaccrue Homes',
    category: 'Web Design',
    projectKind: 'Client Project',
    type: 'image',
    imageUrl: '',
    externalUrl: 'https://deaccrue-homes.blissshanie.chatgpt.site',
    description: 'Brand visuals and live real estate web showcase built for Deaccrue Homes to present accommodations and inquiries.',
    overview: 'A live web showcase and brand-aligned digital presence created for Deaccrue Homes to present properties and accommodation offerings online.',
    objective: 'Provide prospective clients and guests with a clear, accessible website to explore available spaces and reach the team directly.',
    role: 'Web & Brand Visual Creator coordinating site presentation, visual direction, and accommodation promotional content.',
    process: [
      'Organized property information and brand visuals around easy visitor browsing.',
      'Structured key sections to highlight listings and direct contact options.',
      'Published and verified live site access for desktop and mobile visitors.',
    ],
    tools: ['Canva', 'ChatGPT', 'Social & Web Tools'],
    deliverables: ['Live Showcase Website', 'Brand & Accommodation Promotional Content'],
  },
];

export const experienceList = [
  {
    role: 'Freelance Creative & Digital Content Creator',
    organization: 'Independent Projects & Client Work',
    period: '2025 – Present',
    responsibilities: [
      'Creating AI-assisted promotional videos and digital content.',
      'Designing graphics, flyers and brand identity materials.',
      'Producing UGC-style advertisements and product promotional content.',
      'Editing videos for digital marketing and social media.',
      'Developing creative concepts and visual storytelling.',
      'Supporting digital content and communication for online communities.',
    ],
  },
];

export const educationInfo = {
  degree: 'Bachelor of Science (B.Sc.) in Biology',
  institution: 'Rev. Fr. Moses Orshio Adasu University, Makurdi, Benue State, Nigeria',
  graduationYear: '2026',
};

export const contactInfo = {
  email: 'adamuraphael40@gmail.com',
  phoneDisplay: '+234 811 356 4072',
  phoneHref: 'tel:+2348113564072',
  whatsappHref: 'https://wa.me/2348113564072',
  portfolioUrl: 'https://raphaeladamusportfolio.netlify.app',
  location: 'Abuja, Nigeria',
  cvUrl: '/assets/aistudio/Adamu_Raphael_Terdoo_Professional_CV_fd29bf84.pdf',
};

export const socialLinks = [
  { name: 'X', href: 'https://x.com/createwithziggy' },
  { name: 'Instagram', href: 'https://www.instagram.com/createwithziggy?stkn=MTJxanh6aTV0NHU2Yg==' },
  { name: 'YouTube', href: 'https://youtube.com/@vexa_animations?si=vX5UhCu-NHk4eOVT' },
  { name: 'TikTok', href: 'https://www.tiktok.com/@createwithziggy' },
];

export const faqItems: FAQItem[] = [
  {
    id: 'remote-availability',
    question: 'What roles and remote opportunities are you open to?',
    answer: 'I am available immediately for international remote opportunities, both full-time and part-time, as well as project-based collaborations as an AI Content Creator, Digital Creative Specialist, Graphic Designer, or Short-Form Video Editor.',
    category: 'General',
  },
  {
    id: 'services',
    question: 'What creative and digital capabilities do you bring to a team?',
    answer: 'I combine AI-powered content creation (HeyGen, Higgsfield, InVideo, ChatGPT) with hands-on graphic design (Canva), video editing (CapCut), UGC-style video ads, brand identity design, web design, and digital marketing support.',
    category: 'General',
  },
  {
    id: 'workflow',
    question: 'How do you work from a project brief to final delivery?',
    answer: 'I start by aligning on the brief, target audience, and platform goals. From there, I develop visual concepts or initial video cuts, incorporate team feedback through structured revisions, and organize final assets cleanly for immediate publishing.',
    category: 'Process',
  },
  {
    id: 'deliverables',
    question: 'What formats and file types do you deliver?',
    answer: 'Depending on the project, I deliver print and web graphics (.PNG, .JPG, .PDF), editable design layouts, and platform-ready short-form video exports (.MP4, .MOV) formatted for social feeds and digital campaigns.',
    category: 'Deliverables',
  },
  {
    id: 'collaboration',
    question: 'How do you collaborate with international remote teams?',
    answer: 'I communicate clearly in English, adapt quickly to brand guidelines and team workflows, and stay responsive via email, WhatsApp (+234 811 356 4072), or your team’s project management tools.',
    category: 'Process',
  },
];
