export type ModalFlowType =
  | 'signup-creator'
  | 'signup-brand'
  | 'login-creator'
  | 'login-brand'
  | 'book-demo'
  | 'contact';

export const MP_ASSETS = {
  // Hero & Nav Icons
  arrowDownButton: '/mp/ba02683c66f6.avif',
  rotateStarburstSvg: '/mp/19de5203dcbd.svg',
  creatorBtnIcon: '/mp/19a8d456ae57.svg',
  brandBtnIcon: '/mp/81087b209a63.svg',
  navAgencyIcon: '/mp/169d6239dd34.svg',
  navSelfServiceIcon: '/mp/ec489e06b4cd.svg',
  loginBriefcaseIcon: '/mp/e26dd3cf81e3.avif',
  loginCameraIcon: '/mp/437ed51f11e6.avif',

  // Product Floating Collage + Sticky Hand Phone
  handPhone: '/mp/55b017c03592.avif',
  productVideoPoster: '/mp/07613af545e2.jpg',
  productVideoMp4: '/mp/62998bfd4c8c.mp4',
  prodPhoto1: '/mp/de62d063e6b5.avif',
  prodBrandXlash: '/mp/076640a682c5.avif',
  prodBrandDyson: '/mp/1e095f246e6b.avif',
  prodPhoto2: '/mp/2594571cec07.avif',
  prodBrandAdidas: '/mp/b2e13c43627b.avif',
  prodBrandAsos: '/mp/982431f77b77.avif',
  prodPhoto3: '/mp/c7a977888ca3.avif',
  prodBrandNordicNest: '/mp/844afd4db18d.avif',
  prodBrandLyko: '/mp/e273641bf105.avif',
  prodPhoto4: '/mp/a7085b502266.avif',
  prodBrandNike: '/mp/cc3e9844f2cf.avif',

  // About Cards
  aboutBrandsImg: '/mp/e5874744d1b0.avif',
  aboutBrandsBg: '/mp/5696661d4571.avif',
  aboutCreatorsImg: '/mp/bb38bce598d5.avif',
  aboutCreatorsBg: '/mp/7b6e4206c97a.avif',

  // Collaboration Phone & Screens
  phoneFrame: '/mp/ba670a1103e2.avif',
  userStory1: '/mp/dad641bc1d41.avif',
  userStory2: '/mp/001ab408d89e.avif',
  userStory3: '/mp/6ca7252a0199.avif',
  leftArrow: '/mp/9c0478494819.png',
  rightArrow: '/mp/65be9679aa53.png',

  // Reviews / Creator Stories UI
  playBtnContainer: '/mp/6a7220296742.svg',

  // Meet Section Wave SVG
  meetWaveSvg: '/mp/c7cd538bf6a7.svg',

  // Chat Section
  chatCorner1: '/mp/ff232fa1895d.avif',
  chatPhoto1: '/mp/b77d92edd77c.avif',
  chatPhoto2: '/mp/fcc42913b094.avif',
  chatBubble2: '/mp/68367f928e53.svg',
  chatPhoto3: '/mp/78e48e1fa540.avif',
  chatBubble3: '/mp/0ab2c49a4f04.avif',
  chatCorner4: '/mp/5a09ac2bc818.avif',
  chatBubble4: '/mp/1d8818e797a5.avif',
  chatPhoto4: '/mp/913e1cba74a3.avif',
  chatVideoPoster: '/mp/1281ff65cb6d.jpg',
  chatVideoMp4: '/mp/bc59f51e5bfc.mp4',

  // Calculator Visuals
  calcFloat1: '/mp/8a51d1ed3fdf.avif',
  calcFloat2: '/mp/d3a7a1c7d962.avif',
  calcHandle: '/mp/e8893103a80b.avif',

  // FAQ Vectors
  faqCorner1: '/mp/30d962be9d08.avif',
  faqCorner2: '/mp/30503e2464cd.avif',

  // CTA + Lottie + Awards
  ctaCameraIcon: '/mp/4b5e02a0e7cf.avif',
  ctaLottieJson: '/mp/500434d9dd19.json',
  awardEaaSvg: '/mp/16f3cc785697.svg',
  awardPmdPng: '/mp/ad8f4a301910.png',
  awardCasdorPng: '/mp/6616a28eb089.png',
} as const;

