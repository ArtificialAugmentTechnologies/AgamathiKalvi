import { ArrowDown, ArrowUpRight, ExternalLink } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CallToAction } from '@/components/common/CallToAction';
import { PageHeader } from '@/components/common/PageHeader';
import { Reveal } from '@/components/common/Reveal';
import { Button } from '@/components/ui/button';
import { RESOURCE_GROUPS, type StudentResource } from '@/config/guide';
import type { TKey } from '@/config/navigation';
import { usePageMeta } from '@/hooks/usePageMeta';

// Our own pages show their translated title instead of the English name.
const INTERNAL_TITLES: Partial<Record<StudentResource['key'], TKey>> = {
  scholarshipDetails: 'nav.toolItems.scholarshipDetails.title',
  scholarshipFinder: 'nav.toolItems.scholarships.title',
};

/** College Productivity Hub: recommended study, skill, career and scholarship platforms. */
export default function ProductivityHubPage() {
  const { t } = useTranslation();
  usePageMeta(t('nav.toolItems.productivity.title'));

  return (
    <>
      <PageHeader
        art="productivity"
        eyebrow={t('productivity.eyebrow')}
        title={t('productivity.title')}
        description={t('productivity.lead')}
      >
        <Button size="lg" className="mt-8" asChild>
          <a href="#resources">
            {t('productivity.cta')} <ArrowDown />
          </a>
        </Button>
      </PageHeader>

      <section
        id="resources"
        className="container-page scroll-mt-24 pb-20"
        aria-labelledby="res-title"
      >
        <h2 id="res-title" className="text-3xl font-semibold sm:text-4xl">
          {t('productivity.resourcesTitle')}
        </h2>
        <p className="mt-2 text-muted-foreground">{t('productivity.resourcesLead')}</p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {RESOURCE_GROUPS.map(({ key, icon: Icon, items }, i) => (
            <Reveal key={key} delay={0.06 * i}>
              <section
                className="h-full rounded-3xl border bg-card p-6 sm:p-7"
                aria-labelledby={`res-${key}`}
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-11 place-items-center rounded-2xl bg-clay-soft text-primary">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <div>
                    <h3 id={`res-${key}`} className="text-xl font-semibold">
                      {t(`productivity.groups.${key}.title`)}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {t(`productivity.groups.${key}.body`)}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-2">
                  {items.map((item) => (
                    <li key={item.key}>
                      <ResourceLink item={item} />
                    </li>
                  ))}
                </ul>
              </section>
            </Reveal>
          ))}
        </div>
      </section>

      <CallToAction />
    </>
  );
}

function ResourceLink({ item }: { item: StudentResource }) {
  const { t } = useTranslation();
  const internal = item.href.startsWith('/');
  const titleKey = INTERNAL_TITLES[item.key];
  const content = (
    <>
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{titleKey ? t(titleKey) : item.name}</span>
        <span className="block text-sm text-muted-foreground">
          {t(`productivity.items.${item.key}`)}
        </span>
      </span>
      <span className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-primary">
        {internal ? t('productivity.open') : t('productivity.visit')}
        {internal ? (
          <ArrowUpRight className="size-4" aria-hidden />
        ) : (
          <ExternalLink className="size-3.5" aria-hidden />
        )}
      </span>
    </>
  );
  const className =
    'flex items-center gap-4 rounded-2xl border bg-background/50 p-4 transition hover:-translate-y-0.5 hover:border-primary/50 focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none';

  return internal ? (
    <Link to={item.href} className={className}>
      {content}
    </Link>
  ) : (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
}
