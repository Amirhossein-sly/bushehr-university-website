export type FooterBadgeIcon =
  | "graduation-cap"
  | "home"
  | "monitor"
  | "clock"
  | "file-text";

export interface FooterBadge {
  id: string;
  label: string;
  icon: FooterBadgeIcon;
  url: string | null;
  isExternal: boolean;
  isActive: boolean;
  order: number;
}

export type FooterContactKind = "address" | "phone" | "email";

export interface FooterContactItem {
  id: string;
  kind: FooterContactKind;
  label: string;
  value: string;
  url: string | null;
  isActive: boolean;
  order: number;
}

export interface FooterContactInfo {
  title: string;
  items: FooterContactItem[];
  mapEmbedUrl: string | null;
  mapUrl: string | null;
  mapTitle: string;
  mapLinkLabel: string;
  mapToggleLabel: string;
  mapHideLabel: string;
}

export interface FooterLink {
  id: string;
  title: string;
  url: string | null;
  isExternal: boolean;
  isActive: boolean;
  order: number;
}

export interface FooterLinkGroup {
  id: string;
  title: string;
  links: FooterLink[];
  isActive: boolean;
  isCollapsibleOnMobile: boolean;
  order: number;
}

export interface FooterNewsletterConfig {
  title: string;
  description: string;
  emailPlaceholder: string;
  submitLabel: string;
  successMessage: string;
  invalidEmailMessage: string;
  errorMessage: string;
  isEnabled: boolean;
}

export type FooterSocialIcon = "facebook" | "pinterest" | "telegram";

export interface FooterSocialLink {
  id: string;
  title: string;
  icon: FooterSocialIcon;
  url: string | null;
  isActive: boolean;
  order: number;
}

export interface FooterVisitStat {
  id: string;
  label: string;
  value: number | null;
  order: number;
}

export interface FooterVisitStats {
  title: string;
  items: FooterVisitStat[];
  isEnabled: boolean;
}

export interface FooterTrustBadge {
  title: string;
  imageUrl: string | null;
  url: string | null;
  isActive: boolean;
}

export interface FooterAffiliation {
  title: string;
  subtitle: string;
  isActive: boolean;
}

export interface FooterData {
  badges: FooterBadge[];
  contact: FooterContactInfo;
  linkGroups: FooterLinkGroup[];
  newsletter: FooterNewsletterConfig;
  socialLinks: FooterSocialLink[];
  visitStats: FooterVisitStats;
  trustBadge: FooterTrustBadge;
  affiliation: FooterAffiliation;
}

export interface FooterNewsletterSubscriptionRequest {
  email: string;
}

export interface FooterNewsletterSubscriptionResponse {
  success: boolean;
  message: string;
}
