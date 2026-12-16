import { BookOpen, CalendarDays, MessagesSquare, Trophy } from 'lucide-react';
import { skoolCourses } from '@/lib/site';

const liveCount = skoolCourses.filter((c) => c.status === 'live' || c.status === 'weekly').length;

const perks = [
  {
    icon: BookOpen,
    title: 'The Classroom',
    body: `${skoolCourses.length} courses and programs, ${liveCount} open right now, every exercise explained on video.`,
  },
  {
    icon: MessagesSquare,
    title: 'The Community',
    body: 'Post your sets, ask questions and get answers from LBM and people chasing the same skills.',
  },
  {
    icon: CalendarDays,
    title: 'The Calendar',
    body: 'Community events and new drops, so you always know what is coming next.',
  },
  {
    icon: Trophy,
    title: 'Leaderboards',
    body: 'Show up, contribute and climb. Consistency gets rewarded.',
  },
];

export default function MembershipPerks() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {perks.map(({ icon: Icon, title, body }) => (
        <div
          key={title}
          className="rounded-3xl border border-white/10 bg-gradient-to-b from-white/[0.04] to-transparent p-7"
        >
          <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
            <Icon className="size-6" />
          </span>
          <h3 className="mt-6 text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
        </div>
      ))}
    </div>
  );
}
