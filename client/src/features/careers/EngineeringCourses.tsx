import { ArrowRight, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { TiltCard } from '@/components/common/TiltCard';
import { ENGINEERING_GROUPS } from '@/config/guide';

type EngineeringCourse = (typeof ENGINEERING_GROUPS)[number]['courses'][number] & {
  group: (typeof ENGINEERING_GROUPS)[number]['key'];
};

/** Every engineering branch, flattened in brochure order, with its group. */
export const ENGINEERING_COURSES: EngineeringCourse[] = ENGINEERING_GROUPS.flatMap((g) =>
  g.courses.map((c) => ({ ...c, group: g.key })),
);

/** One engineering branch, in the same card style as a career on Explore Careers. */
export function EngineeringCourseCard({ course }: { course: EngineeringCourse }) {
  const { t } = useTranslation();
  // Branches with their own career page link there; the rest go to the college predictor.
  const to = course.career ? `/careers/${course.career}` : '/tools/college-predictor';

  return (
    <TiltCard max={7}>
      <Link
        to={to}
        className="group flex h-full flex-col rounded-3xl border bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/50 hover:shadow-2xl hover:shadow-black/15 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
      >
        <div className="flex flex-wrap gap-2 text-xs font-semibold">
          <span className="rounded-full bg-clay-soft px-2.5 py-1 text-primary">
            {t(`engineeringCourses.groups.${course.group}`)}
          </span>
          <span className="rounded-full bg-sky-soft px-2.5 py-1 text-sky">
            {t('careersHub.entry.after12')}
          </span>
        </div>
        <h3 className="mt-4 text-xl leading-snug font-semibold">
          {t(`engineeringCourses.courses.${course.key}`)}
        </h3>
        <p className="mt-2 flex-1 text-sm text-muted-foreground">
          {t(`engineeringCourses.about.${course.key}`)}
        </p>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-3 gap-y-2 border-t pt-4 text-sm">
          <span className="inline-flex items-center gap-1.5 text-muted-foreground">
            <Clock className="size-3.5 shrink-0" aria-hidden />
            {t('engineeringCourses.duration')}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-primary">
            {course.career ? t('careersHub.view') : t('engineeringCourses.findColleges')}
            <ArrowRight
              className="size-4 shrink-0 transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </span>
        </div>
      </Link>
    </TiltCard>
  );
}