export const COLLAB_STEPS = [
  {
    id: 0,
    num: '01',
    shortLabel: 'Pick a campaign',
    title: 'Discover Brand Collaborations',
    description:
      'Select a product to promote from the available brands, then generate your unique link to track clicks',
    phoneScreen: MP_ASSETS.userStory1,
    phoneAlt:
      'Mobile app screen displaying link creation with New Balance brand details and click rates on Instagram, TikTok, and link at varying prices.',
  },
  {
    id: 1,
    num: '02',
    shortLabel: 'Add Link',
    title: 'Create and share your trackable link',
    description:
      'Take any product link, convert it to a trackable link and share it in your socials',
    phoneScreen: MP_ASSETS.userStory2,
    phoneAlt:
      'Mobile app screen displaying link creation with brand details and trackable social links.',
  },
  {
    id: 2,
    num: '03',
    shortLabel: 'Earn',
    title: 'Earn with Every Click',
    description:
      'Track your performance instantly with your dashboard. View clicks and commissions all in one place',
    phoneScreen: MP_ASSETS.userStory3,
    phoneAlt:
      'Graph showing clicks versus price per click with a highlighted point at 8k clicks and 800 €.',
  },
];

export const CREATOR_COMMUNITY_STORIES = [
  {
    handle: '@serenaworldwide',
    videoMp4: '/mp/b0485f7c237c.mp4',
    poster: '/mp/635016cf7104.jpg',
    brandLogo: '/mp/1bc23e6c29cb.png',
    brandAlt: 'PrettyLittleThing brand logo.',
    isSmallBrand: false,
  },
  {
    handle: '@chloephillips_sw',
    videoMp4: '/mp/5ef35f121d6e.mp4',
    poster: '/mp/f1342b7ac63d.jpg',
    brandLogo: '/mp/b6c58d0b61f9.avif',
    brandAlt: 'Creator featured brand logo.',
    isSmallBrand: false,
  },
  {
    handle: '@milenasanchezx',
    videoMp4: '/mp/0c0f6ccc7be7.mp4',
    poster: '/mp/9547089bc244.jpg',
    brandLogo: '/mp/e395b9eece44.png',
    brandAlt: 'Creator brand partner logo.',
    isSmallBrand: false,
  },
  {
    handle: '@dideevers',
    videoMp4: '/mp/4ea4ad7893a8.mp4',
    poster: '/mp/cea537476e39.jpg',
    brandLogo: '/mp/776c6d4c45a5.png',
    brandAlt: 'Creator brand partner logo.',
    isSmallBrand: false,
  },
  {
    handle: '@annakeller',
    videoMp4: '/mp/74dd9d4e5044.mp4',
    poster: '/mp/853f1e10e4e9.jpg',
    brandLogo: '/mp/747e698e20de.svg',
    brandAlt: 'Beauty Pie',
    isSmallBrand: true,
  },
];

