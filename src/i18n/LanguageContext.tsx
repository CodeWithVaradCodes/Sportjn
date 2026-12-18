import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

export type LangCode = 'En' | 'Sv' | 'Da' | 'No' | 'De' | 'Nl';

export const LANGUAGE_OPTIONS: { code: LangCode; label: string; htmlLang: string }[] = [
  { code: 'En', label: 'English', htmlLang: 'en' },
  { code: 'Sv', label: 'Svenska', htmlLang: 'sv' },
  { code: 'Da', label: 'Dansk', htmlLang: 'da' },
  { code: 'No', label: 'Norsk', htmlLang: 'nb' },
  { code: 'De', label: 'Deutsch', htmlLang: 'de' },
  { code: 'Nl', label: 'Nederlands', htmlLang: 'nl' },
];

export interface SiteCopy {
  nav: {
    home: string;
    about: string;
    bookMeeting: string;
    chooseLang: string;
    mobileBar: string;
    mobileBarBtn: string;
  };
  hero: {
    title: string;
    subtitle: string;
    applyCreator: string;
    bookBrand: string;
    instagram: string;
    scrollMore: string;
    partneredWith: string;
  };
  feed: {
    kicker: string;
    heading: string;
    subheading: string;
    cardLabels: [string, string, string, string];
    cardDeltas: [string, string, string, string];
  };
  aboutHome: {
    title: string;
    subtitle: string;
    forBrandsTag: string;
    forBrandsTitle: string;
    forBrandsDesc: string;
    forBrandsBtn: string;
    forCreatorsTag: string;
    forCreatorsTitle: string;
    forCreatorsDesc: string;
    forCreatorsBtn: string;
    fullStoryBtn: string;
  };
  kinetic: {
    line1a: string;
    line1b: string;
    line2a: string;
    line2b: string;
    line3: string;
  };
  doors: {
    kicker: string;
    heading: string;
    subheading: string;
    door1Eyebrow: string;
    door1Title: string;
    door1Subtitle: string;
    door1Cta: string;
    door2Eyebrow: string;
    door2Title: string;
    door2Subtitle: string;
    door2Cta: string;
    entering: string;
    hoverPrompt: string;
    dedicatedLabel: string;
  };
  community: {
    title: string;
    subtitle: string;
    meetTitle: string;
    chatTitle: string;
    chatSubtitle: string;
  };
  why: {
    heading: string;
  };
  calculator: {
    title: string;
    subtitle: string;
    forCreatorsBtn: string;
    forBrandsBtn: string;
    creatorHeading: string;
    creatorUnit: string;
    followersLabel: string;
    erLabel: string;
    campaignsLabel: string;
    brandHeading: string;
    brandBudgetUnit: string;
    creatorsCountLabel: string;
    publishRateLabel: string;
    budgetPerCreatorLabel: string;
    assetsLabel: string;
    estReachLabel: string;
    costPerReelLabel: string;
  };
  reviews: {
    kicker: string;
    heading: string;
    subtitle: string;
    tabAll: string;
    tabBrands: string;
    tabCreators: string;
  };
  faq: {
    heading: string;
    subtitle: string;
    tabGeneral: string;
    tabBrands: string;
    tabCreators: string;
  };
  ctaBanner: {
    heading: string;
    subtitle: string;
    btnCreator: string;
    btnBrand: string;
    btnMeeting: string;
  };
  footer: {
    tagline: string;
    hqHeading: string;
    speakTitle: string;
    contactBtn: string;
    links: {
      home: string;
      about: string;
      forCreators: string;
      forBrands: string;
      reviews: string;
      calculator: string;
      faq: string;
      bookMeeting: string;
      page404: string;
    };
  };
  aboutPage: {
    backHome: string;
    eyebrow: string;
    headline: string;
    lead: string;
    founderRole: string;
    founderQuote: string;
    studioLabel: string;
    pillarsHeading: string;
    ctaHeading: string;
    ctaSub: string;
    btnBrandDoor: string;
    btnCreatorDoor: string;
  };
  page404: {
    eyebrow: string;
    heading: string;
    subtext: string;
    homeDesc: string;
    aboutDesc: string;
    creatorsDesc: string;
    brandsDesc: string;
  };
}

