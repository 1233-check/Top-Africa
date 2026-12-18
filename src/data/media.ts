/**
 * Centralized Media Configuration — Trees of Peace Africa (TOP Africa)
 * -------------------------------------------------------------------
 * All imagery is referenced from this single file. To swap placeholder
 * editorial photography for real field photography, replace the `src`
 * paths below (or drop updated files into `/public/images/`).
 */

export interface MediaAsset {
  src: string;
  alt: string;
  caption?: string;
}

export const MEDIA = {
  hero: {
    src: '/images/hero.jpg',
    alt: 'Zimbabwean schoolchildren and community members walking beneath an acacia tree in Harare morning light',
    caption: 'Harare, Zimbabwe — Planting seeds of peace for generations to come.',
  },
  programmes: {
    education: {
      src: '/images/programme-education.jpg',
      alt: 'Primary school children learning together at wooden desks in a sunlit classroom',
    },
    women: {
      src: '/images/programme-women.jpg',
      alt: 'Zimbabwean women entrepreneurs working at sewing machines with vibrant textiles',
    },
    peace: {
      src: '/images/programme-peace.jpg',
      alt: 'Community dialogue and peacebuilding circle seated beneath a shade tree',
    },
    community: {
      src: '/images/programme-community.jpg',
      alt: 'Inclusive community gathering with a young learner using a wheelchair and neighbours collaborating',
    },
    environment: {
      src: '/images/programme-environment.jpg',
      alt: 'Community members planting indigenous tree saplings near a clean water source',
    },
  },
  communityCentre: {
    src: '/images/community-centre.jpg',
    alt: 'Architectural and community view of the Trees of Peace Africa Community Centre surrounded by acacia trees',
  },
  founders: {
    lance: {
      src: '/images/founder-lance.jpg',
      alt: 'Portrait of Lance Muteyo, Co-Founder of Trees of Peace Africa',
    },
    christina: {
      src: '/images/founder-christina.jpg',
      alt: 'Portrait of Christina Muteyo, Co-Founder of Trees of Peace Africa',
    },
  },
} as const;