export const LOCAL_PARTNERS = [
  {
    city: 'Dublin',
    name: 'Aimee',
    cta: 'Questions? Send us a DM',
    image: '/mp/e555374bcdbe.png',
    flag: '/mp/001009b3da71.png',
    instagram: 'https://www.instagram.com/metapicuk/',
  },
  {
    city: 'France',
    name: 'Manel (France)',
    cta: 'Des questions ? Envoie-nous un DM',
    image: '/mp/33b7db826803.avif',
    flag: '/mp/495048f56478.avif',
    instagram: 'https://www.instagram.com/metapic_fr/',
  },
  {
    city: 'Rotterdam',
    name: 'Naomi',
    cta: 'Vragen? Stuur ons een DM',
    image: '/mp/959cce24da30.avif',
    flag: '/mp/3a91c4920158.avif',
    instagram: 'https://www.instagram.com/metapic_nl/',
  },
  {
    city: 'Warsaw',
    name: 'Roksana',
    cta: 'Masz pytania? Napisz do nas DM',
    image: '/mp/b686223b7c0c.avif',
    flag: '/mp/b7386e38df3c.avif',
    instagram: 'http://instagram.com/metapic_pl/',
  },
  {
    city: 'Madrid',
    name: 'Jaike',
    cta: '¿Tienes preguntas? Mándanos un DM',
    image: '/mp/810c31aeea09.avif',
    flag: '/mp/6721fb593db2.avif',
    instagram: 'https://www.instagram.com/metapic_es/',
  },
  {
    city: 'Stockholm',
    name: 'Filippa',
    cta: 'Frågor? Skicka oss ett DM',
    image: '/mp/2f8bc5d60377.avif',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/metapic/',
  },
  {
    city: 'Paris',
    name: 'Manel',
    cta: 'Des questions ? Envoie-nous un DM',
    image: '/mp/05ea3a9e3a61.avif',
    flag: '/mp/32b2dad07be4.avif',
    instagram: 'https://www.instagram.com/metapic_fr/',
  },
  {
    city: 'London',
    name: 'Beatrice',
    cta: 'Questions? Send us a DM',
    image: '/mp/7d3817e6c011.png',
    flag: '/mp/7618084c200a.avif',
    instagram: 'https://www.instagram.com/metapicuk/',
  },
  {
    city: 'Milan',
    name: 'Matilde',
    cta: 'Hai domande? Mandaci una DM',
    image: '/mp/b5cce4f87c59.jpeg',
    flag: '/mp/5f2f04fab200.avif',
    instagram: 'https://www.instagram.com/metapic_it/',
  },
  {
    city: 'Berlin',
    name: 'Leo',
    cta: 'Fragen? Schick uns eine DM',
    image: '/mp/d4a322e3f3de.avif',
    flag: '/mp/58a2576227dc.avif',
    instagram: 'https://www.instagram.com/metapic_de/',
  },
];

export const WHY_CREATORS_TABS = [
  {
    id: 'Tab 1',
    indexClass: '_1',
    title: 'Europe’s Largest Brand Selection',
    subtitle:
      'Discover top fashion, lifestyle, beauty, electronics, home & living brands, all in one place',
    paneImg: '/mp/4170ac2e5b43.avif',
    paneAlt:
      'Grid of brand logos including Puma, Mango, Nike, Foot Locker, New Balance, Nordic Nest, & Other Stories, Adidas, and Charlotte Tilbury on a website interface.',
    mobileImg: '/mp/224babe83b3a.avif',
  },
  {
    id: 'Tab 2',
    indexClass: '_2',
    title: 'Performance-Based Payouts and Product Gifting',
    subtitle: 'The better you perform, the higher your commission gets. Guaranteed',
    paneImg: '/mp/dd38f96c6947.avif',
    paneAlt: 'Performance-Based Payouts and Product Gifting dashboard on SportIN Sweden',
    mobileImg: '/mp/98f183a05e73.avif',
  },
  {
    id: 'Tab 3',
    indexClass: '_3',
    title: '1:1 Campaign Support',
    subtitle: "You're never alone – a dedicated expert supports you throughout every campaign",
    paneImg: '/mp/83dcbcb85687.avif',
    paneAlt: '1:1 Campaign Support with dedicated creator expert on SportIN Sweden',
    mobileImg: '/mp/f926728f3446.avif',
  },
  {
    id: 'Tab 4',
    indexClass: '_4',
    title: 'All Major Social Platforms',
    subtitle: 'Earn with Instagram, TikTok, YouTube, Snapchat & more – wherever you create',
    paneImg: '/mp/4b3eb6633285.avif',
    paneAlt: 'All major social platforms supported on SportIN Sweden',
    mobileImg: '/mp/33ebab4dd25c.avif',
  },
  {
    id: 'Tab 5',
    indexClass: '_5',
    title: 'Smart Link-in-Bio',
    subtitle:
      'Boost clicks & track performance with your free creator landing page with zezam.io',
    paneImg: '/mp/9c3fc5a0a4e6.avif',
    paneAlt: 'Smart Link-in-Bio powered by zezam.io on SportIN Sweden',
    mobileImg: '/mp/15c5f1250e8a.avif',
  },
];

export type CurrencyCode = 'EUR' | 'GBP' | 'USD' | 'SEK' | 'PLN';

export const CURRENCY_CONFIG: Record<
  CurrencyCode,
  {
    code: CurrencyCode;
    symbol: string;
    symbolPosition: 'prefix' | 'suffix';
    flagImg: string;
    flagAlt: string;
    minClicks: number;
    maxClicks: number;
    stepClicks: number;
    defaultClicks: number;
    minPrice: number;
    maxPrice: number;
    stepPrice: number;
    defaultPrice: number;
    minPosts: number;
    maxPosts: number;
    stepPosts: number;
    defaultPosts: number;
  }
