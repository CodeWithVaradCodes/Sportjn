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
  prodPhoto1: '/sportin/model-2.jpg',
  prodBrandXlash: '/mp/076640a682c5.avif',
  prodBrandDyson: '/mp/1e095f246e6b.avif',
  prodPhoto2: '/sportin/creator-nicole.png',
  prodBrandAdidas: '/mp/b2e13c43627b.avif',
  prodBrandAsos: '/mp/982431f77b77.avif',
  prodPhoto3: '/sportin/creator-sofija.png',
  prodBrandNordicNest: '/mp/844afd4db18d.avif',
  prodBrandLyko: '/mp/e273641bf105.avif',
  prodPhoto4: '/sportin/campaign-ariat.jpg',
  prodBrandNike: '/mp/cc3e9844f2cf.avif',

  // About Cards
  aboutBrandsImg: '/sportin/model-2.jpg',
  aboutBrandsBg: '/mp/5696661d4571.avif',
  aboutCreatorsImg: '/sportin/creator-julia.png',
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
  chatPhoto1: '/sportin/creator-nicole.png',
  chatPhoto2: '/sportin/creator-julia.png',
  chatBubble2: '/mp/68367f928e53.svg',
  chatPhoto3: '/sportin/creator-amalia.png',
  chatBubble3: '/mp/0ab2c49a4f04.avif',
  chatCorner4: '/mp/5a09ac2bc818.avif',
  chatBubble4: '/mp/1d8818e797a5.avif',
  chatPhoto4: '/sportin/model-3.jpg',
  chatVideoPoster: '/mp/1281ff65cb6d.jpg',
  chatVideoMp4: '/mp/bc59f51e5bfc.mp4',

  // Calculator Visuals
  calcFloat1: '/mp/8a51d1ed3fdf.avif',
  calcFloat2: '/mp/d3a7a1c7d962.avif',
  calcHandle: '/mp/e8893103a80b.avif',

  // FAQ Vectors
  faqCorner1: '/mp/30d962be9d08.avif',
  faqCorner2: '/mp/30503e2464cd.avif',

  // CTA + Lottie
  ctaCameraIcon: '/mp/4b5e02a0e7cf.avif',
  ctaLottieJson: '/mp/500434d9dd19.json',
} as const;

export const SPORTIN_AGENCY = {
  brandName: 'SportIN Sweden',
  legalEntity: 'MSW Innovation AB',
  founder: 'Sofia Wugk Tofält',
  foundedYear: 2022,
  address: 'Annavälla 125, 274 93 Skurup',
  city: 'Skurup, Skåne, Sweden',
  email: 'info@sportinsweden.se',
  phoneDisplay: '070-753 40 14',
  phoneHref: '+46707534014',
  instagramUrl: 'https://www.instagram.com/sportinsweden.se/',
  instagramHandle: '@sportinsweden.se',
  metrics: {
    representedCreators: '45+',
    avgEngagement: '4.8%',
    ugcAssetsDelivered: '180+',
    contractValueGrowth: '+65%',
  },
} as const;

export interface SportinTalentProfile {
  id: string;
  name: string;
  initials: string;
  handle: string;
  role: 'Influencer' | 'UGC Creator' | 'Equestrian Model';
  discipline: 'Show Jumping' | 'Dressage' | 'Icelandic Horse' | 'Wider Sport';
  region: string;
  followers: string;
  engagementRate: string;
  channels: string[];
  featuredPartners: string[];
  headline: string;
  bio: string;
  formats: string[];
}

