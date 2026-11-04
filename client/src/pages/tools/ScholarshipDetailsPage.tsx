import { AlertTriangle, ArrowRight, ExternalLink, HandCoins } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CallToAction } from '@/components/common/CallToAction';
import { PageHeader } from '@/components/common/PageHeader';
import { Reveal } from '@/components/common/Reveal';
import { TiltCard } from '@/components/common/TiltCard';
import { Button } from '@/components/ui/button';
import { SCHOLARSHIP_CATEGORIES } from '@/config/guide';
import { usePageMeta } from '@/hooks/usePageMeta';

/** The kinds of scholarships (central, state, merit, community…) with popular schemes in each. */
export default function ScholarshipDetailsPage() {
  const { t } = useTranslation();
  usePageMeta(t('scholarshipInfo.title'));

  return (
    <>
      <PageHeader
        art="scholarshipDetails"
        eyebrow={t('scholarshipInfo.eyebrow')}
        title={t('scholarshipInfo.title')}
        description={t('scholarshipInfo.lead')}
      />

      <section className="container-page pb-20">
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SCHOLARSHIP_CATEGORIES.map(({ key, icon: Icon, examples, portal }, i) => (
            <Reveal as="li" key={key} delay={Math.min(i, 6) * 0.05}>
              <TiltCard max={6}>
                <article className="flex h-full flex-col rounded-3xl border bg-card p-6 [transform-style:preserve-3d]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-clay-soft text-primary [transform:translateZ(28px)]">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <h2 className="mt-5 text-xl font-semibold">
                    {t(`scholarshipInfo.categories.${key}.title`)}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {t(`scholarshipInfo.categories.${key}.body`)}
                  </p>
                  <h3 className="mt-5 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                    {t('scholarshipInfo.examples')}
                  </h3>
                  <ul className="mt-2 flex-1 space-y-1.5 text-sm">
                    {examples.map((ex) => (
                      <li key={ex} className="flex gap-2">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden
                        />
                        {ex}
                      </li>
                    ))}
                  </ul>
                  {portal && (
                    <a
                      href={portal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline"
                    >
                      {t('scholarshipInfo.portal')}{' '}
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  )}
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </ul>

        <p className="mx-auto mt-8 flex max-w-3xl gap-2 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/5 p-4 text-sm text-muted-foreground">
          <AlertTriangle className="mt-0.5 size-4 shrink-0 text-brand-yellow" aria-hidden />
          {t('scholarshipInfo.disclaimer')}
        </p>

        <Reveal className="mx-auto mt-8 max-w-3xl">
          <div className="flex flex-col items-center gap-4 rounded-3xl border border-primary/30 bg-clay-soft/50 p-7 text-center sm:flex-row sm:text-left">
            <HandCoins className="size-8 shrink-0 text-primary" aria-hidden />
            <div className="flex-1">
              <p className="text-xl font-semibold">{t('scholarshipInfo.finderTitle')}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {t('scholarshipInfo.finderBody')}
              </p>
            </div>
            <Button size="lg" asChild>
              <Link to="/tools/scholarships">
                {t('scholarshipInfo.finderCta')} <ArrowRight />
              </Link>
            </Button>
          </div>
        </Reveal>
      </section>

      <CallToAction />
    </>
  );
}
