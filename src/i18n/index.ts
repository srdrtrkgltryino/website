// Languages, routes and the strings shared by every page (navigation, footer, cookie consent).
// Page-specific text lives next to its markup in src/views/*.

export type Lang = 'en' | 'tr';
export const LANGS: Lang[] = ['en', 'tr'];

export const routes = {
  home: '/',
  ino: '/ino-loyalty',
  features: '/ino-loyalty/features',
  ai: '/ino-loyalty/ai',
  integrations: '/ino-loyalty/integrations',
  deployment: '/ino-loyalty/deployment',
  shopify: '/ino-loyalty/shopify',
  developers: '/ino-loyalty/developers',
  apiReference: 'https://hub.inoloyalty.com/developers/api-reference', // on Ino Hub (English only)
  industries: '/industries',
  guides: '/guides',
  crm: '/services/crm-implementation',
  about: '/about',
  contact: '/contact',
  demo: '/contact#demo',
  support: '/support',
  privacy: '/privacy',
  privacyShopify: '/privacy/ino-loyalty-shopify',
  privacyIkas: '/privacy/ino-loyalty-ikas',
  termsShopify: '/terms/ino-loyalty-shopify',
  dpaShopify: '/dpa/ino-loyalty-shopify',
  aiData: '/privacy/ino-ai',
  incidentResponse: '/security/incident-response',
  cookies: '/cookies',
  terms: '/terms',
  pricing: '/pricing', // hidden: not linked, noindex
} as const;
export type RouteKey = keyof typeof routes;

/** Localised URL for a route ('/tr' prefix for Turkish). */
export const href = (lang: Lang, key: RouteKey) => {
  const p: string = routes[key];
  if (lang === 'en' || p.startsWith('https://')) return p;
  const [path, hash] = p.split('#');
  return (path === '/' ? '/tr' : `/tr${path}`) + (hash ? `#${hash}` : '');
};

/** Localised URL of a sector page (src/data/industries.ts). */
export const industryHref = (lang: Lang, slug: string) => `${href(lang, 'industries')}/${slug}`;

/** Localised URL of a guide (src/data/guides). */
export const guideHref = (lang: Lang, slug: string) => `${href(lang, 'guides')}/${slug}`;

/** Page path without `.html`, `/index` or a trailing slash (build output uses `/index.html` and `/tr.html`). */
export const cleanPath = (pathname: string) => pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/$/, '') || '/';

/** The same page in the other language. */
export const switchPath = (lang: Lang, pathname: string) => {
  if (pathname === '/404') return href(lang === 'en' ? 'tr' : 'en', 'home'); // one file for both languages
  const clean = cleanPath(pathname);
  if (lang === 'tr') return clean.replace(/^\/tr(?=\/|$)/, '') || '/';
  return clean === '/' ? '/tr' : `/tr${clean}`;
};

