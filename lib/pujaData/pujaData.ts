// /lib/pujaData/pujaData.ts

export interface PujaItem {
  slug: string;
  category: "havan";
  badge: string;
  bannerImageAlt: string;
  categoryTag: string;
  nameEnglish: string;
  nameHindi: string;
  description: string;
  longDescription: string;
  history: string;
  whyDoThis: string;
  benefits: string[];
  includes: string[];
  duration: string;
  tags?: string[];
  price: string;
  originalPrice?: string;
  participateLink: string;
}

export interface JaapItem {
  slug: string;
  category: "jaap";
  nameEnglish: string;
  nameHindi: string;
  icon: string;
  description: string;
  longDescription: string;
  history: string;
  whyDoThis: string;
  benefits: string[];
  includes: string[];
  duration: string;
  mantraCount: string;
  price: string;
  originalPrice?: string;
  link: string;
}
