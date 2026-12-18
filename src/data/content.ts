import { MEDIA, type MediaAsset } from './media';

/**
 * Centralized Content Configuration — Trees of Peace Africa (TOP Africa)
 * ---------------------------------------------------------------------
 * Update organisation metadata, founding year (2012 vs. 2019 once confirmed),
 * verified impact metrics, partner slots, reports, and contact details here.
 */

export const SITE_META = {
  name: 'Trees of Peace Africa',
  shortName: 'TOP Africa',
  location: 'Harare, Zimbabwe',
  registration: 'Registered with Zimbabwe Youth Council',
  // Client note: Confirm final founding year (2012 in Home copy vs. 2019 in About copy)
  establishedYear: '2019',
  tagline: 'Planting seeds of peace for generations to come.',
  heroSubheadline:
    "Empowering communities across Zimbabwe through educational equity, women's economic independence, peacebuilding, and environmental justice.",
  faithTagline: '"On earth as it is in heaven" — Matthew 6:10',
  contact: {
    email: 'lance.treesofpeace@gmail.com',
    phone: '+263 78 521 6100',
    phoneHref: 'tel:+263785216100',
    whatsappHref: 'https://wa.me/263785216100',
    facebookHref: 'https://facebook.com',
    instagramHref: 'https://instagram.com',
    address: 'Harare, Zimbabwe',
  },
} as const;

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programmes', href: '#programmes' },
  { label: 'Community Centre', href: '#community-centre' },
  { label: 'Impact', href: '#impact' },
  { label: 'Updates', href: '#updates' },
] as const;

export interface ImpactStat {
  id: string;
  value: number;
  suffix?: string;
  label: string;
  detail: string;
}

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: 'children',
    value: 2340,
    suffix: '+',
    label: 'Children Supported in Education',
    detail: 'Cumulative number of children assisted with fees, uniforms, and learning access',
  },
  {
    id: 'peacebuilding',
    value: 877,
    label: 'People Trained in Peacebuilding',
    detail: 'Community members, youth, and leaders equipped in conflict transformation',
  },
  {
    id: 'women',
    value: 49,
    label: 'Women Completing Vocational Training',
    detail: 'Total women trained in tailoring, entrepreneurship, and financial literacy',
  },
  {
    id: 'disability',
    value: 31,
    label: 'Learners with Disabilities Supported',
    detail: 'Learners championed through inclusive educational opportunities',
  },
  {
    id: 'projects',
    value: 27,
    label: 'Community Projects & Communities Reached',
    detail: 'Collaborative local initiatives across vulnerable communities',
  },
  {
    id: 'businesses',
    value: 8,
    label: 'Women-Led Businesses Established',
    detail: 'Home-based and local enterprises created or strengthened',
  },
];

export interface ReportItem {
  id: string;
  title: string;
  category: string;
  period: string;
  summary: string;
  status: 'Ready for Upload' | 'Placeholder Draft';
}

export const ACCOUNTABILITY_REPORTS: ReportItem[] = [
  {
    id: 'annual-report-latest',
    title: 'Trees of Peace Africa Annual Impact Report',
    category: 'Annual Report',
    period: '2024 / 2025',
    summary:
      'Comprehensive overview of educational equity outcomes, women-led enterprise launches, peacebuilding workshops, and financial stewardship.',
    status: 'Placeholder Draft',
  },
  {
    id: 'edu-equity-review',
    title: 'Educational Equity & Disability Inclusion Brief',
    category: 'Programme Report',
    period: 'Programme Review',
    summary:
      'Cumulative tracking of 2,340+ learners assisted and 31 learners with disabilities supported across Harare and surrounding communities.',
    status: 'Placeholder Draft',
  },
  {
    id: 'community-centre-prospectus',
    title: 'Community Centre Architectural & Phased Development Plan',
    category: 'Capital Project',
    period: 'Ongoing',
    summary:
      'Phased construction milestones, inclusive school curriculum vision (ages 5–9), and partnership budget breakdown.',
    status: 'Placeholder Draft',
  },
];

