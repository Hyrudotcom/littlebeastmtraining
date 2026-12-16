// Workout library and knowledge base content.
// Free items are LittleBeastM's own YouTube videos (ids from youtube.com/@Littlebeastmtraining).
// Member items live in the Skool classroom; on the site they link to the community to unlock.

export type WorkoutStyle = 'calisthenics' | 'handstands' | 'weighted' | 'skills' | 'hybrid' | 'mobility';

export const workoutStyles: { id: WorkoutStyle; label: string; blurb: string }[] = [
  { id: 'calisthenics', label: 'Calisthenics', blurb: 'Bodyweight strength: pull, push, core' },
  { id: 'handstands', label: 'Handstands & HSPU', blurb: 'Balance, presses and handstand push-ups' },
  { id: 'weighted', label: 'Weighted', blurb: 'Weighted pull-ups, dips and wave loading' },
  { id: 'skills', label: 'Skills & Rings', blurb: 'Front lever, planche and muscle-ups' },
  { id: 'hybrid', label: 'Hybrid strength', blurb: 'Barbell, hypertrophy and conditioning' },
  { id: 'mobility', label: 'Mobility', blurb: 'Mobility, warm-ups and recovery' },
];

export type Workout = {
  title: string;
  style: WorkoutStyle;
} & (
  | { access: 'free'; youtubeId: string; duration: string }
  | { access: 'members'; course: string; note: string }
);

