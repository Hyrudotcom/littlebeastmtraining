import { BookOpen, CalendarDays, MessagesSquare, Trophy } from 'lucide-react';
import { skoolCourses } from '@/lib/site';

const openCount = skoolCourses.filter((c) => c.status === 'live' || c.status === 'weekly').length;

const perks = [
  {
    icon: BookOpen,
    title: 'Classroom',
    body: `${skoolCourses.length} courses and programs, ${openCount} open today, every exercise explained on video.`,
  },
  {
    icon: MessagesSquare,
    title: 'Community',
    body: 'Post your sets, ask questions and get answers from LBM and members chasing the same skills.',
  },
  {
    icon: CalendarDays,
    title: 'Calendar',
    body: 'The community calendar inside Skool, so you know what is scheduled.',
  },
  {
    icon: Trophy,
    title: 'Leaderboards',
    body: 'Skool ranks members by activity. Show up, contribute and climb.',
  },
];

export default function MembershipPerks() {
  return (
    <div className="grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-4">
      {perks.map(({ icon: Icon, title, body }) => (
        <div key={title} className="border-b border-r border-white/15 p-6 md:p-8">
          <Icon className="size-6 text-primary" strokeWidth={1.5} />
          <h3 className="mt-10 text-lg font-semibold">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
        </div>
      ))}
    </div>
  );
}