export interface Programme {
  id: string;
  code: string;
  title: string;
  tagline: string;
  hook: string;
  bullets: string[];
  visionNote: string;
  supportId: string;
  image: MediaAsset;
}

export const PROGRAMMES: Programme[] = [
  {
    id: 'educational-equity',
    code: '01',
    title: 'Educational Equity',
    tagline: 'Every child deserves an opportunity to flourish.',
    hook: 'Breaking cycles of poverty by ensuring vulnerable children have genuine opportunities to learn, belong, and thrive.',
    bullets: [
      'Direct assistance with school fees, uniforms, books, and learning materials',
      'Targeted pathways for orphaned and economically vulnerable children',
      'Dedicated support and advocacy for children living with disabilities',
      'Inclusive learning initiatives uniting children across economic backgrounds',
    ],
    visionNote:
      'Educational equity is not simply helping children attend school—it is ensuring every child has a genuine opportunity to succeed.',
    supportId: 'support-education',
    image: MEDIA.programmes.education,
  },
  {
    id: 'womens-empowerment',
    code: '02',
    title: "Women's Economic Empowerment",
    tagline: 'Equipping women. Strengthening livelihoods. Building independence.',
    hook: 'Equipping women with practical vocational skills, business acumen, and supportive networks to build lasting economic independence.',
    bullets: [
      'Hands-on tailoring and practical vocational skills training',
      'Entrepreneurship, financial literacy, and business management',
      'Start-up support for sustainable home-based and local enterprises',
      'Psychosocial support paired with conflict resolution training',
    ],
    visionNote:
      'When women gain sustainable livelihoods and confidence, entire households, communities, and local economies grow stronger.',
    supportId: 'support-women',
    image: MEDIA.programmes.women,
  },
  {
    id: 'peacebuilding',
    code: '03',
    title: 'Peacebuilding & Conflict Transformation',
    tagline: 'Building peace through dialogue, understanding and reconciliation.',
    hook: 'Transforming conflict from division into shared understanding by addressing root causes of injustice and exclusion.',
    bullets: [
      'Conflict transformation workshops and nonviolent dispute resolution',
      'Facilitated community dialogue, mediation, and reconciliation circles',
      'Youth peacebuilding initiatives and next-generation leadership',
      'Strengthening local peacebuilders across communities and churches',
    ],
    visionNote:
      'Peace is more than the absence of violence—it is the active presence of justice, dignity, and meaningful participation.',
    supportId: 'support-peace',
    image: MEDIA.programmes.peace,
  },
  {
    id: 'community-development',
    code: '04',
    title: 'Inclusive Community Development',
    tagline: 'Building communities where everyone belongs.',
    hook: 'Partnering alongside communities as active authors of their own transformation rather than passive recipients of aid.',
    bullets: [
      'Community-led identification of challenges and local resource mobilisation',
      'Disability inclusion across neighbourhood and learning spaces',
      'Targeted support for economically vulnerable households',
      'Local leadership and long-term institutional capacity development',
    ],
    visionNote:
      'Lasting transformation happens when every neighbour—regardless of ability or circumstance—can participate and flourish.',
    supportId: 'support-ministry',
    image: MEDIA.programmes.community,
  },
  {
    id: 'environmental-water',
    code: '05',
    title: 'Environmental & Water Justice',
    tagline: 'Protecting our environment. Promoting water justice. Sustaining life.',
    hook: 'Safeguarding clean water access and regenerating local ecosystems so vulnerable communities thrive sustainably.',
    bullets: [
      'Advancing equitable community access to clean and safe water',
      'Grassroots water conservation awareness and stewardship',
      'Indigenous tree planting and responsible natural resource management',
      'Building community-level climate awareness and resilience',
    ],
    visionNote:
      'Environmental stewardship and equitable water access are foundational to human dignity, community health, and lasting peace.',
    supportId: 'support-ministry',
    image: MEDIA.programmes.environment,
  },
];

export interface MilestonePhase {
  phase: string;
  title: string;
  status: 'Completed' | 'In Progress' | 'Upcoming';
  description: string;
  deliverables: string[];
}