export const SPORTIN_CREATORS: SportinTalentProfile[] = [
  {
    id: 'ebba-nilsson',
    name: 'Ebba Nilsson',
    initials: 'EN',
    handle: '@ebbanilsson',
    role: 'Influencer',
    discipline: 'Show Jumping',
    region: 'Skåne, Sweden',
    followers: '64.2K',
    engagementRate: '5.4%',
    channels: ['Instagram', 'TikTok', 'YouTube'],
    featuredPartners: ['Equestrian Stockholm', 'Hansbo Sport'],
    headline: 'Show jumping, competition diaries & Nordic equestrian style',
    bio: 'Prominent Swedish show jumper known for refined visual storytelling. Pairs authentic competition insights with editorial product integrations for leading equestrian labels.',
    formats: ['Multi-part Reels', 'Collection launches', 'Live event coverage'],
  },
  {
    id: 'nellie-berntsson',
    name: 'Nellie Berntsson',
    initials: 'NB',
    handle: '@nellieberntsson',
    role: 'Influencer',
    discipline: 'Show Jumping',
    region: 'Västra Götaland',
    followers: '118.5K',
    engagementRate: '4.9%',
    channels: ['Instagram', 'Snapchat', 'YouTube'],
    featuredPartners: ['Herbox', 'Uhip'],
    headline: 'High-reach storytelling, equestrian life & active wellness',
    bio: 'One of Scandinavia’s most recognizable equestrian personalities. Sparks high-engagement conversations around training, health, and entrepreneurship across sport and lifestyle.',
    formats: ['Annual ambassadorships', 'Conversion Stories', 'Cross-channel drops'],
  },
  {
    id: 'sofija-arvidsson',
    name: 'Sofija Arvidsson',
    initials: 'SA',
    handle: '@sofijaarvidsson',
    role: 'Influencer',
    discipline: 'Dressage',
    region: 'Skåne, Sweden',
    followers: '41.8K',
    engagementRate: '5.8%',
    channels: ['Instagram', 'TikTok'],
    featuredPartners: ['Equestrian Stockholm', 'Hansbo Sport'],
    headline: 'High-level dressage, horse training & sustainable stable craft',
    bio: 'Dressage rider focused on harmony, progressive training, and functional gear breakdowns. Trusted by discerning riders for thoughtful, detail-driven product reviews.',
    formats: ['Educational Reels', 'Gear breakdowns', 'Long-term partnerships'],
  },
  {
    id: 'linnea-bergstrom',
    name: 'Linnea Bergström',
    initials: 'LB',
    handle: '@linneacreates.eq',
    role: 'UGC Creator',
    discipline: 'Dressage',
    region: 'Malmö / Skurup',
    followers: '19.4K',
    engagementRate: '6.2%',
    channels: ['TikTok', 'Meta Ads UGC'],
    featuredPartners: ['Uhip', 'Equestrian Stockholm'],
    headline: 'UGC specialist in functional outerwear & stable care',
    bio: 'Produces conversion-ready product demonstrations in natural Nordic daylight. Delivers multi-hook vertical cuts engineered for Meta and TikTok acquisition campaigns.',
    formats: ['Paid social UGC (9:16)', 'Fit & weather tests', 'Before/after demos'],
  },
  {
    id: 'saga-hallberg',
    name: 'Saga Hallberg',
    initials: 'SH',
    handle: '@sagahallberg.is',
    role: 'Influencer',
    discipline: 'Icelandic Horse',
    region: 'Halland, Sweden',
    followers: '31.5K',
    engagementRate: '5.6%',
    channels: ['Instagram', 'TikTok', 'YouTube'],
    featuredPartners: ['Uhip', 'Hansbo Sport'],
    headline: 'Icelandic horses, tölt training & four-season Nordic riding',
    bio: 'Icelandic horse rider and trainer deeply connected to Nordic outdoor apparel, specialized tack, and year-round trail culture.',
    formats: ['All-weather saddle tests', 'Training series', 'Seasonal launches'],
  },
  {
    id: 'maja-eklund',
    name: 'Maja Eklund',
    initials: 'ME',
    handle: '@majaeklund.model',
    role: 'Equestrian Model',
    discipline: 'Show Jumping',
    region: 'Skåne & Halland',
    followers: '28.0K',
    engagementRate: '4.5%',
    channels: ['Photo & Film', 'Instagram'],
    featuredPartners: ['Hansbo Sport', 'Uhip'],
    headline: 'Horse-savvy model & rider for dynamic outdoor productions',
    bio: 'Experienced rider comfortable in demanding shoot conditions — from full-gallop action frames to calm stall portraits alongside sensitive horses.',
    formats: ['Seasonal lookbooks', 'In-saddle commercial film', 'E-commerce shoots'],
  },
  {
    id: 'oskar-lindqvist',
    name: 'Oskar Lindqvist',
    initials: 'OL',
    handle: '@oskarlindqvist.run',
    role: 'UGC Creator',
    discipline: 'Wider Sport',
    region: 'Stockholm / Skåne',
    followers: '34.6K',
    engagementRate: '5.1%',
    channels: ['TikTok', 'Instagram Reels', 'YouTube Shorts'],
    featuredPartners: ['Herbox'],
    headline: 'Endurance athletics, recovery & functional nutrition',
    bio: 'Part of SportIN Sweden’s wider sport vertical. Creates high-retention training and recovery UGC for hydration, nutrition, and performance apparel brands.',
    formats: ['Training routine UGC', 'Product comparisons', 'TikTok native video'],
  },
  {
    id: 'clara-holm',
    name: 'Clara Holm',
    initials: 'CH',
    handle: '@claraholm.studio',
    role: 'Equestrian Model',
    discipline: 'Dressage',
    region: 'Skurup / Ystad',
    followers: '15.2K',
    engagementRate: '4.3%',
    channels: ['Editorial Print', 'Film', 'E-commerce'],
    featuredPartners: ['Equestrian Stockholm'],
    headline: 'Editorial equestrian model with private dressage facility access',
    bio: 'Combines 14 years of dressage background with Nordic fashion production experience. Can coordinate trained horses and architectural stable locations in southern Sweden.',
    formats: ['Campaign stills & film', 'Stable location shoots', 'Tack & accessory details'],
  },
];