> = {
  EUR: {
    code: 'EUR',
    symbol: '€\u00A0',
    symbolPosition: 'prefix',
    flagImg: '/mp/103c37d9831f.avif',
    flagAlt: 'Circular blue badge with twelve yellow stars arranged in a circle, resembling the European Union flag.',
    minClicks: 100,
    maxClicks: 5000,
    stepClicks: 100,
    defaultClicks: 2000,
    minPrice: 0.01,
    maxPrice: 0.25,
    stepPrice: 0.01,
    defaultPrice: 0.1,
    minPosts: 0,
    maxPosts: 100,
    stepPosts: 1,
    defaultPosts: 16,
  },
  GBP: {
    code: 'GBP',
    symbol: '£\u00A0',
    symbolPosition: 'prefix',
    flagImg: '/mp/d50a8c0b7fb1.avif',
    flagAlt: 'Circular emblem featuring the United Kingdom flag with a decorative border.',
    minClicks: 0,
    maxClicks: 5000,
    stepClicks: 100,
    defaultClicks: 2000,
    minPrice: 0,
    maxPrice: 0.2,
    stepPrice: 0.01,
    defaultPrice: 0.1,
    minPosts: 0,
    maxPosts: 100,
    stepPosts: 1,
    defaultPosts: 16,
  },
  USD: {
    code: 'USD',
    symbol: '$\u00A0',
    symbolPosition: 'prefix',
    flagImg: '/mp/83f5a2f8c5cf.avif',
    flagAlt: 'Round icon of the United States flag with a stitched border.',
    minClicks: 0,
    maxClicks: 5000,
    stepClicks: 100,
    defaultClicks: 2000,
    minPrice: 0,
    maxPrice: 0.3,
    stepPrice: 0.01,
    defaultPrice: 0.15,
    minPosts: 0,
    maxPosts: 100,
    stepPosts: 1,
    defaultPosts: 16,
  },
  SEK: {
    code: 'SEK',
    symbol: '\u00A0kr',
    symbolPosition: 'suffix',
    flagImg: '/mp/6be7ee2161aa.avif',
    flagAlt: 'Swedish flag circular badge',
    minClicks: 0,
    maxClicks: 5000,
    stepClicks: 100,
    defaultClicks: 2000,
    minPrice: 0,
    maxPrice: 3,
    stepPrice: 0.1,
    defaultPrice: 1.5,
    minPosts: 0,
    maxPosts: 100,
    stepPosts: 1,
    defaultPosts: 16,
  },
  PLN: {
    code: 'PLN',
    symbol: '\u00A0zł',
    symbolPosition: 'suffix',
    flagImg: '/mp/ee07eeef7d46.avif',
    flagAlt: 'Polish flag circular badge',
    minClicks: 100,
    maxClicks: 5000,
    stepClicks: 100,
    defaultClicks: 2000,
    minPrice: 0,
    maxPrice: 1,
    stepPrice: 0.01,
    defaultPrice: 0.5,
    minPosts: 0,
    maxPosts: 100,
    stepPosts: 1,
    defaultPosts: 16,
  },
};

export type FaqCategory = 'general' | 'brands' | 'creators';

