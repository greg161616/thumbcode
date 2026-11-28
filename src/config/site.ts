export interface SocialLink {
  label: string;
  url: string;
  configured: boolean;
}

export interface SiteConfig {
  brandName: string;
  logoText: string;
  tagline: string;
  footerTagline: string;
  founder: string;
  founderRole: string;
  location: string;
  logos: {
    icon: string;
    favicon: string;
    ogImage: string;
    cover: string;
    profile: string;
  };
  websiteUrl: string;
  contact: {
    email: string;
    emailConfigured: boolean;
    phone: string;
    phoneConfigured: boolean;
    facebookPageUrl: string;
    facebookConfigured: boolean;
    messengerUrl: string;
    messengerConfigured: boolean;
  };
  rebranding: {
    showBanner: boolean;
    previousFacebookPageName: string | null;
    newBrandName: string;
    effectiveDate: string | null;
    rebrandingPostUrl: string | null;
    officialFacebookPageUrl: string | null;
  };
  projectFive: {
    active: boolean;
    campaignName: string;
    totalSlots: number;
    availableSlots: number;
    applicationFormUrl: string | null;
  };
  forms: {
    contactFormUrl: string | null;
  };
  socialLinks: SocialLink[];
}

const env = import.meta.env;

const websiteUrl = (env.VITE_SITE_URL as string | undefined)?.replace(/\/+$/, '') || 'https://thumbcode.pages.dev';
const facebookPageUrl = (env.VITE_FACEBOOK_PAGE_URL as string | undefined) || '';
const messengerUrl = (env.VITE_MESSENGER_URL as string | undefined) || '';
const email = (env.VITE_CONTACT_EMAIL as string | undefined) || '';
const phone = (env.VITE_CONTACT_PHONE as string | undefined) || '';

export const siteConfig: SiteConfig = {
  brandName: 'Thumbcode',
  logoText: 'thumbcode.',
  tagline: 'Digital Solutions at Your Fingertips.',
  footerTagline: 'Designed with purpose. Developed with passion.',
  founder: 'Greg Tomco',
  founderRole: 'Founder & Lead Software Developer',
  location: 'Philippines',
  logos: {
    icon: '/images/logo.png',
    favicon: '/images/logo.png',
    ogImage: '/images/cover.png',
    cover: '/images/cover.png',
    profile: '/images/profile.png',
  },
  websiteUrl,
  contact: {
    email: email || 'CONFIGURE_CONTACT_EMAIL',
    emailConfigured: Boolean(email),
    phone: phone || 'CONFIGURE_CONTACT_NUMBER',
    phoneConfigured: Boolean(phone),
    facebookPageUrl: facebookPageUrl || 'https://www.facebook.com/',
    facebookConfigured: Boolean(facebookPageUrl),
    messengerUrl: messengerUrl || facebookPageUrl || 'https://m.me/',
    messengerConfigured: Boolean(messengerUrl || facebookPageUrl),
  },
  rebranding: {
    showBanner: true,
    // Set these via environment variables or directly here before publishing the rebranding announcement
    previousFacebookPageName: (env.VITE_PREVIOUS_FB_PAGE_NAME as string | undefined) || null,
    newBrandName: 'Thumbcode',
    effectiveDate: (env.VITE_REBRANDING_DATE as string | undefined) || null,
    rebrandingPostUrl: (env.VITE_REBRANDING_POST_URL as string | undefined) || null,
    officialFacebookPageUrl: facebookPageUrl || null,
  },
  projectFive: {
    active: true,
    campaignName: 'PROJECT FIVE',
    totalSlots: 5,
    availableSlots: Number(env.VITE_PROJECT_FIVE_AVAILABLE_SLOTS ?? 5),
    applicationFormUrl: (env.VITE_PROJECT_FIVE_FORM_URL as string | undefined) || null,
  },
  forms: {
    contactFormUrl: (env.VITE_CONTACT_FORM_URL as string | undefined) || null,
  },
  socialLinks: [
    {
      label: 'Facebook',
      url: facebookPageUrl || 'https://www.facebook.com/',
      configured: Boolean(facebookPageUrl),
    },
    {
      label: 'Messenger',
      url: messengerUrl || 'https://m.me/',
      configured: Boolean(messengerUrl),
    },
  ],
};
