export interface NavItem {
  label: string;
  path: string;
}

export interface CurriculumItem {
  id: number;
  grade: number;
  play: string;
  planet: string;
  theme: string;
  description: string;
}

export interface Article {
  id: number;
  title: string;
  date: string;
  category: string;
  snippet: string;
  full_text: string;
}

export interface Subscriber {
  id: number;
  email: string;
  created_at: string;
}

export interface SiteSetting {
  key: string;
  value: string;
}

export enum Page {
  HOME = 'home',
  CURRICULUM = 'curriculum',
  READINGS = 'readings',
  ABOUT = 'about',
  CONTACT = 'contact',
  WONDERS = 'wonders',
  ADMIN = 'admin',
  AUTH = 'auth'
}