export const COMMUNITY_CENTRE = {
  eyebrow: 'Flagship Capital Project • Harare, Zimbabwe',
  title: 'The TOP Africa Community Centre',
  subtitle: 'Building a lasting foundation for educational equity, peacebuilding, and inclusive community transformation.',
  whyItMattersTitle: 'Why Educational Equity Matters Here',
  whyItMattersBody:
    'Years of walking alongside vulnerable children taught us that paying school fees and providing uniforms—while vital—does not dismantle deeper social divides when disadvantaged children remain separated from advantaged peers. Our Centre bridges that divide so children from all economic backgrounds learn and grow together.',
  image: MEDIA.communityCentre,
  pillars: [
    {
      title: 'Inclusive Community School (Ages 5–9)',
      description:
        'A welcoming small school uniting children from varied economic backgrounds in a shared culture of belonging and dignity.',
    },
    {
      title: 'Peacebuilding & Leadership Space',
      description:
        'Dedicated gathering rooms for dialogue, conflict transformation training, and mentoring future community leaders.',
    },
    {
      title: "Women's Empowerment Hub",
      description:
        'Equipped studios for tailoring cohorts, vocational workshops, entrepreneurship mentoring, and business incubation.',
    },
    {
      title: 'Community Engagement Commons',
      description:
        'An open, barrier-free civic courtyard welcoming families, persons with disabilities, and local partner groups.',
    },
  ],
  milestones: [
    {
      phase: 'Phase 01',
      title: 'Land, Vision & Foundation',
      status: 'Completed',
      description:
        'Securing community alignment, architectural planning, and foundational site preparation in Harare.',
      deliverables: ['Community needs consultation', 'Site planning & architectural layout', 'Initial groundwork'],
    },
    {
      phase: 'Phase 02',
      title: 'Inclusive School Classrooms',
      status: 'In Progress',
      description:
        'Constructing safe, sunlit classrooms and accessible facilities for our inaugural ages 5–9 inclusive school.',
      deliverables: ['Accessible classroom block', 'Child-friendly sanitation & water access', 'Learning furnishings'],
    },
    {
      phase: 'Phase 03',
      title: 'Vocational & Peace Hub',
      status: 'Upcoming',
      description:
        'Establishing dedicated tailoring workshops and community dialogue halls for women and peacebuilders.',
      deliverables: ['Tailoring & enterprise studio', 'Dialogue & mediation hall', 'Resource library'],
    },
    {
      phase: 'Phase 04',
      title: 'Full Community Launch',
      status: 'Upcoming',
      description:
        'Opening all four pillars together as a self-sustaining hub for education, dignity, and reconciliation.',
      deliverables: ['First cohort enrolment', 'Women enterprise launchpad', 'Annual peace leadership summit'],
    },
  ] as MilestonePhase[],
};

export interface Founder {
  id: string;
  name: string;
  role: string;
  shortBio: string;
  highlights: string[];
  fullBio: string[];
  image: MediaAsset;
}