export const FAQ_DATA: Record<FaqCategory, { q: string; a: string }[]> = {
  general: [
    {
      q: 'Who can I speak to if I still have questions?',
      a: "If you don't have a personal account manager, feel free to reach out via our contact form.",
    },
    {
      q: 'Is there a SportIN Sweden app?',
      a: 'Yes — the SportIN Sweden creator app is now available. Download it on the App Store (iOS) or Google Play (Android) to track your links, clicks, and earnings on the go.',
    },
    {
      q: 'Why should I work with SportIN Sweden compared to other platforms?',
      a: 'SportIN Sweden is one of the most established players in the influencer marketing space, with over 7 years of experience and partnerships with major European brands. With 8 local offices, we stay close to our creator community and clients, tailoring campaigns to fit local markets and needs.',
    },
    {
      q: 'Which countries is SportIN Sweden active in?',
      a: 'SportIN Sweden operates in over 18 global markets and has offices in Madrid, Paris, Berlin, Rotterdam, London, Milan, Warsaw, and Stockholm.',
    },
  ],
  brands: [
    {
      q: 'What are the minimum contract terms, and when will I see results?',
      a: 'The agency service starts with a minimum 3-month commitment, allowing time for setup, optimization, and initial results. Many of our long-term partners work with us on annual contracts. The software platform is billed monthly, and most clients see workflow improvements immediately and a better ROAS within the first week.',
    },
    {
      q: 'How much effort does the collaboration require?',
      a: 'With the agency service, it can be as little as a 30-minute monthly update call. Many of our software clients, on the other hand, use the platform as a core part of their daily marketing workflows.',
    },
    {
      q: 'Do you provide training?',
      a: 'Yes, we offer onboarding support for self-service clients, which includes an optional one-hour training session. For more in-depth training or strategic support, please contact us directly.',
    },
    {
      q: 'Do I need to bring my own creators?',
      a: 'It depends. Our self-service platform is designed for brands who want to discover and manage creators on their own. For those who prefer a hands-off approach, our agency service handles creator sourcing and management for you.',
    },
    {
      q: 'Do I need to have an influencer or affiliate marketing team?',
      a: "No team is required. While having experience helps, it's not necessary. With our agency service, we've built successful ambassador programs for brands starting from scratch.",
    },
    {
      q: 'How do I get started?',
      a: "If you're unsure whether to run campaigns yourself or use our agency service, we recommend booking a demo first. The more you share with us upfront your goals, budget, and timeline, the better we can tailor a solution for you.",
    },
    {
      q: 'Do I need to be active in affiliate marketing?',
      a: 'Not at all. We offer a full-service solution with integrated tracking. If you prefer, we can also integrate with you through major affiliate networks like AWIN.',
    },
  ],
  creators: [
    {
      q: 'Is there a SportIN Sweden app?',
      a: 'Yes — the SportIN Sweden creator app is now available. Download it on the App Store (iOS) or Google Play (Android) to track your links, clicks, and earnings on the go.',
    },
    {
      q: 'Will I receive products from the brands I promote?',
      a: "While we recommend promoting products you personally like or have purchased, brands may occasionally send product samples to top-performing creators for additional exposure. If you're interested in specific brands or collaborations, reach out to your local Creator Manager.",
    },
    {
      q: 'How do I get paid?',
      a: "Once accepted, you can add your bank details. After earning 50 (or your local currency equivalent), you'll be able to request a payout.",
    },
    {
      q: 'What are the minimum requirements to join SportIN Sweden?',
      a: 'You must be at least 18 years old and typically have at least 5,000 followers on Instagram. Acceptance is based on content quality, relevance, and engagement.',
    },
  ],
};

export const OFFICE_LOCATIONS_COL1 = [
  { city: 'Berlin', address: 'Lausitzer Str. 1, 10999\nBerlin' },
  { city: 'London', address: '90 High Holborn; London WC1V 6LJ' },
  { city: 'Madrid', address: 'C/ Mártires de Alcalá 4, 3ª planta izq. Madrid 28015' },
  { city: 'Milan', address: 'Via Gustavo Fara 9, Milano, 20124' },
];

export const OFFICE_LOCATIONS_COL2 = [
  { city: 'Paris', address: '77 rue du Château; 92012 Boulogne-Billancourt' },
  { city: 'Rotterdam', address: 'Blaak 555 - Unit 3.07 3011 GB Rotterdam' },
  { city: 'Stockholm', address: 'Centralplan 15; Stockholm;\n111 20' },
  { city: 'Warsaw', address: 'Puławska 2/bud. C, 02-566 Warsaw' },
];

export const OFFICE_LOCATIONS = [...OFFICE_LOCATIONS_COL1, ...OFFICE_LOCATIONS_COL2];

export const AWARD_BADGES = [
  {
    key: 'eaa',
    name: 'European Affiliate Awards',
    src: MP_ASSETS.awardEaaSvg,
    className: 'mp-eaa',
  },
  {
    key: 'pmd',
    name: 'Performance Marketing Diamonds',
    src: MP_ASSETS.awardPmdPng,
    className: 'mp-pmd',
  },
  {
    key: 'casdor',
    name: 'Les Cas d’Or du Performance Marketing',
    src: MP_ASSETS.awardCasdorPng,
    className: 'mp-casdor',
  },
];
