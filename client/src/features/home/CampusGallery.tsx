import { useTranslation } from 'react-i18next';
import { Reveal } from '@/components/common/Reveal';
import { SectionHeading } from '@/components/common/SectionHeading';
import { CAMPUSES } from '@/config/campuses';
import { districtName } from '@/config/tamil-nadu';
import { useLanguage } from '@/i18n';

/** Real campus photographs, each with its photographer and licence. */
export function CampusGallery() {
  const { t } = useTranslation();
  const lang = useLanguage();

  return (
    <section className="container-page py-20 sm:py-28" aria-labelledby="campuses-title">
      <SectionHeading
        id="campuses-title"
        align="center"
        eyebrow={t('home.campuses.eyebrow')}
        title={t('home.campuses.title')}
        subtitle={t('home.campuses.subtitle')}
      />
      <ul className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {CAMPUSES.map((c, i) => (
          <Reveal as="li" key={c.src} delay={Math.min(i, 5) * 0.05}>
            <figure className="flex h-full flex-col overflow-hidden rounded-3xl border bg-card">
              <img
                src={c.src}
                alt={`${c.name}, ${districtName(c.place, lang)}`}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover"
              />
              <figcaption className="flex flex-1 flex-col p-5">
                <span className="font-semibold">{c.name}</span>
                <span className="text-sm text-muted-foreground">{districtName(c.place, lang)}</span>
                <span className="mt-auto pt-3 text-[11px] text-muted-foreground">
                  <a
                    href={c.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:underline"
                  >
                    {t('home.campuses.credit', { by: c.by })}
                  </a>
                  {' · '}
                  <a
                    href={c.licenceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:underline"
                  >
                    {c.licence}
                  </a>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