export const ui = {
  en: {
    skip: 'Skip to content',
    nav: {
      ino: 'Ino Loyalty',
      inoOverview: 'Overview',
      inoOverviewDesc: 'The loyalty platform for retail and e-commerce',
      features: 'Features',
      featuresDesc: 'Points, tiers, campaigns, vouchers and returns',
      ai: 'Ino AI',
      aiDesc: 'Customer groups, campaign drafts and reports',
      integrations: 'Integrations',
      integrationsDesc: 'Connect your systems with a definition file',
      deployment: 'Deployment',
      deploymentDesc: 'Our cloud or your own Azure account',
      guides: 'Guides',
      shopify: 'Shopify app',
      shopifyDesc: 'Ino Loyalty for Shopify, on the Shopify App Store',
      developers: 'For developers',
      developersDesc: 'The loyalty framework: API, webhooks, definition files',
      industries: 'Industries',
      allIndustries: 'All industries',
      services: 'Services',
      crm: 'CRM implementation',
      crmDesc: 'Microsoft Dynamics 365 Sales, Customer Insights, Customer Service',
      company: 'Company',
      about: 'About Tryino',
      contact: 'Contact',
      support: 'Support',
      demo: 'Book a demo',
      menu: 'Menu',
      close: 'Close',
      language: 'Language',
    },
    footer: {
      tagline: 'Loyalty platform for retailers and online shops, and Dynamics 365 CRM projects.',
      product: 'Ino Loyalty',
      services: 'Services',
      company: 'Company',
      legal: 'Legal',
      privacy: 'Privacy policy',
      cookies: 'Cookie policy',
      terms: 'Terms of use',
      cookieSettings: 'Cookie settings',
      rights: 'All rights reserved.',
    },
    consent: {
      title: 'Cookies on tryino.com',
      body: 'We use necessary cookies to run the site. With your permission we also use analytics cookies to understand how the site is used. You can change your choice any time.',
      accept: 'Accept all',
      reject: 'Necessary only',
      settings: 'Choose',
      save: 'Save choices',
      necessary: 'Necessary',
      necessaryDesc: 'Your cookie choice. Always on.',
      analytics: 'Analytics',
      analyticsDesc: 'Google Analytics, to count visits and see which pages help. Off until you allow it.',
      policy: 'Cookie policy',
    },
  },
  tr: {
    skip: 'İçeriğe geç',
    nav: {
      ino: 'Ino Loyalty',
      inoOverview: 'Genel bakış',
      inoOverviewDesc: 'Perakende ve e-ticaret için sadakat platformu',
      features: 'Özellikler',
      featuresDesc: 'Puan, kademe, kampanya, kupon ve iadeler',
      ai: 'Ino AI',
      aiDesc: 'Müşteri grupları, kampanya taslakları, raporlar',
      integrations: 'Entegrasyonlar',
      integrationsDesc: 'Sistemlerinizi tanım dosyasıyla bağlayın',
      deployment: 'Kurulum',
      deploymentDesc: 'Bizim bulutumuzda ya da kendi Azure hesabınızda',
      guides: 'Rehberler',
      shopify: 'Shopify uygulaması',
      shopifyDesc: 'Shopify için Ino Loyalty, Shopify App Store\'da',
      developers: 'Geliştiriciler için',
      developersDesc: 'Sadakat framework\'ü: API, webhook\'lar, tanım dosyaları',
      industries: 'Sektörler',
      allIndustries: 'Bütün sektörler',
      services: 'Hizmetler',
      crm: 'CRM implementasyonu',
      crmDesc: 'Microsoft Dynamics 365 Sales, Customer Insights, Customer Service',
      company: 'Şirket',
      about: 'Tryino hakkında',
      contact: 'İletişim',
      support: 'Destek',
      demo: 'Demo planlayın',
      menu: 'Menü',
      close: 'Kapat',
      language: 'Dil',
    },
    footer: {
      tagline: 'Perakende ve e-ticaret için sadakat platformu, Dynamics 365 CRM projeleri.',
      product: 'Ino Loyalty',
      services: 'Hizmetler',
      company: 'Şirket',
      legal: 'Yasal',
      privacy: 'Gizlilik politikası',
      cookies: 'Çerez politikası',
      terms: 'Kullanım koşulları',
      cookieSettings: 'Çerez ayarları',
      rights: 'Tüm hakları saklıdır.',
    },
    consent: {
      title: 'tryino.com\'da çerezler',
      body: 'Sitenin çalışması için zorunlu çerezler kullanıyoruz. İzin verirseniz, sitenin nasıl kullanıldığını anlamak için analiz çerezleri de kullanırız. Tercihinizi istediğiniz zaman değiştirebilirsiniz.',
      accept: 'Tümünü kabul et',
      reject: 'Yalnız zorunlu',
      settings: 'Seç',
      save: 'Seçimi kaydet',
      necessary: 'Zorunlu',
      necessaryDesc: 'Çerez tercihiniz. Her zaman açık.',
      analytics: 'Analiz',
      analyticsDesc: 'Google Analytics; ziyaretleri saymak ve hangi sayfaların işe yaradığını görmek için. Siz izin verene kadar kapalı.',
      policy: 'Çerez politikası',
    },
  },
} as const;

export const t = (lang: Lang) => ui[lang];
