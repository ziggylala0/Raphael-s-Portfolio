export interface Project {
  id: string;
  title: string;
  category: 'AI Art' | 'Branding' | 'Graphic Design' | 'Motion Design' | string;
  imageUrl: string;
  videoUrl?: string;
  externalUrl?: string;
  type: 'image' | 'video';
  description: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: 'General' | 'Process' | 'Deliverables' | 'Pricing';
}
