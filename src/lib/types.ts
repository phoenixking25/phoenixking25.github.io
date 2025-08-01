export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  github: string;
  linkedin: string;
  description: string;
  tagline: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  duration: string;
  logo?: string;
  achievements: string[];
  technologies: string[];
  current?: boolean;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  github?: string;
  demo?: string;
  image?: string;
  featured?: boolean;
  stats?: {
    value: string;
    label: string;
  }[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  description?: string;
}

export interface Skills {
  [category: string]: string[];
}

export interface SEOData {
  title: string;
  description: string;
  keywords: string;
  author: string;
  url: string;
  image: string;
}