export const workouts: Workout[] = [
  // ---- Calisthenics
  { access: 'free', style: 'calisthenics', youtubeId: '44FL3xcsV7w', duration: '3:04', title: 'Full pulling day on just a pull-up bar' },
  { access: 'free', style: 'calisthenics', youtubeId: '2gk2lr5_tcs', duration: '6:48', title: 'Full upper body calisthenics workout' },
  { access: 'free', style: 'calisthenics', youtubeId: 'Ay0hplcnHTA', duration: '3:23', title: 'Basic training: HSPU, pull-ups, rows, push-ups' },
  { access: 'free', style: 'calisthenics', youtubeId: 'd3OVn_y5XRA', duration: '2:45', title: 'Summer park session: HSPU, dips, pull-ups' },
  { access: 'free', style: 'calisthenics', youtubeId: '12iP24U5LF0', duration: '6:11', title: 'Pull-up training for beginners' },
  { access: 'free', style: 'calisthenics', youtubeId: 'u5-ASYAbI5A', duration: '4:20', title: 'Bodyweight beginner chest and triceps' },
  { access: 'free', style: 'calisthenics', youtubeId: '7bkV-C55q0Q', duration: '6:07', title: 'Calisthenics sets in the park' },
  { access: 'free', style: 'calisthenics', youtubeId: 'aXV3OdOL1dM', duration: '19:48', title: 'Upper body interval training, 30 seconds on' },
  { access: 'free', style: 'calisthenics', youtubeId: 'B1nUh74GR38', duration: '3:42', title: 'Effective core routine that actually works' },
  { access: 'free', style: 'calisthenics', youtubeId: 'jneCZq70qEk', duration: '3:55', title: 'No-nonsense core training' },
  { access: 'members', style: 'calisthenics', course: 'Hanging: Beginner', title: 'Hanging, level 1', note: 'Grip and shoulder health' },
  { access: 'members', style: 'calisthenics', course: 'Hanging: Advanced', title: 'Advanced hanging progressions', note: 'Progressive hanging work' },

  // ---- Handstands & HSPU
  { access: 'free', style: 'handstands', youtubeId: 'd44YofJEWLQ', duration: '7:35', title: 'Free handstand course, phase 1, day 1' },
  { access: 'free', style: 'handstands', youtubeId: 'pQylrjdS3a0', duration: '8:31', title: 'Free handstand course, phase 1, day 2' },
  { access: 'free', style: 'handstands', youtubeId: 'EX87OU2nru4', duration: '8:06', title: 'Free handstand course, phase 1, day 3' },
  { access: 'free', style: 'handstands', youtubeId: 'FN8tFF0qYV4', duration: '2:04', title: 'Handstand set for endurance and HSPU strength' },
  { access: 'free', style: 'handstands', youtubeId: 'IUXjm7CGPI8', duration: '4:38', title: 'Full training for HSPU strength' },
  { access: 'free', style: 'handstands', youtubeId: 'RGtrfaDiP0o', duration: '5:36', title: 'Full HSPU training at 108 kg' },
  { access: 'free', style: 'handstands', youtubeId: 'eIQtvnNmP9o', duration: '3:08', title: 'Every HSPU variation in one workout' },
  { access: 'free', style: 'handstands', youtubeId: 'Z7GmaL6ogn8', duration: '12:37', title: 'Mission HSPU 1: start easy, finish big' },

  // ---- Weighted
  { access: 'free', style: 'weighted', youtubeId: '4-PVpo-YWVQ', duration: '6:52', title: 'Classic weighted calisthenics training' },
  { access: 'free', style: 'weighted', youtubeId: 'a1HOe1xTNYA', duration: '14:50', title: 'Weighted calisthenics pulling workout' },
  { access: 'free', style: 'weighted', youtubeId: 'iSIb27qweq8', duration: '16:06', title: 'Pair training: military press and weighted pull-ups' },
  { access: 'free', style: 'weighted', youtubeId: 'ZyAEKxtfOBE', duration: '6:30', title: 'Hypertrophy with HSPU and weighted pull-ups' },
  { access: 'free', style: 'weighted', youtubeId: 'efBoXG7sajs', duration: '4:19', title: 'The magic of wave loading' },
  { access: 'free', style: 'weighted', youtubeId: 'tFbSpdPdfjo', duration: '2:46', title: 'Dips 85 kg, 5 reps x 7 sets' },

  // ---- Skills & rings
  { access: 'free', style: 'skills', youtubeId: 'DjUFr3jG3Xg', duration: '5:31', title: 'Straight-arm strength for beginners' },
  { access: 'free', style: 'skills', youtubeId: 'qEOCqVGWzzE', duration: '4:58', title: 'Basic planche and front lever training' },
  { access: 'free', style: 'skills', youtubeId: '43DZQk2bnWU', duration: '7:48', title: 'Straight-arm workout: front lever and planche' },
  { access: 'free', style: 'skills', youtubeId: 'VMjx1VYvSsk', duration: '4:32', title: 'Contrast training for the muscle-up' },
  { access: 'free', style: 'skills', youtubeId: 'Tj4Pyuaf8QU', duration: '12:02', title: 'Gymnastic rings pulling workout' },
  { access: 'free', style: 'skills', youtubeId: '8W1gQGffwaE', duration: '1:44', title: 'Rings pushing workout' },
  { access: 'members', style: 'skills', course: 'Ring Muscle-up Mastery', title: 'Ring muscle-up, phase 1', note: '3 to 5 weeks' },
  { access: 'members', style: 'skills', course: 'Ring Muscle-up Mastery', title: 'Ring muscle-up, phase 2', note: '3 to 5 weeks' },
  { access: 'members', style: 'skills', course: 'Ring Muscle-up Mastery', title: 'Ring muscle-up, phase 3', note: '3 to 5 weeks' },
  { access: 'members', style: 'skills', course: 'Ring Muscle-up Mastery', title: 'Ring muscle-up, phase 4', note: '3 to 5 weeks' },

  // ---- Hybrid strength
  { access: 'free', style: 'hybrid', youtubeId: 'WmxzQXykGlQ', duration: '2:16', title: 'Military press 90 kg, 3 x 3' },
  { access: 'free', style: 'hybrid', youtubeId: 'agt2acTtqco', duration: '3:06', title: 'Two supersets for strength and muscle' },
  { access: 'free', style: 'hybrid', youtubeId: 'rZEId_ZUnPM', duration: '16:06', title: 'Push strength session' },
  { access: 'free', style: 'hybrid', youtubeId: 'IwcoAQCraj0', duration: '10:33', title: 'Hypertrophy training: back and chest' },
  { access: 'free', style: 'hybrid', youtubeId: 'V3QJ0P1PzoQ', duration: '3:36', title: 'Classic front squat training' },
  { access: 'free', style: 'hybrid', youtubeId: 'NaGbJsl-4G4', duration: '5:00', title: 'Leg and core day' },
  { access: 'free', style: 'hybrid', youtubeId: 'XsxwgEIKwyA', duration: '3:55', title: 'HIIT: 100 m uphill sprints' },
  { access: 'members', style: 'hybrid', course: 'Hybrid Training', title: 'Hybrid training days', note: 'New sessions every week' },

  // ---- Mobility & recovery
  { access: 'free', style: 'mobility', youtubeId: 'qGnoZ3EAHkc', duration: '26:11', title: 'Mobility series 4: full body, no equipment' },
  { access: 'free', style: 'mobility', youtubeId: 'Grna8YDSrz0', duration: '24:40', title: 'Mobility series 3: the spine' },
  { access: 'free', style: 'mobility', youtubeId: 'PwzlTUUo_8c', duration: '14:10', title: 'Mobility series 2: hips' },
  { access: 'free', style: 'mobility', youtubeId: 'JrQoiENYrQI', duration: '12:42', title: 'Mobility series 1: ankles' },
  { access: 'free', style: 'mobility', youtubeId: 'HWFCJuhOWto', duration: '8:00', title: 'Shoulder mobility circuit' },
  { access: 'free', style: 'mobility', youtubeId: 'nlvkBBA405M', duration: '7:48', title: 'Improve squat mobility in 10 minutes' },
  { access: 'free', style: 'mobility', youtubeId: 'q4CprqGW2p8', duration: '12:16', title: 'Full body warm-up' },
  { access: 'free', style: 'mobility', youtubeId: 'TZoe1MJAIjc', duration: '23:11', title: 'The complete lower body warm-up' },
  { access: 'free', style: 'mobility', youtubeId: 'NKm3GBR64S0', duration: '49:18', title: 'Bridge guide: how to build up to the bridge' },
  { access: 'members', style: 'mobility', course: 'Mobility & Flexibility Blueprint', title: 'Mobility & flexibility blueprint', note: 'Foundation for everything you train' },
  { access: 'members', style: 'mobility', course: 'Thoracic Spine Mobility', title: 'Thoracic spine training day', note: 'Posture and T-spine' },
  { access: 'members', style: 'mobility', course: 'Breath & Meditation', title: 'Breathwork and meditation', note: 'Breathing methods collection' },
];

