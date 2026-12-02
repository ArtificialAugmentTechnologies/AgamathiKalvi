import {
  ArrowRight,
  Award,
  Calculator,
  Cog,
  GraduationCap,
  HeartPulse,
  Briefcase,
  Globe2,
  Plane,
  Ship,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { useBookCounselling } from '@/features/booking/useBookCounselling';
import { useLanguage } from '@/i18n';
import { cn } from '@/lib/utils';
import { CutoffCalculatorDialog } from './CutoffCalculatorDialog';

// Long Tamil labels may wrap on phones instead of overflowing the button.
const heroButtonClass = 'h-auto min-h-12 py-3 whitespace-normal text-center sm:whitespace-nowrap';

const FIELDS = [
  { key: 'engineering', to: '/careers?entry=engineering', icon: Cog },
  { key: 'mba', to: '/tools/after-ug-exams', icon: Briefcase },
  { key: 'marine', to: '/careers?stream=eng-other', icon: Ship },
  { key: 'aviation', to: '/careers?stream=eng-other', icon: Plane },
  { key: 'health', to: '/careers/nursing', icon: HeartPulse },
  { key: 'abroad', to: '/programs/abroad', icon: Globe2 },
] as const satisfies readonly { key: string; to: string; icon: LucideIcon }[];

const PROMISES = [
  { key: 'colleges', icon: Award },
  { key: 'experts', icon: Users },
  { key: 'placement', icon: TrendingUp },
] as const;

/** Home hero: brand purple banner with a real college campus and a photo from one of our school sessions. */
export function HeroSection() {
  const { t } = useTranslation();
  const lang = useLanguage();
  const book = useBookCounselling();
  const [calcOpen, setCalcOpen] = useState(false);

  return (
    <section className="dark relative overflow-hidden bg-background text-foreground">
      {/* Campus on the right, melting into the purple. */}
      <img
        src="/images/colleges/hero-campus.jpg"
        alt=""
        className="absolute inset-y-0 right-0 hidden h-full w-[62%] object-cover [mask-image:linear-gradient(to_right,transparent,black_55%)] lg:block"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(100deg,#16043e_30%,rgb(67_18_120/0.72)_62%,rgb(92_4_156/0.5))]"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(45%_60%_at_60%_100%,rgb(134_58_213/0.55),transparent)]"
      />

      <div className="container-page relative grid grid-cols-1 items-center gap-12 pt-12 pb-24 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8 lg:pt-14 lg:pb-28">
        <div className="text-center lg:text-left">
          <p className="inline-flex items-center gap-4 text-lg sm:text-xl">
            {t('home.hero.trusted')}
            <span aria-hidden className="h-0.5 w-16 bg-brand-yellow sm:w-24" />
          </p>
          <h1
            className={cn(
              'mt-3 font-bold break-words',
              lang === 'en'
                ? 'text-[2rem] leading-[1.1] italic sm:text-5xl xl:text-[3.4rem]'
                : 'text-[2rem] leading-tight sm:text-4xl xl:text-5xl',
            )}
          >
            <span className="block">{t('home.hero.title1')}</span>
            <span className="block text-brand-yellow">{t('home.hero.title2')}</span>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-lg text-ink-muted lg:mx-0">
            {t('home.subtitle')}
          </p>

          <ul className="mt-7 grid grid-cols-3 gap-y-4 sm:flex sm:flex-wrap sm:justify-center sm:divide-x sm:divide-white/25 lg:justify-start">
            {FIELDS.map(({ key, to, icon: Icon }) => (
              <li key={key} className="sm:px-4 sm:first:pl-0">
                <Link
                  to={to}
                  className="flex flex-col items-center gap-1.5 rounded-lg text-xs font-semibold transition-colors hover:text-brand-yellow focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                >
                  <Icon className="size-7" strokeWidth={1.5} aria-hidden />
                  {t(`home.hero.fields.${key}`)}
                </Link>
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
            {PROMISES.map(({ key, icon: Icon }) => (
              <li
                key={key}
                className="flex items-center gap-2.5 rounded-xl border border-[#863ad5]/70 bg-[#16043e]/50 px-3.5 py-2.5 text-left text-xs leading-snug font-semibold"
              >
                <Icon
                  className="size-6 shrink-0 text-brand-yellow"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <span className="max-w-28 [:lang(ta)_&]:max-w-40">
                  {t(`home.hero.promises.${key}`)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center lg:justify-start">
            <Button size="lg" onClick={book} className={heroButtonClass}>
              {t('home.hero.cta')}
              <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className={cn(heroButtonClass, 'border-brand-yellow/70 bg-[#16043e]/40')}
            >
              <Link to="/careers">{t('home.hero.explore')}</Link>
            </Button>
          </div>
          <button
            type="button"
            onClick={() => setCalcOpen(true)}
            className="mt-4 inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-brand-yellow underline-offset-4 hover:underline focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Calculator className="size-4" aria-hidden />
            {t('common.tryCalculator')}
          </button>
        </div>

        {/* Photo from a school session, held by the brand's yellow crescent. */}
        <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-[30rem]">
          <GraduationCap
            aria-hidden
            strokeWidth={1}
            className="absolute -top-4 -left-6 size-16 -rotate-12 text-[#a66bff]"
          />
          <svg
            aria-hidden
            viewBox="0 0 120 60"
            className="absolute -top-8 right-0 w-28 text-white"
            fill="none"
          >
            <path
              d="M4 52C18 60 34 50 30 40S14 34 20 46s34 8 58-18"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            <path d="M116 6 74 24l12 6 3 13 9-9 12 6z" fill="currentColor" />
          </svg>
          {/* No yellow: the classroom is recoloured purple and its edge fades into the banner. */}
          <div className="relative aspect-square w-full rounded-full mask-[radial-gradient(circle_closest-side,black_82%,transparent)]">
            <img
              src="/images/media/5-2.webp"
              alt={t('home.hero.photoAlt')}
              width={720}
              height={720}
              fetchPriority="high"
              className="size-full rounded-full object-cover object-[85%_center]"
            />
            <span aria-hidden className="absolute inset-0 rounded-full bg-[#5c049c]/20 mix-blend-color" />
          </div>
        </div>
      </div>

      <CutoffCalculatorDialog open={calcOpen} onOpenChange={setCalcOpen} />
    </section>
  );
}
