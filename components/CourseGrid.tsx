import { courseStatusLabel, skoolCourses, type CourseStatus } from '@/lib/site';
import { cn } from '@/lib/utils';

const statusStyle: Record<CourseStatus, string> = {
  live: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/30',
  weekly: 'bg-primary/10 text-primary ring-primary/30',
  building: 'bg-amber-300/10 text-amber-200 ring-amber-300/25',
  soon: 'bg-white/5 text-foreground/60 ring-white/15',
  season: 'bg-lime-300/10 text-lime-200 ring-lime-300/25',
};

interface CourseGridProps {
  limit?: number;
}

export default function CourseGrid({ limit }: CourseGridProps) {
  const courses = limit ? skoolCourses.slice(0, limit) : skoolCourses;
  return (
    <ol className="grid gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course, i) => (
        <li
          key={course.title}
          className="group relative flex flex-col bg-[#0c0c0c] p-7 transition-colors duration-300 hover:bg-[#121212]"
        >
          <div className="flex items-start justify-between gap-4">
            <span className="font-display text-5xl text-white/10 transition-colors duration-300 group-hover:text-primary/70">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span
              className={cn(
                'rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-wider ring-1 ring-inset',
                statusStyle[course.status]
              )}
            >
              {courseStatusLabel[course.status]}
            </span>
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-foreground/40">{course.tag}</p>
          <h3 className="mt-2 text-xl font-semibold leading-snug">{course.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
        </li>
      ))}
    </ol>
  );
}
