import { MEDIA_ASSETS } from './media';

/**
 * ============================================================================
 * TREES OF PEACE AFRICA — MASTER CONTENT FILE (V1)
 * ============================================================================
 * Edit text, annual impact metrics, reflections, image paths, founders, and
 * giving links here—or use the built-in visual editor at `/admin` (passcode:
 * `topafrica2012`) to update content live and export a fresh copy of this file.
 *
 * CLIENT PHOTO SWAP GUIDE (drop real photos into `/public/images/` and update paths):
 * - Logo (active):                  /images/Trees of Peace Africa Logo.png
 * - Educational Equity:             /images/Children Support.JPG
 * - Women's Empowerment:            /images/Women Tailoring Project.jpg
 * - Conflict Transformation:        /images/Conflict Transformation Training.jpg
 * - Environmental & Water Justice:  /images/Tree Planting.JPG
 * - Community Centre (Foundation):  /images/Community Centre foundation - Copy.png
 * - Lance Muteyo (Founder):         /images/Lance Muteyo Profile Pic.JPG
 * - Christina Muteyo (Co-Founder):  /images/Christina Muteyo.jpg
 * ============================================================================
 */

export interface ReflectionPost {
  id: string;
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  body: string[];
  author: string;
}

export interface AnnualImpactMetric {
  id: string;
  /** Numeric value to count up to (for ranges like "2–3", set number=3 and rangeDisplay="2–3") */
  numericValue: number;
  rangeDisplay?: string;
  label: string;
  detail: string;
}

export interface BentoProgrammeCard {
  id: string;
  category: string;
  title: string;
  hook: string;
  imageSrc: string;
  imageAlt: string;
  /** Hint showing the real client asset filename to drop into /public/images/ */
  clientPhotoSlot: string;
  featuredWide?: boolean;
  badgeText?: string;
  description: string;
  bullets: string[];
  /** Special prompt for Environmental Activism & Water Justice */
  seedPrompt?: {
    promptLabel: string;
    choices: string[];
  };
}

export interface FounderProfile {
  id: string;
  name: string;
  title: string;
  appointmentNote: string;
  /** Concise 3-line biography focused strictly on professional & ministry experience */
  bioThreeLines: string;
  imageSrc: string;
  imageAlt: string;
  clientPhotoSlot: string;
}

export interface GetInvolvedOption {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
}

export interface SiteContent {
  meta: {
    brandName: string;
    shortName: string;
    location: string;
    establishedYear: string;
    imAppointmentYear: string;
    logoSrc: string;
    email: string;
    phone: string;
    whatsappUrl: string;
    adminPasscode: string;
  };
  hero: {
    eyebrow: string;
    headlineLead: string;
    headlineAccent: string;
    headlineEnd: string;
    subheadline: string;
    heroImageSrc: string;
    heroImageAlt: string;
    heroCaption: string;
    scriptureQuote: string;
  };
  reflectionsSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    posts: ReflectionPost[];
  };
  philosophy: {
    kicker: string;
    heading: string;
    coreStatement: string;
    scriptureReference: string;
    scriptureVerse: string;
    ubuntuNote: string;
  };
  impact: {
    kicker: string;
    heading: string;
    subtitle: string;
    metrics: AnnualImpactMetric[];
  };
  programmesAndCentre: {
    kicker: string;
    heading: string;
    subtitle: string;
    cards: BentoProgrammeCard[];
  };
  foundersSection: {
    kicker: string;
    heading: string;
    subtitle: string;
    founders: FounderProfile[];
  };
  donate: {
    kicker: string;
    heading: string;
    privateClause: string;
    getInvolvedOptions: GetInvolvedOption[];
    internationalMinistries: {
      title: string;
      description: string;
      portalUrl: string;
      portalButtonLabel: string;
      selectionNote: string;
      swiftNote: string;
    };
  };
  footer: {
    missionSummary: string;
    privacyDisclaimer: string;
  };
}

