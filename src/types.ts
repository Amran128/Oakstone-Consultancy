export type PageId = 'home' | 'mortgage' | 'consultancy' | 'about' | 'contact' | 'insights';

export interface ServiceItem {
  id: string;
  label: string;
  description: string;
  howWeAddValue: string;
}

export interface Founder {
  name: string;
  title: string;
  email: string;
  linkedIn: string;
  bio: string;
  quote: string;
  photoUrl: string;
}

export interface Article {
  id: string;
  slug: string;
  category: string;
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  content: string[];
  imageUrl: string;
}

export interface EnquiryForm {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  agreeToPrivacy: boolean;
  leadSource: string;
}

export interface BookingSlot {
  time: string;
  date: string;
}
