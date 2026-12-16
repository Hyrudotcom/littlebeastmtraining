// Central place for site-wide links and membership content.

/** Canonical origin, used for metadata, the sitemap and share images. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://littlebeastm.com').replace(/\/$/, '');
export const SITE_NAME = 'LBM Training';
export const SITE_DESCRIPTION =
  'Train with LittleBeastM: ring muscle-ups, handstands, mobility, hybrid strength and nutrition programs in one Skool community, plus e-books, free videos and 1-on-1 coaching.';

/**
 * The LittleBeastM Skool community. Join buttons go to the public /about page,
 * which is where non-members can join (the classroom is members-only).
 * NEXT_PUBLIC_SKOOL_URL can override it, e.g. for a tracked link.
 */
export const SKOOL_URL = process.env.NEXT_PUBLIC_SKOOL_URL || 'https://www.skool.com/littlebeastm-3516/about';

export const YOUTUBE_URL = 'https://www.youtube.com/@littlebeastmtraining';
export const INSTAGRAM_URL = 'https://instagram.com/littlebeastm';
export const TELEGRAM_URL = 'https://t.me/+L6JWeG5YwglmNzY0';
export const CONTACT_EMAIL = 'littlebeastmtraining@gmail.com';

export type CourseStatus = 'live' | 'weekly' | 'building' | 'soon' | 'season';

export const courseStatusLabel: Record<CourseStatus, string> = {
  live: 'Available now',
  weekly: 'Updated weekly',
  building: 'In the making',
  soon: 'Coming soon',
  season: 'Coming in season',
};

export interface SkoolCourse {
  title: string;
  description: string;
  status: CourseStatus;
  tag: string;
}

// Mirrors the Classroom inside the Skool community.
export const skoolCourses: SkoolCourse[] = [
  {
    title: 'Ring Muscle-up Mastery',
    description:
      'The complete method from beginner to muscle-up mastery. 4 phases of 3–5 weeks, plus the full exercise library on video.',
    status: 'live',
    tag: 'Rings',
  },
  {
    title: 'HSPU Guide + Program, Level 1',
    description: 'Build the strength and balance for handstand push-ups. Full guide and training program.',
    status: 'building',
    tag: 'Handbalancing',
  },
  {
    title: 'Mobility & Flexibility Blueprint',
    description: 'A general foundation for mobility and flexibility that helps with everything you train.',
    status: 'live',
    tag: 'Mobility',
  },
  {
    title: 'Thoracic Spine Mobility',
    description: 'A focused training day for your T-spine. Better posture, better movement.',
    status: 'live',
    tag: 'Mobility',
  },
  {
    title: 'Hanging: Beginner',
    description: 'Level 1 hanging variations to build health, grip and shoulder strength.',
    status: 'live',
    tag: 'Foundations',
  },
  {
    title: 'Hanging: Advanced',
    description: 'Complete progressive exercises to explore more advanced hanging.',
    status: 'live',
    tag: 'Foundations',
  },
  {
    title: 'Breath & Meditation',
    description: 'My best collection of breathing exercises and methods.',
    status: 'live',
    tag: 'Recovery',
  },
  {
    title: 'Hybrid Training',
    description: 'Hybrid training days and programs with weekly and monthly updates.',
    status: 'weekly',
    tag: 'Hybrid',
  },
  {
    title: 'Powerbuilding',
    description: 'Programs and training days to build lower-body strength and muscle.',
    status: 'building',
    tag: 'Strength',
  },
  {
    title: 'Nutrition & Meals',
    description: 'Meals plus pre- and post-workout nutrition ideas.',
    status: 'weekly',
    tag: 'Nutrition',
  },
  {
    title: 'Front Lever Mastery',
    description: 'From zero to a full front lever. Full guide and training program.',
    status: 'soon',
    tag: 'Skills',
  },
  {
    title: 'Learning the Handstand',
    description: 'A complete guide and program for the freestanding handstand.',
    status: 'soon',
    tag: 'Handbalancing',
  },
  {
    title: 'Weighted Calisthenics',
    description: 'Programs built specifically for weighted calisthenics strength.',
    status: 'soon',
    tag: 'Strength',
  },
  {
    title: 'HSPU Guide + Program, Level 2',
    description: 'Advanced HSPU strength, slowly preparing for the 90-degree push-up.',
    status: 'soon',
    tag: 'Handbalancing',
  },
  {
    title: '90-Degree Push-ups: Master',
    description:
      'The progressive path to 90-degree push-ups, from the man who did 10 in one set at heavyweight.',
    status: 'soon',
    tag: 'Skills',
  },
  {
    title: 'Ring Training',
    description: 'Straight-arm strength, skills and muscle on the rings. Beginner to advanced.',
    status: 'soon',
    tag: 'Rings',
  },
  {
    title: 'Cold Therapy',
    description: 'Ice baths: how to prepare, plus the mindset and motivation.',
    status: 'soon',
    tag: 'Recovery',
  },
  {
    title: 'Organic No-Dig Gardening',
    description: 'A full year in the garden: no-dig method, sowing, compost, fruit forest, beekeeping and more.',
    status: 'season',
    tag: 'Lifestyle',
  },
];