export const FOUNDERS: Founder[] = [
  {
    id: 'lance',
    name: 'Lance Muteyo',
    role: 'Co-Founder & Peacebuilding Practitioner',
    shortBio:
      'Peacebuilding and community development practitioner passionate about social justice, educational equity, and environmental sustainability.',
    highlights: [
      'Workshops in 18 African countries, US, Ukraine, Colombia, Thailand & Italy',
      'Planted thousands of trees across Zimbabwe',
      '10 years in child sponsorship with an Italian Christian NGO',
    ],
    fullBio: [
      'Lance Muteyo is a peacebuilding and community development practitioner passionate about social justice, educational equity, environmental sustainability, and inclusive community transformation.',
      'He has facilitated conflict transformation workshops with groups across 18 African countries, as well as in the United States, Ukraine, Colombia, Thailand, and Italy. An avid environmentalist, Lance has also facilitated the planting of thousands of trees across Zimbabwe.',
      'His educational background spans Christian ministry, Information Technology, Sociology, Psychology, Humanitarian work, and Environmental Management, with studies at institutions in Zimbabwe, Thailand, and the United States.',
      'Lance brings ten years of experience working with an Italian Christian organisation, where he served in a child sponsorship programme supporting vulnerable children in Zimbabwe.',
    ],
    image: MEDIA.founders.lance,
  },
  {
    id: 'christina',
    name: 'Christina Muteyo',
    role: 'Co-Founder, Educator & Women’s Empowerment Lead',
    shortBio:
      'Educator, family counsellor, tailor, and conflict transformation practitioner championing women’s economic independence and resilient families.',
    highlights: [
      'Educator, family counsellor & vocational tailoring mentor',
      'Trained with International Ministries in Ukraine (2014)',
      'Global Baptist Peace Conference participant in Colombia (2019)',
    ],
    fullBio: [
      'Christina Muteyo is an educator, family counsellor, tailor, and conflict transformation practitioner with a deep passion for women’s empowerment, education, and community development.',
      'Her work focuses particularly on supporting women facing economic and social vulnerabilities through practical skills development, entrepreneurship, psychosocial support, and conflict transformation.',
      'Christina has participated in international peacebuilding and conflict transformation initiatives, including training through International Ministries in Ukraine in 2014 and the Global Baptist Peace Conference in Colombia in 2019.',
      'Through Trees of Peace Africa, she develops programmes that equip women with practical skills, strengthen livelihoods, and nurture peaceful relationships within families and communities.',
    ],
    image: MEDIA.founders.christina,
  },
];

export interface CoreValue {
  id: string;
  number: string;
  title: string;
  definition: string;
}

export const CORE_VALUES: CoreValue[] = [
  {
    id: 'peace',
    number: '01',
    title: 'Peace',
    definition: 'Building relationships and communities where conflicts are addressed constructively through dialogue, understanding, and reconciliation.',
  },
  {
    id: 'justice',
    number: '02',
    title: 'Justice',
    definition: 'Addressing deep-rooted inequalities and promoting fairness, dignity, and equal opportunities for all.',
  },
  {
    id: 'compassion',
    number: '03',
    title: 'Compassion',
    definition: 'Recognising the dignity of every person and responding to human needs with love, empathy, and respect.',
  },
  {
    id: 'inclusion',
    number: '04',
    title: 'Inclusion',
    definition: 'Valuing diversity and ensuring everyone, regardless of background or ability, can participate and thrive.',
  },
  {
    id: 'empowerment',
    number: '05',
    title: 'Empowerment',
    definition: 'Equipping individuals and communities with the knowledge, practical skills, and resources to shape their own futures.',
  },
  {
    id: 'integrity',
    number: '06',
    title: 'Integrity & Accountability',
    definition: 'Practising honesty, responsible stewardship, transparency, and accountability in every programme and partnership.',
  },
  {
    id: 'environment',
    number: '07',
    title: 'Environmental & Water Justice',
    definition: 'Championing clean safe water, environmental care, and sustainable natural resources for present and future generations.',
  },
];

export interface SupportCause {
  id: string;
  title: string;
  summary: string;
  suggestedImpact: string;
}

export const SUPPORT_CAUSES: SupportCause[] = [
  {
    id: 'support-education',
    title: "Support a Child's Education",
    summary: 'Provide school fees, uniforms, books, and learning materials for children facing economic vulnerability.',
    suggestedImpact: 'Keeps a child enrolled with full learning essentials.',
  },
  {
    id: 'support-women',
    title: 'Empower a Woman',
    summary: 'Fund vocational tailoring training, financial literacy, and business start-up kits for women entrepreneurs.',
    suggestedImpact: 'Equips a woman toward sustainable household income.',
  },
  {
    id: 'support-centre',
    title: 'Build Our Community Centre',
    summary: 'Contribute toward classrooms, peacebuilding rooms, and inclusive community spaces in Harare.',
    suggestedImpact: 'Invests in permanent local infrastructure for ages 5–9 and beyond.',
  },
  {
    id: 'support-peace',
    title: 'Promote Peacebuilding',
    summary: 'Equip youth, leaders, and neighbourhoods with conflict transformation and mediation skills.',
    suggestedImpact: 'Sustains community dialogue circles and nonviolence training.',
  },
  {
    id: 'support-ministry',
    title: 'Support General Ministry',
    summary: 'Provide flexible core funding across environmental justice, inclusion, and urgent community needs.',
    suggestedImpact: 'Strengthens organisational agility and stewardship.',
  },
];

