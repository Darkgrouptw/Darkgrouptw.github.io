export interface SkillTier {
  expert: string[];
  goodAt: string[];
  ok: string[];
}

export interface ProfileLink {
  label: string;
  url: string;
  type: 'cv' | 'linkedin' | 'facebook' | string;
  disabled?: boolean;
}

export interface ProfileData {
  name: string;
  greeting: string;
  role: string;
  keywords: string;
  subtitle: string;
  skills: SkillTier;
  links: ProfileLink[];
}

export interface TimelineBullet {
  text: string;
  linkText?: string;
  linkUrl?: string;
}

export interface TimelineGroup {
  label: string;
  bullets: TimelineBullet[];
}

export interface ProjectRef {
  categoryId: string;
  projectId: string;
  label: string;
}

export interface TimelineProduct {
  name: string;
  url?: string;
}

export type TimelineProductEntry = string | TimelineProduct;

export interface TimelineItem {
  period: string;
  title: string;
  organization: string;
  organizationUrl: string;
  location: string;
  products?: TimelineProductEntry[];
  description?: string;
  highlights?: TimelineBullet[];
  groups?: TimelineGroup[];
  projectRef?: ProjectRef;
}

export interface TimelineColumn {
  sectionTitle: string;
  items: TimelineItem[];
}

export interface ExperienceSection {
  id: string;
  tabTitle: string;
  columns: TimelineColumn[];
}

export interface DocumentLink {
  url?: string;
  disabled?: boolean;
  note?: string;
}

export type DocumentEntry = string | DocumentLink;

export interface PortfolioProject {
  id: string;
  title: string;
  images: string[];
  description: string;
  moreDetails: string[];
  hashTags: string[];
  videoLinks: string[];
  code: string;
  demo: string;
  documents: Record<string, DocumentEntry>;
}

export interface PortfolioCategory {
  id: string;
  title: string;
  projects: PortfolioProject[];
}