export const SPORTIN_SERVICES = [
  {
    number: '01',
    title: 'Proactive Talent Representation',
    summary:
      'Dedicated career management for competitive riders and creators, handling outbound brand pitching, contract vetting, and fee negotiation.',
    metric: '+65% avg Year 1 contract value',
    idealFor: 'Competitive riders, national athletes & niche creators',
    deliverables: [
      'Proactive outbound pitching to Nordic and European brands',
      'Contract review, fee negotiation, and category exclusivity',
      'Channel strategy for Instagram, TikTok, and YouTube',
      'Ongoing coordination of briefs, deadlines, and invoicing',
    ],
  },
  {
    number: '02',
    title: 'Strategic Campaign Matching',
    summary:
      'Precision pairing between ambitious brands and high-trust equestrian or wider sport profiles tailored to seasonal competition calendars.',
    metric: '4.8% avg campaign engagement rate',
    idealFor: 'D2C brands launching collections or entering Nordic retail',
    deliverables: [
      'Curated talent shortlist delivered in 2–3 business days',
      'KPI modeling anchored in competition-season timing',
      'Brief writing, compliance checks, and pre-publish approvals',
      'Verified reach, save-rate, and link attribution reporting',
    ],
  },
  {
    number: '03',
    title: 'All-Weather UGC Production',
    summary:
      'Conversion-built 9:16 vertical videos and multi-hook paid social assets filmed in real Nordic weather by riders who know the gear.',
    metric: '180+ campaign assets delivered',
    idealFor: 'E-commerce & paid acquisition teams on Meta and TikTok',
    deliverables: [
      '3–5 direct-response video hooks per product brief',
      'Full paid-usage licensing & Meta Ads whitelisting options',
      'Filmed in real outdoor stable & saddle conditions in Skåne',
      '10–14 business day turnaround from product arrival',
    ],
  },
  {
    number: '04',
    title: 'Horse-Savvy Model Casting',
    summary:
      'Casting riders and equestrian models who have verified horsemanship on set — ensuring calm horses, natural movement, and authentic posture.',
    metric: '100% horse-experienced talent on set',
    idealFor: 'Lookbooks, seasonal commercials & tack catalog shoots',
    deliverables: [
      'Experienced riders across jumping, dressage, and Icelandic horses',
      'Full-gallop action frames and poised stall portraits',
      'Access to curated southern Swedish stable facilities on request',
      'Full set-safety coordination aligned with equine welfare policy',
    ],
  },
  {
    number: '05',
    title: 'Multi-Month Ambassadorships',
    summary:
      'Always-on ambassador programs integrating products naturally into training schedules, competitions, and authentic daily stable life.',
    metric: '3.9x tracked ROAS on flagship drops',
    idealFor: 'Category leaders building year-round brand preference',
    deliverables: [
      'Structured 3, 6, or 12-month creator partnership arcs',
      'Exclusive creator discount & attribution code setup',
      'Synchronized drop teasers across Stories, Reels & YouTube',
      'Quarterly performance reviews and contract optimization',
    ],
  },
  {
    number: '06',
    title: 'Wider Sport & Wellness Activation',
    summary:
      'Expanding brand credibility across endurance running, fitness, recovery, and functional nutrition with active athletic creators.',
    metric: '+48% branded search lift measured',
    idealFor: 'Hydration, nutrition, wellness & functional sportswear labels',
    deliverables: [
      'Authentic cross-pollination of active sport and equestrian audiences',
      'Storytelling integrated into real training blocks and workouts',
      'Swedish Marketing Act & ICC disclosure compliance guaranteed',
      'Dedicated Skurup studio coordination with <24h weekday response',
    ],
  },
];

