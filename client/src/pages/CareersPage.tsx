import { ChevronDown, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLanguage } from '@/i18n';
import { useSearchParams } from 'react-router-dom';
import { CallToAction } from '@/components/common/CallToAction';
import { PageHeader } from '@/components/common/PageHeader';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/ui/button';
import { CareerCard } from '@/features/careers/CareerCard';
import { CareerFlow } from '@/features/careers/CareerFlow';
import { ENGINEERING_GROUPS } from '@/config/guide';
import { ENGINEERING_COURSES, EngineeringCourseCard } from '@/features/careers/EngineeringCourses';
import { useCareers, useStreams } from '@/features/content/api';
import { usePageMeta } from '@/hooks/usePageMeta';
import { localized } from '@/lib/format';
import { cn } from '@/lib/utils';

// "engineering" lists only the engineering branches (from config). They are After-12th science
// courses, so they also join the careers from the API under Any class / After 12th and All streams / Science.
const ENTRIES = ['', 'after10', 'after12', 'engineering'] as const;
const ENG_PREFIX = 'eng-';
const PAGE_SIZE = 10;

const chip = (active: boolean) =>
  cn(
    'h-10 shrink-0 rounded-full border px-4 text-sm font-medium transition-colors focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none',
    active
      ? 'border-primary bg-primary text-primary-foreground'
      : 'bg-card hover:border-primary/50',
  );

