import { ArrowRight, ChevronRight, Compass, GraduationCap, Rocket, Sparkles } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CallToAction } from '@/components/common/CallToAction';
import { PageHeader } from '@/components/common/PageHeader';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/ui/button';
import { useCareers, useStreams } from '@/features/content/api';
import { usePageMeta } from '@/hooks/usePageMeta';
import { useLanguage } from '@/i18n';
import { localized } from '@/lib/format';
import type { CareerSummary } from '@/types/content';

const HOW_TO = [
  { key: 'stream', icon: Compass },
  { key: 'course', icon: GraduationCap },
  { key: 'career', icon: Rocket },
] as const;

/** Career paths by stream: which careers open up after Class 10 and after Class 12. */
export default function CareerPathsPage() {
  const { t } = useTranslation();
  const lang = useLanguage();
  usePageMeta(t('pathsPage.title'));
  const { data: streams = [] } = useStreams();
  const { data: careers = [], isPending } = useCareers({});

  const byStream = (slug: string, entry: CareerSummary['entry']) =>
    careers.filter((c) => c.stream.slug === slug && c.entry === entry);

  return (
    <>
      <PageHeader
        art="careerPaths"
        eyebrow={t('pathsPage.eyebrow')}
        title={t('pathsPage.title')}
        description={t('pathsPage.lead')}
      />

      <section className="container-page pb-16">
        <ol className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {HOW_TO.map(({ key, icon: Icon }, i) => (
            <li key={key} className="flex items-center gap-2 sm:gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-semibold">
                <Icon className="size-4 text-primary" aria-hidden />
                {t(`pathsPage.howTo.${key}`)}
              </span>
              {i < HOW_TO.length - 1 && (
                <ChevronRight className="size-4 text-muted-foreground" aria-hidden />
              )}
            </li>
          ))}
        </ol>

        {isPending ? (
          <p className="mt-12 text-center text-muted-foreground">{t('pathsPage.loading')}</p>
        ) : (
          <ul className="mt-12 space-y-6">
            {streams.map((s, i) => (
              <Reveal as="li" key={s.slug} delay={0.05 * i}>
                <article className="rounded-3xl border bg-card p-6 sm:p-8">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-2xl font-semibold">
                      {localized(lang, s.name, s.nameTa, s.nameHi)}
                    </h2>
                    <Link
                      to={`/careers?stream=${s.slug}`}
                      className="text-sm font-semibold text-primary hover:underline"
                    >
                      {t('pathsPage.careers', { count: s._count.careers })}
                    </Link>
                  </div>
                  <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
                    {(['after10', 'after12'] as const).map((entry) => {
                      const list = byStream(s.slug, entry);
                      return (
                        <div key={entry} className="rounded-2xl border bg-background/50 p-5">
                          <h3 className="text-sm font-semibold tracking-wider text-muted-foreground uppercase">
                            {t(`pathsPage.${entry}`)}
                          </h3>
                          {list.length ? (
                            <ul className="mt-3 space-y-1">
                              {list.map((c) => (
                                <li key={c.slug}>
                                  <Link
                                    to={`/careers/${c.slug}`}
                                    className="group flex items-center gap-2 rounded-xl px-2 py-2 transition-colors hover:bg-accent"
                                  >
                                    <ArrowRight
                                      className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                                      aria-hidden
                                    />
                                    <span className="font-medium">
                                      {localized(lang, c.title, c.titleTa, c.titleHi)}
                                    </span>
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p className="mt-3 text-sm text-muted-foreground">
                              {t('pathsPage.none')}
                            </p>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </article>
              </Reveal>
            ))}
          </ul>
        )}

        <Reveal className="mx-auto mt-10 max-w-3xl">
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-primary/30 bg-clay-soft/50 p-7 text-center sm:flex-row sm:text-left">
            <Sparkles className="size-8 shrink-0 text-primary" aria-hidden />
            <div className="flex-1">
              <p className="text-xl font-semibold">{t('pathsPage.quizTitle')}</p>
              <p className="mt-1 text-sm text-muted-foreground">{t('pathsPage.quizBody')}</p>
            </div>
            <Button size="lg" asChild>
              <Link to="/tools/career-quiz">
                {t('pathsPage.quizCta')} <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