export const SPORTIN_CASE_STUDIES = [
  {
    id: 'equestrian-stockholm-drop',
    brand: 'Equestrian Stockholm',
    category: 'Seasonal Drop · Influencer & Model Casting',
    talentNames: ['Ebba Nilsson', 'Sofija Arvidsson'],
    headline: 'Nordic collection launch driving record organic save rates',
    summary:
      'Coordinated autumn collection launch where two represented dressage and show-jumping riders delivered pre-launch teasers and launch-day Reels.',
    metrics: [
      { value: '420K+', label: 'Organic views (14 days)' },
      { value: '6.1%', label: 'Engagement rate' },
      { value: '3.9x', label: 'Tracked ROAS via codes' },
    ],
    quote:
      'Working with SportIN Sweden gave us the exact balance of genuine equestrian credibility and commercial precision required for a seasonal drop.',
    author: 'Nordic Marketing Team · Equestrian Stockholm',
  },
  {
    id: 'herbox-sport-activation',
    brand: 'Herbox',
    category: 'Sport & Lifestyle · Ambassadorship',
    talentNames: ['Nellie Berntsson'],
    headline: 'Expanding brand awareness beyond traditional arenas via trusted voices',
    summary:
      'Multi-month activation bridging active equestrian audiences with everyday sport wellness through candid, high-trust storytelling.',
    metrics: [
      { value: '610K', label: 'Cumulative reach (Q1–Q2)' },
      { value: '14,200+', label: 'Qualified link clicks' },
      { value: '+48%', label: 'Lift in branded search' },
    ],
    quote:
      'When a message lives naturally inside a rider’s real schedule, it earns a level of audience trust traditional ads cannot buy.',
    author: 'Sofia Wugk Tofält · Founder, SportIN Sweden',
  },
  {
    id: 'hansbo-uhip-ugc-engine',
    brand: 'Hansbo Sport & Uhip',
    category: 'UGC & Seasonal Production · Functional Gear',
    talentNames: ['Ebba Nilsson', 'Linnea Bergström', 'Maja Eklund'],
    headline: 'All-weather UGC engine reducing paid acquisition cost in Nordic autumn',
    summary:
      'Combined UGC production and horse-savvy model casting for technical outerwear and stable gear, built for e-commerce and paid social.',
    metrics: [
      { value: '24', label: 'Ad-ready video variants' },
      { value: '-34%', label: 'Lower CPA on Meta Ads' },
      { value: '12 days', label: 'From brief to delivery' },
    ],
    quote:
      'Having models who ride makes all the difference — the horses stay relaxed and the garments move the way riders expect.',
    author: 'Production Lead · Nordic Equestrian Supplier',
  },
];