export default function CareersPage() {
  const { t } = useTranslation();
  const lang = useLanguage();
  usePageMeta(t('pages.careers'));

  // Filters live in the URL so a filtered list can be shared or bookmarked.
  const [params, setParams] = useSearchParams();
  const stream = params.get('stream') ?? '';
  const entry = params.get('entry') ?? '';
  const [query, setQuery] = useState(params.get('q') ?? '');
  const [debounced, setDebounced] = useState(query);

  useEffect(() => {
    const id = setTimeout(() => setDebounced(query.trim()), 300);
    return () => clearTimeout(id);
  }, [query]);

  const update = (key: string, value: string) =>
    setParams(
      (p) => {
        if (value) p.set(key, value);
        else p.delete(key);
        return p;
      },
      { replace: true },
    );

  useEffect(() => update('q', debounced), [debounced]); // eslint-disable-line react-hooks/exhaustive-deps

  const { data: streams = [] } = useStreams();
  const engineering = entry === 'engineering';
  // An engineering group chip ("eng-computer"…) is a stream that only holds engineering branches.
  const engGroup = stream.startsWith(ENG_PREFIX) ? stream.slice(ENG_PREFIX.length) : '';
  const onlyCourses = engineering || Boolean(engGroup);
  const {
    data: careers = [],
    isPending,
    isFetching,
  } = useCareers({
    stream: engGroup ? '' : stream,
    entry: engineering ? '' : entry,
    q: debounced,
  });
  const filtered = Boolean(stream || entry || debounced);
  const q = debounced.toLowerCase();
  const showCourses =
    entry !== 'after10' &&
    (onlyCourses ||
      ((entry === '' || entry === 'after12') && (stream === '' || stream === 'science')));
  const courses = showCourses
    ? ENGINEERING_COURSES.filter(
        (c) =>
          (!engGroup || c.group === engGroup) &&
          (!q ||
            t(`engineeringCourses.courses.${c.key}`).toLowerCase().includes(q) ||
            t(`engineeringCourses.about.${c.key}`).toLowerCase().includes(q)),
      )
    : [];
  const shownCareers = onlyCourses ? [] : careers;
  const resultCount = shownCareers.length + courses.length;

  // First PAGE_SIZE cards, then "Show more" reveals the rest; any filter change starts over.
  const [showAll, setShowAll] = useState(false);
  useEffect(() => setShowAll(false), [stream, entry, debounced]);
  const cards = [
    ...shownCareers.map((c) => ({ id: c.slug, node: <CareerCard career={c} /> })),
    ...courses.map((c) => ({ id: c.key, node: <EngineeringCourseCard course={c} /> })),
  ];
  const visible = showAll ? cards : cards.slice(0, PAGE_SIZE);

  return (
    <>
      <PageHeader
        aside={<CareerFlow />}
        eyebrow={t('careersHub.eyebrow')}
        title={t('careersHub.title')}
        description={t('careersHub.subtitle')}
      >
        <label className="relative block max-w-xl">
          <span className="sr-only">{t('careersHub.search')}</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('careersHub.search')}
            className="h-14 w-full rounded-full border bg-card/80 pr-5 pl-12 text-base shadow-lg shadow-black/10 backdrop-blur outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/30"
          />
        </label>
      </PageHeader>

      <section className="container-page pb-20">
        <div className="flex flex-col gap-3">
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={t('careersHub.allStreams')}
          >
            <button
              type="button"
              className={chip(!stream)}
              aria-pressed={!stream}
              onClick={() => update('stream', '')}
            >
              {t('careersHub.allStreams')}
            </button>
            {/* With "Engineering courses" picked, only the engineering groups make sense. */}
            {!engineering &&
              streams.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  className={chip(stream === s.slug)}
                  aria-pressed={stream === s.slug}
                  onClick={() => update('stream', s.slug)}
                >
                  {localized(lang, s.name, s.nameTa, s.nameHi)}
                </button>
              ))}
            {ENGINEERING_GROUPS.map((g) => (
              <button
                key={g.key}
                type="button"
                className={chip(engGroup === g.key)}
                aria-pressed={engGroup === g.key}
                onClick={() => update('stream', `${ENG_PREFIX}${g.key}`)}
              >
                {t(`engineeringCourses.groups.${g.key}`)}
              </button>
            ))}
          </div>
          <div
            className="flex flex-wrap items-center gap-2"
            role="group"
            aria-label={t('careersHub.entry.all')}
          >
            {ENTRIES.map((e) => (
              <button
                key={e || 'all'}
                type="button"
                className={chip(entry === e)}
                aria-pressed={entry === e}
                onClick={() => update('entry', e)}
              >
                {t(`careersHub.entry.${e || 'all'}`)}
              </button>
            ))}
            <p className="ml-auto text-sm text-muted-foreground" aria-live="polite">
              {onlyCourses
                ? t('engineeringCourses.count', { count: courses.length })
                : t('careersHub.count', { count: resultCount })}
            </p>
          </div>
        </div>

        <ul
          className={cn(
            'mt-8 grid grid-cols-1 gap-4 transition-opacity sm:grid-cols-2 lg:grid-cols-3',
            isFetching && !isPending && 'opacity-60',
          )}
        >
          {!onlyCourses &&
            isPending &&
            Array.from({ length: 6 }, (_, i) => (
              <li key={i} className="h-56 animate-pulse rounded-3xl border bg-card" aria-hidden />
            ))}
          {visible.map((card, i) => (
            <Reveal as="li" key={card.id} delay={Math.min(i % PAGE_SIZE, 6) * 0.04}>
              {card.node}
            </Reveal>
          ))}
        </ul>

        {!showAll && cards.length > PAGE_SIZE && (
          <div className="mt-8 flex justify-center">
            <Button size="lg" variant="outline" onClick={() => setShowAll(true)}>
              <ChevronDown /> {t('careersHub.showMore', { count: cards.length - PAGE_SIZE })}
            </Button>
          </div>
        )}

        {(onlyCourses || !isPending) && resultCount === 0 && (
          <div className="mt-8 rounded-3xl border border-dashed p-10 text-center">
            <p className="text-muted-foreground">{t('careersHub.empty')}</p>
            {filtered && (
              <Button
                variant="outline"
                className="mt-4"
                onClick={() => {
                  setQuery('');
                  setParams({}, { replace: true });
                }}
              >
                <X /> {t('careersHub.reset')}
              </Button>
            )}
          </div>
        )}
      </section>

      <CallToAction />
    </>
  );
}
