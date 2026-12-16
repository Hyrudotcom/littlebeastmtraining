import { courseStatusLabel, skoolCourses } from '@/lib/site';
import { cn } from '@/lib/utils';

interface CourseGridProps {
  limit?: number;
}

/** The Skool classroom as an indexed table. Status is a square marker and a word, never a badge. */
export default function CourseGrid({ limit }: CourseGridProps) {
  const courses = limit ? skoolCourses.slice(0, limit) : skoolCourses;
  return (
    <ol className="grid border-l border-t border-white/15 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course, i) => {
        const open = course.status === 'live' || course.status === 'weekly';
        return (
          <li
            key={course.title}
            className="group relative flex min-h-64 flex-col border-b border-r border-white/15 p-6 transition-colors duration-200 hover:bg-white/[0.03] md:p-8"
          >
            <span className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-300 group-hover:scale-x-100" />
            <div className="flex items-start justify-between gap-4">
              <span
                className={cn(
                  'font-display tabular text-4xl transition-colors duration-200',
                  open ? 'text-outline-accent group-hover:text-primary' : 'text-outline'
                )}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={cn(
                  'mt-2 flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em]',
                  open ? 'text-primary' : 'text-foreground/45'
                )}
              >
                <span className={cn('size-2', open ? 'bg-primary' : 'border border-foreground/45')} />
                {courseStatusLabel[course.status]}
              </span>
            </div>
            <p className="mt-10 text-[0.7rem] font-medium uppercase tracking-[0.18em] text-foreground/40">
              {course.tag}
            </p>
            <h3 className={cn('mt-2 text-xl font-semibold leading-snug', !open && 'text-foreground/70')}>{course.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{course.description}</p>
          </li>
        );
      })}
    </ol>
  );
}