export const SPORTIN_COMPARISON = [
  {
    criterion: 'Equestrian Domain Knowledge',
    sportin:
      'Founded by an elite rider. We understand competition calendars, stable safety, and riding culture.',
    typical:
      'Generalist lifestyle agencies treating equestrian sport like generic fashion.',
  },
  {
    criterion: 'Horse-Experienced Casting',
    sportin:
      '100% verified horse-savvy models and riders with calm handling experience on set.',
    typical:
      'Studio models unfamiliar with horse behavior, leading to reshoots and safety risk.',
  },
  {
    criterion: 'Turnaround & Shortlisting',
    sportin:
      'Curated talent shortlist in 2–3 business days; UGC packages delivered in 10–14 days.',
    typical:
      'Slow multi-week pitching cycles with inflated generic creator rosters.',
  },
  {
    criterion: 'Compliance & Rights Clarity',
    sportin:
      'Swedish Marketing Act & ICC disclosure built into every brief, with clear whitelisting rights.',
    typical:
      'Ambiguous usage agreements and inconsistent ad-labeling compliance.',
  },
];

export const COLLAB_STEPS = [
  {
    id: 0,
    num: '01',
    shortLabel: 'Strategy & KPIs',
    title: 'Precision Strategy & Talent Matching',
    description:
      'Within 2–3 business days we pair your campaign with vetted riders, UGC creators, and models aligned to season timing.',
    phoneScreen: MP_ASSETS.userStory1,
    phoneAlt: 'SportIN Sweden campaign strategy and talent shortlist selection.',
  },
  {
    id: 1,
    num: '02',
    shortLabel: 'Activate & Produce',
    title: 'All-Weather Production & Activation',
    description:
      'From real-weather UGC hooks in Skåne to coordinated Reels & Stories drops delivered in 10–14 business days.',
    phoneScreen: MP_ASSETS.userStory2,
    phoneAlt: 'SportIN Sweden creator production and multi-channel launch.',
  },
  {
    id: 2,
    num: '03',
    shortLabel: 'Verified ROI',
    title: 'Verified Reach & Commercial Lift',
    description:
      'Track 4.8% average engagement, code conversions, and 3.9x drop ROAS with transparent post-campaign reporting.',
    phoneScreen: MP_ASSETS.userStory3,
    phoneAlt: 'SportIN Sweden verified campaign performance reporting.',
  },
];

export const CREATOR_COMMUNITY_STORIES = [
  {
    handle: '@ebbanilsson',
    name: 'Ebba Nilsson',
    specialty: 'Show Jumping · 64.2K · 5.4% ER',
    partner: 'Equestrian Stockholm',
    videoMp4: '/mp/b0485f7c237c.mp4',
    poster: '/sportin/creator-nicole.png',
    brandLogo: '/mp/1bc23e6c29cb.png',
    brandAlt: 'Equestrian Stockholm partner spotlight.',
    isSmallBrand: false,
  },
  {
    handle: '@nellieberntsson',
    name: 'Nellie Berntsson',
    specialty: 'Jumping & Wellness · 118.5K · 4.9% ER',
    partner: 'Herbox & Ariat',
    videoMp4: '/mp/5ef35f121d6e.mp4',
    poster: '/sportin/campaign-ariat.jpg',
    brandLogo: '/mp/b6c58d0b61f9.avif',
    brandAlt: 'Herbox and Ariat ambassador spotlight.',
    isSmallBrand: false,
  },
  {
    handle: '@sofijaarvidsson',
    name: 'Sofija Arvidsson',
    specialty: 'Dressage · 41.8K · 5.8% ER',
    partner: 'Equestrian Stockholm',
    videoMp4: '/mp/0c0f6ccc7be7.mp4',
    poster: '/sportin/creator-sofija.png',
    brandLogo: '/mp/e395b9eece44.png',
    brandAlt: 'Hansbo Sport and Equestrian Stockholm partner.',
    isSmallBrand: false,
  },
  {
    handle: '@linneacreates.eq',
    name: 'Linnea Bergström',
    specialty: 'UGC Specialist · 19.4K · 6.2% ER',
    partner: 'Uhip',
    videoMp4: '/mp/4ea4ad7893a8.mp4',
    poster: '/sportin/creator-filippa.png',
    brandLogo: '/mp/776c6d4c45a5.png',
    brandAlt: 'Uhip functional outerwear UGC.',
    isSmallBrand: false,
  },
  {
    handle: '@sagahallberg.is',
    name: 'Saga Hallberg',
    specialty: 'Icelandic Horse · 31.5K · 5.6% ER',
    partner: 'Hansbo Sport',
    videoMp4: '/mp/74dd9d4e5044.mp4',
    poster: '/sportin/creator-amalia.png',
    brandLogo: '/mp/747e698e20de.svg',
    brandAlt: 'Hansbo Sport seasonal saddle tests.',
    isSmallBrand: true,
  },
];

