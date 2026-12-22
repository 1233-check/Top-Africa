/**
 * Swap-Ready Media Registry — Trees of Peace Africa (TOP Africa)
 * --------------------------------------------------------------
 * Replace any file path below (or drop updated files into `/public/images/`)
 * to update imagery across the website in one place.
 */

export const MEDIA_ASSETS = {
  logo: '/images/Trees of Peace Africa Logo.png',
  // Full-bleed hero image — swap to '/images/Children Support.JPG' or '/images/Tree Planting.JPG' if desired
  hero: '/images/hero.jpg',
  programmes: {
    education: '/images/programme-education.jpg',
    women: '/images/programme-women.jpg',
    peace: '/images/programme-peace.jpg',
    environment: '/images/programme-environment.jpg',
    communityCentreFoundation: '/images/community-centre-foundation.jpg',
  },
  environmentalModule: {
    treePlanting: '/images/Tree Planting.JPG',
    waterWell: '/images/programme-environment.jpg', // Swap-ready placeholder for dedicated water well photo
  },
  founders: {
    lance: '/images/Lance Muteyo Profile Pic.JPG',
    christina: '/images/Christina Muteyo.jpg',
  },
} as const;
