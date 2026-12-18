export interface Project {
  id: string;
  name: string;
  description: string;
  problem: string;
  tech: string[];
  image: string | null;
  repo: string;
  demo: string | null;
}

export interface StackItem {
  name: string;
  icon: string;
}

export interface StackCategory {
  title: string;
  items: StackItem[];
}

export interface PersonalInfo {
  name: string;
  title: string;
  education: string;
  bio: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  invitation: string;
}

export interface FooterInfo {
  name: string;
  year: number;
}