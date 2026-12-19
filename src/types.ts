export type ImageAsset = {
  src: string;
  alt: string;
  imagePrompt: string;
};

export type HeroTransitionType =
  | 'soft-fade'
  | 'zoom-dissolve'
  | 'blur-dissolve'
  | 'diagonal-wipe'
  | 'circular-reveal'
  | 'slide-mask'
  | 'ripple-dissolve';

export interface HeroSlide extends ImageAsset {
  id: string;
  transition: HeroTransitionType;
  label: string;
}

export interface StatItem {
  id: string;
  label: string;
  value: number;
  suffix: string;
}

export interface PerkItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'message' | 'mapPin' | 'palette' | 'clock';
}

export interface ReviewItem {
  author: string;
  meta: string;
  rating: number;
  text: string;
}

export type WorkCategory = 'Wedding' | 'Birthday' | 'Others';

export interface ProjectItem extends ImageAsset {
  id: string;
  title: string;
  category: WorkCategory;
  location: string;
  description: string;
}

export interface ServiceItem extends ImageAsset {
  id: string;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  priceUnit?: string;
  included: string[];
}

export interface FirebasePlaceholderConfig {
  apiKey: string;
  authDomain: string;
  projectId: string;
  storageBucket: string;
  messagingSenderId: string;
  appId: string;
  firestoreDatabaseId?: string;
}

export interface AdminAccountRecord {
  username: string;
  passwordHash: string;
  createdAt: string;
}

export interface BookingFormValues {
  name: string;
  phone: string;
  eventType: string;
  eventPlace: string;
  date: string;
  selectedServiceIds: string[];
}
