const ROUTES = {
  home: '/',
  features: '/features',
  how: '/how-it-works',
  about: '/about-us',
  contact: '/contact-us',
  download: '/download',
  privacy: '/privacy',
  terms: '/terms',
  admin: '/admin',
};
const PAGE_COMPONENTS = {
  home: 'HomePage',
  features: 'FeaturesPage',
  how: 'HowItWorksPage',
  about: 'AboutPage',
  contact: 'ContactPage',
  download: 'DownloadPage',
  privacy: 'PrivacyPage',
  terms: 'TermsPage',
  admin: 'AdminPage',
  notFound: 'NotFoundPage',
};
const PAGE_TITLES = {
  home: 'Smart Motorcycle Riding & Group Ride Platform',
  features: 'Features', how: 'How It Works', about: 'About Us', contact: 'Contact Us',
  download: 'Download the App', privacy: 'Privacy Policy',
  terms: 'Terms & Conditions', admin: 'Admin', notFound: 'Page not found',
};
const BRAND = {
  name: 'CARVAAN',
  logo: '/img/logo-emblem-sm.webp',
  largeLogo: '/img/logo-emblem-160.webp',
  description: 'A motorcycle riding and group-tour platform for riders in Pakistan.',
  email: 'hello.carvaan@gmail.com',
};
const SOCIAL_PROFILES = [
  { id: 'linkedin', label: 'LinkedIn', env: 'SOCIAL_LINKEDIN_URL', url: 'https://www.linkedin.com/company/carvaan-ride' },
  { id: 'facebook', label: 'Facebook', env: 'SOCIAL_FACEBOOK_URL', url: '' },
  { id: 'instagram', label: 'Instagram', env: 'SOCIAL_INSTAGRAM_URL', url: 'https://www.instagram.com/carvaanapp' },
  { id: 'youtube', label: 'YouTube', env: 'SOCIAL_YOUTUBE_URL', url: '' },
  { id: 'x', label: 'X', env: 'SOCIAL_X_URL', url: 'https://x.com/Carvaanapp' },
];
const NAVIGATION = ['home', 'features', 'how', 'about', 'contact'];
const NAV_LABELS = { ...PAGE_TITLES, home: 'Home' };

const GOOGLE_PLAY_URL = 'https://play.google.com/store/search?q=CARVAAN&c=apps';

module.exports = { GOOGLE_PLAY_URL, ROUTES, PAGE_TITLES, PAGE_COMPONENTS, BRAND, SOCIAL_PROFILES, NAVIGATION, NAV_LABELS };
