export interface SiteConfig {
  site: SiteInfo;
  theme: Theme;
  nav: Nav;
  hero: Hero;
  trustedBy: TrustedBy;
  services: Service[];
  beforeAfter: BeforeAfterItem[];
  whyChooseUs: FeatureCard[];
  process: ProcessStep[];
  pricing: PricingPlan[];
  testimonials: Testimonial[];
  stats: Stat[];
  team: TeamMember[];
  serviceAreas: ServiceAreas;
  faq: FAQItem[];
  certifications: Certification[];
  blogPosts: BlogPost[];
  footer: Footer;
  chatbot: Chatbot;
  seo: SEO;
}

export interface SiteInfo {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  lang: string;
  themeColor: string;
  logo: string;
  phone: string;
  email: string;
  address: string;
  businessHours: BusinessHours;
  social: Social;
  googleMapsEmbedSrc: string;
}

export interface BusinessHours {
  weekdays: string;
  saturday: string;
  sunday: string;
}

export interface Social {
  facebook: string;
  instagram: string;
  twitter: string;
  youtube: string;
}

export interface Theme {
  primaryColor: string;
  secondaryColor: string;
  mode: string;
}

export interface Nav {
  links: NavLink[];
  cta: { label: string; href: string };
}

export interface NavLink {
  label: string;
  href: string;
}

export interface Hero {
  title: HeroTitlePart[];
  description: string;
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  stats: HeroStat[];
  trustBadges: TrustBadge[];
}

export interface HeroTitlePart {
  text: string;
  type: string;
}

export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
  prefix?: string;
  isDecimal?: boolean;
}

export interface TrustBadge {
  icon: string;
  label: string;
}

export interface TrustedBy {
  label: string;
  clients: string[];
}

export interface Service {
  id: string;
  icon: string;
  name: string;
  description: string;
  startingPrice: string;
  featured: boolean;
}

export interface BeforeAfterItem {
  id: string;
  label: string;
  imageBefore: string;
  imageAfter: string;
  timeSpent: string;
  service: string;
  review: string;
  author: string;
}

export interface FeatureCard {
  icon: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: PricingFeature[];
  duration: string;
  cta: string;
  featured: boolean;
}

export interface PricingFeature {
  text: string;
  included: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  city: string;
  service: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  isDecimal?: boolean;
}

export interface TeamMember {
  name: string;
  position: string;
  photo: string;
  yearsExperience: number;
  bio: string;
}

export interface ServiceAreas {
  center: number[];
  zoom: number;
  cities: string[];
  placeholderZip: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Certification {
  name: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  slug: string;
}

export interface Footer {
  description: string;
  quickLinks: FooterLink[];
  serviceLinks: FooterLink[];
  areaLinks: FooterLink[];
  newsletterPlaceholder: string;
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface Chatbot {
  name: string;
  greeting: string;
  responses: Record<string, string>;
}

export interface SEO {
  title: string;
  description: string;
  keywords: string;
}