export const DEFAULT_SITE_CONTENT: SiteContent = {
  meta: {
    brandName: 'Trees of Peace Africa',
    shortName: 'Trees of Peace Africa',
    location: 'Harare, Zimbabwe',
    establishedYear: '2012',
    imAppointmentYear: '2019',
    logoSrc: '/images/Trees of Peace Africa Logo.png',
    email: 'lance.treesofpeace@gmail.com',
    phone: '+263 78 521 6100',
    whatsappUrl: 'https://wa.me/263785216100',
    adminPasscode: 'topafrica2012',
  },
  hero: {
    eyebrow: 'Harare, Zimbabwe • Est. 2012',
    headlineLead: 'Planting seeds of',
    headlineAccent: 'peace',
    headlineEnd: 'for generations to come.',
    subheadline:
      "Guided by Ubuntu — munhu munhu nevanhu — and Christ's promise of life in abundance, we walk alongside communities in Zimbabwe to build lasting solutions they own.",
    heroImageSrc: MEDIA_ASSETS.hero,
    heroImageAlt: 'Schoolchildren, women, and elders walking together beneath an acacia canopy in Harare, Zimbabwe',
    heroCaption: 'Harare, Zimbabwe — Walking together in dignity and hope.',
    scriptureQuote: '“I have come that they may have life, and have it to the full.” — John 10:10',
  },
  reflectionsSection: {
    kicker: 'Reflections & Stories',
    heading: 'Notes on peace, Ubuntu, and community hope.',
    subtitle:
      'Philosophical reflections and seasonal stories from Lance Muteyo on reconciliation, stewardship, and shared humanity.',
    posts: [
      {
        id: 'reflection-ubuntu',
        tag: 'Philosophy & Faith',
        date: 'Reflection',
        title: 'Munhu Munhu Nevanhu: Why Lasting Change Starts Within',
        excerpt:
          'When we see each neighbour through the lens of Ubuntu, community transformation ceases to be a top-down project.',
        author: 'Lance Muteyo',
        body: [
          'In Shona wisdom, munhu munhu nevanhu reminds us that a person becomes fully human through their relationships with others. Peace cannot be delivered from the outside; it must be nurtured inside the relationships that hold a neighbourhood together.',
          'Motivated by Christ’s promise of life in abundance (John 10:10), our calling is simply to walk alongside families and local leaders as they build dignified solutions that they truly own.',
        ],
      },
      {
        id: 'reflection-trees',
        tag: 'Creation & Renewal',
        date: 'Every December',
        title: 'Two Hundred Trees Each December: Planting for Those Yet Unborn',
        excerpt:
          'Why planting indigenous saplings each rainy season is both ecological stewardship and a quiet act of peacemaking.',
        author: 'Lance Muteyo',
        body: [
          'Every December, communities gather to place 200 young trees into the soil. A tree rarely shades the person who plants it first—it is a gift offered in hope to children growing up tomorrow.',
          'Paired with clean water advocacy, caring for the earth heals the very ground on which our families depend.',
        ],
      },
      {
        id: 'reflection-school',
        tag: 'Community Centre Vision',
        date: 'Foundation Stage',
        title: 'Laying Foundations Where Every Child Learns Together',
        excerpt:
          'Reflections on breaking economic barriers early by bringing young learners ages 5–9 together around shared curiosity.',
        author: 'Lance Muteyo',
        body: [
          'Paying school fees helps a child enter a classroom, yet society remains divided when children from different economic realities grow up worlds apart.',
          'At the foundation stage of our Community Centre in Harare, we are preparing a space where ages 5–9 can discover literacy, character, and modern AI-assisted problem solving side by side.',
        ],
      },
    ],
  },
  philosophy: {
    kicker: 'Introduction & Foundation • Est. 2012',
    heading: 'Rooted in Christian faith and the spirit of Ubuntu.',
    coreStatement:
      "We work in peacebuilding, social justice, education, women's empowerment and environmental care, and we are motivated by Christian ideals and by Christ's promise of life in abundance (John 10:10). We are also guided by the African philosophy of Ubuntu, munhu munhu nevanhu (a person is a person through others). We believe lasting change begins within communities, so we work alongside local people to build solutions that they own.",
    scriptureReference: 'John 10:10',
    scriptureVerse: '“I have come that they may have life, and have it to the full.”',
    ubuntuNote: 'Munhu munhu nevanhu — a person is a person through others.',
  },
  impact: {
    kicker: 'Annual Impact',
    heading: 'Steady, community-owned progress each year.',
    subtitle: 'Four verified annual commitments anchoring our work across Harare and beyond.',
    metrics: [
      {
        id: 'children-year',
        numericValue: 250,
        label: 'Children supported per year',
        detail: 'Assisted with school fees, uniforms, books, and holistic educational care.',
      },
      {
        id: 'trainings-year',
        numericValue: 3,
        rangeDisplay: '2–3',
        label: 'Conflict transformation trainings per year',
        detail: 'Equipping youth, churches, and community leaders in dialogue and reconciliation.',
      },
      {
        id: 'women-year',
        numericValue: 8,
        label: 'Women trained in tailoring & entrepreneurship per year',
        detail: 'Practical vocational skills, financial literacy, and sustainable livelihood support.',
      },
      {
        id: 'trees-december',
        numericValue: 200,
        label: 'Trees planted every December',
        detail: 'Annual community reforestation strengthening climate resilience and care for creation.',
      },
    ],
  },
  programmesAndCentre: {
    kicker: 'Programmes & Community Centre',
    heading: 'Focused initiatives built alongside local communities.',
    subtitle: 'Select any card to open a focused overview without clutter.',
    cards: [
      {
        id: 'educational-equity',
        category: 'Programme 01',
        title: 'Educational Equity',
        hook: 'Ensuring vulnerable children can attend school, belong, and flourish every year.',
        imageSrc: '/images/programme-education.jpg',
        imageAlt: 'Children learning together in a sunlit Harare classroom',
        clientPhotoSlot: 'Children Support.JPG',
        description:
          'We walk alongside economically vulnerable and orphaned children so poverty never closes the door to dignified learning.',
        bullets: [
          'Supporting 250 children per year with educational access',
          'School fees, uniforms, stationery, and learning materials',
          'Holistic encouragement for children and caregivers',
        ],
      },
      {
        id: 'womens-empowerment',
        category: 'Programme 02',
        title: "Women's Economic Empowerment",
        hook: 'Equipping women with tailoring skills, business literacy, and dignified livelihoods.',
        imageSrc: '/images/programme-women.jpg',
        imageAlt: 'Zimbabwean women working together in a sunlit tailoring workshop',
        clientPhotoSlot: 'Women Tailoring Project.jpg',
        description:
          'Training cohorts of women each year to build independent home-based enterprises and resilient households.',
        bullets: [
          '8 women trained in tailoring & entrepreneurship per year',
          'Practical sewing, financial literacy, and business mentoring',
          'Psychosocial support and conflict resolution skills',
        ],
      },
      {
        id: 'peacebuilding',
        category: 'Programme 03',
        title: 'Peacebuilding & Conflict Transformation',
        hook: 'Nurturing dialogue, mediation, and reconciliation across neighbourhoods and generations.',
        imageSrc: '/images/programme-peace.jpg',
        imageAlt: 'Community dialogue circle gathered outdoors beneath a shade tree',
        clientPhotoSlot: 'Conflict Transformation Training.jpg',
        description:
          'Addressing the deeper roots of division through workshops, listening circles, and nonviolent leadership formation.',
        bullets: [
          '2–3 conflict transformation trainings facilitated per year',
          'Community mediation and reconciliation dialogues',
          'Equipping youth and local leaders as everyday peacemakers',
        ],
      },
      {
        id: 'environmental-water',
        category: 'Programme 04',
        title: 'Environmental Activism & Water Justice',
        hook: 'Planting 200 trees every December and advancing clean drinking water wells.',
        imageSrc: MEDIA_ASSETS.environmentalModule.treePlanting,
        imageAlt: 'Zimbabwean students kneeling together to plant indigenous tree saplings',
        clientPhotoSlot: 'Tree Planting.JPG',
        description:
          'Restoring degraded land through annual reforestation and expanding clean drinking water access via community water wells.',
        bullets: [
          'Tree planting for reforestation — 200 trees every December',
          'Building water wells for clean, safe community drinking water',
          'Local stewardship and climate resilience education',
        ],
        seedPrompt: {
          promptLabel: 'Choose where you want to plant seeds:',
          choices: ['1. Plant a Tree', '2. Sponsor a Water Well for Clean Drinking Water'],
        },
      },
      {
        id: 'community-centre',
        category: 'Flagship Capital Project',
        title: 'The Community Centre (Foundation Stage)',
        hook: 'Currently at the foundation stage — building an inclusive learning space for ages 5–9 with modern, AI-assisted problem-solving skills.',
        imageSrc: '/images/community-centre-foundation.jpg',
        imageAlt: 'Community Centre construction at the foundation stage in Harare surrounded by acacia trees',
        clientPhotoSlot: 'Community Centre foundation - Copy.png',
        featuredWide: true,
        badgeText: 'Foundation Stage',
        description:
          'Our Community Centre is currently at the foundation stage in Harare. It is envisioned as an inclusive hub uniting children from diverse economic backgrounds alongside women’s training and peacebuilding spaces.',
        bullets: [
          'Currently at the foundation stage of physical construction',
          'Inclusive learning space (ages 5–9) bridging economic divides',
          'Integrating modern & AI-assisted problem-solving skills early',
          'Dedicated spaces for women’s tailoring and community dialogue',
        ],
      },
    ],
  },
  foundersSection: {
    kicker: 'Leadership • Est. 2012',
    heading: 'Meet our Founder and Co-Founder.',
    subtitle:
      'Appointed together as Associate Global Servants in peace and justice with International Ministries in 2019.',
    founders: [
      {
        id: 'lance',
        name: 'Lance Muteyo',
        title: 'Founder',
        appointmentNote: 'Appointed Associate Global Servants in Peace & Justice with International Ministries (2019)',
        bioThreeLines:
          'Peacebuilding and community development practitioner who has facilitated conflict transformation workshops across 18 African countries, the US, Europe, Asia, and Latin America. Brings ten years of prior child sponsorship leadership and leads annual reforestation across Zimbabwe. Appointed an Associate Global Servant in peace and justice with International Ministries in 2019.',
        imageSrc: '/images/Lance Muteyo Profile Pic.JPG',
        imageAlt: 'Portrait of Lance Muteyo, Founder of Trees of Peace Africa',
        clientPhotoSlot: 'Lance Muteyo Profile Pic.JPG',
      },
      {
        id: 'christina',
        name: 'Christina Muteyo',
        title: 'Co-Founder',
        appointmentNote: 'Appointed Associate Global Servants in Peace & Justice with International Ministries (2019)',
        bioThreeLines:
          'Educator, family counsellor, tailor, and conflict transformation practitioner leading vocational empowerment and psychosocial care for vulnerable women in Harare. Trained in international peacebuilding initiatives in Ukraine (2014) and Colombia (2019). Appointed an Associate Global Servant in peace and justice with International Ministries in 2019.',
        imageSrc: '/images/Christina Muteyo.jpg',
        imageAlt: 'Portrait of Christina Muteyo, Co-Founder of Trees of Peace Africa',
        clientPhotoSlot: 'Christina Muteyo.jpg',
      },
    ],
  },
  donate: {
    kicker: 'Get Involved & Private Support',
    heading: 'Walk alongside our community in Harare.',
    privateClause:
      'Anyone who wishes to support a programme, explore a partnership, or learn more about our work is warmly invited to contact us privately.',
    getInvolvedOptions: [
      {
        id: 'financial-contribution',
        title: 'Financial Contribution',
        description: 'Support a specific programme, tree planting, water wells, or the Community Centre foundation.',
        actionLabel: 'Inquire Privately',
      },
      {
        id: 'regular-ministry-partner',
        title: 'Regular Ministry Partner',
        description: 'Walk with Trees of Peace Africa steadily through ongoing prayerful and financial partnership.',
        actionLabel: 'Become a Partner',
      },
      {
        id: 'prayer-partner',
        title: 'Prayer Partner',
        description: 'Stand with our children, women artisans, and peacebuilders in regular prayer and encouragement.',
        actionLabel: 'Join Prayer List',
      },
    ],
    internationalMinistries: {
      title: 'US & International 501(c)(3) Tax-Deductible Giving',
      description:
        'Donors seeking US 501(c)(3) tax exemption can give securely through our International Ministries global servant portal.',
      portalUrl: 'https://portal.internationalministries.org/global-servant-support?sfcampaign=7011N0000012KG4QAM',
      portalButtonLabel: 'Give via International Ministries',
      selectionNote: 'Select Muteyo Christina and Lance on the International Ministries portal.',
      swiftNote: 'Direct international bank transfer details (SWIFT/IBAN) are available upon private request.',
    },
  },
  footer: {
    missionSummary:
      'Founded in 2012 in Harare, Zimbabwe — walking alongside local communities in peacebuilding, education, women’s empowerment, and environmental care.',
    privacyDisclaimer:
      'Visual Privacy Disclaimer: Any illustrative or anonymized visuals of vulnerable children or women are used for demonstrative purposes to protect participant dignity and privacy.',
  },
};