const COPY: Record<LangCode, SiteCopy> = {
  En: {
    nav: {
      home: 'Home',
      about: 'About',
      bookMeeting: 'Book a meeting',
      chooseLang: 'Choose your language',
      mobileBar: 'SportIN Sweden · Skurup Equestrian & Sport Agency',
      mobileBarBtn: 'Book meeting',
    },
    hero: {
      title: 'Where Equestrian Voices and Brands Grow Together',
      subtitle:
        'Representing 45+ contracted riders, UGC creators, and horse-savvy models delivering 4.8% average engagement across 180+ Nordic campaigns',
      applyCreator: 'Apply as a Creator',
      bookBrand: 'Book a Brand Campaign',
      instagram: 'Instagram',
      scrollMore: 'Skurup, Skåne, Sweden',
      partneredWith: 'Partnered with Nordic leaders',
    },
    feed: {
      kicker: 'SportIN Sweden · Verified Campaign Feed',
      heading: 'Step into the feed',
      subheading:
        'See how SportIN Sweden launches equestrian and lifestyle partners natively inside Nordic rider feeds with measurable conversion.',
      cardLabels: ['Avg Engagement', 'Represented Roster', 'Assets Delivered', 'Tracked ROAS'],
      cardDeltas: [
        '6.1% peak campaign drop',
        'Riders, UGC & models',
        '9:16 Reels & paid social',
        'Equestrian Stockholm drop',
      ],
    },
    aboutHome: {
      title: 'Where Horsemanship Meets Measurable Performance',
      subtitle:
        'Founded in 2022 in Skurup by elite rider Sofia Wugk Tofält (MSW Innovation AB). Specialized talent representation, UGC production, and horse-savvy casting.',
      forBrandsTag: 'For Brands',
      forBrandsTitle: 'Launch with riders who actually convert',
      forBrandsDesc:
        'Shortlists in 2–3 business days, 4.8% avg campaign engagement, and 180+ ad-ready equestrian & sport assets.',
      forBrandsBtn: 'Explore For Brands',
      forCreatorsTag: 'For Creators',
      forCreatorsTitle: 'Grow your rider career with protection',
      forCreatorsDesc:
        'Proactive Nordic pitching, +65% Year-1 contract value growth, and fair fee & exclusivity terms around your competition calendar.',
      forCreatorsBtn: 'Explore For Creators',
      fullStoryBtn: 'Discover Our Agency Story & Studio',
    },
    kinetic: {
      line1a: 'Turn your',
      line1b: 'content into',
      line2a: 'income — powered',
      line2b: 'by',
      line3: 'SportIN Sweden',
    },
    doors: {
      kicker: 'Two Dedicated Experiences · SportIN Sweden',
      heading: 'Open your door into SportIN Sweden',
      subheading:
        'Click either 3D architectural doorway to swing it open and zoom inside a tailored SportIN Sweden experience.',
      door1Eyebrow: 'Door 01 · Roster & Talent',
      door1Title: 'For Creators',
      door1Subtitle: 'Built for riders, UGC specialists, athletic voices, and horse-savvy models.',
      door1Cta: 'Open Creator Door',
      door2Eyebrow: 'Door 02 · Campaigns & UGC',
      door2Title: 'For Brands',
      door2Subtitle: 'Built for equestrian & sport brands seeking measurable reach, UGC, and ROAS.',
      door2Cta: 'Open Brand Door',
      entering: 'Zooming into',
      hoverPrompt: 'Step inside',
      dedicatedLabel: 'Dedicated SportIN Sweden experience',
    },
    community: {
      title: 'Our Creator Community',
      subtitle:
        'Real stories from the Nordic riders, creators, and equestrian models represented by SportIN Sweden',
      meetTitle: 'Meet Our Skurup Studio & Nordic Roster',
      chatTitle: 'Turn every ride and launch into long-term brand trust',
      chatSubtitle:
        'Discover authentic partnerships handled with horsemanship, contractual care, and direct <24h studio coordination from Skurup',
    },
    why: {
      heading: 'Why Riders & Brands Choose SportIN Sweden',
    },
    calculator: {
      title: 'Estimate Your SportIN Partnership Potential',
      subtitle:
        'Switch between Creator Representation earnings and Brand Campaign production estimates powered by real SportIN Sweden benchmarks.',
      forCreatorsBtn: 'For Creators',
      forBrandsBtn: 'For Brands',
      creatorHeading: 'Estimated Monthly Creator Earnings',
      creatorUnit: '/ month',
      followersLabel: 'Total Followers',
      erLabel: 'Avg Engagement Rate (%)',
      campaignsLabel: 'Collaborations / month',
      brandHeading: 'Estimated Campaign Investment',
      brandBudgetUnit: 'total budget',
      creatorsCountLabel: 'Number of creators',
      publishRateLabel: 'Expected publish rate',
      budgetPerCreatorLabel: 'Budget / creator',
      assetsLabel: 'Published Reels/Posts',
      estReachLabel: 'Est. reach',
      costPerReelLabel: 'Cost / published asset',
    },
    reviews: {
      kicker: 'Verified Outcomes · Partner & Rider Testimonials',
      heading: 'Trusted by Nordic Brands & Athletes',
      subtitle:
        'Feedback from the marketing teams, e-commerce founders, and competitive riders who partner with our Skurup studio.',
      tabAll: 'All Reviews',
      tabBrands: 'Brand Partners',
      tabCreators: 'Roster Creators',
    },
    faq: {
      heading: 'What would you like to know?',
      subtitle: 'Key information for creators and brands working with SportIN Sweden.',
      tabGeneral: 'General Questions',
      tabBrands: 'For Brands',
      tabCreators: 'For Creators',
    },
    ctaBanner: {
      heading: 'Ready to scale authentic equestrian & sport collaborations?',
      subtitle:
        'Connect with SportIN Sweden in Skurup — proactive creator management, all-weather UGC, and 2–3 day talent shortlists across Sweden & the Nordics.',
      btnCreator: 'Apply as a Creator',
      btnBrand: 'Launch Brand Brief',
      btnMeeting: 'Book a Meeting',
    },
    footer: {
      tagline: 'Where horsemanship meets measurable performance',
      hqHeading: 'SportIN Sweden · Skurup Headquarters & Legal Info:',
      speakTitle: 'Speak directly with Sofia Wugk Tofält & the Skurup team',
      contactBtn: 'Contact Studio',
      links: {
        home: 'Home',
        about: 'About Us',
        forCreators: 'For Creators',
        forBrands: 'For Brands',
        reviews: 'Reviews',
        calculator: 'ROI Calculator',
        faq: 'FAQ',
        bookMeeting: 'Book a Meeting',
        page404: '404 Page',
      },
    },
    aboutPage: {
      backHome: 'Back to Home',
      eyebrow: 'About SportIN Sweden · MSW Innovation AB',
      headline: 'Built in the Saddle. Engineered for Brand Growth.',
      lead: 'Founded in 2022 in Skurup by elite rider Sofia Wugk Tofält, SportIN Sweden bridges authentic equine culture with conversion-focused digital production and talent protection across Scandinavia.',
      founderRole: 'Founder & Managing Director · Competitive Show Jumper',
      founderQuote:
        '“When a product integration lives naturally inside a real rider’s stable routine, audiences trust it instantly — and horses stay calm on set.”',
      studioLabel: 'Skurup Studio · Annavälla 125',
      pillarsHeading: 'Three Pillars Guiding Every Brief',
      ctaHeading: 'Explore our dedicated doorways or meet the Skurup team',
      ctaSub: 'Reply guaranteed within 24 hours on weekdays.',
      btnBrandDoor: 'Enter For Brands',
      btnCreatorDoor: 'Enter For Creators',
    },
    page404: {
      eyebrow: '... 404 error ...',
      heading: 'Sorry, page not found',
      subtext: 'Go to other sections to learn more about SportIN Sweden',
      homeDesc: 'SportIN Sweden overview, partner brands & showcase',
      aboutDesc: 'Our Skurup agency story, Sofia Wugk Tofält & glass studio',
      creatorsDesc: 'Representation, roster spotlight & UGC collaborations',
      brandsDesc: 'Campaign matching, Equine UGC & 48h talent shortlists',
    },
  },
  Sv: {
    nav: {
      home: 'Hem',
      about: 'Om oss',
      bookMeeting: 'Boka möte',
      chooseLang: 'Välj språk',
      mobileBar: 'SportIN Sweden · Skurups Ridsport- & Sportbyrå',
      mobileBarBtn: 'Boka möte',
    },
    hero: {
      title: 'Där Ridsportens Röster och Varumärken Växer Tillsammans',
      subtitle:
        'Vi representerar 45+ kontrakterade ryttare, UGC-kreatörer och hästvana modeller med 4,8% snittengagemang i över 180 nordiska kampanjer',
      applyCreator: 'Ansök som Kreatör',
      bookBrand: 'Boka Varumärkeskampanj',
      instagram: 'Instagram',
      scrollMore: 'Skurup, Skåne, Sverige',
      partneredWith: 'Partners med nordiska ledare',
    },
    feed: {
      kicker: 'SportIN Sweden · Verifierat Kampanjflöde',
      heading: 'Kliv in i flödet',
      subheading:
        'Se hur SportIN Sweden lanserar ridsport- och livsstilspartners naturligt i nordiska ryttarflöden med mätbar konvertering.',
      cardLabels: ['Snittengagemang', 'Representerad Roster', 'Levererat Material', 'Spårad ROAS'],
      cardDeltas: [
        '6,1% toppresultat vid släpp',
        'Ryttare, UGC & modeller',
        '9:16 Reels & betald media',
        'Equestrian Stockholm-lansering',
      ],
    },
    aboutHome: {
      title: 'Där Hästkunskap Möter Mätbar Effekt',
      subtitle:
        'Grundat 2022 i Skurup av elitryttaren Sofia Wugk Tofält (MSW Innovation AB). Specialiserad talangagentur, UGC-produktion och hästvan casting.',
      forBrandsTag: 'För Varumärken',
      forBrandsTitle: 'Lansera med ryttare som faktiskt konverterar',
      forBrandsDesc:
        'Urval inom 2–3 arbetsdagar, 4,8% snittengagemang och 180+ annonsklara ridsport- och sportproduktioner.',
      forBrandsBtn: 'Utforska För Varumärken',
      forCreatorsTag: 'För Kreatörer',
      forCreatorsTitle: 'Väx din ryttarkarriär med trygghet',
      forCreatorsDesc:
        'Proaktiv pitchning mot nordiska varumärken, +65% avtalstillväxt år 1 och schyssta villkor runt tävlingskalendern.',
      forCreatorsBtn: 'Utforska För Kreatörer',
      fullStoryBtn: 'Upptäck Hela Vår Byrå & Studio',
    },
    kinetic: {
      line1a: 'Förvandla ditt',
      line1b: 'innehåll till',
      line2a: 'intäkter — med',
      line2b: 'kraft från',
      line3: 'SportIN Sweden',
    },
    doors: {
      kicker: 'Två Skräddarsydda Upplevelser · SportIN Sweden',
      heading: 'Öppna dörren in till SportIN Sweden',
      subheading:
        'Klicka på någon av våra 3D-dörrar för att öppna och zooma rakt in i vår upplevelse för kreatörer eller varumärken.',
      door1Eyebrow: 'Dörr 01 · Roster & Talanger',
      door1Title: 'För Kreatörer',
      door1Subtitle: 'Byggd för ryttare, UGC-kreatörer, idrottare och hästvana modeller.',
      door1Cta: 'Öppna Kreatörsdörren',
      door2Eyebrow: 'Dörr 02 · Kampanjer & UGC',
      door2Title: 'För Varumärken',
      door2Subtitle: 'Byggd för ridsport- & sportvarumärken som söker räckvidd, UGC och ROAS.',
      door2Cta: 'Öppna Varumärkesdörren',
      entering: 'Zoomar in i',
      hoverPrompt: 'Kliv in i',
      dedicatedLabel: 'Skräddarsydd SportIN Sweden-upplevelse',
    },
    community: {
      title: 'Vårt Kreatörsnätverk',
      subtitle:
        'Verkliga samarbeten från nordiska ryttare, kreatörer och hästvana modeller hos SportIN Sweden',
      meetTitle: 'Möt Vår Skurup-Studio & Nordiska Roster',
      chatTitle: 'Förvandla varje ridpass och lansering till långsiktigt förtroende',
      chatSubtitle:
        'Upptäck autentiska partnerskap hanterade med hästkunskap, avtalstrygghet och svar inom 24h på vardagar från Skurup',
    },
    why: {
      heading: 'Därför Väljer Ryttare & Varumärken SportIN Sweden',
    },
    calculator: {
      title: 'Beräkna Din Potential med SportIN Sweden',
      subtitle:
        'Växla mellan intäktskalkylator för kreatörer och kampanjestimat för varumärken baserat på verklig data från SportIN Sweden.',
      forCreatorsBtn: 'För Kreatörer',
      forBrandsBtn: 'För Varumärken',
      creatorHeading: 'Beräknad Månadsintäkt för Kreatör',
      creatorUnit: '/ månad',
      followersLabel: 'Antal följare',
      erLabel: 'Snittengagemang (%)',
      campaignsLabel: 'Samarbeten / månad',
      brandHeading: 'Beräknad Kampanjinvestering',
      brandBudgetUnit: 'total budget',
      creatorsCountLabel: 'Antal kreatörer',
      publishRateLabel: 'Förväntad publiceringsgrad',
      budgetPerCreatorLabel: 'Budget / kreatör',
      assetsLabel: 'Publicerade Reels/Inlägg',
      estReachLabel: 'Est. räckvidd',
      costPerReelLabel: 'Kostnad / publicerad video',
    },
    reviews: {
      kicker: 'Verifierade Resultat · Omdömen från Kunder & Ryttare',
      heading: 'Uppskattat av Nordiska Varumärken & Atleter',
      subtitle:
        'Vad marknadschefer, e-handlare och tävlingsryttare säger om att arbeta med vår studio i Skurup.',
      tabAll: 'Alla Omdömen',
      tabBrands: 'Varumärken',
      tabCreators: 'Kreatörer',
    },
    faq: {
      heading: 'Vad vill du veta?',
      subtitle: 'Viktig information för kreatörer och varumärken som samarbetar med SportIN Sweden.',
      tabGeneral: 'Allmänna Frågor',
      tabBrands: 'För Varumärken',
      tabCreators: 'För Kreatörer',
    },
    ctaBanner: {
      heading: 'Redo att skala autentiska samarbeten inom ridsport & sport?',
      subtitle:
        'Kontakta SportIN Sweden i Skurup — proaktiv talent management, UGC i nordiskt väder och träffsäkra urval på 2–3 arbetsdagar.',
      btnCreator: 'Ansök som Kreatör',
      btnBrand: 'Skicka Kampanjbrief',
      btnMeeting: 'Boka Möte',
    },
    footer: {
      tagline: 'Där hästkunskap möter mätbar prestation',
      hqHeading: 'SportIN Sweden · Huvudkontor i Skurup & Bolagsinfo:',
      speakTitle: 'Prata direkt med Sofia Wugk Tofält & teamet i Skurup',
      contactBtn: 'Kontakta Studio',
      links: {
        home: 'Hem',
        about: 'Om oss',
        forCreators: 'För Kreatörer',
        forBrands: 'För Varumärken',
        reviews: 'Omdömen',
        calculator: 'ROI-Kalkylator',
        faq: 'Vanliga Frågor',
        bookMeeting: 'Boka Möte',
        page404: '404-Sida',
      },
    },
    aboutPage: {
      backHome: 'Tillbaka till Hem',
      eyebrow: 'Om SportIN Sweden · MSW Innovation AB',
      headline: 'Född i Sadeln. Byggd för Tillväxt.',
      lead: 'Grundat 2022 i skånska Skurup av elitryttaren Sofia Wugk Tofält. SportIN Sweden förenar äkta hästkunskap med konverterande videoproduktion och trygg talangrepresentation.',
      founderRole: 'Grundare & VD · Tävlingsryttare i hoppning',
      founderQuote:
        '”När ett samarbete lever naturligt i ryttarens verkliga vardag skapas ett förtroende som traditionell annonsering aldrig kan köpa — och hästarna förblir lugna framför kameran.”',
      studioLabel: 'Skurup Studio · Annavälla 125',
      pillarsHeading: 'Tre Grundpelare i Varje Samarbete',
      ctaHeading: 'Kliv in genom våra portaler eller kontakta Skurup-teamet',
      ctaSub: 'Svar garanterat inom 24 timmar på vardagar.',
      btnBrandDoor: 'Gå till För Varumärken',
      btnCreatorDoor: 'Gå till För Kreatörer',
    },
    page404: {
      eyebrow: '... 404-fel ...',
      heading: 'Sidan kunde inte hittas',
      subtext: 'Gå till andra sektioner för att läsa mer om SportIN Sweden',
      homeDesc: 'Översikt, partnervarumärken & kampanjflöde',
      aboutDesc: 'Vår historia i Skurup, Sofia Wugk Tofält & studio',
      creatorsDesc: 'Management, roster & UGC-samarbeten',
      brandsDesc: 'Kampanjmatchning, ridsport-UGC & urval på 48h',
    },
  },
  Da: {
    nav: {
      home: 'Hjem',
      about: 'Om os',
      bookMeeting: 'Book et møde',
      chooseLang: 'Vælg sprog',
      mobileBar: 'SportIN Sweden · Nordisk Ridesports- & Sportsbureau',
      mobileBarBtn: 'Book møde',
    },
    hero: {
      title: 'Hvor Ridesportens Stemmer og Brands Vokser Sammen',
      subtitle:
        'Vi repræsenterer 45+ ryttere, UGC-skabere og hestevante modeller med 4,8% gennemsnitligt engagement på tværs af 180+ nordiske kampagner',
      applyCreator: 'Ansøg som Skaber',
      bookBrand: 'Book Brandkampagne',
      instagram: 'Instagram',
      scrollMore: 'Skurup, Skåne, Sverige',
      partneredWith: 'Partnere med nordiske ledere',
    },
    feed: {
      kicker: 'SportIN Sweden · Verificeret Kampagnefeed',
      heading: 'Træd ind i feedet',
      subheading:
        'Se hvordan SportIN Sweden lancerer ridesports- og livsstilspartnere naturligt i nordiske rytterfeeds med målbar konvertering.',
      cardLabels: ['Snit Engagement', 'Repræsenteret Roster', 'Leverede Assets', 'Sporet ROAS'],
      cardDeltas: [
        '6,1% peak kampagne',
        'Ryttere, UGC & modeller',
        '9:16 Reels & betalt social',
        'Equestrian Stockholm',
      ],
    },
    aboutHome: {
      title: 'Hvor Hestekundskab Møder Målbar Performance',
      subtitle:
        'Grundlagt i 2022 i Skurup af eliterytter Sofia Wugk Tofält (MSW Innovation AB). Specialiseret talentagentur, UGC-produktion og hestevant casting.',
      forBrandsTag: 'For Brands',
      forBrandsTitle: 'Lancer med ryttere der skaber konverteringer',
      forBrandsDesc:
        'Shortlister på 2–3 hverdage, 4,8% snit engagement og 180+ annonceklare videoer og billeder.',
      forBrandsBtn: 'Udforsk For Brands',
      forCreatorsTag: 'For Skabere',
      forCreatorsTitle: 'Vækst din rytterkarriere med beskyttelse',
      forCreatorsDesc:
        'Proaktiv pitch til nordiske brands, +65% vækst i kontraktsværdi år 1 og retfærdige vilkår.',
      forCreatorsBtn: 'Udforsk For Skabere',
      fullStoryBtn: 'Oplev Hele Vores Studio & Historie',
    },
    kinetic: {
      line1a: 'Forvandl dit',
      line1b: 'indhold til',
      line2a: 'indtægt — drevet',
      line2b: 'af',
      line3: 'SportIN Sweden',
    },
    doors: {
      kicker: 'To Dedikerede Oplevelser · SportIN Sweden',
      heading: 'Åbn din dør ind til SportIN Sweden',
      subheading:
        'Klik på én af de to 3D-døre for at åbne og zoome direkte ind i oplevelsen for skabere eller brands.',
      door1Eyebrow: 'Dør 01 · Roster & Talent',
      door1Title: 'For Skabere',
      door1Subtitle: 'Skabt til ryttere, UGC-specialister, atleter og hestevante modeller.',
      door1Cta: 'Åbn Skaberdøren',
      door2Eyebrow: 'Dør 02 · Kampagner & UGC',
      door2Title: 'For Brands',
      door2Subtitle: 'Skabt til ridesports- og sportsbrands der søger rækkevidde, UGC og ROAS.',
      door2Cta: 'Åbn Branddøren',
      entering: 'Zoomer ind i',
      hoverPrompt: 'Træd ind i',
      dedicatedLabel: 'Dedikeret SportIN Sweden-oplevelse',
    },
    community: {
      title: 'Vores Skaberfællesskab',
      subtitle: 'Ægte historier fra de nordiske ryttere og modeller hos SportIN Sweden',
      meetTitle: 'Mød Vores Skurup-Studio & Nordiske Roster',
      chatTitle: 'Forvandl hvert ridt og lancering til langsigtet brandtillid',
      chatSubtitle:
        'Autentiske partnerskaber styret med hesteforstand, aftalesikkerhed og <24t svartid fra Skurup',
    },
    why: {
      heading: 'Derfor Vælger Ryttere & Brands SportIN Sweden',
    },
    calculator: {
      title: 'Beregn Dit Partnerskabspotentiale',
      subtitle:
        'Skift mellem indtægtsberegner for skabere og kampagnebudget for brands baseret på rigtige data fra SportIN Sweden.',
      forCreatorsBtn: 'For Skabere',
      forBrandsBtn: 'For Brands',
      creatorHeading: 'Estimeret Månedlig Indtægt',
      creatorUnit: '/ måned',
      followersLabel: 'Antal følgere',
      erLabel: 'Gns. engagement (%)',
      campaignsLabel: 'Samarbejder / måned',
      brandHeading: 'Estimeret Kampagneinvestering',
      brandBudgetUnit: 'samlet budget',
      creatorsCountLabel: 'Antal skabere',
      publishRateLabel: 'Forventet publicering',
      budgetPerCreatorLabel: 'Budget / skaber',
      assetsLabel: 'Publicerede Reels/Opslag',
      estReachLabel: 'Est. rækkevidde',
      costPerReelLabel: 'Pris / publiceret video',
    },
    reviews: {
      kicker: 'Verificerede Resultater · Anmeldelser',
      heading: 'Betroet af Nordiske Brands & Atleter',
      subtitle: 'Hvad marketingteams og ryttere siger om samarbejdet med vores studio i Skurup.',
      tabAll: 'Alle Anmeldelser',
      tabBrands: 'Brandpartnere',
      tabCreators: 'Skabere',
    },
    faq: {
      heading: 'Hvad vil du gerne vide?',
      subtitle: 'Vigtig information for skabere og brands hos SportIN Sweden.',
      tabGeneral: 'Generelle Spørgsmål',
      tabBrands: 'For Brands',
      tabCreators: 'For Skabere',
    },
    ctaBanner: {
      heading: 'Klar til at skalere autentiske ridesports- & sportssamarbejder?',
      subtitle:
        'Kontakt SportIN Sweden i Skurup — proaktiv talentledelse, al slags vejr UGC og hurtig shortlist på 2–3 hverdage.',
      btnCreator: 'Ansøg som Skaber',
      btnBrand: 'Send Brandbrief',
      btnMeeting: 'Book Møde',
    },
    footer: {
      tagline: 'Hvor hestekundskab møder målbar performance',
      hqHeading: 'SportIN Sweden · Hovedkontor i Skurup & Info:',
      speakTitle: 'Tal direkte med Sofia Wugk Tofält & teamet i Skurup',
      contactBtn: 'Kontakt Studio',
      links: {
        home: 'Hjem',
        about: 'Om os',
        forCreators: 'For Skabere',
        forBrands: 'For Brands',
        reviews: 'Anmeldelser',
        calculator: 'ROI-Beregner',
        faq: 'FAQ',
        bookMeeting: 'Book Møde',
        page404: '404 Side',
      },
    },
    aboutPage: {
      backHome: 'Tilbage til Hjem',
      eyebrow: 'Om SportIN Sweden · MSW Innovation AB',
      headline: 'Bygget i Sadlen. Designet til Brandvækst.',
      lead: 'Grundlagt i 2022 i Skurup af eliterytter Sofia Wugk Tofält. Vi forbinder ægte ridekultur med konverterende digital produktion.',
      founderRole: 'Grundlægger & CEO · Elitespringrytter',
      founderQuote:
        '“Når produktet indgår naturligt i en rytters rigtige staldhverdag, skaber det en troværdighed, som almindelige annoncer aldrig kan købe.”',
      studioLabel: 'Skurup Studio · Annavälla 125',
      pillarsHeading: 'Tre Søjler Bag Hvert Brief',
      ctaHeading: 'Udforsk vores portaler eller mød teamet i Skurup',
      ctaSub: 'Svar garanteret inden for 24 timer på hverdage.',
      btnBrandDoor: 'Gå til For Brands',
      btnCreatorDoor: 'Gå til For Skabere',
    },
    page404: {
      eyebrow: '... 404 fejl ...',
      heading: 'Siden blev ikke fundet',
      subtext: 'Gå til andre sektioner for at lære mere om SportIN Sweden',
      homeDesc: 'Forside, partnerbrands & bureauoverblik',
      aboutDesc: 'Vores historie i Skurup & Sofia Wugk Tofält',
      creatorsDesc: 'Repræsentation, roster & UGC-samarbejder',
      brandsDesc: 'Kampagnematching, UGC & 48t shortlist',
    },
  },
  No: {
    nav: {
      home: 'Hjem',
      about: 'Om oss',
      bookMeeting: 'Book møte',
      chooseLang: 'Velg språk',
      mobileBar: 'SportIN Sweden · Nordisk Heste- & Sportsbyrå',
      mobileBarBtn: 'Book møte',
    },
    hero: {
      title: 'Der Hestesportens Stemmer og Merkevarer Vokser Sammen',
      subtitle:
        'Vi representerer 45+ kontraktsryttere, UGC-skapere og hestevante modeller med 4,8% snittengasjement på over 180 nordiske kampanjer',
      applyCreator: 'Søk som Skaper',
      bookBrand: 'Book Merkevarekampanje',
      instagram: 'Instagram',
      scrollMore: 'Skurup, Skåne, Sverige',
      partneredWith: 'Partnere med nordiske ledere',
    },
    feed: {
      kicker: 'SportIN Sweden · Verifisert Kampanjefeed',
      heading: 'Steg inn i feeden',
      subheading:
        'Se hvordan SportIN Sweden lanserer heste- og livsstilspartnere naturlig i nordiske rytterfeeder med målbar konvertering.',
      cardLabels: ['Snitt Engasjement', 'Representert Roster', 'Leverte Assets', 'Sporet ROAS'],
      cardDeltas: [
        '6,1% toppresultat',
        'Ryttere, UGC & modeller',
        '9:16 Reels & betalt sosial',
        'Equestrian Stockholm',
      ],
    },
    aboutHome: {
      title: 'Der Hestekunnskap Møter Målbar Effekt',
      subtitle:
        'Grunnlagt i 2022 i Skurup av eliterytter Sofia Wugk Tofält (MSW Innovation AB). Spesialisert talentbyrå, UGC-produksjon og hestevant casting.',
      forBrandsTag: 'For Merkevarer',
      forBrandsTitle: 'Lanser med ryttere som faktisk konverterer',
      forBrandsDesc:
        'Kandidatliste på 2–3 virkedager, 4,8% snittengasjement og 180+ annonseklare heste- og sportsfiler.',
      forBrandsBtn: 'Utforsk For Merkevarer',
      forCreatorsTag: 'For Skapere',
      forCreatorsTitle: 'Bygg din rytterkarriere med trygghet',
      forCreatorsDesc:
        'Proaktiv pitching mot nordiske merkevarer, +65% økning i kontraktsverdi år 1 og rettferdige vilkår.',
      forCreatorsBtn: 'Utforsk For Skapere',
      fullStoryBtn: 'Oppdag Hele Vårt Byrå & Studio',
    },
    kinetic: {
      line1a: 'Gjør ditt',
      line1b: 'innhold til',
      line2a: 'inntekt — drevet',
      line2b: 'av',
      line3: 'SportIN Sweden',
    },
    doors: {
      kicker: 'To Skreddersydde Opplevelser · SportIN Sweden',
      heading: 'Åpne døren inn til SportIN Sweden',
      subheading:
        'Klikk på én av de to 3D-dørene for å åpne og zoome direkte inn i opplevelsen for skapere eller merkevarer.',
      door1Eyebrow: 'Dør 01 · Roster & Talent',
      door1Title: 'For Skapere',
      door1Subtitle: 'Bygget for ryttere, UGC-spesialister, utøvere og hestevante modeller.',
      door1Cta: 'Åpne Skaperdøren',
      door2Eyebrow: 'Dør 02 · Kampanjer & UGC',
      door2Title: 'For Merkevarer',
      door2Subtitle: 'Bygget for heste- og sportsmerker som ønsker rekkevidde, UGC og ROAS.',
      door2Cta: 'Åpne Merkevaredøren',
      entering: 'Zoomer inn i',
      hoverPrompt: 'Trå inn i',
      dedicatedLabel: 'Skreddersydd SportIN Sweden-opplevelse',
    },
    community: {
      title: 'Vårt Skapernettverk',
      subtitle: 'Ekte historier fra nordiske ryttere og modeller representert av SportIN Sweden',
      meetTitle: 'Møt Vårt Skurup-Studio & Nordiske Roster',
      chatTitle: 'Gjør hvert ritt og lansering til langsiktig tillit',
      chatSubtitle:
        'Autentiske partnerskap ledet med hesteforstand, kontraktssikkerhet og <24t responstid fra Skurup',
    },
    why: {
      heading: 'Derfor Velger Ryttere & Merkevarer SportIN Sweden',
    },
    calculator: {
      title: 'Beregn Ditt Partnerskapspotensial',
      subtitle:
        'Bytt mellom inntektskalkulator for skapere og kampanjeestimat for merkevarer drevet av ekte SportIN-tall.',
      forCreatorsBtn: 'For Skapere',
      forBrandsBtn: 'For Merkevarer',
      creatorHeading: 'Estimert Månedlig Inntekt',
      creatorUnit: '/ måned',
      followersLabel: 'Antall følgere',
      erLabel: 'Snitt engasjement (%)',
      campaignsLabel: 'Samarbeid / måned',
      brandHeading: 'Estimert Kampanjeinvestering',
      brandBudgetUnit: 'totalbudsjett',
      creatorsCountLabel: 'Antall skapere',
      publishRateLabel: 'Forventet publisering',
      budgetPerCreatorLabel: 'Budsjett / skaper',
      assetsLabel: 'Publiserte Reels/Innlegg',
      estReachLabel: 'Est. rekkevidde',
      costPerReelLabel: 'Kostnad / publisert video',
    },
    reviews: {
      kicker: 'Verifiserte Resultater · Tilbakemeldinger',
      heading: 'Stolt på av Nordiske Merkevarer & Utøvere',
      subtitle: 'Hva markedsteam og konkurranseryttere sier om å jobbe med studioet i Skurup.',
      tabAll: 'Alle Omtaler',
      tabBrands: 'Merkevarer',
      tabCreators: 'Skapere',
    },
    faq: {
      heading: 'Hva vil du vite?',
      subtitle: 'Nøkkelinformasjon for skapere og merkevarer hos SportIN Sweden.',
      tabGeneral: 'Generelle Spørsmål',
      tabBrands: 'For Merkevarer',
      tabCreators: 'For Skapere',
    },
    ctaBanner: {
      heading: 'Klar for å skalere ekte heste- & sportssamarbeid?',
      subtitle:
        'Ta kontakt med SportIN Sweden i Skurup — proaktiv talentledelse, allværs-UGC og shortlist på 2–3 dager.',
      btnCreator: 'Søk som Skaper',
      btnBrand: 'Send Kampanjebrief',
      btnMeeting: 'Book Møte',
    },
    footer: {
      tagline: 'Der hestekunnskap møter målbar ytelse',
      hqHeading: 'SportIN Sweden · Hovedkontor i Skurup & Info:',
      speakTitle: 'Snakk direkte med Sofia Wugk Tofält & Skurup-teamet',
      contactBtn: 'Kontakt Studio',
      links: {
        home: 'Hjem',
        about: 'Om oss',
        forCreators: 'For Skapere',
        forBrands: 'For Merkevarer',
        reviews: 'Omtaler',
        calculator: 'ROI-Kalkulator',
        faq: 'FAQ',
        bookMeeting: 'Book Møte',
        page404: '404 Side',
      },
    },
    aboutPage: {
      backHome: 'Tilbake til Hjem',
      eyebrow: 'Om SportIN Sweden · MSW Innovation AB',
      headline: 'Skapt i Salen. Bygget for Vekst.',
      lead: 'Grunnlagt i 2022 i Skurup av eliterytter Sofia Wugk Tofält. Vi forener ekte ridekultur med konverterende digital produksjon.',
      founderRole: 'Grunnlegger & Daglig Leder · Sprangrytter',
      founderQuote:
        '«Når produktet lever naturlig i en rytters virkelige stallhverdag, oppstår en tillit som vanlig reklame ikke kan kjøpe.»',
      studioLabel: 'Skurup Studio · Annavälla 125',
      pillarsHeading: 'Tre Pilarer i Hver Kampanje',
      ctaHeading: 'Utforsk portalene eller møt teamet vårt i Skurup',
      ctaSub: 'Svar garantert innen 24 timer på hverdager.',
      btnBrandDoor: 'Gå til For Merkevarer',
      btnCreatorDoor: 'Gå til For Skapere',
    },
    page404: {
      eyebrow: '... 404 feil ...',
      heading: 'Beklager, siden finnes ikke',
      subtext: 'Gå til andre seksjoner for å lære mer om SportIN Sweden',
      homeDesc: 'Oversikt, partnermerker & byråpresentasjon',
      aboutDesc: 'Vår historie i Skurup & Sofia Wugk Tofält',
      creatorsDesc: 'Representasjon, roster & UGC-samarbeid',
      brandsDesc: 'Kampanjematching, UGC & 48t kandidatliste',
    },
  },
  De: {
    nav: {
      home: 'Start',
      about: 'Über uns',
      bookMeeting: 'Termin buchen',
      chooseLang: 'Sprache wählen',
      mobileBar: 'SportIN Sweden · Reitsport- & Sportagentur Skurup',
      mobileBarBtn: 'Termin',
    },
    hero: {
      title: 'Wo Reitsport-Stimmen und Marken Gemeinsam Wachsen',
      subtitle:
        'Wir vertreten 45+ unter Vertrag stehende Reiter, UGC-Creator und pferdeerfahrene Models mit 4,8% Engagement über 180+ nordische Kampagnen',
      applyCreator: 'Als Creator bewerben',
      bookBrand: 'Kampagne anfragen',
      instagram: 'Instagram',
      scrollMore: 'Skurup, Skåne, Schweden',
      partneredWith: 'Partner führender Marken',
    },
    feed: {
      kicker: 'SportIN Sweden · Verifizierter Kampagnen-Feed',
      heading: 'Einblick in den Feed',
      subheading:
        'Erleben Sie, wie SportIN Sweden Reitsport- und Lifestyle-Partner nativ und messbar in nordischen Reiter-Feeds platziert.',
      cardLabels: ['Ø Engagement', 'Exklusiver Kader', 'Gelieferte Assets', 'Gemessener ROAS'],
      cardDeltas: [
        '6,1% Spitzenwert beim Launch',
        'Reiter, UGC & Models',
        '9:16 Reels & Paid Social',
        'Equestrian Stockholm Launch',
      ],
    },
    aboutHome: {
      title: 'Wo Horsemanship auf Messbare Performance Trifft',
      subtitle:
        '2022 in Skurup von Spitzenreiterin Sofia Wugk Tofält gegründet (MSW Innovation AB). Talentmanagement, UGC-Produktion & pferdeerfahrenes Casting.',
      forBrandsTag: 'Für Marken',
      forBrandsTitle: 'Kampagnen mit Reitern, die wirklich konvertieren',
      forBrandsDesc:
        'Shortlists in 2–3 Werktagen, 4,8% durchschnittliches Engagement und über 180 kampagnenbereite Video- & Bildassets.',
      forBrandsBtn: 'Für Marken entdecken',
      forCreatorsTag: 'Für Creator',
      forCreatorsTitle: 'Reiterkarriere gezielt & geschützt ausbauen',
      forCreatorsDesc:
        'Proaktives Marken-Pitching, +65% Vertragswachstum im ersten Jahr und Verträge passend zum Turnierkalender.',
      forCreatorsBtn: 'Für Creator entdecken',
      fullStoryBtn: 'Unsere Agentur & Studio entdecken',
    },
    kinetic: {
      line1a: 'Verwandle deinen',
      line1b: 'Content in',
      line2a: 'Erfolg — begleitet',
      line2b: 'von',
      line3: 'SportIN Sweden',
    },
    doors: {
      kicker: 'Zwei Maßgeschneiderte Welten · SportIN Sweden',
      heading: 'Öffnen Sie Ihre Tür zu SportIN Sweden',
      subheading:
        'Klicken Sie auf eines der 3D-Portale, um direkt in den maßgeschneiderten Bereich für Creator oder Marken einzutreten.',
      door1Eyebrow: 'Tür 01 · Roster & Talente',
      door1Title: 'Für Creator',
      door1Subtitle: 'Für Reiter, UGC-Spezialisten, Athleten und pferdeerfahrene Models.',
      door1Cta: 'Creator-Tür öffnen',
      door2Eyebrow: 'Tür 02 · Kampagnen & UGC',
      door2Title: 'Für Marken',
      door2Subtitle: 'Für Reitsport- & Sportmarken mit Fokus auf Reichweite, UGC und ROAS.',
      door2Cta: 'Marken-Tür öffnen',
      entering: 'Eintritt in',
      hoverPrompt: 'Betreten:',
      dedicatedLabel: 'Exklusiver SportIN Sweden Bereich',
    },
    community: {
      title: 'Unsere Creator-Community',
      subtitle: 'Echte Einblicke der nordischen Reiter und Models bei SportIN Sweden',
      meetTitle: 'Unser Studio in Skurup & der Nordische Kader',
      chatTitle: 'Aus jedem Ritt und Launch langfristiges Markenvertrauen schaffen',
      chatSubtitle:
        'Authentische Kooperationen mit echtem Stall-Know-how, klaren Verträgen und <24h Antwortzeit aus Skurup',
    },
    why: {
      heading: 'Warum Reiter & Marken SportIN Sweden Wählen',
    },
    calculator: {
      title: 'Partnerschafts-Potenzial Berechnen',
      subtitle:
        'Wechseln Sie zwischen Creator-Honorarprognose und Marken-Kampagnenbudget auf Basis realer SportIN Sweden Kennzahlen.',
      forCreatorsBtn: 'Für Creator',
      forBrandsBtn: 'Für Marken',
      creatorHeading: 'Geschätztes Monatseinkommen',
      creatorUnit: '/ Monat',
      followersLabel: 'Follower insgesamt',
      erLabel: 'Ø Engagement-Rate (%)',
      campaignsLabel: 'Kampagnen / Monat',
      brandHeading: 'Geschätztes Kampagnenbudget',
      brandBudgetUnit: 'Gesamtbudget',
      creatorsCountLabel: 'Anzahl Creator',
      publishRateLabel: 'Erwartete Veröffentlichungsrate',
      budgetPerCreatorLabel: 'Budget / Creator',
      assetsLabel: 'Veröffentlichte Reels/Posts',
      estReachLabel: 'Geschätzte Reichweite',
      costPerReelLabel: 'Kosten / Asset',
    },
    reviews: {
      kicker: 'Verifizierte Ergebnisse · Kunden- & Reiterstimmen',
      heading: 'Vertraut von Nordischen Marken & Athleten',
      subtitle: 'Was Marketingteams und Turnierreiter über die Zusammenarbeit mit Skurup sagen.',
      tabAll: 'Alle Bewertungen',
      tabBrands: 'Markenpartner',
      tabCreators: 'Creator',
    },
    faq: {
      heading: 'Was möchten Sie wissen?',
      subtitle: 'Wichtige Antworten für Creator und Marken bei SportIN Sweden.',
      tabGeneral: 'Allgemeine Fragen',
      tabBrands: 'Für Marken',
      tabCreators: 'Für Creator',
    },
    ctaBanner: {
      heading: 'Bereit für authentische Reitsport- & Sportkooperationen?',
      subtitle:
        'Verbinden Sie sich mit SportIN Sweden in Skurup — Talentmanagement, Allwetter-UGC und Shortlists in 2–3 Werktagen.',
      btnCreator: 'Als Creator bewerben',
      btnBrand: 'Briefing senden',
      btnMeeting: 'Termin buchen',
    },
    footer: {
      tagline: 'Wo Horsemanship auf messbare Performance trifft',
      hqHeading: 'SportIN Sweden · Hauptsitz Skurup & Unternehmensdaten:',
      speakTitle: 'Sprechen Sie direkt mit Sofia Wugk Tofält & dem Team in Skurup',
      contactBtn: 'Studio kontaktieren',
      links: {
        home: 'Start',
        about: 'Über uns',
        forCreators: 'Für Creator',
        forBrands: 'Für Marken',
        reviews: 'Bewertungen',
        calculator: 'ROI-Rechner',
        faq: 'FAQ',
        bookMeeting: 'Termin buchen',
        page404: '404 Seite',
      },
    },
    aboutPage: {
      backHome: 'Zurück zum Start',
      eyebrow: 'Über SportIN Sweden · MSW Innovation AB',
      headline: 'Im Sattel Gewachsen. Auf Wachstum Gebaut.',
      lead: '2022 von Spitzenreiterin Sofia Wugk Tofält in Skurup gegründet. Wir verbinden authentische Reitkultur mit datengetriebener Videoproduktion.',
      founderRole: 'Gründerin & Geschäftsführerin · Turnierreiterin',
      founderQuote:
        '„Wenn Produkte natürlich im echten Stallalltag gezeigt werden, entsteht Vertrauen — und die Pferde bleiben entspannt vor der Kamera.“',
      studioLabel: 'Studio Skurup · Annavälla 125',
      pillarsHeading: 'Drei Säulen Jedes Briefings',
      ctaHeading: 'Entdecken Sie unsere Bereiche oder sprechen Sie mit Skurup',
      ctaSub: 'Antwort werktags innerhalb von 24 Stunden garantiert.',
      btnBrandDoor: 'Zu Für Marken',
      btnCreatorDoor: 'Zu Für Creator',
    },
    page404: {
      eyebrow: '... 404 Fehler ...',
      heading: 'Seite nicht gefunden',
      subtext: 'Wechseln Sie zu anderen Bereichen von SportIN Sweden',
      homeDesc: 'Übersicht, Markenpartner & Agenturprofil',
      aboutDesc: 'Unsere Geschichte in Skurup & Sofia Wugk Tofält',
      creatorsDesc: 'Management, Kader & UGC-Produktionen',
      brandsDesc: 'Kampagnen-Matching, Reitsport-UGC & Shortlist in 48h',
    },
  },
  Nl: {
    nav: {
      home: 'Home',
      about: 'Over ons',
      bookMeeting: 'Plan gesprek',
      chooseLang: 'Kies taal',
      mobileBar: 'SportIN Sweden · Paardensport- & Sportbureau Skurup',
      mobileBarBtn: 'Afspraak',
    },
    hero: {
      title: 'Waar Ruiters en Merken Samen Groeien',
      subtitle:
        'Wij vertegenwoordigen 45+ gecontracteerde ruiters, UGC-makers en paardervaren modellen met 4,8% betrokkenheid in 180+ campagnes',
      applyCreator: 'Meld je aan als Maker',
      bookBrand: 'Boek Merkcampagne',
      instagram: 'Instagram',
      scrollMore: 'Skurup, Skåne, Zweden',
      partneredWith: 'Partners met Scandinavische merken',
    },
    feed: {
      kicker: 'SportIN Sweden · Geverifieerde Campagnefeed',
      heading: 'Stap in de feed',
      subheading:
        'Ontdek hoe SportIN Sweden paardensport- en lifestylemerken authentiek lanceert met meetbare conversie.',
      cardLabels: ['Gem. Engagement', 'Vertegenwoordigd Roster', 'Geleverde Assets', 'Gemeten ROAS'],
      cardDeltas: [
        '6,1% piek bij lancering',
        'Ruiters, UGC & modellen',
        '9:16 Reels & paid social',
        'Equestrian Stockholm drop',
      ],
    },
    aboutHome: {
      title: 'Waar Paardenkennis Meetbare Prestaties Ontmoet',
      subtitle:
        'Opgericht in 2022 in Skurup door topruiter Sofia Wugk Tofält (MSW Innovation AB). Talentmanagement, UGC-productie & paardervaren casting.',
      forBrandsTag: 'Voor Merken',
      forBrandsTitle: 'Lanceer met ruiters die echt converteren',
      forBrandsDesc:
        'Shortlist binnen 2–3 werkdagen, 4,8% gem. betrokkenheid en 180+ advertentieklare video’s.',
      forBrandsBtn: 'Ontdek Voor Merken',
      forCreatorsTag: 'Voor Makers',
      forCreatorsTitle: 'Laat je carrière veilig groeien',
      forCreatorsDesc:
        'Proactieve merk-pitches, +65% contractgroei in jaar 1 en eerlijke voorwaarden rond jouw wedstrijdkalender.',
      forCreatorsBtn: 'Ontdek Voor Makers',
      fullStoryBtn: 'Ontdek Ons Bureau & Studio',
    },
    kinetic: {
      line1a: 'Verander jouw',
      line1b: 'content in',
      line2a: 'inkomen — ondersteund',
      line2b: 'door',
      line3: 'SportIN Sweden',
    },
    doors: {
      kicker: 'Twee Toegewijde Portalen · SportIN Sweden',
      heading: 'Open jouw deur naar SportIN Sweden',
      subheading:
        'Klik op één van beide 3D-deuren om open te zwaaien en direct in de ervaring voor makers of merken te stappen.',
      door1Eyebrow: 'Deur 01 · Roster & Talent',
      door1Title: 'Voor Makers',
      door1Subtitle: 'Voor ruiters, UGC-specialisten, atleten en paardervaren modellen.',
      door1Cta: 'Open Makersdeur',
      door2Eyebrow: 'Deur 02 · Campagnes & UGC',
      door2Title: 'Voor Merken',
      door2Subtitle: 'Voor merken die bereik, conversiegerichte UGC en ROAS zoeken.',
      door2Cta: 'Open Merkendeur',
      entering: 'Zoomen naar',
      hoverPrompt: 'Stap binnen bij',
      dedicatedLabel: 'Exclusieve SportIN Sweden ervaring',
    },
    community: {
      title: 'Onze Makerscommunity',
      subtitle: 'Echte verhalen van Scandinavische ruiters en modellen bij SportIN Sweden',
      meetTitle: 'Maak kennis met Studio Skurup & ons Roster',
      chatTitle: 'Verander elke rit en lancering in langdurig merkvertrouwen',
      chatSubtitle:
        'Authentieke samenwerkingen met echte paardenkennis, sterke contracten en <24u reactie vanuit Skurup',
    },
    why: {
      heading: 'Waarom Ruiters & Merken Kiezen voor SportIN Sweden',
    },
    calculator: {
      title: 'Bereken Jouw SportIN Potentieel',
      subtitle:
        'Schakel tussen opbrengstprognose voor makers en campagnebudget voor merken op basis van echte cijfers.',
      forCreatorsBtn: 'Voor Makers',
      forBrandsBtn: 'Voor Merken',
      creatorHeading: 'Geschat Maandelijks Inkomen',
      creatorUnit: '/ maand',
      followersLabel: 'Aantal volgers',
      erLabel: 'Gem. engagement (%)',
      campaignsLabel: 'Samenwerkingen / maand',
      brandHeading: 'Geschatte Campagne-investering',
      brandBudgetUnit: 'totaalbudget',
      creatorsCountLabel: 'Aantal makers',
      publishRateLabel: 'Verwacht publicatiepercentage',
      budgetPerCreatorLabel: 'Budget / maker',
      assetsLabel: 'Gepubliceerde Reels/Posts',
      estReachLabel: 'Geschat bereik',
      costPerReelLabel: 'Kosten / video',
    },
    reviews: {
      kicker: 'Bewezen Resultaten · Ervaringen',
      heading: 'Vertrouwd door Scandinavische Merken & Sporters',
      subtitle: 'Wat marketingteams en ruiters zeggen over werken met onze studio in Skurup.',
      tabAll: 'Alle Reviews',
      tabBrands: 'Merken',
      tabCreators: 'Makers',
    },
    faq: {
      heading: 'Wat wil je weten?',
      subtitle: 'Belangrijke antwoorden voor makers en merken bij SportIN Sweden.',
      tabGeneral: 'Algemene Vragen',
      tabBrands: 'Voor Merken',
      tabCreators: 'Voor Makers',
    },
    ctaBanner: {
      heading: 'Klaar om authentieke paarden- & sportsamenwerkingen te schalen?',
      subtitle:
        'Neem contact op met SportIN Sweden in Skurup — proactief talentmanagement, UGC in alle weersomstandigheden en shortlist binnen 2–3 dagen.',
      btnCreator: 'Aanmelden als Maker',
      btnBrand: 'Stuur Briefing',
      btnMeeting: 'Plan Gesprek',
    },
    footer: {
      tagline: 'Waar paardenkennis meetbare prestaties ontmoet',
      hqHeading: 'SportIN Sweden · Hoofdkantoor Skurup & Gegevens:',
      speakTitle: 'Spreek direct met Sofia Wugk Tofält & het team in Skurup',
      contactBtn: 'Contact Studio',
      links: {
        home: 'Home',
        about: 'Over ons',
        forCreators: 'Voor Makers',
        forBrands: 'Voor Merken',
        reviews: 'Reviews',
        calculator: 'ROI Calculator',
        faq: 'FAQ',
        bookMeeting: 'Plan Gesprek',
        page404: '404 Pagina',
      },
    },
    aboutPage: {
      backHome: 'Terug naar Home',
      eyebrow: 'Over SportIN Sweden · MSW Innovation AB',
      headline: 'Gebouwd in het Zadel. Ontworpen voor Groei.',
      lead: 'Opgericht in 2022 in Skurup door topruiter Sofia Wugk Tofält. Wij verbinden authentieke paardensportcultuur met hoogconverterende productie.',
      founderRole: 'Oprichter & Directeur · Springruiter',
      founderQuote:
        '“Wanneer een product natuurlijk meebeweegt in de dagelijkse stalroutine, gelooft het publiek het direct — en blijven paarden ontspannen op de set.”',
      studioLabel: 'Studio Skurup · Annavälla 125',
      pillarsHeading: 'Drie Pijlers Achter Elke Campagne',
      ctaHeading: 'Verken onze portalen of spreek ons team in Skurup',
      ctaSub: 'Antwoord binnen 24 uur op werkdagen gegarandeerd.',
      btnBrandDoor: 'Naar Voor Merken',
      btnCreatorDoor: 'Naar Voor Makers',
    },
    page404: {
      eyebrow: '... 404 fout ...',
      heading: 'Pagina niet gevonden',
      subtext: 'Ga naar andere secties voor meer informatie over SportIN Sweden',
      homeDesc: 'Overzicht, merkpartners & bureauprofiel',
      aboutDesc: 'Ons verhaal in Skurup & Sofia Wugk Tofält',
      creatorsDesc: 'Management, roster & UGC-producties',
      brandsDesc: 'Campagnematching, UGC & shortlist binnen 48u',
    },
  },
};

interface LanguageContextValue {
  lang: LangCode;
  setLang: (code: LangCode) => void;
  t: SiteCopy;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'En',
  setLang: () => {},
  t: COPY.En,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>(() => {
    try {
      const saved = localStorage.getItem('sportin_lang') as LangCode | null;
      if (saved && saved in COPY) return saved;
    } catch {
      // ignore
    }
    return 'En';
  });

  const setLang = (code: LangCode) => {
    setLangState(code);
    try {
      localStorage.setItem('sportin_lang', code);
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const opt = LANGUAGE_OPTIONS.find((o) => o.code === lang);
    if (opt) {
      document.documentElement.lang = opt.htmlLang;
    }
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