export const WAYS_TO_GET_INVOLVED = [
  'Financial Contribution',
  'Regular Ministry Partner',
  'Volunteer Professional Skills',
  'Prayer Partner',
  'Institutional Partnership',
] as const;

export const PARTNER_SLOTS = [
  {
    id: 'partner-1',
    name: 'Local Churches & Faith Networks',
    category: 'Faith & Prayer Partner',
    description: 'Placeholder for permissioned church partner logo and brief collaboration note.',
  },
  {
    id: 'partner-2',
    name: 'Education & Inclusion Allies',
    category: 'Educational Equity',
    description: 'Placeholder for schools, foundations, and disability inclusion allies.',
  },
  {
    id: 'partner-3',
    name: 'Peace & Reconciliation Coalitions',
    category: 'Peacebuilding',
    description: 'Placeholder for regional and international peacebuilding institutions.',
  },
  {
    id: 'partner-4',
    name: 'Vocational & Enterprise Supporters',
    category: "Women's Empowerment",
    description: 'Placeholder for enterprise mentors and vocational training supporters.',
  },
];

export interface UpdateArticle {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
  image: MediaAsset;
  body: string[];
}

export const NEWS_UPDATES: UpdateArticle[] = [
  {
    id: 'tailoring-graduation',
    category: "Women's Empowerment",
    date: 'Community Milestone',
    title: 'Women’s Tailoring Cohort Celebrates Vocational Graduation',
    excerpt:
      'Graduates equipped with practical sewing, financial literacy, and business start-up skills launch independent livelihoods.',
    image: MEDIA.programmes.women,
    body: [
      'Through our Women’s Economic Empowerment programme, 49 women have completed hands-on vocational training in tailoring, entrepreneurship, and financial management.',
      'Combined with psychosocial support and conflict transformation workshops, graduates have gone on to establish 8 women-led enterprises—strengthening household stability and local resilience.',
      'Client note: Replace this placeholder summary with your latest cohort graduation date, photos, and graduate stories.',
    ],
  },
  {
    id: 'centre-construction',
    category: 'Community Centre',
    date: 'Development Update',
    title: 'Advancing Our Inclusive Community Centre in Harare',
    excerpt:
      'Laying the groundwork for an inclusive school (ages 5–9), peacebuilding hall, and women’s enterprise hub.',
    image: MEDIA.communityCentre,
    body: [
      'Our upcoming Community Centre is designed to dismantle inequality by bringing children from different economic backgrounds together in one welcoming learning environment.',
      'Alongside classrooms for ages 5–9, the campus will host dialogue training, women’s tailoring workshops, and accessible community spaces.',
      'Client note: Add verified construction milestone dates, progress photos, and Phase 2 funding goals here.',
    ],
  },
  {
    id: 'annual-accountability',
    category: 'Reports & Prayer',
    date: 'Accountability & Newsletters',
    title: '2,340+ Children Supported: Learning, Stewardship & Thanksgiving',
    excerpt:
      'Reflections on educational equity, disability inclusion for 31 learners, and upcoming ministry prayer requests.',
    image: MEDIA.programmes.education,
    body: [
      'Accountability is essential to building trust and sustaining long-term partnerships. Across our educational initiatives, over 2,340 children have received vital school fees, uniforms, and learning materials, including 31 learners with disabilities.',
      'In addition, 877 individuals have participated in peacebuilding training across 27 community projects.',
      'Client note: Attach your downloadable annual report PDFs, quarterly ministry newsletters, and current prayer & thanksgiving notes here.',
    ],
  },
];