export const LOCAL_PARTNERS = [
  {
    city: 'Skurup HQ',
    name: 'Sofia Wugk Tofält · Founder',
    cta: 'Direct reply < 24h on weekdays',
    image: '/sportin/founder-sofia.jpg',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Skåne · Jumping',
    name: 'Ebba Nilsson · 64.2K',
    cta: 'Equestrian Stockholm & Hansbo',
    image: '/sportin/creator-nicole.png',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Västra Götaland',
    name: 'Nellie Berntsson · 118.5K',
    cta: 'Herbox & Uhip Ambassador',
    image: '/sportin/campaign-ariat.jpg',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Skåne · Dressage',
    name: 'Sofija Arvidsson · 41.8K',
    cta: '5.8% Engagement · Gear Reviews',
    image: '/sportin/creator-sofija.png',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Malmö / Skurup',
    name: 'Linnea Bergström · 6.2% ER',
    cta: 'Paid Social & 9:16 UGC Engine',
    image: '/sportin/creator-filippa.png',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Halland · Tölt',
    name: 'Saga Hallberg · 31.5K',
    cta: 'All-Weather Outerwear & Tack',
    image: '/sportin/creator-amalia.png',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Skåne & Halland',
    name: 'Maja Eklund · Equestrian Model',
    cta: 'Dynamic Outdoor Lookbooks',
    image: '/sportin/model-2.jpg',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
  {
    city: 'Stockholm / Skåne',
    name: 'Oskar Lindqvist · 34.6K',
    cta: 'Endurance Sport & Recovery UGC',
    image: '/sportin/model-3.jpg',
    flag: '/mp/ad1d84763137.avif',
    instagram: 'https://www.instagram.com/sportinsweden.se/',
  },
];

export const WHY_CREATORS_TABS = [
  {
    id: 'Tab 1',
    indexClass: '_1',
    title: 'Equestrian & Sport Domain Expertise',
    subtitle:
      'Founded in 2022 by elite rider Sofia Wugk Tofält. We speak competition calendars, horse welfare, and modern performance marketing.',
    paneImg: '/mp/4170ac2e5b43.avif',
    paneAlt: 'SportIN Sweden partner brand collaborations including Equestrian Stockholm, Hansbo Sport, Uhip, Herbox, PS of Sweden, and Ariat.',
    mobileImg: '/mp/224babe83b3a.avif',
  },
  {
    id: 'Tab 2',
    indexClass: '_2',
    title: '+65% Year-1 Contract Value Growth',
    subtitle:
      'We proactively pitch your profile to leading Nordic and European labels, negotiate fair licensing fees, and guard category exclusivity.',
    paneImg: '/mp/dd38f96c6947.avif',
    paneAlt: 'SportIN Sweden creator contract value growth and proactive pitching.',
    mobileImg: '/mp/98f183a05e73.avif',
  },
  {
    id: 'Tab 3',
    indexClass: '_3',
    title: '100% Horse-Savvy Casting & Set Safety',
    subtitle:
      'Every model and creator on our roster has verified horsemanship so horses stay calm and apparel sits naturally on camera.',
    paneImg: '/mp/83dcbcb85687.avif',
    paneAlt: 'Horse-experienced models and creators on location in southern Sweden.',
    mobileImg: '/mp/f926728f3446.avif',
  },
  {
    id: 'Tab 4',
    indexClass: '_4',
    title: '180+ High-Converting UGC & Reels Assets',
    subtitle:
      'Filmed in genuine Swedish weather with 3–5 paid social hooks per brief, achieving 4.8% average engagement and -34% lower Meta CPA.',
    paneImg: '/mp/4b3eb6633285.avif',
    paneAlt: 'Multi-channel equestrian UGC and social production across Instagram, TikTok, and YouTube.',
    mobileImg: '/mp/33ebab4dd25c.avif',
  },
  {
    id: 'Tab 5',
    indexClass: '_5',
    title: 'Direct Skurup Studio & <24h Support',
    subtitle:
      'Based at Annavälla 125 in Skurup (MSW Innovation AB) with full Swedish Marketing Act & ICC disclosure compliance built in.',
    paneImg: '/mp/9c3fc5a0a4e6.avif',
    paneAlt: 'SportIN Sweden direct studio support and compliance verification.',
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
    rateFromSek: number;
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
  SEK: {
    code: 'SEK',
    symbol: '\u00A0kr',
    symbolPosition: 'suffix',
    rateFromSek: 1,
    flagImg: '/mp/6be7ee2161aa.avif',
    flagAlt: 'Swedish flag circular badge',
    minClicks: 1000,
    maxClicks: 150000,
    stepClicks: 1000,
    defaultClicks: 45000,
    minPrice: 2.0,
    maxPrice: 9.0,
    stepPrice: 0.2,
    defaultPrice: 4.8,
    minPosts: 1,
    maxPosts: 16,
    stepPosts: 1,
    defaultPosts: 4,
  },
  EUR: {
    code: 'EUR',
    symbol: '€\u00A0',
    symbolPosition: 'prefix',
    rateFromSek: 0.088,
    flagImg: '/mp/103c37d9831f.avif',
    flagAlt: 'European Union circular badge',
    minClicks: 1000,
    maxClicks: 150000,
    stepClicks: 1000,
    defaultClicks: 45000,
    minPrice: 2.0,
    maxPrice: 9.0,
    stepPrice: 0.2,
    defaultPrice: 4.8,
    minPosts: 1,
    maxPosts: 16,
    stepPosts: 1,
    defaultPosts: 4,
  },
  GBP: {
    code: 'GBP',
    symbol: '£\u00A0',
    symbolPosition: 'prefix',
    rateFromSek: 0.075,
    flagImg: '/mp/d50a8c0b7fb1.avif',
    flagAlt: 'United Kingdom circular badge',
    minClicks: 1000,
    maxClicks: 150000,
    stepClicks: 1000,
    defaultClicks: 45000,
    minPrice: 2.0,
    maxPrice: 9.0,
    stepPrice: 0.2,
    defaultPrice: 4.8,
    minPosts: 1,
    maxPosts: 16,
    stepPosts: 1,
    defaultPosts: 4,
  },
  USD: {
    code: 'USD',
    symbol: '$\u00A0',
    symbolPosition: 'prefix',
    rateFromSek: 0.095,
    flagImg: '/mp/83f5a2f8c5cf.avif',
    flagAlt: 'United States circular badge',
    minClicks: 1000,
    maxClicks: 150000,
    stepClicks: 1000,
    defaultClicks: 45000,
    minPrice: 2.0,
    maxPrice: 9.0,
    stepPrice: 0.2,
    defaultPrice: 4.8,
    minPosts: 1,
    maxPosts: 16,
    stepPosts: 1,
    defaultPosts: 4,
  },
  PLN: {
    code: 'PLN',
    symbol: '\u00A0zł',
    symbolPosition: 'suffix',
    rateFromSek: 0.38,
    flagImg: '/mp/ee07eeef7d46.avif',
    flagAlt: 'Poland circular badge',
    minClicks: 1000,
    maxClicks: 150000,
    stepClicks: 1000,
    defaultClicks: 45000,
    minPrice: 2.0,
    maxPrice: 9.0,
    stepPrice: 0.2,
    defaultPrice: 4.8,
    minPosts: 1,
    maxPosts: 16,
    stepPosts: 1,
    defaultPosts: 4,
  },
};

export type FaqCategory = 'general' | 'brands' | 'creators';

export const FAQ_DATA: Record<FaqCategory, { q: string; a: string }[]> = {
  general: [
    {
      q: 'What makes SportIN Sweden different from traditional influencer agencies?',
      a: 'Founded in 2022 in Skurup by elite rider Sofia Wugk Tofält (MSW Innovation AB), SportIN Sweden combines deep horsemanship and stable culture with performance-driven marketing across Sweden and the Nordic region.',
    },
    {
      q: 'Do you work exclusively with equestrian brands or wider sport companies too?',
      a: 'Equestrian sport is our core vertical, and we actively represent and match talent for wider sport, functional outerwear, hydration, recovery, and nutrition brands (such as Herbox) where authentic athletic credibility drives conversion.',
    },
    {
      q: 'How can I contact the SportIN Sweden studio directly?',
      a: 'Reach our team directly at info@sportinsweden.se or +46 70-753 40 14 (Annavälla 125, 274 93 Skurup). We reply within 24 hours on weekdays.',
    },
    {
      q: 'How do you handle compliance and advertising disclosure?',
      a: 'Every campaign adheres strictly to the Swedish Marketing Act and ICC advertising disclosure guidelines, alongside clear usage licensing and our mandatory Equine Welfare & On-Set Safety Policy.',
    },
  ],
  brands: [
    {
      q: 'How quickly can we launch an influencer or UGC campaign with SportIN Sweden?',
      a: 'Following an initial brief call, we present a curated shortlist from our 45+ roster within 2–3 business days. For UGC packages, standard delivery is 10–14 business days once products reach creators.',
    },
    {
      q: 'Are your models actually experienced around horses?',
      a: 'Yes — 100% of our equestrian models and creators have verified horsemanship and competition or stable background. Horses stay calm on set and technical apparel fits and moves naturally.',
    },
    {
      q: 'What campaign formats and usage rights can we book?',
      a: 'We deliver organic Reels/Stories campaigns, multi-month ambassadorships, direct-response 9:16 UGC bundles (3–5 hooks per brief for Meta & TikTok Ads), paid whitelisting rights, and on-location lookbook shoots in Skåne.',
    },
    {
      q: 'Do you share measurable performance benchmarks?',
      a: 'Yes. Across activated campaigns we average a 4.8% engagement rate, with flagship launches like Equestrian Stockholm reaching 6.1% ER and 3.9x tracked ROAS, and UGC bundles lowering Meta Ads CPA by 34%.',
    },
  ],
  creators: [
    {
      q: 'Who can apply to join the SportIN Sweden creator and model roster?',
      a: 'We welcome competitive riders (jumping, dressage, Icelandic horse), equine UGC specialists, horse-savvy photo/video models, and dedicated sport athletes across Scandinavia who value authenticity and quality.',
    },
    {
      q: 'How does SportIN Sweden support my brand deals?',
      a: 'We proactively pitch your profile to aligned Nordic and European companies, review and negotiate fees and category exclusivity, handle briefs and invoicing, and respect your competition calendar. Represented creators average +65% Year-1 contract value growth.',
    },
    {
      q: 'Do I need huge follower numbers to work as a UGC creator or model?',
      a: 'Not at all. For UGC production and commercial equestrian modeling, visual craft, genuine horsemanship, and camera presence matter far more than follower count.',
    },
    {
      q: 'How fast do I hear back after applying?',
      a: 'Founder Sofia Wugk Tofält and our Skurup talent team review every roster submission personally and respond within 2–3 business days.',
    },
  ],
};

export const OFFICE_LOCATIONS_COL1 = [
  { city: 'Headquarters', address: 'Annavälla 125\n274 93 Skurup, Sweden' },
  { city: 'Direct Contact', address: 'info@sportinsweden.se\n+46 70-753 40 14' },
];

export const OFFICE_LOCATIONS_COL2 = [
  { city: 'Legal Entity', address: 'MSW Innovation AB\nFounded 2022 · Sofia Wugk Tofält' },
  { city: 'Coverage', address: 'Skåne Studio & Full Nordic\n& European Campaign Reach' },
];

export const OFFICE_LOCATIONS = [...OFFICE_LOCATIONS_COL1, ...OFFICE_LOCATIONS_COL2];
