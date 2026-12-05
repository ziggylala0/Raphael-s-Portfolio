export type ProjectCategory =
  | 'AI Content & Visuals'
  | 'Graphic Design'
  | 'Brand Identity'
  | 'Video Editing & Motion Design'
  | 'UGC Advertisements'
  | 'Web Design';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  projectKind: 'Client Project' | 'Personal Concept Project';
  imageUrl: string;
  videoUrl?: string;
  externalUrl?: string;
  type: 'image' | 'video';
  description: string;
  overview: string;
  objective: string;
  role: string;
  process: string[];
  tools: string[];
  deliverables: string[];
}

export interface SkillItem {
  title: string;
  description: string;
  iconName:
    | 'sparkles'
    | 'video'
    | 'palette'
    | 'scissors'
    | 'smartphone'
    | 'layers'
    | 'share'
    | 'layout'
    | 'compass'
    | 'megaphone';
}

export interface ToolItem {
  name: string;
  role: string;
  description: string;
  id: 'canva' | 'capcut' | 'chatgpt' | 'heygen' | 'higgsfield' | 'invideo' | 'ai-visuals' | 'digital-platforms';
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