// ---------------------------------------------------------------------------
// Knowledge base: short technique videos, tips and training know-how.

export type KnowledgeTopic = 'pulling' | 'pushing' | 'handstands' | 'levers' | 'prehab' | 'warmup' | 'programming' | 'nutrition';

export const knowledgeTopics: { id: KnowledgeTopic; label: string }[] = [
  { id: 'pulling', label: 'Pulling' },
  { id: 'pushing', label: 'Pushing & HSPU' },
  { id: 'handstands', label: 'Handstands' },
  { id: 'levers', label: 'Lever & planche' },
  { id: 'prehab', label: 'Mobility & prehab' },
  { id: 'warmup', label: 'Warm-up' },
  { id: 'programming', label: 'Programming' },
  { id: 'nutrition', label: 'Nutrition' },
];

export interface Lesson {
  title: string;
  topic: KnowledgeTopic;
  youtubeId: string;
  /** mm:ss, or null for YouTube Shorts. */
  duration: string | null;
  short?: boolean;
}

export const lessons: Lesson[] = [
  { topic: 'pulling', youtubeId: 'WlSCN8c9mnw', duration: '4:16', title: 'Scaling the pull-up: progressions' },
  { topic: 'pulling', youtubeId: '1K_HuIzfIb4', duration: '5:45', title: '7 exercises to increase your pull-ups' },
  { topic: 'pulling', youtubeId: 'gzP3m7JX9-s', duration: '6:24', title: 'The pull-up tip to increase yours' },
  { topic: 'pulling', youtubeId: 'ulOO9v2GLdg', duration: '5:25', title: '2 dropset methods for pull-up endurance' },
  { topic: 'pulling', youtubeId: 'GzQz__6w6KQ', duration: '15:37', title: 'How to warm up for weighted pull-ups' },
  { topic: 'pulling', youtubeId: 'xbMqiw-Nixk', duration: '0:20', title: 'Ring muscle-up negative' },
  { topic: 'pulling', youtubeId: 'fdNImYpXESA', duration: '2:28', title: 'Grip strength and endurance' },

  { topic: 'pushing', youtubeId: '5xjpTftoKhk', duration: '8:56', title: 'Top 5 exercises to boost your HSPU' },
  { topic: 'pushing', youtubeId: 'TWTY1pk-oLo', duration: '3:06', title: '6 handstand push-up progressions' },
  { topic: 'pushing', youtubeId: '5F-aJhobDBg', duration: '0:49', title: 'HSPU accessory: bent-arm pike press' },
  { topic: 'pushing', youtubeId: 'fYHkrRPfeEo', duration: '0:57', title: 'Pike push-ups: shifting the weight' },
  { topic: 'pushing', youtubeId: 'Gg51LTcBX84', duration: '0:35', title: '90-degree push-up progression' },
  { topic: 'pushing', youtubeId: 'r3EoDcY02Ss', duration: '1:48', title: 'Advanced hollow body push-up progressions' },
  { topic: 'pushing', youtubeId: 'GqF6BfaBgbI', duration: '4:22', title: 'My top 3 triceps exercises' },

  { topic: 'handstands', youtubeId: 'sgtGc4fj0y8', duration: '4:50', title: '3 wall drills to perfect your handstand' },
  { topic: 'handstands', youtubeId: 'ybL9Oc8Ewx0', duration: '1:59', title: 'Handstand press drills' },
  { topic: 'handstands', youtubeId: 'lvEXJvOmXJI', duration: '2:12', title: 'Handstand on parallettes' },
  { topic: 'handstands', youtubeId: 'GLZH0qcla_0', duration: '0:30', title: 'Straddle press' },

  { topic: 'levers', youtubeId: 'Bisbty-wy-A', duration: '6:54', title: 'Front lever training tutorial' },
  { topic: 'levers', youtubeId: 'hmJZrVlnUsM', duration: '11:58', title: 'The 3 most important front lever tips' },
  { topic: 'levers', youtubeId: 'h90BDJWPuWs', duration: '1:09', title: 'Increase your front lever fast' },
  { topic: 'levers', youtubeId: 'HCTf5pPALwg', duration: '0:52', title: 'Front lever negative dropsets' },
  { topic: 'levers', youtubeId: 'PN2wPiEgrgA', duration: '1:53', title: 'Weighted core superset for the front lever' },
  { topic: 'levers', youtubeId: 'wGKvkPqi_uo', duration: '9:07', title: 'The planche: 4 biggest mistakes' },
  { topic: 'levers', youtubeId: '1gxQ-IwKAMk', duration: '1:28', title: 'Tuck planche tutorial' },

  { topic: 'prehab', youtubeId: 'gzybrl71txI', duration: '5:58', title: '3 prehab shoulder stability exercises' },
  { topic: 'prehab', youtubeId: 'QbGLZWtG0uI', duration: '3:35', title: 'Ultimate scapula routine' },
  { topic: 'prehab', youtubeId: 'zZAAlQJO5YQ', duration: '5:07', title: 'Scapula mobility for health and performance' },
  { topic: 'prehab', youtubeId: 'WdmCxrZ2sJs', duration: '9:03', title: 'Better shoulder extension' },
  { topic: 'prehab', youtubeId: 'o-SoOGJfqkc', duration: '6:47', title: '6 hip mobility exercises' },
  { topic: 'prehab', youtubeId: '8j0HEO7teWc', duration: '5:38', title: 'The best way to train mobility' },
  { topic: 'prehab', youtubeId: 'a5s7bYkDtkw', duration: '1:03', title: 'The most underrated lower back routine' },

  { topic: 'warmup', youtubeId: '2GeqQvIJ1GU', duration: null, short: true, title: 'Shoulder prep routine' },
  { topic: 'warmup', youtubeId: '9-ELk3QE4nU', duration: null, short: true, title: 'Scapula and lat activation' },
  { topic: 'warmup', youtubeId: 'rk0wyBvgZNE', duration: null, short: true, title: 'Upper body band prep' },
  { topic: 'warmup', youtubeId: 'aHwRoStQaoI', duration: null, short: true, title: 'Lower back activation' },
  { topic: 'warmup', youtubeId: '885Pj2P6-Ng', duration: '1:50', title: 'Good mornings with a resistance band' },

  { topic: 'programming', youtubeId: '6lfxGFRSuTw', duration: '17:05', title: 'How to set up calisthenics workouts' },
  { topic: 'programming', youtubeId: 'r23mq_B0ILw', duration: '14:07', title: 'How to progress with bodyweight training' },
  { topic: 'programming', youtubeId: 'iBJ4Q2T7XxI', duration: '19:43', title: 'Advice for weighted calisthenics' },
  { topic: 'programming', youtubeId: 'QO3qb7D5_UI', duration: '14:15', title: 'Neural drive: the most important thing' },
  { topic: 'programming', youtubeId: 'qI3UYP2pnVU', duration: '3:38', title: 'Never chase fatigue, chase performance' },
  { topic: 'programming', youtubeId: 'iwOfgUpg46g', duration: '9:51', title: 'Calisthenics: must-have tools' },

  { topic: 'nutrition', youtubeId: 'NLunzJ2C0ls', duration: '6:25', title: 'Home-made pre-workout drink' },
  { topic: 'nutrition', youtubeId: 'a4iC29mUxbI', duration: '7:41', title: 'My post-workout shake' },
  { topic: 'nutrition', youtubeId: 'NiCFpxMioC8', duration: '11:40', title: 'Day in the life: eating, breathwork, meditation' },
];

export const freeWorkoutCount = workouts.filter((w) => w.access === 'free').length;
export const memberWorkoutCount = workouts.filter((w) => w.access === 'members').length;

export const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
