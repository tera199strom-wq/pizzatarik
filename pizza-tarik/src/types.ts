import { LucideIcon, Utensils, Car, Truck, Wifi, Users, Accessibility } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
}

export interface Stat {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  icon: string;
}

export interface ExperienceItem {
  title: string;
  icon: LucideIcon;
  description: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'Makanan Nusantara' | 'Minuman' | 'Dessert' | 'Snack';
  image: string;
}

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  date: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar: string;
}
