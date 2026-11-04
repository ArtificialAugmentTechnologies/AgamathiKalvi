import { AlertTriangle, ArrowRight, Search } from 'lucide-react';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { CallToAction } from '@/components/common/CallToAction';
import { PageHeader } from '@/components/common/PageHeader';
import { Reveal } from '@/components/common/Reveal';
import { Input } from '@/components/ui/form-controls';
import { EXAMS_AFTER_12, EXAMS_AFTER_UG, type ExamRow } from '@/config/guide';
import { usePageMeta } from '@/hooks/usePageMeta';

type Level = 'after12' | 'afterUg';

/** Course-by-course entrance exams: after Class 12 (+2) or after a UG degree. */
export default function EntranceExamsPage({ level }: { level: Level }) {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  usePageMeta(t(`examsPage.${level}.title`));

  const rows = level === 'after12' ? EXAMS_AFTER_12 : EXAMS_AFTER_UG;
  const q = query.trim().toLowerCase();
  const matches = (r: ExamRow) =>
    !q ||
    t(`examsPage.rows.${r.key}.name`).toLowerCase().includes(q) ||
    r.exams.some((e) => e.toLowerCase().includes(q));
  const visible = rows.filter(matches);
  // After UG splits into higher studies and careers; after 12 is one list.
  const groups =
    level === 'afterUg'
      ? (['study', 'career'] as const).map((g) => ({
          key: g,
          title: t(`examsPage.groups.${g}`),
          rows: visible.filter((r) => r.group === g),
        }))
      : [{ key: 'all', title: '', rows: visible }];
  const other = level === 'after12' ? '/tools/after-ug-exams' : '/tools/after-12-exams';

  return (
    <>
      <PageHeader
        art="exams"
        eyebrow={t(`examsPage.${level}.eyebrow`)}
        title={t(`examsPage.${level}.title`)}
        description={t(`examsPage.${level}.lead`)}
      />

      <section className="container-page pb-20">
        <div className="mx-auto max-w-4xl">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('examsPage.search')}
              aria-label={t('examsPage.search')}
              className="pl-12"
            />
          </div>

          {visible.length === 0 && (
            <p className="mt-10 text-center text-muted-foreground">{t('examsPage.noResults')}</p>
          )}

          {groups.map(
            (group) =>
              group.rows.length > 0 && (
                <div key={group.key} className="mt-8">
                  {group.title && <h2 className="mb-4 text-2xl font-semibold">{group.title}</h2>}
                  <div className="overflow-hidden rounded-3xl border bg-card">
                    <div className="hidden grid-cols-[0.9fr_1.1fr] gap-6 border-b bg-muted/40 px-6 py-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase sm:grid">
                      <span>{t('examsPage.course')}</span>
                      <span>{t('examsPage.exams')}</span>
                    </div>
                    <ul className="divide-y">
                      {group.rows.map((r, i) => {
                        const note = t(`examsPage.rows.${r.key}.note`);
                        return (
                          <Reveal
                            as="li"
                            key={r.key}
                            delay={Math.min(i, 8) * 0.03}
                            y={8}
                            className="grid grid-cols-1 gap-3 px-6 py-5 sm:grid-cols-[0.9fr_1.1fr] sm:gap-6"
                          >
                            <p className="font-semibold">{t(`examsPage.rows.${r.key}.name`)}</p>
                            <div>
                              {r.exams.length > 0 && (
                                <ul
                                  className="flex flex-wrap gap-2"
                                  aria-label={t('examsPage.exams')}
                                >
                                  {r.exams.map((exam) => (
                                    <li
                                      key={exam}
                                      className="rounded-full border border-primary/30 bg-clay-soft/60 px-3 py-1 text-sm font-medium"
                                    >
                                      {exam}
                                    </li>
                                  ))}
                                </ul>
                              )}
                              {note && (
                                <p
                                  className={
                                    r.exams.length
                                      ? 'mt-2 text-sm text-muted-foreground'
                                      : 'text-sm text-muted-foreground'
                                  }
                                >
                                  {note}
                                </p>
                              )}
                            </div>
                          </Reveal>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ),
          )}

          <p className="mt-6 flex gap-2 rounded-2xl border border-brand-yellow/30 bg-brand-yellow/5 p-4 text-sm text-muted-foreground">
            <AlertTriangle className="mt-0.5 size-4 shrink-0 text-brand-yellow" aria-hidden />
            {t('examsPage.disclaimer')}
          </p>

          <Link
            to={other}
            className="mt-6 inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
          >
            {t(`examsPage.otherLevel.${level}`)} <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </section>

      <CallToAction />
    </>
  );
}
