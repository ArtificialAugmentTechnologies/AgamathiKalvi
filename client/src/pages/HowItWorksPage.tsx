import {
  ArrowRight,
  ClipboardCheck,
  Compass,
  Cpu,
  HeartPulse,
  Landmark,
  Lightbulb,
  MessageCircleHeart,
  Palette,
  Scale,
  Search,
  Sprout,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { TiltCard } from '@/components/common/TiltCard';
import { Button } from '@/components/ui/button';
import { serviceLinks } from '@/config/navigation';
import { useBookCounselling } from '@/features/booking/useBookCounselling';
import { usePageMeta } from '@/hooks/usePageMeta';
import { cn } from '@/lib/utils';

const STEPS = [
  { key: 'discover', icon: Compass },
  { key: 'explore', icon: Search },
  { key: 'admission', icon: ClipboardCheck },
] as const;

// One soft colour per tile and icon, readable in both themes.
const TONES = {
  amber: {
    tile: 'bg-amber-500/10 border-amber-500/25',
    icon: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  },
  violet: {
    tile: 'bg-violet-500/10 border-violet-500/25',
    icon: 'bg-violet-500/15 text-violet-600 dark:text-violet-300',
  },
  green: {
    tile: 'bg-emerald-500/10 border-emerald-500/25',
    icon: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  },
  blue: {
    tile: 'bg-sky-500/10 border-sky-500/25',
    icon: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
  },
  rose: {
    tile: 'bg-rose-500/10 border-rose-500/25',
    icon: 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
  },
  orange: {
    tile: 'bg-orange-500/10 border-orange-500/25',
    icon: 'bg-orange-500/15 text-orange-600 dark:text-orange-300',
  },
  teal: {
    tile: 'bg-teal-500/10 border-teal-500/25',
    icon: 'bg-teal-500/15 text-teal-600 dark:text-teal-300',
  },
} as const;
type Tone = keyof typeof TONES;

const OPTION_TONES: Tone[] = ['amber', 'violet', 'green', 'blue'];

const STREAMS: { key: string; to: string; icon: LucideIcon; tone: Tone }[] = [
  { key: 'engineering', to: '/careers?entry=engineering', icon: Cpu, tone: 'blue' },
  { key: 'medical', to: '/careers/mbbs-doctor', icon: HeartPulse, tone: 'rose' },
  { key: 'artsScience', to: '/careers?stream=arts', icon: Palette, tone: 'violet' },
  { key: 'management', to: '/careers?stream=commerce', icon: TrendingUp, tone: 'green' },
  { key: 'law', to: '/careers/law', icon: Scale, tone: 'orange' },
  { key: 'agriculture', to: '/careers/agriculture', icon: Sprout, tone: 'teal' },
];

const ease = [0.22, 1, 0.36, 1] as const;

/** "Our Services": plan your path after school, popular streams, and the three-step admission journey. */
export default function HowItWorksPage() {
  const { t } = useTranslation();
  const book = useBookCounselling();
  usePageMeta(t('nav.howItems.services.title'));

  return (
    <>
      {/* Hero: pitch on the left; students with the four ways to explore on the right. */}
      <section className="dark relative overflow-hidden bg-background text-foreground">
        <div aria-hidden className="bg-aurora absolute inset-0" />
        <div aria-hidden className="bg-grid absolute inset-0 opacity-50" />
        <div className="container-page relative grid grid-cols-1 items-center gap-10 py-14 sm:py-16 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
          >
            <p className="inline-flex rounded-full border border-primary/30 bg-clay-soft/60 px-3 py-1 text-xs font-semibold tracking-wider text-primary uppercase">
              {t('howPage.servicesEyebrow')}
            </p>
            <h1 className="mt-5 text-3xl leading-tight font-semibold break-words sm:text-4xl lg:text-5xl">
              <span className="block">{t('howPage.titleLine1')}</span>
              <span className="block text-primary">{t('howPage.titleLine2')}</span>
            </h1>
            <p className="mt-5 text-lg font-semibold">{t('howPage.servicesLead')}</p>
            <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
              {t('howPage.servicesBody')}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button size="lg" asChild className="cta-glow">
                <Link to="/careers">
                  <Compass /> {t('howPage.exploreCta')} <ArrowRight />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-primary/50 bg-card/40 text-primary backdrop-blur hover:text-primary"
                onClick={() => book({ thenLogin: true })}
              >
                <MessageCircleHeart /> {t('howPage.guidanceCta')}
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease }}
            className="relative"
          >
            <img
              src="/images/brand/students-hero.svg"
              alt={t('howPage.imageAlt')}
              width={560}
              height={470}
              className="mx-auto w-full max-w-lg"
            />
            <p
              aria-hidden
              className="absolute top-0 right-0 -rotate-6 font-display text-sm leading-tight italic sm:text-base"
            >
              {t('howPage.dreams')}
              <br />
              {t('howPage.guidance')}
              <span className="mt-1 block h-1 w-28 rounded-full bg-gradient-to-r from-primary to-brand-yellow" />
            </p>
            {/* The four ways to explore, overlapping the bottom of the illustration. */}
            <nav
              aria-label={t('howPage.streamsTitle')}
              className="relative z-10 -mt-20 rounded-3xl border bg-card/95 p-3 shadow-2xl shadow-black/15 backdrop-blur sm:-mt-24"
            >
              <ul className="grid grid-cols-2 sm:grid-cols-4 sm:divide-x">
                {serviceLinks.map(({ to, title, icon: Icon }, i) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="group flex h-full flex-col items-center gap-2 rounded-2xl px-2 py-4 text-center text-sm font-semibold transition hover:bg-accent focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <span
                        className={cn(
                          'grid size-12 place-items-center rounded-full transition-transform group-hover:scale-110',
                          TONES[OPTION_TONES[i]!].icon,
                        )}
                      >
                        <Icon className="size-5" aria-hidden />
                      </span>
                      {t(title)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </motion.div>
        </div>
      </section>

      {/* Popular streams. */}
      <section className="container-page py-16 sm:py-20" aria-labelledby="streams-title">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            id="streams-title"
            eyebrow={t('howPage.streamsEyebrow')}
            title={t('howPage.streamsTitle')}
            subtitle={t('howPage.streamsLead')}
          />
          <Link
            to="/tools/career-quiz"
            className="group flex max-w-md items-center gap-3 rounded-2xl border border-primary/30 bg-clay-soft/50 p-4 transition hover:border-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
          >
            <Lightbulb className="size-7 shrink-0 text-primary" aria-hidden />
            <span className="flex-1">
              <span className="block font-semibold">{t('howPage.notSureTitle')}</span>
              <span className="block text-sm text-muted-foreground">
                {t('howPage.notSureBody')}
              </span>
            </span>
            <ArrowRight
              className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {STREAMS.map(({ key, to, icon: Icon, tone }, i) => (
            <Reveal as="li" key={key} delay={0.05 * i}>
              <TiltCard max={8}>
                <Link
                  to={to}
                  className={cn(
                    'group flex h-full min-h-40 flex-col rounded-3xl border p-5 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-black/10 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
                    TONES[tone].tile,
                  )}
                >
                  <span
                    className={cn('grid size-11 place-items-center rounded-full', TONES[tone].icon)}
                  >
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="mt-4 flex-1 font-semibold">
                    {t(`howPage.streams.${key}` as 'howPage.streams.law')}
                  </span>
                  <span
                    className={cn(
                      'mt-3 grid size-8 place-items-center self-end rounded-full transition-transform group-hover:translate-x-1',
                      TONES[tone].icon,
                    )}
                  >
                    <ArrowRight className="size-4" aria-hidden />
                  </span>
                </Link>
              </TiltCard>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* The three-step admission journey. */}
      <section className="container-page pb-20 sm:pb-28" aria-labelledby="journey-title">
        <SectionHeading
          id="journey-title"
          align="center"
          eyebrow={t('howPage.eyebrow')}
          title={t('howPage.title')}
          subtitle={t('howPage.lead')}
        />
        <ol className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {STEPS.map(({ key, icon: Icon }, i) => (
            <Reveal as="li" key={key} delay={0.1 * i}>
              <TiltCard>
                <div className="relative flex h-full flex-col rounded-3xl border bg-card p-7 [transform-style:preserve-3d]">
                  <div className="flex items-center justify-between [transform:translateZ(36px)]">
                    <span className="grid size-12 place-items-center rounded-2xl bg-clay-soft text-primary">
                      <Icon className="size-6" aria-hidden />
                    </span>
                    <span className="font-serif text-4xl font-semibold text-primary/30" aria-hidden>
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold [transform:translateZ(24px)]">
                    <span className="sr-only">0{i + 1} — </span>
                    {t(`howPage.steps.${key}.title`)}
                  </h3>
                  <p className="mt-2 leading-relaxed text-muted-foreground">
                    {t(`howPage.steps.${key}.body`)}
                  </p>
                </div>
              </TiltCard>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-primary/30 bg-clay-soft/50 p-7 text-center sm:flex-row sm:text-left">
            <Landmark className="size-8 shrink-0 text-primary" aria-hidden />
            <p className="flex-1 text-xl font-semibold">{t('howPage.ctaTitle')}</p>
            <Button size="lg" className="cta-glow" onClick={() => book({ thenLogin: true })}>
              {t('howPage.cta')}
              <ArrowRight />
            </Button>
          </div>
        </Reveal>
      </section>
    </>
  );
}
